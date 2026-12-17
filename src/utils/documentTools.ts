import { PDFDocument } from 'pdf-lib';
import { Document, HeadingLevel, ImageRun, Packer, PageBreak, Paragraph, TextRun } from 'docx';
import JSZip from 'jszip';

export type DocumentToolId =
  | 'word-to-pdf'
  | 'jpg-to-pdf'
  | 'pdf-to-word'
  | 'merge-pdf'
  | 'compress-jpg'
  | 'compress-word'
  | 'compress-pdf';

export type DocumentToolCategory = 'convert' | 'merge' | 'compress';

export interface DocumentToolMeta {
  id: DocumentToolId;
  title: string;
  shortLabel: string;
  category: DocumentToolCategory;
  accept: string;
  multiple: boolean;
  minFiles: number;
  description: string;
  inputHint: string;
  outputLabel: string;
}

export const DOCUMENT_TOOLS: readonly DocumentToolMeta[] = [
  {
    id: 'word-to-pdf',
    title: 'Word ke PDF',
    shortLabel: 'Word -> PDF',
    category: 'convert',
    accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    multiple: false,
    minFiles: 1,
    description:
      'Ubah dokumen tugas atau makalah berformat Word (.docx) menjadi PDF siap cetak dan unggah ke Tutorial UT.',
    inputHint: 'Pilih 1 file Word (.docx)',
    outputLabel: 'PDF (.pdf)',
  },
  {
    id: 'jpg-to-pdf',
    title: 'JPG ke PDF',
    shortLabel: 'JPG -> PDF',
    category: 'convert',
    accept: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
    multiple: true,
    minFiles: 1,
    description:
      'Susun satu atau beberapa foto catatan, KTP, maupun hasil scan (.jpg/.png) menjadi satu dokumen PDF rapi.',
    inputHint: 'Pilih 1 atau beberapa gambar (.jpg, .jpeg, .png, .webp)',
    outputLabel: 'PDF (.pdf)',
  },
  {
    id: 'pdf-to-word',
    title: 'PDF ke Word',
    shortLabel: 'PDF -> Word',
    category: 'convert',
    accept: '.pdf,application/pdf',
    multiple: false,
    minFiles: 1,
    description:
      'Ekstrak teks dan halaman file PDF menjadi dokumen Word (.docx) yang dapat disunting kembali untuk bahan belajar.',
    inputHint: 'Pilih 1 file PDF (.pdf)',
    outputLabel: 'Word (.docx)',
  },
  {
    id: 'merge-pdf',
    title: 'Gabungkan PDF',
    shortLabel: 'Gabung PDF',
    category: 'merge',
    accept: '.pdf,application/pdf',
    multiple: true,
    minFiles: 2,
    description:
      'Satukan beberapa file PDF (lembar tugas, lampiran, daftar pustaka) sesuai urutan halaman yang Anda atur.',
    inputHint: 'Pilih minimal 2 file PDF (.pdf)',
    outputLabel: 'PDF Gabungan (.pdf)',
  },
  {
    id: 'compress-jpg',
    title: 'Kompres JPG',
    shortLabel: 'Kompres JPG',
    category: 'compress',
    accept: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
    multiple: false,
    minFiles: 1,
    description:
      'Perkecil ukuran file foto/gambar (.jpg) dengan pengaturan kualitas dan dimensi agar ringan saat diunggah.',
    inputHint: 'Pilih 1 file foto/gambar (.jpg, .jpeg, .png)',
    outputLabel: 'JPG Terkompres (.jpg)',
  },
  {
    id: 'compress-word',
    title: 'Kompres Word',
    shortLabel: 'Kompres Word',
    category: 'compress',
    accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    multiple: false,
    minFiles: 1,
    description:
      'Optimalkan gambar tertanam dan arsip internal file Word (.docx) agar ukuran berkas lebih hemat tanpa merusak teks.',
    inputHint: 'Pilih 1 file Word (.docx)',
    outputLabel: 'Word Terkompres (.docx)',
  },
  {
    id: 'compress-pdf',
    title: 'Kompres PDF',
    shortLabel: 'Kompres PDF',
    category: 'compress',
    accept: '.pdf,application/pdf',
    multiple: false,
    minFiles: 1,
    description:
      'Kurangi ukuran berkas PDF agar memenuhi batas maksimal unggahan tugas UT dengan pilihan tingkat kompresi.',
    inputHint: 'Pilih 1 file PDF (.pdf)',
    outputLabel: 'PDF Terkompres (.pdf)',
  },
];

