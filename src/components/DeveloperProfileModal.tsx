import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Laptop,
  MapPin,
  Plane,
  School,
  Trophy,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { RoughHighlight } from './RoughHighlight';

interface DeveloperProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BrandKind = 'instagram' | 'tiktok' | 'whatsapp';

interface SocialChannel {
  id: string;
  brand: BrandKind;
  platform: string;
  handle: string;
  role: string;
  href: string;
  accentText: string;
}

interface EducationEntry {
  id: string;
  institution: string;
  level: string;
  detail: string;
  summary?: string;
  isCurrent?: boolean;
  logoUrl?: string;
  logoAlt?: string;
}

interface WorkEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  logoUrl?: string;
  logoAlt?: string;
}

interface OrganizationStage {
  role: string;
  period: string;
}

interface OrganizationEntry {
  id: string;
  name: string;
  category: string;
  stages: OrganizationStage[];
  summary: string;
  logoUrl?: string;
  logoAlt?: string;
}

interface AchievementEntry {
  id: string;
  title: string;
  category: string;
  event: string;
  year: string;
  summary: string;
}

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
  </svg>
);

const TikTokGlyph: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M15.8 3.2c.6 1.9 2 3.3 3.9 3.7v2.9c-1.4-.1-2.8-.5-3.9-1.3v6.2a5.5 5.5 0 1 1-4.8-5.4v3a2.6 2.6 0 1 0 1.9 2.5V3.2h2.9Z"
      fill="#25F4EE"
      transform="translate(-0.7, -0.5)"
    />
    <path
      d="M15.8 3.2c.6 1.9 2 3.3 3.9 3.7v2.9c-1.4-.1-2.8-.5-3.9-1.3v6.2a5.5 5.5 0 1 1-4.8-5.4v3a2.6 2.6 0 1 0 1.9 2.5V3.2h2.9Z"
      fill="#FE2C55"
      transform="translate(0.7, 0.5)"
    />
    <path
      d="M15.8 3.2c.6 1.9 2 3.3 3.9 3.7v2.9c-1.4-.1-2.8-.5-3.9-1.3v6.2a5.5 5.5 0 1 1-4.8-5.4v3a2.6 2.6 0 1 0 1.9 2.5V3.2h2.9Z"
      fill="#FFFFFF"
    />
  </svg>
);

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.75a9.2 9.2 0 0 0-7.9 13.9L3 21l4.45-1.16A9.2 9.2 0 1 0 12 2.75Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9.6 8.3c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.47.07-.72.34-.25.27-.95.92-.95 2.25 0 1.32.97 2.6 1.1 2.78.14.18 1.88 3 4.63 4.08 2.29.9 2.75.72 3.25.67.5-.04 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.34-.81-.72-1.35-1.6-1.51-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.14-.59-1.46-.83-2Z"
      fill="currentColor"
    />
  </svg>
);

const BrandAppBadge: React.FC<{ brand: BrandKind }> = ({ brand }) => {
  if (brand === 'instagram') {
    return (
      <span
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0"
        style={{
          background:
            'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 82%, #515BD4 100%)',
        }}
      >
        <InstagramGlyph className="w-5 h-5" />
      </span>
    );
  }
  if (brand === 'tiktok') {
    return (
      <span className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center shadow-xs shrink-0">
        <TikTokGlyph className="w-5 h-5" />
      </span>
    );
  }
  return (
    <span className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center text-white shadow-xs shrink-0">
      <WhatsAppGlyph className="w-5 h-5" />
    </span>
  );
};

const WORK_EXPERIENCE: WorkEntry[] = [
  {
    id: 'smkn1-banyuasin3',
    role: 'Satpam (Satuan Pengamanan)',
    organization: 'Sekolah Menengah Kejuruan Negeri 1 Banyuasin III',
    period: '2024 – Sekarang',
    location: 'Banyuasin III, Sumatera Selatan',
    summary:
      'Menjalankan tugas penjagaan keamanan, ketertiban lingkungan sekolah, serta pelayanan keamanan bagi warga sekolah secara disiplin dan penuh tanggung jawab di sela aktivitas studi dan pengembangan aplikasi.',
    logoUrl: '/assets/logos/logo-smk.svg',
    logoAlt: 'Logo Sekolah Menengah Kejuruan Negeri (SMK)',
  },
];

