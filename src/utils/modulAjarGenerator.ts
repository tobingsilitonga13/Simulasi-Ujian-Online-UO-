import { ALL_CLASS_TOPIC_PRESETS } from '../data/modulAjarPresets';
import {
  buildAdaptivePosterBundle,
  type FlashCardDeck,
  type LkpdPosterData,
} from './lkpdFlashCardData';

export type { FlashCardDeck, FlashCardItem, LkpdPosterData, PosterCardIconKind } from './lkpdFlashCardData';

export type ModulSubjectId =
  | 'ipas'
  | 'matematika'
  | 'bahasa-indonesia'
  | 'pancasila'
  | 'seni-budaya'
  | 'pjok';

export type ModulFormatId = 'rpp' | 'modul-kurmer' | 'modul-deep-learning';

export type LkpdVisualSceneId =
  | 'ipas-plant'
  | 'ipas-water'
  | 'ipas-space'
  | 'ipas-ecosystem'
  | 'ipas-experiment'
  | 'ipas-social'
  | 'mtk-number'
  | 'mtk-algebra'
  | 'mtk-measure'
  | 'mtk-geometry'
  | 'mtk-data'
  | 'bindo-listen-speak'
  | 'bindo-read-write'
  | 'pkn-garuda'
  | 'pkn-rights'
  | 'pkn-diversity'
  | 'seni-visual'
  | 'seni-music-dance'
  | 'pjok-motion'
  | 'pjok-health';

export type SdGradeRoman = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
export type SdFaseId = 'A' | 'B' | 'C';
export type SemesterLabel = '1 (Ganjil)' | '2 (Genap)';
export type LearningModelId =
  | 'Problem Based Learning (PBL)'
  | 'Project Based Learning (PjBL)'
  | 'Discovery Learning'
  | 'Pembelajaran Terpadu (Deep Learning)';

export interface ModulFormatMeta {
  id: ModulFormatId;
  label: string;
  shortLabel: string;
  description: string;
  coverTopPill: string;
  headlineFirst: string;
  headlineSecond: string;
  coverPills: [
    { label: string; colorHex: string },
    { label: string; colorHex: string },
    { label: string; colorHex: string },
  ];
  interiorHeroTitle: string;
  interiorHeroSubtitle: string;
  runningHeaderPrefix: string;
  filePrefix: string;
  sectionHeadings: {
    identitas: string;
    capaianTujuan: string;
    skenario: string;
    asesmen: string;
  };
}

export const MODUL_FORMAT_OPTIONS: readonly ModulFormatMeta[] = [
  {
    id: 'rpp',
    label: 'RPP (Rencana Pelaksanaan Pembelajaran)',
    shortLabel: 'RPP',
    description: 'Format ringkas 1–2 halaman berfokus pada Tujuan, Kegiatan Inti, dan Penilaian.',
    coverTopPill: 'PERANGKAT AJAR',
    headlineFirst: 'RPP ',
    headlineSecond: 'Merdeka',
    coverPills: [
      { label: 'Tujuan', colorHex: '#0284C7' },
      { label: 'Kegiatan Inti', colorHex: '#16A34A' },
      { label: 'Asesmen', colorHex: '#EA580C' },
    ],
    interiorHeroTitle: 'RENCANA PELAKSANAAN PEMBELAJARAN (RPP)',
    interiorHeroSubtitle: 'Format Ringkas · Standar Proses Pembelajaran Sekolah Dasar',
    runningHeaderPrefix: 'RPP',
    filePrefix: 'RPP',
    sectionHeadings: {
      identitas: 'A. IDENTITAS RPP',
      capaianTujuan: 'B. TUJUAN & INDIKATOR KETERCAPAIAN',
      skenario: 'C. LANGKAH-LANGKAH KEGIATAN PEMBELAJARAN',
      asesmen: 'D. PENILAIAN (ASESMEN), RUBRIK & LKPD',
    },
  },
  {
    id: 'modul-kurmer',
    label: 'Modul Ajar Kurikulum Merdeka',
    shortLabel: 'Modul Kurmer',
    description: 'Format reguler BSKAP: Informasi Umum, Komponen Inti, Diferensiasi & LKPD.',
    coverTopPill: 'MODUL AJAR',
    headlineFirst: 'Kurikulum ',
    headlineSecond: 'Merdeka',
    coverPills: [
      { label: 'Berdiferensiasi', colorHex: '#0284C7' },
      { label: 'Profil Pancasila', colorHex: '#16A34A' },
      { label: 'Mandiri', colorHex: '#EA580C' },
    ],
    interiorHeroTitle: 'MODUL AJAR KURIKULUM MERDEKA',
    interiorHeroSubtitle: 'Komponen Lengkap BSKAP · Pembelajaran Berpusat pada Peserta Didik',
    runningHeaderPrefix: 'MODUL AJAR KURMER',
    filePrefix: 'Modul_Ajar_Kurmer',
    sectionHeadings: {
      identitas: 'A. INFORMASI UMUM & IDENTITAS MODUL',
      capaianTujuan: 'B. CAPAIAN, TUJUAN, PEMAHAMAN BERMAKNA & PEMANTIK',
      skenario: 'C. KEGIATAN PEMBELAJARAN (PENDAHULUAN · INTI · PENUTUP)',
      asesmen: 'D. ASESMEN, PENGAYAAN/REMEDIAL & LKPD',
    },
  },
  {
    id: 'modul-deep-learning',
    label: 'Modul Ajar Deep Learning',
    shortLabel: 'Deep Learning',
    description: 'Pembelajaran Mendalam CP No. 46 Tahun 2025 berbasis Mindful, Meaningful & Joyful.',
    coverTopPill: 'MODUL AJAR',
    headlineFirst: 'Deep ',
    headlineSecond: 'Learning',
    coverPills: [
      { label: 'Mindful', colorHex: '#0284C7' },
      { label: 'Meaningful', colorHex: '#16A34A' },
      { label: 'Joyful', colorHex: '#EA580C' },
    ],
    interiorHeroTitle: 'PERENCANAAN PEMBELAJARAN MENDALAM (DEEP LEARNING)',
    interiorHeroSubtitle: 'Kurikulum Merdeka – CP No. 46 Tahun 2025 · Mindful, Meaningful & Joyful',
    runningHeaderPrefix: 'MODUL AJAR DEEP LEARNING',
    filePrefix: 'Modul_Ajar_DeepLearning',
    sectionHeadings: {
      identitas: 'A. IDENTITAS MODUL AJAR',
      capaianTujuan: 'B. CAPAIAN, TUJUAN & PROFIL PELAJAR PANCASILA',
      skenario: 'C. SKENARIO PEMBELAJARAN MENDALAM (MINDFUL · MEANINGFUL · JOYFUL)',
      asesmen: 'D. ASESMEN, RUBRIK & LKPD SISWA',
    },
  },
];

export interface SubjectPaletteConfig {
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  lightTintHex: string;
  ribbonHex: string;
  headlineSecondHex: string;
}

export interface SubjectElemenMeta {
  id: string;
  subjectId: ModulSubjectId;
  name: string;
  shortDesc: string;
}

export interface TopicPreset {
  id: string;
  subjectId: ModulSubjectId;
  grade: SdGradeRoman;
  semester: SemesterLabel;
  topic: string;
  elemen: string;
  cpSnippet: string;
  motifLabel: string;
}

export interface ModulSubjectMeta {
  id: ModulSubjectId;
  name: string;
  shortName: string;
  bannerTitle: string;
  mottoLines: [string, string, string];
  motivationalStamp: string;
  palette: SubjectPaletteConfig;
  defaultGrade: SdGradeRoman;
  defaultAlokasi: string;
}

export interface ProfilPancasilaDimensionMeta {
  id: string;
  label: string;
  shortDesc: string;
}

export const PROFIL_PANCASILA_DIMENSIONS: readonly ProfilPancasilaDimensionMeta[] = [
  {
    id: 'beriman',
    label: 'Beriman, Bertakwa kepada Tuhan Yang Maha Esa, dan Berakhlak Mulia',
    shortDesc: 'Berdoa, bersyukur, jujur, peduli lingkungan, dan santun.',
  },
  {
    id: 'berkebinekaan',
    label: 'Berkebinekaan Global',
    shortDesc: 'Mengenal serta menghargai keragaman budaya dan toleransi.',
  },
  {
    id: 'gotong-royong',
    label: 'Bergotong Royong',
    shortDesc: 'Kolaborasi aktif, berbagi peran, dan peduli sesama dalam kelompok.',
  },
  {
    id: 'mandiri',
    label: 'Mandiri',
    shortDesc: 'Bertanggung jawab atas proses belajar dan regulasi diri.',
  },
  {
    id: 'bernalar-kritis',
    label: 'Bernalar Kritis',
    shortDesc: 'Mengajukan pertanyaan, menganalisis bukti, dan menyimpulkan secara logis.',
  },
  {
    id: 'kreatif',
    label: 'Kreatif',
    shortDesc: 'Menghasilkan gagasan dan karya orisinal yang penuh makna.',
  },
];

export const DEFAULT_PROFIL_PANCASILA_LABELS: readonly string[] = [
  'Bernalar Kritis',
  'Bergotong Royong',
  'Mandiri',
  'Kreatif',
];

export interface MediaPembelajaranMeta {
  id: string;
  label: string;
  category: string;
}

