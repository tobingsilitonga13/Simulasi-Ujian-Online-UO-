import {
  AnswersMap,
  CourseInfo,
  ExamResultSummary,
  FinalGradeSimulation,
  OptionKey,
  Question,
} from '../types/exam';

export const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export const EXAM_DURATION_SECONDS = 90 * 60; // 90 minutes = 5400 seconds

function defaultCryptoRng(): number {
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buffer);
    return buffer[0] / 4294967296;
  }
  return Math.random();
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = defaultCryptoRng): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateRandomizedExamQuestions(
  sourceQuestions: readonly Question[],
  rng: () => number = defaultCryptoRng
): Question[] {
  const shuffledQuestions = shuffleArray(sourceQuestions, rng);

  return shuffledQuestions.map((question, index) => {
    const shuffledOptionEntries = shuffleArray(
      OPTION_KEYS.map((key) => ({
        originalKey: key,
        text: question.options[key],
      })),
      rng
    );

    const newOptions = {} as Record<OptionKey, string>;
    let newCorrectAnswer: OptionKey = 'A';

    OPTION_KEYS.forEach((targetKey, optIndex) => {
      const entry = shuffledOptionEntries[optIndex];
      newOptions[targetKey] = entry.text;
      if (entry.originalKey === question.correctAnswer) {
        newCorrectAnswer = targetKey;
      }
    });

    return {
      ...question,
      number: index + 1,
      options: newOptions,
      correctAnswer: newCorrectAnswer,
    };
  });
}

export function formatRemainingTime(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function validateStudentName(name: string): { valid: boolean; error?: string; trimmed: string } {
  const trimmed = name.trim();
  if (!trimmed) {
    return {
      valid: false,
      trimmed: '',
      error: 'Silakan isi Nama Mahasiswa terlebih dahulu sebelum masuk ke portal ujian.',
    };
  }
  if (trimmed.length < 2) {
    return {
      valid: false,
      trimmed,
      error: 'Nama Mahasiswa minimal terdiri dari 2 karakter.',
    };
  }
  return { valid: true, trimmed };
}

export function calculateExamResult(
  questions: Question[],
  answers: AnswersMap
): ExamResultSummary {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  for (const q of questions) {
    const chosen = answers[q.number];
    if (chosen) {
      answeredCount += 1;
      if (chosen === q.correctAnswer) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }
  }

  const unansweredCount = totalQuestions - answeredCount;
  const examScore = totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(2)) : 0;

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    wrongCount,
    unansweredCount,
    examScore,
    isPassedExamThreshold: examScore >= 30, // UT minimum UAS threshold awareness
  };
}

export function calculateFinalCourseGrade(
  course: CourseInfo,
  examScore: number,
  componentScore: number
): FinalGradeSimulation {
  const clampedExam = Math.min(100, Math.max(0, examScore));
  const clampedComp = Math.min(100, Math.max(0, componentScore));

  const finalScore = Number(
    (
      (clampedComp * course.practiceOrTtmWeight + clampedExam * course.examWeight) /
      100
    ).toFixed(2)
  );

  let letterGrade: FinalGradeSimulation['letterGrade'] = 'E';
  let predicate = 'Tidak Lulus';

  if (finalScore >= 80) {
    letterGrade = 'A';
    predicate = 'Sangat Baik';
  } else if (finalScore >= 75) {
    letterGrade = 'A-';
    predicate = 'Baik Sekali';
  } else if (finalScore >= 70) {
    letterGrade = 'B';
    predicate = 'Baik';
  } else if (finalScore >= 65) {
    letterGrade = 'B-';
    predicate = 'Cukup Baik';
  } else if (finalScore >= 55) {
    letterGrade = 'C';
    predicate = 'Cukup';
  } else if (finalScore >= 40) {
    letterGrade = 'D';
    predicate = 'Kurang';
  }

  return {
    componentScore: clampedComp,
    examScore: clampedExam,
    finalScore,
    letterGrade,
    predicate,
  };
}
