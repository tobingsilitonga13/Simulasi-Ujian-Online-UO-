import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  FileArchive,
  FileImage,
  FileOutput,
  Files,
  FileSpreadsheet,
  FileText,
  Layers,
  Loader2,
  Minimize2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  calculateCompressionStats,
  COMPRESSION_TARGET_OPTIONS,
  CompressionTargetId,
  DOCUMENT_TOOLS,
  DocumentToolId,
  formatByteSize,
  getCompressionTargetMeta,
  PdfCompressLevel,
  PdfPageSizeOption,
  recommendCompressionTarget,
  reorderListItem,
  validateBrowserFileMemoryLimit,
  WordCompressLevel,
} from '../utils/documentTools';
import {
  compressJpgFileBrowser,
  compressPdfFileBrowser,
  compressWordFileBrowser,
  convertImagesToPdfBrowser,
  convertPdfToWordBrowser,
  convertWordToPdfBrowser,
  mergePdfFilesBrowser,
  ProcessedDocumentResult,
} from '../utils/documentBrowserConverters';
import { RoughHighlight } from './RoughHighlight';
import { MorphingGlassButton } from './MorphingGlassButton';

interface DocumentToolsAppProps {
  selectedToolId?: DocumentToolId;
  onToolChange?: (toolId: DocumentToolId) => void;
  disabledToolIds?: readonly string[];
}

const TOOL_ICONS: Record<
  DocumentToolId,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  'word-to-pdf': FileOutput,
  'jpg-to-pdf': FileImage,
  'pdf-to-word': FileText,
  'merge-pdf': Layers,
  'compress-jpg': Minimize2,
  'compress-word': FileArchive,
  'compress-pdf': FileSpreadsheet,
};

const TOOL_ACCENTS: Record<
  DocumentToolId,
  { badgeClass: string; activeBtnClass: string; surfaceTintClass: string }
> = {
  'word-to-pdf': {
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    activeBtnClass: 'bg-[#003B8E] text-white border-[#003B8E]',
    surfaceTintClass: 'from-[#EFF6FF] to-[#E0ECFF] border-blue-200/90',
  },
  'jpg-to-pdf': {
    badgeClass: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    activeBtnClass: 'bg-[#0E7490] text-white border-[#0E7490]',
    surfaceTintClass: 'from-[#ECFEFF] to-[#CFFAFE]/75 border-cyan-200/90',
  },
  'pdf-to-word': {
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    activeBtnClass: 'bg-[#4338CA] text-white border-[#4338CA]',
    surfaceTintClass: 'from-[#EEF2FF] to-[#E0E7FF] border-indigo-200/90',
  },
  'merge-pdf': {
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    activeBtnClass: 'bg-[#0F766E] text-white border-[#0F766E]',
    surfaceTintClass: 'from-[#F0FDFA] to-[#CCFBF1]/80 border-teal-200/90',
  },
  'compress-jpg': {
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    activeBtnClass: 'bg-[#B45309] text-white border-[#B45309]',
    surfaceTintClass: 'from-[#FFFBEB] to-[#FEF3C7]/85 border-amber-200/90',
  },
  'compress-word': {
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
    activeBtnClass: 'bg-[#0369A1] text-white border-[#0369A1]',
    surfaceTintClass: 'from-[#F0F9FF] to-[#E0F2FE] border-sky-200/90',
  },
  'compress-pdf': {
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    activeBtnClass: 'bg-[#BE123C] text-white border-[#BE123C]',
    surfaceTintClass: 'from-[#FFF1F2] to-[#FFE4E6]/85 border-rose-200/90',
  },
};

