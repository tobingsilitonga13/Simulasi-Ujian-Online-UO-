import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  Info,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  getCoursesByProdiAndSemester,
  getSemestersByProdi,
  PRODI_LIST,
} from '../data/courses';
import {
  CourseCategory,
  CourseCode,
  CourseInfo,
  ProdiId,
  SemesterNumber,
} from '../types/exam';
import { PaletteId } from '../utils/themePalettes';
import { PaletteSwitcher } from './PaletteSwitcher';
import { ReflectionSection } from './ReflectionSection';
import { DeveloperRatingSection } from './DeveloperRatingSection';
import { PrivacyPolicyModal } from './PrivacyPolicyModal';
import { PWAInstallButton } from './PWAInstallButton';

interface HomePageProps {
  activeProdi: ProdiId | null;
  onSelectProdi: (prodi: ProdiId) => void;
  activeSemester: SemesterNumber | null;
  onSelectSemester: (semester: SemesterNumber) => void;
  studentName: string;
  nameError: string | null;
  onStudentNameChange: (name: string) => void;
  onSelectCourse: (code: CourseCode) => void;
  activePalette: PaletteId;
  onSelectPalette: (id: PaletteId) => void;
  onOpenDeveloperDashboard: () => void;
}

interface CategoryTheme {
  heading: string;
  topBar: string;
  cardSurface: string;
  codeColor: string;
  badgeClass: string;
  weightTextClass: string;
  buttonClass: string;
}

const CATEGORY_THEMES: Record<CourseCategory, CategoryTheme> = {
  TTM: {
    heading: 'Mata Kuliah TTM',
    topBar: 'bg-[#003B8E]',
    cardSurface: 'bg-white border-slate-200 hover:border-[#003B8E]/55',
    codeColor: 'text-[#003B8E]',
    badgeClass: 'bg-[#EFF6FF] text-[#003B8E] border border-blue-200',
    weightTextClass: 'text-[#003B8E]',
    buttonClass:
      'bg-[#003B8E] hover:bg-[#002868] text-white focus-visible:outline-[#003B8E]',
  },
  Tuton: {
    heading: 'Mata Kuliah Tuton',
    topBar: 'bg-[#0F766E]',
    cardSurface: 'bg-white border-slate-200 hover:border-[#0F766E]/55',
    codeColor: 'text-[#0F766E]',
    badgeClass: 'bg-[#F0FDFA] text-[#0F766E] border border-teal-200',
    weightTextClass: 'text-[#0F766E]',
    buttonClass:
      'bg-[#0F766E] hover:bg-[#115E59] text-white focus-visible:outline-[#0F766E]',
  },
  Berpraktik: {
    heading: 'Mata Kuliah Berpraktik',
    topBar: 'bg-[#4338CA]',
    cardSurface: 'bg-white border-slate-200 hover:border-[#4338CA]/55',
    codeColor: 'text-[#4338CA]',
    badgeClass: 'bg-[#EEF2FF] text-[#4338CA] border border-indigo-200',
    weightTextClass: 'text-[#4338CA]',
    buttonClass:
      'bg-[#4338CA] hover:bg-[#3730A3] text-white focus-visible:outline-[#4338CA]',
  },
  Praktik: {
    heading: 'Praktik Murni (100% Tutor)',
    topBar: 'bg-[#B45309]',
    cardSurface:
      'bg-gradient-to-b from-[#FFFBEB]/70 to-white border-amber-200 hover:border-[#B45309]/65',
    codeColor: 'text-[#B45309]',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E] border border-amber-300',
    weightTextClass: 'text-[#92400E]',
    buttonClass:
      'bg-[#B45309] hover:bg-[#92400E] text-white focus-visible:outline-[#B45309]',
  },
};

const PRODI_REST_ACCENTS: Record<ProdiId, string> = {
  PGSD: 'bg-sky-50 text-sky-800 border-sky-200',
  PAI: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  KEARSIPAN: 'bg-indigo-50 text-indigo-800 border-indigo-200',
};

