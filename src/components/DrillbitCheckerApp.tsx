import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  FileSearch,
  FileText,
  Info,
  Loader2,
  MessageCircle,
  PenLine,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { ProdiId } from '../types/exam';
import { extractPlainTextFromDocumentFile } from '../utils/documentBrowserConverters';
import {
  analyzeDrillbitSimilarity,
  buildWhatsAppParaphraseUrl,
  DrillbitAnalysisResult,
  measureParaphraseImprovement,
  SAMPLE_DRILLBIT_DRAFT,
} from '../utils/drillbitChecker';
import { MorphingGlassButton } from './MorphingGlassButton';

export type DrillbitSubTab = 'checker' | 'bantuan';

interface DrillbitCheckerAppProps {
  studentName?: string;
  activeProdi?: ProdiId | null;
  initialTab?: DrillbitSubTab;
  activeSubTab?: DrillbitSubTab;
  onSubTabChange?: (tab: DrillbitSubTab) => void;
  externalDraftText?: string | null;
  draftNonce?: number;
}

function getInitialSubTab(propTab?: DrillbitSubTab): DrillbitSubTab {
  if (propTab) return propTab;
  if (typeof window !== 'undefined') {
    const tab = new URLSearchParams(window.location.search).get('tab')?.toLowerCase();
    if (tab === 'bantuan' || tab === 'parafrase' || tab === 'whatsapp') {
      return 'bantuan';
    }
  }
  return 'checker';
}

