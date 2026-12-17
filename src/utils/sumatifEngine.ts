import { COURSES } from '../data/courses';
import { QUESTION_BANK } from '../data/questionBank';
import { CourseCode, CourseInfo, OptionKey, Question } from '../types/exam';

export type SumatifOptionKey = 'A' | 'B' | 'C' | 'D';

export const SUMATIF_OPTION_KEYS: readonly SumatifOptionKey[] = ['A', 'B', 'C', 'D'];

export interface SumatifModuleInfo {
  courseCode: CourseCode;
  moduleNumber: number; // 1..N for specific BMP module, 0 for "Semua Modul"
  title: string;
  label: string;
  sourceCount: number;
  questionCount: number;
  isPracticumFallback: boolean;
}

export type SumatifSourceFormat = 'direct' | 'kolom' | 'pernyataan' | 'sebab-akibat' | 'praktik';

export interface SumatifQuestion {
  id: string;
  courseCode: CourseCode;
  moduleNumber: number;
  moduleLabel: string;
  number: number;
  prompt: string;
  options: Record<SumatifOptionKey, string>;
  correctAnswer: SumatifOptionKey;
  explanation: string;
  sourceFormat: SumatifSourceFormat;
}

export interface SumatifModuleProgress {
  courseCode: CourseCode;
  moduleNumber: number;
  bestScore: number;
  lastScore: number;
  correctCount: number;
  totalCount: number;
  attempts: number;
  updatedAt: string;
}

export interface SumatifQuizSummary {
  courseCode: CourseCode;
  moduleNumber: number;
  moduleLabel: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
}

const SUMATIF_STORAGE_KEY = 'mrt_tes_sumatif_progress_v1';

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function capitalizeFirst(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function cleanDistractorText(text: string, isCorrectAnswer: boolean): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (isCorrectAnswer || normalized.length <= 90) {
    return normalized;
  }

  // Pangkas klausa pelengkap generik yang sering memperpanjang pengecoh soal UO
  const stripped = normalized.replace(
    /,\s*(?:berdasarkan|sesuai|dengan memandang|sekaligus(?:\s+dilaksanakan)?|yang terpisah)\s+[^,]{18,}$/i,
    ''
  ).trim();

  if (stripped.length >= 28) {
    return stripped;
  }
  return normalized;
}

function extractModuleNumberAndTitle(rawModule: string): { moduleNumber: number; title: string } {
  const match = rawModule.match(/Modul\s+(\d+)\s*:\s*(.+)/i);
  if (match) {
    return {
      moduleNumber: Number(match[1]),
      title: match[2].trim(),
    };
  }
  const numOnly = rawModule.match(/Modul\s+(\d+)/i);
  return {
    moduleNumber: numOnly ? Number(numOnly[1]) : 1,
    title: rawModule.trim(),
  };
}

