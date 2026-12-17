import { CourseCategory, FinalGradeSimulation } from '../types/exam';

export interface GradeSchemeDefinition {
  id: CourseCategory;
  shortLabel: string;
  title: string;
  componentLabel: string;
  examLabel: string;
  componentWeight: number;
  examWeight: number;
  formulaText: string;
  accentHex: string;
  tintBg: string;
  tintBorder: string;
}

export const TUTORIAL_INTERNAL_WEIGHTS = {
  attendance: 20, // 20% Kehadiran (8 pertemuan)
  tasks: 50, // 50% Rata-rata Tugas Tutorial 1, 2, 3
  participation: 30, // 30% Partisipasi Aktif / Diskusi
} as const;

export const TOTAL_TUTORIAL_MEETINGS = 8;

export const GRADE_SCHEMES: Record<CourseCategory, GradeSchemeDefinition> = {
  TTM: {
    id: 'TTM',
    shortLabel: 'TTM (50/50)',
    title: 'Mata Kuliah Tatap Muka (TTM)',
    componentLabel: 'Nilai Akhir Tutorial (TTM)',
    examLabel: 'Nilai UAS',
    componentWeight: 50,
    examWeight: 50,
    formulaText: '(50% × Nilai Akhir Tutorial) + (50% × Nilai UAS)',
    accentHex: '#003B8E',
    tintBg: '#EFF6FF',
    tintBorder: '#BFDBFE',
  },
  Tuton: {
    id: 'Tuton',
    shortLabel: 'Tuton (30/70)',
    title: 'Mata Kuliah Tutorial Online (Tuton)',
    componentLabel: 'Nilai Akhir Tutorial (Tuton)',
    examLabel: 'Nilai UAS',
    componentWeight: 30,
    examWeight: 70,
    formulaText: '(30% × Nilai Akhir Tutorial) + (70% × Nilai UAS)',
    accentHex: '#0F766E',
    tintBg: '#F0FDFA',
    tintBorder: '#99F6E4',
  },
  Berpraktik: {
    id: 'Berpraktik',
    shortLabel: 'Berpraktik (60/40)',
    title: 'Mata Kuliah Berpraktik',
    componentLabel: 'Nilai Tutorial / Praktik',
    examLabel: 'Nilai UAS / Ujian',
    componentWeight: 60,
    examWeight: 40,
    formulaText: '(60% × Nilai Akhir Tutorial/Praktik) + (40% × Nilai UAS)',
    accentHex: '#3730A3',
    tintBg: '#EEF2FF',
    tintBorder: '#C7D2FE',
  },
  Praktik: {
    id: 'Praktik',
    shortLabel: 'Praktik (100%)',
    title: 'Mata Kuliah Praktik Murni',
    componentLabel: 'Nilai Praktik Tutor',
    examLabel: 'Tanpa Ujian / UAS',
    componentWeight: 100,
    examWeight: 0,
    formulaText: '100% × Nilai Praktik Tutor (0% UAS)',
    accentHex: '#92400E',
    tintBg: '#FFFBEB',
    tintBorder: '#FCD34D',
  },
};

export const GRADE_SCHEME_ORDER: CourseCategory[] = ['TTM', 'Tuton', 'Berpraktik', 'Praktik'];

export interface TutorialBreakdownResult {
  attendedCount: number;
  totalMeetings: number;
  attendanceScore: number;
  task1: number;
  task2: number;
  task3: number;
  tasksAverage: number;
  participationScore: number;
  attendanceContribution: number;
  tasksContribution: number;
  participationContribution: number;
  tutorialFinalScore: number;
  formulaSubstitution: string;
}

export interface GradeBreakdownResult extends FinalGradeSimulation {
  scheme: GradeSchemeDefinition;
  componentContribution: number;
  examContribution: number;
  estimatedCorrectQuestions: number;
  isPassed: boolean;
  statusLabel: string;
  formulaSubstitution: string;
}