export type PdfPageSizeOption = 'A4' | 'LETTER' | 'FIT';
export type WordCompressLevel = 'light' | 'balanced' | 'maximum';
export type PdfCompressLevel = 'structural' | 'balanced' | 'maximum';

export type CompressionTargetId =
  | 'under-10mb'
  | 'under-5mb'
  | 'under-1mb'
  | 'under-500kb'
  | 'under-200kb'
  | 'under-100kb'
  | 'manual';

export interface CompressionTargetMeta {
  id: Exclude<CompressionTargetId, 'manual'>;
  label: string;
  shortLabel: string;
  maxBytes: number;
  utHint: string;
}

export const COMPRESSION_TARGET_OPTIONS: readonly CompressionTargetMeta[] = [
  {
    id: 'under-10mb',
    label: 'Di bawah 10 MB',
    shortLabel: '< 10 MB',
    maxBytes: 10 * 1024 * 1024,
    utHint: 'Laporan PKP / PKM',
  },
  {
    id: 'under-5mb',
    label: 'Di bawah 5 MB',
    shortLabel: '< 5 MB',
    maxBytes: 5 * 1024 * 1024,
    utHint: 'Tugas & lampiran besar',
  },
  {
    id: 'under-1mb',
    label: 'Di bawah 1 MB',
    shortLabel: '< 1 MB',
    maxBytes: 1024 * 1024,
    utHint: 'Standar portal Tuton & SIA',
  },
  {
    id: 'under-500kb',
    label: 'Di bawah 500 KB',
    shortLabel: '< 500 KB',
    maxBytes: 500 * 1024,
    utHint: 'Scan KTP / KTM / berkas',
  },
  {
    id: 'under-200kb',
    label: 'Di bawah 200 KB',
    shortLabel: '< 200 KB',
    maxBytes: 200 * 1024,
    utHint: 'Formulir & surat ketat',
  },
  {
    id: 'under-100kb',
    label: 'Di bawah 100 KB',
    shortLabel: '< 100 KB',
    maxBytes: 100 * 1024,
    utHint: 'Pasfoto & unggah mini',
  },
];

export const JPG_READABLE_LADDER: ReadonlyArray<{ maxDim: number; quality: number }> = [
  { maxDim: 0, quality: 0.93 },
  { maxDim: 0, quality: 0.86 },
  { maxDim: 1920, quality: 0.80 },
  { maxDim: 1600, quality: 0.74 },
  { maxDim: 1280, quality: 0.68 },
  { maxDim: 1080, quality: 0.60 },
  { maxDim: 920, quality: 0.52 },
  { maxDim: 780, quality: 0.44 },
  { maxDim: 680, quality: 0.36 },
];

export const WORD_READABLE_LADDER: ReadonlyArray<{ maxDim: number; quality: number }> = [
  { maxDim: 1920, quality: 0.90 },
  { maxDim: 1600, quality: 0.82 },
  { maxDim: 1280, quality: 0.72 },
  { maxDim: 1080, quality: 0.62 },
  { maxDim: 900, quality: 0.52 },
  { maxDim: 760, quality: 0.44 },
];

export const PDF_READABLE_LADDER: ReadonlyArray<{
  scale: number;
  quality: number;
  label: string;
}> = [
  { scale: 1.65, quality: 0.78, label: 'Resolusi Tinggi' },
  { scale: 1.42, quality: 0.68, label: 'Tajam & Ramping' },
  { scale: 1.24, quality: 0.56, label: 'Kompak & Seimbang' },
  { scale: 1.05, quality: 0.44, label: 'Hemat Terjaga' },
  { scale: 0.86, quality: 0.32, label: 'Kompresi Ekstra' },
];

