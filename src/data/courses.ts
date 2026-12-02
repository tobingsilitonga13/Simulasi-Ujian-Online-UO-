import { CourseCode, CourseInfo, ProdiId, SemesterNumber } from '../types/exam';

export interface SemesterMeta {
  semester: SemesterNumber;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface ProdiMeta {
  id: ProdiId;
  shortName: string;
  fullName: string;
  semesterRangeLabel: string;
  courseSummary: string;
}

export const PRODI_LIST: ProdiMeta[] = [
  {
    id: 'PGSD',
    shortName: 'PGSD',
    fullName: 'Pendidikan Guru Sekolah Dasar (PGSD)',
    semesterRangeLabel: 'Semester 1 – 7',
    courseSummary: '38 MK (35 Ujian · 3 Praktik)',
  },
  {
    id: 'PAI',
    shortName: 'PAI',
    fullName: 'Pendidikan Agama Islam (PAI)',
    semesterRangeLabel: 'Semester 1',
    courseSummary: '7 MK (6 Ujian · 1 Praktik)',
  },
  {
    id: 'KEARSIPAN',
    shortName: 'Kearsipan',
    fullName: 'Kearsipan (D-IV / Sarjana Terapan)',
    semesterRangeLabel: 'Semester 1 – 8',
    courseSummary: '52 MK (50 Tuton · 2 Praktik)',
  },
];

export const SEMESTERS: SemesterMeta[] = [
  {
    semester: 1,
    label: 'Semester 1',
    shortLabel: 'Sem 1',
    summary: '5 MK (1 TTM · 2 Tuton · 2 Berpraktik)',
  },
  {
    semester: 2,
    label: 'Semester 2',
    shortLabel: 'Sem 2',
    summary: '5 MK (2 TTM · 3 Tuton)',
  },
  {
    semester: 3,
    label: 'Semester 3',
    shortLabel: 'Sem 3',
    summary: '5 MK (3 TTM · 2 Tuton)',
  },
  {
    semester: 4,
    label: 'Semester 4',
    shortLabel: 'Sem 4',
    summary: '6 MK (4 TTM · 2 Tuton)',
  },
  {
    semester: 5,
    label: 'Semester 5',
    shortLabel: 'Sem 5',
    summary: '6 MK (4 TTM · 2 Tuton)',
  },
  {
    semester: 6,
    label: 'Semester 6',
    shortLabel: 'Sem 6',
    summary: '5 MK (3 TTM · 1 Tuton · 1 Praktik)',
  },
  {
    semester: 7,
    label: 'Semester 7',
    shortLabel: 'Sem 7',
    summary: '6 MK (3 TTM · 1 Berpraktik · 2 Praktik)',
  },
];

export const COURSES: Record<CourseCode, CourseInfo> = {
  // ===== SEMESTER 1 =====
  MKWN4109: {
    code: 'MKWN4109',
    semester: 1,
    title: 'Pendidikan Kewarganegaraan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup wawasan nusantara, ketahanan nasional, identitas nasional, hak dan kewajiban warga negara, demokrasi konstitusional, supremasi hukum dan HAM, otonomi daerah, serta good and clean governance.',
  },
  MKDI4201: {
    code: 'MKDI4201',
    semester: 1,
    title: 'Bahasa Inggris',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup pemahaman teks akademik dan umum berbahasa Inggris (reading comprehension, main idea, inference, reference), tata bahasa terapan (tenses, passive voice, conditionals, modals, clauses), serta kosakata kontekstual.',
  },
  MKWN4101: {
    code: 'MKWN4101',
    semester: 1,
    title: 'Pendidikan Agama Islam',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat ketuhanan dan keimanan, manusia dan agama, sumber hukum Islam (Al-Qur’an, Sunnah, Ijtihad), akhlak mulia, iptek dalam Islam, kerukunan umat beragama, masyarakat madani, serta etika sosial dan politik Islam.',
  },
  SPGK4104: {
    code: 'SPGK4104',
    semester: 1,
    title: 'Pendidikan Olahraga di SD',
    category: 'Berpraktik',
    practiceOrTtmWeight: 60,
    examWeight: 40,
    componentLabel: 'Nilai Praktik',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep pendidikan jasmani SD, gerak dasar lokomotor/nonlokomotor/manipulatif, atletik, senam lantai dan irama, permainan bola besar dan kecil, kebugaran jasmani anak, keselamatan olahraga, serta evaluasi praktik PJOK di SD.',
  },
  SPGK4105: {
    code: 'SPGK4105',
    semester: 1,
    title: 'Literasi Karakter dan Kepramukaan',
    category: 'Berpraktik',
    practiceOrTtmWeight: 60,
    examWeight: 40,
    componentLabel: 'Nilai Praktik',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup konsep literasi karakter di SD, nilai-nilai Profil Pelajar Pancasila, prinsip dasar dan metode kepramukaan, pembinaan Siaga dan Penggalang, kegiatan berkemah, tali-temali/PPGD/navigasi, serta praktik kepramukaan sebagai ekstrakurikuler wajib.',
  },

  // ===== SEMESTER 2 =====
  SPGK4201: {
    code: 'SPGK4201',
    semester: 2,
    title: 'Perkembangan, Kebutuhan, dan Hak Anak di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup konsep pertumbuhan dan perkembangan anak usia SD, kebutuhan fisik/psikososial/kognitif anak, Konvensi Hak Anak dan sekolah ramah anak, perlindungan dari perundungan/kekerasan, serta pemenuhan hak belajar yang aman.',
  },
  SPIK4006: {
    code: 'SPIK4006',
    semester: 2,
    title: 'Filsafat Ilmu',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat filsafat dan pengetahuan ilmiah, ontologi, epistemologi, dan aksiologi ilmu, penalaran deduktif-induktif dan metode ilmiah, struktur teori dan hukum ilmiah, serta etika ilmuwan dan relevansi filsafat ilmu dalam pendidikan.',
  },
  SPIK4004: {
    code: 'SPIK4004',
    semester: 2,
    title: 'Teori Belajar dan Pembelajaran',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup teori belajar behavioristik, kognitif (Piaget, Bruner, Ausubel), pemrosesan informasi, konstruktivistik (Vygotsky/ZPD), humanistik, teori belajar sosial Bandura, taksonomi tujuan belajar, serta penerapannya dalam pembelajaran.',
  },
  SPGK4306: {
    code: 'SPGK4306',
    semester: 2,
    title: 'Pembelajaran Seni Budaya dan Prakarya di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat pendidikan seni di SD, unsur dan prinsip seni rupa dwimatra/trimatra, dasar seni musik dan penciptaan lagu anak, seni tari anak SD, kerajinan/prakarya, apresiasi dan kreasi seni terpadu, serta evaluasi SBdP.',
  },
  SPIK4002: {
    code: 'SPIK4002',
    semester: 2,
    title: 'Perkembangan Peserta Didik',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup prinsip dan hukum perkembangan peserta didik, perkembangan fisik-motorik, perkembangan kognitif dan bahasa, perkembangan sosial-emosional dan moral (Erikson & Kohlberg), karakteristik siswa SD, serta implikasi pedagogisnya.',
  },

  // ===== SEMESTER 3 =====
  MKWN4110: {
    code: 'MKWN4110',
    semester: 3,
    title: 'Pancasila',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup sejarah perumusan Pancasila, Pancasila dalam arus sejarah bangsa, Pancasila sebagai dasar negara, ideologi terbuka, sistem filsafat, sistem etika bangsa, serta dasar nilai pengembangan ilmu pengetahuan.',
  },
  SPGK4101: {
    code: 'SPGK4101',
    semester: 3,
    title: 'Konsep Dasar IPS SD',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat dan struktur disiplin ilmu sosial (sejarah, geografi, ekonomi, sosiologi, antropologi, politik/hukum), interaksi manusia dan lingkungan, perubahan sosial budaya, kegiatan ekonomi dasar, serta pengintegrasian IPS di SD.',
  },
  SPGK4102: {
    code: 'SPGK4102',
    semester: 3,
    title: 'Aritmatika dan Pengolahan Data di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup sistem bilangan bulat, pecahan, desimal, persen, FPB/KPK, rasio dan perbandingan, aritmatika sosial, pengumpulan dan penyajian data (tabel, diagram batang, garis, lingkaran), ukuran pemusatan data, serta strategi pemecahan masalah SD.',
  },
  SPGK4409: {
    code: 'SPGK4409',
    semester: 3,
    title: 'Bahasa dan Sastra Indonesia di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup fonologi, morfologi, sintaksis, dan semantik bahasa Indonesia, keterampilan berbahasa reseptif-produktif, genre teks sastra anak (puisi, cerita anak, drama), apresiasi sastra, serta pemodelan kebahasaan yang efektif di SD.',
  },
  SPIK4005: {
    code: 'SPIK4005',
    semester: 3,
    title: 'Profesi Keguruan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup hakikat profesi pendidik dan kode etik guru, empat kompetensi guru (pedagogik, kepribadian, sosial, profesional), tugas dan peran bimbingan guru di sekolah, supervisi akademik, serta pengembangan keprofesian berkelanjutan (PKB).',
  },

  // ===== SEMESTER 4 =====
  MKDI4202: {
    code: 'MKDI4202',
    semester: 4,
    title: 'Belajar di Era Digital',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup karakteristik pembelajaran abad ke-21, literasi digital dan informasi, sumber belajar terbuka (OER), media sosial dan kolaborasi daring, kewargaan digital (digital citizenship), keamanan siber dasar, serta pembelajaran mandiri berbasis TIK.',
  },
  MKWN4108: {
    code: 'MKWN4108',
    semester: 4,
    title: 'Bahasa Indonesia',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup sejarah dan fungsi bahasa Indonesia, keterampilan membaca intensif-kritis, menyimak aktif, berbicara ilmiah, penyusunan kalimat efektif dan paragraf kohesif, ejaan baku (EYD V), penulisan karya ilmiah, serta penyuntingan teks.',
  },
  SPBI4407: {
    code: 'SPBI4407',
    semester: 4,
    title: 'Teaching English to Young Learners',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup karakteristik pembelajar anak (young learners), prinsip pemerolehan bahasa kedua pada anak, pengajaran listening-speaking melalui lagu/TPR/storytelling, reading-writing permulaan berbahasa Inggris, media visual/permainan, dan asesmen TEYL.',
  },
  SPGK4203: {
    code: 'SPGK4203',
    semester: 4,
    title: 'Pendidikan Kewarganegaraan SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 12',
    description:
      'Mencakup paradigma baru PPKn/PKn SD, pembelajaran nilai moral Pancasila dan UUD NRI 1945, kebinekaan dan persatuan, hak-kewajiban anak, model pembelajaran PKn (VCT, portofolio proyek warga negara/Project Citizen), serta asesmen karakter PKn SD.',
  },
  SPIK4009: {
    code: 'SPIK4009',
    semester: 4,
    title: 'Pengembangan Bahan Ajar',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep dan prinsip penyusunan bahan ajar cetak (modul, LKPD, handout, buku teks) maupun noncetak (audio, video, multimedia interaktif/e-modul), analisis kurikulum/kebutuhan, keterbacaan teks, ilustrasi instruksional, serta uji kelayakan bahan ajar.',
  },
  SPIK4012: {
    code: 'SPIK4012',
    semester: 4,
    title: 'Manajemen Berbasis Sekolah',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep dasar dan pilar MBS (kemandirian, kemitraan, partisipasi, keterbukaan, akuntabilitas), manajemen kurikulum, peserta didik, pendidik, sarpras, pembiayaan (RKAS/BOS), hubungan sekolah-masyarakat, serta evaluasi mutu sekolah efektif.',
  },

  // ===== SEMESTER 5 =====
  FSIK4107: {
    code: 'FSIK4107',
    semester: 5,
    title: 'Psikologi Komunikasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup ruang lingkup psikologi komunikasi, karakteristik manusia komunikan, sistem komunikasi intrapersonal (sensasi, persepsi, memori, berpikir), komunikasi interpersonal, komunikasi kelompok, hingga psikologi komunikator, pesan, dan efek media massa.',
  },
  SPBO4323: {
    code: 'SPBO4323',
    semester: 5,
    title: 'Pendidikan Lingkungan Hidup',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep dasar ekologi dan ekosistem, kependudukan dan daya dukung alam, sumber daya alam dan energi, pencemaran air/udara/tanah, kesehatan lingkungan, etika lingkungan, serta pembangunan berkelanjutan dan pembelajaran LH di sekolah.',
  },
  SPGK4103: {
    code: 'SPGK4103',
    semester: 5,
    title: 'Geometri dan Pengukuran Dasar di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep titik, garis, bidang, sudut, segitiga dan segiempat, lingkaran, simetri dan transformasi geometri, pengukuran panjang, keliling, luas, volume bangun ruang, sudut, waktu, serta strategi pembelajaran geometri dan pengukuran di SD.',
  },
  SPGK4401: {
    code: 'SPGK4401',
    semester: 5,
    title: 'Strategi Pembelajaran Kontemporer di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 12',
    description:
      'Mencakup hakikat strategi pembelajaran aktif dan berpusat pada siswa, pembelajaran berdiferensiasi, konstruktivisme, inkuiri, pembelajaran berbasis masalah (PBL), berbasis proyek (PjBL), kooperatif, literasi-numerasi, serta pengelolaan kelas SD abad ke-21.',
  },
  SPGK4411: {
    code: 'SPGK4411',
    semester: 5,
    title: 'Pembelajaran Tematik Terintegrasi di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup landasan filosofis dan psikologis pembelajaran terpadu/tematik, model-model keterpaduan Fogarty (connected, webbed, integrated), pemetaan KD dan jaring tema, penyusunan RPP/modul ajar tematik, pelaksanaan terpadu, hingga asesmen autentik tematik di SD.',
  },
  SPGK4202: {
    code: 'SPGK4202',
    semester: 5,
    title: 'Konsep Dasar IPA di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 12',
    description:
      'Mencakup ciri dan keanekaragaman makhluk hidup, struktur organ tumbuhan dan manusia, ekosistem dan pelestarian, zat dan perubahannya, gaya dan gerak, pesawat sederhana, energi dan kalor, gelombang bunyi/cahaya, listrik-magnet, serta bumi dan tata surya.',
  },

  // ===== SEMESTER 6 =====
  MKKI4201: {
    code: 'MKKI4201',
    semester: 6,
    title: 'Pengantar Statistika',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep dasar statistika dan skala pengukuran data, penyajian data tabel dan grafik, ukuran pemusatan dan penyebaran data, teori peluang, distribusi binomial dan normal, teknik sampling, pendugaan parameter, serta pengujian hipotesis dan korelasi-regresi.',
  },
  SPDA4401: {
    code: 'SPDA4401',
    semester: 6,
    title: 'Penanganan Anak Berkebutuhan Khusus',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 12',
    description:
      'Mencakup hakikat pendidikan inklusif, identifikasi dan asesmen ABK, strategi penanganan anak dengan hambatan penglihatan, pendengaran, intelektual, fisik-motorik, spektrum autisme, ADHD, kesulitan belajar spesifik (disleksia/diskalkulia), berbakat, serta Program Pembelajaran Individual (PPI).',
  },
  SPGK4304: {
    code: 'SPGK4304',
    semester: 6,
    title: 'Asesmen dalam Pembelajaran SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup konsep pengukuran, asesmen, dan evaluasi (assessment of/for/as learning), penyusunan kisi-kisi dan instrumen tes objektif/uraian HOTS, asesmen kinerja, proyek, dan portofolio, analisis validitas, reliabilitas, daya pembeda, serta pengolahan dan tindak lanjut hasil asesmen.',
  },
  SPTP4406: {
    code: 'SPTP4406',
    semester: 6,
    title: 'Inovasi Pembelajaran',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat dan atribut inovasi pembelajaran, model difusi dan adopsi inovasi, inovasi kurikulum dan pembelajaran abad 21, pemanfaatan TIK, blended learning, open educational resources (OER), gamifikasi, pembelajaran adaptif, serta evaluasi keberlanjutan inovasi pendidikan.',
  },
  SPGK4107: {
    code: 'SPGK4107',
    semester: 6,
    title: 'Praktikum IPA SD',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Tutor). Mencakup praktikum ciri dan keanekaragaman makhluk hidup, simbiosis, ekosistem, makanan dan uji zat, gaya dan gerak, pesawat sederhana, kalor, gelombang, optik, kelistrikan-magnet, serta bumi dan alam semesta.',
    practicumRubric: [
      {
        aspect: 'Kehadiran & Pelaksanaan Praktikum Bimbingan',
        weight: '40%',
        description:
          'Kesiapan alat/bahan percobaan IPA, ketepatan prosedur kerja ilmiah, keselamatan kerja laboratorium sederhana, dan keaktifan saat sesi bimbingan Tutor.',
      },
      {
        aspect: 'Laporan Praktikum Mandiri & Terbimbing',
        weight: '60%',
        description:
          'Kelengkapan judul percobaan, tujuan, landasan teori, tabel/foto hasil pengamatan autentik, analisis pembahasan ilmiah, serta simpulan seluruh modul praktikum.',
      },
    ],
  },
  SPGK4408: {
    code: 'SPGK4408',
    semester: 7,
    title: 'Pemantapan Kemampuan Mengajar',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Praktik Mengajar Terbimbing (PKM)',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Supervisor/Tutor). Berfokus pada penyusunan RPP/Modul Ajar, pelaksanaan praktik mengajar terbimbing di kelas SD, refleksi perbaikan pembelajaran, serta penyusunan laporan PKM.',
    practicumRubric: [
      {
        aspect: 'Penyusunan Rancangan Pembelajaran (RPP / Modul Ajar)',
        weight: '30%',
        description:
          'Kesesuaian alur tujuan pembelajaran, langkah kegiatan inti yang aktif dan kontekstual, pemilihan media ajar SD, serta lembar asesmen peserta didik.',
      },
      {
        aspect: 'Pelaksanaan Praktik Mengajar di Kelas SD',
        weight: '40%',
        description:
          'Keterampilan membuka dan menutup pelajaran, penguasaan materi, pengelolaan kelas, variasi metode/media, serta interaksi pedagogis yang dinilai Supervisor/Tutor.',
      },
      {
        aspect: 'Refleksi Pembelajaran & Finalisasi Laporan PKM',
        weight: '30%',
        description:
          'Ketajaman analisis kekuatan dan kelemahan tiap pertemuan praktik, rencana tindak lanjut perbaikan, serta kelengkapan berkas lembar observasi dan laporan PKM.',
      },
    ],
  },

