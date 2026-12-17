import type {
  LkpdVisualSceneId,
  ModulSubjectId,
  SdGradeRoman,
  SemesterLabel,
} from './modulAjarGenerator';

export type PosterCardIconKind =
  | 'pray'
  | 'queue'
  | 'helmet'
  | 'trash'
  | 'help-friend'
  | 'zebra-cross'
  | 'greet'
  | 'read-book'
  | 'handshake'
  | 'traffic-signs'
  | 'garuda'
  | 'musyawarah'
  | 'culture-flag'
  | 'nusantara-map'
  | 'sun-plant'
  | 'leaf-chlorophyll'
  | 'water-cycle'
  | 'rain-cloud'
  | 'solar-planet'
  | 'food-web'
  | 'magnet-lab'
  | 'clean-earth'
  | 'human-body'
  | 'recycle'
  | 'fraction-pie'
  | 'cube-3d'
  | 'ruler-measure'
  | 'clock-time'
  | 'bar-chart'
  | 'balance-scale'
  | 'number-blocks'
  | 'angles'
  | 'story-book'
  | 'microphone-speak'
  | 'writing-pen'
  | 'poem-scroll'
  | 'dialogue-bubble'
  | 'color-palette'
  | 'batik-motif'
  | 'collage-craft'
  | 'angklung-music'
  | 'traditional-dance'
  | 'running-sport'
  | 'healthy-plate'
  | 'handwash-phbs'
  | 'first-aid'
  | 'stretching'
  | 'team-ball';

export interface FlashCardItem {
  id: string;
  badgeLabel: string;
  title: string;
  description: string;
  iconKind: PosterCardIconKind;
  headerBgHex: string;
  borderHex: string;
  cardTintHex: string;
}

export interface FlashCardDeck {
  bannerHeader: string;
  heroKeyword: string;
  subtitleRibbon: string;
  closingSlogan: string;
  cards: FlashCardItem[];
}

export interface LkpdPosterConceptRow {
  conceptTitle: string;
  iconKind: PosterCardIconKind;
  iconCaption: string;
  shortExplanation: string;
}

export interface LkpdPosterCaseRow {
  no: string;
  casePrompt: string;
  col3Hint?: string;
  col4Hint?: string;
}

export interface LkpdPosterData {
  bannerHeader: string;
  heroKeyword: string;
  missionSubtitle: string;
  signpostLines: [string, string, string];
  section1Title: string;
  section1Instruction: string;
  section1Headers: [string, string, string];
  section1Rows: [LkpdPosterConceptRow, LkpdPosterConceptRow, LkpdPosterConceptRow];
  speechBubbleText: string;
  section2Title: string;
  section2Instruction: string;
  section2Headers: [string, string, string, string];
  section2Rows: [LkpdPosterCaseRow, LkpdPosterCaseRow, LkpdPosterCaseRow];
  closingSlogan: string;
}

const CARD_PALETTES: ReadonlyArray<{
  headerBgHex: string;
  borderHex: string;
  cardTintHex: string;
}> = [
  { headerBgHex: '#0EA5E9', borderHex: '#38BDF8', cardTintHex: '#F0F9FF' },
  { headerBgHex: '#F43F5E', borderHex: '#FB7185', cardTintHex: '#FFFBEB' },
  { headerBgHex: '#10B981', borderHex: '#34D399', cardTintHex: '#ECFDF5' },
  { headerBgHex: '#8B5CF6', borderHex: '#A78BFA', cardTintHex: '#FAF5FF' },
  { headerBgHex: '#7C3AED', borderHex: '#F472B6', cardTintHex: '#FFF1F2' },
  { headerBgHex: '#2563EB', borderHex: '#60A5FA', cardTintHex: '#EFF6FF' },
  { headerBgHex: '#DB2777', borderHex: '#A855F7', cardTintHex: '#FDF4FF' },
  { headerBgHex: '#F97316', borderHex: '#FBBF24', cardTintHex: '#FFF7ED' },
];

function buildStyledCards(
  badgeLabel: string,
  specs: Array<{
    title: string;
    description: string;
    iconKind: PosterCardIconKind;
    badgeOverride?: string;
  }>
): FlashCardItem[] {
  return specs.slice(0, 8).map((spec, idx) => {
    const pal = CARD_PALETTES[idx % CARD_PALETTES.length];
    return {
      id: `fc-${idx + 1}`,
      badgeLabel: spec.badgeOverride ?? badgeLabel,
      title: spec.title,
      description: spec.description,
      iconKind: spec.iconKind,
      headerBgHex: pal.headerBgHex,
      borderHex: pal.borderHex,
      cardTintHex: pal.cardTintHex,
    };
  });
}

function extractHeroKeyword(topic: string, fallback: string): string {
  const clean = topic.trim();
  if (!clean || clean.toLowerCase().includes('pilih elemen')) return fallback;
  const stopWords = new Set([
    'dan',
    'atau',
    'di',
    'ke',
    'dari',
    'yang',
    'pada',
    'dalam',
    'untuk',
    'serta',
    'mengenal',
    'memahami',
    'penerapan',
    'tingkat',
    'cara',
    'penggunaan',
    'analisis',
    'variasi',
    'kombinasi',
    'kelas',
  ]);
  const words = clean
    .replace(/[(),.:;!?]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stopWords.has(w.toLowerCase()));
  const picked = words.slice(0, 2).join(' ').toUpperCase();
  if (picked.length >= 4 && picked.length <= 16) {
    return picked;
  }
  return (words[0]?.toUpperCase() || fallback).slice(0, 14);
}

function stripParenthetical(text: string): string {
  return text.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
}

function conciseTopicTitle(topic: string, maxLen = 32): string {
  const clean = stripParenthetical(topic);
  if (clean.length <= maxLen) return clean;
  // Cut on word boundary without trailing ellipsis or dangling connector words
  const words = clean.split(' ');
  const kept: string[] = [];
  for (const w of words) {
    const next = kept.length > 0 ? `${kept.join(' ')} ${w}` : w;
    if (next.length > maxLen) break;
    kept.push(w);
  }
  const trailingStopWords = new Set(['dan', 'serta', 'yang', 'di', 'ke', 'dari', 'pada', 'dalam', 'atau', 'untuk']);
  while (kept.length > 1 && trailingStopWords.has(kept[kept.length - 1].toLowerCase())) {
    kept.pop();
  }
  return kept.join(' ') || clean.slice(0, maxLen).trimEnd();
}

export interface AdaptivePosterBundle {
  flashCardDeck: FlashCardDeck;
  lkpdPoster: LkpdPosterData;
}