export function computeEffectiveCompressionTarget(
  fileBytes: number,
  requestedTargetBytes: number
): number {
  const safeRequested = Math.max(8 * 1024, requestedTargetBytes);
  if (!Number.isFinite(fileBytes) || fileBytes <= 0) {
    return safeRequested;
  }
  // If original is already under target (e.g., re-compressing), step gently lower without bloating
  if (fileBytes <= safeRequested) {
    return Math.max(8 * 1024, Math.min(safeRequested, Math.floor(fileBytes * 0.92)));
  }
  return safeRequested;
}

/**
 * Returns the sweet-spot target size (~85% of cap, e.g., ~8.5 MB for < 10 MB,
 * ~4.25 MB for < 5 MB, ~870 KB for < 1 MB) so outputs land comfortably below the
 * selected limit while preserving maximum sharpness and avoiding blurry over-compression.
 */
export function computeSweetSpotTargetBytes(effectiveCeilingBytes: number): number {
  const safeCeiling = Math.max(8 * 1024, effectiveCeilingBytes);
  if (safeCeiling >= 8 * 1024 * 1024) {
    return Math.round(safeCeiling * 0.85);
  }
  if (safeCeiling >= 3 * 1024 * 1024) {
    return Math.round(safeCeiling * 0.85);
  }
  return Math.round(safeCeiling * 0.86);
}

export function computePdfPageImageBudget(
  targetMaxBytes: number,
  numPages: number
): {
  totalImageBudgetBytes: number;
  perPageBudgetBytes: number;
  ceilingImageBudgetBytes: number;
  perPageCeilingBytes: number;
} {
  const safePages = Math.max(1, Math.round(numPages));
  const wrapperOverhead = safePages * 520 + 24 * 1024;
  // Sweet spot (~85% of cap minus wrapper overhead, e.g. ~8.3 MB images -> ~8.5 MB final PDF for 10 MB)
  const sweetRawPool = computeSweetSpotTargetBytes(targetMaxBytes) - wrapperOverhead;
  const totalImageBudgetBytes = Math.max(safePages * 950, sweetRawPool);
  const perPageBudgetBytes = Math.max(950, Math.floor(totalImageBudgetBytes / safePages));

  // Hard ceiling reserves 4% + wrapper overhead so outputPdf.save() strictly finishes <= targetMaxBytes
  const ceilingRawPool = Math.floor(targetMaxBytes * 0.96) - wrapperOverhead;
  const ceilingImageBudgetBytes = Math.max(totalImageBudgetBytes, ceilingRawPool);
  const perPageCeilingBytes = Math.max(950, Math.floor(ceilingImageBudgetBytes / safePages));

  return {
    totalImageBudgetBytes,
    perPageBudgetBytes,
    ceilingImageBudgetBytes,
    perPageCeilingBytes,
  };
}

export function computeDownscaleQualityAndEdge(
  currentBytes: number,
  budgetBytes: number,
  currentQuality: number,
  currentMaxEdge: number
): { quality: number; maxEdge: number } {
  const safeCurrent = Math.max(1, currentBytes);
  const safeBudget = Math.max(800, budgetBytes);
  const ratio = Math.min(0.96, safeBudget / safeCurrent);

  const nextQuality = Math.max(
    0.14,
    Number((currentQuality * Math.pow(ratio, 0.36)).toFixed(2))
  );
  // Preserve text sharpness by lowering JPEG quality first before shrinking pixel dimensions
  const needsEdgeShrink = nextQuality <= 0.30 || safeCurrent > safeBudget * 1.95;
  const edgeFactor = needsEdgeShrink
    ? Math.max(0.55, Math.min(0.92, Math.sqrt(ratio) * 1.08))
    : 1;
  const nextMaxEdge = Math.max(
    180,
    Math.round((currentMaxEdge > 0 ? currentMaxEdge : 1280) * edgeFactor)
  );

  return { quality: nextQuality, maxEdge: nextMaxEdge };
}