function pickCanonicalTitle(titles: string[]): string {
  const counts = new Map<string, number>();
  for (const t of titles) {
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  let best = titles[0] ?? 'Materi Pokok BMP';
  let bestCount = -1;
  for (const [title, count] of counts.entries()) {
    if (count > bestCount || (count === bestCount && title.length < best.length)) {
      best = title;
      bestCount = count;
    }
  }
  return best;
}

interface ParsedKolomQuestion {
  concepts: Record<string, string>;
  definitions: Record<string, string>;
  pairs: Array<{ conceptKey: string; defKey: string }>;
}

function parseKolomQuestion(q: Question): ParsedKolomQuestion | null {
  if (!/(?:Kolom|Column)\s+I/i.test(q.prompt)) return null;
  const k1Match = q.prompt.match(/(?:Kolom|Column)\s+I:\s*([\s\S]*?)\n\s*(?:Kolom|Column)\s+II:/i);
  const k2Match = q.prompt.match(/(?:Kolom|Column)\s+II:\s*([\s\S]*?)\n\s*(?:Pasangan|Which\s+matching)/i);
  if (!k1Match || !k2Match) return null;

  const concepts: Record<string, string> = {};
  for (const m of k1Match[1].matchAll(/\((\d)\)\s*([^\n]+)/g)) {
    concepts[m[1]] = m[2].trim();
  }

  const definitions: Record<string, string> = {};
  for (const m of k2Match[1].matchAll(/\(([a-z])\)\s*([^\n]+)/g)) {
    definitions[m[1]] = m[2].trim();
  }

  const ansText = q.options[q.correctAnswer] ?? '';
  const pairs: Array<{ conceptKey: string; defKey: string }> = [];
  for (const m of ansText.matchAll(/\((\d)\)[–-]\(([a-z])\)/g)) {
    pairs.push({ conceptKey: m[1], defKey: m[2] });
  }

  if (Object.keys(concepts).length < 3 || Object.keys(definitions).length < 3 || pairs.length < 3) {
    return null;
  }

  return { concepts, definitions, pairs };
}

function collectCourseKolomDefinitions(questions: readonly Question[]): string[] {
  const pool = new Set<string>();
  for (const q of questions) {
    const parsed = parseKolomQuestion(q);
    if (!parsed) continue;
    for (const def of Object.values(parsed.definitions)) {
      const cleaned = def.trim();
      if (cleaned.length >= 16) {
        pool.add(cleaned);
      }
    }
  }
  return Array.from(pool);
}

function condenseDirectPrompt(prompt: string): string {
  return prompt
    .replace(/\r\n/g, '\n')
    .replace(/^Cermati\s+pernyataan\s+berikut\s+pada\s+mata\s+kuliah\s+[^:]+:\s*/i, '')
    .trim();
}

function condenseStatementPrompt(prompt: string): string {
  return prompt
    .replace(
      /^Perhatikan\s+pernyataan-pernyataan\s+berikut(?:\s+pada\s+mata\s+kuliah\s+[^:]+)?:\s*/i,
      'Perhatikan pernyataan berikut:\n'
    )
    .replace(
      /\n\s*Pernyataan\s+yang\s+BENAR\s+dan\s+sesuai\s+konsep\s+materi\s+ditunjukkan\s+oleh\s+nomor\s*\.\.\./i,
      '\nPernyataan yang tepat adalah nomor ...'
    )
    .replace(
      /\n\s*Pernyataan\s+yang\s+TIDAK\s+TEPAT\s+atau\s+keliru\s+ditunjukkan\s+oleh\s+nomor\s*\.\.\./i,
      '\nPernyataan yang keliru adalah nomor ...'
    )
    .trim();
}

function condenseCauseEffectPrompt(prompt: string): string {
  return prompt
    .replace(
      /^Cermati\s+dua\s+pernyataan\s+berikut(?:\s+pada\s+materi\s+[^:]+)?:\s*/i,
      'Cermati pernyataan dan alasan berikut:\n'
    )
    .replace(
      /\n\s*Analisis\s+hubungan\s+kebenaran\s+antara\s+Pernyataan\s+dan\s+Alasan\s+di\s+atas\s+adalah\s*\.\.\./i,
      '\nHubungan kedua kalimat di atas adalah ...'
    )
    .trim();
}

function buildFourOptions(
  correctText: string,
  distractorCandidates: string[],
  shuffleOptions: boolean
): { options: Record<SumatifOptionKey, string>; correctAnswer: SumatifOptionKey } {
  const uniqueDistractors: string[] = [];
  const seen = new Set<string>([correctText.toLowerCase()]);

  for (const raw of distractorCandidates) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueDistractors.push(trimmed);
    if (uniqueDistractors.length === 3) break;
  }

  // Jaga agar tepat selalu ada 4 opsi unik A–D
  const fallbackFillers = [
    'Ketentuan tersebut hanya berlaku pada administrasi nonformal tanpa acuan BMP.',
    'Konsep tersebut tidak berkaitan dengan capaian pembelajaran mata kuliah ini.',
    'Seluruh pernyataan tidak merujuk pada kerangka teori dalam BMP UT.',
  ];
  for (const filler of fallbackFillers) {
    if (uniqueDistractors.length >= 3) break;
    if (!seen.has(filler.toLowerCase())) {
      seen.add(filler.toLowerCase());
      uniqueDistractors.push(filler);
    }
  }

  const entries = [
    { text: correctText, isCorrect: true },
    ...uniqueDistractors.slice(0, 3).map((text) => ({ text, isCorrect: false })),
  ];

  const ordered = shuffleOptions ? shuffleArray(entries) : entries;
  const options = {} as Record<SumatifOptionKey, string>;
  let correctAnswer: SumatifOptionKey = 'A';

  SUMATIF_OPTION_KEYS.forEach((key, idx) => {
    const item = ordered[idx];
    options[key] = item.text;
    if (item.isCorrect) {
      correctAnswer = key;
    }
  });

  return { options, correctAnswer };
}

