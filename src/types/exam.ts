export type ProdiId = 'PGSD' | 'PAI' | 'KEARSIPAN';

export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type CourseCode =
  // Semester 1 PGSD
  | 'MKWN4109'
  | 'MKDI4201'
  | 'MKWN4101'
  | 'SPGK4104'
  | 'SPGK4105'
  // Semester 2 PGSD
  | 'SPGK4201'
  | 'SPIK4006'
  | 'SPIK4004'
  | 'SPGK4306'
  | 'SPIK4002'
  // Semester 3 PGSD
  | 'MKWN4110'
  | 'SPGK4101'
  | 'SPGK4102'
  | 'SPGK4409'
  | 'SPIK4005'
  // Semester 4 PGSD
  | 'MKDI4202'
  | 'MKWN4108'
  | 'SPBI4407'
  | 'SPGK4203'
  | 'SPIK4009'
  | 'SPIK4012'
  // Semester 5 PGSD
  | 'FSIK4107'
  | 'SPBO4323'
  | 'SPGK4103'
  | 'SPGK4401'
  | 'SPGK4411'
  | 'SPGK4202'
  // Semester 6 PGSD
  | 'MKKI4201'
  | 'SPDA4401'
  | 'SPGK4304'
  | 'SPTP4406'
  | 'SPGK4107'
  // Semester 7 PGSD
  | 'PDGK4204'
  | 'SPGK4404'
  | 'IDIK4017'
  | 'IDIK4008'
  | 'SPGK4402'
  | 'SPGK4408'
  // Prodi PAI Semester 1
  | 'FSIK4101'
  | 'SPAI4101'
  // Prodi Kearsipan Semester 1
  | 'FSAR4101'
  | 'FSAR4102'
  | 'FSAR4103'
  | 'MKDI4203'
  // Prodi Kearsipan Semester 2
  | 'FSAR4104'
  | 'FSAR4105'
  | 'FSAR4106'
  | 'FSAR4107'
  | 'FSAR4108'
  // Prodi Kearsipan Semester 3
  | 'FSAR4201'
  | 'FSAR4202'
  | 'FSAR4203'
  // Prodi Kearsipan Semester 4
  | 'FSAR4204'
  | 'FSAR4205'
  | 'FSAR4206'
  | 'FSAR4207'
  | 'FSAR4208'
  // Prodi Kearsipan Semester 5
  | 'FSAP4103'
  | 'FSAP4203'
  | 'FSAP4404'
  | 'FSAR4301'
  | 'FSIK4202'
  | 'FSIK4301'
  | 'FSIP4202'
  | 'FSIP4304'
  // Prodi Kearsipan Semester 6
  | 'FSAR4302'
  | 'FSAR4304'
  | 'FSAR4305'
  | 'FSIK4103'
  | 'FSIK4108'
  | 'FSIK4109'
  | 'FSIP4205'
  | 'MKKI4301'
  // Prodi Kearsipan Semester 7
  | 'FSAR4401'
  | 'FSAR4402'
  | 'FSAR4403'
  | 'FSAR4404'
  | 'FSAR4450'
  | 'FSAR4460'
  // Prodi Kearsipan Semester 8
  | 'FSAR4405'
  | 'FSAR4406'
  | 'FSAR4407'
  | 'FSIP4402'
  | 'FSPE4203';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type CourseCategory = 'TTM' | 'Tuton' | 'Berpraktik' | 'Praktik';

export interface PracticumRubricItem {
  aspect: string;
  weight: string;
  description: string;
}

export interface CourseInfo {
  code: CourseCode;
  semester: SemesterNumber;
  title: string;
  category: CourseCategory;
  practiceOrTtmWeight: number; // 50 for TTM, 30 for Tuton, 60 for Berpraktik, 100 for Praktik
  examWeight: number; // 50 for TTM, 70 for Tuton, 40 for Berpraktik, 0 for Praktik
  componentLabel: string; // "Nilai TTM", "Nilai Tuton", or "Nilai Praktik"
  questionCount: number;
  durationMinutes: number;
  moduleSummary: string;
  description: string;
  practicumRubric?: PracticumRubricItem[];
}

export interface Question {
  id: string;
  number: number;
  module: string;
  prompt: string;
  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;
  explanation: string;
}

export type AnswersMap = Record<number, OptionKey>;

export interface ExamResultSummary {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  examScore: number; // 0 - 100
  isPassedExamThreshold: boolean;
}

export interface FinalGradeSimulation {
  componentScore: number;
  examScore: number;
  finalScore: number;
  letterGrade: 'A' | 'A-' | 'B' | 'B-' | 'C' | 'D' | 'E';
  predicate: string;
}