export function getCompressionTargetMeta(
  id: CompressionTargetId
): CompressionTargetMeta | null {
  if (id === 'manual') return null;
  return COMPRESSION_TARGET_OPTIONS.find((item) => item.id === id) ?? null;
}

export function recommendCompressionTarget(
  fileBytes: number
): Exclude<CompressionTargetId, 'manual'> {
  if (!Number.isFinite(fileBytes) || fileBytes <= 0) return 'under-1mb';
  if (fileBytes > 10 * 1024 * 1024) return 'under-10mb';
  if (fileBytes > 5 * 1024 * 1024) return 'under-5mb';
  if (fileBytes > 1024 * 1024) return 'under-1mb';
  if (fileBytes > 500 * 1024) return 'under-500kb';
  if (fileBytes > 200 * 1024) return 'under-200kb';
  return 'under-100kb';
}

export function pickBestReadableCandidate<T extends { bytes: Uint8Array }>(
  candidates: readonly T[],
  targetMaxBytes: number
): { chosen: T; targetMet: boolean } {
  if (candidates.length === 0) {
    throw new Error('Tidak ada kandidat kompresi yang tersedia.');
  }
  const firstMatch = candidates.find((item) => item.bytes.length <= targetMaxBytes);
  if (firstMatch) {
    return { chosen: firstMatch, targetMet: true };
  }
  const smallest = candidates.reduce((best, current) =>
    current.bytes.length < best.bytes.length ? current : best
  );
  return { chosen: smallest, targetMet: smallest.bytes.length <= targetMaxBytes };
}

export const PDF_STREAMING_THRESHOLD_BYTES = 10 * 1024 * 1024; // 10 MB
export const PDF_HEAVY_ADVISORY_BYTES = 25 * 1024 * 1024; // 25 MB

export interface FileMemorySafetyCheck {
  allowed: boolean;
  useStreaming: boolean;
  warning?: string;
  error?: string;
}

export function validateBrowserFileMemoryLimit(
  toolId: DocumentToolId,
  totalBytes: number,
  isMobile: boolean
): FileMemorySafetyCheck {
  const mb = 1024 * 1024;
  const isPdfStreamTool = toolId === 'compress-pdf' || toolId === 'pdf-to-word';

  if (isPdfStreamTool) {
    const hardLimit = isMobile ? 600 * mb : 800 * mb;
    if (totalBytes > hardLimit) {
      return {
        allowed: false,
        useStreaming: true,
        error: `Ukuran berkas (${formatByteSize(totalBytes)}) melebihi batas maksimal ${formatByteSize(hardLimit)} agar memori browser tidak penuh dan layar perangkat tidak blank. Pecah berkas menjadi beberapa bagian lebih kecil terlebih dahulu.`,
      };
    }

    const useStreaming = totalBytes >= 2 * mb;
    if (totalBytes >= PDF_HEAVY_ADVISORY_BYTES) {
      return {
        allowed: true,
        useStreaming: true,
        warning: `Berkas besar (${formatByteSize(totalBytes)}) terdeteksi. Mode streaming hemat RAM & jeda pendinginan layar diaktifkan agar HP tetap responsif dan dapat digulir.`,
      };
    }
    return { allowed: true, useStreaming };
  }

  if (toolId === 'compress-word' || toolId === 'word-to-pdf') {
    const hardLimit = isMobile ? 75 * mb : 180 * mb;
    if (totalBytes > hardLimit) {
      return {
        allowed: false,
        useStreaming: false,
        error: `Dokumen Word (${formatByteSize(totalBytes)}) melebihi batas aman memori browser ${isMobile ? 'HP' : 'perangkat'} (${formatByteSize(hardLimit)}). Mengurai arsip Word sebesar ini di browser dapat membuat layar macet atau blank; kurangi/pisahkan lampiran gambar besar di Word terlebih dahulu.`,
      };
    }
    if (totalBytes >= 20 * mb) {
      return {
        allowed: true,
        useStreaming: false,
        warning: `Dokumen Word berukuran besar (${formatByteSize(totalBytes)}). Pemrosesan media dioptimalkan bertahap.`,
      };
    }
    return { allowed: true, useStreaming: false };
  }

  if (toolId === 'merge-pdf') {
    const hardLimit = isMobile ? 85 * mb : 220 * mb;
    if (totalBytes > hardLimit) {
      return {
        allowed: false,
        useStreaming: false,
        error: `Total ukuran PDF gabungan (${formatByteSize(totalBytes)}) melebihi batas aman memori ${isMobile ? 'HP' : 'browser'} (${formatByteSize(hardLimit)}). Gabungkan secara bertahap (maksimal ${formatByteSize(hardLimit)} per sesi) agar perangkat tidak panas atau blank.`,
      };
    }
    return { allowed: true, useStreaming: false };
  }

  // jpg-to-pdf / compress-jpg
  const imageLimit = isMobile ? 60 * mb : 150 * mb;
  if (totalBytes > imageLimit) {
    return {
      allowed: false,
      useStreaming: false,
      error: `Total ukuran gambar (${formatByteSize(totalBytes)}) melebihi batas aman memori perangkat (${formatByteSize(imageLimit)}). Kurangi jumlah atau ukuran berkas per sesi.`,
    };
  }
  return { allowed: true, useStreaming: false };
}