function convertToSumatifQuestion(
  courseCode: CourseCode,
  q: Question,
  moduleNumber: number,
  moduleLabel: string,
  displayNumber: number,
  kolomDefPool: readonly string[],
  shuffleOptions: boolean
): SumatifQuestion {
  // 1. Soal pasangan Kolom I / Kolom II -> ubah menjadi soal konseptual ringkas 1 konsep
  const parsedKolom = parseKolomQuestion(q);
  if (parsedKolom) {
    const pairIndex = (q.number - 1) % parsedKolom.pairs.length;
    const chosenPair = parsedKolom.pairs[pairIndex];
    const concept = parsedKolom.concepts[chosenPair.conceptKey];
    const correctDef = capitalizeFirst(parsedKolom.definitions[chosenPair.defKey]);

    const localDistractors = Object.entries(parsedKolom.definitions)
      .filter(([defKey]) => defKey !== chosenPair.defKey)
      .map(([, val]) => capitalizeFirst(val));

    const extraDistractors = kolomDefPool
      .map((d) => capitalizeFirst(d))
      .filter(
        (d) =>
          d.toLowerCase() !== correctDef.toLowerCase() &&
          !localDistractors.some((ld) => ld.toLowerCase() === d.toLowerCase())
      );

    const { options, correctAnswer } = buildFourOptions(
      correctDef,
      [...localDistractors, ...extraDistractors],
      shuffleOptions
    );

    const isEnglishCourse = courseCode === 'MKDI4201';
    return {
      id: `${courseCode}-sumatif-m${moduleNumber}-q${q.number}`,
      courseCode,
      moduleNumber,
      moduleLabel,
      number: displayNumber,
      prompt: isEnglishCourse
        ? `Based on Module ${moduleNumber}, the concept "${concept}" refers to ...`
        : `Sesuai Modul ${moduleNumber}, konsep "${concept}" mengacu pada ...`,
      options,
      correctAnswer,
      explanation: isEnglishCourse
        ? `In Module ${moduleNumber}, "${concept}" means: ${parsedKolom.definitions[chosenPair.defKey]}.`
        : `Pada Modul ${moduleNumber} (${moduleLabel.replace(/^Modul\s+\d+:\s*/i, '')}), "${concept}" mengacu pada: ${parsedKolom.definitions[chosenPair.defKey]}.`,
      sourceFormat: 'kolom',
    };
  }

  // 2. Soal pernyataan (1)-(4)
  const isStatement = /\(1\).*\(2\)/s.test(q.prompt);
  // 3. Soal Sebab-Akibat (Pernyataan & Alasan)
  const isCauseEffect = /Cermati\s+dua\s+pernyataan\s+berikut/i.test(q.prompt);

  const rawCorrect = q.options[q.correctAnswer].trim();
  const shouldCondenseDistractors = rawCorrect.length <= 145;
  const distractorPool = (['A', 'B', 'C', 'D', 'E'] as OptionKey[])
    .filter((k) => k !== q.correctAnswer)
    .map((k) =>
      shouldCondenseDistractors
        ? cleanDistractorText(q.options[k], false)
        : q.options[k].replace(/\s+/g, ' ').trim()
    )
    .sort((a, b) => Math.abs(a.length - rawCorrect.length) - Math.abs(b.length - rawCorrect.length));

  const { options, correctAnswer } = buildFourOptions(rawCorrect, distractorPool, shuffleOptions);

  const prompt = isStatement
    ? condenseStatementPrompt(q.prompt)
    : isCauseEffect
    ? condenseCauseEffectPrompt(q.prompt)
    : condenseDirectPrompt(q.prompt);

  const sourceFormat: SumatifSourceFormat = isStatement
    ? 'pernyataan'
    : isCauseEffect
    ? 'sebab-akibat'
    : 'direct';

  return {
    id: `${courseCode}-sumatif-m${moduleNumber}-q${q.number}`,
    courseCode,
    moduleNumber,
    moduleLabel,
    number: displayNumber,
    prompt,
    options,
    correctAnswer,
    explanation: q.explanation,
    sourceFormat,
  };
}