export function buildAdaptivePosterBundle(params: {
  subjectId: ModulSubjectId;
  subjectShortName: string;
  visualSceneId: LkpdVisualSceneId;
  elemen: string;
  topic: string;
  grade: SdGradeRoman;
  semester: SemesterLabel;
}): AdaptivePosterBundle {
  const { subjectId, visualSceneId, elemen, topic } = params;
  const lowTopic = topic.toLowerCase();
  const hasRealTopic = topic.trim().length > 0 && !lowTopic.includes('pilih elemen');
  const topicLabel = hasRealTopic ? conciseTopicTitle(topic, 28) : stripParenthetical(elemen);

  // -------------------------------------------------------------------------
  // PENDIDIKAN PANCASILA
  // -------------------------------------------------------------------------
  if (subjectId === 'pancasila') {
    if (visualSceneId === 'pkn-rights') {
      const hero = /norma/.test(lowTopic) ? 'NORMA' : /hak|kewajiban/.test(lowTopic) ? 'HAK & ATURAN' : 'ATURAN';
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: hero,
          subtitleRibbon: 'Kenali · Pahami · Terapkan',
          closingSlogan: `Bersama ${hero === 'NORMA' ? 'Norma' : 'Aturan Baik'}, Kita Wujudkan Hidup Rukun dan Tertib!`,
          cards: buildStyledCards('KARTU ATURAN:', [
            {
              title: 'Norma Agama',
              description: 'Berdoa sebelum makan adalah bentuk pengamalan norma agama dan rasa syukur.',
              iconKind: 'pray',
            },
            {
              title: 'Norma Kesopanan',
              description: 'Mengantre dengan tertib saat jajan atau masuk kelas adalah sikap sopan.',
              iconKind: 'queue',
            },
            {
              title: 'Norma Hukum',
              description: 'Memakai helm saat berkendara adalah bentuk taat pada aturan hukum jalan raya.',
              iconKind: 'helmet',
            },
            {
              title: 'Norma Kesopanan',
              description: 'Membuang sampah pada tempatnya menjaga kebersihan dan kenyamanan bersama.',
              iconKind: 'trash',
            },
            {
              title: 'Norma Kesusilaan',
              description: 'Menolong teman yang kesulitan atau terjatuh adalah suara hati yang mulia.',
              iconKind: 'help-friend',
            },
            {
              title: 'Norma Hukum',
              description: 'Menyeberang di zebra cross dan mengikuti lampu lalu lintas melindungi keselamatan.',
              iconKind: 'zebra-cross',
            },
            {
              title: 'Norma Kesopanan',
              description: 'Mengucapkan salam dan sapa santun saat bertemu guru maupun teman baru.',
              iconKind: 'greet',
            },
            {
              title: 'Norma Agama',
              description: 'Rajin beribadah dan membaca kitab suci menumbuhkan akhlak yang terpuji.',
              iconKind: 'read-book',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: hero,
          missionSubtitle: hasRealTopic ? `Misi ${conciseTopicTitle(topic, 28)}` : 'Misi Ketertiban dan Aturan',
          signpostLines: ['Tertib', 'Mengantri', 'Itu Baik!'],
          section1Title: 'Mengenal Macam-Macam Norma & Aturan',
          section1Instruction: 'Perhatikan gambar dan pelajari tabel konsep di bawah ini!',
          section1Headers: ['Jenis Norma', 'Gambar/Simbol', 'Penjelasan Singkat'],
          section1Rows: [
            {
              conceptTitle: 'Norma Agama',
              iconKind: 'pray',
              iconCaption: 'Ibadah & Doa',
              shortExplanation: 'Mengatur hubungan manusia dengan Tuhan Yang Maha Esa.',
            },
            {
              conceptTitle: 'Norma Kesopanan',
              iconKind: 'handshake',
              iconCaption: 'Santun & Hormat',
              shortExplanation: 'Mengatur perilaku santun kita terhadap orang lain di sekitar.',
            },
            {
              conceptTitle: 'Norma Hukum',
              iconKind: 'traffic-signs',
              iconCaption: 'Rambu & Aturan Resmi',
              shortExplanation: 'Aturan tertulis tegas yang mengatur kehidupan bermasyarakat.',
            },
          ],
          speechBubbleText: 'Norma membuat hidup lebih tertib, rukun, dan aman!',
          section2Title: 'Studi Kasus: Analisis Perilaku dan Sanksi',
          section2Instruction: 'Baca setiap kasus berikut, lalu isilah kolom analisisnya bersama kelompokmu!',
          section2Headers: [
            'No.',
            'Kasus Perilaku Warga',
            'Jenis Norma yang Dilanggar',
            'Sanksi / Sikap Perbaikan',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Andi membuang sampah sembarangan di taman sekolah.' },
            { no: '2.', casePrompt: 'Siti tidak mengikuti tata tertib antre dan upacara bendera.' },
            { no: '3.', casePrompt: 'Rudi menerobos lampu merah saat menyeberang jalan raya.' },
          ],
          closingSlogan: 'Mari Jaga Norma, Wujudkan\nMasyarakat yang Tertib dan Harmonis!',
        },
      };
    }

    if (visualSceneId === 'pkn-diversity') {
      const hero = /nkri|wilayah|bendera/.test(lowTopic) ? 'NKRI' : 'BHINNEKA';
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: hero,
          subtitleRibbon: 'Berbeda · Bersatu · Harmonis',
          closingSlogan: 'Berbeda-Beda Tetap Satu Jua, Indonesia Maju dan Damai!',
          cards: buildStyledCards('KARTU NUSANTARA:', [
            {
              title: 'Suku & Adat',
              description: 'Indonesia kaya suku bangsa dengan rumah adat dan bahasa daerah yang unik.',
              iconKind: 'nusantara-map',
            },
            {
              title: 'Saling Menyapa',
              description: 'Mengucapkan salam dengan ramah mempererat persahabatan tanpa memandang asal.',
              iconKind: 'greet',
            },
            {
              title: 'Tari & Budaya',
              description: 'Mengapresiasi tari dan alat musik daerah lain menumbuhkan cinta tanah air.',
              iconKind: 'traditional-dance',
            },
            {
              title: 'Anti-Perundungan',
              description: 'Menolong teman dan menolak ejekan membuat kelas aman bagi semua anak.',
              iconKind: 'help-friend',
            },
            {
              title: 'Sang Merah Putih',
              description: 'Menghormati bendera negara saat upacara adalah wujud cinta keutuhan NKRI.',
              iconKind: 'culture-flag',
            },
            {
              title: 'Kerja Bakti',
              description: 'Membersihkan lingkungan bersama melatih tanggung jawab warga sekolah.',
              iconKind: 'trash',
            },
            {
              title: 'Toleransi Agama',
              description: 'Menghargai teman yang sedang beribadah menjaga kedamaian sekolah.',
              iconKind: 'pray',
            },
            {
              title: 'Musyawarah Damai',
              description: 'Menyelesaikan perbedaan pendapat dengan diskusi santun dan adil.',
              iconKind: 'musyawarah',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: hero,
          missionSubtitle: `Misi Persatuan · ${topicLabel}`,
          signpostLines: ['Beragam', 'Budaya', 'Satu NKRI!'],
          section1Title: 'Mengenal Keberagaman & Keutuhan NKRI',
          section1Instruction: 'Amati simbol budaya dan persatuan berikut bersama kelompokmu!',
          section1Headers: ['Pilar Persatuan', 'Gambar/Simbol', 'Makna Bagi Pelajar SD'],
          section1Rows: [
            {
              conceptTitle: 'Bhinneka Tunggal Ika',
              iconKind: 'nusantara-map',
              iconCaption: 'Peta Nusantara',
              shortExplanation: 'Walau berbeda suku dan budaya, kita tetap satu bangsa Indonesia.',
            },
            {
              conceptTitle: 'Sikap Toleransi',
              iconKind: 'handshake',
              iconCaption: 'Saling Menghargai',
              shortExplanation: 'Menghormati kebiasaan teman dan tidak mengejek perbedaan.',
            },
            {
              conceptTitle: 'Cinta Tanah Air',
              iconKind: 'culture-flag',
              iconCaption: 'Merah Putih & Adat',
              shortExplanation: 'Bangga memakai produk lokal serta menjaga lingkungan NKRI.',
            },
          ],
          speechBubbleText: 'Perbedaan itu indah jika kita saling menghargai!',
          section2Title: 'Studi Kasus: Sikap Toleransi & Kerja Sama',
          section2Instruction: 'Baca situasi berikut, lalu diskusikan solusi terbaiknya!',
          section2Headers: [
            'No.',
            'Situasi Keberagaman di Sekolah',
            'Sikap yang Harus Dihindari',
            'Tindakan Persatuan yang Tepat',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Ada teman pindahan dari daerah lain dengan logat bahasa berbeda.' },
            { no: '2.', casePrompt: 'Kelompok belajar berdebat memilih tema pentas budaya kelas.' },
            { no: '3.', casePrompt: 'Halaman sekolah kotor setelah kegiatan lomba 17 Agustus.' },
          ],
          closingSlogan: 'Bersatu dalam Ragam, Wujudkan\nSekolah Damai dan Cinta Indonesia!',
        },
      };
    }

    // Default Pancasila (Garuda & Sila)
    return {
      flashCardDeck: {
        bannerHeader: 'Kartu Penjelajah',
        heroKeyword: 'PANCASILA',
        subtitleRibbon: 'Pahami · Teladani · Amalkan',
        closingSlogan: 'Amalkan Nilai Pancasila Setiap Hari di Rumah dan Sekolah!',
        cards: buildStyledCards('KARTU SILA:', [
          {
            title: 'Sila 1 · Bintang',
            description: 'Ketuhanan Yang Maha Esa: Rajin berdoa dan menghormati ibadah sesama.',
            iconKind: 'pray',
          },
          {
            title: 'Sila 2 · Rantai',
            description: 'Kemanusiaan yang Adil & Beradab: Menolong teman yang kesulitan tanpa pilih kasih.',
            iconKind: 'help-friend',
          },
          {
            title: 'Sila 3 · Beringin',
            description: 'Persatuan Indonesia: Rukun bermain dan bangga menjaga keutuhan bangsa.',
            iconKind: 'culture-flag',
          },
          {
            title: 'Sila 4 · Banteng',
            description: 'Kerakyatan & Musyawarah: Berdiskusi menentukan keputusan kelas dengan bijak.',
            iconKind: 'musyawarah',
          },
          {
            title: 'Sila 5 · Keadilan',
            description: 'Keadilan Sosial: Berbagi tugas piket secara adil dan hemat energi.',
            iconKind: 'handshake',
          },
          {
            title: 'Garuda Pancasila',
            description: 'Lambang negara Indonesia dengan perisai lima sila di bagian dadanya.',
            iconKind: 'garuda',
          },
          {
            title: 'Gotong Royong',
            description: 'Bekerja sama membersihkan kelas membuat pekerjaan berat terasa ringan.',
            iconKind: 'trash',
          },
          {
            title: 'Santun Menyapa',
            description: 'Berbicara sopan kepada guru dan orang tua cerminan akhlak Pelajar Pancasila.',
            iconKind: 'greet',
          },
        ]),
      },
      lkpdPoster: {
        bannerHeader: 'LKPD PENJELAJAH',
        heroKeyword: 'PANCASILA',
        missionSubtitle: `Misi Karakter · ${topicLabel}`,
        signpostLines: ['Satu Hati', 'Amalkan', 'Pancasila!'],
        section1Title: 'Mengenal Simbol & Nilai Pancasila',
        section1Instruction: 'Perhatikan simbol dan contoh pengamalan sila Pancasila berikut!',
        section1Headers: ['Nilai / Simbol', 'Gambar/Simbol', 'Makna Pengamalan'],
        section1Rows: [
          {
            conceptTitle: 'Garuda & 5 Sila',
            iconKind: 'garuda',
            iconCaption: 'Perisai Pancasila',
            shortExplanation: 'Lima sila menjadi pedoman sikap beriman, adil, dan bersatu.',
          },
          {
            conceptTitle: 'Musyawarah (Sila 4)',
            iconKind: 'musyawarah',
            iconCaption: 'Diskusi Mufakat',
            shortExplanation: 'Menghargai pendapat teman saat mengambil keputusan bersama.',
          },
          {
            conceptTitle: 'Gotong Royong (Sila 3&5)',
            iconKind: 'handshake',
            iconCaption: 'Kerja Sama Adil',
            shortExplanation: 'Saling membantu teman tanpa membedakan suku atau golongan.',
          },
        ],
        speechBubbleText: 'Pelajar Pancasila selalu jujur, peduli, dan kompak!',
        section2Title: 'Studi Kasus: Penerapan Nilai Pancasila',
        section2Instruction: 'Baca peristiwa di bawah ini lalu tentukan sila dan sikap teladannya!',
        section2Headers: [
          'No.',
          'Peristiwa di Lingkungan Sekolah',
          'Sila Pancasila Terkait',
          'Sikap Teladan Kelompok',
        ],
        section2Rows: [
          { no: '1.', casePrompt: 'Kelas IV akan memilih ketua kelas baru melalui pemungutan suara.' },
          { no: '2.', casePrompt: 'Bekal makan teman terjatuh saat jam istirahat di kantin.' },
          { no: '3.', casePrompt: 'Teman berbeda agama meminta izin untuk melaksanakan ibadah.' },
        ],
        closingSlogan: 'Bersatu Kita Teguh, Amalkan\nPancasila dalam Kehidupan Sehari-Hari!',
      },
    };
  }

  // -------------------------------------------------------------------------
  // IPAS
  // -------------------------------------------------------------------------
  if (subjectId === 'ipas') {
    if (visualSceneId === 'ipas-plant') {
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: 'TUMBUHAN',
          subtitleRibbon: 'Amati · Pahami · Lestarikan',
          closingSlogan: 'Rawat Tumbuhan Hijau agar Bumi Kita Tetap Segar dan Lestari!',
          cards: buildStyledCards('KARTU SAINS:', [
            {
              title: 'Akar Tumbuhan',
              description: 'Menyerap air dan mineral dari dalam tanah serta menopang batang.',
              iconKind: 'sun-plant',
            },
            {
              title: 'Daun & Klorofil',
              description: 'Zat hijau daun menangkap energi cahaya matahari untuk fotosintesis.',
              iconKind: 'leaf-chlorophyll',
            },
            {
              title: 'Cahaya Matahari',
              description: 'Sumber energi utama agar tumbuhan bisa memasak makanannya sendiri.',
              iconKind: 'solar-planet',
            },
            {
              title: 'Air & Mineral',
              description: 'Diangkut pembuluh xilem dari akar menuju batang hingga ke daun.',
              iconKind: 'water-cycle',
            },
            {
              title: 'Karbon Dioksida',
              description: 'Gas dari udara yang masuk melalui mulut daun (stomata) saat siang hari.',
              iconKind: 'rain-cloud',
            },
            {
              title: 'Oksigen (O₂)',
              description: 'Dilepaskan tumbuhan ke udara sehingga manusia dan hewan dapat bernapas.',
              iconKind: 'clean-earth',
            },
            {
              title: 'Bunga & Biji',
              description: 'Alat perkembangbiakan tumbuhan untuk menghasilkan tumbuhan baru.',
              iconKind: 'food-web',
            },
            {
              title: 'Rawat Tanaman',
              description: 'Menyiram rutin dan menjaga kebersihan pot membantu tanaman tumbuh subur.',
              iconKind: 'recycle',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: 'TUMBUHAN',
          missionSubtitle: `Misi Penjelajahan · ${topicLabel}`,
          signpostLines: ['Hijau', 'Daunnya,', 'Segar Bumi!'],
          section1Title: 'Mengenal Bagian Tumbuhan & Fotosintesis',
          section1Instruction: 'Amati ilustrasi bagian tumbuhan lalu pahami fungsinya!',
          section1Headers: ['Bagian / Unsur', 'Gambar/Simbol', 'Penjelasan Singkat'],
          section1Rows: [
            {
              conceptTitle: 'Akar & Batang',
              iconKind: 'sun-plant',
              iconCaption: 'Menyerap Air Tanah',
              shortExplanation: 'Akar menyerap air & mineral lalu disalurkan batang ke daun.',
            },
            {
              conceptTitle: 'Daun (Klorofil)',
              iconKind: 'leaf-chlorophyll',
              iconCaption: 'Dapur Fotosintesis',
              shortExplanation: 'Mengolah air, CO₂, dan cahaya matahari menjadi glukosa & oksigen.',
            },
            {
              conceptTitle: 'Oksigen & Pelestarian',
              iconKind: 'clean-earth',
              iconCaption: 'Udara Segar',
              shortExplanation: 'Tumbuhan menghasilkan oksigen yang dibutuhkan semua makhluk hidup.',
            },
          ],
          speechBubbleText: 'Tanpa fotosintesis, makhluk hidup akan kekurangan oksigen!',
          section2Title: 'Studi Kasus: Pengamatan Pertumbuhan Tanaman',
          section2Instruction: 'Baca kasus percobaan berikut lalu tuliskan prediksi & solusinya!',
          section2Headers: [
            'No.',
            'Kasus Pengamatan Tumbuhan',
            'Bagian / Proses Terkait',
            'Kesimpulan / Solusi Kelompok',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Tanaman dalam pot diletakkan di lemari gelap selama 1 minggu.' },
            { no: '2.', casePrompt: 'Daun tanaman layu karena tanah di pot sangat kering tidak disiram.' },
            { no: '3.', casePrompt: 'Banyak sampah plastik menutupi tanah di sekitar taman sekolah.' },
          ],
          closingSlogan: 'Sayangi Tumbuhan, Ciptakan\nLingkungan Sekolah yang Hijau dan Asri!',
        },
      };
    }

    if (visualSceneId === 'ipas-water') {
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: 'SIKLUS AIR',
          subtitleRibbon: 'Amati · Jaga · Hemat Air',
          closingSlogan: 'Hemat Air Bersih Hari Ini untuk Masa Depan Bumi yang Lestari!',
          cards: buildStyledCards('KARTU HIDROSFER:', [
            {
              title: '1. Evaporasi',
              description: 'Air laut, sungai, dan danau menguap ke langit karena panas matahari.',
              iconKind: 'water-cycle',
            },
            {
              title: '2. Transpirasi',
              description: 'Penguapan uap air dari daun tumbuhan menuju lapisan atmosfer.',
              iconKind: 'leaf-chlorophyll',
            },
            {
              title: '3. Kondensasi',
              description: 'Uap air mendingin di angkasa lalu mengembun membentuk gumpalan awan.',
              iconKind: 'rain-cloud',
            },
            {
              title: '4. Presipitasi',
              description: 'Titik air di awan menjadi berat dan jatuh ke bumi sebagai hujan.',
              iconKind: 'rain-cloud',
            },
            {
              title: '5. Infiltrasi',
              description: 'Air hujan meresap ke pori-pori tanah menjadi cadangan air tanah bersih.',
              iconKind: 'sun-plant',
            },
            {
              title: 'Tanah Berpohon',
              description: 'Akar pohon membantu menahan air hujan agar tidak terjadi banjir & longsor.',
              iconKind: 'clean-earth',
            },
            {
              title: 'Kebersihan Sungai',
              description: 'Tidak membuang sampah ke sungai menjaga kualitas air bagi kehidupan.',
              iconKind: 'trash',
            },
            {
              title: 'Aksi Hemat Air',
              description: 'Menutup keran selesai dipakai adalah cara sederhana menjaga cadangan air.',
              iconKind: 'handwash-phbs',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: 'SIKLUS AIR',
          missionSubtitle: `Misi Konservasi · ${topicLabel}`,
          signpostLines: ['Hemat Air,', 'Jaga Sungai', 'Tetap Jernih!'],
          section1Title: 'Mengenal Tahapan Siklus Air',
          section1Instruction: 'Perhatikan simbol tahapan siklus air di bawah ini!',
          section1Headers: ['Tahap Siklus', 'Gambar/Simbol', 'Penjelasan Singkat'],
          section1Rows: [
            {
              conceptTitle: 'Evaporasi',
              iconKind: 'water-cycle',
              iconCaption: 'Air Menguap',
              shortExplanation: 'Panas matahari mengubah air di permukaan bumi menjadi uap air.',
            },
            {
              conceptTitle: 'Kondensasi & Hujan',
              iconKind: 'rain-cloud',
              iconCaption: 'Awan & Presipitasi',
              shortExplanation: 'Uap air mengembun menjadi awan lalu turun sebagai titik hujan.',
            },
            {
              conceptTitle: 'Resapan & Hemat Air',
              iconKind: 'clean-earth',
              iconCaption: 'Konservasi Air',
              shortExplanation: 'Pohon membantu air meresap ke tanah dan menjaga air bersih.',
            },
          ],
          speechBubbleText: 'Air terus berputar melalui siklus alam, mari kita jaga!',
          section2Title: 'Studi Kasus: Pelestarian Air Bersih',
          section2Instruction: 'Analisis kasus lingkungan air berikut bersama kelompokmu!',
          section2Headers: [
            'No.',
            'Kasus Permasalahan Air',
            'Tahap Siklus Terdampak',
            'Upaya Pencegahan / Solusi',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Halaman sekolah seluruhnya ditutup beton tanpa lubang resapan.' },
            { no: '2.', casePrompt: 'Keran air di tempat cuci tangan dibiarkan menetes sepanjang hari.' },
            { no: '3.', casePrompt: 'Selokan tersumbat sampah plastik saat hujan deras mengguyur.' },
          ],
          closingSlogan: 'Mari Jaga Siklus Air, Wujudkan\nLingkungan Bersih Bebas Kekeringan!',
        },
      };
    }

    if (visualSceneId === 'ipas-space') {
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: 'TATA SURYA',
          subtitleRibbon: 'Jelajah · Amati · Pahami',
          closingSlogan: 'Menjelajah Angkasa Membuka Rasa Ingin Tahu tentang Bumi Kita!',
          cards: buildStyledCards('KARTU ANTARIKSA:', [
            {
              title: 'Matahari Pusat',
              description: 'Bintang raksasa sumber cahaya dan panas yang menjadi pusat orbit planet.',
              iconKind: 'solar-planet',
            },
            {
              title: 'Planet Bumi',
              description: 'Planet ketiga dari Matahari yang memiliki air dan atmosfer pendukung kehidupan.',
              iconKind: 'clean-earth',
            },
            {
              title: 'Rotasi Bumi',
              description: 'Perputaran Bumi pada porosnya menyebabkan pergantian siang dan malam.',
              iconKind: 'clock-time',
            },
            {
              title: 'Revolusi Bumi',
              description: 'Peredaran Bumi mengelilingi Matahari selama 1 tahun menyebabkan perubahan musim.',
              iconKind: 'solar-planet',
            },
            {
              title: 'Bulan & Fasenya',
              description: 'Memantulkan cahaya Matahari sehingga tampak fase sabit, purnama, dan baru.',
              iconKind: 'clock-time',
            },
            {
              title: 'Planet Dalam',
              description: 'Merkurius, Venus, Bumi, dan Mars tersusun atas batuan yang dekat Matahari.',
              iconKind: 'magnet-lab',
            },
            {
              title: 'Planet Bercincin',
              description: 'Saturnus terkenal dengan cincin es dan debu raksasa yang mengelilinginya.',
              iconKind: 'solar-planet',
            },
            {
              title: 'Jaga Planet Kita',
              description: 'Mengurangi polusi menjaga lapisan atmosfer Bumi tetap aman bagi semua.',
              iconKind: 'recycle',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: 'TATA SURYA',
          missionSubtitle: `Misi Antariksa · ${topicLabel}`,
          signpostLines: ['Amati', 'Orbit Bumi', '& Planet!'],
          section1Title: 'Mengenal Anggota & Gerak Tata Surya',
          section1Instruction: 'Amati simbol tata surya di tabel untuk memahami gerak Bumi!',
          section1Headers: ['Objek / Gerak', 'Gambar/Simbol', 'Penjelasan Singkat'],
          section1Rows: [
            {
              conceptTitle: 'Matahari & Orbit',
              iconKind: 'solar-planet',
              iconCaption: 'Pusat Tata Surya',
              shortExplanation: 'Delapan planet mengitari Matahari pada lintasan orbit elips.',
            },
            {
              conceptTitle: 'Rotasi Bumi (24 Jam)',
              iconKind: 'clock-time',
              iconCaption: 'Siang & Malam',
              shortExplanation: 'Bagian Bumi yang menghadap Matahari mengalami siang, sebaliknya malam.',
            },
            {
              conceptTitle: 'Bumi Rumah Kita',
              iconKind: 'clean-earth',
              iconCaption: 'Planet Kehidupan',
              shortExplanation: 'Satu-satunya planet dengan air cair dan oksigen melimpah.',
            },
          ],
          speechBubbleText: 'Bumi berputar setiap hari membuat pagi selalu tiba!',
          section2Title: 'Studi Kasus: Fenomena Rotasi & Revolusi',
          section2Instruction: 'Diskusikan penyebab fenomena antariksa berikut ini!',
          section2Headers: [
            'No.',
            'Fenomena Alam yang Diamati',
            'Jenis Gerak Bumi / Benda Langit',
            'Penjelasan Ilmiah Singkat',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Di Papua matahari sudah terbit pukul 06.00 WIT, sedangkan di Jakarta masih gelap.' },
            { no: '2.', casePrompt: 'Bentuk Bulan terlihat berubah-ubah dari sabit menjadi purnama.' },
            { no: '3.', casePrompt: 'Mengapa seluruh planet tidak bertabrakan saat mengelilingi Matahari?' },
          ],
          closingSlogan: 'Jelajahi Sains Antariksa, Cintai\nPlanet Bumi Rumah Kita Bersama!',
        },
      };
    }

    if (visualSceneId === 'ipas-experiment') {
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: 'EKSPERIMEN',
          subtitleRibbon: 'Amati · Uji · Simpulkan',
          closingSlogan: 'Ilmuwan Cilik Selalu Penasaran, Teliti, dan Jujur pada Data!',
          cards: buildStyledCards('KARTU PENYELIDIK:', [
            {
              title: '1. Mengamati',
              description: 'Menggunakan panca indra untuk melihat sifat wujud benda, warna, atau gerak.',
              iconKind: 'magnet-lab',
            },
            {
              title: '2. Hipotesis',
              description: 'Membuat perkiraan sementara sebelum uji coba dilakukan.',
              iconKind: 'dialogue-bubble',
            },
            {
              title: '3. Uji Percobaan',
              description: 'Menguji magnet, cahaya, energi listrik, atau perubahan wujud benda secara aman.',
              iconKind: 'magnet-lab',
            },
            {
              title: 'Padat & Cair',
              description: 'Es batu padat dapat mencair saat menerima energi panas (kalor).',
              iconKind: 'water-cycle',
            },
            {
              title: 'Gaya & Magnet',
              description: 'Magnet menarik benda logam besi dan memiliki kutub Utara serta Selatan.',
              iconKind: 'magnet-lab',
            },
            {
              title: 'Mengukur Teliti',
              description: 'Memakai penggaris, gelas ukur, atau stopwatch agar data eksperimen akurat.',
              iconKind: 'ruler-measure',
            },
            {
              title: 'Mencatat Tabel',
              description: 'Menulis hasil percobaan dengan rapi sesuai fakta yang benar-benar terjadi.',
              iconKind: 'writing-pen',
            },
            {
              title: 'Menyimpulkan',
              description: 'Menjelaskan apakah dugaan awal terbukti oleh data percobaan kelompok.',
              iconKind: 'bar-chart',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: 'EKSPERIMEN',
          missionSubtitle: `Misi Lab Sains · ${topicLabel}`,
          signpostLines: ['Uji Data,', 'Catat Fakta,', 'Simpulkan!'],
          section1Title: 'Mengenal Langkah Penyelidikan Ilmiah',
          section1Instruction: 'Pahami tiga langkah peneliti cilik berikut sebelum mencoba alat!',
          section1Headers: ['Tahap Sains', 'Gambar/Simbol', 'Tugas Kelompok'],
          section1Rows: [
            {
              conceptTitle: 'Amati & Prediksi',
              iconKind: 'magnet-lab',
              iconCaption: 'Alat Eksperimen',
              shortExplanation: 'Amati alat percobaan dan tuliskan dugaan hasil kelompokmu.',
            },
            {
              conceptTitle: 'Ukur & Catat Data',
              iconKind: 'ruler-measure',
              iconCaption: 'Pengukuran Akurat',
              shortExplanation: 'Lakukan percobaan tertib dan catat hasil sesuai fakta nyata.',
            },
            {
              conceptTitle: 'Analisis & Simpulkan',
              iconKind: 'bar-chart',
              iconCaption: 'Grafik & Simpulan',
              shortExplanation: 'Bandingkan data dengan dugaan awal lalu presentasikan di kelas.',
            },
          ],
          speechBubbleText: 'Buktikan dugaanmu lewat percobaan yang jujur & teliti!',
          section2Title: 'Studi Kasus: Analisis Hasil Percobaan',
          section2Instruction: 'Baca situasi percobaan di bawah ini lalu isi kolom analisisnya!',
          section2Headers: [
            'No.',
            'Situasi Percobaan Kelompok',
            'Konsep Sains yang Bekerja',
            'Penjelasan / Kesimpulan',
          ],
          section2Rows: [
            { no: '1.', casePrompt: `Pada penyelidikan "${topicLabel}", apa perubahan yang tampak jika suhu atau gaya ditambah?` },
            { no: '2.', casePrompt: 'Sebuah paku besi dan penggaris plastik didekatkan pada magnet batang.' },
            { no: '3.', casePrompt: 'Hasil pengukuran kelompok A dan B berbeda karena tidak membaca skala dari nol.' },
          ],
          closingSlogan: 'Berani Bertanya dan Meneliti,\nJadilah Ilmuwan Cilik Kebanggaan Bangsa!',
        },
      };
    }

    // Ecosystem / Social / Human body IPAS fallback
    const isEco = visualSceneId === 'ipas-ecosystem';
    const hero = isEco ? 'EKOSISTEM' : extractHeroKeyword(topic, 'IPAS SD');
    return {
      flashCardDeck: {
        bannerHeader: 'Kartu Penjelajah',
        heroKeyword: hero,
        subtitleRibbon: 'Amati · Hubungkan · Jaga Alam',
        closingSlogan: `Pelajari ${topicLabel} untuk Menjaga Keseimbangan Alam dan Sesama!`,
        cards: buildStyledCards('KARTU IPAS:', [
          {
            title: 'Produsen Hijau',
            description: 'Tumbuhan menghasilkan energi makanan sendiri lewat bantuan cahaya matahari.',
            iconKind: 'sun-plant',
          },
          {
            title: 'Rantai Makanan',
            description: 'Peristiwa makan dan dimakan antarmakhluk hidup menjaga populasi alam.',
            iconKind: 'food-web',
          },
          {
            title: 'Air & Udara Bersih',
            description: 'Komponen abiotik penting agar hewan dan tumbuhan bertahan hidup sehat.',
            iconKind: 'water-cycle',
          },
          {
            title: 'Jaga Kebersihan',
            description: 'Memilah sampah organik dan plastik mencegah kerusakan ekosistem sungai.',
            iconKind: 'recycle',
          },
          {
            title: 'Kesehatan Tubuh',
            description: 'Menjaga organ tubuh & panca indra membuat belajar dan beraktivitas optimal.',
            iconKind: 'human-body',
          },
          {
            title: 'Interaksi Sosial',
            description: 'Manusia saling bekerja sama memenuhi kebutuhan hidup secara rukun.',
            iconKind: 'handshake',
          },
          {
            title: 'Bentang Alam',
            description: 'Kondisi geografis gunung, pantai, dan sawah memengaruhi mata pencaharian warga.',
            iconKind: 'nusantara-map',
          },
          {
            title: 'Aksi Peduli Bumi',
            description: 'Menanam pohon dan hemat energi melestarikan keanekaragaman hayati Indonesia.',
            iconKind: 'clean-earth',
          },
        ]),
      },
      lkpdPoster: {
        bannerHeader: 'LKPD PENJELAJAH',
        heroKeyword: hero,
        missionSubtitle: `Misi Eksplorasi · ${topicLabel}`,
        signpostLines: ['Peduli', 'Alam &', 'Sesama!'],
        section1Title: `Mengenal Konsep Inti ${conciseTopicTitle(topicLabel, 28)}`,
        section1Instruction: 'Perhatikan gambar unsur utama dan hubungan di lingkungan berikut!',
        section1Headers: ['Komponen / Konsep', 'Gambar/Simbol', 'Penjelasan Singkat'],
        section1Rows: [
          {
            conceptTitle: 'Makhluk Hidup (Biotik)',
            iconKind: 'food-web',
            iconCaption: 'Flora & Fauna',
            shortExplanation: 'Tumbuhan produsen, hewan konsumen, dan pengurai yang saling terkait.',
          },
          {
            conceptTitle: 'Lingkungan (Abiotik)',
            iconKind: 'water-cycle',
            iconCaption: 'Air, Tanah & Cahaya',
            shortExplanation: 'Sumber energi dan tempat hidup yang menentukan kelangsungan alam.',
          },
          {
            conceptTitle: 'Peran Manusia Peduli',
            iconKind: 'recycle',
            iconCaption: 'Jaga Ekosistem',
            shortExplanation: `Menerapkan "${topicLabel}" dengan sikap ramah lingkungan.`,
          },
        ],
        speechBubbleText: 'Setiap makhluk hidup memiliki peran penting di alam!',
        section2Title: 'Studi Kasus: Analisis Dampak & Aksi Nyata',
        section2Instruction: 'Baca situasi nyata berikut lalu tuliskan akibat dan solusinya!',
        section2Headers: [
          'No.',
          'Situasi Lingkungan & Sosial',
          'Dampak yang Terjadi',
          'Aksi Solusi Kelompok',
        ],
        section2Rows: [
          { no: '1.', casePrompt: `Keterkaitan peristiwa nyata di lingkungan sekitar dengan "${topicLabel}".` },
          { no: '2.', casePrompt: 'Populasi ular di sawah berkurang drastis akibat perburuan liar.' },
          { no: '3.', casePrompt: 'Warga bergotong royong menanam bibit pohon di bantaran sungai.' },
        ],
        closingSlogan: 'Jaga Harmoni Alam & Sesama,\nBelajar Bermakna untuk Masa Depan!',
      },
    };
  }

  // -------------------------------------------------------------------------
  // MATEMATIKA
  // -------------------------------------------------------------------------
  if (subjectId === 'matematika') {
    if (visualSceneId === 'mtk-geometry') {
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: 'GEOMETRI',
          subtitleRibbon: 'Amati Bentuk · Hitung Sisi · Rakit',
          closingSlogan: 'Kenali Bentuk Bangun di Sekitar Kita dengan Teliti dan Kreatif!',
          cards: buildStyledCards('KARTU GEOMETRI:', [
            {
              title: 'Kubus 3D',
              description: 'Memiliki 6 sisi berbentuk persegi sama luas, 12 rusuk, dan 8 titik sudut.',
              iconKind: 'cube-3d',
            },
            {
              title: 'Balok 3D',
              description: 'Memiliki 6 sisi dengan 3 pasang sisi berhadapan sama besar, 12 rusuk, 8 sudut.',
              iconKind: 'number-blocks',
            },
            {
              title: 'Bangun Datar',
              description: 'Bangun datar 2 dimensi dengan jumlah sisi dan sudut yang khas.',
              iconKind: 'collage-craft',
            },
            {
              title: 'Jenis Sudut',
              description: 'Sudut siku-siku (90°), sudut lancip (< 90°), dan sudut tumpul (> 90°).',
              iconKind: 'angles',
            },
            {
              title: 'Pengukuran Sisi',
              description: 'Gunakan penggaris berskala cm untuk mengukur panjang sisi bangun secara akurat.',
              iconKind: 'ruler-measure',
            },
            {
              title: 'Jaring-Jaring',
              description: 'Rangkaian bangun datar yang jika dilipat akan membentuk bangun ruang utuh.',
              iconKind: 'collage-craft',
            },
            {
              title: 'Benda di Kelas',
              description: 'Papan tulis berbentuk persegi panjang, dadu berbentuk kubus, globe berbentuk bola.',
              iconKind: 'number-blocks',
            },
            {
              title: 'Pola Pengubinan',
              description: 'Susunan bangun datar rapat tanpa celah yang menghiasi lantai dan karya seni.',
              iconKind: 'batik-motif',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: 'GEOMETRI',
          missionSubtitle: `Misi Bangun · ${topicLabel}`,
          signpostLines: ['Hitung Sisi,', 'Rusuk &', 'Titik Sudut!'],
          section1Title: 'Mengenal Ciri Bangun Datar & Ruang',
          section1Instruction: 'Perhatikan simbol bangun geometri dan ciri utamanya berikut!',
          section1Headers: ['Jenis Bangun', 'Gambar/Simbol', 'Ciri Utama (Sisi, Rusuk, Sudut)'],
          section1Rows: [
            {
              conceptTitle: 'Kubus & Balok',
              iconKind: 'cube-3d',
              iconCaption: '6 Sisi · 12 Rusuk',
              shortExplanation: 'Bangun ruang bersisi datar dengan 8 titik sudut tegak lurus.',
            },
            {
              conceptTitle: 'Sudut & Segi Banyak',
              iconKind: 'angles',
              iconCaption: 'Siku-Siku / Lancip',
              shortExplanation: 'Sudut terbentuk dari dua garis lurus yang bertemu di satu titik.',
            },
            {
              conceptTitle: 'Ukur Sisi & Keliling',
              iconKind: 'ruler-measure',
              iconCaption: 'Satuan cm / m',
              shortExplanation: 'Keliling adalah jumlah panjang seluruh sisi terluar bangun datar.',
            },
          ],
          speechBubbleText: 'Benda di kelas seperti penghapus & kotak pensil juga bangun ruang lho!',
          section2Title: 'Studi Kasus: Analisis Bangun di Sekitar Kita',
          section2Instruction: 'Baca soal benda berikut lalu tentukan nama bangun dan unsur pembentuknya!',
          section2Headers: [
            'No.',
            'Benda / Masalah Geometri',
            'Nama Bangun / Sifatnya',
            'Hasil Hitung (Sisi / Rusuk / Ukuran)',
          ],
          section2Rows: [
            { no: '1.', casePrompt: 'Kotak kado berbentuk kubus dengan panjang sisi 10 cm.' },
            { no: '2.', casePrompt: 'Sebuah jendela kelas berbentuk persegi panjang berukuran 120 cm × 80 cm.' },
            { no: '3.', casePrompt: 'Rambu jalan berbentuk segitiga sama sisi panjang sisinya 30 cm.' },
          ],
          closingSlogan: 'Belajar Geometri Jadi Seru,\nTemukan Bentuk Matematika di Sekitar Kita!',
        },
      };
    }

    if (visualSceneId === 'mtk-measure' || visualSceneId === 'mtk-data') {
      const isData = visualSceneId === 'mtk-data';
      const hero = isData ? 'DATA & DIAGRAM' : 'PENGUKURAN';
      return {
        flashCardDeck: {
          bannerHeader: 'Kartu Penjelajah',
          heroKeyword: hero,
          subtitleRibbon: 'Ukur · Catat · Tafsirkan',
          closingSlogan: 'Ketelitian Mengukur dan Membaca Data Membuat Keputusan Semakin Tepat!',
          cards: buildStyledCards(isData ? 'KARTU DATA:' : 'KARTU UKUR:', [
            {
              title: 'Penggaris (cm/m)',
              description: 'Alat ukur panjang benda dari titik nol dengan satuan baku sentimeter.',
              iconKind: 'ruler-measure',
            },
            {
              title: 'Jam & Durasi',
              description: 'Jarum pendek menunjukkan jam, jarum panjang menunjukkan menit (1 jam = 60 menit).',
              iconKind: 'clock-time',
            },
            {
              title: 'Timbangan Berat',
              description: 'Mengukur massa benda dalam satuan gram (g) atau kilogram (kg).',
              iconKind: 'balance-scale',
            },
            {
              title: 'Diagram Batang',
              description: 'Menampilkan perbandingan jumlah data menggunakan tinggi batang secara jelas.',
              iconKind: 'bar-chart',
            },
            {
              title: 'Pecahan & Bagian',
              description: 'Membagi diagram lingkaran menjadi beberapa bagian sama besar sesuai data.',
              iconKind: 'fraction-pie',
            },
            {
              title: 'Keliling & Luas',
              description: 'Luas persegi panjang dihitung dengan mengalikan panjang × lebar.',
              iconKind: 'cube-3d',
            },
            {
              title: 'Turus (Tally)',
              description: 'Garis tegak berkelompok lima untuk menghitung hasil pengumpulan data cepat.',
              iconKind: 'writing-pen',
            },
            {
              title: 'Modus Data',
              description: 'Modus menunjukkan kategori atau pilihan yang paling sering muncul dalam survei.',
              iconKind: 'number-blocks',
            },
          ]),
        },
        lkpdPoster: {
          bannerHeader: 'LKPD PENJELAJAH',
          heroKeyword: hero,
          missionSubtitle: `Misi Numerasi · ${topicLabel}`,
          signpostLines: ['Mulai Dari', 'Angka Nol', 'Biar Akurat!'],
          section1Title: isData ? 'Mengenal Tabel & Diagram Data' : 'Mengenal Alat Ukur Baku & Satuan',
          section1Instruction: 'Amati alat ukur atau bentuk penyajian data pada tabel berikut!',
          section1Headers: ['Jenis Alat / Diagram', 'Gambar/Simbol', 'Kegunaan & Satuan'],
          section1Rows: [
            {
              conceptTitle: isData ? 'Diagram Batang' : 'Penggaris & Meteran',
              iconKind: isData ? 'bar-chart' : 'ruler-measure',
              iconCaption: isData ? 'Bandingkan Tinggi' : 'Panjang (cm / m)',
              shortExplanation: isData
                ? 'Membandingkan banyak data tiap kategori lewat tinggi batang.'
                : 'Mengukur panjang meja, buku, atau pensil mulai dari angka 0.',
            },
            {
              conceptTitle: 'Jam & Waktu',
              iconKind: 'clock-time',
              iconCaption: 'Jam, Menit, Detik',
              shortExplanation: 'Menentukan lama waktu kegiatan berlangsung (waktu selesai - mulai).',
            },
            {
              conceptTitle: 'Neraca / Timbangan',
              iconKind: 'balance-scale',
              iconCaption: 'Berat (kg / gram)',
              shortExplanation: 'Membandingkan massa benda secara adil menggunakan satuan baku.',
            },
          ],
          speechBubbleText: 'Jangan lupa tulis satuannya ya: cm, kg, menit, atau siswa!',
          section2Title: `Studi Kasus: Hitung & Analisis ${isData ? 'Data Kelas' : 'Pengukuran'}`,
          section2Instruction: 'Baca setiap soal kasus lalu tulis langkah hitung dan jawabannya!',
          section2Headers: [
            'No.',
            'Kasus Permasalahan Sehari-Hari',
            'Kalimat Matematika / Cara',
            'Hasil Akhir & Satuan',
          ],
          section2Rows: [
            {
              no: '1.',
              casePrompt: isData
                ? 'Survei hobi kelas: Membaca 12 siswa, Olahraga 15 siswa, Menggambar 9 siswa.'
                : 'Panjang pita Merah 150 cm dan pita Putih 2 meter. Berapa panjang keduanya dalam cm?',
            },
            {
              no: '2.',
              casePrompt: 'Ujian dimulai pukul 07.30 WIB dan selesai pukul 09.00 WIB.',
            },
            {
              no: '3.',
              casePrompt: 'Ibu membeli 2 kg apel dan 500 gram jeruk di pasar buah.',
            },
          ],
          closingSlogan: 'Matematika Sahabat Kita,\nCermat Mengukur, Cerdas Membaca Data!',
        },
      };
    }

    // Default Math (Bilangan / Pecahan / Aljabar)
    const isFraction = /pecahan|desimal|persen/.test(lowTopic);
    const hero = isFraction ? 'PECAHAN' : 'NUMERASI';
    return {
      flashCardDeck: {
        bannerHeader: 'Kartu Penjelajah',
        heroKeyword: hero,
        subtitleRibbon: 'Pahami Konsep · Hitung · Buktikan',
        closingSlogan: 'Matematika Mudah Saat Dipelajari dengan Gambar dan Benda Nyata!',
        cards: buildStyledCards('KARTU NUMERASI:', [
          {
            title: 'Pecahan 1/2 & 1/4',
            description: 'Pembilang di atas menunjukkan bagian yang diambil, penyebut total bagian sama.',
            iconKind: 'fraction-pie',
          },
          {
            title: 'Nilai Tempat',
            description: 'Mengenal ribuan, ratusan, puluhan, dan satuan lewat blok bilangan berwarna.',
            iconKind: 'number-blocks',
          },
          {
            title: 'Persamaan (=)',
            description: 'Ruas kiri dan ruas kanan harus seimbang seperti dua lengan timbangan.',
            iconKind: 'balance-scale',
          },
          {
            title: 'Garis Bilangan',
            description: 'Membantu mengurutkan bilangan bulat dan lompatan penjumlahan/pengurangan.',
            iconKind: 'ruler-measure',
          },
          {
            title: 'Pola Bilangan',
            description: 'Menemukan selisih tetap antarbilangan pada barisan naik atau turun.',
            iconKind: 'bar-chart',
          },
          {
            title: 'Perkalian Grup',
            description: 'Penjumlahan berulang dari kelompok benda dengan jumlah yang sama banyak.',
            iconKind: 'collage-craft',
          },
          {
            title: 'Pecahan Senilai',
            description: '1/2 sama besar dengan 2/4 atau 4/8 karena mewakili luas bagian yang sama.',
            iconKind: 'fraction-pie',
          },
          {
            title: 'Soal Cerita Nyata',
            description: 'Ubah cerita belanja atau berbagi kue menjadi kalimat matematika yang tepat.',
            iconKind: 'clock-time',
          },
        ]),
      },
      lkpdPoster: {
        bannerHeader: 'LKPD PENJELAJAH',
        heroKeyword: hero,
        missionSubtitle: `Misi Hitung · ${topicLabel}`,
        signpostLines: ['Baca Soal,', 'Tulis Cara,', 'Cek Ulang!'],
        section1Title: `Mengenal Model Konsep ${isFraction ? 'Pecahan' : 'Bilangan & Operasi'}`,
        section1Instruction: 'Perhatikan model visual matematika berikut sebelum berlatih!',
        section1Headers: ['Model Konsep', 'Gambar/Simbol', 'Penjelasan Singkat'],
        section1Rows: [
          {
            conceptTitle: 'Model Pecahan Lingkaran',
            iconKind: 'fraction-pie',
            iconCaption: 'Pembilang / Penyebut',
            shortExplanation: 'Bagian diarsir dibanding seluruh potongan pizza sama besar.',
          },
          {
            conceptTitle: 'Blok Nilai Tempat',
            iconKind: 'number-blocks',
            iconCaption: 'Ratusan · Puluhan · Satuan',
            shortExplanation: 'Memudahkan penjumlahan dan pengurangan bersusun secara konkret.',
          },
          {
            conceptTitle: 'Keseimbangan (=)',
            iconKind: 'balance-scale',
            iconCaption: 'Kalimat Matematika',
            shortExplanation: 'Menentukan nilai bilangan yang belum diketahui agar kedua sisi sama.',
          },
        ],
        speechBubbleText: 'Gunakan gambar atau blok bilangan agar berhitung makin mudah!',
        section2Title: 'Studi Kasus: Pecahkan Soal Cerita Kelompok',
        section2Instruction: 'Baca cerita berikut lalu tuliskan kalimat matematika & jawabannya!',
        section2Headers: [
          'No.',
          'Cerita Matematika Sehari-Hari',
          'Kalimat Matematika',
          'Hasil Akhir',
        ],
        section2Rows: [
          {
            no: '1.',
            casePrompt: isFraction
              ? 'Ibu memotong 1 loyang bolu menjadi 8 bagian sama besar. Siti makan 3 potong.'
              : 'Koperasi sekolah punya 125 buku tulis, lalu datang lagi 75 buku baru.',
          },
          {
            no: '2.',
            casePrompt: 'Terdapat 4 kotak pensil warna. Setiap kotak berisi 12 batang pensil.',
          },
          {
            no: '3.',
            casePrompt: 'Uang saku Rp10.000 digunakan membeli roti Rp4.500 dan susu Rp3.500.',
          },
        ],
        closingSlogan: 'Berhitung Cerdas dan Teliti,\nMatematika Membuka Pintu Masa Depan!',
      },
    };
  }

  // -------------------------------------------------------------------------
  // BAHASA INDONESIA
  // -------------------------------------------------------------------------
  if (subjectId === 'bahasa-indonesia') {
    const isOral = visualSceneId === 'bindo-listen-speak';
    const hero = isOral ? 'KOMUNIKASI' : 'LITERASI';
    return {
      flashCardDeck: {
        bannerHeader: 'Kartu Penjelajah',
        heroKeyword: hero,
        subtitleRibbon: 'Simak · Pahami · Berkarya',
        closingSlogan: 'Membaca Membuka Dunia, Berbahasa Santun Mempererat Persahabatan!',
        cards: buildStyledCards('KARTU BAHASA:', [
          {
            title: 'Ide Pokok',
            description: 'Gagasan inti yang menjadi dasar pengembangan sebuah paragraf bacaan.',
            iconKind: 'story-book',
          },
          {
            title: 'Kata Tanya 5W+1H',
            description: 'Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana (ADIKSIMBA).',
            iconKind: 'dialogue-bubble',
          },
          {
            title: 'Berbicara Santun',
            description: 'Gunakan suara jelas, kontak mata ramah, dan pilihan kata yang sopan.',
            iconKind: 'microphone-speak',
          },
          {
            title: 'Kapital & Titik',
            description: 'Huruf kapital mengawali kalimat dan nama orang; tanda titik mengakhiri kalimat.',
            iconKind: 'writing-pen',
          },
          {
            title: 'Kalimat SPOK',
            description: 'Susunan Subjek, Predikat, Objek, dan Keterangan yang mudah dipahami.',
            iconKind: 'poem-scroll',
          },
          {
            title: 'Puisi & Pantun',
            description: 'Karya sastra berima indah (a-b-a-b) yang dibaca dengan ekspresi tepat.',
            iconKind: 'poem-scroll',
          },
          {
            title: 'Menyimak Fokus',
            description: 'Mendengarkan cerita teman sampai selesai lalu mencatat informasi pentingnya.',
            iconKind: 'greet',
          },
          {
            title: 'Kosakata Baru',
            description: 'Mencari arti kata sulit di KBBI lalu menggunakannya dalam kalimat baru.',
            iconKind: 'read-book',
          },
        ]),
      },
      lkpdPoster: {
        bannerHeader: 'LKPD PENJELAJAH',
        heroKeyword: hero,
        missionSubtitle: `Misi Literasi · ${topicLabel}`,
        signpostLines: ['Baca Teliti,', 'Tulis Rapi,', 'Bicara Santun!'],
        section1Title: 'Mengenal Unsur Bacaan & Kaidah Bahasa',
        section1Instruction: 'Perhatikan tiga kunci literasi bahasa Indonesia di tabel berikut!',
        section1Headers: ['Unsur Literasi', 'Gambar/Simbol', 'Penjelasan Singkat'],
        section1Rows: [
          {
            conceptTitle: 'Ide Pokok & Cerita',
            iconKind: 'story-book',
            iconCaption: 'Gagasan Utama',
            shortExplanation: 'Inti pembicaraan tiap paragraf agar kita memahami isi bacaan.',
          },
          {
            conceptTitle: 'Tanya Jawab ADIKSIMBA',
            iconKind: 'dialogue-bubble',
            iconCaption: '5W + 1H',
            shortExplanation: 'Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana cerita terjadi.',
          },
          {
            conceptTitle: 'Ejaan (EYD) & Tulisan',
            iconKind: 'writing-pen',
            iconCaption: 'Kalimat Efektif',
            shortExplanation: 'Memakai huruf kapital, tanda baca tepat, dan pilihan kata santun.',
          },
        ],
        speechBubbleText: 'Kalimat yang rapi dan ejaan tepat membuat pembaca mudah paham!',
        section2Title: 'Studi Kasus: Analisis Teks & Sunting Kalimat',
        section2Instruction: 'Baca setiap situasi teks lalu tuliskan perbaikan atau gagasanmu!',
        section2Headers: [
          'No.',
          'Kutipan Teks / Situasi Bahasa',
          'Temuan Kekurangan / Unsur',
          'Perbaikan Kalimat / Tanggapan',
        ],
        section2Rows: [
          { no: '1.', casePrompt: 'kalimat: "kemarin budi membaca buku dongeng di perpustakaan"' },
          { no: '2.', casePrompt: 'Saat teman mempresentasikan cerita di depan kelas, ada yang berbicara sendiri.' },
          { no: '3.', casePrompt: `Buat 1 kalimat utama bertema "${topicLabel}" menggunakan unsur S-P-O-K!` },
        ],
        closingSlogan: 'Gemar Membaca & Santun Berbahasa,\nWujudkan Generasi Cerdas Berbudaya!',
      },
    };
  }

  // -------------------------------------------------------------------------
  // SENI BUDAYA
  // -------------------------------------------------------------------------
  if (subjectId === 'seni-budaya') {
    const isPerf = visualSceneId === 'seni-music-dance';
    const hero = isPerf ? 'MUSIK & TARI' : 'SENI KARYA';
    return {
      flashCardDeck: {
        bannerHeader: 'Kartu Penjelajah',
        heroKeyword: hero,
        subtitleRibbon: 'Amati · Ciptakan · Apresiasi',
        closingSlogan: 'Berkarya dengan Hati Menjadikan Budaya Nusantara Tetap Hidup!',
        cards: buildStyledCards('KARTU KREATIF:', [
          {
            title: 'Warna Primer',
            description: 'Merah, kuning, dan biru adalah warna dasar pencipta warna-warna baru.',
            iconKind: 'color-palette',
          },
          {
            title: 'Garis & Tekstur',
            description: 'Garis lurus, lengkung, dan zig-zag membentuk karakter karya rupa yang hidup.',
            iconKind: 'batik-motif',
          },
          {
            title: 'Motif Batik',
            description: 'Ragam hias tradisional bermakna filosofis indah warisan budaya Indonesia.',
            iconKind: 'batik-motif',
          },
          {
            title: 'Kolase Kreatif',
            description: 'Menempel daun kering, biji-bijian, atau kertas bekas menjadi lukisan unik.',
            iconKind: 'collage-craft',
          },
          {
            title: 'Irama & Ketukan',
            description: 'Pola bunyi teratur cepat atau lambat (tempo) yang menghidupkan lagu daerah.',
            iconKind: 'microphone-speak',
          },
          {
            title: 'Angklung & Musik',
            description: 'Alat musik bambu tradisional yang dimainkan secara kompak dalam regu.',
            iconKind: 'angklung-music',
          },
          {
            title: 'Tari Daerah',
            description: 'Gerak tubuh berirama yang kompak menggambarkan cerita dan budaya lokal.',
            iconKind: 'traditional-dance',
          },
          {
            title: 'Apresiasi Karya',
            description: 'Memberi pujian santun atas keindahan dan usaha karya teman satu kelas.',
            iconKind: 'handshake',
          },
        ]),
      },
      lkpdPoster: {
        bannerHeader: 'LKPD PENJELAJAH',
        heroKeyword: hero,
        missionSubtitle: `Misi Kreatif · ${topicLabel}`,
        signpostLines: ['Berani', 'Berkreasi', '& Apresiasi!'],
        section1Title: `Mengenal Unsur Seni pada ${conciseTopicTitle(topicLabel, 26)}`,
        section1Instruction: 'Perhatikan unsur warna, motif, dan irama seni di bawah ini!',
        section1Headers: ['Unsur Seni', 'Gambar/Simbol', 'Penjelasan Singkat'],
        section1Rows: [
          {
            conceptTitle: 'Warna & Harmoni',
            iconKind: 'color-palette',
            iconCaption: 'Warna Primer-Sekunder',
            shortExplanation: 'Campuran warna primer menghasilkan warna sekunder yang cerah.',
          },
          {
            conceptTitle: isPerf ? 'Musik & Irama Daerah' : 'Motif & Pola Garis',
            iconKind: isPerf ? 'angklung-music' : 'batik-motif',
            iconCaption: isPerf ? 'Tempo & Nada' : 'Motif Dekoratif',
            shortExplanation: isPerf
              ? 'Ketukan teratur dan nada serasi membuat lagu dan tari terasa kompak.'
              : 'Pengulangan garis dan bentuk simetris menciptakan pola ragam hias.',
          },
          {
            conceptTitle: isPerf ? 'Tari Nusantara' : 'Karya Ramah Alam',
            iconKind: isPerf ? 'traditional-dance' : 'collage-craft',
            iconCaption: isPerf ? 'Gerak Kompak' : 'Bahan Daur Ulang',
            shortExplanation: isPerf
              ? 'Memadukan gerak tangan, kaki, dan ekspresi sesuai musik pengiring.'
              : 'Memanfaatkan daun kering, kardus, atau kertas warna menjadi karya bermakna.',
          },
        ],
        speechBubbleText: 'Setiap anak punya ide seni yang unik! Ayo berkarya dengan gembira!',
        section2Title: 'Studi Kasus: Rancang & Apresiasi Karya',
        section2Instruction: 'Diskusikan rancangan atau situasi pameran seni berikut ini!',
        section2Headers: [
          'No.',
          'Situasi Studio / Pentas Seni',
          'Unsur / Bahan yang Dipilih',
          'Solusi Kreatif Kelompok',
        ],
        section2Rows: [
          { no: '1.', casePrompt: 'Kelompok hanya memiliki cat warna merah, kuning, dan biru, tapi butuh warna hijau.' },
          { no: '2.', casePrompt: `Merancang proyek karya "${topicLabel}" dengan bahan ramah lingkungan di sekolah.` },
          { no: '3.', casePrompt: 'Karya teman terlihat berbeda dari contoh papan tulis, namun tampak unik dan rapi.' },
        ],
        closingSlogan: 'Imajinasi Indah, Karya Bermakna,\nCintai dan Lestarikan Seni Budaya Nusantara!',
      },
    };
  }

  // -------------------------------------------------------------------------
  // PJOK
  // -------------------------------------------------------------------------
  const isHealth = visualSceneId === 'pjok-health';
  const hero = isHealth ? 'HIDUP SEHAT' : 'GERAK BUGAR';
  return {
    flashCardDeck: {
      bannerHeader: 'Kartu Penjelajah',
      heroKeyword: hero,
      subtitleRibbon: 'Pemanasan · Aktif · Sportif',
      closingSlogan: 'Tubuh Bugar, Hati Gembira, Siap Belajar dengan Penuh Semangat!',
      cards: buildStyledCards('KARTU BUGAR:', [
        {
          title: 'Pemanasan Aman',
          description: 'Meregangkan otot dari kepala hingga kaki sebelum olahraga mencegah cedera.',
          iconKind: 'stretching',
        },
        {
          title: 'Gerak Lokomotor',
          description: 'Berjalan, berlari, dan melompat berpindah tempat dengan tubuh seimbang.',
          iconKind: 'running-sport',
        },
        {
          title: 'Gerak Manipulatif',
          description: 'Melempar, menangkap, menendang, dan menggiring bola dengan koordinasi mata-tangan.',
          iconKind: 'team-ball',
        },
        {
          title: 'Isi Piringku',
          description: 'Makan makanan bergizi seimbang: nasi, lauk, sayur, buah, dan cukup air putih.',
          iconKind: 'healthy-plate',
        },
        {
          title: 'Cuci Tangan PHBS',
          description: 'Mencuci tangan memakai sabun sebelum makan dan setelah bermain melindungi dari kuman.',
          iconKind: 'handwash-phbs',
        },
        {
          title: 'Pertolongan P3K',
          description: 'Membersihkan luka gores ringan dengan air bersih dan menutupnya dengan plester.',
          iconKind: 'first-aid',
        },
        {
          title: 'Kerja Sama Regu',
          description: 'Mengoper bola kepada teman dan mematuhi aturan wasit membuat permainan seru.',
          iconKind: 'handshake',
        },
        {
          title: 'Pendinginan',
          description: 'Mengatur napas perlahan setelah olahraga dan tidur cukup 8–10 jam semalam.',
          iconKind: 'clock-time',
        },
      ]),
    },
    lkpdPoster: {
      bannerHeader: 'LKPD PENJELAJAH',
      heroKeyword: hero,
      missionSubtitle: `Misi Sehat · ${topicLabel}`,
      signpostLines: ['Pemanasan', 'Dulu, Baru', 'Berlari!'],
      section1Title: isHealth
        ? 'Mengenal Pola Hidup Bersih, Gizi & P3K'
        : 'Mengenal Keterampilan Gerak & Sportivitas',
      section1Instruction: 'Perhatikan panduan kesehatan dan gerak aman di tabel berikut!',
      section1Headers: ['Komponen PJOK', 'Gambar/Simbol', 'Penjelasan Singkat'],
      section1Rows: [
        {
          conceptTitle: isHealth ? 'Gizi Isi Piringku' : 'Pemanasan & Gerak Dasar',
          iconKind: isHealth ? 'healthy-plate' : 'stretching',
          iconCaption: isHealth ? 'Karbo · Lauk · Sayur' : 'Lentur & Aman',
          shortExplanation: isHealth
            ? 'Memadukan makanan pokok, lauk berprotein, sayur, dan buah tiap makan.'
            : 'Menyiapkan otot dan sendi sebelum melakukan gerak inti olahraga.',
        },
        {
          conceptTitle: isHealth ? 'Cuci Tangan PHBS' : 'Permainan Bola & Regu',
          iconKind: isHealth ? 'handwash-phbs' : 'team-ball',
          iconCaption: isHealth ? 'Bebas Kuman' : 'Kompak & Sportif',
          shortExplanation: isHealth
            ? 'Membiasakan perilaku bersih di sekolah dan rumah setiap hari.'
            : 'Melatih kelincahan, kerja sama, serta kepatuhan aturan bermain.',
        },
        {
          conceptTitle: 'Keselamatan & P3K',
          iconKind: 'first-aid',
          iconCaption: 'Tanggap Cedera',
          shortExplanation: 'Melapor guru dan memberi pertolongan pertama aman jika teman lecet.',
        },
      ],
      speechBubbleText: 'Jangan lupa pemanasan & minum air putih agar tubuh tetap bugar!',
      section2Title: 'Studi Kasus: Tindakan Aman & Sportif',
      section2Instruction: 'Baca kasus kegiatan PJOK berikut lalu tulis sikap yang tepat!',
      section2Headers: [
        'No.',
        'Situasi di Lapangan / Kantin',
        'Risiko / Aturan Terkait',
        'Tindakan Sehat & Sportif',
      ],
      section2Rows: [
        { no: '1.', casePrompt: 'Doni langsung berlari kencang saat pelajaran PJOK tanpa pemanasan.' },
        { no: '2.', casePrompt: 'Lutut teman tergores saat bermain bola kasti di halaman sekolah.' },
        { no: '3.', casePrompt: 'Tim mengalami kekalahan tipis dalam pertandingan persahabatan antarkelas.' },
      ],
      closingSlogan: 'Tubuh Sehat, Jiwa Sportif,\nMari Bergerak Aktif Setiap Hari!',
    },
  };
}
