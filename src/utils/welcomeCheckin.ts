export type CheckinMoodId =
  | 'bersyukur'
  | 'bahagia'
  | 'semangat'
  | 'sedih'
  | 'bingung'
  | 'ragu'
  | 'lelah';

export interface CheckinMoodOption {
  id: CheckinMoodId;
  label: string;
  emoji: string;
  hint: string;
}

export interface InitialCheckinEntry {
  id: string;
  visitorKey: string;
  studentName: string;
  mood: CheckinMoodId;
  promptMessage: string;
  reflectionAnswer: string;
  deviceBrand: string;
  createdAt: string;
}

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const CHECKIN_BOUNDS = {
  VISITOR_KEY_MIN: 4,
  VISITOR_KEY_MAX: 32,
  STUDENT_NAME_MIN: 2,
  STUDENT_NAME_MAX: 80,
  PROMPT_MESSAGE_MIN: 5,
  PROMPT_MESSAGE_MAX: 350,
  REFLECTION_ANSWER_MIN: 3,
  REFLECTION_ANSWER_MAX: 600,
  DEVICE_BRAND_MIN: 1,
  DEVICE_BRAND_MAX: 80,
} as const;

export const CHECKIN_VISIT_COUNT_KEY = 'mrt_student_visit_count_v1';
export const LOCAL_CHECKINS_STORAGE_KEY = 'mrt_initial_checkins_v1';

export const CHECKIN_MOOD_OPTIONS: readonly CheckinMoodOption[] = [
  {
    id: 'bersyukur',
    label: 'Bersyukur',
    emoji: '🙏',
    hint: 'Banyak hal baik yang patut disyukuri',
  },
  {
    id: 'bahagia',
    label: 'Bahagia',
    emoji: '😄',
    hint: 'Hati lagi happy dan lega',
  },
  {
    id: 'semangat',
    label: 'Semangat',
    emoji: '🔥',
    hint: 'Lagi on-fire buat belajar & ngebut tugas',
  },
  {
    id: 'sedih',
    label: 'Sedih',
    emoji: '😔',
    hint: 'Lagi mellow atau ada yang bikin kepikiran',
  },
  {
    id: 'bingung',
    label: 'Bingung',
    emoji: '😵‍💫',
    hint: 'Lagi nyari arah atau pusing materi',
  },
  {
    id: 'ragu',
    label: 'Ragu-ragu',
    emoji: '🤔',
    hint: 'Masih bimbang atau belum yakin langkahnya',
  },
  {
    id: 'lelah',
    label: 'Capek / Lelah',
    emoji: '😮‍💨',
    hint: 'Butuh napas sebentar di tengah kesibukan',
  },
];

export const CHECKIN_MOOD_LABELS: Record<CheckinMoodId, string> = {
  bersyukur: '🙏 Bersyukur',
  bahagia: '😄 Bahagia',
  semangat: '🔥 Semangat',
  sedih: '😔 Sedih',
  bingung: '😵‍💫 Bingung',
  ragu: '🤔 Ragu-ragu',
  lelah: '😮‍💨 Capek / Lelah',
};

export interface DailyGaulMotivation {
  index: number;
  dateKey: string;
  quote: string;
  vibeTag: string;
}