function buildPracticumFallbackQuestions(
  course: CourseInfo,
  shuffleOptions: boolean
): SumatifQuestion[] {
  const rubric = course.practicumRubric ?? [];
  const moduleLabel = `Modul Praktikum: ${course.title}`;

  const rawItems: Array<{
    prompt: string;
    correct: string;
    distractors: string[];
    explanation: string;
  }> = [
    {
      prompt: `Skema penilaian resmi mata kuliah ${course.code} (${course.title}) ditetapkan sebesar ...`,
      correct: '100% nilai praktik atau bimbingan langsung dari Tutor tanpa Ujian Online (UAS).',
      distractors: [
        '70% Ujian Online (UAS) dan 30% nilai Tutorial Online.',
        '50% Tutorial Tatap Muka dan 50% Ujian Akhir Semester tertulis.',
        '40% Ujian Akhir Semester dan 60% nilai kehadiran mandiri.',
      ],
      explanation: `${course.code} (${course.title}) termasuk mata kuliah Praktik Murni yang seluruh nilainya bersumber 100% dari penilaian Tutor/Supervisor tanpa UAS.`,
    },
    {
      prompt: `Fokus utama capaian pada mata kuliah ${course.title} mencakup ...`,
      correct: course.description.replace(/^Mata kuliah Praktik murni tanpa Ujian Online\/UAS \(100% penilaian langsung oleh [^)]+\)\.\s*/i, ''),
      distractors: [
        'Hafalan soal pilihan ganda 50 butir secara daring tanpa praktik lapangan atau bimbingan.',
        'Ujian lisan berbahasa asing mengenai kebijakan administrasi umum di luar prodi.',
        'Pengumpulan kuis pilihan ganda mingguan tanpa laporan praktik atau produk terbimbing.',
      ],
      explanation: `Fokus BMP ${course.code} tercantum pada deskripsi capaian resmi: ${course.description}`,
    },
  ];

  rubric.slice(0, 3).forEach((item, index) => {
    const otherDescriptions = rubric
      .filter((_, idx) => idx !== index)
      .map((r) => `${r.aspect} (bobot ${r.weight}): ${r.description}`);

    rawItems.push({
      prompt: `Pada rubrik penilaian "${item.aspect}" (${item.weight}) mata kuliah ${course.code}, hal utama yang dinilai Tutor adalah ...`,
      correct: item.description,
      distractors: [
        ...otherDescriptions,
        'Ketepatan menjawab 50 soal pilihan ganda pada sistem Ujian Online UT.',
        'Kecepatan menyelesaikan kuis daring tanpa mengunggah laporan atau unjuk kerja.',
      ],
      explanation: `Aspek "${item.aspect}" memiliki bobot ${item.weight} dengan indikator penilaian: ${item.description}`,
    });
  });

  // Lengkapi hingga 5 butir jika rubrik hanya memiliki 2 aspek
  if (rawItems.length < 5) {
    rawItems.push({
      prompt: `Agar mahasiswa memperoleh nilai optimal pada ${course.code} (${course.title}), langkah strategis sesuai BMP adalah ...`,
      correct:
        'Mengikuti seluruh sesi bimbingan Tutor secara aktif, menuntaskan praktik sesuai prosedur, dan merevisi laporan tepat waktu.',
      distractors: [
        'Menunggu jadwal Ujian Online akhir semester tanpa mengikuti bimbingan Tutor.',
        'Mengabaikan umpan balik Tutor karena seluruh nilai berasal dari sistem komputer.',
        'Mengirim laporan milik mahasiswa lain tanpa melaksanakan kegiatan praktik.',
      ],
      explanation: `Karena bobot nilai 100% ditentukan oleh Tutor/Supervisor, keaktifan bimbingan, ketepatan prosedur praktik, dan kelengkapan revisi laporan menjadi kunci kelulusan.`,
    });
  }

  return rawItems.slice(0, 5).map((item, idx) => {
    const { options, correctAnswer } = buildFourOptions(
      item.correct,
      item.distractors,
      shuffleOptions
    );
    return {
      id: `${course.code}-sumatif-praktik-q${idx + 1}`,
      courseCode: course.code,
      moduleNumber: 1,
      moduleLabel,
      number: idx + 1,
      prompt: item.prompt,
      options,
      correctAnswer,
      explanation: item.explanation,
      sourceFormat: 'praktik',
    };
  });
}

