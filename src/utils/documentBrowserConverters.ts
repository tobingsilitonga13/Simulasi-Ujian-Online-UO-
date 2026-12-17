import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';
import { jsPDF } from 'jspdf';
import { PDFDocument } from 'pdf-lib';
import {
  calculateCompressionStats,
  calibratePdfLadderIndex,
  clampRenderDimensions,
  compressDocxZipBuffer,
  CompressionTargetId,
  computeDownscaleQualityAndEdge,
  computeEffectiveCompressionTarget,
  computePdfPageImageBudget,
  computeSweetSpotTargetBytes,
  createDocxFromPages,
  createPdfFromImageBuffers,
  extractDocBlocksFromHtml,
  formatByteSize,
  getCompressionTargetMeta,
  groupPdfTextItemsIntoLines,
  JPG_READABLE_LADDER,
  mergePdfBuffers,
  normalizeWinAnsiText,
  PDF_READABLE_LADDER,
  PDF_STREAMING_THRESHOLD_BYTES,
  PdfCompressLevel,
  PdfPageSizeOption,
  sanitizeOutputFileName,
  structuralCompressPdfBuffer,
  validateBrowserFileMemoryLimit,
  WORD_READABLE_LADDER,
  WordCompressLevel,
  WordPageInput,
} from './documentTools';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ProcessedDocumentResult {
  blob: Blob;
  fileName: string;
  mimeType: string;
  originalBytes: number;
  outputBytes: number;
  detailSummary: string;
  pageCount?: number;
  imagesProcessed?: number;
  previewDataUrl?: string;
  targetMaxBytes?: number;
  targetLabel?: string;
  targetMet?: boolean;
  readabilityNote?: string;
}

export type ProgressCallback = (message: string, percent?: number) => void;

export interface ConverterRunOptions {
  signal?: AbortSignal;
  isMobile?: boolean;
}

export class ProcessCancelledError extends Error {
  constructor() {
    super('Proses dibatalkan oleh pengguna.');
    this.name = 'AbortError';
  }
}

const MIME_PDF = 'application/pdf';
const MIME_DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const MIME_JPG = 'image/jpeg';

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new ProcessCancelledError();
  }
}

function yieldToUiThread(delayMs = 12): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, delayMs);
  });
}

function releaseCanvasMemory(canvas: HTMLCanvasElement): void {
  canvas.width = 0;
  canvas.height = 0;
}

class BlobRangeTransport extends pdfjsLib.PDFDataRangeTransport {
  private readonly file: File;
  private isAborted = false;

  constructor(file: File) {
    super(file.size, null, false, file.name);
    this.file = file;
  }

  override requestDataRange(begin: number, end: number): void {
    if (this.isAborted) return;
    const start = Math.max(0, begin);
    const stop = Math.min(this.file.size, end);
    this.file
      .slice(start, stop)
      .arrayBuffer()
      .then((buf) => {
        if (!this.isAborted) {
          this.onDataRange(start, new Uint8Array(buf));
        }
      })
      .catch(() => {
        if (!this.isAborted) {
          this.onDataRange(start, new Uint8Array(0));
        }
      });
  }

  override abort(): void {
    this.isAborted = true;
    super.abort();
  }
}

function getPdfJsAssetOptions() {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return {
    wasmUrl: `${origin}/pdfjs/wasm/`,
    cMapUrl: `${origin}/pdfjs/cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${origin}/pdfjs/standard_fonts/`,
  };
}

async function openPdfStreamSafely(file: File): Promise<{
  pdf: pdfjsLib.PDFDocumentProxy;
  cleanup: () => Promise<void>;
}> {
  const assetOpts = getPdfJsAssetOptions();

  if (file.size < 2 * 1024 * 1024) {
    const raw = new Uint8Array(await file.arrayBuffer());
    const loadingTask = pdfjsLib.getDocument({
      data: raw,
      canvasMaxAreaInBytes: 6_000_000,
      ...assetOpts,
    });
    const pdf = await loadingTask.promise;
    return {
      pdf,
      cleanup: async () => {
        await pdf.cleanup().catch(() => {});
        await loadingTask.destroy().catch(() => {});
      },
    };
  }

  const transport = new BlobRangeTransport(file);
  const loadingTask = pdfjsLib.getDocument({
    range: transport,
    rangeChunkSize: 65536,
    disableStream: true,
    disableAutoFetch: true,
    canvasMaxAreaInBytes: 6_000_000,
    ...assetOpts,
  });

  try {
    const pdf = await loadingTask.promise;
    return {
      pdf,
      cleanup: async () => {
        transport.abort();
        await pdf.cleanup().catch(() => {});
        await loadingTask.destroy().catch(() => {});
      },
    };
  } catch (err) {
    transport.abort();
    await loadingTask.destroy().catch(() => {});
    throw err;
  }
}

async function loadImageBitmapOrElement(
  blob: Blob
): Promise<{ width: number; height: number; draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void; close: () => void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      return {
        width: bitmap.width,
        height: bitmap.height,
        draw: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
        close: () => bitmap.close(),
      };
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal memuat berkas gambar.'));
      el.src = objectUrl;
    });
    return {
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
      close: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

async function encodeBlobWithCanvas(
  blob: Blob,
  options: {
    outputMime: 'image/jpeg' | 'image/png';
    quality: number;
    maxDimension: number;
    fillWhiteBg: boolean;
    includeDataUrl?: boolean;
    quantizeColors?: boolean;
  }
): Promise<{ bytes: Uint8Array; width: number; height: number; dataUrl?: string }> {
  const source = await loadImageBitmapOrElement(blob);
  const canvas = document.createElement('canvas');
  try {
    const { width: targetW, height: targetH } = clampRenderDimensions(
      source.width,
      source.height,
      options.maxDimension
    );

    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Kanvas browser tidak tersedia untuk memproses gambar.');
    }

    if (options.fillWhiteBg) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
    }
    source.draw(ctx, targetW, targetH);

    // Lightweight 4-bit color quantization when tight size targets require shrinking PNG screenshots inside Word
    if (options.quantizeColors && options.outputMime === 'image/png') {
      const imgData = ctx.getImageData(0, 0, targetW, targetH);
      const px = imgData.data;
      for (let i = 0; i < px.length; i += 4) {
        px[i] = px[i] & 0xf0;
        px[i + 1] = px[i + 1] & 0xf0;
        px[i + 2] = px[i + 2] & 0xf0;
      }
      ctx.putImageData(imgData, 0, 0);
    }

    const outBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error('Gagal menyandi ulang gambar di browser.'));
        },
        options.outputMime,
        options.outputMime === 'image/jpeg' ? options.quality : undefined
      );
    });

    const bytes = new Uint8Array(await outBlob.arrayBuffer());
    const dataUrl =
      options.includeDataUrl && options.outputMime === 'image/jpeg'
        ? canvas.toDataURL('image/jpeg', options.quality)
        : undefined;

    return { bytes, width: targetW, height: targetH, dataUrl };
  } finally {
    releaseCanvasMemory(canvas);
    source.close();
  }
}