export const DAILY_GAUL_MOTIVATIONS: readonly { quote: string; vibeTag: string }[] = [
  {
    quote:
      'Gak harus langsung jago hari ini, yang penting hari ini gak skip progres. Pelan-pelan asal nyampe garis finis!',
    vibeTag: 'Anti Wacana',
  },
  {
    quote:
      'Mood boleh naik turun kayak sinyal, tapi niat lulus tepat waktu wajib stabil full bar.',
    vibeTag: 'Mode Pejuang UT',
  },
  {
    quote:
      'Capek itu valid, nyerah yang jangan. Istirahat bentar, minum air putih, terus gas lagi pelan-pelan.',
    vibeTag: 'Jaga Energi',
  },
  {
    quote:
      'Modul numpuk jangan cuma ditatap, buka satu halaman aja dulu—biasanya setelah itu malah keterusan beres.',
    vibeTag: 'Mulai Aja Dulu',
  },
  {
    quote:
      'Overthinking gak bikin tugas kelar, tapi nyicil 15 menit sekarang bakal bikin tidurmu malam ini jauh lebih nyenyak.',
    vibeTag: 'Cuan Waktu',
  },
  {
    quote:
      'Keren bukan berarti gak pernah bingung, tapi tetap mau nyari tahu pas lagi buntu. Kamu hebat udah nyampe titik ini!',
    vibeTag: 'Mental Juara',
  },
  {
    quote:
      'Jangan bandingin chapter 1 kamu sama chapter 20 orang lain. Fokus aja nge-upgrade versi diri kamu yang kemarin.',
    vibeTag: 'Fokus Diri Sendiri',
  },
  {
    quote:
      'Ujian itu cuma ngecek seberapa siap kita, bukan buat ngehukum. Latihan pelan-pelan sekarang biar pas hari-H santai.',
    vibeTag: 'Siap Tempur',
  },
  {
    quote:
      'Sekecil apa pun usaha belajar hari ini, itu tabungan buat senyum bangga kamu pas lihat IPK nanti.',
    vibeTag: 'Investasi Masa Depan',
  },
  {
    quote:
      'Kerja, kuliah, ngurus rumah—semuanya berat. Jadi kalau hari ini kamu masih bertahan dan mau belajar, kasih apresiasi buat dirimu sendiri!',
    vibeTag: 'Respect Banget',
  },
  {
    quote:
      'Deadline makin deket? Santai, tarik napas, kerjain dari yang paling gampang biar momentum jalan terus.',
    vibeTag: 'Anti Panik',
  },
  {
    quote:
      'Gak papa jalan pelan kayak kura-kura, asal arahnya bener daripada ngebut tapi muter-muter di tempat.',
    vibeTag: 'Konsisten Menang',
  },
  {
    quote:
      'Setiap soal latihan yang salah hari ini tuh penyelamat biar gak salah lagi di ujian beneran. Gas terus!',
    vibeTag: 'Belajar dari Salah',
  },
  {
    quote:
      'Semesta suka sama orang yang gak cuma berdoa tapi juga gerak nyicil ikhtiar. Semoga hari ini dilancarkan semua urusanmu!',
    vibeTag: 'Ikhtiar & Doa',
  },
  {
    quote:
      'Kalau hari ini rasanya berat banget, ingat lagi alasan kenapa dulu kamu nekat mulai. Tanggung kan kalau berhenti di tengah jalan?',
    vibeTag: 'Inget Tujuan Awal',
  },
  {
    quote:
      'Skor tinggi bukan soal siapa yang paling jenius, tapi siapa yang paling sering latihan sebelum orang lain mulai.',
    vibeTag: 'Start Lebih Awal',
  },
  {
    quote:
      'Jangan tunggu mood bagus baru belajar—kadang mood bagus justru muncul setelah kamu berani mulai 5 menit.',
    vibeTag: 'Aturan 5 Menit',
  },
  {
    quote:
      'Hidup udah cukup ribet, jadi pas belajar nikmatin aja prosesnya satu topik per satu topik. Gak usah buru-buru!',
    vibeTag: 'Santai Tapi Pasti',
  },
  {
    quote:
      'Kunci biar gak gampang burn-out: apresiasi hal kecil yang udah berhasil kamu selesaikan hari ini, sekecil apa pun itu.',
    vibeTag: 'Self Care',
  },
  {
    quote:
      'Bingung pas baca materi itu tanda otakmu lagi kerja ngebangun pemahaman baru. Keep going, bentar lagi klik kok!',
    vibeTag: 'Lagi Level Up',
  },
  {
    quote:
      'Masa depanmu lagi nungguin versi kamu yang hari ini milih tetap belajar walau lagi mager setengah mati.',
    vibeTag: 'Lawan Mager',
  },
  {
    quote:
      'Tukar scroll tanpa arah 20 menit jadi 1 sesi tryout singkat—efeknya buat ketenangan pikiran beda jauh!',
    vibeTag: 'Smart Habit',
  },
  {
    quote:
      'Gak semua orang berani kuliah sambil berjuang di banyak peran kayak kamu. Keren banget sih daya juangmu!',
    vibeTag: 'Pejuang Tangguh',
  },
  {
    quote:
      'Ragu-ragu itu wajar, yang penting jangan biarkan keraguan bikin kamu diem di tempat. Coba aja dulu, evaluasi belakangan.',
    vibeTag: 'Berani Gerak',
  },
  {
    quote:
      'Hari baru, energi baru! Apapun yang kurang oke kemarin biarin jadi pelajaran, hari ini kita tulis progres yang lebih cakep.',
    vibeTag: 'Reset Semangat',
  },
  {
    quote:
      'Bukan seberapa cepat kamu paham, tapi seberapa konsisten kamu balik lagi buat belajar meski sempat ketunda.',
    vibeTag: 'Balik Lagi Kuat',
  },
  {
    quote:
      'Satu ringkasan kecil hari ini lebih berharga daripada seribu rencana belajar yang cuma numpuk di kepala.',
    vibeTag: 'Eksekusi Nyata',
  },
  {
    quote:
      'Kamu gak sendirian kok di perjalanan kuliah ini. Tarik napas, senyum dikit, yuk tuntaskan target hari ini bareng-bareng!',
    vibeTag: 'Bareng-Bareng Kuat',
  },
  {
    quote:
      'Percaya deh, rasa lega setelah beresin satu modul atau satu simulasi tuh candu banget bikin hari terasa produktif.',
    vibeTag: 'Dopamin Positif',
  },
  {
    quote:
      'Bikin target secukupnya tapi tuntas, daripada target selangit tapi akhirnya gak kesentuh sama sekali.',
    vibeTag: 'Realistis & Tuntas',
  },
  {
    quote:
      'Semoga setiap waktu yang kamu luangin buat belajar hari ini balik lagi jadi ilmu berkah dan jalan rezeki yang lapang!',
    vibeTag: 'Penuh Berkah',
  },
];

