import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookMarked,
  BookOpen,
  Check,
  Copy,
  Download,
  FileCheck2,
  FileSearch,
  FileText,
  Globe,
  Layers,
  Plus,
  RotateCcw,
  Scale,
  Trash2,
} from 'lucide-react';
import { ProdiId } from '../types/exam';
import {
  buildApa7Citation,
  buildKarilDocument,
  CITATION_SOURCE_OPTIONS,
  CitationFormInput,
  CitationSegment,
  CitationSourceType,
  KARIL_TEMPLATE_OPTIONS,
  KarilDraftInput,
  KarilTemplateId,
  SavedCitationEntry,
  sortBibliographyAlphabetically,
  UT_BMP_CATALOG,
} from '../utils/karilCitationEngine';
import { exportBibliographyDocx, exportKarilDocumentDocx } from '../utils/karilDocxExport';
import { MorphingGlassButton } from './MorphingGlassButton';

export type KarilSubTab = 'sitasi' | 'kerangka';

interface KarilCitationAppProps {
  studentName?: string;
  activeProdi?: ProdiId | null;
  activeSubTab?: KarilSubTab;
  onSubTabChange?: (tab: KarilSubTab) => void;
  onSendDraftToDrillbit?: (draftText: string) => void;
}

const BIBLIOGRAPHY_STORAGE_KEY = 'mrt_karil_bibliography_v1';

function loadSavedBibliography(): SavedCitationEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BIBLIOGRAPHY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sortBibliographyAlphabetically(parsed as SavedCitationEntry[]);
  } catch {
    return [];
  }
}

function getSourceIcon(type: CitationSourceType) {
  switch (type) {
    case 'bmp-ut':
      return BookMarked;
    case 'buku':
      return BookOpen;
    case 'jurnal':
      return FileText;
    case 'peraturan':
      return Scale;
    case 'web':
      return Globe;
  }
}

function renderFormattedSegments(segments: readonly CitationSegment[]) {
  return segments.map((seg, idx) =>
    seg.italic ? (
      <em key={idx} className="italic">
        {seg.text}
      </em>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    )
  );
}

const EMPTY_CITATION_FORM: CitationFormInput = {
  sourceType: 'bmp-ut',
  authorsRaw: '',
  isCorporateAuthor: false,
  year: '',
  title: '',
  courseCode: 'IDIK4008',
  moduleNumber: '',
  edition: '',
  publisher: 'Universitas Terbuka',
  journalName: '',
  volume: '',
  issue: '',
  pages: '',
  doiOrUrl: '',
  regulationTypeAndNumber: '',
  siteName: '',
  accessDate: '',
  locator: '',
};