export function clampRenderDimensions(
  width: number,
  height: number,
  maxEdgePx: number
): { width: number; height: number; clamped: boolean } {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  if (maxEdgePx <= 0) {
    return { width: safeW, height: safeH, clamped: false };
  }
  const longest = Math.max(safeW, safeH);
  if (longest <= maxEdgePx) {
    return { width: safeW, height: safeH, clamped: false };
  }
  const ratio = maxEdgePx / longest;
  return {
    width: Math.max(1, Math.round(safeW * ratio)),
    height: Math.max(1, Math.round(safeH * ratio)),
    clamped: true,
  };
}

export function calibratePdfLadderIndex(
  samplePageBytes: number,
  numPages: number,
  targetMaxBytes: number,
  ladderLength: number
): number {
  if (ladderLength <= 1) return 0;
  const safePages = Math.max(1, numPages);
  const estimatedTotal = Math.max(1, samplePageBytes) * safePages * 1.03;
  if (estimatedTotal <= targetMaxBytes) {
    return 0;
  }
  const ratio = estimatedTotal / Math.max(1, targetMaxBytes);
  if (ratio <= 1.4) return Math.min(1, ladderLength - 1);
  if (ratio <= 2.5) return Math.min(2, ladderLength - 1);
  if (ratio <= 3.6) return Math.min(3, ladderLength - 1);
  return ladderLength - 1;
}

export interface CompressionStats {
  savedBytes: number;
  savedPercent: number;
  isSmaller: boolean;
}

export type ParsedDocBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list-item'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; dataUri: string; mimeType: 'image/jpeg' | 'image/png' };

export function formatByteSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function calculateCompressionStats(
  originalBytes: number,
  outputBytes: number
): CompressionStats {
  if (!Number.isFinite(originalBytes) || originalBytes <= 0) {
    return { savedBytes: 0, savedPercent: 0, isSmaller: false };
  }
  const savedBytes = originalBytes - outputBytes;
  const savedPercent = Number(((savedBytes / originalBytes) * 100).toFixed(1));
  return {
    savedBytes,
    savedPercent,
    isSmaller: savedBytes > 0,
  };
}

export function reorderListItem<T>(
  items: readonly T[],
  index: number,
  direction: 'up' | 'down'
): T[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (
    index < 0 ||
    index >= items.length ||
    targetIndex < 0 ||
    targetIndex >= items.length
  ) {
    return [...items];
  }
  const copy = [...items];
  const [moved] = copy.splice(index, 1);
  copy.splice(targetIndex, 0, moved);
  return copy;
}