const INDONESIAN_DAYS = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const;

const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

export function getIndonesianTimeGreeting(now: Date = new Date()): string {
  const hour = now.getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export function getIndonesianDayName(now: Date = new Date()): string {
  return INDONESIAN_DAYS[now.getDay()] ?? 'Hari Ini';
}

export function formatIndonesianFullDate(now: Date = new Date()): string {
  const dayName = getIndonesianDayName(now);
  const monthName = INDONESIAN_MONTHS[now.getMonth()] ?? '';
  return `${dayName}, ${now.getDate()} ${monthName} ${now.getFullYear()}`;
}

export function getLocalCalendarDateKey(now: Date = new Date()): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getDailyGaulMotivation(now: Date = new Date()): DailyGaulMotivation {
  // Hitung jumlah hari sejak epoch berdasarkan tanggal kalender lokal agar konsisten seharian dan berganti tepat tengah malam lokal
  const localDayNumber = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000
  );
  const len = DAILY_GAUL_MOTIVATIONS.length;
  const index = ((localDayNumber % len) + len) % len;
  const picked = DAILY_GAUL_MOTIVATIONS[index];
  return {
    index,
    dateKey: getLocalCalendarDateKey(now),
    quote: picked.quote,
    vibeTag: picked.vibeTag,
  };
}

const MOOD_PROMPTS: Record<CheckinMoodId, (dayName: string) => string> = {
  bersyukur: (day) =>
    `wah ngomong-ngomong hal apa nih yang membuat kamu bersyukur di hari ${day} ini.`,
  bahagia: (day) =>
    `ceritain dong hal seru apa nih yang bikin kamu bahagia di hari ${day} ini.`,
  semangat: (day) =>
    `mantap banget! Hal apa nih yang lagi bikin semangatmu membara di hari ${day} ini.`,
  sedih: (day) =>
    `kalau boleh berbagi, hal apa yang bikin kamu sedih di hari ${day} ini? Peluk jauh, semoga lekas lega ya.`,
  bingung: (day) =>
    `bagian atau hal apa nih yang lagi bikin kamu bingung di hari ${day} ini? Pelan-pelan kita urai bareng.`,
  ragu: (day) =>
    `hal apa nih yang masih bikin kamu ragu-ragu di hari ${day} ini? Semoga setelah ini langkahmu makin mantap ya.`,
  lelah: (day) =>
    `pasti aktivitasmu lagi padat banget—hal apa yang bikin kamu capek di hari ${day} ini? Jangan lupa istirahat sebentar ya.`,
};