export interface TargetExamRequirement {
  targetFinalScore: number;
  targetGradeLabel: string;
  requiredExamScore: number | null;
  achievable: boolean;
  alreadyMet: boolean;
  summaryText: string;
}

export function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Number(value.toFixed(2))));
}

export function calculateAttendanceScore(attendanceMeetings: readonly boolean[]): {
  attendedCount: number;
  totalMeetings: number;
  score: number;
} {
  const normalized = attendanceMeetings.slice(0, TOTAL_TUTORIAL_MEETINGS);
  const attendedCount = normalized.filter(Boolean).length;
  const score = Number(((attendedCount / TOTAL_TUTORIAL_MEETINGS) * 100).toFixed(2));
  return {
    attendedCount,
    totalMeetings: TOTAL_TUTORIAL_MEETINGS,
    score,
  };
}

export function calculateAverageScore(scores: readonly number[]): number {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((acc, item) => acc + clampScore(item), 0);
  return Number((sum / scores.length).toFixed(2));
}

export function calculateTutorialBreakdown(params: {
  attendanceMeetings: readonly boolean[];
  task1: number;
  task2: number;
  task3: number;
  participationScore: number;
}): TutorialBreakdownResult {
  const attendance = calculateAttendanceScore(params.attendanceMeetings);
  const task1 = clampScore(params.task1);
  const task2 = clampScore(params.task2);
  const task3 = clampScore(params.task3);
  const tasksAverage = Number(((task1 + task2 + task3) / 3).toFixed(2));
  const participationScore = clampScore(params.participationScore);

  const attendanceContribution = Number(
    ((attendance.score * TUTORIAL_INTERNAL_WEIGHTS.attendance) / 100).toFixed(2)
  );
  const tasksContribution = Number(
    ((tasksAverage * TUTORIAL_INTERNAL_WEIGHTS.tasks) / 100).toFixed(2)
  );
  const participationContribution = Number(
    ((participationScore * TUTORIAL_INTERNAL_WEIGHTS.participation) / 100).toFixed(2)
  );

  const tutorialFinalScore = Number(
    (attendanceContribution + tasksContribution + participationContribution).toFixed(2)
  );

  const formulaSubstitution =
    `(20% × ${attendance.score}) + (50% × ${tasksAverage}) + (30% × ${participationScore}) = ` +
    `${attendanceContribution} + ${tasksContribution} + ${participationContribution} = ${tutorialFinalScore}`;

  return {
    attendedCount: attendance.attendedCount,
    totalMeetings: attendance.totalMeetings,
    attendanceScore: attendance.score,
    task1,
    task2,
    task3,
    tasksAverage,
    participationScore,
    attendanceContribution,
    tasksContribution,
    participationContribution,
    tutorialFinalScore,
    formulaSubstitution,
  };
}

export function resolveLetterGrade(finalScore: number): {
  letterGrade: FinalGradeSimulation['letterGrade'];
  predicate: string;
  isPassed: boolean;
} {
  if (finalScore >= 80) {
    return { letterGrade: 'A', predicate: 'Sangat Baik', isPassed: true };
  }
  if (finalScore >= 75) {
    return { letterGrade: 'A-', predicate: 'Baik Sekali', isPassed: true };
  }
  if (finalScore >= 70) {
    return { letterGrade: 'B', predicate: 'Baik', isPassed: true };
  }
  if (finalScore >= 65) {
    return { letterGrade: 'B-', predicate: 'Cukup Baik', isPassed: true };
  }
  if (finalScore >= 55) {
    return { letterGrade: 'C', predicate: 'Cukup', isPassed: true };
  }
  if (finalScore >= 40) {
    return { letterGrade: 'D', predicate: 'Kurang', isPassed: false };
  }
  return { letterGrade: 'E', predicate: 'Tidak Lulus', isPassed: false };
}