export function sanitizeOutputFileName(
  originalName: string,
  suffix: string,
  targetExt: string
): string {
  const cleanExt = targetExt.startsWith('.') ? targetExt.slice(1) : targetExt;
  const trimmed = originalName.trim() || 'dokumen';
  const withoutExt = trimmed.replace(/\.[^/.]+$/, '');
  const safeBase = withoutExt
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || 'dokumen';
  const cleanSuffix = suffix ? `-${suffix.replace(/^-+/, '')}` : '';
  return `${safeBase}${cleanSuffix}.${cleanExt}`;
}

export function normalizeWinAnsiText(input: string): string {
  return input
    .replace(/\u00a0/g, ' ')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u2022\u25CF\u25AA]/g, '-')
    .replace(/\u00d7/g, 'x')
    .replace(/\u00f7/g, '/')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[^\x09\x0A\x20-\xFF]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function decodeHtmlEntities(raw: string): string {
  return raw
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function stripTagsToText(htmlFragment: string): string {
  const withLineBreaks = htmlFragment.replace(/<br\s*\/?>/gi, '\n');
  const plain = withLineBreaks.replace(/<[^>]+>/g, ' ');
  return normalizeWinAnsiText(decodeHtmlEntities(plain));
}

export function extractDocBlocksFromHtml(html: string): ParsedDocBlock[] {
  const blocks: ParsedDocBlock[] = [];
  const tokenRegex =
    /<(h[1-4]|p|li|blockquote|tr)\b[^>]*>([\s\S]*?)<\/\1>|<img\b[^>]*\bsrc=["'](data:image\/(?:jpeg|jpg|png);base64,[^"']+)["'][^>]*>/gi;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(html)) !== null) {
    const tag = match[1]?.toLowerCase();
    const innerHtml = match[2] ?? '';
    const imgDataUri = match[3];

    if (imgDataUri) {
      const mimeType: 'image/jpeg' | 'image/png' = imgDataUri.startsWith('data:image/png')
        ? 'image/png'
        : 'image/jpeg';
      blocks.push({ type: 'image', dataUri: imgDataUri, mimeType });
      continue;
    }

    if (!tag) continue;

    // Extract inline images appearing inside <p> or <li> first so illustrations are preserved
    const inlineImgRegex =
      /<img\b[^>]*\bsrc=["'](data:image\/(?:jpeg|jpg|png);base64,[^"']+)["'][^>]*>/gi;
    let imgMatch: RegExpExecArray | null;
    while ((imgMatch = inlineImgRegex.exec(innerHtml)) !== null) {
      const src = imgMatch[1];
      const mimeType: 'image/jpeg' | 'image/png' = src.startsWith('data:image/png')
        ? 'image/png'
        : 'image/jpeg';
      blocks.push({ type: 'image', dataUri: src, mimeType });
    }

    const text = stripTagsToText(innerHtml);
    if (!text) continue;

    if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const level = Number(tag.slice(1)) as 1 | 2 | 3 | 4;
      blocks.push({ type: 'heading', level, text });
    } else if (tag === 'li') {
      blocks.push({ type: 'list-item', text });
    } else if (tag === 'blockquote') {
      blocks.push({ type: 'quote', text });
    } else {
      blocks.push({ type: 'paragraph', text });
    }
  }

  if (blocks.length === 0) {
    const fallback = stripTagsToText(html);
    if (fallback) {
      for (const line of fallback.split('\n')) {
        const clean = line.trim();
        if (clean) blocks.push({ type: 'paragraph', text: clean });
      }
    }
  }

  return blocks;
}

export interface PdfTextCoordinateItem {
  str: string;
  x: number;
  y: number;
  hasEOL?: boolean;
}

