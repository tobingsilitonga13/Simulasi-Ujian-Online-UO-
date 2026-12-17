import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Download,
  Droplets,
  FileDown,
  FileText,
  Globe,
  ImageDown,
  Layers,
  Leaf,
  Lock,
  MonitorPlay,
  Palette,
  Plus,
  RefreshCw,
  Shapes,
  Sparkles,
  Trophy,
  UserRound,
  X,
} from 'lucide-react';
import {
  buildModulAjarDocument,
  DEFAULT_MEDIA_PEMBELAJARAN_LABELS,
  DEFAULT_PROFIL_PANCASILA_LABELS,
  GeneratedModulAjar,
  getDefaultPresetForSubject,
  getElementsForSubject,
  getTopicsForSubjectAndElement,
  LearningModelId,
  MEDIA_PEMBELAJARAN_OPTIONS,
  MODUL_FORMAT_OPTIONS,
  MODUL_SUBJECTS,
  ModulAjarInput,
  ModulFormatId,
  ModulSubjectId,
  PROFIL_PANCASILA_DIMENSIONS,
  resolveFaseFromGrade,
  SdGradeRoman,
  SemesterLabel,
  TOPIC_PRESETS,
} from '../utils/modulAjarGenerator';
import { MODUL_COVER_BACKDROPS } from '../utils/modulAjarCovers';
import {
  exportFlashCardPdf,
  exportFlashCardPng,
  exportLkpdPdf,
  exportModulAjarDocx,
  exportModulAjarPdf,
  exportModulCoverPng,
} from '../utils/modulAjarExport';
import { FlashCardSheetPreview } from './FlashCardSheetPreview';
import { LkpdPosterPreview } from './LkpdPosterPreview';
import { MorphingGlassButton } from './MorphingGlassButton';
import { SubjectLogoEmblem } from './SubjectLogoEmblem';

export type ModulPreviewTab = 'all' | 'cover' | 'content' | 'lkpd' | 'flashcard';

interface ModulAjarGeneratorAppProps {
  studentName?: string;
  initialPreviewTab?: ModulPreviewTab;
  onPreviewTabChange?: (tab: ModulPreviewTab) => void;
}

const SD_GRADES: readonly SdGradeRoman[] = ['I', 'II', 'III', 'IV', 'V', 'VI'];

const LEARNING_MODELS: readonly LearningModelId[] = [
  'Problem Based Learning (PBL)',
  'Project Based Learning (PjBL)',
  'Discovery Learning',
  'Pembelajaran Terpadu (Deep Learning)',
];

const IDENTITY_BADGE_COLORS = [
  '#0284C7',
  '#16A34A',
  '#EA580C',
  '#7C3AED',
  '#0D9488',
  '#CA8A04',
  '#15803D',
  '#1D4ED8',
] as const;

function TopicEmblemIcon({
  kind,
  className = 'w-4 h-4',
}: {
  kind: GeneratedModulAjar['topicIconKind'];
  className?: string;
}) {
  switch (kind) {
    case 'water':
      return <Droplets className={className} aria-hidden="true" />;
    case 'earth':
      return <Globe className={className} aria-hidden="true" />;
    case 'nature':
      return <Leaf className={className} aria-hidden="true" />;
    case 'geometry':
      return <Shapes className={className} aria-hidden="true" />;
    case 'math':
      return <Calculator className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'civic':
      return <Award className={className} aria-hidden="true" />;
    case 'art':
      return <Palette className={className} aria-hidden="true" />;
    case 'sport':
      return <Trophy className={className} aria-hidden="true" />;
  }
}

