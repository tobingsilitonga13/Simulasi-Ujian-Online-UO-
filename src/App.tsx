import { useEffect, useState } from 'react';
import {
  COURSES,
  findSemesterInProdi,
  getSemestersByProdi,
  PRODI_LIST,
  resolveCourseForProdi,
} from './data/courses';
import { QUESTION_BANK } from './data/questionBank';
import {
  AnswersMap,
  CourseCode,
  CourseInfo,
  OptionKey,
  ProdiId,
  Question,
  SemesterNumber,
} from './types/exam';
import { generateRandomizedExamQuestions, validateStudentName } from './utils/examLogic';
import {
  applyPaletteToDocument,
  loadSavedPaletteId,
  PaletteId,
  savePaletteId,
} from './utils/themePalettes';
import { HomePage } from './components/HomePage';
import { ExamPortal } from './components/ExamPortal';
import { ExamRunner } from './components/ExamRunner';
import { ExamResults } from './components/ExamResults';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RelaxationMusicPlayer } from './components/RelaxationMusicPlayer';
import { DeveloperDashboardModal } from './components/DeveloperDashboardModal';

type AppScreen = 'home' | 'portal' | 'exam' | 'results';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeProdi, setActiveProdi] = useState<ProdiId | null>(null);
  const [activeSemester, setActiveSemester] = useState<SemesterNumber | null>(null);
  const [studentName, setStudentName] = useState<string>('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [selectedCourseCode, setSelectedCourseCode] = useState<CourseCode | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [attemptKey, setAttemptKey] = useState<number>(1);
  const [activePalette, setActivePalette] = useState<PaletteId>(() => loadSavedPaletteId());
  const [isDeveloperDashboardOpen, setIsDeveloperDashboardOpen] = useState<boolean>(false);

  useEffect(() => {
    applyPaletteToDocument(activePalette);
  }, [activePalette]);

  const handleSelectPalette = (id: PaletteId) => {
    setActivePalette(id);
    savePaletteId(id);
  };

  // Support optional ?prodi=PGSD|PAI|KEARSIPAN, ?semester=1..8, and ?autostart=1 for testing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawProdi = params.get('prodi')?.toUpperCase();
    const hasExplicitProdi = rawProdi === 'PGSD' || rawProdi === 'PAI' || rawProdi === 'KEARSIPAN';
    const initialProdi: ProdiId =
      rawProdi === 'KEARSIPAN' ? 'KEARSIPAN' : rawProdi === 'PAI' ? 'PAI' : 'PGSD';

    if (hasExplicitProdi) {
      setActiveProdi(initialProdi);
      const allowedSemesters = getSemestersByProdi(initialProdi).map((s) => s.semester);
      const paramSemester = Number(params.get('semester')) as SemesterNumber;
      if (allowedSemesters.includes(paramSemester)) {
        setActiveSemester(paramSemester);
      }
    }

    if (params.get('autostart') === '1') {
      const paramCourse = params.get('course') as CourseCode | null;
      const validCourse: CourseCode =
        paramCourse && paramCourse in COURSES
          ? paramCourse
          : initialProdi === 'KEARSIPAN'
          ? 'FSAR4101'
          : initialProdi === 'PAI'
          ? 'FSIK4101'
          : 'MKWN4109';
      const targetCourse = COURSES[validCourse];

      let resolvedProdi: ProdiId = initialProdi;
      let resolvedSemester = findSemesterInProdi(resolvedProdi, validCourse);
      if (!resolvedSemester) {
        const candidateProdis: ProdiId[] = ['PGSD', 'PAI', 'KEARSIPAN'];
        for (const candidate of candidateProdis) {
          const foundSem = findSemesterInProdi(candidate, validCourse);
          if (foundSem) {
            resolvedProdi = candidate;
            resolvedSemester = foundSem;
            break;
          }
        }
      }
      const effectiveSemester = resolvedSemester ?? targetCourse.semester;
      const resolvedCourseInfo = resolveCourseForProdi(validCourse, resolvedProdi, effectiveSemester);

      setActiveProdi(resolvedProdi);
      setActiveSemester(effectiveSemester);
      setStudentName('Mahasiswa Uji');
      setSelectedCourseCode(validCourse);
      setAnswers({});
      setElapsedSeconds(0);
      if (resolvedCourseInfo.examWeight === 0) {
        setActiveQuestions([]);
        setScreen('portal');
      } else {
        setActiveQuestions(generateRandomizedExamQuestions(QUESTION_BANK[validCourse]));
        setScreen('exam');
      }
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen]);

  const handleSelectProdi = (prodi: ProdiId) => {
    if (prodi !== activeProdi) {
      setActiveProdi(prodi);
      setActiveSemester(null);
    }
  };

  const handleStudentNameChange = (value: string) => {
    setStudentName(value);
    if (nameError && validateStudentName(value).valid) {
      setNameError(null);
    }
  };

  const handleSelectCourse = (code: CourseCode) => {
    const check = validateStudentName(studentName);
    if (!check.valid) {
      setNameError(check.error ?? 'Nama Mahasiswa wajib diisi.');
      return;
    }
    setStudentName(check.trimmed);
    setNameError(null);
    const currentProdi: ProdiId = activeProdi ?? 'PGSD';
    const semInActiveProdi = findSemesterInProdi(currentProdi, code);
    if (semInActiveProdi) {
      setActiveSemester(semInActiveProdi);
    } else {
      setActiveSemester(COURSES[code].semester);
    }
    setSelectedCourseCode(code);
    setActiveQuestions([]);
    setAnswers({});
    setElapsedSeconds(0);
    setScreen('portal');
  };

  const handleStartExam = () => {
    if (!selectedCourseCode) return;
    setActiveQuestions(generateRandomizedExamQuestions(QUESTION_BANK[selectedCourseCode]));
    setAnswers({});
    setElapsedSeconds(0);
    setAttemptKey((k) => k + 1);
    setScreen('exam');
  };

  const handleSelectAnswer = (questionNumber: number, option: OptionKey) => {
    setAnswers((prev) => {
      if (prev[questionNumber]) return prev; // Keep first selection locked for immediate feedback scoring
      return { ...prev, [questionNumber]: option };
    });
  };

  const handleFinishExam = (elapsed: number) => {
    setElapsedSeconds(elapsed);
    setScreen('results');
  };

  const handleRetakeExam = () => {
    if (!selectedCourseCode) return;
    setActiveQuestions(generateRandomizedExamQuestions(QUESTION_BANK[selectedCourseCode]));
    setAnswers({});
    setElapsedSeconds(0);
    setAttemptKey((k) => k + 1);
    setScreen('exam');
  };

  const handleBackHome = () => {
    setActiveQuestions([]);
    setAnswers({});
    setElapsedSeconds(0);
    setScreen('home');
  };

  const effectiveProdi: ProdiId = activeProdi ?? 'PGSD';
  const effectiveSemester: SemesterNumber = activeSemester ?? 1;

  const activeCourse: CourseInfo | null = selectedCourseCode
    ? resolveCourseForProdi(selectedCourseCode, effectiveProdi, effectiveSemester)
    : null;

  const activeProdiMeta = PRODI_LIST.find((p) => p.id === effectiveProdi) ?? PRODI_LIST[0];

  let screenContent: React.ReactNode = (
    <HomePage
      activeProdi={activeProdi}
      onSelectProdi={handleSelectProdi}
      activeSemester={activeSemester}
      onSelectSemester={setActiveSemester}
      studentName={studentName}
      nameError={nameError}
      onStudentNameChange={handleStudentNameChange}
      onSelectCourse={handleSelectCourse}
      activePalette={activePalette}
      onSelectPalette={handleSelectPalette}
      onOpenDeveloperDashboard={() => setIsDeveloperDashboardOpen(true)}
    />
  );

  if (screen === 'portal' && activeCourse) {
    screenContent = (
      <ExamPortal
        course={activeCourse}
        prodiLabel={`Prodi ${activeProdiMeta.shortName}`}
        studentName={studentName}
        onStartExam={handleStartExam}
        onBackHome={handleBackHome}
      />
    );
  } else if (screen === 'exam' && activeCourse && activeQuestions.length > 0) {
    screenContent = (
      <ExamRunner
        key={`${activeCourse.code}-${attemptKey}`}
        course={activeCourse}
        studentName={studentName}
        questions={activeQuestions}
        answers={answers}
        onSelectAnswer={handleSelectAnswer}
        onFinishExam={handleFinishExam}
      />
    );
  } else if (screen === 'results' && activeCourse && activeQuestions.length > 0) {
    screenContent = (
      <ExamResults
        course={activeCourse}
        activeProdi={effectiveProdi}
        studentName={studentName}
        questions={activeQuestions}
        answers={answers}
        elapsedSeconds={elapsedSeconds}
        onRetakeExam={handleRetakeExam}
        onBackHome={handleBackHome}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <RelaxationMusicPlayer />
      <div className="flex-1 flex flex-col">{screenContent}</div>
      <OfflineIndicator />
      <DeveloperDashboardModal
        isOpen={isDeveloperDashboardOpen}
        onClose={() => setIsDeveloperDashboardOpen(false)}
      />
    </div>
  );
}