export function groupPdfTextItemsIntoLines(
  items: readonly PdfTextCoordinateItem[]
): string[] {
  const nonEmpty = items.filter((item) => item.str.trim().length > 0 || item.hasEOL);
  if (nonEmpty.length === 0) return [];

  // Group items sharing a horizontal baseline (Y coordinate within 4 PDF points)
  const rows: Array<{ y: number; entries: PdfTextCoordinateItem[] }> = [];
  for (const item of nonEmpty) {
    if (!item.str.trim()) continue;
    const existingRow = rows.find((row) => Math.abs(row.y - item.y) <= 4);
    if (existingRow) {
      existingRow.entries.push(item);
    } else {
      rows.push({ y: item.y, entries: [item] });
    }
  }

  // PDF coordinates grow bottom-to-top: higher Y appears higher on the page
  rows.sort((a, b) => b.y - a.y);

  return rows
    .map((row) => {
      row.entries.sort((a, b) => a.x - b.x);
      return row.entries
        .map((entry) => entry.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    })
    .filter((line) => line.length > 0);
}

export async function mergePdfBuffers(
  pdfBuffers: readonly Uint8Array[]
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  if (pdfBuffers.length === 0) {
    throw new Error('Pilih minimal satu file PDF untuk digabungkan.');
  }

  const mergedPdf = await PDFDocument.create();
  for (const buffer of pdfBuffers) {
    const sourcePdf = await PDFDocument.load(buffer, { ignoreEncryption: true });
    const indices = sourcePdf.getPageIndices();
    const copiedPages = await mergedPdf.copyPages(sourcePdf, indices);
    for (const page of copiedPages) {
      mergedPdf.addPage(page);
    }
  }

  const bytes = await mergedPdf.save({ useObjectStreams: true });
  return {
    bytes,
    pageCount: mergedPdf.getPageCount(),
  };
}

export async function createPdfFromImageBuffers(
  images: ReadonlyArray<{ bytes: Uint8Array; mimeType: 'image/jpeg' | 'image/png' }>,
  options: { pageSize: PdfPageSizeOption; marginPt: number }
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  if (images.length === 0) {
    throw new Error('Pilih minimal satu gambar untuk dikonversi ke PDF.');
  }

  const pdfDoc = await PDFDocument.create();
  const A4_DIMS: [number, number] = [595.28, 841.89];
  const LETTER_DIMS: [number, number] = [612, 792];

  for (const img of images) {
    const embedded =
      img.mimeType === 'image/png'
        ? await pdfDoc.embedPng(img.bytes)
        : await pdfDoc.embedJpg(img.bytes);

    const imgWidth = embedded.width;
    const imgHeight = embedded.height;

    if (options.pageSize === 'FIT') {
      const margin = Math.max(0, options.marginPt);
      const page = pdfDoc.addPage([imgWidth + margin * 2, imgHeight + margin * 2]);
      page.drawImage(embedded, {
        x: margin,
        y: margin,
        width: imgWidth,
        height: imgHeight,
      });
      continue;
    }

    const [baseW, baseH] = options.pageSize === 'LETTER' ? LETTER_DIMS : A4_DIMS;
    const landscape = imgWidth > imgHeight * 1.15;
    const pageW = landscape ? baseH : baseW;
    const pageH = landscape ? baseW : baseH;
    const page = pdfDoc.addPage([pageW, pageH]);

    const margin = Math.max(0, Math.min(options.marginPt, Math.min(pageW, pageH) / 4));
    const maxW = Math.max(20, pageW - margin * 2);
    const maxH = Math.max(20, pageH - margin * 2);
    const scale = Math.min(maxW / imgWidth, maxH / imgHeight);
    const drawW = imgWidth * scale;
    const drawH = imgHeight * scale;

    page.drawImage(embedded, {
      x: (pageW - drawW) / 2,
      y: (pageH - drawH) / 2,
      width: drawW,
      height: drawH,
    });
  }

  const bytes = await pdfDoc.save({ useObjectStreams: true });
  return {
    bytes,
    pageCount: pdfDoc.getPageCount(),
  };
}

export interface WordPageInput {
  pageNumber: number;
  lines: string[];
  imageBytes?: Uint8Array;
  imageWidth?: number;
  imageHeight?: number;
}

export async function createDocxFromPages(
  pages: readonly WordPageInput[],
  docTitle = 'Hasil Konversi Dokumen'
): Promise<Uint8Array> {
  const children: Paragraph[] = [];

  pages.forEach((page, pageIdx) => {
    if (pageIdx > 0) {
      children.push(
        new Paragraph({
          children: [new PageBreak()],
        })
      );
    }

    if (page.lines.length > 0) {
      page.lines.forEach((line, lineIdx) => {
        const isHeading = lineIdx === 0 && line.length <= 90 && page.lines.length > 1;
        children.push(
          new Paragraph({
            heading: isHeading ? HeadingLevel.HEADING_2 : undefined,
            spacing: { after: 140, line: 276 },
            children: [
              new TextRun({
                text: line,
                size: isHeading ? 26 : 22,
                bold: isHeading,
              }),
            ],
          })
        );
      });
    } else if (page.imageBytes && page.imageBytes.length > 0) {
      const targetWidth = Math.min(560, Math.max(200, page.imageWidth ?? 520));
      const aspect =
        page.imageWidth && page.imageHeight && page.imageWidth > 0
          ? page.imageHeight / page.imageWidth
          : 1.414;
      const targetHeight = Math.round(targetWidth * aspect);

      children.push(
        new Paragraph({
          spacing: { after: 120 },
          children: [
            new ImageRun({
              type: 'jpg',
              data: page.imageBytes,
              transformation: {
                width: targetWidth,
                height: targetHeight,
              },
            }),
          ],
        })
      );
    } else {
      children.push(
        new Paragraph({
          spacing: { after: 120 },
          children: [
            new TextRun({
              text: `(Halaman ${page.pageNumber} tidak memuat teks yang dapat diekstrak)`,
              italics: true,
              size: 20,
            }),
          ],
        })
      );
    }
  });

  if (children.length === 0) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'Dokumen kosong.' })],
      })
    );
  }

  const doc = new Document({
    title: docTitle,
    creator: 'Alat Dokumen Portal UT',
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const arrayBuffer = await Packer.toArrayBuffer(doc);
  return new Uint8Array(arrayBuffer);
}

export async function compressDocxZipBuffer(
  docxBytes: Uint8Array,
  recompressImage?: (bytes: Uint8Array, ext: string) => Promise<Uint8Array | null>
): Promise<{ bytes: Uint8Array; imagesFound: number; imagesCompressed: number }> {
  const zip = await JSZip.loadAsync(docxBytes);
  const mediaEntries = Object.keys(zip.files).filter((path) => {
    const lower = path.toLowerCase();
    return (
      lower.startsWith('word/media/') &&
      !zip.files[path].dir &&
      (lower.endsWith('.jpg') ||
        lower.endsWith('.jpeg') ||
        lower.endsWith('.png'))
    );
  });

  let imagesCompressed = 0;

  if (recompressImage && mediaEntries.length > 0) {
    for (const entryPath of mediaEntries) {
      const file = zip.files[entryPath];
      const ext = entryPath.split('.').pop()?.toLowerCase() ?? 'jpg';
      const originalMedia = await file.async('uint8array');
      const smallerMedia = await recompressImage(originalMedia, ext);
      if (smallerMedia && smallerMedia.length > 0 && smallerMedia.length < originalMedia.length) {
        zip.file(entryPath, smallerMedia);
        imagesCompressed += 1;
      }
    }
  }

  const compressedBytes = await zip.generateAsync({
    type: 'uint8array',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  return {
    bytes: compressedBytes,
    imagesFound: mediaEntries.length,
    imagesCompressed,
  };
}

export async function structuralCompressPdfBuffer(
  pdfBytes: Uint8Array
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const source = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
  const rebuilt = await PDFDocument.create();
  const copied = await rebuilt.copyPages(source, source.getPageIndices());
  for (const page of copied) {
    rebuilt.addPage(page);
  }
  const bytes = await rebuilt.save({
    useObjectStreams: true,
    objectsPerTick: 50,
  });
  return {
    bytes,
    pageCount: rebuilt.getPageCount(),
  };
}
