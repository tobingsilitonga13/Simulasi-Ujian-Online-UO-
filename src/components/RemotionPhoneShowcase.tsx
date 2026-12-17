import React from 'react';
import {
  BookMarked,
  BookOpenCheck,
  CheckCircle2,
  FileSearch,
  Files,
  MonitorCheck,
  Radio,
  Sparkles,
} from 'lucide-react';
import type { Scene3DChapterId } from '../utils/scene3dChoreography';
import type { PortalViewId } from '../utils/workspaceNavigation';

interface RemotionPhoneShowcaseProps {
  activeChapter: Scene3DChapterId;
  activeAppCount: number;
  studentName: string;
  brandName: string;
  onLaunchApp: (app: PortalViewId) => void;
  onSelectChapter?: (chapter: Scene3DChapterId) => void;
}

interface ChapterScreenMeta {
  id: Scene3DChapterId;
  badge: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  targetApp: PortalViewId;
  actionLabel: string;
  highlights: readonly string[];
}

const CHAPTER_SCREENS: Record<Scene3DChapterId, ChapterScreenMeta> = {
  hero: {
    id: 'hero',
    badge: 'BERANDA UT TERPADU',
    title: '6 Portal Belajar dalam Satu Layar',
    subtitle: 'Siap hadapi Ujian Online, Karil, Modul Ajar & dokumen akademik UT.',
    metricLabel: 'Status Akses',
    metricValue: '100% Gratis · Offline-Ready',
    targetApp: 'simulasi',
    actionLabel: 'Buka Simulasi UO',
    highlights: [
      '84 Mata Kuliah PGSD, PAI & Kearsipan',
      'Alat Konversi PDF & Word Lokal',
      'Asisten Karil & Pra-Cek Drillbit',
    ],
  },
  apps: {
    id: 'apps',
    badge: 'SIMULASI UJIAN ONLINE',
    title: 'Latihan 50 Soal HOTS + Pembahasan',
    subtitle: 'Soal & opsi teracak otomatis lengkap dengan skor instan dan kunci bahasan.',
    metricLabel: 'Bank Soal Aktif',
    metricValue: '84 MK · 90 Menit / Sesi',
    targetApp: 'simulasi',
    actionLabel: 'Mulai Simulasi Sekarang',
    highlights: [
      'Kalkulator Bobot TTM, Tuton & Praktik',
      'Tes Sumatif Ringkas per Modul BMP',
      'Riwayat Nilai & Refleksi Belajar',
    ],
  },
  roles: {
    id: 'roles',
    badge: 'DOKUMEN & MODUL AJAR',
    title: 'Produktivitas Mahasiswa & Guru PGSD',
    subtitle: 'Ubah Word ke PDF, gabung berkas, hingga susun Modul Ajar Kurikulum Merdeka.',
    metricLabel: 'Alat Dokumen & Modul',
    metricValue: '7 Utilitas PDF + Generator RPP',
    targetApp: 'modul',
    actionLabel: 'Buka Modul Ajar PGSD',
    highlights: [
      'Word → PDF & PDF → Word Tanpa Upload',
      'Gabung, Pisah & Kompres Ukuran PDF',
      'Generator Modul Ajar PGSD Siap Cetak',
    ],
  },
  radar: {
    id: 'radar',
    badge: 'RADAR KARIL & DRILLBIT',
    title: 'Cek Kemiripan & Sitasi Ilmiah UT',
    subtitle: 'Pantau indeks kemiripan naskah dan rapikan kutipan APA 7 sebelum unggah Karil.',
    metricLabel: 'Jangkauan Daerah',
    metricValue: 'Seluruh Mahasiswa UT Indonesia',
    targetApp: 'drillbit',
    actionLabel: 'Buka Pra-Cek Drillbit',
    highlights: [
      'Deteksi Frasa Berulang & Parafrasa',
      'Format Sitasi APA 7th Otomatis',
      'Pemrosesan Naskah Aman di Perangkat',
    ],
  },
  faq: {
    id: 'faq',
    badge: 'PRIVASI & DUKUNGAN PWA',
    title: 'Pasang Langsung di HP & Laptop',
    subtitle: 'Berjalan lancar layaknya aplikasi native tanpa menghabiskan kuota berlebih.',
    metricLabel: 'Keamanan Data',
    metricValue: 'Proses Lokal & Tersinkron Aman',
    targetApp: 'karil',
    actionLabel: 'Buka Karil & Sitasi UT',
    highlights: [
      'Dukungan Mode Offline (Service Worker)',
      '4 Tema Warna Kampus Interaktif',
      'Pembaruan Real-Time dari Pengembang',
    ],
  },
};