export const DocumentToolsApp: React.FC<DocumentToolsAppProps> = ({
  selectedToolId,
  onToolChange,
  disabledToolIds = [],
}) => {
  const visibleTools = React.useMemo(() => {
    const filtered = DOCUMENT_TOOLS.filter(
      (tool) => !disabledToolIds.includes(`tool:${tool.id}`)
    );
    return filtered.length > 0 ? filtered : DOCUMENT_TOOLS;
  }, [disabledToolIds]);

  const [activeToolId, setActiveToolId] = useState<DocumentToolId>(selectedToolId ?? 'word-to-pdf');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressText, setProgressText] = useState<string>('');
  const [progressPercent, setProgressPercent] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedDocumentResult | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 1024 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
      : false
  );

  // Contextual tool options
  const [wordToPdfSize, setWordToPdfSize] = useState<'A4' | 'LETTER'>('A4');
  const [jpgPageSize, setJpgPageSize] = useState<PdfPageSizeOption>('A4');
  const [jpgMarginPt, setJpgMarginPt] = useState<number>(20);
  const [compressionTargetId, setCompressionTargetId] =
    useState<CompressionTargetId>('under-1mb');
  const [jpgQuality, setJpgQuality] = useState<number>(75);
  const [jpgMaxDim, setJpgMaxDim] = useState<number>(1280);
  const [wordCompressLevel, setWordCompressLevel] =
    useState<WordCompressLevel>('balanced');
  const [pdfCompressLevel, setPdfCompressLevel] =
    useState<PdfCompressLevel>('balanced');

  const fileInputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!visibleTools.some((t) => t.id === activeToolId)) {
      const fallback = visibleTools[0]?.id ?? 'word-to-pdf';
      setActiveToolId(fallback);
      onToolChange?.(fallback);
    }
  }, [visibleTools, activeToolId, onToolChange]);

  const activeTool =
    visibleTools.find((item) => item.id === activeToolId) ?? visibleTools[0];
  const accent = TOOL_ACCENTS[activeTool.id];
  const ActiveToolIcon = TOOL_ICONS[activeTool.id];

  useEffect(() => {
    const updateViewport = () => {
      setIsMobileViewport(
        window.innerWidth < 1024 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
      );
    };
    window.addEventListener('resize', updateViewport);
    return () => {
      window.removeEventListener('resize', updateViewport);
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!result) {
      setDownloadUrl(null);
      return;
    }
    const url = URL.createObjectURL(result.blob);
    setDownloadUrl(url);
    const previewBlobUrl =
      result.previewDataUrl && result.previewDataUrl.startsWith('blob:')
        ? result.previewDataUrl
        : null;
    return () => {
      URL.revokeObjectURL(url);
      if (previewBlobUrl) {
        URL.revokeObjectURL(previewBlobUrl);
      }
    };
  }, [result]);

  useEffect(() => {
    if (selectedToolId && selectedToolId !== activeToolId) {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
      setActiveToolId(selectedToolId);
      setSelectedFiles([]);
      setResult(null);
      setErrorMessage(null);
      setProgressText('');
      setProgressPercent(null);
      clearInputElement();
    }
  }, [selectedToolId]);

  const clearInputElement = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSwitchTool = (toolId: DocumentToolId) => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setActiveToolId(toolId);
    onToolChange?.(toolId);
    setSelectedFiles([]);
    setResult(null);
    setErrorMessage(null);
    setProgressText('');
    setProgressPercent(null);
    clearInputElement();
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setSelectedFiles([]);
    setResult(null);
    setErrorMessage(null);
    setProgressText('');
    setProgressPercent(null);
    clearInputElement();
  };

  const handleCancelProcess = () => {
    if (abortControllerRef.current) {
      setProgressText('Menghentikan pemrosesan...');
      abortControllerRef.current.abort();
    }
  };

  const applySelectedFiles = (incoming: FileList | File[]) => {
    const incomingArray = Array.from(incoming);
    if (incomingArray.length === 0) return;

    setErrorMessage(null);
    setResult(null);

    if (activeTool.multiple) {
      setSelectedFiles((prev) => [...prev, ...incomingArray]);
    } else {
      const chosen = incomingArray[0];
      setSelectedFiles([chosen]);
      if (activeTool.category === 'compress' && compressionTargetId !== 'manual') {
        setCompressionTargetId(recommendCompressionTarget(chosen.size));
      }
    }
    clearInputElement();
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== index));
    setResult(null);
    setErrorMessage(null);
  };

  const handleMoveFile = (index: number, direction: 'up' | 'down') => {
    setSelectedFiles((prev) => reorderListItem(prev, index, direction));
    setResult(null);
  };

  const totalSelectedBytes = selectedFiles.reduce((acc, f) => acc + f.size, 0);
  const memoryGuard =
    selectedFiles.length > 0
      ? validateBrowserFileMemoryLimit(activeToolId, totalSelectedBytes, isMobileViewport)
      : null;

  const handleRunProcess = async () => {
    if (selectedFiles.length < activeTool.minFiles) {
      setErrorMessage(
        activeTool.minFiles > 1
          ? `Pilih minimal ${activeTool.minFiles} berkas untuk menjalankan ${activeTool.title}.`
          : `Pilih berkas terlebih dahulu untuk menjalankan ${activeTool.title}.`
      );
      return;
    }

    if (memoryGuard && !memoryGuard.allowed && memoryGuard.error) {
      setErrorMessage(memoryGuard.error);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsProcessing(true);
    setErrorMessage(null);
    setResult(null);
    setProgressText('Menyiapkan pemrosesan hemat memori...');
    setProgressPercent(4);

    const onProgress = (msg: string, pct?: number) => {
      setProgressText(msg);
      if (typeof pct === 'number') {
        setProgressPercent(pct);
      }
    };
    const runOpts = { signal: controller.signal, isMobile: isMobileViewport };

    try {
      let processed: ProcessedDocumentResult;
      switch (activeToolId) {
        case 'word-to-pdf':
          processed = await convertWordToPdfBrowser(
            selectedFiles[0],
            wordToPdfSize,
            onProgress,
            runOpts
          );
          break;
        case 'jpg-to-pdf':
          processed = await convertImagesToPdfBrowser(
            selectedFiles,
            { pageSize: jpgPageSize, marginPt: jpgMarginPt },
            onProgress,
            runOpts
          );
          break;
        case 'pdf-to-word':
          processed = await convertPdfToWordBrowser(
            selectedFiles[0],
            onProgress,
            runOpts
          );
          break;
        case 'merge-pdf':
          processed = await mergePdfFilesBrowser(selectedFiles, onProgress, runOpts);
          break;
        case 'compress-jpg':
          processed = await compressJpgFileBrowser(
            selectedFiles[0],
            {
              targetId: compressionTargetId,
              qualityPercent: jpgQuality,
              maxDimension: jpgMaxDim,
            },
            onProgress,
            runOpts
          );
          break;
        case 'compress-word':
          processed = await compressWordFileBrowser(
            selectedFiles[0],
            {
              targetId: compressionTargetId,
              manualLevel: wordCompressLevel,
            },
            onProgress,
            runOpts
          );
          break;
        case 'compress-pdf':
          processed = await compressPdfFileBrowser(
            selectedFiles[0],
            {
              targetId: compressionTargetId,
              manualLevel: pdfCompressLevel,
            },
            onProgress,
            runOpts
          );
          break;
      }
      setProgressPercent(100);
      setResult(processed);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setErrorMessage('Pemrosesan dibatalkan. Anda dapat mengganti berkas atau memilih target lain.');
      } else {
        const msg =
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan saat memproses berkas. Pastikan berkas tidak rusak atau terenkripsi sandi.';
        setErrorMessage(msg);
      }
    } finally {
      abortControllerRef.current = null;
      setIsProcessing(false);
      setProgressText('');
      setProgressPercent(null);
    }
  };

  const recommendedTargetId =
    selectedFiles.length > 0
      ? recommendCompressionTarget(selectedFiles[0].size)
      : 'under-1mb';
  const recommendedTargetMeta = getCompressionTargetMeta(recommendedTargetId);
  const compressionStats = result
    ? calculateCompressionStats(result.originalBytes, result.outputBytes)
    : null;

  return (
    <section
      id="alat-dokumen"
      data-testid="document-tools-app"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6"
    >
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p
            className="text-xs font-bold tracking-wider uppercase mb-1 flex items-center gap-1.5"
            style={{ color: 'var(--theme-secondary)' }}
          >
            <Files className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Utilitas Dokumen Mahasiswa · Gratis Tanpa Batas</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Pusat{' '}
            <RoughHighlight type="underline" color="#0E7490" strokeWidth={2.5} padding={2}>
              Konversi &amp; Kompres
            </RoughHighlight>{' '}
            Dokumen
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1.5 leading-relaxed prose-justify">
            Ubah Word ke PDF, susun JPG ke PDF, ekstrak PDF ke Word, gabungkan PDF, serta kompres JPG, Word, dan PDF langsung di perangkat Anda tanpa mengunggah berkas ke server luar.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-teal-200 bg-teal-50/85 text-teal-900 text-xs font-semibold shrink-0 self-start md:self-auto">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <span>100% Lokal di Browser · Gratis</span>
        </div>
      </div>

      {/* Tool Selector Strip */}
      <div
        role="tablist"
        aria-label="Pilih Alat Dokumen"
        className={`grid gap-2 ${
          visibleTools.length <= 2
            ? 'grid-cols-2'
            : visibleTools.length === 3
              ? 'grid-cols-2 sm:grid-cols-3'
              : visibleTools.length === 4
                ? 'grid-cols-2 sm:grid-cols-4'
                : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
        }`}
      >
        {visibleTools.map((tool, index) => {
          const Icon = TOOL_ICONS[tool.id];
          const isActive = tool.id === activeTool.id;
          const style = TOOL_ACCENTS[tool.id];
          const isLastOdd = visibleTools.length % 2 === 1 && index === visibleTools.length - 1;

          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`doc-tool-tab-${tool.id}`}
              onClick={() => handleSwitchTool(tool.id)}
              className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center lg:justify-start gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap ${
                isLastOdd ? 'col-span-2 sm:col-span-1' : ''
              } ${
                isActive
                  ? `${style.activeBtnClass} shadow-sm`
                  : 'bg-white/90 hover:bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden={true} />
              <span className="truncate">{tool.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Upload, File Queue, Options, Action */}
        <div
          className={`lg:col-span-7 morph-glass-card rounded-3xl border bg-gradient-to-br ${accent.surfaceTintClass} p-5 sm:p-6 space-y-5`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${accent.badgeClass}`}
                >
                  <ActiveToolIcon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                  <span>{activeTool.title}</span>
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  Hasil: {activeTool.outputLabel}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed pt-1">
                {activeTool.description}
              </p>
            </div>
          </div>

          {/* Accessible Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files?.length) {
                applySelectedFiles(e.dataTransfer.files);
              }
            }}
            className={`rounded-xl border-2 border-dashed transition-colors p-5 text-center ${
              isDragging
                ? 'border-sky-600 bg-sky-50/90'
                : 'border-slate-300/90 bg-white/85 hover:border-slate-400'
            }`}
          >
            <input
              ref={fileInputRef}
              id={fileInputId}
              data-testid="doc-file-input"
              type="file"
              accept={activeTool.accept}
              multiple={activeTool.multiple}
              onChange={(e) => {
                if (e.target.files?.length) {
                  applySelectedFiles(e.target.files);
                }
              }}
              className="sr-only"
            />
            <label
              htmlFor={fileInputId}
              className="flex flex-col items-center justify-center gap-2 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                <UploadCloud className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-slate-900">
                  {selectedFiles.length > 0 && activeTool.multiple
                    ? 'Tambah berkas lagi atau seret ke sini'
                    : 'Klik untuk memilih berkas atau seret ke area ini'}
                </p>
                <p className="text-xs text-slate-600">{activeTool.inputHint}</p>
              </div>
            </label>
          </div>

          {/* Selected File List */}
          {selectedFiles.length > 0 && (
            <div className="space-y-2" data-testid="doc-selected-files">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>
                  Berkas Dipilih ({selectedFiles.length})
                </span>
                <span className="font-mono-tabular text-slate-600">
                  Total: {formatByteSize(totalSelectedBytes)}
                </span>
              </div>

              <ul className="space-y-2 max-h-60 overflow-y-auto pr-0.5">
                {selectedFiles.map((file, idx) => (
                  <li
                    key={`${file.name}-${file.size}-${idx}`}
                    className="rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 flex items-center gap-2.5">
                      <span className="font-mono-tabular text-xs font-bold text-slate-500 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                          {file.name}
                        </p>
                        <p className="font-mono-tabular text-[11px] text-slate-500">
                          {formatByteSize(file.size)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {activeTool.multiple && selectedFiles.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleMoveFile(idx, 'up')}
                            disabled={idx === 0 || isProcessing}
                            aria-label={`Naikkan urutan ${file.name}`}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveFile(idx, 'down')}
                            disabled={idx === selectedFiles.length - 1 || isProcessing}
                            aria-label={`Turunkan urutan ${file.name}`}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        disabled={isProcessing}
                        aria-label={`Hapus ${file.name}`}
                        className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {memoryGuard?.warning && memoryGuard.allowed && (
                <div
                  data-testid="doc-memory-warning"
                  className="rounded-xl border border-amber-300/90 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2.5 leading-relaxed"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                  <span>{memoryGuard.warning}</span>
                </div>
              )}

              {memoryGuard && !memoryGuard.allowed && memoryGuard.error && !errorMessage && (
                <div
                  role="alert"
                  data-testid="doc-memory-error"
                  className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 flex items-start gap-2.5 leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
                  <span>{memoryGuard.error}</span>
                </div>
              )}
            </div>
          )}

          {/* Contextual Options */}
          {activeToolId === 'word-to-pdf' && (
            <div className="rounded-xl border border-slate-200/90 bg-white/85 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="word-pdf-size" className="text-xs font-bold text-slate-700">
                Ukuran Halaman PDF
              </label>
              <select
                id="word-pdf-size"
                value={wordToPdfSize}
                onChange={(e) => setWordToPdfSize(e.target.value as 'A4' | 'LETTER')}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
              >
                <option value="A4">A4 (Standar Tugas UT)</option>
                <option value="LETTER">Letter (US)</option>
              </select>
            </div>
          )}

          {activeToolId === 'jpg-to-pdf' && (
            <div className="rounded-xl border border-slate-200/90 bg-white/85 p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="jpg-pdf-size" className="block text-xs font-bold text-slate-700">
                  Ukuran Halaman
                </label>
                <select
                  id="jpg-pdf-size"
                  value={jpgPageSize}
                  onChange={(e) => setJpgPageSize(e.target.value as PdfPageSizeOption)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                >
                  <option value="A4">A4 Otomatis (Portrait/Landscape)</option>
                  <option value="LETTER">Letter</option>
                  <option value="FIT">Sesuai Dimensi Asli Gambar</option>
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="jpg-pdf-margin" className="block text-xs font-bold text-slate-700">
                  Margin Tepi
                </label>
                <select
                  id="jpg-pdf-margin"
                  value={jpgMarginPt}
                  onChange={(e) => setJpgMarginPt(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                >
                  <option value={0}>Tanpa Margin (Penuh)</option>
                  <option value={20}>Margin Standar (20 pt)</option>
                  <option value={36}>Margin Lebar (36 pt)</option>
                </select>
              </div>
            </div>
          )}

          {activeTool.category === 'compress' && (
            <div className="rounded-xl border border-slate-200/90 bg-white/90 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Saran Target Ukuran File (Kebutuhan UT)
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {selectedFiles.length > 0 && recommendedTargetMeta
                      ? `Ukuran awal ${formatByteSize(selectedFiles[0].size)} · Disarankan: ${recommendedTargetMeta.label} (${recommendedTargetMeta.utHint})`
                      : 'Pilih target ukuran maksimal agar hasil kompresi berada di bawah batas yang dipilih'}
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="doc-toggle-manual-compress"
                  onClick={() =>
                    setCompressionTargetId((prev) =>
                      prev === 'manual' ? recommendedTargetId : 'manual'
                    )
                  }
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    compressionTargetId === 'manual'
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
                  }`}
                >
                  {compressionTargetId === 'manual'
                    ? 'Kembali ke Saran Target'
                    : 'Atur Manual'}
                </button>
              </div>

              {compressionTargetId !== 'manual' ? (
                <div className="space-y-2.5">
                  <div
                    role="radiogroup"
                    aria-label="Saran Target Ukuran Kompresi"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                  >
                    {COMPRESSION_TARGET_OPTIONS.map((opt) => {
                      const selected = compressionTargetId === opt.id;
                      const isRecommended =
                        selectedFiles.length > 0 && recommendedTargetId === opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          data-testid={`doc-target-${opt.id}`}
                          onClick={() => setCompressionTargetId(opt.id)}
                          className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                            selected
                              ? `${accent.activeBtnClass} shadow-xs`
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-extrabold whitespace-nowrap">
                              {opt.label}
                            </span>
                            {isRecommended && (
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  selected
                                    ? 'bg-white/20 text-white'
                                    : 'bg-teal-100 text-teal-800'
                                }`}
                              >
                                Saran
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-[11px] mt-0.5 truncate ${
                              selected ? 'text-white/85' : 'text-slate-500'
                            }`}
                          >
                            {opt.utHint}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-teal-800 font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                    <span>
                      Sistem menjaga ketajaman maksimal sedikit di bawah target pilihan Anda (misalnya ~8 MB-an untuk target &lt; 10 MB) agar teks tetap jernih terbaca dan tidak buram.
                    </span>
                  </p>
                </div>
              ) : (
                <div className="pt-1 border-t border-slate-200/80 space-y-3">
                  {activeToolId === 'compress-jpg' && (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <label htmlFor="jpg-quality-range" className="text-xs font-bold text-slate-700">
                          Kualitas Kompresi JPG
                        </label>
                        <span className="font-mono-tabular text-xs font-bold text-amber-800">
                          {jpgQuality}%
                        </span>
                      </div>
                      <input
                        id="jpg-quality-range"
                        type="range"
                        min={30}
                        max={95}
                        step={5}
                        value={jpgQuality}
                        onChange={(e) => setJpgQuality(Number(e.target.value))}
                        className="w-full accent-[#B45309] cursor-pointer"
                      />
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <label htmlFor="jpg-max-dim" className="text-xs font-bold text-slate-700">
                          Batas Lebar/Tinggi Maksimum
                        </label>
                        <select
                          id="jpg-max-dim"
                          value={jpgMaxDim}
                          onChange={(e) => setJpgMaxDim(Number(e.target.value))}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                        >
                          <option value={0}>Ukuran Asli (Tanpa Resize)</option>
                          <option value={1920}>1920 px (Full HD)</option>
                          <option value={1280}>1280 px (Standar Tugas)</option>
                          <option value={800}>800 px (Sangat Ringan)</option>
                        </select>
                      </div>
                    </>
                  )}

                  {activeToolId === 'compress-word' && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label htmlFor="word-compress-level" className="text-xs font-bold text-slate-700">
                        Tingkat Kompresi Media Word
                      </label>
                      <select
                        id="word-compress-level"
                        value={wordCompressLevel}
                        onChange={(e) => setWordCompressLevel(e.target.value as WordCompressLevel)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                      >
                        <option value="light">Ringan (Resolusi Tinggi)</option>
                        <option value="balanced">Seimbang (Disarankan)</option>
                        <option value="maximum">Maksimal (Ukuran Paling Kecil)</option>
                      </select>
                    </div>
                  )}

                  {activeToolId === 'compress-pdf' && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label htmlFor="pdf-compress-level" className="text-xs font-bold text-slate-700">
                        Mode Kompresi PDF
                      </label>
                      <select
                        id="pdf-compress-level"
                        value={pdfCompressLevel}
                        onChange={(e) => setPdfCompressLevel(e.target.value as PdfCompressLevel)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                      >
                        <option value="structural">Ringkas Tanpa Ubah Kualitas Teks</option>
                        <option value="balanced">Seimbang (Disarankan untuk PDF Bergambar)</option>
                        <option value="maximum">Maksimal (Kompresi Agresif)</option>
                      </select>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Error Feedback */}
          {errorMessage && (
            <div
              role="alert"
              data-testid="doc-error-alert"
              className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Live Progress Bar for Large File Streaming */}
          {isProcessing && (
            <div
              data-testid="doc-progress-bar"
              className="rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
                <span className="truncate">{progressText || 'Memproses berkas...'}</span>
                {progressPercent !== null && (
                  <span className="font-mono-tabular text-slate-900 shrink-0">
                    {progressPercent}%
                  </span>
                )}
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${Math.max(4, Math.min(100, progressPercent ?? 12))}%`,
                    backgroundColor: 'var(--theme-secondary)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex-1 min-w-[210px]">
              <MorphingGlassButton
                testId="doc-process-btn"
                onClick={handleRunProcess}
                disabled={
                  isProcessing ||
                  selectedFiles.length < activeTool.minFiles ||
                  (memoryGuard ? !memoryGuard.allowed : false)
                }
                variant="blue-gold"
                leadingIcon={
                  isProcessing ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  ) : (
                    <ActiveToolIcon className="w-4 h-4 shrink-0" aria-hidden={true} />
                  )
                }
                label={
                  isProcessing
                    ? progressText || 'Memproses berkas...'
                    : `Jalankan ${activeTool.title}`
                }
              />
            </div>

            {isProcessing && (
              <button
                type="button"
                data-testid="doc-cancel-btn"
                onClick={handleCancelProcess}
                className="px-4 py-3 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-xs sm:text-sm font-bold text-rose-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Batalkan</span>
              </button>
            )}

            {(selectedFiles.length > 0 || result) && !isProcessing && (
              <button
                type="button"
                data-testid="doc-reset-btn"
                onClick={handleReset}
                className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Output / Result & Guidance */}
        <div className="lg:col-span-5 space-y-4">
          {result && downloadUrl ? (
            <div
              data-testid="doc-result-panel"
              className="rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]/75 p-5 sm:p-6 surface-elevated space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    Proses Selesai
                  </p>
                  <h2
                    data-testid="doc-output-filename"
                    className="text-base font-extrabold text-slate-900 truncate mt-0.5"
                  >
                    {result.fileName}
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {result.detailSummary}
              </p>

              {result.readabilityNote && (
                <div
                  data-testid="doc-readability-note"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                    result.targetMet === false
                      ? 'border-amber-300 bg-amber-50/90 text-amber-950'
                      : 'border-emerald-200 bg-white/85 text-emerald-950'
                  }`}
                >
                  {result.readabilityNote}
                </div>
              )}

              {/* Size Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-emerald-200 bg-white/85 p-2.5">
                  <p className="text-[11px] font-semibold text-slate-500">Ukuran Awal</p>
                  <p
                    data-testid="doc-original-size"
                    className="font-mono-tabular text-xs sm:text-sm font-bold text-slate-900 mt-0.5"
                  >
                    {formatByteSize(result.originalBytes)}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white/85 p-2.5">
                  <p className="text-[11px] font-semibold text-slate-500">Ukuran Hasil</p>
                  <p
                    data-testid="doc-output-size"
                    className="font-mono-tabular text-xs sm:text-sm font-bold text-emerald-800 mt-0.5"
                  >
                    {formatByteSize(result.outputBytes)}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white/85 p-2.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {compressionStats?.isSmaller ? 'Penghematan' : 'Halaman'}
                  </p>
                  <p className="font-mono-tabular text-xs sm:text-sm font-bold text-emerald-700 mt-0.5">
                    {compressionStats?.isSmaller
                      ? `-${compressionStats.savedPercent}%`
                      : result.pageCount
                        ? `${result.pageCount} hal`
                        : 'Siap'}
                  </p>
                </div>
              </div>

              {result.previewDataUrl && (
                <div className="rounded-xl border border-emerald-200 bg-white p-2">
                  <img
                    src={result.previewDataUrl}
                    alt={`Pratinjau hasil ${result.fileName}`}
                    className="w-full max-h-48 object-contain rounded-lg"
                  />
                </div>
              )}

              <MorphingGlassButton
                as="a"
                href={downloadUrl}
                download={result.fileName}
                testId="doc-download-link"
                variant="emerald-gold"
                leadingIcon={<Download className="w-4 h-4 shrink-0" aria-hidden="true" />}
                label={`Unduh Hasil (${formatByteSize(result.outputBytes)})`}
              />
            </div>
          ) : (
            <div
              data-testid="doc-empty-result"
              className="morph-glass-card rounded-3xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: 'var(--theme-primary)' }}
                >
                  <ActiveToolIcon className="w-4 h-4" aria-hidden={true} />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Siap Memproses Berkas
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hasil unduhan akan muncul di panel ini
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-teal-700 mt-0.5">01.</span>
                  <span>
                    Pilih berkas dari komputer atau ponsel Anda di panel sebelah kiri.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-teal-700 mt-0.5">02.</span>
                  <span>
                    Untuk <strong>JPG ke PDF</strong> dan <strong>Gabungkan PDF</strong>, Anda dapat mengatur urutan berkas sebelum diproses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-teal-700 mt-0.5">03.</span>
                  <span>
                    Seluruh konversi dan kompresi berjalan lokal di perangkat tanpa kuota berbayar atau tanda air.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {/* Compact Tool Directory Summary */}
          <div className="panel-theme-card rounded-2xl border p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--theme-primary)' }}>
              Kebutuhan Dokumen Mahasiswa UT
            </p>
            <p className="text-xs text-slate-700 leading-relaxed prose-justify">
              Mendukung penyusunan tugas Tutorial Online (Tuton), laporan praktik PKP/PKM, lampiran scan KTP/surat pernyataan, hingga pengecilan ukuran PDF agar sesuai syarat maksimal sistem unggah tugas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