function getDataUriImageDimensions(
  dataUri: string
): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () =>
      resolve({
        width: img.naturalWidth || 400,
        height: img.naturalHeight || 260,
      });
    img.onerror = () => resolve({ width: 400, height: 260 });
    img.src = dataUri;
  });
}

function copyBytesForBlob(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

export async function convertWordToPdfBrowser(
  file: File,
  pageSize: 'A4' | 'LETTER',
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (!file.name.toLowerCase().endsWith('.docx')) {
    throw new Error('Format belum didukung. Pilih dokumen Word berekstensi .docx.');
  }
  const guard = validateBrowserFileMemoryLimit(
    'word-to-pdf',
    file.size,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  throwIfAborted(runOpts?.signal);
  onProgress?.('Membaca struktur dokumen Word...', 15);
  const arrayBuffer = await file.arrayBuffer();
  throwIfAborted(runOpts?.signal);

  const htmlResult = await mammoth.convertToHtml({ arrayBuffer });
  const blocks = extractDocBlocksFromHtml(htmlResult.value);

  if (blocks.length === 0) {
    throw new Error('Dokumen Word tampak kosong atau tidak memuat konten teks.');
  }

  onProgress?.('Menata halaman PDF...', 55);
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: pageSize === 'LETTER' ? 'letter' : 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 50;
  const marginTop = 52;
  const marginBottom = 48;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = marginTop;

  const ensureSpace = (neededPt: number) => {
    if (cursorY + neededPt > pageHeight - marginBottom) {
      doc.addPage();
      cursorY = marginTop;
    }
  };

  for (let idx = 0; idx < blocks.length; idx++) {
    if (idx % 25 === 0) {
      throwIfAborted(runOpts?.signal);
      await yieldToUiThread(4);
    }
    const block = blocks[idx];
    if (block.type === 'image') {
      const dims = await getDataUriImageDimensions(block.dataUri);
      const scale = Math.min(contentWidth / dims.width, 280 / dims.height, 1);
      const drawW = Math.max(24, dims.width * scale);
      const drawH = Math.max(24, dims.height * scale);
      ensureSpace(drawH + 14);
      const format = block.mimeType === 'image/png' ? 'PNG' : 'JPEG';
      doc.addImage(block.dataUri, format, marginX, cursorY, drawW, drawH);
      cursorY += drawH + 12;
      continue;
    }

    let fontSize = 10.5;
    let lineHeight = 15.5;
    let fontStyle: 'normal' | 'bold' | 'italic' = 'normal';
    let indent = 0;
    let text = block.text;
    let gapAfter = 8;

    if (block.type === 'heading') {
      fontStyle = 'bold';
      if (block.level === 1) {
        fontSize = 16;
        lineHeight = 22;
        gapAfter = 10;
      } else if (block.level === 2) {
        fontSize = 13.5;
        lineHeight = 19;
        gapAfter = 8;
      } else {
        fontSize = 11.5;
        lineHeight = 16.5;
        gapAfter = 6;
      }
    } else if (block.type === 'list-item') {
      indent = 14;
      text = `- ${text}`;
      gapAfter = 5;
    } else if (block.type === 'quote') {
      indent = 16;
      fontStyle = 'italic';
      gapAfter = 8;
    }

    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(25, 32, 48);

    const wrappedLines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    for (const line of wrappedLines) {
      ensureSpace(lineHeight);
      doc.text(line, marginX + indent, cursorY);
      cursorY += lineHeight;
    }
    cursorY += gapAfter;
  }

  const totalPages = doc.getNumberOfPages();
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.text(
      `Halaman ${i} dari ${totalPages}`,
      pageWidth / 2,
      pageHeight - 24,
      { align: 'center' }
    );
  }

  const pdfBytes = new Uint8Array(doc.output('arraybuffer'));
  const blob = new Blob([copyBytesForBlob(pdfBytes)], { type: MIME_PDF });

  return {
    blob,
    fileName: sanitizeOutputFileName(file.name, '', 'pdf'),
    mimeType: MIME_PDF,
    originalBytes: file.size,
    outputBytes: blob.size,
    pageCount: totalPages,
    detailSummary: `Dokumen Word berhasil dikonversi menjadi ${totalPages} halaman PDF (${pageSize}).`,
  };
}

export async function convertImagesToPdfBrowser(
  files: readonly File[],
  options: { pageSize: PdfPageSizeOption; marginPt: number },
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (files.length === 0) {
    throw new Error('Pilih minimal 1 gambar (.jpg, .jpeg, .png, atau .webp).');
  }

  const totalOriginal = files.reduce((acc, f) => acc + f.size, 0);
  const guard = validateBrowserFileMemoryLimit(
    'jpg-to-pdf',
    totalOriginal,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  const prepared: Array<{ bytes: Uint8Array; mimeType: 'image/jpeg' | 'image/png' }> = [];

  for (let i = 0; i < files.length; i++) {
    throwIfAborted(runOpts?.signal);
    const file = files[i];
    onProgress?.(
      `Memproses gambar ${i + 1} dari ${files.length}...`,
      Math.round(((i + 0.5) / files.length) * 85)
    );

    const encoded = await encodeBlobWithCanvas(file, {
      outputMime: 'image/jpeg',
      quality: 0.90,
      maxDimension: 2200,
      fillWhiteBg: true,
    });
    prepared.push({ bytes: encoded.bytes, mimeType: 'image/jpeg' });
    await yieldToUiThread(12);
  }

  onProgress?.('Menyusun halaman PDF...', 92);
  const result = await createPdfFromImageBuffers(prepared, options);
  const blob = new Blob([copyBytesForBlob(result.bytes)], { type: MIME_PDF });
  const baseName = files.length === 1 ? files[0].name : 'gabungan-gambar';

  return {
    blob,
    fileName: sanitizeOutputFileName(baseName, files.length > 1 ? 'pdf' : '', 'pdf'),
    mimeType: MIME_PDF,
    originalBytes: totalOriginal,
    outputBytes: blob.size,
    pageCount: result.pageCount,
    detailSummary: `${files.length} gambar berhasil disusun menjadi ${result.pageCount} halaman PDF.`,
  };
}

export async function convertPdfToWordBrowser(
  file: File,
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== MIME_PDF) {
    throw new Error('Format belum didukung. Pilih berkas berekstensi .pdf.');
  }
  const guard = validateBrowserFileMemoryLimit(
    'pdf-to-word',
    file.size,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  onProgress?.('Membuka berkas PDF secara streaming...', 5);
  const session = await openPdfStreamSafely(file);
  const { pdf } = session;
  const reusableCanvas = document.createElement('canvas');

  const pages: WordPageInput[] = [];
  let pagesWithText = 0;

  try {
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      throwIfAborted(runOpts?.signal);
      const pct = Math.max(5, Math.round((pageNum / pdf.numPages) * 88));
      onProgress?.(`Mengekstrak halaman ${pageNum} dari ${pdf.numPages}...`, pct);

      const page = await pdf.getPage(pageNum);
      try {
        const textContent = await page.getTextContent();
        const coordItems = textContent.items
          .filter((item): item is typeof item & { str: string; transform: number[]; hasEOL?: boolean } =>
            'str' in item && Array.isArray(item.transform)
          )
          .map((item) => ({
            str: normalizeWinAnsiText(item.str),
            x: Number(item.transform[4] ?? 0),
            y: Number(item.transform[5] ?? 0),
            hasEOL: item.hasEOL,
          }));

        const lines = groupPdfTextItemsIntoLines(coordItems);

        if (lines.length > 0) {
          pagesWithText += 1;
          pages.push({ pageNumber: pageNum, lines });
        } else {
          const baseViewport = page.getViewport({ scale: 1.25 });
          const capped = clampRenderDimensions(baseViewport.width, baseViewport.height, 1200);
          const adjustedScale = (1.25 * capped.width) / Math.max(1, baseViewport.width);
          const viewport = capped.clamped
            ? page.getViewport({ scale: adjustedScale })
            : baseViewport;

          reusableCanvas.width = Math.max(1, Math.round(viewport.width));
          reusableCanvas.height = Math.max(1, Math.round(viewport.height));
          const ctx = reusableCanvas.getContext('2d');
          if (ctx) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, reusableCanvas.width, reusableCanvas.height);
            await page.render({ canvasContext: ctx, canvas: reusableCanvas, viewport }).promise;
            const pageBlob = await new Promise<Blob | null>((resolve) =>
              reusableCanvas.toBlob(resolve, 'image/jpeg', 0.80)
            );
            if (pageBlob) {
              const imgBytes = new Uint8Array(await pageBlob.arrayBuffer());
              pages.push({
                pageNumber: pageNum,
                lines: [],
                imageBytes: imgBytes,
                imageWidth: reusableCanvas.width,
                imageHeight: reusableCanvas.height,
              });
            } else {
              pages.push({ pageNumber: pageNum, lines: [] });
            }
          } else {
            pages.push({ pageNumber: pageNum, lines: [] });
          }
        }
      } finally {
        page.cleanup();
      }

      await yieldToUiThread(file.size > 20 * 1024 * 1024 ? 22 : 8);
    }

    throwIfAborted(runOpts?.signal);
    onProgress?.('Menyusun dokumen Word (.docx)...', 94);
    const docxBytes = await createDocxFromPages(pages, file.name);
    const blob = new Blob([copyBytesForBlob(docxBytes)], { type: MIME_DOCX });

    const detailSummary =
      pagesWithText > 0
        ? `${pdf.numPages} halaman PDF (${pagesWithText} halaman berteks) berhasil dikonversi ke dokumen Word (.docx).`
        : `PDF hasil scan (${pdf.numPages} halaman gambar) berhasil disematkan ke dokumen Word (.docx).`;

    return {
      blob,
      fileName: sanitizeOutputFileName(file.name, '', 'docx'),
      mimeType: MIME_DOCX,
      originalBytes: file.size,
      outputBytes: blob.size,
      pageCount: pdf.numPages,
      detailSummary,
    };
  } finally {
    releaseCanvasMemory(reusableCanvas);
    await session.cleanup();
  }
}