  // ===== SEMESTER 7 =====
  PDGK4204: {
    code: 'PDGK4204',
    semester: 7,
    title: 'Pendidikan Bahasa Indonesia di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 12',
    description:
      'Mencakup hakikat dan pemerolehan bahasa, pembelajaran membaca dan menulis permulaan maupun lanjutan, keterampilan menyimak, berbicara, apresiasi sastra anak, serta evaluasi pembelajaran Bahasa Indonesia di SD.',
  },
  SPGK4404: {
    code: 'SPGK4404',
    semester: 7,
    title: 'Pengembangan Konsep dan Pembelajaran IPS di SD',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup landasan filosofis IPS SD, konsep dasar sejarah, geografi, ekonomi, sosiologi, antropologi, ilmu politik, isu global, serta model pembelajaran inkuiri, VCT, CTL, dan evaluasi IPS di SD.',
  },
  IDIK4017: {
    code: 'IDIK4017',
    semester: 7,
    title: 'Pembaharuan dalam Pembelajaran',
    category: 'TTM',
    practiceOrTtmWeight: 50,
    examWeight: 50,
    componentLabel: 'Nilai TTM',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep inovasi dan difusi pendidikan, pembelajaran terpadu/tematik, pembelajaran kontekstual (CTL), berbasis masalah (PBL), kooperatif, pemanfaatan TIK/e-learning, serta penilaian autentik.',
  },
  IDIK4008: {
    code: 'IDIK4008',
    semester: 7,
    title: 'Penelitian Tindakan Kelas',
    category: 'Berpraktik',
    practiceOrTtmWeight: 60,
    examWeight: 40,
    componentLabel: 'Nilai Praktik',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup hakikat dan karakteristik PTK, model siklus PTK, identifikasi masalah kelas, perencanaan dan pelaksanaan tindakan, observasi, refleksi, analisis data, serta penyusunan laporan PTK.',
  },
  SPGK4402: {
    code: 'SPGK4402',
    semester: 7,
    title: 'Metode Penelitian Pendidikan',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Tutor). Mencakup identifikasi dan perumusan masalah penelitian pendidikan SD, kajian pustaka, rancangan penelitian kuantitatif/kualitatif/PTK/R&D, penyusunan instrumen valid-reliabel, analisis data, dan penyusunan proposal penelitian.',
    practicumRubric: [
      {
        aspect: 'Bimbingan & Penyusunan Bab I–III Rancangan Penelitian',
        weight: '50%',
        description:
          'Ketajaman latar belakang masalah di SD, kesesuaian rumusan masalah dan tujuan, kedalaman telaah pustaka mutakhir, serta ketepatan desain penelitian.',
      },
      {
        aspect: 'Instrumen Penelitian & Finalisasi Proposal / Laporan',
        weight: '50%',
        description:
          'Validitas kisi-kisi instrumen pengumpulan data, rencana analisis data yang akurat, tata tulis ilmiah baku (sitasi & daftar pustaka), serta revisi bimbingan Tutor.',
      },
    ],
  },

  // ===== PRODI PAI SEMESTER 1 (BARU) =====
  FSIK4101: {
    code: 'FSIK4101',
    semester: 1,
    title: 'Pengantar Ilmu Komunikasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup hakikat dan ruang lingkup ilmu komunikasi, proses dan unsur komunikasi, model-model komunikasi, komunikasi verbal-nonverbal, persepsi dan komunikasi intrapersonal, komunikasi interpersonal dan kelompok, komunikasi organisasi dan publik, media massa, hingga etika dan komunikasi lintas budaya.',
  },
  SPAI4101: {
    code: 'SPAI4101',
    semester: 1,
    title: 'Tahsin Al-Quran',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Praktik Terbimbing',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Tutor). Berfokus pada perbaikan mutu bacaan Al-Qur’an sesuai makharijul huruf, sifatul huruf, hukum tajwid dan mad, kelancaran tilawah tartil, serta setoran praktik terbimbing.',
    practicumRubric: [
      {
        aspect: 'Ketepatan Makharijul Huruf & Sifatul Huruf',
        weight: '30%',
        description:
          'Kejelasan tempat keluarnya huruf hijaiyah (halq, lisan, syafatan, jauf, khaisyum) serta penerapan sifat huruf seperti hams, jahr, syiddah, rakhawah, dan qalqalah.',
      },
      {
        aspect: 'Penguasaan Hukum Tajwid & Mad',
        weight: '30%',
        description:
          'Penerapan akurat hukum nun mati/tanwin, mim mati, idgham, ghunnah, tafkhim-tarqiq, serta panjang harakat mad thabi’i dan mad far’i.',
      },
      {
        aspect: 'Kelancaran, Kefasihan & Tartil Tilawah',
        weight: '20%',
        description:
          'Keserasian tempo bacaan tartil, ketepatan waqaf dan ibtida’ sehingga makna ayat terjaga tanpa terputus keliru.',
      },
      {
        aspect: 'Setoran Praktik & Bimbingan Langsung Tutor',
        weight: '20%',
        description:
          'Keaktifan mengikuti sesi talaqqi/setoran bacaan, ketekunan memperbaiki catatan koreksi Tutor, serta ketuntasan seluruh target surah praktik.',
      },
    ],
  },

  // ===== PRODI KEARSIPAN (44 MATA KULIAH BARU: 42 TUTON + 2 PRAKTIK) =====
  // Semester 1 Kearsipan (baru)
  FSAR4101: {
    code: 'FSAR4101',
    semester: 1,
    title: 'Pengantar Ilmu Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4101)',
    description:
      'Mencakup hakikat dan fungsi arsip menurut UU No. 43 Tahun 2009, daur hidup arsip (life cycle) dan records continuum, jenis arsip dinamis-statis-vital-terjaga, pengorganisasian kearsipan nasional (ANRI/LKD/LKP), pengelolaan dasar arsip kertas maupun elektronik, hingga etika profesi arsiparis.',
  },
  FSAR4102: {
    code: 'FSAR4102',
    semester: 1,
    title: 'Aspek Hukum Dalam Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup landasan konstitusional dan hierarki peraturan kearsipan (UU No. 43/2009, PP No. 28/2012), nilai pembuktian autentik arsip dalam hukum perdata/pidana/TUN, keterbukaan informasi publik (UU KIP) vs informasi dikecualikan, perlindungan data pribadi, arsip terjaga, serta sanksi hukum penyusutan ilegal.',
  },
  FSAR4103: {
    code: 'FSAR4103',
    semester: 1,
    title: 'Arsip Sejarah Lisan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup konsep sejarah lisan sebagai sumber primer kearsipan, perencanaan proyek wawancara sejarah lisan, pemilihan narasumber dan riset pendahuluan, teknik wawancara mendalam, perekaman audio-visual berstandar preservasi, transkripsi-verifikasi-indeksasi, hingga hak akses dan persetujuan narasumber.',
  },
  MKDI4203: {
    code: 'MKDI4203',
    semester: 1,
    title: 'Kewirausahaan di Era Digital',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ADPU4441)',
    description:
      'Mencakup pola pikir kewirausahaan (entrepreneurial mindset) di era ekonomi digital, identifikasi peluang dan design thinking, model bisnis digital (Business Model Canvas), pemasaran digital dan analitik pelanggan, pembiayaan rintisan, perlindungan HKI/etika bisnis digital, hingga skala dan keberlanjutan usaha.',
  },

  // Semester 2 Kearsipan (baru)
  FSAR4104: {
    code: 'FSAR4104',
    semester: 2,
    title: 'Sejarah Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4102)',
    description:
      'Mencakup perkembangan tradisi pencatatan peradaban kuno (Mesopotamia, Mesir, Yunani-Romawi), lahirnya kaidah provenance dan original order di Eropa (Muller-Feith-Fruin, Jenkinson, Schellenberg), sejarah Landsarchief era Hindia Belanda, hingga transformasi Arsip Nasional Republik Indonesia (ANRI) dan era digital.',
  },
  FSAR4105: {
    code: 'FSAR4105',
    semester: 2,
    title: 'Manajemen Arsip Statis',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4304)',
    description:
      'Mencakup hakikat akuisisi arsip statis bernilai guna kesejarahan/kebuktian, penilaian sekunder dan serah terima arsip statis ke lembaga kearsipan, penataan (arrangement) berasas asal-usul dan aturan asli, deskripsi bertingkat (ISAD(G)/ISAAR), penyusunan jalan masuk (inventaris/guide), hingga layanan dan preservasi statis.',
  },
  FSAR4106: {
    code: 'FSAR4106',
    semester: 2,
    title: 'Akses dan Layanan Arsip',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4407)',
    description:
      'Mencakup kebijakan akses dan klasifikasi keamanan arsip (terbuka, terbatas, rahasia), keseimbangan hak tahu publik (UU KIP) dan perlindungan privasi/negara, tata kelola ruang baca dan layanan rujukan, layanan arsip daring (JIKN/SIKN), etika layanan arsiparis, serta pengukuran kepuasan pemustaka/pengguna.',
  },
  FSAR4107: {
    code: 'FSAR4107',
    semester: 2,
    title: 'Pemasaran Jasa Kearsipan di Era Digital',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4311)',
    description:
      'Mencakup konsep pemasaran jasa nirlaba dan lembaga informasi/kearsipan, segmentasi pengguna dan riset kebutuhan khalayak, bauran pemasaran jasa (7P) layanan kearsipan, branding dan advokasi nilai strategis arsip, promosi digital melalui portal/media sosial, kemitraan strategis, serta evaluasi program pemasaran arsip.',
  },
  FSAR4108: {
    code: 'FSAR4108',
    semester: 2,
    title: 'Dasar-Dasar Informasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4204)',
    description:
      'Mencakup teori dasar data-informasi-pengetahuan (DIKW), daur hidup informasi dan perilaku pencarian informasi (information seeking behavior), organisasi informasi dan metadata/taksonomi, sistem temu balik informasi (precision & recall), masyarakat informasi, serta etika dan keamanan informasi.',
  },

  // Semester 3 Kearsipan (baru)
  FSAR4201: {
    code: 'FSAR4201',
    semester: 3,
    title: 'Dasar-dasar Kesekretarisan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4103)',
    description:
      'Mencakup peran strategis sekretaris profesional, tata kelola korespondensi bisnis dan dinas, manajemen agenda pimpinan dan rapat organisasi, tata laksana perjalanan dinas, layanan keprotokolan dan tamu, pengelolaan arsip kantor sekretariat, hingga etika dan kerahasiaan jabatan sekretaris.',
  },
  FSAR4202: {
    code: 'FSAR4202',
    semester: 3,
    title: 'Penilaian dan Penyusutan Arsip',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup teori nilai guna primer (administrasi, hukum, keuangan, iptek) dan nilai guna sekunder (evidensial, informasional), penyusunan dan implementasi Jadwal Retensi Arsip (JRA), prosedur pemindahan arsip inaktif, pemusnahan arsip berberita acara dan berpersetujuan, serta penyerahan arsip statis.',
  },
  FSAR4203: {
    code: 'FSAR4203',
    semester: 3,
    title: 'Sistem Informasi Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4316)',
    description:
      'Mencakup arsitektur Sistem Informasi Kearsipan Dinamis Terintegrasi (SRIKANDI/EDRMS) dan Sistem Informasi Kearsipan Nasional (SIKN/JIKN), standar kebutuhan fungsional MoReq/ISO 16175, metadata kearsipan, alur kerja elektronik, keamanan informasi, interoperabilitas, serta audit sistem kearsipan.',
  },

  // Semester 4 Kearsipan (baru)
  FSAR4204: {
    code: 'FSAR4204',
    semester: 4,
    title: 'Manajemen Arsip InAktif',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4319)',
    description:
      'Mencakup karakteristik dan pengelolaan arsip inaktif di Records Center (Pusat Arsip), prosedur pemindahan teratur dari Unit Pengolah ke Unit Kearsipan, penataan dan pendeskripsian daftar arsip inaktif, penyimpanan standar rak dan boks arsip, layanan pinjam/rujukan internal, hingga penyiapan penyusutan.',
  },
  FSAR4205: {
    code: 'FSAR4205',
    semester: 4,
    title: 'Pengurusan Surat, Tata Persuratan dan Formulir',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4325)',
    description:
      'Mencakup sistem pengurusan surat masuk dan keluar (pola buku agenda dan kartu kendali), pengendalian naskah dinas elektronik, prinsip tata naskah dinas (format, penomoran, autentikasi TTE), serta desain dan pengendalian formulir organisasi untuk efisiensi penciptaan arsip.',
  },
  FSAR4206: {
    code: 'FSAR4206',
    semester: 4,
    title: 'Klasifikasi dan Pemberkasan Arsip',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup prinsip penyusunan skema klasifikasi arsip berbasis fungsi organisasi (primer-sekunder-tersier), pengkodean abjad/numerik/alfanumerik, Klasifikasi Keamanan dan Akses Arsip (SKKAD), prosedur pemberkasan arsip aktif (filing system), penunjukan silang, serta pembuatan daftar berkas dan daftar isi berkas.',
  },
  FSAR4207: {
    code: 'FSAR4207',
    semester: 4,
    title: 'Etika Profesi Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6 (Setara ASIP4406)',
    description:
      'Mencakup filosofi etika dan kode etik profesi arsiparis (ICA Code of Ethics & Kode Etik Arsiparis Indonesia), integritas dan netralitas dalam menjaga keautentikan arsip, perlindungan kerahasiaan data/privasi, penanganan dilema etika (konflik kepentingan, tekanan penghapusan bukti), dan akuntabilitas publik.',
  },
  FSAR4208: {
    code: 'FSAR4208',
    semester: 4,
    title: 'Pengelolaan Arsip Vital',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6',
    description:
      'Mencakup konsep dan kriteria identifikasi arsip vital organisasi (aset, hak hukum, kelangsungan hidup instansi), analisis risiko bencana, metode perlindungan arsip vital (duplikasi, pemencaran, brankas tahan api/lemari khusus), penyusunan rencana penanggulangan bencana arsip, serta prosedur pemulihan pascabencana.',
  },

  // Semester 5 Kearsipan (baru)
  FSAP4103: {
    code: 'FSAP4103',
    semester: 5,
    title: 'Kebijakan Publik (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ADPU4431)',
    description:
      'Mencakup hakikat kebijakan publik dan aktor kebijakan, penyusunan agenda (agenda setting), formulasi alternatif kebijakan, legitimasi dan adopsi kebijakan, model implementasi kebijakan publik (top-down, bottom-up, hibrida), analisis dampak, hingga evaluasi kinerja dan terminasi kebijakan.',
  },
  FSAP4203: {
    code: 'FSAP4203',
    semester: 5,
    title: 'Sistem Administrasi Negara Kesatuan Republik Indonesia (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ADPU4230)',
    description:
      'Mencakup landasan idiil dan konstitusional SANKRI, struktur lembaga negara pasca-amandemen UUD NRI 1945, organisasi kementerian/LPNK (termasuk ANRI), tata kelola aparatur sipil negara (ASN), hubungan kewenangan pemerintah pusat dan daerah (desentralisasi-dekonsentrasi), serta reformasi birokrasi dan pengawasan.',
  },
  FSAP4404: {
    code: 'FSAP4404',
    semester: 5,
    title: 'Birokrasi dan Governansi Publik',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup evolusi teori birokrasi (Weberian, New Public Management, New Public Service), pergeseran menuju governansi publik kolaboratif (collaborative governance), transparansi, akuntabilitas, partisipasi masyarakat sipil, patologi birokrasi, reformasi pelayanan publik, dan tata kelola pemerintahan digital.',
  },
  FSAR4301: {
    code: 'FSAR4301',
    semester: 5,
    title: 'Arsip Kelautan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6 (Setara ASIP4314)',
    description:
      'Mencakup ruang lingkup arsip kemaritiman dan kelautan Indonesia, jenis rekaman sumber daya kelautan (peta hidrografi, perjanjian batas maritim, pelayaran niaga, perikanan, cagar budaya bawah air), pengelolaan arsip geospasial dan audio-visual maritim, preservasi di wilayah pesisir, serta nilai strategis kedaulatan laut.',
  },
  FSIK4202: {
    code: 'FSIK4202',
    semester: 5,
    title: 'Komunikasi Multi Kultural',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ADPU4331)',
    description:
      'Mencakup hakikat budaya dan komunikasi antarbudaya/multikultural, dimensi nilai budaya (Hofstede, Hall: high-context vs low-context), persepsi sosial, stereotip dan etnosentrisme, hambatan komunikasi verbal-nonverbal lintas budaya, akulturasi, hingga kompetensi komunikasi multikultural dalam layanan publik dan kearsipan.',
  },
  FSIK4301: {
    code: 'FSIK4301',
    semester: 5,
    title: 'Digital Public Relations',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup transformasi kehumasan konvensional ke Digital PR, strategi komunikasi organisasi di ekosistem web dan media sosial, manajemen konten dan storytelling digital, pemantauan opini publik serta analisis sentimen, penanganan krisis komunikasi di ruang siber, hingga etika dan evaluasi efektivitas kampanye Digital PR.',
  },
  FSIP4202: {
    code: 'FSIP4202',
    semester: 5,
    title: 'Sumber-Sumber Informasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4308)',
    description:
      'Mencakup klasifikasi sumber informasi primer, sekunder, dan tersier (ensiklopedia, bibliografi, indeks, abstrak, direktori, jurnal ilmiah, dokumen pemerintah/abu-abu), basis data daring dan repositori terbuka, teknik penelusuran sistematis (Boolean/truncation), evaluasi kredibilitas sumber, serta layanan rujukan informasi.',
  },
  FSIP4304: {
    code: 'FSIP4304',
    semester: 5,
    title: 'Literasi Informasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara PUST4314)',
    description:
      'Mencakup kerangka kompetensi literasi informasi (The Big6, ACRL Framework, SCONUL Seven Pillars), identifikasi kebutuhan informasi, strategi temu balik efektif, evaluasi kritis informasi dan deteksi misinformasi/hoaks, sitasi dan pencegahan plagiarisme, etika penggunaan informasi, serta peran lembaga informasi dalam edukasi literasi.',
  },

  // Semester 6 Kearsipan (baru)
  FSAR4302: {
    code: 'FSAR4302',
    semester: 6,
    title: 'Metode Penelitian',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Praktik Penyusunan Rancangan Penelitian (100% Tutor)',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Tutor). Berfokus pada perumusan masalah penelitian kearsipan, telaah pustaka relevan, pemilihan desain penelitian kuantitatif/kualitatif/campuran, penyusunan instrumen pengumpulan data, teknik analisis, dan finalisasi proposal penelitian kearsipan.',
    practicumRubric: [
      {
        aspect: 'Perumusan Masalah & Kajian Pustaka Kearsipan',
        weight: '35%',
        description:
          'Ketajaman latar belakang fenomena kearsipan nyata, kejelasan rumusan masalah dan tujuan penelitian, serta kesesuaian tinjauan pustaka mutakhir.',
      },
      {
        aspect: 'Desain Metodologi & Instrumen Penelitian',
        weight: '35%',
        description:
          'Ketepatan pendekatan penelitian (kualitatif/kuantitatif/R&D), penentuan informan atau teknik sampling, serta validitas instrumen wawancara/observasi/kuesioner.',
      },
      {
        aspect: 'Finalisasi Proposal & Revisi Bimbingan Tutor',
        weight: '30%',
        description:
          'Kelengkapan sistematika proposal penelitian, ketepatan sitasi ilmiah dan daftar pustaka, serta responsivitas perbaikan sesuai arahan Tutor pembimbing.',
      },
    ],
  },
  FSAR4304: {
    code: 'FSAR4304',
    semester: 6,
    title: 'Pengelolaan Arsip Elektronik',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup karakteristik born-digital vs digitized records, menjaga keautentikan-keandalan-keutuhan-keterpakaian arsip elektronik (ISO 15489), alih media/digitalisasi dan berita acara autentikasi, skema metadata teknis dan preservasi (PREMIS/OAIS), tanda tangan elektronik, serta strategi migrasi/emulasi preservasi jangka panjang.',
  },
  FSAR4305: {
    code: 'FSAR4305',
    semester: 6,
    title: 'Rekam Medis',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4315)',
    description:
      'Mencakup konsep manajemen informasi kesehatan dan rekam medis manual maupun Rekam Medis Elektronik (RME) sesuai Permenkes, sistem penomoran (unit/serial) dan penjajaran (Terminal Digit Filing), koding klinis dasar, aspek hukum kerahasiaan pasien dan informed consent, serta retensi-penyusutan rekam medis inaktif.',
  },
  FSIK4103: {
    code: 'FSIK4103',
    semester: 6,
    title: 'Public Speaking',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup prinsip dasar komunikasi publik dan retorika, pengelolaan kecemasan berbicara (communication apprehension), analisis audiens dan situasi, penyusunan struktur naskah pidato/presentasi persuasif maupun informatif, teknik vokal-artikulasi-bahasa tubuh, pemanfaatan alat bantu visual efektif, hingga etika pembicara.',
  },
  FSIK4108: {
    code: 'FSIK4108',
    semester: 6,
    title: 'Komunikasi Bisnis (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup proses dan jejaring komunikasi organisasi/bisnis, korespondensi bisnis strategis (pesan rutin, good news, bad news, persuasif), penyusunan laporan dan proposal bisnis, komunikasi rapat dan presentasi korporat, teknik negosiasi dan resolusi konflik, hingga komunikasi bisnis digital dan lintas budaya.',
  },
  FSIK4109: {
    code: 'FSIK4109',
    semester: 6,
    title: 'Sosiologi Komunikasi (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ISIP4211)',
    description:
      'Mencakup interaksi sosial dan struktur masyarakat dalam perspektif komunikasi, konstruksi sosial realitas melalui media, perubahan sosial dan difusi inovasi, teori efek media massa dan masyarakat jaringan (network society), komunikasi massa dalam dinamika kekuasaan-ekonomi politik, hingga etika dan literasi media.',
  },
  FSIP4205: {
    code: 'FSIP4205',
    semester: 6,
    title: 'Preservasi dan Konservasi Media Informasi',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4104)',
    description:
      'Mencakup faktor perusak materi informasi dan arsip (fisika, kimia/asam, biologis, lingkungan, manusia), pencegahan preventif (pengendalian suhu-kelembaban RH, pencahayaan, HPT), teknik konservasi kuratif kertas (deasidifikasi, laminasi/enkapsulasi, leafcasting), perawatan media audio-visual dan digital, hingga mitigasi bencana depo.',
  },
  MKKI4301: {
    code: 'MKKI4301',
    semester: 6,
    title: 'Pemberdayaan Masyarakat (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara MKDU4109)',
    description:
      'Mencakup konsep dasar pemberdayaan masyarakat dan pembangunan partisipatif, analisis pemangku kepentingan dan pemetaan aset komunitas (ABCD), metode fasilitasi Participatory Rural Appraisal (PRA), penguatan kelembagaan lokal, pendampingan literasi/arsip komunitas, hingga monitoring dan evaluasi kemandirian masyarakat.',
  },

  // Semester 7 Kearsipan (baru)
  FSAR4401: {
    code: 'FSAR4401',
    semester: 7,
    title: 'Manajemen Arsip Aktif',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4205)',
    description:
      'Mencakup fungsi strategis pengelolaan arsip dinamis aktif di Unit Pengolah (centralized vs decentralized file), perencanaan peralatan dan ruang penyimpanan aktif, prosedur pemberkasan berdasarkan skema klasifikasi, penyusunan daftar arsip aktif dan daftar berkas, pengendalian layanan pinjam cepat, serta persiapan pemindahan arsip inaktif.',
  },
  FSAR4402: {
    code: 'FSAR4402',
    semester: 7,
    title: 'Perancangan Jadwal Retensi Arsip',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup analisis fungsi dan tugas pokok organisasi (business classification), metode survei dan inventarisasi seri arsip, penentuan jangka waktu simpan aktif-inaktif dan nasib akhir (musnah/permanen/dinilai kembali), penyusunan rancangan JRA fasilitatif dan substantif sesuai pedoman ANRI, uji publik/persetujuan ANRI, hingga revisi JRA.',
  },
  FSAR4403: {
    code: 'FSAR4403',
    semester: 7,
    title: 'Publikasi dan Pameran Arsip di Era Digital',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4312)',
    description:
      'Mencakup peran pameran dan publikasi sebagai sarana sosialisasi memori kolektif bangsa, kurasi tema dan seleksi khazanah arsip statis, penulisan naskah pameran (storyline, label, katalog), prinsip desain tata pamer fisik dan keamanan koleksi, pameran virtual/kurasi portal digital, hingga evaluasi edukasi pengunjung.',
  },
  FSAR4404: {
    code: 'FSAR4404',
    semester: 7,
    title: 'Praktik Kerja Kearsipan',
    category: 'Praktik',
    practiceOrTtmWeight: 100,
    examWeight: 0,
    componentLabel: 'Nilai Praktik',
    questionCount: 0,
    durationMinutes: 0,
    moduleSummary: 'Praktek Kerja Kearsipan Lapangan (100% Tutor)',
    description:
      'Mata kuliah Praktik murni tanpa Ujian Online/UAS (100% penilaian langsung oleh Supervisor/Tutor). Berfokus pada praktik lapangan (Praktek Kerja Kearsipan) pengelolaan arsip aktif, inaktif, atau statis pada unit kerja/lembaga kearsipan, penataan dan pendeskripsian arsip nyata, serta penyusunan laporan akhir praktik.',
    practicumRubric: [
      {
        aspect: 'Disiplin & Pelaksanaan Praktik Kerja di Unit/Lembaga Kearsipan',
        weight: '40%',
        description:
          'Kehadiran, kepatuhan pada SOP/tata tertib instansi lokasi praktik, ketelitian dalam penanganan arsip fisik maupun elektronik, serta inisiatif profesional di lapangan.',
      },
      {
        aspect: 'Keterampilan Teknis Pengelolaan & Penataan Arsip',
        weight: '35%',
        description:
          'Akurasi pemilahan, klasifikasi, pemberkasan, pembuatan daftar arsip, layanan temu balik, atau alih media sesuai kaidah standar kearsipan nasional.',
      },
      {
        aspect: 'Laporan Akhir & Presentasi Hasil Bimbingan Tutor',
        weight: '25%',
        description:
          'Kelengkapan bukti kerja (logbook, foto kegiatan, sampel daftar arsip), ketajaman analisis permasalahan dan rekomendasi solusi, serta ketepatan revisi dari Tutor/Supervisor.',
      },
    ],
  },
  FSAR4450: {
    code: 'FSAR4450',
    semester: 7,
    title: 'Ujian Komprehensif Tertulis (UKT) (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Komprehensif Lintas Mata Kuliah Inti Kearsipan',
    description:
      'Mencakup sintesis dan pemecahan masalah tingkat tinggi (HOTS) lintas mata kuliah inti kearsipan: landasan hukum dan etika kearsipan, penciptaan dan klasifikasi arsip aktif, pengelolaan arsip inaktif dan vital, perancangan JRA dan penyusutan, manajemen dan preservasi arsip statis/elektronik, serta pengawasan kearsipan.',
  },
  FSAR4460: {
    code: 'FSAR4460',
    semester: 7,
    title: 'Artikel Ilmiah (Matakuliah Pilihan)',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 6 (Penulisan & Publikasi Ilmiah)',
    description:
      'Mencakup anatomi artikel ilmiah berstandar jurnal terakreditasi (IMRAD), perumusan judul dan abstrak informatif, penulisan pendahuluan dan state of the art, penyajian hasil dan pembahasan analitis, tata kelola referensi dan manajemen sitasi (APA/IEEE), etika publikasi (anti-plagiarisme), serta proses peer-review jurnal.',
  },

  // Semester 8 Kearsipan (baru)
  FSAR4405: {
    code: 'FSAR4405',
    semester: 8,
    title: 'Pembinaan dan Pengawasan Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup konsep dan ruang lingkup pembinaan kearsipan nasional (bimbingan teknis, supervisi, fasilitasi SDM dan prasarana), pengawasan kearsipan internal dan eksternal oleh ANRI/LKD, penyusunan instrumen dan indikator audit kearsipan (ASKI), teknik verifikasi lapangan, pelaporan LHA, hingga pemantauan tindak lanjut perbaikan.',
  },
  FSAR4406: {
    code: 'FSAR4406',
    semester: 8,
    title: 'Organisasi Tata Laksana & Lembaga Kearsipan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup struktur organisasi pengelola arsip (Unit Pengolah dan Unit Kearsipan pencipta arsip), kedudukan dan fungsi Lembaga Kearsipan (ANRI, LKD Provinsi/Kabupaten/Kota, LK Perguruan Tinggi), penyusunan SOP/tata laksana kerja, perencanaan SDM arsiparis dan jabatan fungsional, anggaran, serta standar gedung depo/records center.',
  },
  FSAR4407: {
    code: 'FSAR4407',
    semester: 8,
    title: 'Pemeliharaan dan Pengamanan Arsip',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9',
    description:
      'Mencakup strategi pemeliharaan fisik dan keamanan menyeluruh sepanjang daur hidup arsip, pengendalian lingkungan ruang simpan dan higiene depo, pengendalian hama terpadu (IPM), sistem pengamanan akses fisik dan keamanan siber, kesiapsiagaan tanggap darurat, hingga prosedur penyelamatan arsip terdampak bencana.',
  },
  FSIP4402: {
    code: 'FSIP4402',
    semester: 8,
    title: 'Penyusunan Artikel dan Publikasi Sekunder',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ASIP4301)',
    description:
      'Mencakup teknik penyusunan publikasi sekunder kearsipan dan perpustakaan (indeks, abstrak indikatif-informatif, bibliografi beranotasi, panduan/inventaris arsip, tinjauan literatur), kaidah penulisan artikel ilmiah dan populer di bidang informasi/kearsipan, penyuntingan substantif dan bahasa, serta diseminasi melalui jurnal maupun portal digital.',
  },
  FSPE4203: {
    code: 'FSPE4203',
    semester: 8,
    title: 'Teknologi Informasi Pemerintahan',
    category: 'Tuton',
    practiceOrTtmWeight: 30,
    examWeight: 70,
    componentLabel: 'Nilai Tuton',
    questionCount: 50,
    durationMinutes: 90,
    moduleSummary: 'Modul 1 – Modul 9 (Setara ADPU4440)',
    description:
      'Mencakup konsep e-Government dan Sistem Pemerintahan Berbasis Elektronik (SPBE) sesuai Perpres No. 95/2018, arsitektur proses bisnis dan data pemerintah, aplikasi umum pemerintahan (termasuk SRIKANDI kearsipan), Satu Data Indonesia, interoperabilitas antarinstansi, keamanan informasi sektor publik, serta tantangan transformasi digital birokrasi.',
  },
};