const MOOD_CLOSINGS: Record<CheckinMoodId, { returning: string; first: string }> = {
  bersyukur: {
    returning:
      'Senang sekali rasanya kamu berkunjung lagi ke sini, semoga dalam keberkahan ya 😀.',
    first:
      'Senang sekali rasanya kamu mampir ke sini, semoga rasa syukurmu terus mengalir dan dimudahkan belajarnya ya 😀.',
  },
  bahagia: {
    returning:
      'Asyik banget lihat kamu balik lagi dengan aura positif—semoga kebahagiaanmu hari ini bikin belajarmu makin lancar 😄!',
    first:
      'Ikut senang dengarnya! Semoga mood bagus ini bikin semua materi dan latihan hari ini gampang nempel ya ✨.',
  },
  semangat: {
    returning:
      'Keren banget konsistensimu balik lagi ke sini! Gas terus targetmu hari ini sampai tuntas ya 🔥.',
    first:
      'Energi positifmu luar biasa! Ayo salurkan semangat itu jadi progres belajar yang nyata hari ini 💪.',
  },
  sedih: {
    returning:
      'Terima kasih sudah tetap menyempatkan diri mampir lagi walau hati sedang berat—pelan-pelan ya, kamu nggak sendirian 🤍.',
    first:
      'Nggak apa-apa banget kalau hari ini terasa berat. Ambil napas sejenak, semoga suasana hatimu lekas membaik dan tenang lagi 🌷.',
  },
  bingung: {
    returning:
      'Senang kamu kembali mencari titik terang di sini—kita urai satu per satu pelan-pelan sampai semuanya terasa jelas ya 🌱.',
    first:
      'Wajar banget kalau sesekali merasa bingung saat belajar. Yuk pelan-pelan rapikan fokusmu, nanti pasti ketemu alurnya 🙂.',
  },
  ragu: {
    returning:
      'Terima kasih sudah kembali melangkah hari ini—keraguan itu pelan-pelan akan hilang begitu kamu mencoba selangkah demi selangkah 🙌.',
    first:
      'Rasa ragu di awal itu manusiawi kok. Percaya sama prosesmu hari ini, mulai dari langkah kecil dulu ya 🌟.',
  },
  lelah: {
    returning:
      'Hebat banget kamu masih menyempatkan mampir di tengah rasa lelah—kerjakan secukupnya lalu jangan lupa istirahat ya ☕.',
    first:
      'Terima kasih sudah bertahan sejauh ini! Nggak perlu buru-buru, kerjakan semampunya dan tetap jaga kesehatanmu ya 🫶.',
  },
};

export function buildContextualCheckinGreeting(params: {
  studentName: string;
  mood: CheckinMoodId;
  visitCount?: number;
  now?: Date;
}): string {
  const now = params.now ?? new Date();
  const cleanName = params.studentName.trim() || 'Teman';
  const greeting = getIndonesianTimeGreeting(now);
  const dayName = getIndonesianDayName(now);
  const moodQuestion = MOOD_PROMPTS[params.mood](dayName);
  const closings = MOOD_CLOSINGS[params.mood];
  const visitSentence = (params.visitCount ?? 2) > 1 ? closings.returning : closings.first;

  return `${greeting} ${cleanName}, ${moodQuestion} ${visitSentence}`;
}

export function getCheckinVisitCount(): number {
  if (typeof window === 'undefined' || !window.localStorage) return 1;
  try {
    const raw = window.localStorage.getItem(CHECKIN_VISIT_COUNT_KEY);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
  } catch {
    return 1;
  }
}

export function recordStudentVisitCount(): number {
  const next = getCheckinVisitCount() + 1;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(CHECKIN_VISIT_COUNT_KEY, String(next));
    } catch {
      // Abaikan error penyimpanan lokal
    }
  }
  return next;
}

export function isValidCheckinMood(value: unknown): value is CheckinMoodId {
  return (
    value === 'bersyukur' ||
    value === 'bahagia' ||
    value === 'semangat' ||
    value === 'sedih' ||
    value === 'bingung' ||
    value === 'ragu' ||
    value === 'lelah'
  );
}

export function validateInitialCheckin(input: {
  studentName: string;
  mood: CheckinMoodId | null;
  reflectionAnswer: string;
}): {
  valid: boolean;
  error?: string;
  trimmedName: string;
  trimmedAnswer: string;
} {
  const trimmedName = input.studentName.trim().slice(0, CHECKIN_BOUNDS.STUDENT_NAME_MAX);
  const trimmedAnswer = input.reflectionAnswer
    .trim()
    .slice(0, CHECKIN_BOUNDS.REFLECTION_ANSWER_MAX);

  if (trimmedName.length < CHECKIN_BOUNDS.STUDENT_NAME_MIN) {
    return {
      valid: false,
      trimmedName,
      trimmedAnswer,
      error: 'Nama lengkap minimal 2 karakter.',
    };
  }
  if (!input.mood || !isValidCheckinMood(input.mood)) {
    return {
      valid: false,
      trimmedName,
      trimmedAnswer,
      error: 'Pilih kabar / perasaanmu saat ini terlebih dahulu.',
    };
  }
  if (trimmedAnswer.length < CHECKIN_BOUNDS.REFLECTION_ANSWER_MIN) {
    return {
      valid: false,
      trimmedName,
      trimmedAnswer,
      error: 'Tuliskan sedikit jawaban refleksi awalmu (minimal 3 karakter).',
    };
  }
  return { valid: true, trimmedName, trimmedAnswer };
}