export const MEDIA_PEMBELAJARAN_OPTIONS: readonly MediaPembelajaranMeta[] = [
  {
    id: 'buku-kurmer',
    label: 'Buku Guru & Buku Siswa Kurikulum Merdeka',
    category: 'Cetak',
  },
  {
    id: 'lkpd-warna',
    label: 'LKPD Cetak Full-Color & Alat Tulis Warna',
    category: 'Lembar Kerja',
  },
  {
    id: 'slide-proyektor',
    label: 'Slide Presentasi (Canva / PowerPoint) & Proyektor',
    category: 'Visual Digital',
  },
  {
    id: 'video-animasi',
    label: 'Video Pembelajaran Interaktif / Animasi Edukasi',
    category: 'Audio-Visual',
  },
  {
    id: 'benda-konkret',
    label: 'Benda Konkret & Alat Peraga Nyata di Sekitar Kelas',
    category: 'Manipulatif',
  },
  {
    id: 'kartu-bergambar',
    label: 'Kartu Soal / Flashcard / Kartu Bergambar (Picture Card)',
    category: 'Permainan',
  },
  {
    id: 'poster-peta-konsep',
    label: 'Poster Edukasi, Infografis & Papan Tulis Interaktif',
    category: 'Visual Kelas',
  },
  {
    id: 'kuis-digital',
    label: 'Kuis Interaktif Digital (Wordwall / Quizizz)',
    category: 'Asesmen Digital',
  },
  {
    id: 'kit-praktik',
    label: 'Kit Praktikum Sains / Alat Ukur / Perlengkapan Seni & Olahraga',
    category: 'Praktik',
  },
];

export const DEFAULT_MEDIA_PEMBELAJARAN_LABELS: readonly string[] = [
  'Buku Guru & Buku Siswa Kurikulum Merdeka',
  'LKPD Cetak Full-Color & Alat Tulis Warna',
  'Slide Presentasi (Canva / PowerPoint) & Proyektor',
  'Benda Konkret & Alat Peraga Nyata di Sekitar Kelas',
];

export interface ModulAjarInput {
  documentType?: ModulFormatId;
  subjectId: ModulSubjectId;
  grade: SdGradeRoman;
  semester: SemesterLabel;
  topic: string;
  elemen?: string;
  penyusun: string;
  sekolah: string;
  tahunPelajaran: string;
  alokasiWaktu: string;
  modelPembelajaran: LearningModelId;
  selectedProfilPancasila?: string[];
  selectedMedia?: string[];
  customMediaList?: string[];
  customMediaDraft?: string;
  lkpdExtraNote?: string;
}

export interface LearningStepItem {
  phase: string;
  duration: string;
  badgeColorHex: string;
  bgTintHex: string;
  activities: string[];
}

export interface RubricRow {
  aspek: string;
  perluBimbingan: string;
  cukup: string;
  baik: string;
  sangatBaik: string;
}

export interface GeneratedLkpd {
  judul: string;
  subjudul: string;
  visualSceneId: LkpdVisualSceneId;
  visualTitle: string;
  visualCaption: string;
  visualLabels: string[];
  poster: LkpdPosterData;
  tujuanKegiatan: string;
  alatDanBahan: string[];
  petunjuk: string[];
  tableTitle: string;
  tableHeaders: string[];
  tableSampleRows: string[][];
  tugasSiswa: string[];
  soalLatihan: string[];
  catatanGuru: string;
}

export interface GeneratedModulAjar {
  documentType: ModulFormatId;
  formatMeta: ModulFormatMeta;
  input: ModulAjarInput;
  subject: ModulSubjectMeta;
  fase: SdFaseId;
  faseLabel: string;
  gradeAndFaseText: string;
  topicKeywords: string[];
  topicIconKind: 'nature' | 'earth' | 'water' | 'math' | 'geometry' | 'book' | 'civic' | 'art' | 'sport';
  profilPancasila: string[];
  mediaPembelajaran: string[];
  kompetensiAwal: string;
  capaianPembelajaran: string;
  tujuanPembelajaran: string[];
  pemahamanBermakna: string;
  pertanyaanPemantik: string[];
  saranaPrasarana: string[];
  steps: LearningStepItem[];
  asesmen: {
    diagnostik: string;
    formatif: string;
    sumatif: string;
  };
  rubrik: RubricRow[];
  lkpd: GeneratedLkpd;
  flashCards: FlashCardDeck;
  pengayaanRemedial: {
    pengayaan: string;
    remedial: string;
  };
  bahanAjar: {
    ringkasanJudul: string;
    paragrafInti: string[];
    poinKunci: string[];
  };
  glosarium: Array<{ istilah: string; arti: string }>;
  daftarPustaka: string[];
  refleksiGuru: string[];
  refleksiSiswa: string[];
}