export const COURSE_LIST: CourseInfo[] = [
  // Semester 1 PGSD
  COURSES.MKWN4109,
  COURSES.MKDI4201,
  COURSES.MKWN4101,
  COURSES.SPGK4104,
  COURSES.SPGK4105,
  // Semester 2 PGSD
  COURSES.SPGK4201,
  COURSES.SPIK4006,
  COURSES.SPIK4004,
  COURSES.SPGK4306,
  COURSES.SPIK4002,
  // Semester 3 PGSD
  COURSES.MKWN4110,
  COURSES.SPGK4101,
  COURSES.SPGK4102,
  COURSES.SPGK4409,
  COURSES.SPIK4005,
  // Semester 4 PGSD
  COURSES.MKDI4202,
  COURSES.MKWN4108,
  COURSES.SPBI4407,
  COURSES.SPGK4203,
  COURSES.SPIK4009,
  COURSES.SPIK4012,
  // Semester 5 PGSD
  COURSES.FSIK4107,
  COURSES.SPBO4323,
  COURSES.SPGK4103,
  COURSES.SPGK4401,
  COURSES.SPGK4411,
  COURSES.SPGK4202,
  // Semester 6 PGSD
  COURSES.MKKI4201,
  COURSES.SPDA4401,
  COURSES.SPGK4304,
  COURSES.SPTP4406,
  COURSES.SPGK4107,
  // Semester 7 PGSD
  COURSES.PDGK4204,
  COURSES.SPGK4404,
  COURSES.IDIK4017,
  COURSES.IDIK4008,
  COURSES.SPGK4402,
  COURSES.SPGK4408,
  // Prodi PAI Semester 1 (baru)
  COURSES.FSIK4101,
  COURSES.SPAI4101,
  // Prodi Kearsipan (44 mata kuliah baru)
  COURSES.FSAR4101,
  COURSES.FSAR4102,
  COURSES.FSAR4103,
  COURSES.MKDI4203,
  COURSES.FSAR4104,
  COURSES.FSAR4105,
  COURSES.FSAR4106,
  COURSES.FSAR4107,
  COURSES.FSAR4108,
  COURSES.FSAR4201,
  COURSES.FSAR4202,
  COURSES.FSAR4203,
  COURSES.FSAR4204,
  COURSES.FSAR4205,
  COURSES.FSAR4206,
  COURSES.FSAR4207,
  COURSES.FSAR4208,
  COURSES.FSAP4103,
  COURSES.FSAP4203,
  COURSES.FSAP4404,
  COURSES.FSAR4301,
  COURSES.FSIK4202,
  COURSES.FSIK4301,
  COURSES.FSIP4202,
  COURSES.FSIP4304,
  COURSES.FSAR4302,
  COURSES.FSAR4304,
  COURSES.FSAR4305,
  COURSES.FSIK4103,
  COURSES.FSIK4108,
  COURSES.FSIK4109,
  COURSES.FSIP4205,
  COURSES.MKKI4301,
  COURSES.FSAR4401,
  COURSES.FSAR4402,
  COURSES.FSAR4403,
  COURSES.FSAR4404,
  COURSES.FSAR4450,
  COURSES.FSAR4460,
  COURSES.FSAR4405,
  COURSES.FSAR4406,
  COURSES.FSAR4407,
  COURSES.FSIP4402,
  COURSES.FSPE4203,
];