/**
 * Mengambil daftar modul resmi BMP untuk kode mata kuliah tertentu.
 * Modul diekstrak langsung dari penanda modul tiap butir pada sumber bank soal mata kuliah.
 */
export function getCourseSumatifModules(courseCode: CourseCode): SumatifModuleInfo[] {
  const course = COURSES[courseCode];
  const questions = QUESTION_BANK[courseCode] ?? [];

  if (questions.length === 0) {
    return [
      {
        courseCode,
        moduleNumber: 1,
        title: `Pemahaman BMP & Rubrik Praktik (${course.moduleSummary})`,
        label: `Modul Praktikum: ${course.title}`,
        sourceCount: 0,
        questionCount: 5,
        isPracticumFallback: true,
      },
    ];
  }

  const grouped = new Map<number, { titles: string[]; count: number }>();
  for (const q of questions) {
    const { moduleNumber, title } = extractModuleNumberAndTitle(q.module);
    const entry = grouped.get(moduleNumber);
    if (entry) {
      entry.titles.push(title);
      entry.count += 1;
    } else {
      grouped.set(moduleNumber, { titles: [title], count: 1 });
    }
  }

  const sortedModules = Array.from(grouped.entries()).sort(([a], [b]) => a - b);
  return sortedModules.map(([moduleNumber, data]) => {
    const title = pickCanonicalTitle(data.titles);
    return {
      courseCode,
      moduleNumber,
      title,
      label: `Modul ${moduleNumber}: ${title}`,
      sourceCount: data.count,
      questionCount: data.count,
      isPracticumFallback: false,
    };
  });
}

/**
 * Membangun paket latihan Tes Sumatif ringkas untuk suatu mata kuliah dan modul BMP tertentu.
 * Gunakan `moduleNumber = 0` untuk mode "Ringkasan Semua Modul" (sampling merata tiap modul, maks 12 soal).
 */