export async function mergePdfFilesBrowser(
  files: readonly File[],
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (files.length < 2) {
    throw new Error('Pilih minimal 2 file PDF untuk digabungkan.');
  }

  const totalOriginal = files.reduce((acc, f) => acc + f.size, 0);
  const guard = validateBrowserFileMemoryLimit(
    'merge-pdf',
    totalOriginal,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  const buffers: Uint8Array[] = [];

  for (let i = 0; i < files.length; i++) {
    throwIfAborted(runOpts?.signal);
    const file = files[i];
    onProgress?.(
      `Membaca PDF ${i + 1} dari ${files.length}...`,
      Math.round(((i + 0.5) / files.length) * 70)
    );
    buffers.push(new Uint8Array(await file.arrayBuffer()));
    await yieldToUiThread(12);
  }

  throwIfAborted(runOpts?.signal);
  onProgress?.('Menggabungkan seluruh halaman PDF...', 85);
  const merged = await mergePdfBuffers(buffers);
  const blob = new Blob([copyBytesForBlob(merged.bytes)], { type: MIME_PDF });

  return {
    blob,
    fileName: sanitizeOutputFileName(files[0].name, 'gabungan', 'pdf'),
    mimeType: MIME_PDF,
    originalBytes: totalOriginal,
    outputBytes: blob.size,
    pageCount: merged.pageCount,
    detailSummary: `${files.length} berkas PDF berhasil digabungkan menjadi total ${merged.pageCount} halaman.`,
  };
}

export async function compressJpgFileBrowser(
  file: File,
  options: {
    targetId: CompressionTargetId;
    qualityPercent: number;
    maxDimension: number;
  },
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  const guard = validateBrowserFileMemoryLimit(
    'compress-jpg',
    file.size,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  const targetMeta = getCompressionTargetMeta(options.targetId);

  if (!targetMeta) {
    throwIfAborted(runOpts?.signal);
    onProgress?.('Mengompres gambar JPG...', 50);
    const quality = Math.min(0.95, Math.max(0.25, options.qualityPercent / 100));
    const encoded = await encodeBlobWithCanvas(file, {
      outputMime: 'image/jpeg',
      quality,
      maxDimension: options.maxDimension,
      fillWhiteBg: true,
      includeDataUrl: true,
    });

    const blob = new Blob([copyBytesForBlob(encoded.bytes)], { type: MIME_JPG });
    const stats = calculateCompressionStats(file.size, blob.size);

    return {
      blob,
      fileName: sanitizeOutputFileName(file.name, 'kompres', 'jpg'),
      mimeType: MIME_JPG,
      originalBytes: file.size,
      outputBytes: blob.size,
      previewDataUrl: encoded.dataUrl,
      readabilityNote: `Resolusi akhir ${encoded.width}x${encoded.height} px dengan kualitas ${options.qualityPercent}%.`,
      detailSummary: stats.isSmaller
        ? `Ukuran gambar berkurang ${stats.savedPercent}% (${encoded.width}x${encoded.height} px).`
        : `Gambar diproses ke ${encoded.width}x${encoded.height} px pada kualitas ${options.qualityPercent}% (berkas asal sudah ringan).`,
    };
  }

  const strictTargetBytes = computeEffectiveCompressionTarget(file.size, targetMeta.maxBytes);
  const sweetTargetBytes = computeSweetSpotTargetBytes(strictTargetBytes);

  type JpgCandidate = {
    bytes: Uint8Array;
    width: number;
    height: number;
    quality: number;
    maxDim: number;
  };

  let bestCandidate: JpgCandidate | null = null;
  let lastOverCandidate: JpgCandidate | null = null;
  let targetMet = false;

  for (let i = 0; i < JPG_READABLE_LADDER.length; i++) {
    throwIfAborted(runOpts?.signal);
    const step = JPG_READABLE_LADDER[i];
    onProgress?.(
      `Menyesuaikan JPG agar ${targetMeta.label.toLowerCase()} (tahap ${i + 1}/${JPG_READABLE_LADDER.length})...`,
      Math.round(((i + 1) / JPG_READABLE_LADDER.length) * 72)
    );
    const encoded = await encodeBlobWithCanvas(file, {
      outputMime: 'image/jpeg',
      quality: step.quality,
      maxDimension: step.maxDim,
      fillWhiteBg: true,
      includeDataUrl: false,
    });
    const candidate: JpgCandidate = {
      bytes: encoded.bytes,
      width: encoded.width,
      height: encoded.height,
      quality: step.quality,
      maxDim: step.maxDim > 0 ? step.maxDim : Math.max(encoded.width, encoded.height),
    };

    if (encoded.bytes.length <= strictTargetBytes) {
      bestCandidate = candidate;
      targetMet = true;
      break;
    }

    if (!lastOverCandidate || candidate.bytes.length < lastOverCandidate.bytes.length) {
      lastOverCandidate = candidate;
    }
    if (!bestCandidate || candidate.bytes.length < bestCandidate.bytes.length) {
      bestCandidate = candidate;
    }

    await yieldToUiThread(12);
  }

  // Adjustment loop if ladder steps still exceed strictTargetBytes
  if (bestCandidate && bestCandidate.bytes.length > strictTargetBytes) {
    let curQuality = bestCandidate.quality;
    let curMaxDim = Math.max(bestCandidate.width, bestCandidate.height);
    for (let attempt = 1; attempt <= 5; attempt++) {
      throwIfAborted(runOpts?.signal);
      const next = computeDownscaleQualityAndEdge(
        bestCandidate.bytes.length,
        sweetTargetBytes,
        curQuality,
        curMaxDim
      );
      curQuality = next.quality;
      curMaxDim = Math.min(curMaxDim, next.maxEdge);
      onProgress?.(
        `Menyesuaikan ukuran JPG agar ${targetMeta.label.toLowerCase()} (penyesuaian ${attempt}/5)...`,
        Math.min(86, 72 + attempt * 3)
      );
      const encoded = await encodeBlobWithCanvas(file, {
        outputMime: 'image/jpeg',
        quality: curQuality,
        maxDimension: curMaxDim,
        fillWhiteBg: true,
        includeDataUrl: false,
      });
      const candidate: JpgCandidate = {
        bytes: encoded.bytes,
        width: encoded.width,
        height: encoded.height,
        quality: curQuality,
        maxDim: curMaxDim,
      };
      if (encoded.bytes.length <= strictTargetBytes) {
        bestCandidate = candidate;
        targetMet = true;
        break;
      }
      if (!lastOverCandidate || candidate.bytes.length < lastOverCandidate.bytes.length) {
        lastOverCandidate = candidate;
      }
      if (encoded.bytes.length < bestCandidate.bytes.length) {
        bestCandidate = candidate;
      }
      await yieldToUiThread(10);
    }
  }

  // Binary sharpness refinement: avoid blurry over-compression when a candidate landed far below sweet spot
  if (
    targetMet &&
    bestCandidate &&
    lastOverCandidate &&
    bestCandidate.bytes.length < sweetTargetBytes * 0.85
  ) {
    let lowQ = bestCandidate.quality;
    let highQ = Math.max(bestCandidate.quality, lastOverCandidate.quality);
    let lowDim = Math.max(bestCandidate.width, bestCandidate.height);
    let highDim = Math.max(lastOverCandidate.width, lastOverCandidate.height);

    for (let step = 1; step <= 3; step++) {
      throwIfAborted(runOpts?.signal);
      const midQ = Number(((lowQ + highQ) / 2).toFixed(2));
      const midDim = Math.round((lowDim + highDim) / 2);
      if (Math.abs(midQ - lowQ) < 0.02 && Math.abs(midDim - lowDim) < 24) break;
      onProgress?.('Mengoptimalkan ketajaman gambar...', 88 + step * 3);

      const encoded = await encodeBlobWithCanvas(file, {
        outputMime: 'image/jpeg',
        quality: midQ,
        maxDimension: midDim,
        fillWhiteBg: true,
        includeDataUrl: false,
      });
      if (encoded.bytes.length <= strictTargetBytes) {
        if (encoded.bytes.length > bestCandidate.bytes.length) {
          bestCandidate = {
            bytes: encoded.bytes,
            width: encoded.width,
            height: encoded.height,
            quality: midQ,
            maxDim: midDim,
          };
        }
        lowQ = midQ;
        lowDim = midDim;
        if (encoded.bytes.length >= sweetTargetBytes * 0.88) break;
      } else {
        highQ = midQ;
        highDim = midDim;
      }
      await yieldToUiThread(8);
    }
  }

  if (!bestCandidate) {
    throw new Error('Gagal memproses gambar JPG.');
  }

  // Never output a bigger file than the original input
  let finalBlob: Blob;
  if (bestCandidate.bytes.length >= file.size) {
    finalBlob = new Blob([file], { type: MIME_JPG });
    targetMet = finalBlob.size <= targetMeta.maxBytes;
  } else {
    finalBlob = new Blob([copyBytesForBlob(bestCandidate.bytes)], { type: MIME_JPG });
    targetMet = finalBlob.size <= targetMeta.maxBytes;
  }

  const previewDataUrl = URL.createObjectURL(finalBlob);
  const stats = calculateCompressionStats(file.size, finalBlob.size);

  const readabilityNote = targetMet
    ? `Target ${targetMeta.label} tercapai (${bestCandidate.width}x${bestCandidate.height} px, kualitas ${Math.round(bestCandidate.quality * 100)}%).`
    : `Ukuran diperkecil semaksimal mungkin menjadi ${formatByteSize(finalBlob.size)} pada dimensi minimum gambar.`;

  return {
    blob: finalBlob,
    fileName: sanitizeOutputFileName(file.name, 'kompres', 'jpg'),
    mimeType: MIME_JPG,
    originalBytes: file.size,
    outputBytes: finalBlob.size,
    previewDataUrl,
    targetMaxBytes: targetMeta.maxBytes,
    targetLabel: targetMeta.label,
    targetMet,
    readabilityNote,
    detailSummary: stats.isSmaller
      ? `Ukuran gambar berkurang ${stats.savedPercent}% menjadi ${formatByteSize(finalBlob.size)}.`
      : `Gambar disesuaikan dengan target ${targetMeta.label} (${formatByteSize(finalBlob.size)}).`,
  };
}

export async function compressWordFileBrowser(
  file: File,
  options: {
    targetId: CompressionTargetId;
    manualLevel: WordCompressLevel;
  },
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (!file.name.toLowerCase().endsWith('.docx')) {
    throw new Error('Format belum didukung. Pilih dokumen Word berekstensi .docx.');
  }
  const guard = validateBrowserFileMemoryLimit(
    'compress-word',
    file.size,
    Boolean(runOpts?.isMobile)
  );
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  throwIfAborted(runOpts?.signal);
  const rawBytes = new Uint8Array(await file.arrayBuffer());
  const targetMeta = getCompressionTargetMeta(options.targetId);

  const runWordCompressionPass = async (preset: {
    maxDim: number;
    quality: number;
    quantizeColors?: boolean;
  }) => {
    let processedCount = 0;
    const result = await compressDocxZipBuffer(rawBytes, async (mediaBytes, ext) => {
      throwIfAborted(runOpts?.signal);
      processedCount += 1;
      onProgress?.(`Mengoptimalkan gambar tertanam ke-${processedCount}...`);
      const sourceMime = ext === 'png' ? 'image/png' : 'image/jpeg';
      const mediaBlob = new Blob([copyBytesForBlob(mediaBytes)], { type: sourceMime });

      try {
        const encoded = await encodeBlobWithCanvas(mediaBlob, {
          outputMime: sourceMime,
          quality: preset.quality,
          maxDimension: preset.maxDim,
          fillWhiteBg: sourceMime === 'image/jpeg',
          quantizeColors: preset.quantizeColors,
        });
        await yieldToUiThread(8);
        return encoded.bytes;
      } catch (err) {
        if (err instanceof ProcessCancelledError) throw err;
        return null;
      }
    });
    const bestBytes = result.bytes.length < rawBytes.length ? result.bytes : rawBytes;
    return {
      bytes: bestBytes,
      imagesFound: result.imagesFound,
      imagesCompressed: result.imagesCompressed,
    };
  };

  if (!targetMeta) {
    const preset =
      options.manualLevel === 'maximum'
        ? { maxDim: 720, quality: 0.36, quantizeColors: true }
        : options.manualLevel === 'balanced'
          ? { maxDim: 1200, quality: 0.68 }
          : { maxDim: 1600, quality: 0.82 };

    onProgress?.('Menganalisis arsip dan media di dalam dokumen Word...', 25);
    const pass = await runWordCompressionPass(preset);
    const blob = new Blob([copyBytesForBlob(pass.bytes)], { type: MIME_DOCX });
    const stats = calculateCompressionStats(file.size, blob.size);

    return {
      blob,
      fileName: sanitizeOutputFileName(file.name, 'kompres', 'docx'),
      mimeType: MIME_DOCX,
      originalBytes: file.size,
      outputBytes: blob.size,
      imagesProcessed: pass.imagesCompressed,
      readabilityNote:
        pass.imagesFound > 0
          ? 'Seluruh teks & format Word dipertahankan 100% asli; hanya ukuran gambar tertanam yang diringankan.'
          : 'Teks dan tata letak dokumen Word dipertahankan utuh.',
      detailSummary:
        pass.imagesFound === 0
          ? stats.isSmaller
            ? `Arsip dokumen diringankan sehingga hemat ${stats.savedPercent}% (tanpa gambar tertanam).`
            : 'Dokumen Word ini hanya berisi teks ringan sehingga ukurannya sudah optimal.'
          : `${pass.imagesCompressed} dari ${pass.imagesFound} gambar tertanam berhasil dikompres (${stats.isSmaller ? `hemat ${stats.savedPercent}%` : formatByteSize(blob.size)}).`,
    };
  }

  const strictTargetBytes = computeEffectiveCompressionTarget(file.size, targetMeta.maxBytes);
  const sweetTargetBytes = computeSweetSpotTargetBytes(strictTargetBytes);
  const wordTightLadder: ReadonlyArray<{ maxDim: number; quality: number; quantizeColors?: boolean }> = [
    ...WORD_READABLE_LADDER,
    { maxDim: 620, quality: 0.34, quantizeColors: true },
    { maxDim: 440, quality: 0.24, quantizeColors: true },
    { maxDim: 300, quality: 0.16, quantizeColors: true },
    { maxDim: 200, quality: 0.14, quantizeColors: true },
  ];

  let bestPass: {
    bytes: Uint8Array;
    imagesFound: number;
    imagesCompressed: number;
  } | null = null;
  let lastOverStep: { maxDim: number; quality: number; quantizeColors?: boolean } | null = null;
  let targetMet = false;

  const startIdx = file.size > targetMeta.maxBytes * 5 ? 1 : 0;

  for (let i = startIdx; i < wordTightLadder.length; i++) {
    throwIfAborted(runOpts?.signal);
    const step = wordTightLadder[i];
    onProgress?.(
      `Mengompres media Word agar ${targetMeta.label.toLowerCase()} (tahap ${i + 1}/${wordTightLadder.length})...`,
      Math.round(((i + 1) / wordTightLadder.length) * 86)
    );
    const pass = await runWordCompressionPass(step);

    if (pass.imagesFound === 0 || pass.bytes.length <= strictTargetBytes) {
      bestPass = pass;
      targetMet = pass.bytes.length <= targetMeta.maxBytes;

      // Avoid blurry over-compression when landing well under sweet spot and an intermediate step exists
      if (
        pass.imagesFound > 0 &&
        pass.bytes.length < sweetTargetBytes * 0.80 &&
        lastOverStep
      ) {
        onProgress?.('Menjaga ketajaman media Word agar tetap jernih...', 92);
        const midStep = {
          maxDim: Math.round((lastOverStep.maxDim + step.maxDim) / 2),
          quality: Number(((lastOverStep.quality + step.quality) / 2).toFixed(2)),
          quantizeColors: step.quantizeColors,
        };
        const midPass = await runWordCompressionPass(midStep);
        if (midPass.bytes.length <= strictTargetBytes && midPass.bytes.length > pass.bytes.length) {
          bestPass = midPass;
        }
      }
      break;
    }

    lastOverStep = step;
    if (!bestPass || pass.bytes.length < bestPass.bytes.length) {
      bestPass = pass;
    }
    await yieldToUiThread(12);
  }

  if (!bestPass) {
    throw new Error('Gagal memproses dokumen Word.');
  }

  targetMet = bestPass.bytes.length <= targetMeta.maxBytes;
  const blob = new Blob([copyBytesForBlob(bestPass.bytes)], { type: MIME_DOCX });
  const stats = calculateCompressionStats(file.size, blob.size);

  const readabilityNote = targetMet
    ? `Target ${targetMeta.label} tercapai (${formatByteSize(blob.size)}). Teks asli 100% dipertahankan utuh.`
    : `Seluruh media telah ditekan semaksimal mungkin menjadi ${formatByteSize(blob.size)} (batas minimum teks & arsip XML dokumen).`;

  return {
    blob,
    fileName: sanitizeOutputFileName(file.name, 'kompres', 'docx'),
    mimeType: MIME_DOCX,
    originalBytes: file.size,
    outputBytes: blob.size,
    imagesProcessed: bestPass.imagesCompressed,
    targetMaxBytes: targetMeta.maxBytes,
    targetLabel: targetMeta.label,
    targetMet,
    readabilityNote,
    detailSummary:
      bestPass.imagesFound > 0
        ? `${bestPass.imagesCompressed} dari ${bestPass.imagesFound} gambar tertanam dikompres menjadi ${formatByteSize(blob.size)}${stats.isSmaller ? ` (hemat ${stats.savedPercent}%)` : ''}.`
        : stats.isSmaller
          ? `Arsip dokumen dikompres maksimal menjadi ${formatByteSize(blob.size)} (hemat ${stats.savedPercent}%).`
          : `Dokumen teks ringan (${formatByteSize(blob.size)}) sudah optimal.`,
  };
}

export async function compressPdfFileBrowser(
  file: File,
  options: {
    targetId: CompressionTargetId;
    manualLevel: PdfCompressLevel;
  },
  onProgress?: ProgressCallback,
  runOpts?: ConverterRunOptions
): Promise<ProcessedDocumentResult> {
  if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== MIME_PDF) {
    throw new Error('Format belum didukung. Pilih berkas berekstensi .pdf.');
  }

  const isMobile = Boolean(runOpts?.isMobile);
  const guard = validateBrowserFileMemoryLimit('compress-pdf', file.size, isMobile);
  if (!guard.allowed && guard.error) {
    throw new Error(guard.error);
  }

  const targetMeta = getCompressionTargetMeta(options.targetId);
  const strictTargetBytes = targetMeta
    ? computeEffectiveCompressionTarget(file.size, targetMeta.maxBytes)
    : null;
  const isLargePdf = file.size > PDF_STREAMING_THRESHOLD_BYTES;

  // Small PDFs (<= 10 MB) can safely check lossless structural pass first
  let structuralBest: Uint8Array | null = null;
  let structuralPages = 0;

  if (!isLargePdf) {
    throwIfAborted(runOpts?.signal);
    onProgress?.('Mengoptimalkan struktur internal PDF...', 12);
    const rawSmall = new Uint8Array(await file.arrayBuffer());
    const structural = await structuralCompressPdfBuffer(rawSmall);
    structuralPages = structural.pageCount;
    structuralBest = structural.bytes.length <= rawSmall.length ? structural.bytes : rawSmall;

    if (!targetMeta && options.manualLevel === 'structural') {
      const blob = new Blob([copyBytesForBlob(structuralBest)], { type: MIME_PDF });
      const stats = calculateCompressionStats(file.size, blob.size);
      return {
        blob,
        fileName: sanitizeOutputFileName(file.name, 'kompres', 'pdf'),
        mimeType: MIME_PDF,
        originalBytes: file.size,
        outputBytes: blob.size,
        pageCount: structuralPages,
        readabilityNote: 'Teks vektor & ketajaman asli 100% dipertahankan tanpa penurunan resolusi.',
        detailSummary: stats.isSmaller
          ? `Struktur PDF diringankan; hemat ${stats.savedPercent}% (${structuralPages} halaman).`
          : `PDF sudah terstruktur rapat (${structuralPages} halaman).`,
      };
    }

    if (targetMeta && strictTargetBytes !== null && structuralBest.length <= strictTargetBytes) {
      const blob = new Blob([copyBytesForBlob(structuralBest)], { type: MIME_PDF });
      const stats = calculateCompressionStats(file.size, blob.size);
      return {
        blob,
        fileName: sanitizeOutputFileName(file.name, 'kompres', 'pdf'),
        mimeType: MIME_PDF,
        originalBytes: file.size,
        outputBytes: blob.size,
        pageCount: structuralPages,
        targetMaxBytes: targetMeta.maxBytes,
        targetLabel: targetMeta.label,
        targetMet: blob.size <= targetMeta.maxBytes,
        readabilityNote:
          'Struktur PDF diringankan penuh dan sudah memenuhi batas ukuran pilihan Anda.',
        detailSummary: stats.isSmaller
          ? `PDF diringankan secara lossless menjadi ${formatByteSize(blob.size)} (hemat ${stats.savedPercent}%).`
          : `Berkas PDF (${formatByteSize(blob.size)}) sudah berada di bawah ${targetMeta.shortLabel}.`,
      };
    }
  }

  // Streaming page-by-page PDF processing using single reusable canvas & chunked range transport
  onProgress?.('Membuka berkas PDF mode hemat memori...', 8);
  const session = await openPdfStreamSafely(file);
  const { pdf } = session;
  const reusableCanvas = document.createElement('canvas');
  const scratchCanvas = document.createElement('canvas');

  // Cap canvas dimensions safely while retaining enough pixels for crisp readable text
  const maxCanvasEdge = isLargePdf ? (isMobile ? 1150 : 1450) : 1550;

  const canvasToJpegBytes = async (
    sourceCanvas: HTMLCanvasElement,
    quality: number,
    pageNumber: number
  ): Promise<Uint8Array> => {
    const jpgBlob = await new Promise<Blob | null>((resolve) =>
      sourceCanvas.toBlob(resolve, 'image/jpeg', quality)
    );
    if (!jpgBlob) {
      throw new Error(`Gagal menyandi halaman ${pageNumber} saat kompresi.`);
    }
    return new Uint8Array(await jpgBlob.arrayBuffer());
  };

  const renderSinglePageToJpeg = async (
    pageNumber: number,
    scale: number,
    quality: number,
    ceilingByteBudget?: number,
    sweetByteBudget?: number
  ): Promise<Uint8Array> => {
    const page = await pdf.getPage(pageNumber);
    try {
      const baseViewport = page.getViewport({ scale });
      const capped = clampRenderDimensions(
        baseViewport.width,
        baseViewport.height,
        maxCanvasEdge
      );
      const adjustedScale = (scale * capped.width) / Math.max(1, baseViewport.width);
      const viewport = capped.clamped
        ? page.getViewport({ scale: adjustedScale })
        : baseViewport;

      reusableCanvas.width = Math.max(1, Math.round(viewport.width));
      reusableCanvas.height = Math.max(1, Math.round(viewport.height));
      const ctx = reusableCanvas.getContext('2d', { alpha: false });
      if (!ctx) {
        throw new Error('Kanvas browser tidak tersedia untuk mengompres halaman PDF.');
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, reusableCanvas.width, reusableCanvas.height);
      await page.render({ canvasContext: ctx, canvas: reusableCanvas, viewport }).promise;

      let curQ = quality;
      let jpgBytes = await canvasToJpegBytes(reusableCanvas, curQ, pageNumber);

      // Upper ceiling guard: reduce JPEG quality smoothly first, only downscale canvas pixels if needed
      if (typeof ceilingByteBudget === 'number' && jpgBytes.length > ceilingByteBudget) {
        let curW = reusableCanvas.width;
        let curH = reusableCanvas.height;
        let activeCanvas: HTMLCanvasElement = reusableCanvas;
        const retryTarget = Math.min(
          ceilingByteBudget,
          typeof sweetByteBudget === 'number' ? Math.round(sweetByteBudget * 1.06) : ceilingByteBudget
        );

        for (let retry = 0; retry < 4; retry++) {
          if (jpgBytes.length <= ceilingByteBudget) break;
          const next = computeDownscaleQualityAndEdge(
            jpgBytes.length,
            retryTarget,
            curQ,
            Math.max(curW, curH)
          );
          curQ = next.quality;
          const longest = Math.max(curW, curH);

          if (next.maxEdge < longest * 0.94 && longest > 200) {
            const ratio = next.maxEdge / longest;
            const nextW = Math.max(120, Math.round(curW * ratio));
            const nextH = Math.max(120, Math.round(curH * ratio));
            scratchCanvas.width = nextW;
            scratchCanvas.height = nextH;
            const sCtx = scratchCanvas.getContext('2d', { alpha: false });
            if (sCtx) {
              sCtx.fillStyle = '#FFFFFF';
              sCtx.fillRect(0, 0, nextW, nextH);
              sCtx.drawImage(reusableCanvas, 0, 0, nextW, nextH);
              activeCanvas = scratchCanvas;
              curW = nextW;
              curH = nextH;
            }
          }

          jpgBytes = await canvasToJpegBytes(activeCanvas, curQ, pageNumber);
          if (curQ <= 0.14 && Math.max(curW, curH) <= 200) break;
        }
      } else if (
        // Anti-blur recovery: if page came in far under sweet spot, re-encode canvas at higher JPEG quality
        typeof sweetByteBudget === 'number' &&
        typeof ceilingByteBudget === 'number' &&
        jpgBytes.length < sweetByteBudget * 0.68 &&
        curQ < 0.84
      ) {
        const liftFactor = Math.min(2.4, sweetByteBudget / Math.max(1, jpgBytes.length));
        const boostQ = Math.min(
          0.88,
          Number((curQ * Math.pow(liftFactor, 0.36)).toFixed(2))
        );
        if (boostQ > curQ + 0.04) {
          const boostBytes = await canvasToJpegBytes(reusableCanvas, boostQ, pageNumber);
          if (boostBytes.length <= ceilingByteBudget && boostBytes.length > jpgBytes.length) {
            jpgBytes = boostBytes;
          }
        }
      }

      return jpgBytes;
    } finally {
      page.cleanup();
    }
  };

  try {
    let chosenScale = 1.35;
    let chosenQuality = 0.66;
    let chosenLabel = 'Seimbang';
    let sweetBudgetBytes = Number.MAX_SAFE_INTEGER;
    let ceilingBudgetBytes = Number.MAX_SAFE_INTEGER;
    const maxAllowedScale = isLargePdf ? (isMobile ? 1.35 : 1.52) : 1.65;

    if (!targetMeta || strictTargetBytes === null) {
      if (options.manualLevel === 'structural') {
        chosenScale = 1.5;
        chosenQuality = 0.78;
        chosenLabel = 'Mode Hemat Terjaga (Berkas Besar)';
      } else if (options.manualLevel === 'maximum') {
        chosenScale = 0.95;
        chosenQuality = 0.40;
        chosenLabel = 'Maksimal Terbaca';
      } else {
        chosenScale = 1.35;
        chosenQuality = 0.68;
        chosenLabel = 'Seimbang';
      }
    } else {
      const budgetInfo = computePdfPageImageBudget(strictTargetBytes, pdf.numPages);
      sweetBudgetBytes = budgetInfo.totalImageBudgetBytes;
      ceilingBudgetBytes = budgetInfo.ceilingImageBudgetBytes;
      const perPageSweet = budgetInfo.perPageBudgetBytes;

      throwIfAborted(runOpts?.signal);
      onProgress?.(`Menganalisis ketajaman optimal untuk ${pdf.numPages} halaman...`, 10);
      const probeStep = isLargePdf ? PDF_READABLE_LADDER[2] : PDF_READABLE_LADDER[1];
      const probePages = Array.from(
        new Set([
          1,
          Math.max(1, Math.ceil(pdf.numPages * 0.45)),
          Math.max(1, Math.ceil(pdf.numPages * 0.8)),
        ])
      );
      let sampleSum = 0;
      let sampleMax = 0;
      for (const probePage of probePages) {
        const sample = await renderSinglePageToJpeg(
          probePage,
          probeStep.scale,
          probeStep.quality
        );
        sampleSum += sample.length;
        if (sample.length > sampleMax) sampleMax = sample.length;
      }
      const weightedSample = Math.round(
        sampleMax * 0.45 + (sampleSum / probePages.length) * 0.55
      );

      const tierIdx = calibratePdfLadderIndex(
        weightedSample,
        pdf.numPages,
        strictTargetBytes,
        PDF_READABLE_LADDER.length
      );
      const calibrated = PDF_READABLE_LADDER[tierIdx];
      chosenScale = calibrated.scale;
      chosenQuality = calibrated.quality;
      chosenLabel = calibrated.label;

      // Refine against perPageSweet in BOTH directions so text isn't needlessly blurred
      const repPage = probePages[Math.min(1, probePages.length - 1)];
      if (weightedSample < perPageSweet * 0.82) {
        const tryScale = Math.min(maxAllowedScale, Math.max(chosenScale, isLargePdf ? 1.44 : 1.62));
        const tryQuality = Math.min(0.82, Math.max(chosenQuality, 0.74));
        const probeUp = await renderSinglePageToJpeg(repPage, tryScale, tryQuality);
        if (probeUp.length <= budgetInfo.perPageCeilingBytes * 1.12) {
          chosenScale = tryScale;
          chosenQuality = tryQuality;
          chosenLabel = 'Tajam Optimal';
        }
      } else if (weightedSample > perPageSweet * 1.15) {
        const probeAtCalibrated = await renderSinglePageToJpeg(
          repPage,
          chosenScale,
          chosenQuality
        );
        if (probeAtCalibrated.length > perPageSweet * 1.12) {
          const tuned = computeDownscaleQualityAndEdge(
            probeAtCalibrated.length,
            perPageSweet,
            chosenQuality,
            Math.round(chosenScale * 842)
          );
          chosenQuality = Math.max(0.18, tuned.quality);
          chosenScale = Math.max(0.55, Math.min(chosenScale, Number((tuned.maxEdge / 842).toFixed(2))));
          chosenLabel = 'Ketajaman Seimbang';
        }
      }
    }

    // Stream pages 1..N into a single output PDFDocument releasing each temporary buffer immediately
    const outputPdf = await PDFDocument.create();
    const coolingDelayMs = isLargePdf ? 18 : 8;
    let usedImageBytes = 0;

    for (let i = 1; i <= pdf.numPages; i++) {
      throwIfAborted(runOpts?.signal);
      const pct = Math.max(12, Math.round(12 + (i / pdf.numPages) * 82));
      onProgress?.(
        `Mengompres halaman ${i} dari ${pdf.numPages} (${pct}%)...`,
        pct
      );

      const remainingPages = Math.max(1, pdf.numPages - i + 1);
      const liveSweetBudget =
        strictTargetBytes !== null
          ? Math.max(950, Math.floor((sweetBudgetBytes - usedImageBytes) / remainingPages))
          : undefined;
      const liveCeilingBudget =
        strictTargetBytes !== null
          ? Math.max(950, Math.floor((ceilingBudgetBytes - usedImageBytes) / remainingPages))
          : undefined;

      const jpgBytes = await renderSinglePageToJpeg(
        i,
        chosenScale,
        chosenQuality,
        liveCeilingBudget,
        liveSweetBudget
      );
      usedImageBytes += jpgBytes.length;

      // Bidirectional quality + scale steering so pages stay comfortably near sweet spot without buram
      if (typeof liveSweetBudget === 'number' && typeof liveCeilingBudget === 'number') {
        if (jpgBytes.length > liveCeilingBudget) {
          chosenQuality = Math.max(0.16, Number((chosenQuality * 0.90).toFixed(2)));
          if (chosenQuality <= 0.30 && chosenScale > 0.72) {
            chosenScale = Math.max(0.68, Number((chosenScale * 0.92).toFixed(2)));
          }
        } else if (jpgBytes.length > liveSweetBudget * 1.08) {
          chosenQuality = Math.max(0.20, Number((chosenQuality * 0.95).toFixed(2)));
        } else if (jpgBytes.length < liveSweetBudget * 0.84) {
          chosenQuality = Math.min(0.86, Number((chosenQuality + 0.05).toFixed(2)));
          if (chosenQuality >= 0.70 && chosenScale < maxAllowedScale) {
            chosenScale = Math.min(maxAllowedScale, Number((chosenScale + 0.08).toFixed(2)));
          }
        }
      }

      const embedded = await outputPdf.embedJpg(jpgBytes);
      const outPage = outputPdf.addPage([embedded.width, embedded.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: embedded.width,
        height: embedded.height,
      });

      // Yield to browser UI thread so scrolling stays smooth and mobile CPU stays cool
      await yieldToUiThread(coolingDelayMs);
    }

    throwIfAborted(runOpts?.signal);
    onProgress?.('Menyusun hasil akhir PDF...', 96);
    const rebuiltBytes = await outputPdf.save({ useObjectStreams: true });

    let finalBlob: Blob;
    if (structuralBest && structuralBest.length < rebuiltBytes.length) {
      finalBlob = new Blob([copyBytesForBlob(structuralBest)], { type: MIME_PDF });
      chosenLabel = 'Struktur Asli';
    } else if (rebuiltBytes.length >= file.size) {
      // Never grow larger on re-compression than the original input
      finalBlob = new Blob([file], { type: MIME_PDF });
      chosenLabel = 'Sudah Optimal';
    } else {
      finalBlob = new Blob([copyBytesForBlob(rebuiltBytes)], { type: MIME_PDF });
    }

    const stats = calculateCompressionStats(file.size, finalBlob.size);

    if (!targetMeta) {
      return {
        blob: finalBlob,
        fileName: sanitizeOutputFileName(file.name, 'kompres', 'pdf'),
        mimeType: MIME_PDF,
        originalBytes: file.size,
        outputBytes: finalBlob.size,
        pageCount: pdf.numPages,
        readabilityNote: `Kontras & ketajaman dijaga pada profil ${chosenLabel}.`,
        detailSummary: stats.isSmaller
          ? `PDF (${pdf.numPages} halaman) berhasil dikompres ${stats.savedPercent}% menjadi ${formatByteSize(finalBlob.size)}.`
          : `PDF (${pdf.numPages} halaman) sudah optimal pada ukuran ${formatByteSize(finalBlob.size)}.`,
      };
    }

    const targetMet = finalBlob.size <= targetMeta.maxBytes;
    const readabilityNote = targetMet
      ? `Target ${targetMeta.label} tercapai (${formatByteSize(finalBlob.size)}, ketajaman optimal ${chosenLabel}).`
      : `Ukuran PDF telah ditekan semaksimal mungkin menjadi ${formatByteSize(finalBlob.size)}, namun jumlah halaman (${pdf.numPages} halaman) melebihi batas minimum struktur PDF untuk target ${targetMeta.shortLabel}. Pisahkan sebagian halaman bila perlu ukuran lebih kecil lagi.`;

    return {
      blob: finalBlob,
      fileName: sanitizeOutputFileName(file.name, 'kompres', 'pdf'),
      mimeType: MIME_PDF,
      originalBytes: file.size,
      outputBytes: finalBlob.size,
      pageCount: pdf.numPages,
      targetMaxBytes: targetMeta.maxBytes,
      targetLabel: targetMeta.label,
      targetMet,
      readabilityNote,
      detailSummary: stats.isSmaller
        ? `PDF (${pdf.numPages} halaman) dikompres ${stats.savedPercent}% menjadi ${formatByteSize(finalBlob.size)}.`
        : `PDF diproses dengan ukuran optimal ${formatByteSize(finalBlob.size)}.`,
    };
  } finally {
    releaseCanvasMemory(scratchCanvas);
    releaseCanvasMemory(reusableCanvas);
    await session.cleanup();
  }
}

export async function extractPlainTextFromDocumentFile(file: File): Promise<string> {
  const lower = file.name.toLowerCase();

  if (lower.endsWith('.txt')) {
    return (await file.text()).trim();
  }

  if (lower.endsWith('.docx')) {
    if (file.size > 40 * 1024 * 1024) {
      throw new Error('Ukuran dokumen Word terlalu besar untuk diekstrak teksnya (maksimal 40 MB).');
    }
    const arrayBuffer = await file.arrayBuffer();
    const { value } = await mammoth.extractRawText({ arrayBuffer });
    const clean = value.trim();
    if (!clean) {
      throw new Error('Tidak ada teks terbaca di dalam dokumen Word ini.');
    }
    return clean;
  }

  if (lower.endsWith('.pdf') || file.type === MIME_PDF) {
    if (file.size > 150 * 1024 * 1024) {
      throw new Error('Ukuran PDF terlalu besar untuk diekstrak teksnya langsung (maksimal 150 MB).');
    }
    const session = await openPdfStreamSafely(file);
    try {
      const maxPages = Math.min(session.pdf.numPages, 120);
      const chunks: string[] = [];
      for (let p = 1; p <= maxPages; p++) {
        const page = await session.pdf.getPage(p);
        try {
          const textContent = await page.getTextContent();
          const coords = (textContent.items as Array<{ str?: string; transform?: number[]; hasEOL?: boolean }>)
            .filter((item) => typeof item.str === 'string')
            .map((item) => ({
              str: item.str ?? '',
              x: item.transform?.[4] ?? 0,
              y: item.transform?.[5] ?? 0,
              hasEOL: item.hasEOL,
            }));
          const lines = groupPdfTextItemsIntoLines(coords);
          if (lines.length > 0) {
            chunks.push(lines.join('\n'));
          }
        } finally {
          page.cleanup();
        }
        if (p % 10 === 0) {
          await yieldToUiThread(8);
        }
      }
      const combined = chunks.join('\n\n').trim();
      if (!combined) {
        throw new Error('PDF ini tidak memiliki lapisan teks (kemungkinan hasil scan gambar). Silakan salin-tempel teks naskah atau unggah berkas Word (.docx).');
      }
      return combined;
    } finally {
      await session.cleanup();
    }
  }

  throw new Error('Format berkas tidak didukung. Gunakan file Word (.docx), PDF (.pdf), atau teks (.txt).');
}