export const PRODI_SEMESTERS: Record<ProdiId, SemesterMeta[]> = {
  PGSD: SEMESTERS,
  PAI: [
    {
      semester: 1,
      label: 'Semester 1',
      shortLabel: 'Sem 1',
      summary: '7 MK (3 TTM · 3 Tuton · 1 Praktik)',
    },
  ],
  KEARSIPAN: [
    {
      semester: 1,
      label: 'Semester 1',
      shortLabel: 'Sem 1',
      summary: '6 MK (6 Tuton)',
    },
    {
      semester: 2,
      label: 'Semester 2',
      shortLabel: 'Sem 2',
      summary: '7 MK (7 Tuton)',
    },
    {
      semester: 3,
      label: 'Semester 3',
      shortLabel: 'Sem 3',
      summary: '6 MK (6 Tuton)',
    },
    {
      semester: 4,
      label: 'Semester 4',
      shortLabel: 'Sem 4',
      summary: '6 MK (6 Tuton)',
    },
    {
      semester: 5,
      label: 'Semester 5',
      shortLabel: 'Sem 5',
      summary: '8 MK (8 Tuton)',
    },
    {
      semester: 6,
      label: 'Semester 6',
      shortLabel: 'Sem 6',
      summary: '8 MK (7 Tuton · 1 Praktik)',
    },
    {
      semester: 7,
      label: 'Semester 7',
      shortLabel: 'Sem 7',
      summary: '6 MK (5 Tuton · 1 Praktik)',
    },
    {
      semester: 8,
      label: 'Semester 8',
      shortLabel: 'Sem 8',
      summary: '5 MK (5 Tuton)',
    },
  ],
};