export function buildSumatifQuiz(
  courseCode: CourseCode,
  moduleNumber: number,
  options: { shuffleQuestions?: boolean; shuffleOptions?: boolean; allModulesLimit?: number } = {}
): {
  moduleLabel: string;
  questions: SumatifQuestion[];
  isPracticumFallback: boolean;
} {
  const { shuffleQuestions = true, shuffleOptions = true, allModulesLimit = 12 } = options;
  const course = COURSES[courseCode];
  const sourceQuestions = QUESTION_BANK[courseCode] ?? [];

  if (sourceQuestions.length === 0) {
    const praktikQs = buildPracticumFallbackQuestions(course, shuffleOptions);
    const ordered = shuffleQuestions ? shuffleArray(praktikQs) : praktikQs;
    return {
      moduleLabel: `Modul Praktikum: ${course.title}`,
      questions: ordered.map((q, idx) => ({ ...q, number: idx + 1 })),
      isPracticumFallback: true,
    };
  }

  const modules = getCourseSumatifModules(courseCode);
  const kolomDefPool = collectCourseKolomDefinitions(sourceQuestions);

  if (moduleNumber === 0) {
    // Ambil representasi merata 1–2 soal tiap modul BMP agar mahasiswa mendapat ringkasan seluruh modul secara singkat
    const byMod = new Map<number, Question[]>();
    for (const q of sourceQuestions) {
      const { moduleNumber: mNum } = extractModuleNumberAndTitle(q.module);
      if (!byMod.has(mNum)) byMod.set(mNum, []);
      byMod.get(mNum)!.push(q);
    }

    const picked: Array<{ q: Question; modInfo: SumatifModuleInfo }> = [];
    const modOrder = shuffleQuestions ? shuffleArray(modules) : modules;

    // Putaran 1: ambil 1 soal dari setiap modul
    for (const modInfo of modOrder) {
      const bucket = byMod.get(modInfo.moduleNumber) ?? [];
      if (bucket.length === 0) continue;
      const orderedBucket = shuffleQuestions ? shuffleArray(bucket) : bucket;
      picked.push({ q: orderedBucket[0], modInfo });
    }

    // Putaran 2: tambah soal ke-2 jika masih di bawah batas ringkas
    for (const modInfo of modOrder) {
      if (picked.length >= allModulesLimit) break;
      const bucket = byMod.get(modInfo.moduleNumber) ?? [];
      if (bucket.length <= 1) continue;
      const alreadyIds = new Set(picked.map((p) => p.q.number));
      const remaining = bucket.filter((q) => !alreadyIds.has(q.number));
      if (remaining.length > 0) {
        const chosen = shuffleQuestions ? shuffleArray(remaining)[0] : remaining[0];
        picked.push({ q: chosen, modInfo });
      }
    }

    const finalPicked = picked.slice(0, allModulesLimit);
    const sumatifQuestions = finalPicked.map((item, idx) =>
      convertToSumatifQuestion(
        courseCode,
        item.q,
        item.modInfo.moduleNumber,
        item.modInfo.label,
        idx + 1,
        kolomDefPool,
        shuffleOptions
      )
    );

    return {
      moduleLabel: `Ringkasan Semua Modul (${modules.length} Modul BMP)`,
      questions: sumatifQuestions,
      isPracticumFallback: false,
    };
  }

  const targetMod = modules.find((m) => m.moduleNumber === moduleNumber) ?? modules[0];
  const modQuestions = sourceQuestions.filter((q) => {
    const { moduleNumber: mNum } = extractModuleNumberAndTitle(q.module);
    return mNum === targetMod.moduleNumber;
  });

  const orderedSource = shuffleQuestions ? shuffleArray(modQuestions) : modQuestions;
  const converted = orderedSource.map((q, idx) =>
    convertToSumatifQuestion(
      courseCode,
      q,
      targetMod.moduleNumber,
      targetMod.label,
      idx + 1,
      kolomDefPool,
      shuffleOptions
    )
  );

  return {
    moduleLabel: targetMod.label,
    questions: converted,
    isPracticumFallback: false,
  };
}

export function calculateSumatifSummary(
  courseCode: CourseCode,
  moduleNumber: number,
  moduleLabel: string,
  questions: readonly SumatifQuestion[],
  answers: Record<string, SumatifOptionKey | undefined>
): SumatifQuizSummary {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    const chosen = answers[q.id];
    if (!chosen) {
      unansweredCount += 1;
    } else if (chosen === q.correctAnswer) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const totalQuestions = questions.length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    courseCode,
    moduleNumber,
    moduleLabel,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    score,
  };
}

export function getSumatifProgressKey(courseCode: CourseCode, moduleNumber: number): string {
  return `${courseCode}::M${moduleNumber}`;
}

export function loadSumatifProgressMap(): Record<string, SumatifModuleProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SUMATIF_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSumatifProgress(summary: SumatifQuizSummary): Record<string, SumatifModuleProgress> {
  const current = loadSumatifProgressMap();
  const key = getSumatifProgressKey(summary.courseCode, summary.moduleNumber);
  const existing = current[key];

  const updated: Record<string, SumatifModuleProgress> = {
    ...current,
    [key]: {
      courseCode: summary.courseCode,
      moduleNumber: summary.moduleNumber,
      bestScore: existing ? Math.max(existing.bestScore, summary.score) : summary.score,
      lastScore: summary.score,
      correctCount: summary.correctCount,
      totalCount: summary.totalQuestions,
      attempts: existing ? existing.attempts + 1 : 1,
      updatedAt: new Date().toISOString(),
    },
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SUMATIF_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan jika penyimpanan lokal penuh
    }
  }

  return updated;
}
