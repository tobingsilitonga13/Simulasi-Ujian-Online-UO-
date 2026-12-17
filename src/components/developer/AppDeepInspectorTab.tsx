import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Database,
  Download,
  ExternalLink,
  FileText,
  HardDrive,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { COURSE_LIST, PRODI_LIST } from '../../data/courses';
import { QUESTION_BANK } from '../../data/questionBank';
import { CourseCode, CourseInfo, ProdiId } from '../../types/exam';
import {
  MODUL_SUBJECTS,
  resolveFaseFromGrade,
  TOPIC_PRESETS,
} from '../../utils/modulAjarGenerator';
import { DOCUMENT_TOOLS } from '../../utils/documentTools';
import {
  DeveloperCustomFeature,
  DeveloperStudioSnapshot,
  exportStudioBackupJson,
  inspectBrowserLocalStorage,
  parseStudioBackupJson,
  PortalBarOverride,
  PortalStudioConfig,
  resolveAppBranding,
} from '../../utils/developerStudio';
import { PortalLauncherId } from '../../utils/workspaceNavigation';

interface AppDeepInspectorTabProps {
  config: PortalStudioConfig;
  customFeatures: DeveloperCustomFeature[];
  barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>>;
  onImportSnapshot: (snapshot: DeveloperStudioSnapshot) => Promise<void>;
  onJumpToCourse?: (code: CourseCode) => void;
  onJumpToApp?: (app: 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil') => void;
}

type InspectorSection = 'overview' | 'courses' | 'modul' | 'storage';

export const AppDeepInspectorTab: React.FC<AppDeepInspectorTabProps> = ({
  config,
  customFeatures,
  barOverrides,
  onImportSnapshot,
  onJumpToCourse,
  onJumpToApp,
}) => {
  const [section, setSection] = useState<InspectorSection>('overview');

  // Course & Question Bank Inspector state
  const [courseSearch, setCourseSearch] = useState('');
  const [prodiFilter, setProdiFilter] = useState<'ALL' | ProdiId>('ALL');
  const [inspectedCourse, setInspectedCourse] = useState<CourseInfo | null>(null);
  const [questionSearch, setQuestionSearch] = useState('');

  // Modul Ajar Inspector state
  const [modulSearch, setModulSearch] = useState('');
  const [modulSubjectFilter, setModulSubjectFilter] = useState<string>('ALL');

  // LocalStorage & PWA state
  const [storageItems, setStorageItems] = useState(() => inspectBrowserLocalStorage());
  const [swStatus, setSwStatus] = useState<string>('Memeriksa Service Worker...');
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);
  const [importText, setImportText] = useState('');

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
      setSwStatus('Tidak didukung pada peramban ini');
      return;
    }
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => {
        if (regs.length === 0) {
          setSwStatus('Belum terdaftar');
          return;
        }
        const active = regs[0].active?.state || regs[0].installing?.state || 'terdaftar';
        setSwStatus(`Aktif (${active} · updateViaCache: ${regs[0].updateViaCache})`);
      })
      .catch(() => {
        setSwStatus('Gagal membaca status Service Worker');
      });
  }, []);

  const totalQuestionCount = useMemo(() => {
    return Object.values(QUESTION_BANK).reduce((sum, list) => sum + list.length, 0);
  }, []);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return COURSE_LIST.filter((course) => {
      if (prodiFilter === 'PAI' && !course.code.startsWith('FSIK') && !['MKWN4101', 'MKWN4108', 'MKWN4109'].includes(course.code)) {
        return false;
      }
      if (prodiFilter === 'KEARSIPAN' && !course.code.startsWith('FSAR') && !['MKWN4101', 'MKWN4108', 'MKWN4109', 'MKWN4110', 'MKDI4201', 'MKDI4202', 'MKDI4203', 'MKDU4114'].includes(course.code)) {
        return false;
      }
      if (!q) return true;
      return (
        course.code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q)
      );
    });
  }, [courseSearch, prodiFilter]);

  const inspectedQuestions = useMemo(() => {
    if (!inspectedCourse) return [];
    const raw = QUESTION_BANK[inspectedCourse.code] ?? [];
    const q = questionSearch.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter(
      (item) =>
        item.prompt.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        String(item.number).includes(q)
    );
  }, [inspectedCourse, questionSearch]);

  const filteredTopics = useMemo(() => {
    const q = modulSearch.trim().toLowerCase();
    return TOPIC_PRESETS.filter((topic) => {
      if (modulSubjectFilter !== 'ALL' && topic.subjectId !== modulSubjectFilter) return false;
      if (!q) return true;
      return (
        topic.topic.toLowerCase().includes(q) ||
        topic.elemen.toLowerCase().includes(q) ||
        topic.grade.toLowerCase().includes(q)
      );
    });
  }, [modulSearch, modulSubjectFilter]);

  const handleExportBackup = () => {
    const json = exportStudioBackupJson({
      config,
      customFeatures,
      barOverrides,
    });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mrt-developer-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupFeedback('Berkas cadangan JSON berhasil diunduh.');
  };

  const handleImportBackup = async () => {
    const parsed = parseStudioBackupJson(importText);
    if (!parsed.valid || !parsed.snapshot) {
      setBackupFeedback(parsed.error ?? 'Format JSON tidak valid.');
      return;
    }
    await onImportSnapshot(parsed.snapshot);
    setImportText('');
    setBackupFeedback('Cadangan konfigurasi berhasil dipulihkan.');
  };

  const handleDeleteStorageKey = (key: string) => {
    try {
      window.localStorage.removeItem(key);
      setStorageItems(inspectBrowserLocalStorage());
    } catch {
      // Abaikan
    }
  };

  return (
    <div className="space-y-4">
      {/* Inspector Section Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 p-2 flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'overview', label: 'Ringkasan Sistem & Aplikasi' },
            { id: 'courses', label: `84 Mata Kuliah & ${totalQuestionCount} Soal` },
            { id: 'modul', label: `Materi Modul Ajar (${TOPIC_PRESETS.length} Topik)` },
            { id: 'storage', label: `Penyimpanan Lokal (${storageItems.length}) & Cadangan` },
          ] as const
        ).map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'text-white'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              style={active ? { backgroundColor: 'var(--theme-primary)' } : undefined}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SECTION 1: SYSTEM & ECOSYSTEM OVERVIEW */}
      {section === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500">Total Bank Soal HOTS</p>
              <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1">
                {totalQuestionCount.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Tersebar di {COURSE_LIST.length} mata kuliah
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500">Topik Modul Ajar PGSD</p>
              <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1">
                {TOPIC_PRESETS.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                {MODUL_SUBJECTS.length} mata pelajaran SD Kelas I–VI
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500">Alat Dokumen &amp; Fitur Kustom</p>
              <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1">
                {DOCUMENT_TOOLS.length} + {customFeatures.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                {config.disabledIds.length} item dinonaktifkan
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500">Status PWA &amp; Identitas</p>
              <p className="text-xs font-bold text-slate-900 mt-1.5 leading-snug">
                {swStatus}
              </p>
              <p className="text-xs text-slate-500 mt-1 truncate">
                Brand: {resolveAppBranding(config, '').appName} (standalone)
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">
              Akses Cepat Uji &amp; Tinjau Sub-Aplikasi
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { id: 'simulasi' as const, title: 'Simulasi Ujian Online (UO)', desc: `${PRODI_LIST.length} Prodi · ${COURSE_LIST.length} MK` },
                { id: 'dokumen' as const, title: 'Alat Dokumen & PDF', desc: `${DOCUMENT_TOOLS.length} alat konversi & kompresi` },
                { id: 'drillbit' as const, title: 'Pra-Cek Drillbit UT', desc: 'Cek Similarity, AI Score & Parafrase' },
                { id: 'modul' as const, title: 'Pembuat Modul Ajar PGSD', desc: `${MODUL_SUBJECTS.length} mapel · RPP, Deep Learning, LKPD, Flash Card` },
                { id: 'karil' as const, title: 'Asisten Karil & Sitasi UT', desc: 'Generator APA 7 & Kerangka PKP/PKM/Karil (.docx)' },
              ].map((app) => (
                <div
                  key={app.id}
                  className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">{app.title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{app.desc}</p>
                  </div>
                  {onJumpToApp && (
                    <button
                      type="button"
                      onClick={() => onJumpToApp(app.id)}
                      className="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      <span>Buka</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2.5">
            <h4 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Database className="w-4 h-4 text-slate-600" aria-hidden="true" />
              <span>Koleksi Cloud Firestore Terhubung</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {[
                { path: '/reflections/{reflectionId}', role: 'Refleksi evaluasi belajar peserta (Tulis: Publik, Baca/Hapus: Pengembang)' },
                { path: '/developer_ratings/{ratingId}', role: 'Rating bintang & masukan pengguna (Tulis: Publik, Baca/Hapus: Pengembang)' },
                { path: '/app_config/portal_studio', role: 'Pengumuman, teks berjalan, urutan menu & sakelar fitur' },
                { path: '/developer_features/{featureId}', role: 'Daftar fitur kustom tambahan (CRUD lengkap oleh Pengembang)' },
                { path: '/portal_bar_overrides/{barId}', role: 'Kustomisasi nama & keterangan 6 menu utama portal' },
              ].map((col) => (
                <div key={col.path} className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                  <p className="font-mono-tabular font-bold text-slate-900">{col.path}</p>
                  <p className="text-slate-600 mt-0.5">{col.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: 84 COURSES & QUESTION BANK INSPECTOR */}
      {section === 'courses' && !inspectedCourse && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                data-testid="inspector-course-search"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Cari kode MK, judul mata kuliah, atau TTM/Tuton..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm text-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'PGSD', 'PAI', 'KEARSIPAN'] as const).map((prodi) => (
                <button
                  key={prodi}
                  type="button"
                  onClick={() => setProdiFilter(prodi)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    prodiFilter === prodi
                      ? 'bg-[#002868] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {prodi === 'ALL' ? 'Semua Prodi' : prodi}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <th className="px-3 py-2.5">Kode MK</th>
                  <th className="px-3 py-2.5">Mata Kuliah</th>
                  <th className="px-3 py-2.5">Sem</th>
                  <th className="px-3 py-2.5">Skema</th>
                  <th className="px-3 py-2.5 text-right">Butir Soal</th>
                  <th className="px-3 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCourses.map((course) => {
                  const actualCount = QUESTION_BANK[course.code]?.length ?? 0;
                  return (
                    <tr key={course.code} className="hover:bg-slate-50/80">
                      <td className="px-3 py-2.5 font-mono-tabular font-bold text-slate-900 whitespace-nowrap">
                        {course.code}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-800">{course.title}</td>
                      <td className="px-3 py-2.5 font-mono-tabular text-slate-600">
                        {course.semester}
                      </td>
                      <td className="px-3 py-2.5 text-slate-600 whitespace-nowrap">
                        {course.category} ({course.practiceOrTtmWeight}/{course.examWeight})
                      </td>
                      <td className="px-3 py-2.5 font-mono-tabular text-right font-bold text-slate-900">
                        {actualCount}
                      </td>
                      <td className="px-3 py-2.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setInspectedCourse(course);
                            setQuestionSearch('');
                          }}
                          className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-800 cursor-pointer"
                        >
                          Tinjau Soal
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 2B: QUESTION INSPECTOR DRILL-DOWN */}
      {section === 'courses' && inspectedCourse && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setInspectedCourse(null)}
                className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                aria-label="Kembali ke daftar mata kuliah"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <p className="font-mono-tabular text-xs font-bold text-blue-700">
                  {inspectedCourse.code} · {inspectedCourse.category} · {inspectedCourse.moduleSummary}
                </p>
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                  {inspectedCourse.title}
                </h4>
              </div>
            </div>

            {onJumpToCourse && (
              <button
                type="button"
                onClick={() => onJumpToCourse(inspectedCourse.code)}
                className="px-3 py-1.5 rounded-lg text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                Buka Portal MK Ini
              </button>
            )}
          </div>

          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={questionSearch}
              onChange={(e) => setQuestionSearch(e.target.value)}
              placeholder="Cari nomor soal, kata kunci pertanyaan, atau pembahasan..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm text-slate-900"
            />
          </div>

          {inspectedQuestions.length === 0 ? (
            <div className="py-8 text-center text-xs sm:text-sm text-slate-600 border border-dashed border-slate-200 rounded-lg">
              {QUESTION_BANK[inspectedCourse.code]?.length === 0
                ? 'Mata kuliah ini menggunakan penilaian Praktik Murni (100% Tutor tanpa butir soal UAS).'
                : 'Tidak ada butir soal yang cocok dengan kata kunci pencarian.'}
            </div>
          ) : (
            <div className="space-y-3">
              {inspectedQuestions.map((q) => (
                <div
                  key={q.number}
                  className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular font-extrabold text-slate-900">
                      Soal #{q.number}
                    </span>
                    <span className="font-mono-tabular font-bold text-emerald-700">
                      Kunci Jawaban: {q.correctAnswer}
                    </span>
                  </div>
                  <p className="text-slate-900 font-semibold leading-relaxed">{q.prompt}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {(['A', 'B', 'C', 'D', 'E'] as const).map((opt) => (
                      <div
                        key={opt}
                        className={`px-2.5 py-1.5 rounded border ${
                          q.correctAnswer === opt
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900 font-bold'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <span className="font-mono-tabular mr-1.5">{opt}.</span>
                        <span>{q.options[opt]}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-slate-600 bg-white border border-slate-200 rounded px-3 py-2 leading-relaxed">
                    <strong className="text-slate-800">Pembahasan:</strong> {q.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: MODUL AJAR PGSD TOPICS INSPECTOR */}
      {section === 'modul' && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={modulSearch}
                onChange={(e) => setModulSearch(e.target.value)}
                placeholder="Cari materi pelajaran, elemen, atau kelas (I–VI)..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm text-slate-900"
              />
            </div>

            <select
              value={modulSubjectFilter}
              onChange={(e) => setModulSubjectFilter(e.target.value)}
              aria-label="Filter mata pelajaran Modul Ajar"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800"
            >
              <option value="ALL">Semua Mata Pelajaran ({MODUL_SUBJECTS.length})</option>
              {MODUL_SUBJECTS.map((subj) => (
                <option key={subj.id} value={subj.id}>
                  {subj.name}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-[380px] overflow-y-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <tr>
                  <th className="px-3 py-2.5">Mapel</th>
                  <th className="px-3 py-2.5">Kelas</th>
                  <th className="px-3 py-2.5">Sem</th>
                  <th className="px-3 py-2.5">Elemen CP</th>
                  <th className="px-3 py-2.5">Judul Materi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTopics.map((topic) => (
                  <tr key={topic.id} className="hover:bg-slate-50/80">
                    <td className="px-3 py-2 font-bold text-slate-800 whitespace-nowrap">
                      <BookOpen className="w-3.5 h-3.5 inline mr-1.5 text-slate-400" aria-hidden="true" />
                      {MODUL_SUBJECTS.find((s) => s.id === topic.subjectId)?.shortName ?? topic.subjectId}
                    </td>
                    <td className="px-3 py-2 font-mono-tabular text-slate-700">
                      {topic.grade} (Fase {resolveFaseFromGrade(topic.grade)})
                    </td>
                    <td className="px-3 py-2 font-mono-tabular text-slate-600">
                      {topic.semester}
                    </td>
                    <td className="px-3 py-2 text-slate-600">{topic.elemen}</td>
                    <td className="px-3 py-2 font-semibold text-slate-900">{topic.topic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 4: LOCAL STORAGE & JSON BACKUP */}
      {section === 'storage' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <span>Penyimpanan Lokal Peramban (`localStorage`)</span>
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pantau kunci data yang tersimpan di perangkat ini atau bersihkan kunci tertentu untuk pengujian.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStorageItems(inspectBrowserLocalStorage())}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
              >
                Segarkan
              </button>
            </div>

            {storageItems.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center border border-dashed border-slate-200 rounded-lg">
                Belum ada kunci tersimpan di localStorage pada peramban ini.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                {storageItems.map((entry) => (
                  <div
                    key={entry.key}
                    className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-tabular font-bold text-slate-900">{entry.key}</span>
                        <span className="font-mono-tabular text-slate-500">
                          · {entry.bytes.toLocaleString('id-ID')} byte
                        </span>
                      </div>
                      <p className="font-mono-tabular text-[11px] text-slate-500 truncate">
                        {entry.preview}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteStorageKey(entry.key)}
                      aria-label={`Hapus kunci ${entry.key}`}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-rose-700 hover:bg-rose-50 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <span>Ekspor &amp; Pulihkan Konfigurasi Studio (JSON)</span>
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Cadangkan susunan menu, pengumuman, dan seluruh fitur tambahan ke file JSON atau tempel JSON untuk memulihkan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportBackup}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Unduh Cadangan JSON</span>
              </button>
            </div>

            {backupFeedback && (
              <p className="text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                {backupFeedback}
              </p>
            )}

            <textarea
              rows={4}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='Tempel isi berkas JSON cadangan konfigurasi di sini lalu klik "Pulihkan dari JSON"...'
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 font-mono-tabular text-xs text-slate-900"
            />
            <div className="flex justify-end">
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={handleImportBackup}
                className="px-3.5 py-2 rounded-lg text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pulihkan dari JSON</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