const ORGANIZATION_HISTORY: OrganizationEntry[] = [
  {
    id: 'psht',
    name: 'Persaudaraan Setia Hati Terate (PSHT)',
    category: 'Organisasi Pencak Silat & Pembentukan Karakter',
    stages: [
      { role: 'Siswa', period: '2018 – 2020' },
      { role: 'Warga / Pelatih', period: '2020 – Sekarang' },
    ],
    summary:
      'Menempuh pembinaan disiplin, etika persaudaraan, dan bela diri sejak masa siswa hingga dipercaya membina serta melatih generasi penerus sebagai Warga/Pelatih.',
    logoUrl: '/assets/aistudio/IMG_e838c70f-29fb-4a98-ba57-b843029dfdd6_529a3a6e.jpg',
    logoAlt: 'Logo Persaudaraan Setia Hati Terate (PSHT)',
  },
  {
    id: 'irm-taqwa-petaling',
    name: 'Ikatan Remaja Masjid (IRMAS) Taqwa Petaling',
    category: 'Kabinet Bilal Bin Rabah · Organisasi Kepemudaan & Keagamaan',
    stages: [{ role: 'Anggota', period: '2014 – Sekarang' }],
    summary:
      'Aktif berkontribusi dalam kegiatan sosial, keagamaan, dan pemberdayaan remaja masjid di lingkungan masyarakat Petaling secara berkelanjutan.',
    logoUrl: '/assets/logos/logo-irm.svg',
    logoAlt: 'Logo Ikatan Remaja Masjid (IRMAS) Taqwa Petaling (Kabinet Bilal Bin Rabah)',
  },
  {
    id: 'pmii',
    name: 'Pergerakan Mahasiswa Islam Indonesia (PMII)',
    category: 'PC PMII Kabupaten Banyuasin · Organisasi Kemahasiswaan',
    stages: [{ role: 'Anggota', period: '2024 – Sekarang' }],
    summary:
      'Terlibat dalam ruang kaderisasi intelektual, diskusi kepemimpinan, serta gerakan sosial kemahasiswaan berlandaskan nilai keislaman dan kebangsaan.',
    logoUrl: '/assets/logos/logo-pmii.svg',
    logoAlt: 'Logo PC PMII Kabupaten Banyuasin',
  },
  {
    id: 'osis-sman1-banyuasin3',
    name: 'OSIS SMAN 1 Banyuasin III',
    category: 'Organisasi Siswa Intra Sekolah · Kepemimpinan & Kesiswaan',
    stages: [{ role: 'Pengurus OSIS', period: '2017 – 2019' }],
    summary:
      'Aktif dalam kepengurusan OSIS SMAN 1 Banyuasin III periode 2017–2019 dalam menggerakkan kegiatan kesiswaan, kepemimpinan pelajar, dan agenda sekolah.',
    logoUrl: '/assets/logos/logo-sma.svg',
    logoAlt: 'Logo SMAN 1 Banyuasin III (OSIS)',
  },
];

const ACHIEVEMENT_HISTORY: AchievementEntry[] = [
  {
    id: 'english-speech-diesnatalis-smanplus2-2015',
    title: 'Juara 3 Pidato Bahasa Inggris (English Speech)',
    category: 'Kategori SMP · Kompetisi Bahasa & Public Speaking',
    event: 'Dies Natalis SMAN Plus 2 Banyuasin III',
    year: 'Tahun 2015',
    summary:
      'Meraih Juara 3 pada lomba Pidato Bahasa Inggris (English Speech) kategori SMP dalam rangka peringatan Dies Natalis SMAN Plus 2 Banyuasin III tahun 2015.',
  },
];