export const KarilCitationApp: React.FC<KarilCitationAppProps> = ({
  studentName,
  activeProdi,
  activeSubTab,
  onSubTabChange,
  onSendDraftToDrillbit,
}) => {
  const [currentTab, setCurrentTab] = useState<KarilSubTab>(() => activeSubTab ?? 'sitasi');

  useEffect(() => {
    if (activeSubTab && activeSubTab !== currentTab) {
      setCurrentTab(activeSubTab);
    }
  }, [activeSubTab]);

  const switchTab = (next: KarilSubTab) => {
    setCurrentTab(next);
    onSubTabChange?.(next);
  };

  // ===== MODE 1 STATE: SITASI & DAFTAR PUSTAKA APA 7 =====
  const [citationForm, setCitationForm] = useState<CitationFormInput>(() => ({
    ...EMPTY_CITATION_FORM,
    title: 'Penelitian Tindakan Kelas',
  }));
  const [bmpProdiFilter, setBmpProdiFilter] = useState<'ALL' | ProdiId>('ALL');
  const [bmpSearch, setBmpSearch] = useState('');
  const [bibliography, setBibliography] = useState<SavedCitationEntry[]>(() =>
    loadSavedBibliography()
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bibNotice, setBibNotice] = useState<string | null>(null);
  const [isExportingBib, setIsExportingBib] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(BIBLIOGRAPHY_STORAGE_KEY, JSON.stringify(bibliography));
    } catch {
      // Ignore storage quota errors
    }
  }, [bibliography]);

  const filteredBmpCourses = useMemo(() => {
    const q = bmpSearch.trim().toLowerCase();
    return UT_BMP_CATALOG.filter((course) => {
      if (bmpProdiFilter !== 'ALL' && !course.prodis.includes(bmpProdiFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        course.code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q)
      );
    });
  }, [bmpProdiFilter, bmpSearch]);

  const liveCitation = useMemo(
    () => buildApa7Citation(citationForm),
    [citationForm]
  );

  const sortedBibliography = useMemo(
    () => sortBibliographyAlphabetically(bibliography),
    [bibliography]
  );

  const handleSelectSourceType = (nextType: CitationSourceType) => {
    setBibNotice(null);
    setCitationForm((prev) => {
      if (nextType === 'bmp-ut') {
        const matched = UT_BMP_CATALOG.find((c) => c.code === (prev.courseCode || 'IDIK4008'));
        return {
          ...prev,
          sourceType: nextType,
          isCorporateAuthor: false,
          courseCode: matched?.code ?? 'IDIK4008',
          title: matched?.title ?? prev.title,
          publisher: 'Universitas Terbuka',
        };
      }
      return {
        ...prev,
        sourceType: nextType,
        isCorporateAuthor: nextType === 'peraturan',
        publisher: prev.publisher === 'Universitas Terbuka' ? '' : prev.publisher,
      };
    });
  };

  const handleSelectBmpCourse = (code: string) => {
    const found = UT_BMP_CATALOG.find((c) => c.code === code);
    setCitationForm((prev) => ({
      ...prev,
      courseCode: (found?.code ?? '') as CitationFormInput['courseCode'],
      title: found ? found.title : prev.title,
      publisher: 'Universitas Terbuka',
    }));
  };

  const handleAddCitationToList = () => {
    setBibNotice(null);
    if (!citationForm.authorsRaw.trim() && citationForm.sourceType !== 'peraturan') {
      setBibNotice('Isi nama penulis atau centang penulis instansi terlebih dahulu.');
      return;
    }
    if (!citationForm.title.trim()) {
      setBibNotice('Isi judul buku/modul/artikel terlebih dahulu.');
      return;
    }

    const generated = buildApa7Citation(citationForm);
    setBibliography((prev) => {
      const exists = prev.some((item) => item.id === generated.id);
      if (exists) {
        setBibNotice('Referensi yang sama persis sudah ada di Daftar Pustaka.');
        return prev;
      }
      const nextEntry: SavedCitationEntry = {
        ...generated,
        createdAt: new Date().toISOString(),
        inputSnapshot: { ...citationForm },
      };
      setBibNotice('Referensi berhasil ditambahkan dan diurutkan A–Z.');
      return sortBibliographyAlphabetically([...prev, nextEntry]);
    });
  };

  const handleLoadCitationSample = () => {
    setBibNotice(null);
    if (citationForm.sourceType === 'bmp-ut') {
      setCitationForm((prev) => ({
        ...prev,
        courseCode: 'IDIK4008',
        title: 'Penelitian Tindakan Kelas',
        authorsRaw: 'Wardani, I. G. A. K.; Wihardit, K.',
        year: '2023',
        edition: '2',
        moduleNumber: '4',
        publisher: 'Universitas Terbuka',
        locator: 'Modul 4',
      }));
    } else if (citationForm.sourceType === 'jurnal') {
      setCitationForm((prev) => ({
        ...prev,
        authorsRaw: 'Rina Rahmawati; Budi Santoso',
        year: '2024',
        title: 'Implementasi Model Problem Based Learning untuk Meningkatkan Literasi Siswa SD',
        journalName: 'Jurnal Pendidikan Dasar Indonesia',
        volume: '9',
        issue: '2',
        pages: '112-124',
        doiOrUrl: 'https://doi.org/10.23887/jpdi.v9i2.1234',
        locator: 'hlm. 115',
      }));
    } else if (citationForm.sourceType === 'buku') {
      setCitationForm((prev) => ({
        ...prev,
        authorsRaw: 'Sugiyono',
        year: '2022',
        title: 'Metode Penelitian Pendidikan: Pendekatan Kuantitatif, Kualitatif, dan R&D',
        edition: '3',
        publisher: 'Alfabeta',
        locator: 'hlm. 84',
      }));
    } else if (citationForm.sourceType === 'peraturan') {
      setCitationForm((prev) => ({
        ...prev,
        authorsRaw: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
        isCorporateAuthor: true,
        year: '2024',
        regulationTypeAndNumber: 'Permendikbudristek Nomor 12 Tahun 2024',
        title: 'Kurikulum pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah',
        publisher: 'Kemendikbudristek RI',
      }));
    } else {
      setCitationForm((prev) => ({
        ...prev,
        authorsRaw: 'Universitas Terbuka',
        isCorporateAuthor: true,
        year: '2025',
        accessDate: '10 Maret',
        title: 'Panduan Penulisan Karya Ilmiah Program Sarjana dan Diploma',
        siteName: 'Pustaka Universitas Terbuka',
        doiOrUrl: 'https://pustaka.ut.ac.id',
      }));
    }
  };

  const handleRemoveCitation = (id: string) => {
    setBibliography((prev) => prev.filter((entry) => entry.id !== id));
    setBibNotice(null);
  };

  const handleClearBibliography = () => {
    setBibliography([]);
    setBibNotice('Daftar pustaka telah dibersihkan.');
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      setBibNotice('Gagal menyalin otomatis. Silakan blok teks secara manual.');
    }
  };

  const handleExportBibWord = async () => {
    setIsExportingBib(true);
    try {
      await exportBibliographyDocx(sortedBibliography);
    } finally {
      setIsExportingBib(false);
    }
  };

  // ===== MODE 2 STATE: KERANGKA KARIL / PKP / PKM =====
  const [karilForm, setKarilForm] = useState<Omit<KarilDraftInput, 'daftarPustaka'>>(() => ({
    templateId: 'pkp',
    judul: '',
    namaMahasiswa: studentName?.trim() || '',
    nim: '',
    prodi: activeProdi ?? 'PGSD',
    upbjj: '',
    kodeMataKuliah: 'PDGK4501 (PKP)',
    namaLokasiPraktik: '',
    kelasAtauUnit: '',
    tahunAkademik: '',
    latarBelakang: '',
    rumusanMasalah: '',
    tujuanPenelitian: '',
    metodeAtauTindakan: '',
    hasilSiklus1: '',
    hasilSiklus2: '',
    simpulanSaran: '',
  }));
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  const handleSelectTemplate = (templateId: KarilTemplateId) => {
    setKarilForm((prev) => ({
      ...prev,
      templateId,
      kodeMataKuliah:
        templateId === 'pkp'
          ? 'PDGK4501 (PKP)'
          : templateId === 'pkm'
            ? 'SPGK4408 (PKM)'
            : prev.prodi === 'KEARSIPAN'
              ? 'FSAR4460 (Artikel Ilmiah)'
              : 'IDIK4012 (Karil UT)',
    }));
  };

  const generatedDoc = useMemo(
    () =>
      buildKarilDocument({
        ...karilForm,
        daftarPustaka: sortedBibliography,
      }),
    [karilForm, sortedBibliography]
  );

  const handleExportKarilWord = async () => {
    setIsExportingDocx(true);
    try {
      await exportKarilDocumentDocx(generatedDoc);
    } finally {
      setIsExportingDocx(false);
    }
  };

  return (
    <section
      data-testid="karil-citation-app"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6"
    >
      {/* Hero Header */}
      <header className="rounded-2xl border border-slate-200 bg-white surface-elevated p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#003B8E]">
              Asisten Akademik Mahasiswa UT · Gaya Selingkung APA 7
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Asisten Karil &amp; Sitasi UT
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Susun sitasi dalam teks &amp; daftar pustaka APA 7 otomatis (terhubung ke 84 kode BMP UT) lalu ekspor kerangka PKP, PKM, atau Karya Ilmiah siap sunting ke Word (.docx).
            </p>
          </div>

          {/* Primary Segmented Switch */}
          <div
            role="tablist"
            aria-label="Mode Asisten Karil dan Sitasi UT"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto rounded-xl border border-slate-200 bg-slate-100 p-1 gap-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={currentTab === 'sitasi'}
              data-testid="karil-tab-sitasi"
              onClick={() => switchTab('sitasi')}
              className={`px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                currentTab === 'sitasi'
                  ? 'bg-[#003B8E] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Sitasi APA 7</span>
              <span className="hidden sm:inline">Sitasi &amp; Daftar Pustaka</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={currentTab === 'kerangka'}
              data-testid="karil-tab-kerangka"
              onClick={() => switchTab('kerangka')}
              className={`px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                currentTab === 'kerangka'
                  ? 'bg-[#003B8E] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Kerangka UT</span>
              <span className="hidden sm:inline">Kerangka Karil / PKP / PKM</span>
            </button>
          </div>
        </div>
      </header>

      {/* TAB 1: GENERATOR SITASI & DAFTAR PUSTAKA APA 7 */}
      {currentTab === 'sitasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form Panel */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white surface-elevated p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  1. Pilih Jenis Sumber &amp; Isi Metadata
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Otomatis memformat nama belakang, cetak miring judul/jurnal, &amp; sitasi dalam teks.
                </p>
              </div>
              <button
                type="button"
                data-testid="load-citation-sample"
                onClick={handleLoadCitationSample}
                className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-xs font-bold text-[#003B8E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Muat Contoh Sumber
              </button>
            </div>

            {/* Source Type Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {CITATION_SOURCE_OPTIONS.map((opt) => {
                const Icon = getSourceIcon(opt.id);
                const isSelected = citationForm.sourceType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`source-type-${opt.id}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSourceType(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                      opt.id === 'bmp-ut' ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      isSelected
                        ? 'bg-[#003B8E] border-[#003B8E] text-white shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#FACC15]' : 'text-[#003B8E]'}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold leading-tight whitespace-nowrap">
                      {opt.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* UT BMP Catalog Selector */}
            {citationForm.sourceType === 'bmp-ut' && (
              <div className="rounded-xl border border-blue-200/80 bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-[#003B8E]">
                    Pilih BMP dari 84 Mata Kuliah UT
                  </span>
                  <div className="flex items-center gap-1.5 text-xs">
                    {(['ALL', 'PGSD', 'PAI', 'KEARSIPAN'] as const).map((prodi) => (
                      <button
                        key={prodi}
                        type="button"
                        onClick={() => setBmpProdiFilter(prodi)}
                        className={`px-2 py-1 rounded-md font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          bmpProdiFilter === prodi
                            ? 'bg-[#003B8E] text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {prodi === 'ALL' ? 'Semua' : prodi === 'KEARSIPAN' ? 'Kearsipan' : prodi}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-5">
                    <label htmlFor="bmp-search-input" className="block text-[11px] font-bold text-slate-600 mb-1">
                      Cari Kode / Judul BMP
                    </label>
                    <input
                      id="bmp-search-input"
                      type="search"
                      value={bmpSearch}
                      onChange={(e) => setBmpSearch(e.target.value)}
                      placeholder="Contoh: IDIK4008 atau PTK"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label htmlFor="bmp-course-select" className="block text-[11px] font-bold text-slate-600 mb-1">
                      Daftar Mata Kuliah ({filteredBmpCourses.length} MK)
                    </label>
                    <select
                      id="bmp-course-select"
                      data-testid="bmp-course-select"
                      value={citationForm.courseCode ?? ''}
                      onChange={(e) => handleSelectBmpCourse(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    >
                      <option value="">-- Pilih atau isi judul manual di bawah --</option>
                      {filteredBmpCourses.map((course) => (
                        <option key={course.code} value={course.code}>
                          {course.code} — {course.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              <div className="sm:col-span-8">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label htmlFor="cit-authors" className="block text-xs font-bold text-slate-700">
                    Nama Penulis / Instansi
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(citationForm.isCorporateAuthor)}
                      onChange={(e) =>
                        setCitationForm((prev) => ({
                          ...prev,
                          isCorporateAuthor: e.target.checked,
                        }))
                      }
                      className="rounded border-slate-300 text-[#003B8E]"
                    />
                    <span>Nama Lembaga/Instansi</span>
                  </label>
                </div>
                <input
                  id="cit-authors"
                  data-testid="cit-authors-input"
                  type="text"
                  value={citationForm.authorsRaw}
                  onChange={(e) =>
                    setCitationForm((prev) => ({ ...prev, authorsRaw: e.target.value }))
                  }
                  placeholder={
                    citationForm.sourceType === 'peraturan'
                      ? 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi'
                      : 'Pisahkan banyak penulis dengan ; (cth: IGAK Wardani; Kuswaya Wihardit)'
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="cit-year" className="block text-xs font-bold text-slate-700 mb-1">
                  Tahun Terbit
                </label>
                <input
                  id="cit-year"
                  data-testid="cit-year-input"
                  type="text"
                  value={citationForm.year}
                  onChange={(e) =>
                    setCitationForm((prev) => ({ ...prev, year: e.target.value }))
                  }
                  placeholder="Contoh: 2023"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                />
              </div>

              {citationForm.sourceType === 'peraturan' && (
                <div className="sm:col-span-12">
                  <label htmlFor="cit-reg-no" className="block text-xs font-bold text-slate-700 mb-1">
                    Jenis &amp; Nomor Peraturan
                  </label>
                  <input
                    id="cit-reg-no"
                    type="text"
                    value={citationForm.regulationTypeAndNumber ?? ''}
                    onChange={(e) =>
                      setCitationForm((prev) => ({
                        ...prev,
                        regulationTypeAndNumber: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Undang-Undang Nomor 20 Tahun 2003 / Permendikbudristek Nomor 12 Tahun 2024"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>
              )}

              <div className="sm:col-span-12">
                <label htmlFor="cit-title" className="block text-xs font-bold text-slate-700 mb-1">
                  {citationForm.sourceType === 'jurnal'
                    ? 'Judul Artikel Jurnal'
                    : citationForm.sourceType === 'peraturan'
                      ? 'Tentang / Pokok Peraturan'
                      : 'Judul Buku / BMP / Halaman Web'}
                </label>
                <input
                  id="cit-title"
                  data-testid="cit-title-input"
                  type="text"
                  value={citationForm.title}
                  onChange={(e) =>
                    setCitationForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Tulis judul lengkap sumber rujukan..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                />
              </div>

              {citationForm.sourceType === 'bmp-ut' && (
                <>
                  <div className="sm:col-span-4">
                    <label htmlFor="cit-edition" className="block text-xs font-bold text-slate-700 mb-1">
                      Edisi BMP
                    </label>
                    <input
                      id="cit-edition"
                      type="text"
                      value={citationForm.edition ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, edition: e.target.value }))
                      }
                      placeholder="Contoh: 2"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="cit-module" className="block text-xs font-bold text-slate-700 mb-1">
                      Nomor Modul
                    </label>
                    <input
                      id="cit-module"
                      type="text"
                      value={citationForm.moduleNumber ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, moduleNumber: e.target.value }))
                      }
                      placeholder="Contoh: 4"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="cit-locator" className="block text-xs font-bold text-slate-700 mb-1">
                      Halaman / Modul Sitasi
                    </label>
                    <input
                      id="cit-locator"
                      type="text"
                      value={citationForm.locator ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, locator: e.target.value }))
                      }
                      placeholder="Contoh: Modul 4"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {citationForm.sourceType === 'buku' && (
                <>
                  <div className="sm:col-span-5">
                    <label htmlFor="cit-publisher" className="block text-xs font-bold text-slate-700 mb-1">
                      Penerbit
                    </label>
                    <input
                      id="cit-publisher"
                      type="text"
                      value={citationForm.publisher ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, publisher: e.target.value }))
                      }
                      placeholder="Contoh: Alfabeta / Bumi Aksara"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="cit-book-ed" className="block text-xs font-bold text-slate-700 mb-1">
                      Edisi (Opsional)
                    </label>
                    <input
                      id="cit-book-ed"
                      type="text"
                      value={citationForm.edition ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, edition: e.target.value }))
                      }
                      placeholder="Contoh: 3"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="cit-book-loc" className="block text-xs font-bold text-slate-700 mb-1">
                      Halaman (Opsional)
                    </label>
                    <input
                      id="cit-book-loc"
                      type="text"
                      value={citationForm.locator ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, locator: e.target.value }))
                      }
                      placeholder="Contoh: hlm. 45"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {citationForm.sourceType === 'jurnal' && (
                <>
                  <div className="sm:col-span-6">
                    <label htmlFor="cit-journal" className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Jurnal Ilmiah
                    </label>
                    <input
                      id="cit-journal"
                      type="text"
                      value={citationForm.journalName ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, journalName: e.target.value }))
                      }
                      placeholder="Contoh: Jurnal Pendidikan Dasar"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cit-vol" className="block text-xs font-bold text-slate-700 mb-1">
                      Volume
                    </label>
                    <input
                      id="cit-vol"
                      type="text"
                      value={citationForm.volume ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, volume: e.target.value }))
                      }
                      placeholder="10"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cit-issue" className="block text-xs font-bold text-slate-700 mb-1">
                      Nomor
                    </label>
                    <input
                      id="cit-issue"
                      type="text"
                      value={citationForm.issue ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, issue: e.target.value }))
                      }
                      placeholder="2"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cit-pages" className="block text-xs font-bold text-slate-700 mb-1">
                      Halaman
                    </label>
                    <input
                      id="cit-pages"
                      type="text"
                      value={citationForm.pages ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, pages: e.target.value }))
                      }
                      placeholder="11-24"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {citationForm.sourceType === 'web' && (
                <>
                  <div className="sm:col-span-6">
                    <label htmlFor="cit-site" className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Situs / Portal
                    </label>
                    <input
                      id="cit-site"
                      type="text"
                      value={citationForm.siteName ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, siteName: e.target.value }))
                      }
                      placeholder="Contoh: Pustaka Universitas Terbuka"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label htmlFor="cit-date" className="block text-xs font-bold text-slate-700 mb-1">
                      Tanggal &amp; Bulan (Opsional)
                    </label>
                    <input
                      id="cit-date"
                      type="text"
                      value={citationForm.accessDate ?? ''}
                      onChange={(e) =>
                        setCitationForm((prev) => ({ ...prev, accessDate: e.target.value }))
                      }
                      placeholder="Contoh: 12 Maret"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-12">
                <label htmlFor="cit-doi-url" className="block text-xs font-bold text-slate-700 mb-1">
                  DOI atau Tautan URL Resmi (Opsional)
                </label>
                <input
                  id="cit-doi-url"
                  type="text"
                  value={citationForm.doiOrUrl ?? ''}
                  onChange={(e) =>
                    setCitationForm((prev) => ({ ...prev, doiOrUrl: e.target.value }))
                  }
                  placeholder="Contoh: https://doi.org/10.xxxx/... atau https://pustaka.ut.ac.id"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                />
              </div>
            </div>

            {bibNotice && (
              <p
                role="status"
                className="text-xs font-semibold text-[#003B8E] bg-blue-50 border border-blue-200 rounded-xl px-3.5 py-2.5"
              >
                {bibNotice}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setCitationForm(EMPTY_CITATION_FORM);
                  setBibNotice(null);
                }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Isian</span>
              </button>

              <MorphingGlassButton
                testId="add-citation-btn"
                onClick={handleAddCitationToList}
                variant="blue-gold"
                compact
                leadingIcon={<Plus className="w-4 h-4 shrink-0" aria-hidden="true" />}
                label="Tambah ke Daftar Pustaka"
              />
            </div>
          </div>

          {/* Right Live Preview & Saved A–Z List */}
          <div className="lg:col-span-5 space-y-5">
            {/* Live Instant Preview Card */}
            <div className="rounded-2xl border border-slate-200 bg-white surface-elevated p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#003B8E]">
                  Pratinjau Format APA 7
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {liveCitation.sourceLabel}
                </span>
              </div>

              <div
                data-testid="live-apa-preview"
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-900 leading-relaxed pl-8 -indent-4"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                {renderFormattedSegments(liveCitation.segments)}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-500">Sitasi Kurung</p>
                    <p className="text-xs font-bold text-slate-900 leading-snug break-words">
                      {liveCitation.inTextParenthetical}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Salin sitasi kurung"
                    onClick={() => handleCopyText(liveCitation.inTextParenthetical, 'in-paren')}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shrink-0 cursor-pointer"
                  >
                    {copiedId === 'in-paren' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-500">Sitasi Naratif</p>
                    <p className="text-xs font-bold text-slate-900 leading-snug break-words">
                      {liveCitation.inTextNarrative}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Salin sitasi naratif"
                    onClick={() => handleCopyText(liveCitation.inTextNarrative, 'in-narr')}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shrink-0 cursor-pointer"
                  >
                    {copiedId === 'in-narr' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Alphabetical A–Z Bibliography */}
            <div className="rounded-2xl border border-slate-200 bg-white surface-elevated p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                    <ArrowUpDown className="w-4 h-4 text-[#003B8E]" aria-hidden="true" />
                    <span>Daftar Pustaka Otomatis (A–Z)</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    <span data-testid="bibliography-count" className="font-mono-tabular font-bold text-slate-800">
                      {sortedBibliography.length}
                    </span>{' '}
                    entri · otomatis masuk ke Draf Karil/PKP
                  </p>
                </div>

                {sortedBibliography.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          sortedBibliography.map((b) => b.plainTextReference).join('\n\n'),
                          'all-bib'
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === 'all-bib' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>Salin Semua</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearBibliography}
                      aria-label="Hapus semua daftar pustaka"
                      className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {sortedBibliography.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center text-xs text-slate-600">
                  Belum ada referensi tersimpan. Isi data sumber di sebelah kiri lalu klik{' '}
                  <strong className="text-slate-800">Tambah ke Daftar Pustaka</strong>.
                </div>
              ) : (
                <ul data-testid="bibliography-list" className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {sortedBibliography.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-2"
                    >
                      <p
                        className="text-xs sm:text-[13px] text-slate-900 leading-relaxed pl-6 -indent-4"
                        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                      >
                        {renderFormattedSegments(entry.segments)}
                      </p>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span>
                          {entry.sourceLabel} · {entry.inTextParenthetical}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Salin daftar pustaka ${entry.inTextParenthetical}`}
                            onClick={() => handleCopyText(entry.plainTextReference, entry.id)}
                            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer"
                          >
                            {copiedId === entry.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                          <button
                            type="button"
                            aria-label={`Hapus ${entry.inTextParenthetical}`}
                            onClick={() => handleRemoveCitation(entry.id)}
                            className="p-1 rounded border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {sortedBibliography.length > 0 && (
                <div className="pt-1 flex flex-wrap gap-2">
                  <button
                    type="button"
                    data-testid="export-bib-docx-btn"
                    disabled={isExportingBib}
                    onClick={handleExportBibWord}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#003B8E] hover:bg-[#002868] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isExportingBib ? 'Menyiapkan Word...' : 'Unduh Pustaka (.docx)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('kerangka')}
                    className="px-3.5 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Lanjut ke Kerangka</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PENYUSUN KERANGKA & TEMPLATE KARIL / PKP / PKM */}
      {currentTab === 'kerangka' && (
        <div className="space-y-6">
          {/* Template Picker */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {KARIL_TEMPLATE_OPTIONS.map((tpl) => {
              const selected = karilForm.templateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  data-testid={`karil-template-${tpl.id}`}
                  aria-pressed={selected}
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    selected
                      ? 'bg-[#003B8E] border-[#003B8E] text-white shadow-md'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-blue-300 surface-elevated'
                  }`}
                >
                  <div className="space-y-1.5">
                    <p
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        selected ? 'text-[#FEF08A]' : 'text-[#003B8E]'
                      }`}
                    >
                      {tpl.courseBadge}
                    </p>
                    <h2 className="text-base font-extrabold leading-snug">{tpl.title}</h2>
                    <p
                      className={`text-xs leading-relaxed ${
                        selected ? 'text-white/85' : 'text-slate-600'
                      }`}
                    >
                      {tpl.description}
                    </p>
                  </div>
                  <p
                    className={`text-[11px] font-semibold border-t pt-2.5 ${
                      selected ? 'border-white/20 text-white/90' : 'border-slate-100 text-slate-500'
                    }`}
                  >
                    {tpl.chaptersSummary.join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Form */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white surface-elevated p-5 sm:p-6 space-y-5">
              <div className="border-b border-slate-100 pb-3.5">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Identitas &amp; Kerangka Isi Karya
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Kosongkan bagian yang belum ditulis untuk menggunakan kerangka panduan UT otomatis.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label htmlFor="karil-judul" className="block text-xs font-bold text-slate-700 mb-1">
                    Judul Karya Ilmiah / Laporan
                  </label>
                  <input
                    id="karil-judul"
                    data-testid="karil-judul-input"
                    type="text"
                    value={karilForm.judul}
                    onChange={(e) => setKarilForm((p) => ({ ...p, judul: e.target.value }))}
                    placeholder="Tulis judul lengkap karya Anda..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-nama" className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Mahasiswa
                  </label>
                  <input
                    id="karil-nama"
                    type="text"
                    value={karilForm.namaMahasiswa}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, namaMahasiswa: e.target.value }))
                    }
                    placeholder="Nama Lengkap Mahasiswa"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-nim" className="block text-xs font-bold text-slate-700 mb-1">
                    NIM Mahasiswa
                  </label>
                  <input
                    id="karil-nim"
                    type="text"
                    value={karilForm.nim}
                    onChange={(e) => setKarilForm((p) => ({ ...p, nim: e.target.value }))}
                    placeholder="Nomor Induk Mahasiswa (NIM)"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-prodi" className="block text-xs font-bold text-slate-700 mb-1">
                    Program Studi
                  </label>
                  <select
                    id="karil-prodi"
                    value={karilForm.prodi}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, prodi: e.target.value as ProdiId }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  >
                    <option value="PGSD">S1 PGSD FKIP</option>
                    <option value="PAI">S1 PAI</option>
                    <option value="KEARSIPAN">D-IV Kearsipan</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="karil-upbjj" className="block text-xs font-bold text-slate-700 mb-1">
                    UPBJJ-UT Daerah
                  </label>
                  <input
                    id="karil-upbjj"
                    type="text"
                    value={karilForm.upbjj}
                    onChange={(e) => setKarilForm((p) => ({ ...p, upbjj: e.target.value }))}
                    placeholder="Contoh: UPBJJ Palembang / Jakarta"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-lokasi" className="block text-xs font-bold text-slate-700 mb-1">
                    Sekolah / Instansi Praktik
                  </label>
                  <input
                    id="karil-lokasi"
                    type="text"
                    value={karilForm.namaLokasiPraktik}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, namaLokasiPraktik: e.target.value }))
                    }
                    placeholder="SD / Lembaga tempat praktik"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-kelas" className="block text-xs font-bold text-slate-700 mb-1">
                    Kelas / Unit &amp; Tahun
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      id="karil-kelas"
                      type="text"
                      value={karilForm.kelasAtauUnit}
                      onChange={(e) =>
                        setKarilForm((p) => ({ ...p, kelasAtauUnit: e.target.value }))
                      }
                      placeholder="Kelas IV"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                    <input
                      aria-label="Tahun Akademik"
                      type="text"
                      value={karilForm.tahunAkademik}
                      onChange={(e) =>
                        setKarilForm((p) => ({ ...p, tahunAkademik: e.target.value }))
                      }
                      placeholder="2025/2026"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-mono-tabular text-slate-900 focus:border-[#003B8E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="karil-latar" className="block text-xs font-bold text-slate-700 mb-1">
                    Latar Belakang Masalah / Kondisi Awal
                  </label>
                  <textarea
                    id="karil-latar"
                    rows={2}
                    value={karilForm.latarBelakang}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, latarBelakang: e.target.value }))
                    }
                    placeholder="Uraikan kesenjangan antara kondisi ideal dan kenyataan di kelas/instansi..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="karil-rumusan" className="block text-xs font-bold text-slate-700 mb-1">
                    Rumusan Masalah
                  </label>
                  <textarea
                    id="karil-rumusan"
                    rows={2}
                    value={karilForm.rumusanMasalah}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, rumusanMasalah: e.target.value }))
                    }
                    placeholder="Bagaimana penerapan ... dapat meningkatkan ...?"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-siklus1" className="block text-xs font-bold text-slate-700 mb-1">
                    {karilForm.templateId === 'pkp'
                      ? 'Temuan Siklus I'
                      : karilForm.templateId === 'pkm'
                        ? 'Pelaksanaan Praktik'
                        : 'Hasil Utama'}
                  </label>
                  <textarea
                    id="karil-siklus1"
                    rows={2}
                    value={karilForm.hasilSiklus1}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, hasilSiklus1: e.target.value }))
                    }
                    placeholder="Ringkas capaian awal / temuan utama..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="karil-siklus2" className="block text-xs font-bold text-slate-700 mb-1">
                    {karilForm.templateId === 'pkp'
                      ? 'Temuan Siklus II'
                      : karilForm.templateId === 'pkm'
                        ? 'Refleksi Supervisor'
                        : 'Pembahasan'}
                  </label>
                  <textarea
                    id="karil-siklus2"
                    rows={2}
                    value={karilForm.hasilSiklus2}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, hasilSiklus2: e.target.value }))
                    }
                    placeholder="Ringkas perbaikan lanjutan / pembahasan..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="karil-simpulan" className="block text-xs font-bold text-slate-700 mb-1">
                    Simpulan &amp; Saran Tindak Lanjut
                  </label>
                  <textarea
                    id="karil-simpulan"
                    rows={2}
                    value={karilForm.simpulanSaran}
                    onChange={(e) =>
                      setKarilForm((p) => ({ ...p, simpulanSaran: e.target.value }))
                    }
                    placeholder="Kesimpulan singkat yang menjawab rumusan masalah..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003B8E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <MorphingGlassButton
                  testId="download-karil-docx-btn"
                  onClick={handleExportKarilWord}
                  variant="blue-gold"
                  disabled={isExportingDocx}
                  leadingIcon={<Download className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  label={isExportingDocx ? 'Menyusun Word (.docx)...' : 'Unduh Draf Word (.docx)'}
                />
                {onSendDraftToDrillbit && (
                  <button
                    type="button"
                    data-testid="send-karil-to-drillbit-btn"
                    onClick={() => onSendDraftToDrillbit(generatedDoc.plainTextForDrillbit)}
                    className="px-4 py-3 rounded-2xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <FileSearch className="w-4 h-4 shrink-0 text-[#003B8E]" aria-hidden="true" />
                    <span>Cek di Pra-Cek Drillbit UT</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Live Academic Paper Preview */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white surface-elevated p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#003B8E]">
                    Pratinjau Naskah Akademik
                  </h2>
                  <p className="text-xs text-slate-500">
                    Times New Roman 12pt · Spasi 1,5 · Daftar Pustaka ({generatedDoc.sortedBibliography.length} sumber)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(generatedDoc.plainTextForDrillbit, 'karil-full')}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === 'karil-full' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Salin Teks</span>
                </button>
              </div>

              <article
                data-testid="karil-document-preview"
                className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-5 sm:p-6 max-h-[680px] overflow-y-auto space-y-5 text-slate-900 leading-relaxed"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                <div className="text-center space-y-1.5 border-b border-slate-200 pb-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#003B8E]">
                    {generatedDoc.templateLabel}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold uppercase leading-snug text-slate-950">
                    {generatedDoc.titleText}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {generatedDoc.identityRows[0].value} · {generatedDoc.identityRows[1].value} ·{' '}
                    {generatedDoc.identityRows[3].value}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-center tracking-wide uppercase text-slate-800">
                    ABSTRAK
                  </p>
                  <p className="text-xs sm:text-[13px] text-justify text-slate-800">
                    {generatedDoc.abstractText}
                  </p>
                  <p className="text-xs italic text-slate-600">{generatedDoc.keywordsText}</p>
                </div>

                {generatedDoc.sections.map((section) => (
                  <section key={section.heading} className="space-y-2.5">
                    <h4 className="text-xs sm:text-sm font-bold text-[#002868]">
                      {section.heading}
                    </h4>

                    {section.paragraphs?.map((p, idx) => (
                      <p key={idx} className="text-xs sm:text-[13px] text-justify text-slate-800">
                        {p}
                      </p>
                    ))}

                    {section.subsections?.map((sub) => (
                      <div key={sub.title} className="space-y-1.5 pl-2">
                        <h5 className="text-xs font-bold text-slate-900">{sub.title}</h5>
                        {sub.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className="text-xs sm:text-[13px] text-justify text-slate-800"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    ))}

                    {section.table && (
                      <div className="space-y-1 pt-1 overflow-x-auto">
                        <p className="text-[11px] font-bold italic text-slate-700">
                          {section.table.caption}
                        </p>
                        <table className="w-full border-collapse border border-slate-300 text-[11px]">
                          <thead>
                            <tr className="bg-sky-50">
                              {section.table.headers.map((h) => (
                                <th
                                  key={h}
                                  className="border border-slate-300 px-2 py-1.5 text-left font-bold text-slate-900"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="bg-white">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="border border-slate-300 px-2 py-1.5 text-slate-700"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}

                <section className="space-y-2 border-t border-slate-200 pt-4">
                  <h4 className="text-xs sm:text-sm font-bold text-center text-[#002868]">
                    DAFTAR PUSTAKA
                  </h4>
                  {generatedDoc.sortedBibliography.length === 0 ? (
                    <p className="text-xs italic text-slate-500 text-center">
                      Belum ada referensi. Tambahkan sumber di tab Sitasi &amp; Daftar Pustaka agar terisi otomatis A–Z.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {generatedDoc.sortedBibliography.map((entry) => (
                        <p
                          key={entry.id}
                          className="text-xs text-slate-800 pl-6 -indent-4 leading-relaxed"
                        >
                          {renderFormattedSegments(entry.segments)}
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              </article>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