export function calculateGradeBreakdown(params: {
  schemeId: CourseCategory;
  componentScore: number;
  examScore: number;
}): GradeBreakdownResult {
  const scheme = GRADE_SCHEMES[params.schemeId] ?? GRADE_SCHEMES.TTM;
  const clampedComp = clampScore(params.componentScore);
  const clampedExam = scheme.examWeight === 0 ? 0 : clampScore(params.examScore);

  const componentContribution = Number(((clampedComp * scheme.componentWeight) / 100).toFixed(2));
  const examContribution = Number(((clampedExam * scheme.examWeight) / 100).toFixed(2));
  const finalScore = Number((componentContribution + examContribution).toFixed(2));

  const { letterGrade, predicate, isPassed } = resolveLetterGrade(finalScore);
  const estimatedCorrectQuestions =
    scheme.examWeight === 0 ? 0 : Math.round((clampedExam / 100) * 50);

  const formulaSubstitution =
    scheme.examWeight === 0
      ? `(${scheme.componentWeight}% × ${clampedComp}) = ${finalScore}`
      : `(${scheme.componentWeight}% × ${clampedComp}) + (${scheme.examWeight}% × ${clampedExam}) = ${componentContribution} + ${examContribution} = ${finalScore}`;

  return {
    scheme,
    componentScore: clampedComp,
    examScore: clampedExam,
    componentContribution,
    examContribution,
    finalScore,
    letterGrade,
    predicate,
    estimatedCorrectQuestions,
    isPassed,
    statusLabel: isPassed ? 'Memenuhi Standar Kelulusan' : 'Perlu Peningkatan Nilai',
    formulaSubstitution,
  };
}

export function calculateRequiredExamScore(params: {
  schemeId: CourseCategory;
  componentScore: number;
  targetFinalScore: number;
  targetGradeLabel: string;
}): TargetExamRequirement {
  const scheme = GRADE_SCHEMES[params.schemeId] ?? GRADE_SCHEMES.TTM;
  const clampedComp = clampScore(params.componentScore);
  const compPoints = (clampedComp * scheme.componentWeight) / 100;

  if (scheme.examWeight === 0) {
    const alreadyMet = compPoints >= params.targetFinalScore;
    return {
      targetFinalScore: params.targetFinalScore,
      targetGradeLabel: params.targetGradeLabel,
      requiredExamScore: null,
      achievable: alreadyMet,
      alreadyMet,
      summaryText: alreadyMet
        ? `Target ${params.targetGradeLabel} (≥${params.targetFinalScore}) sudah tercapai dari nilai Praktik Tutor.`
        : `Butuh Nilai Praktik Tutor minimal ${params.targetFinalScore} (tanpa UAS).`,
    };
  }

  const neededExam = ((params.targetFinalScore - compPoints) * 100) / scheme.examWeight;
  const roundedNeeded = Number(Math.max(0, neededExam).toFixed(1));

  if (neededExam <= 0) {
    return {
      targetFinalScore: params.targetFinalScore,
      targetGradeLabel: params.targetGradeLabel,
      requiredExamScore: 0,
      achievable: true,
      alreadyMet: true,
      summaryText: `Sudah aman! Target ${params.targetGradeLabel} tetap tercapai meski UAS = 0.`,
    };
  }

  if (neededExam > 100) {
    return {
      targetFinalScore: params.targetFinalScore,
      targetGradeLabel: params.targetGradeLabel,
      requiredExamScore: roundedNeeded,
      achievable: false,
      alreadyMet: false,
      summaryText: `Perlu ${scheme.examLabel} ${roundedNeeded} (>100), tingkatkan Nilai Tutorial.`,
    };
  }

  const approxCorrect = Math.ceil((roundedNeeded / 100) * 50);
  return {
    targetFinalScore: params.targetFinalScore,
    targetGradeLabel: params.targetGradeLabel,
    requiredExamScore: roundedNeeded,
    achievable: true,
    alreadyMet: false,
    summaryText: `Minimal ${scheme.examLabel} ${roundedNeeded} (~${approxCorrect}/50 soal benar).`,
  };
}