export const HomePage: React.FC<HomePageProps> = ({
  activeProdi,
  onSelectProdi,
  activeSemester,
  onSelectSemester,
  studentName,
  nameError,
  onStudentNameChange,
  onSelectCourse,
  activePalette,
  onSelectPalette,
  onOpenDeveloperDashboard,
}) => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const coursesSectionRef = useRef<HTMLElement>(null);

  const activeProdiMeta = activeProdi
    ? PRODI_LIST.find((item) => item.id === activeProdi) ?? null
    : null;
  const prodiSemesters = activeProdi ? getSemestersByProdi(activeProdi) : [];
  const visibleCourses =
    activeProdi && activeSemester
      ? getCoursesByProdiAndSemester(activeProdi, activeSemester)
      : [];
  const currentSemesterMeta =
    activeSemester && prodiSemesters.length > 0
      ? prodiSemesters.find((item) => item.semester === activeSemester) ?? null
      : null;

  const handleCourseClick = (course: CourseInfo) => {
    if (!studentName.trim() || studentName.trim().length < 2) {
      nameInputRef.current?.focus();
    }
    onSelectCourse(course.code);
  };

  const scrollToCourses = () => {
    coursesSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    if (!studentName.trim()) {
      nameInputRef.current?.focus();
    }
  };

  const getComponentShort = (course: CourseInfo) => {
    if (course.category === 'Berpraktik' || course.category === 'Praktik') return 'Praktik';
    if (course.category === 'Tuton') return 'Tuton';
    return 'TTM';
  };

  return (
    <div
      className="min-h-screen flex flex-col text-slate-900 transition-colors"
      style={{ backgroundColor: 'var(--theme-page-bg)' }}
    >
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header
        className="sticky top-0 z-30 text-white border-b transition-colors"
        style={{
          backgroundColor: 'var(--theme-header-main)',
          borderColor: 'var(--theme-header-border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
          <a
            href="#beranda"
            className="flex items-center gap-2.5 font-bold text-xs sm:text-sm lg:text-[15px] leading-tight tracking-tight text-white lg:whitespace-nowrap min-w-0 lg:shrink-0"
          >
            <img
              src="/icons/icon-192x192.png"
              alt="Logo Simulasi Ujian Online (UO) mandiri Universitas Terbuka"
              className="w-9 h-9 rounded-md object-contain shrink-0"
            />
            <span>Simulasi Ujian Online (UO) mandiri Universitas Terbuka</span>
          </a>

          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-5 text-sm font-medium text-white/85">
            <a
              href="#mata-kuliah"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Mata Kuliah
            </a>
            <a href="#umpan-balik" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Refleksi &amp; Rating
            </a>
            <a href="#bobot-nilai" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Bobot Penilaian
            </a>
            <a href="#ketentuan" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Ketentuan
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={scrollToCourses}
              className="px-4 py-2 rounded-lg text-sm font-bold transition-all hover:brightness-105 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-text)',
              }}
            >
              Pilih Ujian
            </button>
          </div>
        </div>
      </header>

      <main id="beranda" className="flex-1">
        {/* Hero Banner + Watermark + Nama Mahasiswa */}
        <section
          className="text-white border-b-4 transition-colors"
          style={{
            background:
              'linear-gradient(135deg, var(--theme-hero-from) 0%, var(--theme-hero-via) 52%, var(--theme-hero-to) 100%)',
            borderColor: 'var(--theme-accent)',
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/icons/icon-192x192.png"
                  alt="Logo Simulasi Ujian Online (UO) mandiri Universitas Terbuka"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl shadow-md object-contain shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-semibold tracking-wide" style={{ color: 'var(--theme-accent)' }}>
                    Simulasi Latihan Mandiri · PGSD (Sem 1–7) · PAI (Sem 1) · Kearsipan (Sem 1–8)
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white leading-snug">
                    Selamat Datang di Aplikasi Simulasi Ujian Online (UO)
                  </p>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-snug tracking-tight text-balance">
                Simulasi Ujian Online Program Studi PGSD, Pendidikan Agama Islam &amp; Kearsipan
                <span className="block mt-1.5 text-2xl sm:text-3xl" style={{ color: 'var(--theme-accent)' }}>
                  by Mr. T
                </span>
              </h1>

              <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                Latihan Ujian Online (UO) interaktif berbasis Buku Materi Pokok (BMP) untuk Program Studi
                PGSD (Semester 1–7), Pendidikan Agama Islam / PAI (Semester 1), dan Kearsipan (Semester 1–8).
                Tersedia 78 mata kuliah ujian (50 soal HOTS A–E teracak real-time, durasi 90 menit) serta
                6 mata kuliah praktik murni dengan penilaian 100% langsung dari Tutor.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
                  78 MK Ujian (50 Soal / MK)
                </span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
                  6 MK Praktik 100% Tutor
                </span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
                  Koreksi &amp; Pembahasan Langsung
                </span>
              </div>
            </div>

            {/* Student Name Entry Box */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-xl overflow-hidden shadow-lg border border-white/20">
                <div
                  className="h-1.5"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent))',
                  }}
                />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div
                      className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--theme-tint-bg)',
                        borderColor: 'var(--theme-tint-border)',
                        color: 'var(--theme-secondary)',
                      }}
                    >
                      <User className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold" style={{ color: 'var(--theme-primary)' }}>
                        Identitas Peserta Simulasi
                      </h2>
                      <p className="text-xs text-slate-500">Tanpa NIM · Cukup isi nama lengkap mahasiswa</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    <label
                      htmlFor="student-name-input"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Nama Mahasiswa <span className="text-rose-600">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="student-name-input"
                      type="text"
                      value={studentName}
                      onChange={(e) => onStudentNameChange(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      autoComplete="name"
                      aria-invalid={nameError ? 'true' : 'false'}
                      aria-describedby={nameError ? 'student-name-error' : 'student-name-hint'}
                      className={`w-full px-4 py-3 rounded-lg border text-base text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white transition-colors focus:outline-none focus:ring-2 ${
                        nameError
                          ? 'border-rose-500 focus:ring-rose-500/30'
                          : 'border-slate-300 focus:border-[#0F766E] focus:ring-[#0F766E]/20'
                      }`}
                    />
                    {nameError ? (
                      <p id="student-name-error" role="alert" className="text-xs font-medium text-rose-600 pt-0.5">
                        {nameError}
                      </p>
                    ) : (
                      <p id="student-name-hint" className="text-xs text-slate-500 pt-0.5">
                        Nama ini akan tampil pada portal ujian, simulasi praktik, dan lembar hasil nilai akhir Anda.
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>Status Pengisian</span>
                    <span className={`font-semibold ${studentName.trim().length >= 2 ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {studentName.trim().length >= 2 ? 'Siap Memilih Mata Kuliah' : 'Menunggu Nama Mahasiswa'}
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500">Data disimpan lokal di perangkat saja.</span>
                    <button
                      type="button"
                      onClick={() => setIsPrivacyOpen(true)}
                      className="inline-flex items-center gap-1 font-semibold text-[#003B8E] hover:text-[#002868] underline underline-offset-2 shrink-0 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kebijakan Privasi</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Semester Switcher & Separate Course Entry Panels */}
        <section
          id="mata-kuliah"
          ref={coursesSectionRef}
          className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <p
                className="text-xs font-bold tracking-wider uppercase mb-1"
                style={{ color: 'var(--theme-secondary)' }}
              >
                {activeProdiMeta && currentSemesterMeta
                  ? `Prodi ${activeProdiMeta.shortName} · ${currentSemesterMeta.label} · ${currentSemesterMeta.summary}`
                  : activeProdiMeta
                  ? `Prodi ${activeProdiMeta.shortName} · ${activeProdiMeta.semesterRangeLabel} · Pilih Semester`
                  : 'Katalog Simulasi UO · PGSD · PAI · Kearsipan'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pilih Program Studi &amp; Mata Kuliah
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              {!activeProdi
                ? 'Langkah 1: Pilih Program Studi terlebih dahulu untuk melihat daftar semester.'
                : !activeSemester
                ? 'Langkah 2: Pilih semester untuk menampilkan daftar mata kuliahnya.'
                : 'Klik salah satu panel mata kuliah untuk membuka portal ujian 50 soal atau panduan praktik 100% Tutor.'}
            </p>
          </div>

          <div className="mb-5">
            <PaletteSwitcher activePalette={activePalette} onSelectPalette={onSelectPalette} />
          </div>

          {/* Program Studi Switcher (Segmented Rectangular Control — zero pills) */}
          <div
            role="group"
            aria-label="Pilih Program Studi"
            className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4"
          >
            {PRODI_LIST.map((prodi) => {
              const isSelected = prodi.id === activeProdi;
              return (
                <button
                  key={prodi.id}
                  type="button"
                  data-testid={`prodi-tab-${prodi.id}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectProdi(prodi.id)}
                  className={`text-left px-4 py-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'text-white shadow-md'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: 'var(--theme-secondary)',
                          borderColor: 'var(--theme-accent)',
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-black/15 border-white/25'
                          : PRODI_REST_ACCENTS[prodi.id]
                      }`}
                      style={isSelected ? { color: 'var(--theme-accent)' } : undefined}
                    >
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[15px] font-extrabold tracking-tight leading-snug">
                        {prodi.fullName}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-white/85' : 'text-slate-500'
                        }`}
                      >
                        {prodi.semesterRangeLabel} · {prodi.courseSummary}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-mono-tabular text-xs font-extrabold px-2.5 py-1 rounded shrink-0 whitespace-nowrap ${
                      isSelected ? '' : 'bg-slate-100 text-slate-700'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: 'var(--theme-accent)',
                            color: 'var(--theme-accent-text)',
                          }
                        : undefined
                    }
                  >
                    {prodi.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          {!activeProdi ? (
            <div
              data-testid="prompt-select-prodi"
              className="rounded-xl border border-dashed border-slate-300 bg-white/80 px-5 py-6 text-center text-sm text-slate-600"
            >
              Klik salah satu <strong className="text-slate-900">Program Studi</strong> di atas untuk memilih semester dan menampilkan mata kuliah.
            </div>
          ) : (
            <>
              {/* Semester Tabs (Segmented Rectangular Control — zero pills) */}
              <div
                role="group"
                aria-label="Pilih Semester"
                className={`grid gap-2.5 mb-5 ${
                  prodiSemesters.length === 1
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : prodiSemesters.length === 8
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
                }`}
              >
                {prodiSemesters.map((item) => {
                  const isActive = item.semester === activeSemester;
                  const count = getCoursesByProdiAndSemester(activeProdi, item.semester).length;
                  return (
                    <button
                      key={`${activeProdi}-${item.semester}`}
                      type="button"
                      data-testid={`semester-tab-${item.semester}`}
                      aria-pressed={isActive}
                      onClick={() => onSelectSemester(item.semester)}
                      className={`text-left px-3.5 py-3 rounded-lg border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                        isActive
                          ? 'text-white shadow-md'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: 'var(--theme-header-main)',
                              borderColor: 'var(--theme-accent)',
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold tracking-tight whitespace-nowrap shrink-0">
                          {item.label}
                        </span>
                        <span
                          className="font-mono-tabular text-xs font-bold whitespace-nowrap shrink-0"
                          style={{ color: isActive ? 'var(--theme-accent)' : 'var(--theme-primary)' }}
                        >
                          {count} MK
                        </span>
                      </div>
                      <p
                        className={`text-[11px] leading-snug mt-1 ${
                          isActive ? 'text-white/80' : 'text-slate-500'
                        }`}
                      >
                        {item.summary.replace(/^\d+\sMK\s*\(/, '').replace(/\)$/, '')}
                      </p>
                    </button>
                  );
                })}
              </div>

              {!activeSemester ? (
                <div
                  data-testid="prompt-select-semester"
                  className="rounded-xl border border-dashed border-slate-300 bg-white/80 px-5 py-6 text-center text-sm text-slate-600"
                >
                  Pilih salah satu <strong className="text-slate-900">Semester</strong> di atas untuk menampilkan daftar mata kuliah Prodi {activeProdiMeta?.shortName}.
                </div>
              ) : (
                <div data-testid="course-cards-grid">
                  {/* Compact Color Category Key */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-7 text-xs">
                    <span className="font-semibold text-slate-600 mr-1">Kategori Bobot:</span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#003B8E] border border-blue-200 font-semibold">
                      <span className="w-2 h-2 rounded-xs bg-[#003B8E]" aria-hidden="true" />
                      TTM (50/50)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F0FDFA] text-[#0F766E] border border-teal-200 font-semibold">
                      <span className="w-2 h-2 rounded-xs bg-[#0F766E]" aria-hidden="true" />
                      Tuton (30/70)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EEF2FF] text-[#4338CA] border border-indigo-200 font-semibold">
                      <span className="w-2 h-2 rounded-xs bg-[#4338CA]" aria-hidden="true" />
                      Berpraktik (60/40)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FEF3C7] text-[#92400E] border border-amber-300 font-semibold">
                      <span className="w-2 h-2 rounded-xs bg-[#B45309]" aria-hidden="true" />
                      Praktik Murni (100% Tutor · Tanpa Ujian)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {visibleCourses.map((course) => {
                      const theme = CATEGORY_THEMES[course.category];
                      const componentShort = getComponentShort(course);
                      const isPurePracticum = course.examWeight === 0;
                      const examLabel = course.category === 'Berpraktik' ? 'Ujian' : 'UAS';

                      return (
                        <article
                          key={course.code}
                          className={`rounded-xl border overflow-hidden flex flex-col justify-between transition-all hover:shadow-md ${theme.cardSurface}`}
                        >
                          <div>
                            <div className={`h-1.5 w-full ${theme.topBar}`} />
                            <div className="p-6 pb-0">
                              <div className="flex items-center justify-between gap-3 mb-3">
                                <span className={`font-mono-tabular text-sm font-bold tracking-tight ${theme.codeColor}`}>
                                  {course.code}
                                </span>
                                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${theme.badgeClass}`}>
                                  {theme.heading}
                                </span>
                              </div>

                              <h3 className="text-xl font-bold text-slate-900 leading-snug mb-2">
                                {course.title}
                              </h3>

                              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                                {course.description}
                              </p>
                            </div>
                          </div>

                          <div className="p-6 pt-4 border-t border-slate-100 space-y-4">
                            {isPurePracticum ? (
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700 tabular-nums">
                                <span>{course.moduleSummary}</span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-bold text-[#92400E]">
                                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                                  Tanpa Ujian / UAS
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className={`font-bold ${theme.weightTextClass}`}>
                                  100% Nilai Praktik Tutor
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 tabular-nums">
                                <span>{course.moduleSummary}</span>
                                <span aria-hidden="true">·</span>
                                <span>{course.questionCount} Soal A–E</span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                                  {course.durationMinutes} Menit
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className={`font-bold ${theme.weightTextClass}`}>
                                  Bobot {course.practiceOrTtmWeight}% {componentShort} + {course.examWeight}% {examLabel}
                                </span>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => handleCourseClick(course)}
                              className={`w-full py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${theme.buttonClass}`}
                            >
                              <span>
                                {isPurePracticum
                                  ? `Lihat Info & Simulasi Praktik ${course.code}`
                                  : `Masuk Portal Ujian ${course.code}`}
                              </span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Refleksi Peserta & Rating Pengembang */}
        <section id="umpan-balik" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p
                className="text-xs font-bold tracking-wider uppercase mb-1"
                style={{ color: 'var(--theme-secondary)' }}
              >
                Evaluasi Belajar &amp; Apresiasi Aplikasi
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Refleksi Peserta &amp; Rating untuk Pengembang
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl mt-1.5">
                Catat perkembangan belajar Anda setelah simulasi dan berikan rating bintang serta saran peningkatan aplikasi kepada Mr. T secara real-time.
              </p>
            </div>
            <button
              type="button"
              data-testid="open-dev-dashboard-btn"
              onClick={onOpenDeveloperDashboard}
              className="px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-tint-bg)',
                borderColor: 'var(--theme-tint-border)',
                color: 'var(--theme-primary)',
              }}
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Panel Pengembang (Real-Time)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ReflectionSection studentName={studentName} />
            <DeveloperRatingSection studentName={studentName} activeProdi={activeProdi ?? 'PGSD'} />
          </div>
        </section>

        {/* Bobot Penilaian & Ketentuan Ringkas */}
        <section id="bobot-nilai" className="scroll-mt-24 bg-white border-t border-slate-200 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2
                className="text-xl font-bold mb-3 flex items-center gap-2"
                style={{ color: 'var(--theme-primary)' }}
              >
                <BookOpen className="w-5 h-5" style={{ color: 'var(--theme-secondary)' }} aria-hidden="true" />
                Skema Pembobotan Nilai Mata Kuliah
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Setiap mata kuliah pada seluruh Program Studi (PGSD, PAI, dan Kearsipan) menggunakan salah satu dari empat rumus pembobotan nilai akhir berikut:
              </p>
              <div className="space-y-3 text-sm">
                <div className="p-4 rounded-lg bg-[#EFF6FF] border border-blue-200">
                  <p className="font-bold text-[#002868]">
                    Mata Kuliah Tatap Muka (TTM) — 50% Nilai TTM + 50% Nilai UAS
                  </p>
                  <p className="font-mono-tabular text-xs sm:text-sm text-slate-700 mt-1.5">
                    Rumus: Nilai Akhir = (50% × Nilai TTM) + (50% × Nilai UAS)
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F0FDFA] border border-teal-200">
                  <p className="font-bold text-[#0F766E]">
                    Mata Kuliah Tutorial Online (Tuton) — 30% Nilai Tuton + 70% Nilai UAS
                  </p>
                  <p className="font-mono-tabular text-xs sm:text-sm text-slate-700 mt-1.5">
                    Rumus: Nilai Akhir = (30% × Nilai Tuton) + (70% × Nilai UAS)
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#EEF2FF] border border-indigo-200">
                  <p className="font-bold text-[#3730A3]">
                    Mata Kuliah Berpraktik — 60% Nilai Praktik + 40% Nilai Ujian
                  </p>
                  <p className="font-mono-tabular text-xs sm:text-sm text-slate-700 mt-1.5">
                    Rumus: Nilai Akhir = (60% × Nilai Praktik) + (40% × Nilai Ujian)
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#FFFBEB] border border-amber-300">
                  <p className="font-bold text-[#92400E]">
                    Mata Kuliah Praktik Murni — 100% Nilai Praktik Tutor (Tanpa Ujian/UAS)
                  </p>
                  <p className="font-mono-tabular text-xs sm:text-sm text-slate-700 mt-1.5">
                    Rumus: Nilai Akhir = 100% × Nilai Praktik Tutor (0% Ujian/UAS)
                  </p>
                </div>
              </div>
            </div>

            <div id="ketentuan" className="scroll-mt-24">
              <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--theme-primary)' }}>
                Ketentuan Umum Simulasi UO
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-bold mt-0.5" style={{ color: 'var(--theme-secondary)' }}>01.</span>
                  <span>Isi Nama Mahasiswa pada kolom identitas di atas sebelum memilih mata kuliah (tanpa perlu memasukkan NIM).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-bold mt-0.5" style={{ color: 'var(--theme-secondary)' }}>02.</span>
                  <span>Setiap mata kuliah ujian terdiri dari 50 butir soal HOTS pilihan ganda (A, B, C, D, E) dari seluruh modul BMP yang urutan soal serta opsinya diacak otomatis secara real-time di setiap sesi.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-bold mt-0.5" style={{ color: 'var(--theme-secondary)' }}>03.</span>
                  <span>Waktu pengerjaan masing-masing ujian adalah 90 menit dan skor ujian langsung keluar saat menekan panel &quot;Selesai Ujian&quot;.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono-tabular font-bold mt-0.5" style={{ color: 'var(--theme-secondary)' }}>04.</span>
                  <span>Untuk mata kuliah Praktik Murni (100% Nilai Tutor), portal menampilkan rincian rubrik penilaian Tutor dan kalkulator simulasi nilai praktik tanpa UO.</span>
                </li>
              </ul>

              {/* Disclaimer Independen di Beranda */}
              <div
                className="mt-6 p-4 rounded-lg border flex items-start gap-3"
                style={{
                  backgroundColor: 'var(--theme-tint-bg)',
                  borderColor: 'var(--theme-tint-border)',
                }}
              >
                <Info className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--theme-secondary)' }} aria-hidden="true" />
                <div className="text-xs sm:text-sm text-slate-700 space-y-1.5">
                  <p className="font-bold" style={{ color: 'var(--theme-primary)' }}>Penafian (Disclaimer)</p>
                  <p className="leading-relaxed">
                    Aplikasi ini adalah simulasi latihan mandiri dan tidak berafiliasi resmi dengan Universitas Terbuka.
                    Nama peserta saat simulasi ujian serta seluruh jawaban/skor ujian hanya diproses secara lokal di perangkat Anda. Khusus catatan refleksi serta rating &amp; masukan yang dikirim melalui formulir umpan balik akan diteruskan ke server Firebase aplikasi beserta waktu pengirimannya agar pengembang (Mr. T) dapat meninjaunya secara real-time.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsPrivacyOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-2 cursor-pointer"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Baca Kebijakan Privasi</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="text-white/85 py-6 border-t transition-colors"
        style={{
          backgroundColor: 'var(--theme-header-main)',
          borderColor: 'var(--theme-header-border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
            <p className="font-semibold text-white">
              Simulasi Ujian Online Program Studi PGSD, Pendidikan Agama Islam &amp; Kearsipan by Mr. T
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onOpenDeveloperDashboard}
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold underline underline-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Panel Pengembang</span>
              </button>
              <span aria-hidden="true" className="text-white/40">·</span>
              <button
                type="button"
                onClick={() => setIsPrivacyOpen(true)}
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold underline underline-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kebijakan Privasi</span>
              </button>
              <span aria-hidden="true" className="text-white/40">·</span>
              <p className="font-semibold whitespace-nowrap shrink-0" style={{ color: 'var(--theme-accent)' }}>
                Guru Hebat Indonesia Kuat
              </p>
            </div>
          </div>
          <p className="text-center sm:text-left text-xs text-white/75 border-t border-white/10 pt-3">
            Disclaimer: Aplikasi ini merupakan simulasi latihan mandiri dan tidak berafiliasi resmi dengan Universitas Terbuka.
          </p>
        </div>
      </footer>

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
};