export const ModulAjarGeneratorApp: React.FC<ModulAjarGeneratorAppProps> = ({
  studentName,
  initialPreviewTab,
  onPreviewTabChange,
}) => {
  const [formInput, setFormInput] = useState<ModulAjarInput>(() => ({
    documentType: 'modul-deep-learning',
    subjectId: 'ipas',
    grade: 'IV',
    semester: '1 (Ganjil)',
    topic: '',
    elemen: '',
    penyusun: studentName?.trim() || '',
    sekolah: '',
    tahunPelajaran: '',
    alokasiWaktu: '2 × 35 Menit (1 Pertemuan)',
    modelPembelajaran: 'Problem Based Learning (PBL)',
    selectedProfilPancasila: [...DEFAULT_PROFIL_PANCASILA_LABELS],
    selectedMedia: [...DEFAULT_MEDIA_PEMBELAJARAN_LABELS],
    customMediaList: [],
    customMediaDraft: '',
    lkpdExtraNote: '',
  }));

  const [customOverrides, setCustomOverrides] = useState<{
    capaianPembelajaran?: string;
    pemahamanBermakna?: string;
  }>({});

  const [localPreviewTab, setLocalPreviewTab] = useState<ModulPreviewTab>(initialPreviewTab ?? 'all');
  const activePreviewTab = initialPreviewTab ?? localPreviewTab;
  const setPreviewTab = (tab: ModulPreviewTab) => {
    setLocalPreviewTab(tab);
    onPreviewTabChange?.(tab);
  };

  const [materiScope, setMateriScope] = useState<'current-grade' | 'all-grades'>('current-grade');
  const [editorSection, setEditorSection] = useState<
    'identitas' | 'deep-learning' | 'asesmen' | 'lkpd-note'
  >('identitas');
  const [exportStatus, setExportStatus] = useState<{
    busy: boolean;
    message: string | null;
    error: string | null;
  }>({
    busy: false,
    message: null,
    error: null,
  });

  const subjectElements = useMemo(
    () => getElementsForSubject(formInput.subjectId),
    [formInput.subjectId]
  );

  const selectedElemen = (formInput.elemen ?? '').trim();
  const isElemenSelected = selectedElemen.length > 0;
  const isTopicSelected = formInput.topic.trim().length > 0;

  // All 6 SD grades (I–VI) matching the selected Elemen & Semester
  const allGradeMateriList = useMemo(() => {
    if (!isElemenSelected) return [];
    const list = getTopicsForSubjectAndElement(
      formInput.subjectId,
      selectedElemen,
      formInput.semester
    );
    return [...list].sort(
      (a, b) => SD_GRADES.indexOf(a.grade) - SD_GRADES.indexOf(b.grade)
    );
  }, [formInput.subjectId, selectedElemen, formInput.semester, isElemenSelected]);

  // Materi options filtered to active Kelas by default, or all 6 grades (I–VI) when toggled
  const filteredMateriList = useMemo(() => {
    if (!isElemenSelected) return [];
    if (materiScope === 'all-grades') return allGradeMateriList;
    const matched = allGradeMateriList.filter((item) => item.grade === formInput.grade);
    return matched.length > 0 ? matched : allGradeMateriList;
  }, [isElemenSelected, materiScope, allGradeMateriList, formInput.grade]);

  const modulDoc = useMemo<GeneratedModulAjar>(() => {
    const base = buildModulAjarDocument({
      ...formInput,
      elemen: isElemenSelected ? selectedElemen : 'Belum Dipilih',
      topic: isTopicSelected ? formInput.topic : 'Silakan Pilih Elemen & Materi Terlebih Dahulu',
    });
    return {
      ...base,
      capaianPembelajaran: customOverrides.capaianPembelajaran ?? base.capaianPembelajaran,
      pemahamanBermakna: customOverrides.pemahamanBermakna ?? base.pemahamanBermakna,
    };
  }, [formInput, isElemenSelected, selectedElemen, isTopicSelected, customOverrides]);

  const activeBackdrop = MODUL_COVER_BACKDROPS[modulDoc.subject.id];

  const handleSelectFormat = (formatId: ModulFormatId) => {
    setCustomOverrides({});
    setFormInput((prev) => ({ ...prev, documentType: formatId }));
  };

  const handleSelectSubject = (subjectId: ModulSubjectId) => {
    setCustomOverrides({});
    setExportStatus({ busy: false, message: null, error: null });
    // Reset elemen & topic so materi stays hidden until the user chooses an element
    setFormInput((prev) => ({
      ...prev,
      subjectId,
      elemen: '',
      topic: '',
    }));
  };

  const handleSelectGrade = (grade: SdGradeRoman) => {
    setCustomOverrides({});
    setFormInput((prev) => {
      if (!prev.elemen?.trim()) {
        return { ...prev, grade };
      }
      const trimmedTopic = prev.topic.trim().toLowerCase();
      const isPresetOrEmpty =
        trimmedTopic.length === 0 ||
        TOPIC_PRESETS.some((preset) => preset.topic.toLowerCase() === trimmedTopic);
      if (!isPresetOrEmpty) {
        return { ...prev, grade };
      }
      const matching = getTopicsForSubjectAndElement(
        prev.subjectId,
        prev.elemen,
        prev.semester,
        grade
      );
      return {
        ...prev,
        grade,
        topic: matching[0]?.topic ?? prev.topic,
      };
    });
  };

  const handleSelectSemester = (semester: SemesterLabel) => {
    setCustomOverrides({});
    setFormInput((prev) => {
      if (!prev.elemen?.trim()) {
        return { ...prev, semester, topic: '' };
      }
      const matching = getTopicsForSubjectAndElement(
        prev.subjectId,
        prev.elemen,
        semester,
        prev.grade
      );
      const fallback =
        matching.length > 0
          ? matching
          : getTopicsForSubjectAndElement(prev.subjectId, prev.elemen, semester);
      return {
        ...prev,
        semester,
        topic: fallback[0]?.topic ?? '',
      };
    });
  };

  const handleSelectElemen = (elemenName: string) => {
    setCustomOverrides({});
    setExportStatus({ busy: false, message: null, error: null });
    const matching = getTopicsForSubjectAndElement(
      formInput.subjectId,
      elemenName,
      formInput.semester,
      formInput.grade
    );
    const fallback =
      matching.length > 0
        ? matching
        : getTopicsForSubjectAndElement(formInput.subjectId, elemenName, formInput.semester);
    setFormInput((prev) => ({
      ...prev,
      elemen: elemenName,
      topic: fallback[0]?.topic ?? '',
    }));
  };

  const handleSelectMateriPreset = (presetId: string) => {
    const preset = allGradeMateriList.find((p) => p.id === presetId);
    if (!preset) return;
    setCustomOverrides({});
    setFormInput((prev) => ({
      ...prev,
      grade: preset.grade,
      semester: preset.semester,
      topic: preset.topic,
      elemen: preset.elemen,
    }));
  };

  const handleToggleProfilDimension = (label: string) => {
    setFormInput((prev) => {
      const current = prev.selectedProfilPancasila ?? [];
      const exists = current.includes(label);
      return {
        ...prev,
        selectedProfilPancasila: exists
          ? current.filter((item) => item !== label)
          : [...current, label],
      };
    });
  };

  const handleToggleMediaOption = (label: string) => {
    setFormInput((prev) => {
      const current = prev.selectedMedia ?? [];
      const exists = current.includes(label);
      return {
        ...prev,
        selectedMedia: exists
          ? current.filter((item) => item !== label)
          : [...current, label],
      };
    });
  };

  const handleAddCustomMedia = () => {
    const draft = (formInput.customMediaDraft ?? '').trim();
    if (!draft) return;
    const entries = draft
      .split(/[,;\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    setFormInput((prev) => {
      const existing = prev.customMediaList ?? [];
      const merged = [...existing];
      for (const entry of entries) {
        if (!merged.some((item) => item.toLowerCase() === entry.toLowerCase())) {
          merged.push(entry);
        }
      }
      return {
        ...prev,
        customMediaList: merged,
        customMediaDraft: '',
      };
    });
  };

  const handleRemoveCustomMedia = (label: string) => {
    setFormInput((prev) => ({
      ...prev,
      customMediaList: (prev.customMediaList ?? []).filter((item) => item !== label),
    }));
  };

  const handleQuickFillComplete = () => {
    const preset = getDefaultPresetForSubject(
      formInput.subjectId,
      formInput.grade,
      formInput.semester
    );
    setCustomOverrides({});
    setExportStatus({
      busy: false,
      message: `Paket lengkap "${preset.topic}" (${preset.elemen}) otomatis terisi dari Identitas hingga Lampiran dan siap diunduh.`,
      error: null,
    });
    setFormInput((prev) => ({
      ...prev,
      grade: preset.grade,
      semester: preset.semester,
      elemen: preset.elemen,
      topic: preset.topic,
    }));
  };

  const handleExport = async (
    kind: 'pdf' | 'docx' | 'png' | 'lkpd-pdf' | 'flashcard-pdf' | 'flashcard-png'
  ) => {
    if (!isElemenSelected || !isTopicSelected) {
      setExportStatus({
        busy: false,
        message: null,
        error: 'Pilih Elemen dan Materi terlebih dahulu sebelum mengunduh dokumen.',
      });
      return;
    }

    setExportStatus({ busy: true, message: 'Menyiapkan dokumen full-color...', error: null });
    try {
      if (kind === 'pdf') {
        await exportModulAjarPdf(modulDoc, activeBackdrop);
        setExportStatus({
          busy: false,
          message: `${modulDoc.formatMeta.label} full-color + LKPD & Flash Card (.pdf) berhasil diunduh.`,
          error: null,
        });
      } else if (kind === 'docx') {
        await exportModulAjarDocx(modulDoc, activeBackdrop);
        setExportStatus({
          busy: false,
          message: `${modulDoc.formatMeta.label} Word (.docx) lengkap dengan sampul, LKPD & Flash Card berhasil diunduh.`,
          error: null,
        });
      } else if (kind === 'lkpd-pdf') {
        await exportLkpdPdf(modulDoc);
        setExportStatus({
          busy: false,
          message: `LKPD Poster Full-Color ${modulDoc.subject.shortName} Kelas ${modulDoc.input.grade} (.pdf) berhasil diunduh.`,
          error: null,
        });
      } else if (kind === 'flashcard-pdf') {
        await exportFlashCardPdf(modulDoc);
        setExportStatus({
          busy: false,
          message: `Flash Card Penjelajah ${modulDoc.subject.shortName} Kelas ${modulDoc.input.grade} (.pdf) berhasil diunduh.`,
          error: null,
        });
      } else if (kind === 'flashcard-png') {
        await exportFlashCardPng(modulDoc);
        setExportStatus({
          busy: false,
          message: `Flash Card Penjelajah resolusi tinggi (.png) berhasil diunduh.`,
          error: null,
        });
      } else {
        await exportModulCoverPng(modulDoc, activeBackdrop);
        setExportStatus({
          busy: false,
          message: `Sampul ${modulDoc.formatMeta.shortLabel} resolusi tinggi (.png) berhasil diunduh.`,
          error: null,
        });
      }
    } catch (err) {
      setExportStatus({
        busy: false,
        message: null,
        error: err instanceof Error ? err.message : 'Gagal mengekspor perangkat ajar.',
      });
    }
  };

  const currentFase = resolveFaseFromGrade(formInput.grade);
  const bannerLines = modulDoc.subject.bannerTitle.split('\n');
  const stampLines = modulDoc.subject.motivationalStamp.split('\n');
  const coverIdentityRows = [
    { label: 'Penyusun', value: modulDoc.input.penyusun },
    { label: 'Sekolah', value: modulDoc.input.sekolah },
    { label: 'Tahun Pelajaran', value: modulDoc.input.tahunPelajaran },
    { label: 'Semester', value: modulDoc.input.semester },
    { label: 'Mata Pelajaran', value: modulDoc.subject.name },
    { label: 'Kelas / Fase Capaian', value: modulDoc.gradeAndFaseText },
    { label: 'Elemen', value: isElemenSelected ? selectedElemen : 'Belum dipilih' },
    {
      label: 'Materi Pokok',
      value: isTopicSelected ? modulDoc.input.topic : 'Pilih elemen dahulu',
    },
  ];

  return (
    <section
      data-testid="modul-ajar-generator-app"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6"
    >
      {/* Header Banner */}
      <div className="rounded-3xl overflow-hidden shadow-lg border border-white/25 bg-gradient-to-r from-[#0B3B75] via-[#0F766E] to-[#B45309] text-white">
        <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
              <span>PGSD FKIP UT</span>
              <span aria-hidden="true">·</span>
              <span>Semester Ganjil &amp; Genap</span>
              <span aria-hidden="true">·</span>
              <span>{modulDoc.formatMeta.label}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Pembuat RPP &amp; Modul Ajar PGSD Full-Color
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              Pilih format perangkat ajar (RPP, Modul Ajar Kurikulum Merdeka, atau Deep Learning),
              tentukan mata pelajaran &amp; semester, lalu pilih Elemen untuk memunculkan daftar Materi
              secara otomatis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <MorphingGlassButton
              testId="modul-export-pdf"
              onClick={() => void handleExport('pdf')}
              disabled={exportStatus.busy}
              variant="gold-blue"
              compact
              leadingIcon={<FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />}
              label="Unduh PDF"
            />
            <MorphingGlassButton
              testId="modul-export-docx"
              onClick={() => void handleExport('docx')}
              disabled={exportStatus.busy}
              variant="blue-gold"
              compact
              leadingIcon={<Download className="w-4 h-4 shrink-0" aria-hidden="true" />}
              label="Unduh Word"
            />
            <button
              type="button"
              data-testid="modul-export-png"
              onClick={() => void handleExport('png')}
              disabled={exportStatus.busy}
              className="px-3.5 py-2 rounded-xl border border-white/35 bg-white/15 hover:bg-white/25 text-xs font-bold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:opacity-60"
            >
              <ImageDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Simpan Cover PNG</span>
            </button>
          </div>
        </div>

        {(exportStatus.message || exportStatus.error) && (
          <div
            role="status"
            className={`px-6 py-2.5 text-xs font-semibold flex items-center gap-2 border-t ${
              exportStatus.error
                ? 'bg-red-950/85 border-red-400/50 text-red-100'
                : 'bg-emerald-950/75 border-emerald-300/40 text-emerald-100'
            }`}
          >
            {exportStatus.error ? (
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{exportStatus.error ?? exportStatus.message}</span>
          </div>
        )}
      </div>

      {/* Main 2-Zone Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Editor Controls */}
        <div className="xl:col-span-5 min-w-0 space-y-5">
          {/* 1. Document Type Selector: RPP / Modul Kurmer / Deep Learning */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                1. Jenis Dokumen Pembelajaran
              </h2>
              <span className="text-[11px] font-bold text-[#003B8E]">3 Pilihan Format</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {MODUL_FORMAT_OPTIONS.map((fmt) => {
                const isSelected = modulDoc.documentType === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    data-testid={`modul-format-${fmt.id}`}
                    onClick={() => handleSelectFormat(fmt.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'border-[#003B8E] bg-blue-50/85 ring-1 ring-[#003B8E]/25 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-white text-xs font-black ${
                        fmt.id === 'rpp'
                          ? 'bg-gradient-to-br from-[#0284C7] to-[#0369A1]'
                          : fmt.id === 'modul-kurmer'
                            ? 'bg-gradient-to-br from-[#0F766E] to-[#16A34A]'
                            : 'bg-gradient-to-br from-[#1E3A8A] to-[#EA580C]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-900">{fmt.label}</p>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        {fmt.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Subject, Kelas & Semester Picker */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                2. Mata Pelajaran, Kelas &amp; Semester
              </h2>
              <span className="text-[11px] font-semibold text-slate-500">
                Logo &amp; Cover Otomatis
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-2.5">
              {MODUL_SUBJECTS.map((subj) => {
                const isSelected = formInput.subjectId === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    data-testid={`modul-subject-${subj.id}`}
                    onClick={() => handleSelectSubject(subj.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-[#003B8E] bg-blue-50/80 shadow-xs ring-1 ring-[#003B8E]/25'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <SubjectLogoEmblem subjectId={subj.id} sizeClass="w-9 h-9" />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-900 truncate">
                        {subj.shortName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">Fase A–C</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Grade / Kelas SD Selection (Directly visible for both RPP & Modul Ajar) */}
            <div className="pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="text-xs font-bold text-slate-800">
                  Pilih Kelas SD ({modulDoc.formatMeta.shortLabel}):
                </p>
                <span
                  data-testid="modul-selected-grade-badge"
                  className="text-[11px] font-extrabold text-[#003B8E]"
                >
                  Kelas {formInput.grade} · Fase {currentFase}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {SD_GRADES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    data-testid={`modul-grade-${g}`}
                    aria-pressed={formInput.grade === g}
                    onClick={() => handleSelectGrade(g)}
                    className={`py-2 rounded-xl border text-xs font-extrabold cursor-pointer transition-all ${
                      formInput.grade === g
                        ? 'bg-[#003B8E] text-white border-[#003B8E] shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div>{g}</div>
                    <div className="text-[10px] opacity-80">F.{resolveFaseFromGrade(g)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Semester Toggle (Ganjil / Genap) */}
            <div className="pt-1">
              <p className="text-xs font-bold text-slate-700 mb-1.5">Pilih Semester:</p>
              <div className="grid grid-cols-2 gap-2">
                {(['1 (Ganjil)', '2 (Genap)'] as const).map((sem) => {
                  const active = formInput.semester === sem;
                  return (
                    <button
                      key={sem}
                      type="button"
                      data-testid={`modul-semester-${sem.startsWith('1') ? 'ganjil' : 'genap'}`}
                      onClick={() => handleSelectSemester(sem)}
                      className={`py-2 px-3 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#003B8E] text-white border-[#003B8E] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Semester {sem}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Elemen Selection & Cascading Materi (Materi hidden before Elemen selected!) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                3. Pilih Elemen ({modulDoc.subject.shortName})
              </h2>
              {isElemenSelected && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomOverrides({});
                    setFormInput((p) => ({ ...p, elemen: '', topic: '' }));
                  }}
                  className="text-xs font-bold text-slate-600 hover:text-[#003B8E] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ubah Elemen</span>
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="modul-elemen-select" className="sr-only">
                Pilih Elemen Mata Pelajaran
              </label>
              <select
                id="modul-elemen-select"
                data-testid="modul-elemen-select"
                value={selectedElemen}
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setFormInput((p) => ({ ...p, elemen: '', topic: '' }));
                  } else {
                    handleSelectElemen(val);
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#003B8E]/30 focus:border-[#003B8E]"
              >
                <option value="">-- Pilih Elemen Kurikulum Merdeka Terlebih Dahulu --</option>
                {subjectElements.map((el) => (
                  <option key={el.id} value={el.name}>
                    {el.name}
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {subjectElements.map((el) => {
                  const active = selectedElemen === el.name;
                  return (
                    <button
                      key={el.id}
                      type="button"
                      data-testid={`modul-elemen-btn-${el.id}`}
                      onClick={() => handleSelectElemen(el.name)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer text-left ${
                        active
                          ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {el.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: MATERI ONLY APPEARS ONCE AN ELEMEN IS CHOSEN */}
            {!isElemenSelected ? (
              <div
                data-testid="modul-elemen-required-notice"
                className="rounded-xl border border-dashed border-amber-300 bg-amber-50/75 p-4 flex items-start gap-3 text-xs text-amber-950"
              >
                <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-extrabold">Materi Belum Ditampilkan</p>
                  <p className="text-amber-900/90 leading-relaxed">
                    Pilih salah satu <strong>Elemen {modulDoc.subject.shortName}</strong> di atas
                    terlebih dahulu agar daftar <strong>Materi Semester {formInput.semester}</strong>{' '}
                    serta kolom judul materi terbuka otomatis.
                  </p>
                </div>
              </div>
            ) : (
              <div
                data-testid="modul-materi-section"
                className="pt-2 border-t border-slate-200 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900">
                    4. Pilih Materi · Semester {formInput.semester}
                  </p>
                  <span className="text-[11px] font-bold text-[#0F766E]">
                    {filteredMateriList.length} Materi ·{' '}
                    {materiScope === 'current-grade' ? `Kls ${formInput.grade}` : 'Kls I–VI'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    data-testid="modul-materi-scope-current"
                    aria-pressed={materiScope === 'current-grade'}
                    onClick={() => setMateriScope('current-grade')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-colors cursor-pointer ${
                      materiScope === 'current-grade'
                        ? 'bg-[#003B8E] text-white border-[#003B8E]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Sesuai Kelas {formInput.grade}
                  </button>
                  <button
                    type="button"
                    data-testid="modul-materi-scope-all"
                    aria-pressed={materiScope === 'all-grades'}
                    onClick={() => setMateriScope('all-grades')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-colors cursor-pointer ${
                      materiScope === 'all-grades'
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Semua Kelas (I–VI)
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto pr-0.5">
                  {filteredMateriList.map((preset) => {
                    const active =
                      formInput.topic.trim().toLowerCase() === preset.topic.toLowerCase() &&
                      formInput.grade === preset.grade;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        data-testid={`modul-preset-${preset.id}`}
                        onClick={() => handleSelectMateriPreset(preset.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#003B8E] text-white border-[#003B8E] shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold leading-snug">{preset.topic}</span>
                          <span
                            className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                              active ? 'bg-white/20 text-[#FEF08A]' : 'bg-blue-100 text-[#003B8E]'
                            }`}
                          >
                            Kls {preset.grade} · F.{resolveFaseFromGrade(preset.grade)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="modul-topic-input"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Atau Ubah / Ketik Judul Materi Sendiri:
                  </label>
                  <input
                    id="modul-topic-input"
                    data-testid="modul-topic-input"
                    type="text"
                    value={formInput.topic}
                    onChange={(e) => setFormInput((p) => ({ ...p, topic: e.target.value }))}
                    placeholder="Ketik judul materi sesuai elemen terpilih..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003B8E]/30 focus:border-[#003B8E]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 5. Checklist Dimensi Profil Pelajar Pancasila */}
          <div
            data-testid="modul-pancasila-checklist"
            className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  5. Dimensi Profil Pelajar Pancasila
                </h2>
                <p className="text-[11px] text-slate-500">
                  Centang dimensi karakter yang ingin dicantumkan di {modulDoc.formatMeta.shortLabel}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() =>
                    setFormInput((p) => ({
                      ...p,
                      selectedProfilPancasila: PROFIL_PANCASILA_DIMENSIONS.map((d) => d.label),
                    }))
                  }
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  Pilih Semua
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormInput((p) => ({
                      ...p,
                      selectedProfilPancasila: [...DEFAULT_PROFIL_PANCASILA_LABELS],
                    }))
                  }
                  className="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#003B8E] cursor-pointer"
                >
                  Default
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {PROFIL_PANCASILA_DIMENSIONS.map((dim) => {
                const checked = (formInput.selectedProfilPancasila ?? []).includes(dim.label);
                return (
                  <label
                    key={dim.id}
                    data-testid={`modul-pancasila-${dim.id}`}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-violet-300 bg-violet-50/75'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleProfilDimension(dim.label)}
                      className="mt-0.5 w-4 h-4 rounded accent-[#6D28D9] cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-900 leading-snug">
                        {dim.label}
                      </p>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        {dim.shortDesc}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 6. Checklist Media Pembelajaran + Kolom Isi Sendiri */}
          <div
            data-testid="modul-media-checklist"
            className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                  <MonitorPlay className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                  <span>6. Media Pembelajaran</span>
                </h2>
                <p className="text-[11px] text-slate-500">
                  Centang media yang digunakan atau tambahkan media milik Anda sendiri
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#0F766E]">
                {modulDoc.mediaPembelajaran.length} Dipakai
              </span>
            </div>

            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {MEDIA_PEMBELAJARAN_OPTIONS.map((media) => {
                const checked = (formInput.selectedMedia ?? []).includes(media.label);
                return (
                  <label
                    key={media.id}
                    data-testid={`modul-media-${media.id}`}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-sky-300 bg-sky-50/75'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleMediaOption(media.label)}
                        className="w-4 h-4 rounded accent-[#0284C7] cursor-pointer shrink-0"
                      />
                      <span className="text-xs font-bold text-slate-800 leading-snug">
                        {media.label}
                      </span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 shrink-0">
                      {media.category}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Custom Media Input ("Isi Sendiri") */}
            <div className="pt-2 border-t border-slate-200 space-y-2">
              <label
                htmlFor="modul-custom-media-input"
                className="block text-xs font-extrabold text-slate-800"
              >
                Media Belajar Lainnya (Isi Sendiri):
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="modul-custom-media-input"
                  data-testid="modul-custom-media-input"
                  type="text"
                  value={formInput.customMediaDraft ?? ''}
                  onChange={(e) =>
                    setFormInput((p) => ({ ...p, customMediaDraft: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomMedia();
                    }
                  }}
                  placeholder="Contoh: Diorama Sawah, Papan Flanel, Wayang Karton..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
                />
                <button
                  type="button"
                  data-testid="modul-add-custom-media-btn"
                  onClick={handleAddCustomMedia}
                  className="px-3 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              </div>

              {(formInput.customMediaList ?? []).length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(formInput.customMediaList ?? []).map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-300 bg-sky-50 text-[#0369A1] text-[11px] font-bold"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        aria-label={`Hapus media ${item}`}
                        onClick={() => handleRemoveCustomMedia(item)}
                        className="hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 7. Identitas, Capaian, Model & Kustom LKPD */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
              {(
                [
                  { id: 'identitas', label: 'Identitas Penyusun' },
                  { id: 'deep-learning', label: 'CP & Bermakna' },
                  { id: 'asesmen', label: 'Model & Waktu' },
                  { id: 'lkpd-note', label: 'Kustom LKPD' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEditorSection(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    editorSection === t.id
                      ? 'bg-[#003B8E] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {editorSection === 'identitas' && (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="modul-penyusun"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Nama Penyusun / Mahasiswa
                  </label>
                  <input
                    id="modul-penyusun"
                    type="text"
                    value={formInput.penyusun}
                    placeholder="Nama Anda"
                    onChange={(e) => setFormInput((p) => ({ ...p, penyusun: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modul-sekolah"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Nama Sekolah / SD Praktik
                  </label>
                  <input
                    id="modul-sekolah"
                    type="text"
                    value={formInput.sekolah}
                    placeholder="SD tempat Anda Mengajar/Praktik"
                    onChange={(e) => setFormInput((p) => ({ ...p, sekolah: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label htmlFor="modul-tahun" className="block text-xs font-bold text-slate-700 mb-1">
                    Tahun Pelajaran
                  </label>
                  <input
                    id="modul-tahun"
                    type="text"
                    value={formInput.tahunPelajaran}
                    placeholder="Tahun Ajaran saat Ini"
                    onChange={(e) => setFormInput((p) => ({ ...p, tahunPelajaran: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>
            )}

            {editorSection === 'deep-learning' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="modul-cp" className="block text-xs font-bold text-slate-700 mb-1">
                    Capaian Pembelajaran (CP)
                  </label>
                  <textarea
                    id="modul-cp"
                    rows={3}
                    value={modulDoc.capaianPembelajaran}
                    onChange={(e) =>
                      setCustomOverrides((prev) => ({
                        ...prev,
                        capaianPembelajaran: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 leading-relaxed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modul-pemahaman"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Pemahaman Bermakna
                  </label>
                  <textarea
                    id="modul-pemahaman"
                    rows={3}
                    value={modulDoc.pemahamanBermakna}
                    onChange={(e) =>
                      setCustomOverrides((prev) => ({
                        ...prev,
                        pemahamanBermakna: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 leading-relaxed"
                  />
                </div>
              </div>
            )}

            {editorSection === 'asesmen' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="modul-model" className="block text-xs font-bold text-slate-700 mb-1">
                    Model Pembelajaran
                  </label>
                  <select
                    id="modul-model"
                    value={formInput.modelPembelajaran}
                    onChange={(e) =>
                      setFormInput((p) => ({
                        ...p,
                        modelPembelajaran: e.target.value as LearningModelId,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
                  >
                    {LEARNING_MODELS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="modul-alokasi" className="block text-xs font-bold text-slate-700 mb-1">
                    Alokasi Waktu
                  </label>
                  <input
                    id="modul-alokasi"
                    type="text"
                    value={formInput.alokasiWaktu}
                    onChange={(e) => setFormInput((p) => ({ ...p, alokasiWaktu: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                  />
                </div>
              </div>
            )}

            {editorSection === 'lkpd-note' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  LKPD otomatis menyesuaikan <strong>Mata Pelajaran</strong>, <strong>Kelas</strong>,{' '}
                  <strong>Elemen</strong>, <strong>Materi</strong>, serta daftar{' '}
                  <strong>Media Pembelajaran</strong> yang Anda pilih.
                </p>
                <div>
                  <label
                    htmlFor="modul-lkpd-note"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    Catatan Tambahan Guru pada LKPD (Opsional)
                  </label>
                  <textarea
                    id="modul-lkpd-note"
                    rows={2}
                    value={formInput.lkpdExtraNote ?? ''}
                    onChange={(e) => setFormInput((p) => ({ ...p, lkpdExtraNote: e.target.value }))}
                    placeholder="Contoh: Kerjakan dengan rapi, kumpulkan sebelum istirahat kedua."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 leading-relaxed"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void handleExport('lkpd-pdf')}
                  disabled={exportStatus.busy}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
                >
                  <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Unduh LKPD Khusus (.pdf)</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Complete Download Panel + Live Full-Color Previews */}
        <div className="xl:col-span-7 min-w-0 space-y-5">
          {/* DEDICATED COMPLETE DOWNLOAD PANEL (IDENTITAS S.D. LAMPIRAN) */}
          <div
            data-testid="modul-complete-download-panel"
            className="w-full max-w-[660px] mx-auto rounded-3xl border-2 border-[#0284C7]/35 bg-gradient-to-br from-white via-sky-50/65 to-emerald-50/55 p-4 sm:p-5 shadow-md space-y-3.5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="space-y-0.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Panel Download Paket Lengkap · Identitas s.d. Lampiran</span>
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                  {modulDoc.formatMeta.label} — {modulDoc.subject.shortName} ({modulDoc.gradeAndFaseText})
                </h3>
                <p className="text-[11px] font-semibold text-slate-600 truncate">
                  {isElemenSelected && isTopicSelected
                    ? `Elemen: ${selectedElemen} · Materi: ${modulDoc.input.topic}`
                    : 'Elemen & materi belum dipilih — klik "Isi Otomatis Contoh" atau pilih di langkah 3 & 4.'}
                </p>
              </div>

              {(!isElemenSelected || !isTopicSelected) && (
                <button
                  type="button"
                  data-testid="modul-autofill-complete-btn"
                  onClick={handleQuickFillComplete}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Isi Otomatis Contoh Siap Unduh</span>
                </button>
              )}
            </div>

            {/* 8-Part Document Completeness Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10.5px] font-bold">
              {[
                '1. Cover Full-Color',
                '2. Identitas Modul',
                '3. CP, TP & P5',
                '4. Media & Pemantik',
                '5. Skenario Langkah',
                '6. Asesmen & Rubrik',
                '7. Bahan Ajar & Glos.',
                '8. LKPD & Flash Card',
              ].map((part) => (
                <div
                  key={part}
                  className={`px-2 py-1.5 rounded-xl border flex items-center gap-1.5 ${
                    isElemenSelected && isTopicSelected
                      ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                      : 'bg-white/80 border-slate-200 text-slate-600'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3 h-3 shrink-0 ${
                      isElemenSelected && isTopicSelected ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="leading-tight">{part}</span>
                </div>
              ))}
            </div>

            {/* Primary Package + Attachment Export Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                data-testid="modul-panel-download-pdf"
                onClick={() => void handleExport('pdf')}
                disabled={exportStatus.busy}
                className="px-3.5 py-2 rounded-xl bg-[#003B8E] hover:bg-[#0B3B75] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors disabled:opacity-60"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Unduh Paket Lengkap (.pdf)</span>
              </button>

              <button
                type="button"
                data-testid="modul-panel-download-docx"
                onClick={() => void handleExport('docx')}
                disabled={exportStatus.busy}
                className="px-3.5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors disabled:opacity-60"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Unduh Paket Lengkap (.docx)</span>
              </button>

              <button
                type="button"
                onClick={() => void handleExport('lkpd-pdf')}
                disabled={exportStatus.busy}
                className="px-2.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60"
              >
                <FileDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>LKPD (.pdf)</span>
              </button>

              <button
                type="button"
                onClick={() => void handleExport('flashcard-pdf')}
                disabled={exportStatus.busy}
                className="px-2.5 py-2 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-[#0B3B75] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60"
              >
                <FileDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Flash Card (.pdf)</span>
              </button>

              <button
                type="button"
                onClick={() => void handleExport('flashcard-png')}
                disabled={exportStatus.busy}
                className="px-2.5 py-2 rounded-xl border border-orange-300 bg-orange-50 hover:bg-orange-100 text-orange-950 text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60"
              >
                <ImageDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Flash Card (.png)</span>
              </button>
            </div>
          </div>

          {/* View Filter Switcher */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-2 flex flex-wrap items-center justify-between gap-2 shadow-xs">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl max-w-full">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'cover', label: 'Cover' },
                  { id: 'content', label: 'Isi Modul / RPP' },
                  { id: 'lkpd', label: 'LKPD Poster' },
                  { id: 'flashcard', label: 'Flash Card' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`modul-preview-tab-${tab.id}`}
                  onClick={() => setPreviewTab(tab.id)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activePreviewTab === tab.id
                      ? 'bg-[#003B8E] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs font-semibold text-slate-500 px-2">
              {modulDoc.formatMeta.shortLabel} · {modulDoc.subject.shortName} ·{' '}
              {modulDoc.gradeAndFaseText}
            </span>
          </div>

          {/* LIVE FULL-COLOR COVER PREVIEW (A4 210:297 Ratio) */}
          {(activePreviewTab === 'all' || activePreviewTab === 'cover') && (
            <div
              data-testid="modul-cover-preview"
              className="relative w-full max-w-[660px] mx-auto aspect-[210/297] rounded-3xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] border-4 border-white select-none bg-sky-100"
            >
              {/* Generated Subject Illustration Backdrop */}
              <img
                src={activeBackdrop}
                alt={`Ilustrasi Cover ${modulDoc.formatMeta.shortLabel} ${modulDoc.subject.name}`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Top Sky Soft Readability Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-white/75 via-white/35 to-transparent"
              />

              {/* Top-Right Subject Emblem & Motto Card */}
              <div
                className="absolute top-[1.8%] right-[2%] w-[20.5%] sm:w-[21%] rounded-xl px-1.5 sm:px-2 py-1.5 sm:py-2 text-center shadow-md border-2 bg-amber-50/95"
                style={{ borderColor: modulDoc.subject.palette.accentHex }}
              >
                <div className="mx-auto flex justify-center mb-1">
                  <SubjectLogoEmblem
                    subjectId={modulDoc.subject.id}
                    sizeClass="w-7 h-7 sm:w-9 sm:h-9"
                  />
                </div>
                {modulDoc.subject.mottoLines.map((line) => (
                  <p
                    key={line}
                    className="text-[7px] sm:text-[10px] font-extrabold leading-tight text-slate-800"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Cover Hero Lockup */}
              <div className="relative z-10 flex flex-col items-center pt-[4%] sm:pt-[4.5%] px-3 sm:px-4 text-center">
                <div
                  className="px-4 sm:px-7 py-0.5 sm:py-1.5 rounded-full border-2 border-white shadow-lg"
                  style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                >
                  <span className="text-[10px] sm:text-base font-black tracking-wider text-white">
                    {modulDoc.formatMeta.coverTopPill}
                  </span>
                </div>

                {/* Dynamic Dual-Color Playful Outlined Headline */}
                <h3
                  className="mt-1 text-[21px] sm:text-[42px] font-black tracking-tight leading-none drop-shadow-[0_3px_4px_rgba(15,23,42,0.28)] pr-[15%] sm:pr-0"
                  style={{
                    WebkitTextStroke: '2.5px #FFFFFF',
                    paintOrder: 'stroke fill',
                  }}
                >
                  <span style={{ color: modulDoc.subject.palette.primaryHex }}>
                    {modulDoc.formatMeta.headlineFirst}
                  </span>
                  <span style={{ color: modulDoc.subject.palette.headlineSecondHex }}>
                    {modulDoc.formatMeta.headlineSecond}
                  </span>
                </h3>

                {/* 3 Dynamic Format Badges */}
                <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
                  {modulDoc.formatMeta.coverPills.map((pill) => (
                    <span
                      key={pill.label}
                      className="px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full border-2 border-white text-white text-[9px] sm:text-xs font-extrabold shadow-md"
                      style={{ backgroundColor: pill.colorHex }}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>

                {/* Subject Ribbon Banner */}
                <div
                  className="mt-2 sm:mt-2.5 w-[88%] sm:w-[84%] rounded-2xl border-2 border-white px-3 sm:px-4 py-1 sm:py-2 shadow-xl"
                  style={{ backgroundColor: modulDoc.subject.palette.ribbonHex }}
                >
                  <p className="text-[9.5px] sm:text-sm font-extrabold tracking-wide text-white leading-tight">
                    {bannerLines[0]}
                  </p>
                  <p className="text-[11px] sm:text-lg font-black text-[#FEF08A] leading-tight">
                    {bannerLines[1]}
                  </p>
                </div>

                {/* Materi Plaque */}
                <div
                  data-testid="modul-cover-topic-plaque"
                  className="mt-1.5 sm:mt-2 w-[80%] sm:w-[70%] rounded-xl border-2 border-amber-500 bg-amber-50/95 px-3 sm:px-3.5 py-1 sm:py-1.5 shadow-lg flex items-center justify-center gap-2"
                >
                  <span
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: modulDoc.subject.palette.secondaryHex }}
                  >
                    <TopicEmblemIcon kind={modulDoc.topicIconKind} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <div className="min-w-0 text-center">
                    <p className="text-[8.5px] sm:text-[11px] font-bold text-slate-600 leading-none">
                      {isElemenSelected ? `Elemen: ${selectedElemen}` : 'Materi:'}
                    </p>
                    <p className="text-[10.5px] sm:text-sm font-black text-slate-900 leading-tight truncate">
                      {modulDoc.input.topic}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Identity Card + Kelas/Fase Badge + Motivational Stamp */}
              <div className="absolute inset-x-0 bottom-[2.6%] px-[3.5%] z-10 grid grid-cols-12 gap-2.5 items-end">
                <div className="col-span-9 rounded-2xl bg-[#FFFDF5]/94 backdrop-blur-xs border-2 border-white shadow-xl p-2.5 sm:p-3.5">
                  <div className="space-y-1 sm:space-y-1.5">
                    {coverIdentityRows.map((row, idx) => (
                      <div
                        key={row.label}
                        className="flex items-center gap-1.5 sm:gap-2 text-[8.5px] sm:text-[11px] border-b border-slate-200/70 pb-0.5 last:border-b-0 last:pb-0"
                      >
                        <span
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full text-white font-extrabold flex items-center justify-center shrink-0 text-[7px] sm:text-[9px]"
                          style={{ backgroundColor: IDENTITY_BADGE_COLORS[idx] }}
                        >
                          {idx + 1}
                        </span>
                        <span className="font-bold text-slate-600 w-[34%] shrink-0 truncate">
                          {row.label}
                        </span>
                        <span className="font-extrabold text-slate-900 truncate flex-1">
                          : {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Kelas/Fase Seal + Motivational Stamp */}
                <div className="col-span-3 flex flex-col items-center gap-2.5">
                  <div className="relative flex flex-col items-center">
                    <div
                      className="w-16 h-16 sm:w-22 sm:h-22 rounded-full border-3 border-white shadow-xl flex flex-col items-center justify-center text-white"
                      style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                    >
                      <span className="text-[7px] sm:text-[9px] font-bold tracking-wider uppercase">
                        KELAS
                      </span>
                      <span className="text-xl sm:text-3xl font-black leading-none">
                        {modulDoc.input.grade}
                      </span>
                    </div>
                    <div className="-mt-2.5 px-2.5 sm:px-3.5 py-0.5 rounded-lg border-2 border-white bg-[#FACC15] text-slate-900 text-[8px] sm:text-[11px] font-black shadow-md uppercase whitespace-nowrap">
                      {modulDoc.faseLabel}
                    </div>
                  </div>

                  <div
                    className="-rotate-3 rounded-xl border-2 border-dashed border-emerald-300 px-2 py-1.5 text-center shadow-lg"
                    style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                  >
                    <p className="text-[8px] sm:text-[10px] font-extrabold text-white leading-tight">
                      {stampLines[0]}
                    </p>
                    <p className="text-[8.5px] sm:text-[11px] font-black text-[#FDE047] leading-tight">
                      {stampLines[1]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LIVE FULL-COLOR AESTHETIC INTERIOR PAGES PREVIEW */}
          {(activePreviewTab === 'all' || activePreviewTab === 'content') && (
            <div
              data-testid="modul-content-preview"
              className="w-full max-w-[660px] mx-auto bg-white rounded-3xl border-2 shadow-xl overflow-hidden"
              style={{ borderColor: modulDoc.subject.palette.primaryHex }}
            >
              {/* Running Header Strip */}
              <div
                className="px-4 sm:px-6 py-2.5 border-b flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-extrabold"
                style={{
                  backgroundColor: modulDoc.subject.palette.lightTintHex,
                  borderColor: '#CBD5E1',
                  color: modulDoc.subject.palette.primaryHex,
                }}
              >
                <span className="truncate">
                  {modulDoc.formatMeta.runningHeaderPrefix} {modulDoc.subject.shortName.toUpperCase()} –{' '}
                  {modulDoc.input.topic.toUpperCase()} | Kelas {modulDoc.input.grade} SD –{' '}
                  {modulDoc.faseLabel}
                </span>
                <span className="whitespace-nowrap shrink-0">Sem. {modulDoc.input.semester}</span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Interior Hero Banner */}
                <div
                  className="rounded-2xl p-4 sm:p-5 text-center text-white shadow-md border-b-4"
                  style={{
                    background: `linear-gradient(135deg, ${modulDoc.subject.palette.primaryHex}, ${modulDoc.subject.palette.secondaryHex})`,
                    borderColor: modulDoc.subject.palette.accentHex,
                  }}
                >
                  <p className="text-sm sm:text-base font-black tracking-wide">
                    {modulDoc.formatMeta.interiorHeroTitle}
                  </p>
                  <p className="text-xs font-semibold text-[#FEF08A] mt-0.5">
                    {modulDoc.formatMeta.interiorHeroSubtitle} · {modulDoc.input.modelPembelajaran}
                  </p>
                </div>

                {/* Section A: Identitas Table */}
                <div className="space-y-2">
                  <div
                    className="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold tracking-wide flex items-center gap-2"
                    style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                  >
                    <UserRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{modulDoc.formatMeta.sectionHeadings.identitas}</span>
                  </div>
                  <div className="rounded-xl border border-slate-200 overflow-hidden text-xs">
                    {coverIdentityRows.map((row, idx) => (
                      <div
                        key={row.label}
                        className={`grid grid-cols-12 px-3.5 py-2 ${
                          idx % 2 === 0 ? 'bg-blue-50/60' : 'bg-slate-50/70'
                        }`}
                      >
                        <span className="col-span-4 font-bold text-slate-700">{row.label}</span>
                        <span className="col-span-8 font-semibold text-slate-900">
                          : {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section B: CP, TP, Profil Pancasila & Pemantik */}
                <div className="space-y-2.5">
                  <div
                    className="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold tracking-wide flex items-center gap-2"
                    style={{ backgroundColor: modulDoc.subject.palette.secondaryHex }}
                  >
                    <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{modulDoc.formatMeta.sectionHeadings.capaianTujuan}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
                      <p className="font-extrabold text-emerald-900">Capaian Pembelajaran (CP)</p>
                      <p className="text-slate-700 leading-relaxed">
                        {modulDoc.capaianPembelajaran}
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/75 p-3.5 space-y-1">
                      <p className="font-extrabold text-amber-900">Pemahaman Bermakna</p>
                      <p className="text-slate-700 leading-relaxed">{modulDoc.pemahamanBermakna}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50/65 p-3.5 text-xs space-y-1.5">
                    <p className="font-extrabold text-[#003B8E]">Tujuan Pembelajaran (TP)</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 leading-relaxed">
                      {modulDoc.tujuanPembelajaran.map((tp, idx) => (
                        <li key={idx}>{tp}</li>
                      ))}
                    </ol>
                  </div>

                  <div
                    data-testid="modul-preview-pancasila-box"
                    className="rounded-xl border border-violet-200 bg-violet-50/70 p-3.5 text-xs space-y-1.5"
                  >
                    <p className="font-extrabold text-violet-900">
                      Dimensi Profil Pelajar Pancasila ({modulDoc.profilPancasila.length} Dipilih):
                    </p>
                    {modulDoc.profilPancasila.length > 0 ? (
                      <ul className="list-disc list-inside space-y-0.5 font-semibold text-slate-800">
                        {modulDoc.profilPancasila.map((dim) => (
                          <li key={dim}>{dim}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-amber-800 font-semibold">
                        Belum ada dimensi yang dicentang pada daftar cek di panel kiri.
                      </p>
                    )}
                  </div>

                  <div
                    data-testid="modul-preview-media-box"
                    className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs space-y-1.5"
                  >
                    <p className="font-extrabold text-[#0369A1]">
                      Media Pembelajaran &amp; Sarana Prasarana ({modulDoc.saranaPrasarana.length}):
                    </p>
                    <ul className="list-disc list-inside space-y-0.5 font-semibold text-slate-800">
                      {modulDoc.saranaPrasarana.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section C: Format-Adaptive Steps */}
                <div className="space-y-2.5">
                  <div
                    className="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold tracking-wide flex items-center gap-2"
                    style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FEF08A] shrink-0" aria-hidden="true" />
                    <span>{modulDoc.formatMeta.sectionHeadings.skenario}</span>
                  </div>

                  <div className="space-y-2.5">
                    {modulDoc.steps.map((step) => (
                      <div
                        key={step.phase}
                        className="rounded-xl border border-slate-200/80 p-3.5 text-xs space-y-1.5"
                        style={{ backgroundColor: step.bgTintHex }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="px-2.5 py-0.5 rounded-md text-white font-extrabold text-[11px]"
                            style={{ backgroundColor: step.badgeColorHex }}
                          >
                            {step.phase}
                          </span>
                          <span className="font-mono-tabular font-bold text-slate-600 text-[11px]">
                            {step.duration}
                          </span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-800 leading-relaxed">
                          {step.activities.map((act, idx) => (
                            <li key={idx}>{act}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section D: Asesmen, Rubrik & LKPD */}
                <div className="space-y-2.5">
                  <div
                    className="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold tracking-wide flex items-center gap-2"
                    style={{ backgroundColor: modulDoc.subject.palette.secondaryHex }}
                  >
                    <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{modulDoc.formatMeta.sectionHeadings.asesmen}</span>
                  </div>

                  <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs space-y-1 text-slate-800">
                    <p>
                      <strong>Diagnostik:</strong> {modulDoc.asesmen.diagnostik}
                    </p>
                    <p>
                      <strong>Formatif:</strong> {modulDoc.asesmen.formatif}
                    </p>
                    <p>
                      <strong>Sumatif:</strong> {modulDoc.asesmen.sumatif}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-slate-900 text-white">
                          <th className="p-2 font-bold">Aspek</th>
                          <th className="p-2 font-bold bg-rose-700">Perlu Bimbingan</th>
                          <th className="p-2 font-bold bg-amber-600">Cukup</th>
                          <th className="p-2 font-bold bg-sky-700">Baik</th>
                          <th className="p-2 font-bold bg-emerald-700">Sangat Baik</th>
                        </tr>
                      </thead>
                      <tbody>
                        {modulDoc.rubrik.map((row, idx) => (
                          <tr
                            key={row.aspek}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                          >
                            <td className="p-2 font-bold text-slate-900 border-t border-slate-200">
                              {row.aspek}
                            </td>
                            <td className="p-2 text-slate-700 border-t border-slate-200">
                              {row.perluBimbingan}
                            </td>
                            <td className="p-2 text-slate-700 border-t border-slate-200">
                              {row.cukup}
                            </td>
                            <td className="p-2 text-slate-700 border-t border-slate-200">
                              {row.baik}
                            </td>
                            <td className="p-2 text-slate-700 border-t border-slate-200">
                              {row.sangatBaik}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-amber-50 to-orange-50 p-3.5 text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-extrabold text-orange-900 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Lampiran LKPD &amp; Flash Card Otomatis</span>
                      </p>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setPreviewTab('lkpd')}
                          className="text-[11px] font-extrabold text-[#003B8E] underline underline-offset-2 cursor-pointer"
                        >
                          Buka LKPD Poster
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewTab('flashcard')}
                          className="text-[11px] font-extrabold text-[#0F766E] underline underline-offset-2 cursor-pointer"
                        >
                          Buka Flash Card (8 Kartu)
                        </button>
                      </div>
                    </div>
                    <p className="text-slate-700">{modulDoc.lkpd.tujuanKegiatan}</p>
                  </div>
                </div>

                {/* Section E: Pengayaan, Remedial, Refleksi & Lampiran Bahan Ajar */}
                <div className="space-y-2.5">
                  <div
                    className="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold tracking-wide flex items-center gap-2"
                    style={{ backgroundColor: modulDoc.subject.palette.primaryHex }}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>E. PENGAYAAN, REMEDIAL, REFLEKSI &amp; LAMPIRAN BAHAN AJAR</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-amber-200 bg-amber-50/75 p-3.5 space-y-1">
                      <p className="font-extrabold text-amber-950">Program Pengayaan</p>
                      <p className="text-slate-700 leading-relaxed">
                        {modulDoc.pengayaanRemedial.pengayaan}
                      </p>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/65 p-3.5 space-y-1">
                      <p className="font-extrabold text-rose-950">Pendampingan Remedial</p>
                      <p className="text-slate-700 leading-relaxed">
                        {modulDoc.pengayaanRemedial.remedial}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs space-y-1.5">
                    <p className="font-extrabold text-[#003B8E]">
                      Lampiran 1 · {modulDoc.bahanAjar.ringkasanJudul}
                    </p>
                    {modulDoc.bahanAjar.paragrafInti.map((p, idx) => (
                      <p key={idx} className="text-slate-700 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    <ul className="list-disc list-inside space-y-0.5 font-semibold text-slate-800 pt-1">
                      {modulDoc.bahanAjar.poinKunci.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/65 p-3.5 space-y-1">
                      <p className="font-extrabold text-emerald-950">Glosarium Istilah</p>
                      <ul className="space-y-1 text-slate-700">
                        {modulDoc.glosarium.map((g) => (
                          <li key={g.istilah}>
                            <strong className="text-slate-900">{g.istilah}:</strong> {g.arti}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                      <p className="font-extrabold text-slate-900">
                        Refleksi &amp; Daftar Pustaka
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-slate-700">
                        {modulDoc.refleksiGuru.slice(0, 2).map((rf, i) => (
                          <li key={i}>{rf}</li>
                        ))}
                      </ul>
                      <p className="text-[11px] font-semibold text-slate-600 pt-1 border-t border-slate-200">
                        Sumber: {modulDoc.daftarPustaka[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DEDICATED FULL-COLOR POSTER-STYLE LKPD BUILDER */}
          {(activePreviewTab === 'all' || activePreviewTab === 'lkpd') && (
            <div
              data-testid="modul-lkpd-preview"
              className="w-full max-w-[660px] mx-auto bg-white rounded-3xl border-2 shadow-xl overflow-hidden"
              style={{ borderColor: modulDoc.subject.palette.secondaryHex }}
            >
              {/* LKPD Top Action Strip */}
              <div
                className="px-4 sm:px-6 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-extrabold bg-orange-50"
                style={{
                  borderColor: '#FED7AA',
                  color: modulDoc.subject.palette.primaryHex,
                }}
              >
                <span className="truncate">
                  LKPD POSTER FULL-COLOR · {modulDoc.subject.shortName.toUpperCase()} ·{' '}
                  {modulDoc.gradeAndFaseText.toUpperCase()}
                </span>
                <button
                  type="button"
                  data-testid="modul-export-lkpd-pdf"
                  onClick={() => void handleExport('lkpd-pdf')}
                  disabled={exportStatus.busy}
                  className="px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh LKPD (.pdf)</span>
                </button>
              </div>

              <div className="p-3 sm:p-4 space-y-3">
                <LkpdPosterPreview docData={modulDoc} />

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>Media &amp; Catatan Guru:</strong>{' '}
                    {modulDoc.lkpd.alatDanBahan.slice(0, 3).join(', ')} —{' '}
                    {modulDoc.lkpd.catatanGuru}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* DEDICATED FULL-COLOR 8-CARD FLASH CARD SHEET BUILDER */}
          {(activePreviewTab === 'all' || activePreviewTab === 'flashcard') && (
            <div
              data-testid="modul-flashcard-container"
              className="w-full max-w-[660px] mx-auto bg-white rounded-3xl border-2 border-[#0EA5E9] shadow-xl overflow-hidden"
            >
              {/* Flash Card Top Action Strip */}
              <div className="px-4 sm:px-6 py-2.5 border-b border-sky-200 bg-sky-50 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-extrabold text-[#0B3B75]">
                <span className="truncate">
                  FLASH CARD PENJELAJAH (8 KARTU) · {modulDoc.subject.shortName.toUpperCase()} ·{' '}
                  KELAS {modulDoc.input.grade}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    data-testid="modul-export-flashcard-pdf"
                    onClick={() => void handleExport('flashcard-pdf')}
                    disabled={exportStatus.busy}
                    className="px-2.5 py-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Unduh Flash Card (.pdf)</span>
                  </button>
                  <button
                    type="button"
                    data-testid="modul-export-flashcard-png"
                    onClick={() => void handleExport('flashcard-png')}
                    disabled={exportStatus.busy}
                    className="px-2.5 py-1.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <ImageDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Simpan PNG</span>
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <FlashCardSheetPreview docData={modulDoc} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