export function createInitialCheckinEntry(input: {
  visitorKey: string;
  studentName: string;
  mood: CheckinMoodId;
  promptMessage: string;
  reflectionAnswer: string;
  deviceBrand: string;
  now?: Date;
}): InitialCheckinEntry {
  const safeKey = input.visitorKey
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, CHECKIN_BOUNDS.VISITOR_KEY_MAX);
  const visitorKey = safeKey.length >= CHECKIN_BOUNDS.VISITOR_KEY_MIN ? safeKey : 'V-ANON01';
  const studentName = input.studentName.trim().slice(0, CHECKIN_BOUNDS.STUDENT_NAME_MAX);
  const promptMessage = input.promptMessage.trim().slice(0, CHECKIN_BOUNDS.PROMPT_MESSAGE_MAX);
  const reflectionAnswer = input.reflectionAnswer
    .trim()
    .slice(0, CHECKIN_BOUNDS.REFLECTION_ANSWER_MAX);
  const deviceBrand =
    input.deviceBrand.trim().slice(0, CHECKIN_BOUNDS.DEVICE_BRAND_MAX) || 'Perangkat Pengunjung';

  return {
    id: `chk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    visitorKey,
    studentName,
    mood: input.mood,
    promptMessage,
    reflectionAnswer,
    deviceBrand,
    createdAt: (input.now ?? new Date()).toISOString(),
  };
}

export function buildFirestoreCheckinPayload(entry: InitialCheckinEntry): {
  visitorKey: string;
  studentName: string;
  mood: CheckinMoodId;
  promptMessage: string;
  reflectionAnswer: string;
  deviceBrand: string;
} {
  const safeKey = entry.visitorKey
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, CHECKIN_BOUNDS.VISITOR_KEY_MAX);
  return {
    visitorKey: safeKey.length >= CHECKIN_BOUNDS.VISITOR_KEY_MIN ? safeKey : 'V-ANON01',
    studentName: entry.studentName.trim().slice(0, CHECKIN_BOUNDS.STUDENT_NAME_MAX),
    mood: isValidCheckinMood(entry.mood) ? entry.mood : 'bersyukur',
    promptMessage:
      entry.promptMessage.trim().slice(0, CHECKIN_BOUNDS.PROMPT_MESSAGE_MAX) ||
      'Refleksi awal pengunjung',
    reflectionAnswer: entry.reflectionAnswer
      .trim()
      .slice(0, CHECKIN_BOUNDS.REFLECTION_ANSWER_MAX),
    deviceBrand:
      entry.deviceBrand.trim().slice(0, CHECKIN_BOUNDS.DEVICE_BRAND_MAX) || 'Perangkat Pengunjung',
  };
}

export function loadLocalInitialCheckins(): InitialCheckinEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_CHECKINS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalInitialCheckin(entry: InitialCheckinEntry): InitialCheckinEntry[] {
  const next = [entry, ...loadLocalInitialCheckins()].slice(0, 50);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(LOCAL_CHECKINS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan error penyimpanan lokal
    }
  }
  return next;
}

export const DEVELOPER_BIRTHDAY_MONTH_INDEX = 4; // Mei (0-indexed: Jan=0 .. Mei=4)
export const DEVELOPER_BIRTHDAY_DAY = 13;
export const LOCAL_BIRTHDAY_WISHES_STORAGE_KEY = 'mrt_birthday_wishes_v1';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const BIRTHDAY_WISH_BOUNDS = {
  SENDER_NAME_MIN: 2,
  SENDER_NAME_MAX: 80,
  WISH_MESSAGE_MIN: 5,
  WISH_MESSAGE_MAX: 600,
  YEAR_MIN: 2024,
  YEAR_MAX: 2100,
} as const;

export interface DeveloperBirthdayWishEntry {
  id: string;
  senderName: string;
  wishMessage: string;
  birthdayYear: number;
  createdAt: string;
}

export function isDeveloperBirthday(now: Date = new Date()): boolean {
  return (
    now.getMonth() === DEVELOPER_BIRTHDAY_MONTH_INDEX &&
    now.getDate() === DEVELOPER_BIRTHDAY_DAY
  );
}

export function getDeveloperBirthdayGreeting(year: number): {
  headline: string;
  dateBadge: string;
  tribute: string;
  prayers: string;
} {
  return {
    headline: `Selamat Ulang Tahun, Mr. T! 🎉`,
    dateBadge: `13 Mei ${year}`,
    tribute:
      'Terima kasih telah menghadirkan, merawat, dan terus menyempurnakan platform belajar gratis ini dengan penuh ketulusan untuk membantu ribuan mahasiswa Universitas Terbuka melangkah lebih siap dan percaya diri.',
    prayers:
      'Doa terbaik di hari lahirmu: semoga senantiasa dianugerahi umur yang panjang lagi penuh keberkahan, kesehatan lahir dan batin, rezeki yang lapang dan halal, keluasan ilmu, ketenangan hati, serta kelancaran dalam setiap karya, pengabdian, dan cita-cita mulia. Barakallahu fii umrik, Tuhan memberkati setiap langkahmu! 🤲✨',
  };
}

export function validateBirthdayWishInput(input: {
  senderName: string;
  wishMessage: string;
}): {
  valid: boolean;
  error?: string;
  trimmedName: string;
  trimmedWish: string;
} {
  const trimmedName = input.senderName.trim().slice(0, BIRTHDAY_WISH_BOUNDS.SENDER_NAME_MAX);
  const trimmedWish = input.wishMessage.trim().slice(0, BIRTHDAY_WISH_BOUNDS.WISH_MESSAGE_MAX);

  if (trimmedName.length < BIRTHDAY_WISH_BOUNDS.SENDER_NAME_MIN) {
    return {
      valid: false,
      trimmedName,
      trimmedWish,
      error: 'Tuliskan namamu minimal 2 karakter agar Mr. T tahu siapa pengirimnya.',
    };
  }
  if (trimmedWish.length < BIRTHDAY_WISH_BOUNDS.WISH_MESSAGE_MIN) {
    return {
      valid: false,
      trimmedName,
      trimmedWish,
      error: 'Tuliskan ucapan dan doa terbaikmu minimal 5 karakter.',
    };
  }
  return { valid: true, trimmedName, trimmedWish };
}

export function createBirthdayWishEntry(input: {
  senderName: string;
  wishMessage: string;
  now?: Date;
}): DeveloperBirthdayWishEntry {
  const now = input.now ?? new Date();
  const safeYear = Math.min(
    BIRTHDAY_WISH_BOUNDS.YEAR_MAX,
    Math.max(BIRTHDAY_WISH_BOUNDS.YEAR_MIN, now.getFullYear())
  );
  return {
    id: `bday-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    senderName: input.senderName.trim().slice(0, BIRTHDAY_WISH_BOUNDS.SENDER_NAME_MAX),
    wishMessage: input.wishMessage.trim().slice(0, BIRTHDAY_WISH_BOUNDS.WISH_MESSAGE_MAX),
    birthdayYear: safeYear,
    createdAt: now.toISOString(),
  };
}

export function buildFirestoreBirthdayWishPayload(entry: DeveloperBirthdayWishEntry): {
  senderName: string;
  wishMessage: string;
  birthdayYear: number;
} {
  const safeYear = Math.min(
    BIRTHDAY_WISH_BOUNDS.YEAR_MAX,
    Math.max(BIRTHDAY_WISH_BOUNDS.YEAR_MIN, Math.round(entry.birthdayYear))
  );
  return {
    senderName: entry.senderName.trim().slice(0, BIRTHDAY_WISH_BOUNDS.SENDER_NAME_MAX),
    wishMessage: entry.wishMessage.trim().slice(0, BIRTHDAY_WISH_BOUNDS.WISH_MESSAGE_MAX),
    birthdayYear: safeYear,
  };
}

export function loadLocalBirthdayWishes(): DeveloperBirthdayWishEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BIRTHDAY_WISHES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalBirthdayWish(entry: DeveloperBirthdayWishEntry): DeveloperBirthdayWishEntry[] {
  const next = [entry, ...loadLocalBirthdayWishes()].slice(0, 80);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(LOCAL_BIRTHDAY_WISHES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan error penyimpanan lokal
    }
  }
  return next;
}