export const PRODI_CURRICULUM: Record<ProdiId, Partial<Record<SemesterNumber, CourseCode[]>>> = {
  PGSD: {
    1: ['MKWN4109', 'MKDI4201', 'MKWN4101', 'SPGK4104', 'SPGK4105'],
    2: ['SPGK4201', 'SPIK4006', 'SPIK4004', 'SPGK4306', 'SPIK4002'],
    3: ['MKWN4110', 'SPGK4101', 'SPGK4102', 'SPGK4409', 'SPIK4005'],
    4: ['MKDI4202', 'MKWN4108', 'SPBI4407', 'SPGK4203', 'SPIK4009', 'SPIK4012'],
    5: ['FSIK4107', 'SPBO4323', 'SPGK4103', 'SPGK4401', 'SPGK4411', 'SPGK4202'],
    6: ['MKKI4201', 'SPDA4401', 'SPGK4304', 'SPTP4406', 'SPGK4107'],
    7: ['PDGK4204', 'SPGK4404', 'IDIK4017', 'IDIK4008', 'SPGK4402', 'SPGK4408'],
  },
  PAI: {
    1: ['FSIK4101', 'MKDI4201', 'MKWN4108', 'MKWN4110', 'SPIK4002', 'SPIK4006', 'SPAI4101'],
  },
  KEARSIPAN: {
    1: ['FSAR4101', 'FSAR4102', 'FSAR4103', 'MKDI4203', 'MKWN4101', 'MKWN4108'],
    2: ['FSAR4104', 'FSAR4105', 'FSAR4106', 'FSAR4107', 'FSAR4108', 'MKWN4109', 'MKWN4110'],
    3: ['FSAR4201', 'FSAR4202', 'FSAR4203', 'FSIK4101', 'MKDI4202', 'MKKI4201'],
    4: ['FSAR4204', 'FSAR4205', 'FSAR4206', 'FSAR4207', 'FSAR4208', 'MKDI4201'],
    5: ['FSAP4103', 'FSAP4203', 'FSAP4404', 'FSAR4301', 'FSIK4202', 'FSIK4301', 'FSIP4202', 'FSIP4304'],
    6: ['FSAR4302', 'FSAR4304', 'FSAR4305', 'FSIK4103', 'FSIK4108', 'FSIK4109', 'FSIP4205', 'MKKI4301'],
    7: ['FSAR4401', 'FSAR4402', 'FSAR4403', 'FSAR4404', 'FSAR4450', 'FSAR4460'],
    8: ['FSAR4405', 'FSAR4406', 'FSAR4407', 'FSIP4402', 'FSPE4203'],
  },
};