export const DrillbitCheckerApp: React.FC<DrillbitCheckerAppProps> = ({
  initialTab,
  activeSubTab,
  onSubTabChange,
  externalDraftText,
  draftNonce,
}) => {
  const [activeTab, setActiveTab] = useState<DrillbitSubTab>(() =>
    activeSubTab ?? getInitialSubTab(initialTab)
  );

  useEffect(() => {
    if (activeSubTab && activeSubTab !== activeTab) {
      setActiveTab(activeSubTab);
    }
  }, [activeSubTab]);

  // Single-draft checker state (no external reference document required)
  const [draftText, setDraftText] = useState('');
  const [excludeBibliography, setExcludeBibliography] = useState(true);
  const [excludeQuotes, setExcludeQuotes] = useState(false);
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DrillbitAnalysisResult | null>(null);

  // Side-by-side manual paraphrase assistant state
  const [selectedSentenceIdx, setSelectedSentenceIdx] = useState<number | null>(null);
  const [rewriteInput, setRewriteInput] = useState('');

  useEffect(() => {
    if (!externalDraftText || !draftNonce) return;
    setActiveTab('checker');
    setFileError(null);
    setDraftText(externalDraftText);
    const result = analyzeDrillbitSimilarity(externalDraftText, '', {
      excludeBibliography,
      excludeQuotes,
    });
    setAnalysis(result);
    const firstFlagged =
      result.sentences.find(
        (s) => s.status === 'exact' || s.status === 'partial' || s.aiSignalPercent >= 25
      ) ?? result.sentences[0] ?? null;
    if (firstFlagged) {
      setSelectedSentenceIdx(firstFlagged.index);
      setRewriteInput(firstFlagged.text);
    } else {
      setSelectedSentenceIdx(null);
      setRewriteInput('');
    }
  }, [draftNonce, externalDraftText]);

  const draftInputRef = useRef<HTMLInputElement>(null);

  const switchSubTab = (nextTab: DrillbitSubTab) => {
    setActiveTab(nextTab);
    onSubTabChange?.(nextTab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const selectedSentence = useMemo(() => {
    if (!analysis || selectedSentenceIdx === null) return null;
    return analysis.sentences.find((s) => s.index === selectedSentenceIdx) ?? null;
  }, [analysis, selectedSentenceIdx]);

  const paraphraseMetrics = useMemo(() => {
    if (!selectedSentence) return null;
    return measureParaphraseImprovement(selectedSentence.text, rewriteInput);
  }, [selectedSentence, rewriteInput]);

  const waHref = useMemo(() => buildWhatsAppParaphraseUrl(), []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setFileError(null);
    setIsLoadingFile(true);
    try {
      const extracted = await extractPlainTextFromDocumentFile(file);
      setDraftText(extracted);
      setAnalysis(null);
      setSelectedSentenceIdx(null);
    } catch (err) {
      setFileError(
        err instanceof Error
          ? err.message
          : 'Gagal membaca teks dari berkas yang dipilih.'
      );
    } finally {
      setIsLoadingFile(false);
    }
  };

  const handleRunCheck = () => {
    setFileError(null);
    const trimmed = draftText.trim();
    if (trimmed.length < 30) {
      setFileError('Masukkan atau unggah teks naskah mahasiswa minimal 30 karakter terlebih dahulu.');
      return;
    }

    const result = analyzeDrillbitSimilarity(draftText, '', {
      excludeBibliography,
      excludeQuotes,
    });
    setAnalysis(result);

    const firstFlagged =
      result.sentences.find(
        (s) => s.status === 'exact' || s.status === 'partial' || s.aiSignalPercent >= 25
      ) ?? null;
    if (firstFlagged) {
      setSelectedSentenceIdx(firstFlagged.index);
      setRewriteInput(firstFlagged.text);
    } else {
      setSelectedSentenceIdx(null);
      setRewriteInput('');
    }
  };

  const handleLoadSample = () => {
    setFileError(null);
    setDraftText(SAMPLE_DRILLBIT_DRAFT);
    const result = analyzeDrillbitSimilarity(SAMPLE_DRILLBIT_DRAFT, '', {
      excludeBibliography,
      excludeQuotes,
    });
    setAnalysis(result);
    const firstFlagged =
      result.sentences.find((s) => s.status === 'exact' || s.aiSignalPercent >= 25) ??
      result.sentences[0];
    if (firstFlagged) {
      setSelectedSentenceIdx(firstFlagged.index);
      setRewriteInput(firstFlagged.text);
    }
  };

  const handleApplyParaphraseToDraft = () => {
    if (!selectedSentence) return;
    const cleanRewrite = rewriteInput.trim();
    if (!cleanRewrite) return;

    const updatedDraft = draftText.includes(selectedSentence.text)
      ? draftText.replace(selectedSentence.text, cleanRewrite)
      : draftText;

    setDraftText(updatedDraft);
    const nextResult = analyzeDrillbitSimilarity(updatedDraft, '', {
      excludeBibliography,
      excludeQuotes,
    });
    setAnalysis(nextResult);

    const nextFlagged =
      nextResult.sentences.find(
        (s) => s.status === 'exact' || s.status === 'partial' || s.aiSignalPercent >= 25
      ) ?? null;
    if (nextFlagged) {
      setSelectedSentenceIdx(nextFlagged.index);
      setRewriteInput(nextFlagged.text);
    } else {
      setSelectedSentenceIdx(null);
      setRewriteInput('');
    }
  };

  const handleResetAll = () => {
    setDraftText('');
    setAnalysis(null);
    setSelectedSentenceIdx(null);
    setRewriteInput('');
    setFileError(null);
  };

  const zoneVisual = useMemo(() => {
    if (!analysis) {
      return {
        cardClass: 'border-blue-200 bg-white text-slate-900',
        badgeTextClass: 'text-[#003B8E]',
        Icon: FileSearch,
      };
    }
    if (analysis.zone === 'safe') {
      return {
        cardClass: 'border-emerald-300 bg-[#ECFDF5] text-emerald-950',
        badgeTextClass: 'text-emerald-800',
        Icon: ShieldCheck,
      };
    }
    if (analysis.zone === 'warning') {
      return {
        cardClass: 'border-amber-300 bg-[#FFFBEB] text-amber-950',
        badgeTextClass: 'text-amber-800',
        Icon: AlertTriangle,
      };
    }
    return {
      cardClass: 'border-rose-300 bg-[#FFF1F2] text-rose-950',
      badgeTextClass: 'text-rose-800',
      Icon: ShieldAlert,
    };
  }, [analysis]);

  const aiZoneVisual = useMemo(() => {
    if (!analysis) {
      return {
        cardClass: 'border-amber-200 bg-white text-slate-900',
        badgeTextClass: 'text-amber-800',
        Icon: Cpu,
      };
    }
    if (analysis.aiScore.aiZone === 'safe') {
      return {
        cardClass: 'border-emerald-300 bg-[#ECFDF5] text-emerald-950',
        badgeTextClass: 'text-emerald-800',
        Icon: ShieldCheck,
      };
    }
    if (analysis.aiScore.aiZone === 'warning') {
      return {
        cardClass: 'border-amber-300 bg-[#FFFBEB] text-amber-950',
        badgeTextClass: 'text-amber-800',
        Icon: AlertTriangle,
      };
    }
    return {
      cardClass: 'border-indigo-300 bg-[#EEF2FF] text-indigo-950',
      badgeTextClass: 'text-indigo-800',
      Icon: ShieldAlert,
    };
  }, [analysis]);

  const draftWordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;

  return (
    <section
      aria-label="Sub-Aplikasi Pra-Cek Drillbit UT dan Bantuan Parafrase"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6"
    >
      {/* Drillbit Yellow & Blue Blended Bar Header */}
      <div
        data-testid="drillbit-theme-bar"
        className="rounded-2xl overflow-hidden border border-[#003B8E]/25 shadow-sm"
      >
        <div className="bg-gradient-to-r from-[#003B8E] via-[#1D4ED8] via-65% to-[#EAB308] p-4 sm:p-6 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-[#FEF08A] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]">
                Simulasi Pra-Unggah Karil, PKP &amp; Tugas · Gratis
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                Pra-Cek Drillbit UT
              </h1>
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                Cukup masukkan <strong>naskah mahasiswa</strong> untuk memantau langsung dua panel berdampingan: <strong>Cek Similarity Score</strong> dan <strong>AI Score</strong>, lengkap dengan audit sitasi serta bantuan parafrase.
              </p>
            </div>

            {/* Sub-Navigation Bar */}
            <div
              role="tablist"
              aria-label="Menu Sub-Aplikasi Drillbit UT"
              className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-white/95 border border-amber-300 shadow-xs shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'checker'}
                data-testid="drillbit-tab-checker"
                onClick={() => switchSubTab('checker')}
                className={`px-2 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer whitespace-nowrap min-w-0 ${
                  activeTab === 'checker'
                    ? 'bg-gradient-to-r from-[#003B8E] to-[#1D4ED8] text-[#FDE047] shadow-xs'
                    : 'text-[#003B8E] hover:bg-blue-50'
                }`}
              >
                <FileSearch className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>Cek Drillbit</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'bantuan'}
                data-testid="drillbit-tab-bantuan"
                onClick={() => switchSubTab('bantuan')}
                className={`px-2 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer whitespace-nowrap min-w-0 ${
                  activeTab === 'bantuan'
                    ? 'bg-gradient-to-r from-[#EAB308] to-[#FACC15] text-slate-950 shadow-xs'
                    : 'text-slate-800 hover:bg-amber-50'
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>Bantuan Parafrase</span>
              </button>
            </div>
          </div>
        </div>
        <div className="h-2 w-full bg-gradient-to-r from-[#FACC15] via-[#3B82F6] to-[#003B8E]" />
      </div>

      {/* Honest Academic Note */}
      <div className="rounded-xl border border-blue-200 bg-gradient-to-r from-[#EFF6FF] to-[#FEFCE8] px-4 py-3 text-xs sm:text-sm text-slate-800 flex items-start gap-2.5 leading-relaxed">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#003B8E]" aria-hidden="true" />
        <span>
          <strong className="text-slate-950">Catatan Transparansi:</strong> Pemeriksaan ini bekerja langsung dari <strong>naskah mahasiswa</strong> Anda di perangkat (mendeteksi kutipan langsung panjang, pengulangan blok kalimat, integritas karakter, dan pola penulisan AI). Skor resmi tetap dikeluarkan oleh portal <strong>Drillbit Universitas Terbuka</strong>.
        </span>
      </div>

      {activeTab === 'checker' ? (
        <div className="space-y-6">
          {/* Single Input Panel: Naskah Mahasiswa Only */}
          <div className="rounded-2xl border border-blue-200/90 bg-white overflow-hidden surface-elevated">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#003B8E] via-[#2563EB] to-[#FACC15]" />
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#003B8E]" aria-hidden="true" />
                    <span>Naskah Mahasiswa</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tempelkan teks draf Karil, PKP/PKM, atau tugas Anda di bawah ini, atau unggah file .docx, .pdf, atau .txt
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="drillbit-load-sample"
                    onClick={handleLoadSample}
                    className="px-3 py-1.5 rounded-lg border border-amber-300 bg-[#FEFCE8] hover:bg-amber-100 text-xs font-bold text-amber-900 cursor-pointer whitespace-nowrap"
                  >
                    Muat Contoh Karil
                  </button>
                  <button
                    type="button"
                    onClick={() => draftInputRef.current?.click()}
                    disabled={isLoadingFile}
                    className="px-3 py-1.5 rounded-lg border border-blue-200 bg-[#EFF6FF] hover:bg-blue-100 text-xs font-bold text-[#003B8E] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    {isLoadingFile ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>Unggah Naskah</span>
                  </button>
                  <input
                    ref={draftInputRef}
                    type="file"
                    accept=".docx,.pdf,.txt"
                    aria-label="Unggah berkas naskah mahasiswa"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </div>
              </div>

              <textarea
                data-testid="drillbit-draft-textarea"
                aria-label="Teks naskah mahasiswa untuk pra-cek Drillbit"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                rows={8}
                placeholder="Tempelkan naskah Karil, Laporan PKP/PKM, atau tugas tutorial Anda di sini (boleh sertakan bagian Daftar Pustaka di bawah)..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003B8E] focus:bg-white leading-relaxed"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                  <label className="inline-flex items-center gap-2 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={excludeBibliography}
                      onChange={(e) => setExcludeBibliography(e.target.checked)}
                      className="rounded border-slate-300 accent-[#003B8E]"
                    />
                    <span>Filter Daftar Pustaka</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={excludeQuotes}
                      onChange={(e) => setExcludeQuotes(e.target.checked)}
                      className="rounded border-slate-300 accent-[#003B8E]"
                    />
                    <span>Filter Kutipan (&quot;...&quot;)</span>
                  </label>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                    {draftWordCount} kata
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 sm:flex-initial min-w-[230px]">
                    <MorphingGlassButton
                      testId="drillbit-run-check"
                      onClick={handleRunCheck}
                      variant="blue-gold"
                      leadingIcon={<FileSearch className="w-4 h-4 shrink-0 text-[#FDE047]" aria-hidden="true" />}
                      label="Jalankan Pra-Cek Drillbit"
                    />
                  </div>
                  {(draftText || analysis) && (
                    <button
                      type="button"
                      onClick={handleResetAll}
                      aria-label="Reset formulir pra-cek Drillbit"
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {fileError && (
            <div
              role="alert"
              data-testid="drillbit-error-alert"
              className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-800 flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span>{fileError}</span>
            </div>
          )}

          {/* Side-by-Side Dual Panels: "Cek Similarity Score" & "AI Score" */}
          <div
            data-testid="drillbit-dual-panels"
            className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
          >
            {/* Panel 1: Cek Similarity Score */}
            <div
              data-testid="drillbit-similarity-panel"
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between surface-elevated ${zoneVisual.cardClass}`}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#003B8E] via-[#2563EB] to-[#FACC15]" />
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                      <FileSearch className="w-4 h-4 text-[#003B8E] shrink-0" aria-hidden="true" />
                      <span>Cek Similarity Score</span>
                    </h2>
                    <span className={`text-xs font-bold inline-flex items-center gap-1 ${zoneVisual.badgeTextClass}`}>
                      <zoneVisual.Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{analysis ? analysis.zoneLabel : 'Siap Diperiksa'}</span>
                    </span>
                  </div>

                  <p
                    data-testid="drillbit-score-value"
                    className="font-mono-tabular text-4xl font-extrabold text-slate-900 pt-1"
                  >
                    {analysis ? `${analysis.similarityPercent.toFixed(1)}%` : '--%'}
                  </p>
                  <p className="text-xs text-slate-700">
                    Pemindaian kutipan langsung panjang &amp; pengulangan frasa identik pada naskah mahasiswa
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-800">
                  {analysis
                    ? analysis.zoneSummary
                    : 'Tempel atau unggah naskah mahasiswa di atas lalu tekan Jalankan Pra-Cek Drillbit untuk menghitung skor kemiripan.'}
                </p>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Kata Dicek</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-slate-900 mt-0.5">
                      {analysis ? analysis.totalWords : draftWordCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Kata Mirip</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-rose-700 mt-0.5">
                      {analysis ? analysis.matchedWords : '-'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Batas UT</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-slate-900 mt-0.5">
                      &le; 30%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 2: AI Score */}
            <div
              data-testid="drillbit-ai-panel"
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between surface-elevated ${aiZoneVisual.cardClass}`}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#FACC15] via-[#3B82F6] to-[#003B8E]" />
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                      <span>AI Score</span>
                    </h2>
                    <span className={`text-xs font-bold inline-flex items-center gap-1 ${aiZoneVisual.badgeTextClass}`}>
                      <aiZoneVisual.Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{analysis ? analysis.aiScore.aiZoneLabel : 'Siap Diperiksa'}</span>
                    </span>
                  </div>

                  <p
                    data-testid="drillbit-ai-score-value"
                    className="font-mono-tabular text-4xl font-extrabold text-slate-900 pt-1"
                  >
                    {analysis ? `${analysis.aiScore.aiScorePercent.toFixed(1)}%` : '--%'}
                  </p>
                  <p className="text-xs text-slate-700">
                    Indikasi pola tulisan generatif AI (ritme kalimat, diksi &amp; klise transisi)
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-800">
                    {analysis
                      ? analysis.aiScore.aiZoneSummary
                      : 'Panel ini menganalisis keseragaman panjang kalimat, variasi kosakata, serta pola transisi khas tulisan AI pada naskah Anda.'}
                  </p>
                  {analysis && analysis.aiScore.aiIndicators.length > 0 && (
                    <ul className="text-xs text-slate-700 space-y-0.5 list-disc pl-4">
                      {analysis.aiScore.aiIndicators.slice(0, 2).map((ind, idx) => (
                        <li key={idx}>{ind}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Burstiness</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-slate-900 mt-0.5">
                      {analysis ? `${analysis.aiScore.burstinessPercent}%` : '-'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Variasi Kata</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-[#003B8E] mt-0.5">
                      {analysis ? `${analysis.aiScore.lexicalDiversityPercent}%` : '-'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white/90 p-2.5">
                    <p className="text-[11px] font-semibold text-slate-500">Batas Aman</p>
                    <p className="font-mono-tabular text-sm font-extrabold text-slate-900 mt-0.5">
                      &le; 20%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Audit, Stabilo Highlighted Document Preview & Paraphrase Workbench */}
          {analysis && (() => {
            const simFlaggedCount = analysis.sentences.filter(
              (s) => s.status === 'exact' || s.status === 'partial'
            ).length;
            const aiFlaggedCount = analysis.sentences.filter(
              (s) => s.aiSignalPercent >= 25
            ).length;
            const getStabiloMarkClass = (
              status: DrillbitAnalysisResult['sentences'][number]['status'],
              aiSignalPercent: number
            ) => {
              const hasSim = status === 'exact' || status === 'partial';
              const hasAi = aiSignalPercent >= 25;
              if (hasSim && hasAi) {
                return 'bg-[#DDD6FE] text-[#3B0764] border-b-2 border-[#7C3AED] px-1 py-0.5 rounded-xs font-semibold';
              }
              if (status === 'exact') {
                return 'bg-[#FECDD3] text-[#881337] border-b-2 border-[#E11D48] px-1 py-0.5 rounded-xs font-medium';
              }
              if (status === 'partial') {
                return 'bg-[#FEF08A] text-[#713F12] border-b-2 border-[#CA8A04] px-1 py-0.5 rounded-xs font-medium';
              }
              if (hasAi) {
                return 'bg-[#BAE6FD] text-[#0C4A6E] border-b-2 border-[#0284C7] px-1 py-0.5 rounded-xs font-medium';
              }
              return 'bg-transparent text-slate-800';
            };

            return (
            <div data-testid="drillbit-results-panel" className="space-y-5">
              {/* Visual Stabilo Highlighted Document Preview */}
              <div
                data-testid="drillbit-stabilo-preview"
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden surface-elevated"
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-[#E11D48] via-[#FACC15] to-[#0284C7]" />
                <div className="p-5 space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-slate-900">
                        Pratinjau Dokumen dengan Sorotan Stabilo (Bagian Perlu Revisi)
                      </h3>
                      <p className="text-xs text-slate-600">
                        Klik bagian yang tersorot stabilo untuk langsung memarafrase kalimat tersebut di asisten perbaikan.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2.5 py-1 rounded-lg bg-[#FECDD3] text-[#881337] border border-[#FDA4AF]">
                        {simFlaggedCount} Kalimat Similarity
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#BAE6FD] text-[#0C4A6E] border border-[#7DD3FC]">
                        {aiFlaggedCount} Kalimat Pola AI
                      </span>
                    </div>
                  </div>

                  {/* Stabilo Color Legend */}
                  <div
                    data-testid="drillbit-stabilo-legend"
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700"
                  >
                    <span className="font-bold text-slate-900">Keterangan Stabilo:</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#FECDD3] border border-[#E11D48] inline-block" aria-hidden="true" />
                      <span>Similarity Tinggi</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#FEF08A] border border-[#CA8A04] inline-block" aria-hidden="true" />
                      <span>Similarity Sedang</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#BAE6FD] border border-[#0284C7] inline-block" aria-hidden="true" />
                      <span>Indikasi AI</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#DDD6FE] border border-[#7C3AED] inline-block" aria-hidden="true" />
                      <span>Similarity + AI</span>
                    </span>
                  </div>

                  {/* Document Paper with Inline Stabilo Marks */}
                  <div className="rounded-xl border border-slate-200 bg-[#FCFDFE] p-4 sm:p-5 text-xs sm:text-sm leading-loose text-slate-800 max-h-[340px] overflow-y-auto">
                    {analysis.sentences.map((item, idx) => {
                      const isFlagged =
                        item.status === 'exact' ||
                        item.status === 'partial' ||
                        item.aiSignalPercent >= 25;
                      const isSelected = selectedSentenceIdx === item.index;
                      const markClass = getStabiloMarkClass(item.status, item.aiSignalPercent);

                      return (
                        <React.Fragment key={item.index}>
                          {isFlagged ? (
                            <button
                              type="button"
                              data-testid={`drillbit-stabilo-mark-${item.index}`}
                              onClick={() => {
                                setSelectedSentenceIdx(item.index);
                                setRewriteInput(item.text);
                              }}
                              title={[item.riskReason, item.aiReason].filter(Boolean).join(' ') || 'Klik untuk memarafrase'}
                              className={`inline text-left cursor-pointer transition-all hover:brightness-95 ${
                                isSelected ? 'ring-2 ring-[#003B8E] ring-offset-1 rounded-xs' : ''
                              }`}
                            >
                              <mark className={markClass}>{item.text}</mark>
                            </button>
                          ) : (
                            <span>{item.text}</span>
                          )}
                          {idx < analysis.sentences.length - 1 ? ' ' : ''}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Citation & Integrity Audit */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 surface-elevated space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-slate-900">
                      Audit Sitasi, Kutipan &amp; Integritas Naskah
                    </h3>
                    <p className="text-xs text-slate-500">
                      Memeriksa kecocokan sitasi dalam teks dengan Daftar Pustaka, kutipan langsung panjang, serta keaslian karakter teks.
                    </p>
                  </div>

                  <div className="w-full sm:w-auto sm:min-w-[290px] shrink-0 self-start lg:self-auto">
                    <MorphingGlassButton
                      testId="drillbit-open-help-cta"
                      onClick={() => switchSubTab('bantuan')}
                      variant="emerald-gold"
                      compact
                      leadingIcon={<MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      label="Buka Bantuan Parafrase (WA)"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                    <p className="font-bold text-slate-800">Sitasi Terdeteksi di Teks</p>
                    <p className="text-slate-600">
                      {analysis.citationAudit.inTextCitations.length > 0
                        ? analysis.citationAudit.inTextCitations.join(' · ')
                        : 'Belum ditemukan format sitasi seperti (Nama, Tahun).'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                    <p className="font-bold text-slate-800">Kutipan Langsung (&gt;35 kata)</p>
                    <p className="text-slate-600 font-mono-tabular">
                      {analysis.citationAudit.longDirectQuotesCount} bagian
                      {analysis.citationAudit.longDirectQuotesCount > 0
                        ? ' — disarankan diparafrase'
                        : ' — aman'}
                    </p>
                  </div>

                  {analysis.citationAudit.missingFromBibliography.length > 0 ? (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-950 leading-relaxed">
                      <strong>Periksa Daftar Pustaka:</strong> Belum tercantum di Daftar Pustaka:{' '}
                      <span className="font-semibold">
                        {analysis.citationAudit.missingFromBibliography.join(', ')}
                      </span>
                      .
                    </div>
                  ) : (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950 flex items-center">
                      Sitasi yang terdeteksi di isi naskah sudah selaras dengan Daftar Pustaka.
                    </div>
                  )}

                  <div
                    data-testid="drillbit-integrity-card"
                    className={`rounded-xl border p-3 space-y-1 leading-relaxed ${
                      analysis.integrityAudit.isClean
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : 'border-rose-300 bg-rose-50 text-rose-950'
                    }`}
                  >
                    <p className="font-bold">Integritas Karakter Teks</p>
                    <p>{analysis.integrityAudit.summary}</p>
                  </div>
                </div>
              </div>

              {/* Sentence Highlighter & Interactive Paraphrase/Humanize Assistant */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Flagged Sentence Breakdown */}
                <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 surface-elevated space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900">
                      Analisis Per Kalimat (Similarity &amp; Pola AI)
                    </h3>
                    <span className="text-xs text-slate-500">
                      Klik kalimat untuk memarafrase
                    </span>
                  </div>

                  <div
                    data-testid="drillbit-sentence-list"
                    className="space-y-2 max-h-[400px] overflow-y-auto pr-1"
                  >
                    {analysis.sentences.map((item) => {
                      const isSelected = selectedSentenceIdx === item.index;
                      const isAiFlagged = item.aiSignalPercent >= 25;
                      const statusStyle =
                        item.status === 'exact'
                          ? 'border-rose-300 bg-rose-50/90 text-rose-950'
                          : item.status === 'partial'
                            ? 'border-amber-300 bg-amber-50/90 text-amber-950'
                            : isAiFlagged
                              ? 'border-indigo-300 bg-indigo-50/85 text-indigo-950'
                              : item.status === 'quoted'
                                ? 'border-slate-200 bg-slate-100 text-slate-700'
                                : 'border-emerald-200 bg-emerald-50/50 text-slate-800';

                      const simLabel =
                        item.status === 'exact'
                          ? `Mirip Tinggi ${item.matchPercent}%`
                          : item.status === 'partial'
                            ? `Mirip ${item.matchPercent}%`
                            : item.status === 'quoted'
                              ? 'Kutipan Difilter'
                              : 'Sim Aman';

                      const aiLabel = isAiFlagged
                        ? ` · AI ${item.aiSignalPercent}%`
                        : '';

                      return (
                        <button
                          key={item.index}
                          type="button"
                          onClick={() => {
                            setSelectedSentenceIdx(item.index);
                            setRewriteInput(item.text);
                          }}
                          className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${statusStyle} ${
                            isSelected ? 'ring-2 ring-[#003B8E]' : 'hover:brightness-98'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-1">
                            <span>Kalimat #{item.index + 1}</span>
                            <span className="font-mono-tabular">
                              {simLabel}
                              {aiLabel}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed">
                            {item.status === 'exact' ||
                            item.status === 'partial' ||
                            isAiFlagged ? (
                              <mark className={getStabiloMarkClass(item.status, item.aiSignalPercent)}>
                                {item.text}
                              </mark>
                            ) : (
                              item.text
                            )}
                          </p>
                          {(item.riskReason || item.aiReason) && (
                            <p className="text-[11px] mt-1.5 opacity-90 font-medium">
                              Saran: {[item.riskReason, item.aiReason].filter(Boolean).join(' ')}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Manual Paraphrase Workbench */}
                <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 surface-elevated space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                      <PenLine className="w-4 h-4 text-[#003B8E]" aria-hidden="true" />
                      <span>Asisten Parafrase &amp; Humanisasi Mandiri</span>
                    </h3>
                    {selectedSentence && (
                      <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                        Kalimat #{selectedSentence.index + 1}
                      </span>
                    )}
                  </div>

                  {selectedSentence ? (
                    <>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed space-y-1">
                        <p className="font-bold text-slate-900">Kalimat Asal:</p>
                        <p>{selectedSentence.text}</p>
                        {(selectedSentence.riskReason || selectedSentence.aiReason) && (
                          <p className="text-[11px] text-slate-600 pt-1 border-t border-slate-200/70">
                            <strong>Fokus perbaikan:</strong>{' '}
                            {[selectedSentence.riskReason, selectedSentence.aiReason]
                              .filter(Boolean)
                              .join(' ')}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="drillbit-paraphrase-input"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Tulis Ulang dengan Struktur &amp; Kalimat Anda Sendiri:
                        </label>
                        <textarea
                          id="drillbit-paraphrase-input"
                          data-testid="drillbit-paraphrase-input"
                          value={rewriteInput}
                          onChange={(e) => setRewriteInput(e.target.value)}
                          rows={4}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003B8E] leading-relaxed"
                        />
                      </div>

                      {paraphraseMetrics && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div>
                            <p className="font-bold text-slate-900">
                              Perubahan Struktur Kalimat:{' '}
                              <span
                                className={`font-mono-tabular ${
                                  paraphraseMetrics.verdict === 'significant'
                                    ? 'text-emerald-700'
                                    : paraphraseMetrics.verdict === 'moderate'
                                      ? 'text-amber-700'
                                      : 'text-rose-700'
                                }`}
                              >
                                {paraphraseMetrics.uniquenessPercent}% berbeda
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-600 mt-0.5">
                              {paraphraseMetrics.verdictLabel}
                            </p>
                          </div>

                          <div className="w-full sm:w-auto sm:min-w-[215px]">
                            <MorphingGlassButton
                              testId="drillbit-apply-paraphrase"
                              onClick={handleApplyParaphraseToDraft}
                              disabled={!rewriteInput.trim()}
                              variant="blue-gold"
                              compact
                              label="Terapkan ke Naskah"
                            />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-xs text-slate-600 py-6 text-center">
                      Pilih salah satu kalimat di panel kiri atau klik bagian bersorot stabilo di atas untuk mulai menulis ulang dan melihat persentase perubahannya.
                    </p>
                  )}
                </div>
              </div>
            </div>
            );
          })()}
        </div>
      ) : (
        /* DEDICATED STANDALONE PANEL: BANTUAN PARAFRASE -> WHATSAPP MR. T */
        <div
          data-testid="drillbit-paraphrase-help-panel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Service Info & Steps */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 surface-elevated flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-[#003B8E]">
                Panel Bantuan Parafrase · Pendampingan Langsung
              </p>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bantuan Penurunan Skor Similarity &amp; AI Drillbit
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Skor Similarity atau AI Score naskah Karil, Laporan PKP/PKM, atau tugas UT Anda masih tinggi? Anda dapat menghubungi tim/pengembang secara langsung untuk pendampingan parafrase dan humanisasi naskah agar memenuhi standar kampus.
              </p>
            </div>

            {analysis && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-bold text-slate-700">Hasil Pra-Cek Terakhir Anda:</span>
                <div className="flex items-center gap-4 font-mono-tabular">
                  <span className="font-extrabold text-slate-900">
                    Similarity: {analysis.similarityPercent.toFixed(1)}%
                  </span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className="font-extrabold text-[#003B8E]">
                    AI Score: {analysis.aiScore.aiScorePercent.toFixed(1)}%
                  </span>
                </div>
              </div>
            )}

            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
                <span className="font-mono-tabular font-extrabold text-[#003B8E]">01.</span>
                <p className="font-bold text-slate-900">Klik Tombol WhatsApp</p>
                <p className="text-slate-600 leading-relaxed">
                  Klik tombol Hubungi melalui WhatsApp di sebelah kanan untuk membuka obrolan langsung.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
                <span className="font-mono-tabular font-extrabold text-[#003B8E]">02.</span>
                <p className="font-bold text-slate-900">Kirim Pesan &amp; Naskah</p>
                <p className="text-slate-600 leading-relaxed">
                  Template pesan sudah otomatis terisi di WhatsApp; sertakan file atau bagian yang ingin diturunkan skornya.
                </p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
                <span className="font-mono-tabular font-extrabold text-[#003B8E]">03.</span>
                <p className="font-bold text-slate-900">Pendampingan Parafrase</p>
                <p className="text-slate-600 leading-relaxed">
                  Dapatkan arahan perbaikan kalimat hingga skor Similarity dan AI berada di zona aman UT.
                </p>
              </li>
            </ol>
          </div>

          {/* Right: Direct WhatsApp CTA (No On-Screen Message Preview) */}
          <div className="lg:col-span-5 rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]/70 p-5 sm:p-6 surface-elevated flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    Panel WhatsApp Bantuan Parafrase
                  </p>
                  <p className="text-lg font-extrabold text-slate-900">
                    Konsultasi Langsung dengan Mr. T
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Tekan tombol di bawah ini untuk langsung terhubung ke WhatsApp. Pesan pembuka bantuan penurunan skor Drillbit akan otomatis terisi saat aplikasi WhatsApp terbuka.
              </p>
            </div>

            <div className="space-y-2.5">
              <MorphingGlassButton
                as="a"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                testId="drillbit-wa-link"
                variant="emerald-gold"
                leadingIcon={<MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
                label="Hubungi melalui WhatsApp"
              />

              <button
                type="button"
                onClick={() => switchSubTab('checker')}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali ke Pra-Cek Drillbit</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