const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'ut',
    institution: 'Universitas Terbuka (UT)',
    level: 'S1 Pendidikan Guru Sekolah Dasar (PGSD) · Fakultas Keguruan dan Ilmu Pendidikan (FKIP)',
    detail: 'SALUT Pangkalan Balai · Mahasiswa Aktif',
    summary:
      'Menekuni pedagogi sekolah dasar sekaligus mengembangkan media latihan evaluasi digital mandiri berbasis BMP untuk mendukung kesiapan belajar mahasiswa.',
    isCurrent: true,
    logoUrl: '/assets/logos/logo-ut.png',
    logoAlt: 'Logo Universitas Terbuka (UT)',
  },
  {
    id: 'sma',
    institution: 'Sekolah Menengah Atas Negeri 1 Banyuasin III',
    level: 'Sekolah Menengah Atas (SMA)',
    detail: 'Banyuasin III, Sumatera Selatan',
    logoUrl: '/assets/logos/logo-sma.svg',
    logoAlt: 'Logo SMAN 1 Banyuasin III',
  },
  {
    id: 'smp',
    institution: 'Sekolah Menengah Pertama Negeri 4 Banyuasin III',
    level: 'Sekolah Menengah Pertama (SMP)',
    detail: 'Banyuasin III, Sumatera Selatan',
    logoUrl: '/assets/logos/logo-smp.svg',
    logoAlt: 'Logo SMP Negeri 4 Banyuasin III',
  },
  {
    id: 'sd',
    institution: 'Sekolah Dasar Negeri 29 Banyuasin III',
    level: 'Sekolah Dasar (SD)',
    detail: 'Banyuasin III, Sumatera Selatan',
    logoUrl: '/assets/logos/logo-sd.svg',
    logoAlt: 'Logo SDN 29 Banyuasin III',
  },
];

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    brand: 'instagram',
    platform: 'Instagram',
    handle: '@silitonga_t13',
    role: 'Keseharian, perjalanan & aktivitas mahasiswa',
    href: 'https://www.instagram.com/silitonga_t13/',
    accentText: 'text-rose-700',
  },
  {
    id: 'tiktok-personal',
    brand: 'tiktok',
    platform: 'TikTok Personal',
    handle: '@mr.tobing_',
    role: 'Cerita, refleksi & keseharian pengembang',
    href: 'https://www.tiktok.com/@mr.tobing_',
    accentText: 'text-slate-900',
  },
  {
    id: 'tiktok-math',
    brand: 'tiktok',
    platform: 'TikTok Edukasi',
    handle: '@core_tan.22',
    role: 'Akun Belajar Matematika · Konsep & trik soal',
    href: 'https://www.tiktok.com/@core_tan.22',
    accentText: 'text-sky-800',
  },
  {
    id: 'whatsapp',
    brand: 'whatsapp',
    platform: 'WhatsApp (CP)',
    handle: 'Panel WhatsApp Langsung',
    role: 'Kontak langsung, saran aplikasi & diskusi belajar',
    href: 'https://wa.me/6285832824032',
    accentText: 'text-emerald-800',
  },
];