export function findSemesterInProdi(prodi: ProdiId, code: CourseCode): SemesterNumber | null {
  const curriculum = PRODI_CURRICULUM[prodi];
  for (const [semStr, codes] of Object.entries(curriculum)) {
    if (codes && codes.includes(code)) {
      return Number(semStr) as SemesterNumber;
    }
  }
  return null;
}

/**
 * Resolves a course's metadata within the context of a specific Program Studi.
 * Inside KEARSIPAN, all non-practicum courses (including shared MKWN/MKDI/MKKI courses
 * categorized as TTM in PGSD/PAI) dynamically resolve to Tuton (30% Tuton + 70% UAS).
 */
export function resolveCourseForProdi(
  code: CourseCode,
  prodi: ProdiId,
  semesterOverride?: SemesterNumber
): CourseInfo {
  const base = COURSES[code];
  const resolvedSemester = semesterOverride ?? findSemesterInProdi(prodi, code) ?? base.semester;

  if (prodi === 'KEARSIPAN' && base.category !== 'Praktik') {
    return {
      ...base,
      semester: resolvedSemester,
      category: 'Tuton',
      practiceOrTtmWeight: 30,
      examWeight: 70,
      componentLabel: 'Nilai Tuton',
    };
  }

  return {
    ...base,
    semester: resolvedSemester,
  };
}