const CHAPTER_ORDER: Scene3DChapterId[] = ['hero', 'apps', 'roles', 'radar', 'faq'];

export const RemotionPhoneShowcase: React.FC<RemotionPhoneShowcaseProps> = ({
  activeChapter,
  activeAppCount,
  studentName,
  brandName,
  onLaunchApp,
  onSelectChapter,
}) => {
  const screen = CHAPTER_SCREENS[activeChapter] ?? CHAPTER_SCREENS.hero;

  const ScreenIcon =
    activeChapter === 'apps'
      ? MonitorCheck
      : activeChapter === 'roles'
        ? BookOpenCheck
        : activeChapter === 'radar'
          ? FileSearch
          : activeChapter === 'faq'
            ? BookMarked
            : Sparkles;

  return (
    <div
      data-testid="remotion-phone-showcase"
      className="relative mx-auto w-full max-w-[330px] sm:max-w-[350px] select-none"
    >
      {/* Subtle Warm Ambient Ring Behind Device Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[44px] border border-amber-400/20"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(250, 204, 21, 0.14) 0%, rgba(15, 23, 42, 0) 70%)',
        }}
      />

      {/* Sleek Obsidian & Gold Device Frame */}
      <div className="relative rounded-[36px] border-[3px] border-slate-700/90 bg-[#080d1a] p-2.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)]">
        {/* Top Dynamic Notch */}
        <div className="mx-auto mb-2.5 flex w-28 items-center justify-center gap-2 rounded-full bg-slate-900 py-1 border border-slate-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="text-[9px] font-bold tracking-widest text-slate-300 uppercase truncate">
            {brandName}
          </span>
        </div>

        {/* Inner Live Screen */}
        <div className="rounded-[26px] border border-slate-800/90 bg-[#0d1426] p-4 text-white space-y-3.5">
          {/* App Mini Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                <ScreenIcon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold tracking-wider text-amber-300 uppercase truncate">
                  {screen.badge}
                </p>
                <p className="text-[11px] text-slate-300 truncate">
                  {studentName ? `Halo, ${studentName}` : `${activeAppCount} Sub-Aplikasi`}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 shrink-0">
              <Radio className="w-3 h-3" aria-hidden="true" />
              Live
            </span>
          </div>

          {/* Dynamic Chapter Card */}
          <div className="space-y-1.5">
            <h3 className="font-display text-base font-extrabold leading-snug text-white">
              {screen.title}
            </h3>
            <p className="text-[11.5px] leading-relaxed text-slate-300">
              {screen.subtitle}
            </p>
          </div>

          {/* Metric Strip */}
          <div className="rounded-xl border border-amber-400/25 bg-slate-900/90 px-3 py-2 flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              {screen.metricLabel}
            </span>
            <span className="font-mono-tabular text-[11px] font-bold text-amber-300 text-right">
              {screen.metricValue}
            </span>
          </div>

          {/* Feature Checklist inside Phone */}
          <ul className="space-y-1.5">
            {screen.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[11px] text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Interactive Action inside Phone Screen */}
          <button
            type="button"
            data-testid="phone-showcase-launch-btn"
            onClick={() => onLaunchApp(screen.targetApp)}
            className="w-full min-h-[40px] rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-3 py-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Files className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{screen.actionLabel}</span>
          </button>

          {/* Scroll Chapter Switcher Dots */}
          <div className="pt-1 flex items-center justify-center gap-1.5" role="group" aria-label="Bab pratinjau aplikasi">
            {CHAPTER_ORDER.map((chId, idx) => {
              const active = chId === activeChapter;
              return (
                <button
                  key={chId}
                  type="button"
                  aria-label={`Bab ${idx + 1}: ${CHAPTER_SCREENS[chId].badge}`}
                  onClick={() => onSelectChapter?.(chId)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-6 bg-amber-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