export const DeveloperProfileModal: React.FC<DeveloperProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [coverImageFailed, setCoverImageFailed] = useState(false);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const markLogoFailed = (id: string) => {
    setFailedLogos((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-5"
      role="presentation"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="developer-profile-title"
        data-testid="developer-profile-modal"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl max-h-[90vh] rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div
          className="text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b shrink-0"
          style={{
            backgroundColor: 'var(--theme-header-main)',
            borderColor: 'var(--theme-header-border)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <UserRound className="w-5 h-5 shrink-0" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
            <h2 id="developer-profile-title" className="text-sm sm:text-base font-extrabold tracking-tight truncate">
              Tentang Pengembang Aplikasi
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Panel Tentang Pengembang"
            data-testid="close-dev-profile-btn"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable LinkedIn-style Profile Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto bg-white">
          {/* LinkedIn Cover Banner */}
          <div
            className="relative h-56 sm:h-[304px] w-full overflow-hidden bg-slate-900"
            style={{
              background:
                'linear-gradient(135deg, var(--theme-hero-from) 0%, var(--theme-hero-via) 55%, var(--theme-hero-to) 100%)',
            }}
          >
            {!coverImageFailed && (
              <img
                src="/assets/aistudio/Gemini_Generated_Image_fgzfanfgzfanfgzf_cbd87cef.jpeg"
                alt="Foto sampul Tobing Silitonga (Mr. T): Tanda bahwa di balik hari yang lelah, masih ada keindahan yang sudi singgah"
                referrerPolicy="no-referrer"
                onError={() => setCoverImageFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-[50%_48%]"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/15 via-transparent to-slate-950/30"
            />
          </div>

          {/* Intro Profile Header (Avatar + Name + Headline + Actions) */}
          <div className="px-5 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 mb-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-slate-100 shrink-0 relative">
                {!imageFailed ? (
                  <img
                    src="/assets/aistudio/Tobing_0c962d7e.jpeg"
                    alt="Foto profil Tobing Silitonga (Mr. T), pengembang Mr. T Official Apps"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-white text-2xl font-extrabold"
                    style={{ backgroundColor: 'var(--theme-primary)' }}
                  >
                    TS
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://wa.me/6285832824032"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#1DA851] hover:bg-[#189446] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                  <span>Hubungi via WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/silitonga_t13/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span
                    className="w-4 h-4 rounded flex items-center justify-center text-white shrink-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)',
                    }}
                  >
                    <InstagramGlyph className="w-3 h-3" />
                  </span>
                  <span>Ikuti @silitonga_t13</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  Tobing Silitonga
                </h3>
                <p className="text-sm sm:text-[15px] font-medium text-slate-700 leading-relaxed mt-1">
                  Mahasiswa PGSD FKIP Universitas Terbuka · Satpam di SMKN 1 Banyuasin III · Pengembang Mr. T Official Apps (Simulasi UO, Alat Dokumen, Pra-Cek Drillbit &amp; Modul Ajar PGSD) &amp; Kreator Edukasi
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-500 pt-0.5 tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-secondary)' }} aria-hidden="true" />
                  <span>Banyuasin, Sumatera Selatan</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Lahir 13 Mei 2002</span>
                <span aria-hidden="true">·</span>
                <span>SALUT Pangkalan Balai</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold" style={{ color: 'var(--theme-primary)' }}>
                  Dikenal sebagai Mr. T
                </span>
              </div>
            </div>
          </div>

          {/* Section 1: Tentang / Bio-Narasi (Flowing LinkedIn About) */}
          <section className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-3.5">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Tentang
            </h4>
            <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed prose-justify">
              <p>
                Lahir di <strong className="text-slate-900 font-semibold">Banyuasin pada 13 Mei 2002</strong>, perjalanan saya bertumbuh dari ketertarikan yang kuat pada dunia pendidikan, teknologi praktis, dan bagaimana keduanya dapat saling menguatkan. Saat ini, saya aktif menempuh studi jenjang sarjana pada{' '}
                <strong className="text-slate-900 font-semibold">
                  Program Studi Pendidikan Guru Sekolah Dasar (PGSD), Fakultas Keguruan dan Ilmu Pendidikan (FKIP) Universitas Terbuka (UT)
                </strong>{' '}
                melalui layanan <strong className="text-slate-900 font-semibold">SALUT Pangkalan Balai</strong>.
              </p>
              <p>
                Platform <strong className="text-slate-900 font-semibold">Mr. T Official Apps</strong> saya kembangkan secara mandiri sebagai ekosistem penunjang produktivitas mahasiswa Universitas Terbuka dan calon guru SD melalui <strong className="text-slate-900 font-semibold">4 sub-aplikasi terpadu</strong>: (1) <strong className="text-slate-900 font-semibold">Simulasi Ujian Online (UO)</strong> berbasis BMP untuk PGSD, PAI, dan Kearsipan, (2) <strong className="text-slate-900 font-semibold">Alat Dokumen &amp; PDF</strong> gratis tanpa watermark untuk konversi Word/JPG/PDF dan kompresi berkas, (3) <strong className="text-slate-900 font-semibold">Pra-Cek Drillbit UT</strong> lengkap dengan panel Cek Similarity Score, AI Score, sorotan stabilo revisi, dan konsultasi parafrase, serta (4) <strong className="text-slate-900 font-semibold">Pembuat Modul Ajar PGSD</strong> bergaya Kurikulum Merdeka <em>Deep Learning</em> lengkap dengan sampul dan isi <em>full-color</em> otomatis sesuai materi pelajaran.
              </p>
              <p>
                Di sela kesibukan kuliah, bertugas di sekolah, serta merancang perangkat lunak, saya juga menyalurkan minat di bidang edukasi matematika lewat konten belajar digital serta menjaga keseimbangan pikiran melalui olahraga, musik, permainan game online, dan perjalanan (<em>travelling</em>) untuk menyerap perspektif baru.
              </p>
            </div>

            {/* Clean Moto Callout (all-around hairline border, zero border-l-4) */}
            <figure
              className="mt-4 p-4 sm:p-5 rounded-xl border"
              style={{
                backgroundColor: 'var(--theme-tint-bg)',
                borderColor: 'var(--theme-tint-border)',
              }}
            >
              <blockquote className="font-display text-sm sm:text-base font-semibold text-slate-900 italic leading-relaxed">
                &ldquo;
                <RoughHighlight type="highlight" color="rgba(245, 183, 0, 0.24)" delay={240}>
                  Istighfar untuk masa lalu, Hamdalah untuk masa kini, dan Basmalah untuk masa depan.
                </RoughHighlight>
                &rdquo;
              </blockquote>
              <figcaption className="mt-1.5 text-xs font-medium text-slate-600">
                Moto hidup yang menjadi pijakan dalam berkarya, belajar, dan bertumbuh setiap hari.
              </figcaption>
            </figure>
          </section>

          {/* Section 2: Pengalaman Kerja (LinkedIn Experience) */}
          <section data-testid="dev-work-section" className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Pengalaman Kerja
            </h4>
            <div className="divide-y divide-slate-100">
              {WORK_EXPERIENCE.map((work) => {
                const showLogo = Boolean(work.logoUrl && !failedLogos[work.id]);
                return (
                  <div key={work.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 overflow-hidden"
                      style={
                        showLogo
                          ? { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0' }
                          : {
                              backgroundColor: 'var(--theme-tint-bg)',
                              borderColor: 'var(--theme-tint-border)',
                              color: 'var(--theme-primary)',
                            }
                      }
                    >
                      {showLogo ? (
                        <img
                          src={work.logoUrl}
                          alt={work.logoAlt || work.organization}
                          referrerPolicy="no-referrer"
                          onError={() => markLogoFailed(work.id)}
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : (
                        <Briefcase className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {work.role}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-700">
                        {work.organization}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-slate-500 tabular-nums">
                        <span className="font-semibold text-emerald-700">{work.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{work.location}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify pt-1.5">
                        {work.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Pendidikan (LinkedIn Education Timeline) */}
          <section data-testid="dev-education-section" className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Riwayat Pendidikan
            </h4>
            <div className="divide-y divide-slate-100">
              {EDUCATION_HISTORY.map((edu) => {
                const showLogo = Boolean(edu.logoUrl && !failedLogos[edu.id]);
                return (
                  <div key={edu.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 overflow-hidden"
                      style={
                        showLogo
                          ? { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0' }
                          : edu.isCurrent
                            ? {
                                backgroundColor: 'var(--theme-tint-bg)',
                                borderColor: 'var(--theme-tint-border)',
                                color: 'var(--theme-primary)',
                              }
                            : {
                                backgroundColor: '#F8FAFC',
                                borderColor: '#E2E8F0',
                                color: '#475569',
                              }
                      }
                    >
                      {showLogo ? (
                        <img
                          src={edu.logoUrl}
                          alt={edu.logoAlt || edu.institution}
                          referrerPolicy="no-referrer"
                          onError={() => markLogoFailed(edu.id)}
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : edu.isCurrent ? (
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <School className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {edu.institution}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-700">
                        {edu.level}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500">
                        {edu.detail}
                      </p>
                      {edu.summary && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify pt-1">
                          {edu.summary}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 4: Riwayat Organisasi (LinkedIn Organizations Timeline) */}
          <section data-testid="dev-org-section" className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Riwayat Organisasi
            </h4>
            <div className="divide-y divide-slate-100">
              {ORGANIZATION_HISTORY.map((org) => {
                const showLogo = Boolean(org.logoUrl && !failedLogos[org.id]);
                return (
                  <div key={org.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 overflow-hidden"
                      style={
                        showLogo
                          ? { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0' }
                          : {
                              backgroundColor: 'var(--theme-tint-bg)',
                              borderColor: 'var(--theme-tint-border)',
                              color: 'var(--theme-secondary)',
                            }
                      }
                    >
                      {showLogo ? (
                        <img
                          src={org.logoUrl}
                          alt={org.logoAlt || org.name}
                          referrerPolicy="no-referrer"
                          onError={() => markLogoFailed(org.id)}
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : (
                        <Users className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div>
                        <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {org.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {org.category}
                        </p>
                      </div>

                      <div className="space-y-1 pt-0.5">
                        {org.stages.map((stage) => (
                          <div
                            key={`${org.id}-${stage.role}`}
                            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm tabular-nums"
                          >
                            <span className="font-semibold text-slate-800">{stage.role}</span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-medium text-slate-600">{stage.period}</span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify pt-0.5">
                        {org.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 5: Prestasi & Penghargaan */}
          <section data-testid="dev-achievement-section" className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Prestasi &amp; Penghargaan
            </h4>
            <div className="divide-y divide-slate-100">
              {ACHIEVEMENT_HISTORY.map((item) => (
                <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg border border-amber-300 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Trophy className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700">
                      {item.event}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-slate-500 tabular-nums">
                      <span className="font-semibold text-amber-800">{item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify pt-1.5">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Minat & Aktivitas Kreatif */}
          <section className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Minat, Karya &amp; Keseimbangan Diri
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-blue-200/90 bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] space-y-2">
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1D4ED8] to-[#4338CA] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Laptop className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Aplikasi &amp; Konten Edukasi</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                  Mengembangkan 4 sub-aplikasi produktivitas mahasiswa (Simulasi UO, Alat Dokumen &amp; PDF, Pra-Cek Drillbit UT, serta Pembuat Modul Ajar PGSD) dan membagikan trik belajar matematika secara ringan serta aplikatif.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-teal-200/90 bg-gradient-to-br from-[#F0FDFA] to-[#DCFAF3] space-y-2">
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0F766E] to-[#059669] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Plane className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Gaya Hidup &amp; Eksplorasi</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                  Menikmati olahraga, mendengarkan musik, bermain game online, travelling, serta berbagai eksplorasi hobi lain untuk menjaga energi dan ide tetap segar.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Terhubung Lebih Dekat (Socials & Contact) */}
          <section className="px-5 sm:px-8 py-6 border-t border-slate-200 space-y-4">
            <div>
              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                Mengenal Lebih Dekat &amp; Terhubung
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed prose-justify">
                Ikuti perkembangan konten belajar, pengembangan aplikasi, maupun hubungi langsung melalui kanal resmi berikut:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandAppBadge brand={channel.brand} />
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                        <span className="font-semibold text-slate-600">{channel.platform}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className={`font-mono-tabular font-bold ${channel.accentText}`}>
                          {channel.handle}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-snug">
                        {channel.role}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-slate-700 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-500">
            Profil pengembang Mr. T Official Apps (Simulasi UO, Alat Dokumen, Pra-Cek Drillbit UT &amp; Modul Ajar PGSD).
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ backgroundColor: 'var(--theme-header-main)' }}
          >
            Tutup Profil
          </button>
        </div>
      </motion.div>
    </div>
  );
};