export function getSemestersByProdi(prodi: ProdiId): SemesterMeta[] {
  return PRODI_SEMESTERS[prodi];
}

export function getCoursesByProdiAndSemester(
  prodi: ProdiId,
  semester: SemesterNumber
): CourseInfo[] {
  const codes = PRODI_CURRICULUM[prodi][semester] ?? [];
  return codes.map((code) => resolveCourseForProdi(code, prodi, semester));
}

export function getCoursesBySemester(semester: SemesterNumber): CourseInfo[] {
  return getCoursesByProdiAndSemester('PGSD', semester);
}

export const EXAM_RULES: string[] = [
  'Pastikan nama mahasiswa yang tertera pada portal sudah sesuai sebelum memulai simulasi ujian.',
  'Setiap mata kuliah terdiri dari 50 butir soal pilihan ganda (A, B, C, D, E) bertipe HOTS dari seluruh modul BMP, dan urutan soal maupun opsi jawaban diacak otomatis secara real-time setiap kali sesi dimulai atau diulang.',
  'Waktu pengerjaan simulasi Ujian Online (UO) adalah 90 menit. Pengatur waktu akan berjalan otomatis segera setelah ujian dimulai dan otomatis mengakhiri ujian saat waktu habis.',
  'Gunakan tombol "Soal Sebelumnya", "Soal Selanjutnya", atau panel Daftar Nomor Soal (1–50) untuk berpindah antarbutir soal.',
  'Saat memilih jawaban, sistem langsung menampilkan penanda warna hijau disertai status Benar untuk jawaban tepat, dan warna merah disertai status Salah untuk jawaban keliru.',
  'Ketuk panel "Selesai Ujian" kapan saja setelah selesai mengerjakan untuk langsung melihat jumlah jawaban benar, nilai UAS, simulasi nilai akhir (TTM/Tuton/Praktik + UAS), dan pembahasan tiap soal.',
];