export const MODUL_SUBJECTS: readonly ModulSubjectMeta[] = [
  {
    id: 'ipas',
    name: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)',
    shortName: 'IPAS',
    bannerTitle: 'ILMU PENGETAHUAN ALAM DAN SOSIAL\n(IPAS)',
    mottoLines: ['Berpikir Kritis', 'Peduli Lingkungan', 'Cinta Indonesia'],
    motivationalStamp: 'Belajar Bermakna,\nHidup Berarti!',
    palette: {
      primaryHex: '#0B3B75',
      secondaryHex: '#15803D',
      accentHex: '#FACC15',
      lightTintHex: '#ECFDF5',
      ribbonHex: '#0F3D6E',
      headlineSecondHex: '#22A83A',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
  {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Matematika',
    bannerTitle: 'MATEMATIKA SEKOLAH DASAR\n(NUMERASI MENDALAM)',
    mottoLines: ['Bernalar Kritis', 'Logis & Teliti', 'Siap Berkarya'],
    motivationalStamp: 'Berhitung Cerdas,\nMasa Depan Cerah!',
    palette: {
      primaryHex: '#1E3A8A',
      secondaryHex: '#0284C7',
      accentHex: '#F59E0B',
      lightTintHex: '#EFF6FF',
      ribbonHex: '#1D4ED8',
      headlineSecondHex: '#EA580C',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'Bahasa Indonesia',
    bannerTitle: 'BAHASA INDONESIA & LITERASI\n(MEMBACA & BERKARYA)',
    mottoLines: ['Gemar Membaca', 'Santun Berbahasa', 'Kreatif Berkisah'],
    motivationalStamp: 'Gemar Membaca,\nJendela Dunia!',
    palette: {
      primaryHex: '#7C2D12',
      secondaryHex: '#0F766E',
      accentHex: '#F59E0B',
      lightTintHex: '#FFF7ED',
      ribbonHex: '#9A3412',
      headlineSecondHex: '#0D9488',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
  {
    id: 'pancasila',
    name: 'Pendidikan Pancasila',
    shortName: 'Pend. Pancasila',
    bannerTitle: 'PENDIDIKAN PANCASILA\n(KARAKTER NUSANTARA)',
    mottoLines: ['Gotong Royong', 'Berkebinekaan', 'Cinta Tanah Air'],
    motivationalStamp: 'Bersatu Kita Teguh,\nBerbudi Luhur!',
    palette: {
      primaryHex: '#991B1B',
      secondaryHex: '#1E3A8A',
      accentHex: '#FACC15',
      lightTintHex: '#FEF2F2',
      ribbonHex: '#B91C1C',
      headlineSecondHex: '#1D4ED8',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
  {
    id: 'seni-budaya',
    name: 'Seni Budaya dan Prakarya (SBdP)',
    shortName: 'Seni Budaya',
    bannerTitle: 'SENI BUDAYA DAN PRAKARYA\n(KREATIVITAS & KARYA)',
    mottoLines: ['Kreatif Berdaya', 'Apresiatif Budaya', 'Riang Berkarya'],
    motivationalStamp: 'Imajinasi Indah,\nKarya Menginspirasi!',
    palette: {
      primaryHex: '#6D28D9',
      secondaryHex: '#DB2777',
      accentHex: '#FBBF24',
      lightTintHex: '#FAF5FF',
      ribbonHex: '#7C3AED',
      headlineSecondHex: '#DB2777',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
  {
    id: 'pjok',
    name: 'Pendidikan Jasmani, Olahraga & Kesehatan (PJOK)',
    shortName: 'PJOK',
    bannerTitle: 'PENDIDIKAN JASMANI, OLAHRAGA\nDAN KESEHATAN (PJOK)',
    mottoLines: ['Sportif & Tangguh', 'Bugar Setiap Hari', 'Kerja Sama Tim'],
    motivationalStamp: 'Tubuh Sehat,\nPrestasi Hebat!',
    palette: {
      primaryHex: '#065F46',
      secondaryHex: '#EA580C',
      accentHex: '#FACC15',
      lightTintHex: '#ECFDF5',
      ribbonHex: '#047857',
      headlineSecondHex: '#EA580C',
    },
    defaultGrade: 'IV',
    defaultAlokasi: '2 × 35 Menit (1 Pertemuan)',
  },
];

export const SUBJECT_ELEMENTS: readonly SubjectElemenMeta[] = [
  // IPAS
  {
    id: 'ipas-pemahaman',
    subjectId: 'ipas',
    name: 'Pemahaman IPAS (Sains dan Sosial)',
    shortDesc: 'Makhluk hidup, zat & energi, bumi antariksa, serta interaksi sosial ekonomi.',
  },
  {
    id: 'ipas-keterampilan',
    subjectId: 'ipas',
    name: 'Keterampilan Proses',
    shortDesc: 'Mengamati, memprediksi, menyelidiki, menganalisis data, dan mengomunikasikan.',
  },

  // Matematika
  {
    id: 'mtk-bilangan',
    subjectId: 'matematika',
    name: 'Bilangan',
    shortDesc: 'Bilangan cacah, pecahan, desimal, persen, dan operasi hitung.',
  },
  {
    id: 'mtk-aljabar',
    subjectId: 'matematika',
    name: 'Aljabar',
    shortDesc: 'Pola bilangan, pola gambar, kalimat matematika, dan rasio sederhana.',
  },
  {
    id: 'mtk-pengukuran',
    subjectId: 'matematika',
    name: 'Pengukuran',
    shortDesc: 'Panjang, berat, waktu, sudut, keliling, luas, dan volume benda.',
  },
  {
    id: 'mtk-geometri',
    subjectId: 'matematika',
    name: 'Geometri',
    shortDesc: 'Ciri bangun datar, jaring-jaring bangun ruang, simetri, dan denah.',
  },
  {
    id: 'mtk-data',
    subjectId: 'matematika',
    name: 'Analisis Data dan Peluang',
    shortDesc: 'Tabel frekuensi, piktogram, diagram batang, dan peluang kejadian.',
  },

  // Bahasa Indonesia
  {
    id: 'bindo-menyimak',
    subjectId: 'bahasa-indonesia',
    name: 'Menyimak',
    shortDesc: 'Memahami informasi dari teks lisan, instruksi, cerita audio, dan wawancara.',
  },
  {
    id: 'bindo-membaca',
    subjectId: 'bahasa-indonesia',
    name: 'Membaca dan Memirsa',
    shortDesc: 'Membaca lancar, menemukan ide pokok, membaca puisi/teks visual & infografis.',
  },
  {
    id: 'bindo-berbicara',
    subjectId: 'bahasa-indonesia',
    name: 'Berbicara dan Mempresentasikan',
    shortDesc: 'Berdiskusi santun, bercerita runtut, pidato persuasif, dan presentasi.',
  },
  {
    id: 'bindo-menulis',
    subjectId: 'bahasa-indonesia',
    name: 'Menulis',
    shortDesc: 'Menulis tegak bersambung, teks deskripsi, narasi, prosedur, dan surat.',
  },

  // Pendidikan Pancasila
  {
    id: 'pkn-pancasila',
    subjectId: 'pancasila',
    name: 'Pancasila',
    shortDesc: 'Simbol, makna sila Pancasila, dan pengamalan dalam keseharian.',
  },
  {
    id: 'pkn-uud',
    subjectId: 'pancasila',
    name: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    shortDesc: 'Aturan di rumah & sekolah, norma masyarakat, hak dan kewajiban.',
  },
  {
    id: 'pkn-bhinneka',
    subjectId: 'pancasila',
    name: 'Bhinneka Tunggal Ika',
    shortDesc: 'Identitas diri, keragaman budaya suku bangsa, dan sikap toleransi.',
  },
  {
    id: 'pkn-nkri',
    subjectId: 'pancasila',
    name: 'Negara Kesatuan Republik Indonesia (NKRI)',
    shortDesc: 'Kerja sama menjaga lingkungan, karakteristik wilayah, dan bela negara.',
  },

  // Seni Budaya
  {
    id: 'seni-mengalami',
    subjectId: 'seni-budaya',
    name: 'Mengalami',
    shortDesc: 'Mengamati unsur rupa (garis, warna, tekstur), bunyi ritmis, dan gerak tari.',
  },
  {
    id: 'seni-menciptakan',
    subjectId: 'seni-budaya',
    name: 'Menciptakan',
    shortDesc: 'Membuat motif batik, kolase daur ulang, melukis, dan merangkai irama.',
  },
  {
    id: 'seni-artistik',
    subjectId: 'seni-budaya',
    name: 'Berpikir dan Bekerja Artistik',
    shortDesc: 'Merancang prosedur kreatif, memilih bahan ramah alam, dan bereksperimen.',
  },
  {
    id: 'seni-merefleksikan',
    subjectId: 'seni-budaya',
    name: 'Merefleksikan',
    shortDesc: 'Mengapresiasi dan mengevaluasi keindahan karya seni diri maupun teman.',
  },
  {
    id: 'seni-berdampak',
    subjectId: 'seni-budaya',
    name: 'Berdampak',
    shortDesc: 'Menciptakan karya seni bermakna yang membawa pesan positif di sekolah.',
  },

  // PJOK
  {
    id: 'pjok-terampil',
    subjectId: 'pjok',
    name: 'Terampil Bergerak',
    shortDesc: 'Gerak lokomotor, nonlokomotor, manipulatif, senam lantai, dan permainan bola.',
  },
  {
    id: 'pjok-belajar-gerak',
    subjectId: 'pjok',
    name: 'Belajar melalui Gerak',
    shortDesc: 'Sportivitas, kerja sama regu, kepatuhan aturan, dan kepemimpinan bermain.',
  },
  {
    id: 'pjok-gaya-aktif',
    subjectId: 'pjok',
    name: 'Bergaya Hidup Aktif',
    shortDesc: 'Latihan kebugaran jasmani, kelincahan, daya tahan jantung, dan permainan tradisional.',
  },
  {
    id: 'pjok-hidup-sehat',
    subjectId: 'pjok',
    name: 'Memilih Hidup yang Menyehatkan',
    shortDesc: 'Kebersihan diri, gizi seimbang, pencegahan cedera, dan P3K sederhana.',
  },
];

export const TOPIC_PRESETS: readonly TopicPreset[] = ALL_CLASS_TOPIC_PRESETS;

const GRADE_TO_FASE: Record<SdGradeRoman, { fase: SdFaseId; label: string; arabic: string }> = {
  I: { fase: 'A', label: '1 (Satu)', arabic: '1' },
  II: { fase: 'A', label: '2 (Dua)', arabic: '2' },
  III: { fase: 'B', label: '3 (Tiga)', arabic: '3' },
  IV: { fase: 'B', label: '4 (Empat)', arabic: '4' },
  V: { fase: 'C', label: '5 (Lima)', arabic: '5' },
  VI: { fase: 'C', label: '6 (Enam)', arabic: '6' },
};

export function resolveFaseFromGrade(grade: SdGradeRoman): SdFaseId {
  return GRADE_TO_FASE[grade].fase;
}

export function getGradeLabelWithRoman(grade: SdGradeRoman): string {
  const info = GRADE_TO_FASE[grade];
  return `${grade} (${info.label.split(' ')[1].replace(/[()]/g, '')})`;
}

export function getSubjectMeta(subjectId: ModulSubjectId): ModulSubjectMeta {
  return MODUL_SUBJECTS.find((s) => s.id === subjectId) ?? MODUL_SUBJECTS[0];
}

export function getFormatMeta(formatId?: ModulFormatId): ModulFormatMeta {
  return MODUL_FORMAT_OPTIONS.find((f) => f.id === formatId) ?? MODUL_FORMAT_OPTIONS[2];
}

export function getElementsForSubject(subjectId: ModulSubjectId): SubjectElemenMeta[] {
  return SUBJECT_ELEMENTS.filter((el) => el.subjectId === subjectId);
}

export function getTopicsForSubjectAndElement(
  subjectId: ModulSubjectId,
  elemen: string,
  semester?: SemesterLabel,
  grade?: SdGradeRoman
): TopicPreset[] {
  const cleanElemen = elemen.trim().toLowerCase();
  if (!cleanElemen) return [];
  return TOPIC_PRESETS.filter(
    (p) =>
      p.subjectId === subjectId &&
      p.elemen.toLowerCase() === cleanElemen &&
      (!semester || p.semester === semester) &&
      (!grade || p.grade === grade)
  );
}

export function getPresetsForSubject(subjectId: ModulSubjectId): TopicPreset[] {
  return TOPIC_PRESETS.filter((p) => p.subjectId === subjectId);
}

export function getDefaultPresetForSubject(
  subjectId: ModulSubjectId,
  grade?: SdGradeRoman,
  semester?: SemesterLabel
): TopicPreset {
  const exact = TOPIC_PRESETS.find(
    (p) =>
      p.subjectId === subjectId &&
      (!grade || p.grade === grade) &&
      (!semester || p.semester === semester)
  );
  if (exact) return exact;
  const bySubject = TOPIC_PRESETS.find((p) => p.subjectId === subjectId);
  return bySubject ?? TOPIC_PRESETS[0];
}

export function inferTopicIconKind(
  subjectId: ModulSubjectId,
  topic: string
): GeneratedModulAjar['topicIconKind'] {
  const lower = topic.toLowerCase();
  if (/air|hujan|sungai|laut|siklus/.test(lower)) return 'water';
  if (/surya|planet|bumi|antariksa|gerak bumi/.test(lower)) return 'earth';
  if (/hayati|hewan|tumbuhan|ekosistem|alam|hutan|daun|fotosintesis/.test(lower)) return 'nature';
  if (/bangun|geometri|kubus|luas|keliling|sudut|segitiga|simetri|jaring/.test(lower)) return 'geometry';
  if (/pecahan|bilangan|hitung|rasio|diagram|matematika|desimal|persen|peluang|aljabar/.test(lower)) return 'math';
  if (/teks|baca|narasi|puisi|suku kata|cerita|surat|sastra|pantun|pidato|menyimak/.test(lower)) return 'book';
  if (/pancasila|gotong|aturan|norma|hak|kewajiban|musyawarah|nkri|bhinneka|toleransi/.test(lower)) return 'civic';
  if (/batik|musik|lukis|tari|kolase|gambar|seni|angklung|topeng|poster|kriya/.test(lower)) return 'art';
  if (/bola|lari|senam|bugar|sehat|gerak|olahraga|kasti|gizi|p3k|gobak/.test(lower)) return 'sport';

  switch (subjectId) {
    case 'ipas':
      return 'nature';
    case 'matematika':
      return 'math';
    case 'bahasa-indonesia':
      return 'book';
    case 'pancasila':
      return 'civic';
    case 'seni-budaya':
      return 'art';
    case 'pjok':
      return 'sport';
  }
}

export function inferLkpdVisualMeta(
  subjectId: ModulSubjectId,
  elemen: string,
  topic: string
): {
  visualSceneId: LkpdVisualSceneId;
  visualTitle: string;
  visualCaption: string;
  visualLabels: string[];
} {
  const el = elemen.toLowerCase();
  const top = topic.toLowerCase();

  if (subjectId === 'ipas') {
    if (el.includes('keterampilan') || /percobaan|eksperimen|praktikum|kincir|listrik|magnet|cahaya|kalor|wujud|terapung|bayangan|komposter/.test(top)) {
      return {
        visualSceneId: 'ipas-experiment',
        visualTitle: 'Stimulus Visual · Laboratorium Penyelidikan IPA',
        visualCaption: `Amati alat percobaan pada ilustrasi dan hubungkan dengan langkah penyelidikan "${topic}".`,
        visualLabels: ['1. Amati & Prediksi', '2. Uji Alat & Data', '3. Tarik Kesimpulan'],
      };
    }
    if (/siklus air|hidrosfer|hujan|air bersih|sungai|filter air/.test(top)) {
      return {
        visualSceneId: 'ipas-water',
        visualTitle: 'Diagram Ilustrasi · Siklus Air & Hidrosfer',
        visualCaption: `Perhatikan alur penguapan, pembentukan awan, dan hujan untuk menjawab aktivitas tentang "${topic}".`,
        visualLabels: ['Evaporasi (Uap)', 'Kondensasi (Awan)', 'Presipitasi (Hujan)'],
      };
    }
    if (/tata surya|planet|rotasi|revolusi|bumi|matahari|antariksa/.test(top)) {
      return {
        visualSceneId: 'ipas-space',
        visualTitle: 'Ilustrasi Antariksa · Sistem Tata Surya & Orbit Bumi',
        visualCaption: `Amati posisi Matahari, orbit planet, dan gerak Bumi untuk mendiskusikan "${topic}".`,
        visualLabels: ['Matahari Pusat', 'Lintasan Orbit', 'Bumi & Planet'],
      };
    }
    if (/tumbuhan|fotosintesis|daun|akar|biji|kacang hijau/.test(top)) {
      return {
        visualSceneId: 'ipas-plant',
        visualTitle: 'Diagram Tumbuhan · Struktur & Proses Fotosintesis',
        visualCaption: `Amati arah masuknya cahaya, air, dan oksigen pada tumbuhan untuk memahami "${topic}".`,
        visualLabels: ['Cahaya & CO₂', 'Daun (Klorofil)', 'Akar Serap Air'],
      };
    }
    if (/ekosistem|rantai makanan|hayati|metamorfosis|hewan|habitat/.test(top)) {
      return {
        visualSceneId: 'ipas-ecosystem',
        visualTitle: 'Ilustrasi Alam · Ekosistem & Keanekaragaman Hayati',
        visualCaption: `Identifikasi hubungan antara tumbuhan produsen, hewan, dan lingkungan dalam "${topic}".`,
        visualLabels: ['Produsen Hijau', 'Konsumen Alam', 'Keseimbangan Ekosistem'],
      };
    }
    return {
      visualSceneId: 'ipas-social',
      visualTitle: 'Ilustrasi Kontekstual · Lingkungan Sosial & IPAS SD',
      visualCaption: `Amati interaksi manusia, panca indra, energi rumah, dan budaya daerah pada "${topic}".`,
      visualLabels: ['Lingkungan Sekitar', 'Budaya & Ekonomi', 'Aksi Peduli'],
    };
  }

  if (subjectId === 'matematika') {
    if (el.includes('geometri') || /bangun|kubus|balok|jaring|simetri|tangram|lingkaran|segitiga|segi banyak|pengubinan|sudut/.test(top)) {
      return {
        visualSceneId: 'mtk-geometry',
        visualTitle: 'Visualisasi Geometri · Bangun Datar, Ruang & Jaring-Jaring',
        visualCaption: `Hitung sisi, rusuk, titik sudut, serta amati bentuk bangun pada ilustrasi untuk materi "${topic}".`,
        visualLabels: ['Kubus & Balok 3D', 'Sumbu Simetri', 'Jaring-Jaring'],
      };
    }
    if (el.includes('pengukuran') || /ukur|penggaris|timbangan|jam|waktu|keliling|luas|volume|busur|kecepatan|satuan/.test(top)) {
      return {
        visualSceneId: 'mtk-measure',
        visualTitle: 'Alat Ukur Matematika · Panjang, Berat, Waktu & Sudut',
        visualCaption: `Perhatikan skala penggaris, jam, timbangan, dan busur derajat sebelum mengerjakan "${topic}".`,
        visualLabels: ['Penggaris (cm/m)', 'Jam & Durasi', 'Busur & Timbangan'],
      };
    }
    if (el.includes('data') || /data|piktogram|diagram|turus|peluang|dadu|mean|median|modus/.test(top)) {
      return {
        visualSceneId: 'mtk-data',
        visualTitle: 'Infografis Statistik · Diagram Batang, Lingkaran & Peluang',
        visualCaption: `Bandingkan tinggi batang grafik dan jumlah piktogram untuk menganalisis materi "${topic}".`,
        visualLabels: ['Diagram Batang', 'Piktogram & Turus', 'Dadu Peluang'],
      };
    }
    if (el.includes('aljabar') || /pola|aljabar|rasio|proporsi|persamaan|loncat|kotak/.test(top)) {
      return {
        visualSceneId: 'mtk-algebra',
        visualTitle: 'Diagram Aljabar · Pola Gambar, Timbangan & Barisan',
        visualCaption: `Temukan aturan keteraturan pola bentuk dan keseimbangan nilai pada "${topic}".`,
        visualLabels: ['Pola Berulang', 'Timbangan (=)', 'Aturan Barisan'],
      };
    }
    return {
      visualSceneId: 'mtk-number',
      visualTitle: 'Visual Numerasi · Model Pecahan, Nilai Tempat & Garis Bilangan',
      visualCaption: `Gunakan model pecahan berwarna dan blok nilai tempat untuk memecahkan "${topic}".`,
      visualLabels: ['Blok Nilai Tempat', 'Model Pecahan', 'Garis Bilangan'],
    };
  }

  if (subjectId === 'bahasa-indonesia') {
    if (el.includes('menyimak') || el.includes('berbicara') || /menyimak|berbicara|wawancara|pidato|dongeng|pantun|dialog|bercerita/.test(top)) {
      return {
        visualSceneId: 'bindo-listen-speak',
        visualTitle: 'Ilustrasi Komunikasi · Menyimak Aktif & Berbicara Santun',
        visualCaption: `Amati adegan dialog dan kata tanya 5W+1H pada gambar untuk mendukung kegiatan "${topic}".`,
        visualLabels: ['Simak Fokus', 'Tanya 5W + 1H', 'Bicara Santun'],
      };
    }
    return {
      visualSceneId: 'bindo-read-write',
      visualTitle: 'Ilustrasi Literasi · Membaca Cermat & Menulis Kreatif',
      visualCaption: `Temukan ide pokok, tanda baca EYD, dan struktur tulisan dari stimulus gambar "${topic}".`,
      visualLabels: ['Ide Pokok Teks', 'Kaidah EYD V', 'Karya Tulisan'],
    };
  }

  if (subjectId === 'pancasila') {
    if (el.includes('uud') || /aturan|norma|tata tertib|hak|kewajiban|konstitusi|antre/.test(top)) {
      return {
        visualSceneId: 'pkn-rights',
        visualTitle: 'Ilustrasi Konstitusi · Keseimbangan Hak, Kewajiban & Aturan',
        visualCaption: `Amati neraca keseimbangan Hak–Kewajiban dan papan tata tertib untuk menelaah "${topic}".`,
        visualLabels: ['Hak Pelajar', 'Kewajiban & Tertib', 'Norma Positif'],
      };
    }
    if (el.includes('bhinneka') || el.includes('nkri') || /bhinneka|nkri|budaya|toleransi|wilayah|provinsi|bendera|adat|anti-perundungan/.test(top)) {
      return {
        visualSceneId: 'pkn-diversity',
        visualTitle: 'Ilustrasi Nusantara · Bhinneka Tunggal Ika & Keutuhan NKRI',
        visualCaption: `Perhatikan peta kepulauan Nusantara, bendera Merah-Putih, dan keragaman budaya pada "${topic}".`,
        visualLabels: ['Bhinneka Tunggal Ika', 'Peta Nusantara', 'Bersatu dalam Ragam'],
      };
    }
    return {
      visualSceneId: 'pkn-garuda',
      visualTitle: 'Ilustrasi Karakter · Perisai 5 Sila Pancasila & Gotong Royong',
      visualCaption: `Hubungkan lima simbol sila Pancasila pada gambar dengan contoh sikap dalam "${topic}".`,
      visualLabels: ['5 Simbol Sila', 'Musyawarah', 'Gotong Royong'],
    };
  }

  if (subjectId === 'seni-budaya') {
    if (/musik|lagu|irama|ritmis|pianika|marakas|tari|angklung|pentas|nada/.test(top)) {
      return {
        visualSceneId: 'seni-music-dance',
        visualTitle: 'Ilustrasi Seni Pertunjukan · Musik, Irama & Tari Nusantara',
        visualCaption: `Amati tangga nada, ketukan irama, dan formasi gerak panggung untuk materi "${topic}".`,
        visualLabels: ['Notasi & Irama', 'Alat Musik Daerah', 'Ekspresi Gerak'],
      };
    }
    return {
      visualSceneId: 'seni-visual',
      visualTitle: 'Ilustrasi Studio Seni · Palet Warna, Batik, Kolase & Kriya',
      visualCaption: `Perhatikan perpaduan warna primer-sekunder, pola garis, dan motif dekoratif untuk "${topic}".`,
      visualLabels: ['Teori Warna', 'Motif & Garis', 'Karya Kreatif'],
    };
  }

  // PJOK
  if (el.includes('menyehatkan') || el.includes('aktif') || /gizi|piringku|sehat|cuci tangan|p3k|kebugaran|denyut|rokok|pubertas|napza/.test(top)) {
    return {
      visualSceneId: 'pjok-health',
      visualTitle: 'Infografis Kesehatan · Gizi Seimbang, Kebugaran & PHBS',
      visualCaption: `Amati komposisi Isi Piringku, detak jantung sehat, dan kotak P3K untuk materi "${topic}".`,
      visualLabels: ['Gizi Seimbang', 'Jantung Bugar', 'PHBS & P3K'],
    };
  }
  return {
    visualSceneId: 'pjok-motion',
    visualTitle: 'Ilustrasi Lapangan PJOK · Keterampilan Gerak & Sportivitas',
    visualCaption: `Perhatikan lintasan gerak, arah lemparan/operan, dan matras aman pada materi "${topic}".`,
    visualLabels: ['Pemanasan Aman', 'Koordinasi Gerak', 'Sportif & Kompak'],
  };
}

export function mergeMediaPembelajaran(
  selectedMedia?: string[],
  customMediaList?: string[],
  customMediaDraft?: string
): string[] {
  const baseList =
    selectedMedia !== undefined ? selectedMedia : [...DEFAULT_MEDIA_PEMBELAJARAN_LABELS];
  const draftItems = (customMediaDraft ?? '')
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const combined = [...baseList, ...(customMediaList ?? []), ...draftItems]
    .map((item) => item.trim())
    .filter(Boolean);

  const unique: string[] = [];
  const seen = new Set<string>();
  for (const item of combined) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}

function buildAdaptiveLkpd(params: {
  subject: ModulSubjectMeta;
  elemen: string;
  topic: string;
  grade: SdGradeRoman;
  faseLabel: string;
  semester: SemesterLabel;
  mediaList: string[];
  extraNote?: string;
}): GeneratedLkpd {
  const { subject, elemen, topic, grade, faseLabel, semester, mediaList, extraNote } = params;
  const el = elemen.toLowerCase();
  const alatDanBahan =
    mediaList.length > 0
      ? mediaList
      : [
          `Buku Siswa ${subject.shortName} Kelas ${grade}`,
          `Alat peraga & bahan eksplorasi materi "${topic}"`,
          'Alat tulis, pensil warna/spidol, dan penggaris',
        ];

  let tableTitle = `Tabel Aktivitas Pengamatan · ${elemen}`;
  let tableHeaders = ['No', 'Hal yang Diamati / Aspek', 'Hasil Pengamatan / Temuan', 'Kesimpulan Singkat'];
  let tableSampleRows = [
    ['1', `Ciri utama "${topic}"`, '........................................', '........................................'],
    ['2', 'Contoh nyata di sekitar kelas/rumah', '........................................', '........................................'],
    ['3', 'Manfaat / Penerapan dalam keseharian', '........................................', '........................................'],
  ];
  let tugasSiswa = [
    `Langkah 1 (Amati & Catat): Gunakan media belajar untuk mengamati konsep inti "${topic}" pada elemen ${elemen}.`,
    `Langkah 2 (Diskusi Kelompok): Lengkapi tabel aktivitas di atas bersama teman kelompokmu dengan jujur dan teliti.`,
    `Langkah 3 (Presentasi Karya): Sajikan temuan kelompok tentang "${topic}" di depan kelas dan beri tanggapan santun.`,
  ];
  let soalLatihan = [
    `1. Jelaskan dengan bahasamu sendiri apa yang dimaksud dengan "${topic}"!`,
    `2. Sebutkan 2 contoh penerapan "${topic}" yang sering kamu jumpai di sekolah atau rumah!`,
    `3. Mengapa mempelajari elemen ${elemen} pada topik "${topic}" bermanfaat bagi kehidupan kita?`,
  ];

  if (subject.id === 'ipas') {
    if (el.includes('keterampilan')) {
      tableTitle = `Lembar Penyelidikan Ilmiah (${elemen})`;
      tableHeaders = ['Tahap Penyelidikan', 'Rencana / Dugaan Awal', 'Data Hasil Percobaan', 'Analisis Kelompok'];
      tableSampleRows = [
        ['1. Mengamati & Memprediksi', `Dugaan awal tentang ${topic}:`, '........................................', '........................................'],
        ['2. Uji Coba / Praktik', 'Langkah percobaan yang dilakukan:', '........................................', '........................................'],
        ['3. Menyimpulkan', 'Hubungan hasil dengan dugaan:', '........................................', '........................................'],
      ];
      tugasSiswa = [
        `Misi 1 (Rumuskan Dugaan): Tuliskan prediksi kelompokmu sebelum memulai percobaan "${topic}".`,
        `Misi 2 (Lakukan Penyelidikan): Catat setiap perubahan atau hasil pengukuran selama eksperimen berlangsung.`,
        `Misi 3 (Komunikasikan): Bandingkan hasil percobaanmu dengan dugaan awal lalu presentasikan kesimpulannya.`,
      ];
      soalLatihan = [
        `1. Alat atau bahan apa yang paling berperan saat menyelidiki "${topic}"? Jelaskan alasannya!`,
        `2. Apakah hasil percobaan kelompokmu sesuai dengan prediksi awal? Ceritakan buktinya!`,
        `3. Bagaimana cara menjaga keselamatan dan ketelitian saat mempraktikkan "${topic}"?`,
      ];
    } else {
      tableTitle = `Tabel Eksplorasi Sains & Sosial (${elemen})`;
      tableHeaders = ['No', 'Komponen / Fenomena', 'Ciri & Fungsi yang Diamati', 'Kaitan dengan Lingkungan'];
      tableSampleRows = [
        ['1', `Bagian/unsur 1 pada ${topic}`, '........................................', '........................................'],
        ['2', `Bagian/unsur 2 pada ${topic}`, '........................................', '........................................'],
        ['3', 'Dampak jika tidak dijaga/dilestarikan', '........................................', '........................................'],
      ];
      tugasSiswa = [
        `Misi 1 (Identifikasi): Temukan 3 komponen atau fakta penting tentang "${topic}" dari bahan bacaan & media kelas.`,
        `Misi 2 (Hubungkan): Analisis bagaimana "${topic}" memengaruhi kehidupan manusia dan kelestarian alam.`,
        `Misi 3 (Aksi Nyata): Gambarlah peta konsep atau poster ajakan pelestarian terkait "${topic}".`,
      ];
      soalLatihan = [
        `1. Sebutkan minimal 2 unsur utama yang membentuk "${topic}" beserta fungsinya!`,
        `2. Apa yang terjadi di lingkungan sekitar jika keseimbangan terkait "${topic}" terganggu?`,
        `3. Tuliskan 2 kebiasaan positif yang dapat kamu lakukan di kelas/rumah terkait "${topic}"!`,
      ];
    }
  } else if (subject.id === 'matematika') {
    if (el.includes('geometri')) {
      tableTitle = `Tabel Eksplorasi Bangun & Bentuk (${elemen})`;
      tableHeaders = ['Nama Bangun / Objek', 'Banyak Sisi', 'Banyak Rusuk / Sudut', 'Contoh Benda Nyata'];
      tableSampleRows = [
        ['1. ..............................', '.........', '.........', '........................................'],
        ['2. ..............................', '.........', '.........', '........................................'],
        ['3. ..............................', '.........', '.........', '........................................'],
      ];
      tugasSiswa = [
        `Misi 1 (Amati Model): Raba dan hitung sisi, rusuk, serta sudut benda atau jaring-jaring pada materi "${topic}".`,
        `Misi 2 (Konstruksi): Gambar atau lipat jaring-jaring bangun terkait "${topic}" secara rapi di kotak yang tersedia.`,
        `Misi 3 (Temukan di Kelas): Catat 3 benda nyata di ruang kelas yang berbentuk sesuai materi "${topic}".`,
      ];
      soalLatihan = [
        `1. Sebutkan ciri khas bangun yang dipelajari pada "${topic}" berdasarkan sisi dan titik sudutnya!`,
        `2. Gambarkan satu bentuk sketsa/jaring-jaring sederhana yang berkaitan dengan "${topic}"!`,
        `3. Apa perbedaan utama antara dua bangun yang kamu amati pada kegiatan kelompok tadi?`,
      ];
    } else if (el.includes('pengukuran')) {
      tableTitle = `Tabel Catatan Pengukuran Konkret (${elemen})`;
      tableHeaders = ['Nama Benda yang Diukur', 'Alat Ukur Dipakai', 'Hasil Pengukuran + Satuan', 'Konversi / Selisih'];
      tableSampleRows = [
        ['1. Buku tulis / meja belajar', '.........................', '.........................', '.........................'],
        ['2. Benda pilihan kelompok', '.........................', '.........................', '.........................'],
        ['3. ..............................', '.........................', '.........................', '.........................'],
      ];
      tugasSiswa = [
        `Misi 1 (Pilih Alat Ukur): Tentukan alat ukur baku yang tepat untuk materi "${topic}".`,
        `Misi 2 (Ukur Bersama): Lakukan pengukuran nyata terhadap 3 benda di kelas dan tuliskan satuannya secara lengkap.`,
        `Misi 3 (Hitung & Bandingkan): Hitung selisih atau total hasil pengukuran sesuai soal cerita "${topic}".`,
      ];
      soalLatihan = [
        `1. Mengapa kita perlu menggunakan satuan baku yang tepat saat mengukur pada materi "${topic}"?`,
        `2. Jika ukuran benda A sebesar 24 satuan dan benda B sebesar 16 satuan, berapa selisih keduanya?`,
        `3. Selesaikan satu soal cerita kontekstual yang berkaitan dengan "${topic}"!`,
      ];
    } else if (el.includes('data')) {
      tableTitle = `Tabel Pengumpulan & Pengolahan Data (${elemen})`;
      tableHeaders = ['Kategori / Pilihan', 'Turus (Tally)', 'Frekuensi (Jumlah)', 'Keterangan'];
      tableSampleRows = [
        ['Kategori 1', '.........', '.........', '........................................'],
        ['Kategori 2', '.........', '.........', '........................................'],
        ['Kategori 3', '.........', '.........', '........................................'],
      ];
      tugasSiswa = [
        `Misi 1 (Kumpulkan Data): Lakukan survei singkat atau percobaan kelas untuk materi "${topic}".`,
        `Misi 2 (Sajikan Data): Pindahkan hasil turus ke tabel frekuensi lalu buat diagram/skala peluangnya.`,
        `Misi 3 (Tafsirkan): Tentukan kategori terbanyak, paling sedikit, dan kesimpulan data kelompokmu.`,
      ];
      soalLatihan = [
        `1. Dari data kelompokmu tentang "${topic}", nilai atau kategori mana yang paling sering muncul?`,
        `2. Berapa selisih jumlah antara kategori tertinggi dan kategori terendah?`,
        `3. Jelaskan mengapa penyajian diagram/tabel memudahkan orang membaca informasi "${topic}"!`,
      ];
    } else {
      tableTitle = `Lembar Latihan Pemecahan Masalah (${elemen})`;
      tableHeaders = ['No', 'Diketahui (Informasi Soal)', 'Langkah / Kalimat Matematika', 'Jawaban Akhir & Satuan'];
      tableSampleRows = [
        ['1', '........................................', '........................................', '.........................'],
        ['2', '........................................', '........................................', '.........................'],
        ['3', '........................................', '........................................', '.........................'],
      ];
      tugasSiswa = [
        `Misi 1 (Eksplorasi Konkret): Gunakan benda peraga atau gambar visual untuk memodelkan konsep "${topic}".`,
        `Misi 2 (Pecahkan Masalah): Tuliskan diketahui, ditanya, dan kalimat matematika runtut pada tabel kerja.`,
        `Misi 3 (Cek Ulang): Periksa kembali ketepatan perhitungan bersama pasangan belajarmu.`,
      ];
      soalLatihan = [
        `1. Tuliskan satu contoh kalimat matematika yang sesuai dengan konsep "${topic}"!`,
        `2. Selesaikan soal kontekstual: Seorang siswa berlatih "${topic}" dalam 2 kelompok sama banyak. Bagaimana langkah hitungnya?`,
        `3. Buatlah 1 soal cerita kreatif bertema "${topic}" untuk ditukarkan dengan teman sebangkumu!`,
      ];
    }
  } else if (subject.id === 'bahasa-indonesia') {
    tableTitle = `Lembar Aktivitas Literasi (${elemen})`;
    tableHeaders = ['Aspek Kebahasaan / Teks', 'Temuan dari Teks / Audio', 'Tanggapan / Gagasan Kelompok'];
    tableSampleRows = [
      ['1. Informasi Kunci / Ide Pokok', '........................................', '........................................'],
      ['2. Kosakata Baru / Kalimat Efektif', '........................................', '........................................'],
      ['3. Pesan Moral / Kesimpulan Teks', '........................................', '........................................'],
    ];
    tugasSiswa = [
      `Misi 1 (Simak/Baca Cermat): Pahami teks atau tayangan bertema "${topic}" dan garis bawahi kata/informasi penting.`,
      `Misi 2 (Analisis Unsur Bahasa): Catat ide pokok, tokoh, atau kaidah EYD sesuai elemen ${elemen}.`,
      `Misi 3 (Berkarya): Susun paragraf/dialog/presentasi singkat mengenai "${topic}" dengan bahasa Indonesia yang santun.`,
    ];
    soalLatihan = [
      `1. Apa gagasan utama atau pesan penting yang kamu temukan dari kegiatan "${topic}"?`,
      `2. Buatlah 2 kalimat efektif menggunakan tanda baca dan huruf kapital yang benar bertema "${topic}"!`,
      `3. Bagaimana caramu menyampaikan pendapat atau cerita kepada teman agar mudah dipahami?`,
    ];
  } else if (subject.id === 'pancasila') {
    tableTitle = `Lembar Studi Kasus Karakter & Kewargaan (${elemen})`;
    tableHeaders = ['Situasi Nyata di Sekolah/Rumah', 'Nilai Pancasila / Aturan Terkait', 'Sikap Teladan yang Dipilih'];
    tableSampleRows = [
      ['1. Saat berdiskusi / bermain bersama teman', '........................................', '........................................'],
      ['2. Saat melihat perbedaan kebiasaan/budaya', '........................................', '........................................'],
      ['3. Saat menjaga ketertiban & fasilitas bersama', '........................................', '........................................'],
    ];
    tugasSiswa = [
      `Misi 1 (Telaah Kasus): Diskusikan contoh sikap baik dan kurang tepat berkaitan dengan "${topic}" (Elemen ${elemen}).`,
      `Misi 2 (Bermain Peran): Peragakan singkat cara bermusyawarah, menghormati perbedaan, atau menjaga persatuan.`,
      `Misi 3 (Komitmen Kelas): Tuliskan 2 janji aksi nyata pengamalan "${topic}" di lingkungan sekolah.`,
    ];
    soalLatihan = [
      `1. Mengapa sikap yang sesuai dengan "${topic}" penting untuk menjaga kerukunan di sekolah?`,
      `2. Berikan 2 contoh perilaku sehari-hari yang mencerminkan elemen ${elemen}!`,
      `3. Apa yang akan kamu lakukan jika melihat teman mengalami kesulitan atau perbedaan pendapat di kelas?`,
    ];
  } else if (subject.id === 'seni-budaya') {
    tableTitle = `Lembar Rancangan Karya Kreatif (${elemen})`;
    tableHeaders = ['Komponen Berkarya', 'Rencana Desain Kelompok', 'Catatan Refleksi Keindahan'];
    tableSampleRows = [
      ['1. Ide / Tema & Motif Utama', '........................................', '........................................'],
      ['2. Paduan Warna / Unsur Garis / Irama', '........................................', '........................................'],
      ['3. Bahan Utama & Bahan Ramah Alam', '........................................', '........................................'],
    ];
    tugasSiswa = [
      `Misi 1 (Mengamati & Merancang): Amati contoh karya terkait "${topic}" lalu buat sketsa/rancangan awal.`,
      `Misi 2 (Berkarya Artistik): Wujudkan karya "${topic}" dengan rapi, paduan warna harmonis, dan menjaga kebersihan meja.`,
      `Misi 3 (Gallery Walk): Berikan apresiasi bintang dan komentar positif pada hasil karya teman kelompok lain.`,
    ];
    soalLatihan = [
      `1. Unsur seni apa (garis, warna, tekstur, atau irama) yang paling menonjol pada karya "${topic}" buatanmu?`,
      `2. Bahan apa saja yang kamu pilih dan mengapa bahan tersebut cocok digunakan?`,
      `3. Hal apa yang paling kamu banggakan dari karyamu hari ini, dan apa yang ingin diperbaiki nanti?`,
    ];
  } else {
    // PJOK
    tableTitle = `Lembar Praktik Gerak & Kebugaran (${elemen})`;
    tableHeaders = ['Tahap Aktivitas', 'Target Gerak / Kesehatan', 'Hasil Praktik (Ya / Perlu Latihan)', 'Catatan Teman/Guru'];
    tableSampleRows = [
      ['1. Pemanasan & Posisi Awal', 'Sendi siap & sikap tubuh aman', '[  ] Ya   [  ] Perlu Latihan', '........................'],
      ['2. Gerak Inti / Kerja Sama Tim', `Praktik "${topic}"`, '[  ] Ya   [  ] Perlu Latihan', '........................'],
      ['3. Pendinginan & Sportivitas', 'Jujur, tertib, saling menyemangati', '[  ] Ya   [  ] Perlu Latihan', '........................'],
    ];
    tugasSiswa = [
      `Misi 1 (Pemanasan Aman): Lakukan peregangan dinamis sebelum mempraktikkan "${topic}".`,
      `Misi 2 (Praktik Berpasangan): Lakukan variasi gerakan atau permainan "${topic}" secara sportif dan kompak.`,
      `Misi 3 (Evaluasi Diri): Centang ketercapaian gerak pada tabel di atas dan tuliskan manfaat sehatnya.`,
    ];
    soalLatihan = [
      `1. Bagaimana sikap tubuh atau teknik aman yang harus diperhatikan saat melakukan "${topic}"?`,
      `2. Mengapa sportivitas dan kerja sama kelompok penting dalam aktivitas PJOK?`,
      `3. Manfaat kebugaran atau kesehatan apa yang kamu rasakan setelah berlatih "${topic}"?`,
    ];
  }

  const visualMeta = inferLkpdVisualMeta(subject.id, elemen, topic);
  const posterBundle = buildAdaptivePosterBundle({
    subjectId: subject.id,
    subjectShortName: subject.shortName,
    visualSceneId: visualMeta.visualSceneId,
    elemen,
    topic,
    grade,
    semester,
  });

  return {
    judul: `LEMBAR KERJA PESERTA DIDIK (LKPD) — ${subject.shortName.toUpperCase()}`,
    subjudul: `Elemen: ${elemen} · Materi: ${topic}`,
    visualSceneId: visualMeta.visualSceneId,
    visualTitle: visualMeta.visualTitle,
    visualCaption: visualMeta.visualCaption,
    visualLabels: visualMeta.visualLabels,
    poster: posterBundle.lkpdPoster,
    tujuanKegiatan: `Melalui pengamatan media belajar dan kerja sama kelompok, peserta didik Kelas ${grade} (${faseLabel}, Semester ${semester}) mampu mengeksplorasi dan menyajikan pemahaman tentang "${topic}" pada elemen ${elemen}.`,
    alatDanBahan,
    petunjuk: [
      'Tuliskan nama anggota kelompok, kelas, dan tanggal kegiatan dengan rapi.',
      `Amati gambar stimulus dan media pembelajaran yang tertera lalu pahami langkah kerja "${topic}".`,
      'Berdiskusilah secara santun, catat hasil temuan pada tabel aktivitas, lalu kerjakan latihan pemahaman.',
    ],
    tableTitle,
    tableHeaders,
    tableSampleRows,
    tugasSiswa,
    soalLatihan,
    catatanGuru:
      extraNote?.trim() ||
      `LKPD disesuaikan otomatis untuk Kelas ${grade} (${faseLabel}) Semester ${semester} · Elemen ${elemen}.`,
  };
}

export function buildModulAjarDocument(rawInput: ModulAjarInput): GeneratedModulAjar {
  const subject = getSubjectMeta(rawInput.subjectId);
  const documentType: ModulFormatId = rawInput.documentType ?? 'modul-deep-learning';
  const formatMeta = getFormatMeta(documentType);
  const cleanTopic = rawInput.topic.trim() || 'Pembelajaran Kontekstual Sekolah Dasar';
  const fase = resolveFaseFromGrade(rawInput.grade);
  const matchingPreset =
    TOPIC_PRESETS.find(
      (p) => p.subjectId === rawInput.subjectId && p.topic.toLowerCase() === cleanTopic.toLowerCase()
    ) ??
    TOPIC_PRESETS.find(
      (p) =>
        p.subjectId === rawInput.subjectId &&
        p.grade === rawInput.grade &&
        p.semester === rawInput.semester &&
        p.topic.toLowerCase().includes(cleanTopic.toLowerCase())
    );

  const mediaPembelajaran = mergeMediaPembelajaran(
    rawInput.selectedMedia,
    rawInput.customMediaList,
    rawInput.customMediaDraft
  );

  const cleanInput: ModulAjarInput = {
    ...rawInput,
    documentType,
    topic: cleanTopic,
    elemen:
      rawInput.elemen?.trim() ||
      matchingPreset?.elemen ||
      getElementsForSubject(rawInput.subjectId)[0]?.name ||
      `${subject.shortName} · Materi Inti Fase ${fase}`,
    penyusun: rawInput.penyusun.trim() || 'Nama Anda',
    sekolah: rawInput.sekolah.trim() || 'SD tempat Anda Mengajar/Praktik',
    tahunPelajaran: rawInput.tahunPelajaran.trim() || 'Tahun Ajaran saat Ini',
    alokasiWaktu: rawInput.alokasiWaktu.trim() || subject.defaultAlokasi,
  };

  const gradeLabel = getGradeLabelWithRoman(cleanInput.grade);
  const gradeAndFaseText = `${gradeLabel} / Fase ${fase}`;
  const topicIconKind = inferTopicIconKind(cleanInput.subjectId, cleanTopic);

  const defaultProfilPancasila =
    cleanInput.subjectId === 'pancasila'
      ? [
          'Beriman, Bertakwa kepada Tuhan Yang Maha Esa, dan Berakhlak Mulia',
          'Berkebinekaan Global',
          'Bergotong Royong',
          'Bernalar Kritis',
        ]
      : cleanInput.subjectId === 'seni-budaya'
        ? ['Kreatif', 'Berkebinekaan Global', 'Mandiri', 'Bergotong Royong']
        : [...DEFAULT_PROFIL_PANCASILA_LABELS];

  const profilPancasila =
    rawInput.selectedProfilPancasila !== undefined
      ? rawInput.selectedProfilPancasila.filter((d) => d.trim().length > 0)
      : defaultProfilPancasila;

  const capaianPembelajaran =
    matchingPreset?.cpSnippet ??
    `Pada akhir Fase ${fase}, peserta didik pada elemen ${cleanInput.elemen} mampu memahami konsep kunci "${cleanTopic}" dalam mata pelajaran ${subject.name}, menghubungkannya dengan situasi nyata di lingkungan sekitar, serta mengomunikasikan temuan secara percaya diri dan kolaboratif.`;

  const kompetensiAwal = `Peserta didik kelas ${cleanInput.grade} (Semester ${cleanInput.semester}) telah mengenal pengalaman keseharian yang berkaitan dengan ${cleanTopic} dan siap mengeksplorasi pemahaman pada elemen ${cleanInput.elemen}.`;

  const tujuanPembelajaran =
    documentType === 'rpp'
      ? [
          `Setelah mengamati media pembelajaran, peserta didik mampu menjelaskan konsep dasar "${cleanTopic}" dengan benar.`,
          `Melalui kerja kelompok model ${cleanInput.modelPembelajaran}, peserta didik mampu menyelesaikan persoalan kontekstual terkait "${cleanTopic}" secara tepat dan runtut.`,
        ]
      : documentType === 'modul-kurmer'
        ? [
            `Melalui pengamatan dan tanya jawab pemantik, peserta didik mampu menguraikan konsep "${cleanTopic}" pada elemen ${cleanInput.elemen} dengan tepat.`,
            `Melalui diskusi kelompok model ${cleanInput.modelPembelajaran} dan LKPD berdiferensiasi, peserta didik mampu menerapkan konsep "${cleanTopic}" dalam konteks kehidupan nyata.`,
            `Melalui presentasi kelas, peserta didik mampu mengomunikasikan hasil kerja dengan sikap mandiri dan gotong royong.`,
          ]
        : [
            `Melalui kegiatan pengamatan dan pemantik visual (Mindful), peserta didik mampu mengidentifikasi konsep dasar ${cleanTopic} dengan tepat.`,
            `Melalui diskusi kelompok model ${cleanInput.modelPembelajaran} (Meaningful), peserta didik mampu menganalisis penerapan ${cleanTopic} dalam kehidupan sehari-hari secara runtut.`,
            `Melalui aktivitas proyek/permainan kelas (Joyful), peserta didik mampu menyajikan hasil karya atau kesimpulan mengenai ${cleanTopic} dengan percaya diri.`,
          ];

  const pemahamanBermakna = `Mempelajari ${cleanTopic} (Elemen ${cleanInput.elemen}) membantu peserta didik memahami keterkaitan ilmu ${subject.shortName} dengan kehidupan nyata agar mampu berpikir kritis, peduli lingkungan/sesama, serta terampil memecahkan masalah sehari-hari.`;

  const pertanyaanPemantik = [
    `Pernahkah kalian menemui peristiwa atau contoh nyata tentang "${cleanTopic}" di sekitar rumah atau sekolah?`,
    `Mengapa kita perlu memahami dan menerapkan konsep "${cleanTopic}" dengan baik dalam keseharian?`,
    `Bagaimana cara kita membuktikan atau mempraktikkan "${cleanTopic}" bersama teman satu kelompok?`,
  ];

  const saranaPrasarana =
    mediaPembelajaran.length > 0
      ? mediaPembelajaran
      : [
          `Buku Guru & Buku Siswa Kurikulum Merdeka (${subject.shortName} Kelas ${cleanInput.grade})`,
          `Media visual / alat peraga kontekstual topik "${cleanTopic}"`,
          'LKPD Full-Color (Lembar Kerja Peserta Didik) dan alat tulis',
        ];

  const steps: LearningStepItem[] =
    documentType === 'rpp'
      ? [
          {
            phase: 'Pendahuluan',
            duration: '10 Menit',
            badgeColorHex: subject.palette.primaryHex,
            bgTintHex: '#EFF6FF',
            activities: [
              'Guru memberi salam, mengajak berdoa, memeriksa kehadiran peserta didik, dan melakukan ice breaking singkat.',
              `Apersepsi: Mengaitkan materi sebelumnya dengan topik "${cleanTopic}" serta menyampaikan tujuan pembelajaran hari ini.`,
            ],
          },
          {
            phase: `Kegiatan Inti (${cleanInput.modelPembelajaran})`,
            duration: '50 Menit',
            badgeColorHex: '#0284C7',
            bgTintHex: '#E0F2FE',
            activities: [
              `Eksplorasi: Peserta didik mengamati demonstrasi / bacaan pemantik tentang "${cleanTopic}" (Elemen ${cleanInput.elemen}).`,
              `Elaborasi: Peserta didik berdiskusi kelompok menyelesaikan lembar latihan/LKPD terarah terkait "${cleanTopic}".`,
              'Konfirmasi: Perwakilan kelompok memaparkan hasil kerja, guru memberikan penguatan konsep inti dan umpan balik langsung.',
            ],
          },
          {
            phase: 'Penutup',
            duration: '10 Menit',
            badgeColorHex: '#6D28D9',
            bgTintHex: '#F3E8FF',
            activities: [
              `Guru bersama peserta didik menyimpulkan materi "${cleanTopic}" dan mengerjakan evaluasi tertulis singkat (3–5 soal).`,
              'Pemberian pesan tindak lanjut, apresiasi keaktifan siswa, dan doa penutup.',
            ],
          },
        ]
      : documentType === 'modul-kurmer'
        ? [
            {
              phase: 'Kegiatan Pendahuluan',
              duration: '10 Menit',
              badgeColorHex: subject.palette.primaryHex,
              bgTintHex: '#EFF6FF',
              activities: [
                'Salam pembuka, doa bersama, cek kehadiran, dan asesmen diagnostik nonkognitif kesiapan siswa.',
                `Apersepsi & Pertanyaan Pemantik: Menggali pengalaman awal siswa tentang "${cleanTopic}" (Elemen ${cleanInput.elemen}).`,
                'Menyampaikan tujuan pembelajaran, dimensi Profil Pelajar Pancasila yang dilatih, dan alur kegiatan.',
              ],
            },
            {
              phase: `Kegiatan Inti · Orientasi & Eksplorasi`,
              duration: '20 Menit',
              badgeColorHex: '#0284C7',
              bgTintHex: '#E0F2FE',
              activities: [
                `Peserta didik mengamati media konkret/tayangan kontekstual seputar "${cleanTopic}".`,
                `Diferensiasi Konten: Siswa diberi pilihan sumber belajar visual, bacaan, atau benda konkret sesuai gaya belajar.`,
                'Tanya jawab terbimbing untuk memetakan masalah utama yang akan dipecahkan kelompok.',
              ],
            },
            {
              phase: `Kegiatan Inti · Kolaborasi (${cleanInput.modelPembelajaran})`,
              duration: '30 Menit',
              badgeColorHex: '#15803D',
              bgTintHex: '#DCFCE7',
              activities: [
                `Peserta didik berkolaborasi mengerjakan LKPD Kurikulum Merdeka mengenai "${cleanTopic}".`,
                'Guru memfasilitasi pendampingan kelompok serta memastikan seluruh anggota berperan aktif.',
                'Presentasi hasil karya kelompok dan tanggapan konstruktif antarkelompok.',
              ],
            },
            {
              phase: 'Kegiatan Penutup (Refleksi & Tindak Lanjut)',
              duration: '10 Menit',
              badgeColorHex: '#6D28D9',
              bgTintHex: '#F3E8FF',
              activities: [
                `Menyusun rangkuman bersama tentang "${cleanTopic}" dan mengerjakan kuis formatif singkat.`,
                'Program Pengayaan bagi peserta didik melampaui capaian & Remedial terbimbing bagi yang memerlukan.',
                'Refleksi pembelajaran dan salam penutup.',
              ],
            },
          ]
        : [
            {
              phase: 'Pendahuluan',
              duration: '10 Menit',
              badgeColorHex: subject.palette.primaryHex,
              bgTintHex: '#EFF6FF',
              activities: [
                'Guru membuka kelas dengan salam hangat, doa bersama, dan mengecek kehadiran serta kesiapan belajar peserta didik.',
                'Teknik STOP / pernapasan tenang 1 menit agar fokus peserta didik hadir penuh sebelum memulai pembelajaran.',
                `Apersepsi kontekstual: Guru menayangkan gambar/benda pemantik tentang "${cleanTopic}" lalu menyampaikan tujuan pembelajaran hari ini.`,
              ],
            },
            {
              phase: 'Inti · Mindful',
              duration: '15 Menit',
              badgeColorHex: '#0284C7',
              bgTintHex: '#E0F2FE',
              activities: [
                `Observasi Penuh Kesadaran: Peserta didik mengamati media visual atau fenomena nyata terkait "${cleanTopic}" tanpa tergesa-gesa.`,
                'Siswa menuliskan 2 hal yang sudah diketahui dan 1 rasa ingin tahu pada catatan kecil (Sticky Note / KWL).',
                'Guru membimbing tanya-jawab pemantik untuk mengaktifkan rasa ingin tahu alami siswa.',
              ],
            },
            {
              phase: 'Inti · Meaningful',
              duration: '20 Menit',
              badgeColorHex: '#15803D',
              bgTintHex: '#DCFCE7',
              activities: [
                `Eksplorasi Kolaboratif (${cleanInput.modelPembelajaran}): Peserta didik dibagi ke kelompok heterogen untuk menyelesaikan misi pada LKPD.`,
                `Siswa menghubungkan konsep "${cleanTopic}" dengan persoalan nyata di lingkungan sekolah/rumah serta mencatat bukti pengamatan.`,
                'Guru berkeliling memberikan scaffolding dan umpan balik penguatan kepada tiap kelompok.',
              ],
            },
            {
              phase: 'Inti · Joyful',
              duration: '15 Menit',
              badgeColorHex: '#EA580C',
              bgTintHex: '#FFEDD5',
              activities: [
                `Pameran Karya & Presentasi Gembira: Tiap kelompok menampilkan hasil eksplorasi "${cleanTopic}" melalui galeri berjalan (Gallery Walk) atau permainan kuis singkat.`,
                'Teman sekelas memberikan apresiasi bintang/stiker positif dan tanggapan membangun.',
                'Guru memberikan penguatan konsep inti dan meluruskan miskonsepsi secara ramah.',
              ],
            },
            {
              phase: 'Penutup',
              duration: '10 Menit',
              badgeColorHex: '#6D28D9',
              bgTintHex: '#F3E8FF',
              activities: [
                `Peserta didik bersama guru menyimpulkan pembelajaran tentang "${cleanTopic}" menggunakan bahasa sendiri.`,
                'Refleksi perasaan (emotikon senang/paham) dan evaluasi singkat 3 soal cek pemahaman.',
                'Guru menyampaikan tindak lanjut di rumah, apresiasi kelas, serta doa penutup.',
              ],
            },
          ];

  const asesmen = {
    diagnostik: `Tanya jawab lisan & kartu pengetahuan awal di awal pelajaran untuk memetakan kesiapan siswa pada elemen ${cleanInput.elemen} topik "${cleanTopic}".`,
    formatif: `Observasi keaktifan diskusi kelompok, ketepatan pengisian LKPD, dan presentasi/unjuk kerja selama kegiatan belajar.`,
    sumatif: `Latihan tertulis 5 butir soal uraian/pilihan ganda kontekstual dan produk proyek mini topik "${cleanTopic}" di akhir pertemuan.`,
  };

  const rubrik: RubricRow[] = [
    {
      aspek: `Pemahaman Konsep (${cleanTopic})`,
      perluBimbingan: 'Belum mampu menyebutkan ciri/konsep utama dengan tepat.',
      cukup: 'Mampu menyebutkan sebagian konsep dasar dengan arahan guru.',
      baik: 'Mampu menjelaskan konsep dengan benar dan memberi 1 contoh nyata.',
      sangatBaik: 'Mampu menganalisis konsep secara utuh dan memberi beragam contoh kontekstual.',
    },
    {
      aspek: 'Kerja Sama & Komunikasi (Gotong Royong)',
      perluBimbingan: 'Cenderung pasif dan belum terlibat dalam tugas kelompok.',
      cukup: 'Mau membantu kelompok saat diminta oleh guru/teman.',
      baik: 'Aktif berdiskusi, berbagi peran, dan menghargai pendapat teman.',
      sangatBaik: 'Menjadi penggerak kolaborasi kelompok dan mempresentasikan hasil dengan jelas.',
    },
    {
      aspek: 'Kreativitas & Penyelesaian LKPD',
      perluBimbingan: 'LKPD belum selesai dan kurang rapi.',
      cukup: 'LKPD selesai sebagian dengan jawaban masih umum.',
      baik: 'LKPD terisi lengkap, runtut, dan menarik.',
      sangatBaik: 'LKPD terisi lengkap, sangat kreatif, penuh warna, dan melampaui ekspektasi.',
    },
  ];

  const lkpd = buildAdaptiveLkpd({
    subject,
    elemen: cleanInput.elemen ?? subject.shortName,
    topic: cleanTopic,
    grade: cleanInput.grade,
    faseLabel: `Fase ${fase}`,
    semester: cleanInput.semester,
    mediaList: mediaPembelajaran,
    extraNote: rawInput.lkpdExtraNote,
  });

  const refleksiGuru = [
    `Apakah 80% peserta didik telah mencapai tujuan pembelajaran pada materi "${cleanTopic}"?`,
    'Bagian kegiatan mana yang paling membuat siswa antusias dan perlu dipertahankan?',
    'Peserta didik mana yang memerlukan bimbingan remedial atau pengayaan lanjutan?',
  ];

  const refleksiSiswa = [
    `Hal baru apa yang paling seru saya pelajari hari ini tentang "${cleanTopic}"?`,
    'Bagian mana yang sudah saya pahami dengan sangat baik, dan bagian mana yang masih ingin saya tanyakan?',
  ];

  const topicKeywords = cleanTopic
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z0-9-]/g, ''))
    .filter((w) => w.length >= 3);

  const posterBundle = buildAdaptivePosterBundle({
    subjectId: subject.id,
    subjectShortName: subject.shortName,
    visualSceneId: lkpd.visualSceneId,
    elemen: cleanInput.elemen ?? subject.shortName,
    topic: cleanTopic,
    grade: cleanInput.grade,
    semester: cleanInput.semester,
  });

  const pengayaanRemedial = {
    pengayaan: `Peserta didik yang telah melampaui ketuntasan belajar pada materi "${cleanTopic}" diberikan tantangan proyek mini: membuat poster ringkasan, soal cerita buatan sendiri, atau menjadi tutor sebaya bagi teman sekelompok.`,
    remedial: `Peserta didik yang masih memerlukan bimbingan diberikan pendampingan kelompok kecil menggunakan media konkret (${saranaPrasarana[0] ?? 'alat peraga kelas'}) dan kartu panduan Flash Card "${posterBundle.flashCardDeck.heroKeyword}" secara bertahap.`,
  };

  const bahanAjar = {
    ringkasanJudul: `Ringkasan Materi Inti · ${cleanTopic}`,
    paragrafInti: [
      `Pada pembelajaran ${subject.name} Kelas ${cleanInput.grade} (${`Fase ${fase}`}) elemen ${cleanInput.elemen}, peserta didik mengeksplorasi "${cleanTopic}". Konsep utama yang dipelajari membantu siswa memahami cara kerja pengetahuan di sekitar lingkungan rumah dan sekolah secara langsung.`,
      `Melalui penggunaan media belajar (${saranaPrasarana.slice(0, 3).join(', ')}) serta pendekatan ${cleanInput.modelPembelajaran}, peserta didik menghubungkan konsep "${cleanTopic}" dengan contoh nyata untuk melatih ${profilPancasila.slice(0, 3).join(', ')}.`,
    ],
    poinKunci: posterBundle.flashCardDeck.cards
      .slice(0, 4)
      .map((card) => `${card.title}: ${card.description}`),
  };

  const glosarium: Array<{ istilah: string; arti: string }> = [
    {
      istilah: cleanInput.elemen ?? subject.shortName,
      arti: `Lingkup kemampuan inti pada mata pelajaran ${subject.shortName} Kurikulum Merdeka untuk Fase ${fase}.`,
    },
    {
      istilah: cleanTopic,
      arti: `Topik bahasan utama pertemuan Kelas ${cleanInput.grade} Semester ${cleanInput.semester}.`,
    },
    {
      istilah: cleanInput.modelPembelajaran,
      arti: `Sintaks pembelajaran aktif yang memfasilitasi siswa mengamati, berdiskusi, dan menyimpulkan sendiri.`,
    },
    {
      istilah: lkpd.poster.heroKeyword,
      arti: `Kata kunci konsep eksplorasi siswa pada Lembar Kerja Peserta Didik (LKPD) dan Flash Card.`,
    },
  ];

  const daftarPustaka = [
    `Kemendikbudristek / BSKAP. (2025). Keputusan Kepala BSKAP tentang Capaian Pembelajaran Pendidikan Dasar (Fase ${fase} · ${subject.name}). Jakarta: Kementerian Pendidikan Dasar dan Menengah.`,
    `Tim Penulis Buku Kurikulum Merdeka. (2024). Buku Panduan Guru dan Buku Siswa ${subject.name} SD/MI Kelas ${cleanInput.grade}. Jakarta: Pusat Perbukuan.`,
    `Universitas Terbuka. Buku Materi Pokok (BMP) Program Studi S1 PGSD FKIP UT terkait Pendidikan ${subject.shortName} di SD. Tangerang Selatan: Universitas Terbuka.`,
  ];

  return {
    documentType,
    formatMeta,
    input: cleanInput,
    subject,
    fase,
    faseLabel: `Fase ${fase}`,
    gradeAndFaseText,
    topicKeywords,
    topicIconKind,
    profilPancasila,
    mediaPembelajaran,
    kompetensiAwal,
    capaianPembelajaran,
    tujuanPembelajaran,
    pemahamanBermakna,
    pertanyaanPemantik,
    saranaPrasarana,
    steps,
    asesmen,
    rubrik,
    lkpd,
    flashCards: posterBundle.flashCardDeck,
    pengayaanRemedial,
    bahanAjar,
    glosarium,
    daftarPustaka,
    refleksiGuru,
    refleksiSiswa,
  };
}
