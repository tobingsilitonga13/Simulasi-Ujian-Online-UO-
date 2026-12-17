import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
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
import {
  getInitialPortalStateFromSearch,
  PortalViewId,
  shouldBypassWelcomeGate,
  shouldShowRelaxationMusic,
  WorkspacePanelId,
} from './utils/workspaceNavigation';
import {
  DeveloperStudioSnapshot,
  loadCachedStudioSnapshot,
  resolveAppBranding,
  saveCachedStudioSnapshot,
} from './utils/developerStudio';
import appEmblemLogo from './assets/images/logo_mr_t_resmi.webp';
import { fetchPublicStudioState } from './utils/developerStudioCloud';
import {
  clearDeveloperAuthPending,
  shouldRestoreDeveloperPanelOnBoot,
  syncDeveloperPanelSessionFlag,
} from './utils/developerAccess';
import { PWA_ASSET_VERSION, setSwAutoReloadDeferred } from './utils/pwaUpdate';
import { auth } from './firebase';
import { recordVisitorActivity, resolveClientDeviceBrand } from './utils/visitorCloud';
import { getOrCreateVisitorKey } from './utils/visitorAnalytics';
import { submitInitialCheckinToCloud } from './utils/feedbackCloud';
import {
  CheckinMoodId,
  createInitialCheckinEntry,
  recordStudentVisitCount,
  saveLocalInitialCheckin,
} from './utils/welcomeCheckin';
import { HomePage, PortalNavigationIntent } from './components/HomePage';
import { StudentWelcomeSubmission, WelcomeEntryGate } from './components/WelcomeEntryGate';
import { ExamPortal } from './components/ExamPortal';
import { ExamRunner } from './components/ExamRunner';
import { ExamResults } from './components/ExamResults';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RelaxationMusicPlayer } from './components/RelaxationMusicPlayer';
import { DeveloperDashboardModal } from './components/DeveloperDashboardModal';
import { DeveloperProfileModal } from './components/DeveloperProfileModal';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';

type AppScreen = 'home' | 'portal' | 'exam' | 'results';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [hasEnteredPortal, setHasEnteredPortal] = useState<boolean>(() =>
    typeof window !== 'undefined' ? shouldBypassWelcomeGate(window.location.search) : false
  );
  const [welcomeInitialRole, setWelcomeInitialRole] = useState<'mahasiswa' | 'developer' | null>(null);
  const [activeProdi, setActiveProdi] = useState<ProdiId | null>(null);
  const [activeSemester, setActiveSemester] = useState<SemesterNumber | null>(null);
  const [studentName, setStudentName] = useState<string>('');
  const [studentCheckinMood, setStudentCheckinMood] = useState<CheckinMoodId | null>(null);
  const [selectedCourseCode, setSelectedCourseCode] = useState<CourseCode | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [attemptKey, setAttemptKey] = useState<number>(1);
  const [activePalette, setActivePalette] = useState<PaletteId>(() => loadSavedPaletteId());
  const [activePortalApp, setActivePortalApp] = useState<PortalViewId>(() =>
    typeof window === 'undefined' ? 'launcher' : getInitialPortalStateFromSearch(window.location.search).app
  );
  const [isDeveloperDashboardOpen, setIsDeveloperDashboardOpen] = useState<boolean>(() =>
    shouldRestoreDeveloperPanelOnBoot()
  );
  const [isDeveloperProfileOpen, setIsDeveloperProfileOpen] = useState<boolean>(false);
  const [studioSnapshot, setStudioSnapshot] = useState<DeveloperStudioSnapshot>(() =>
    loadCachedStudioSnapshot()
  );
  const [portalNavIntent, setPortalNavIntent] = useState<PortalNavigationIntent | null>(null);

  useEffect(() => {
    syncDeveloperPanelSessionFlag(isDeveloperDashboardOpen);
  }, [isDeveloperDashboardOpen]);

  useEffect(() => {
    setSwAutoReloadDeferred(isDeveloperDashboardOpen || screen === 'exam');
  }, [isDeveloperDashboardOpen, screen]);

  useEffect(() => {
    let active = true;
    const initialApp = getInitialPortalStateFromSearch(window.location.search).app;
    auth
      .authStateReady()
      .catch(() => undefined)
      .finally(() => {
        if (!active) return;
        void recordVisitorActivity({
          appSection: initialApp,
          eventType: 'visit',
          dedupeKey: 'initial_session_visit',
        });
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (activePortalApp === 'launcher') return;
    let active = true;
    auth
      .authStateReady()
      .catch(() => undefined)
      .finally(() => {
        if (!active) return;
        void recordVisitorActivity({
          appSection: activePortalApp,
          eventType: 'feature',
          displayName: studentName,
          dedupeKey: `feature:${activePortalApp}`,
        });
      });
    return () => {
      active = false;
    };
  }, [activePortalApp, studentName]);

  useEffect(() => {
    let active = true;
    fetchPublicStudioState()
      .then((freshSnapshot) => {
        if (!active || !freshSnapshot) return;
        setStudioSnapshot(freshSnapshot);
        saveCachedStudioSnapshot(freshSnapshot);
      })
      .catch(() => {
        // Fallback ke snapshot lokal
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    applyPaletteToDocument(activePalette);
  }, [activePalette]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const resolved = resolveAppBranding(studioSnapshot.config, appEmblemLogo);
    document.title = resolved.fullTitle;

    const appleTitleMeta = document.querySelector<HTMLMetaElement>('meta[name="apple-mobile-web-app-title"]');
    if (appleTitleMeta) {
      appleTitleMeta.content = resolved.appName.slice(0, 30);
    }

    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/png"]');
    if (iconLink) {
      iconLink.href = resolved.isCustomLogo
        ? resolved.logoSrc
        : `/icons/icon-192x192.png?v=${PWA_ASSET_VERSION}`;
    }

    const appleIconLink = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
    if (appleIconLink) {
      appleIconLink.href = resolved.isCustomLogo
        ? resolved.logoSrc
        : `/apple-touch-icon.png?v=${PWA_ASSET_VERSION}`;
    }
  }, [studioSnapshot.config]);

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

  // Scroll reset across screen switches is handled by SmoothScrollProvider(scrollResetKey={screen})

  const handleSelectProdi = (prodi: ProdiId) => {
    if (prodi !== activeProdi) {
      setActiveProdi(prodi);
      setActiveSemester(null);
    }
  };

  const handleEnterAsStudent = (submission: StudentWelcomeSubmission) => {
    setStudentName(submission.studentName);
    setStudentCheckinMood(submission.mood);
    setHasEnteredPortal(true);
    recordStudentVisitCount();

    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
    const visitorKey = getOrCreateVisitorKey();

    void (async () => {
      const deviceBrand = await resolveClientDeviceBrand(ua);
      const entry = createInitialCheckinEntry({
        visitorKey,
        studentName: submission.studentName,
        mood: submission.mood,
        promptMessage: submission.promptMessage,
        reflectionAnswer: submission.reflectionAnswer,
        deviceBrand,
      });
      saveLocalInitialCheckin(entry);
      try {
        await submitInitialCheckinToCloud(entry);
      } catch {
        // Fallback tersimpan lokal bila jaringan terputus sementara
      }
    })();

    void auth
      .authStateReady()
      .catch(() => undefined)
      .finally(() => {
        void recordVisitorActivity({
          appSection: activePortalApp,
          eventType: 'visit',
          displayName: submission.studentName,
          dedupeKey: `entry:${submission.studentName.toLowerCase()}`,
        });
      });
  };

  const handleReturnToEntryGate = () => {
    setWelcomeInitialRole('mahasiswa');
    setHasEnteredPortal(false);
  };

  const handleSelectCourse = (code: CourseCode) => {
    const check = validateStudentName(studentName);
    if (!check.valid) {
      setWelcomeInitialRole('mahasiswa');
      setHasEnteredPortal(false);
      return;
    }
    setStudentName(check.trimmed);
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
    void recordVisitorActivity({
      appSection: `ujian:${selectedCourseCode}`,
      eventType: 'exam',
      displayName: studentName,
      dedupeKey: `exam:${selectedCourseCode}`,
    });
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

  const handleJumpToAppFromStudio = (app: 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil') => {
    if (!studentName.trim()) {
      setStudentName('Pengembang (Mr. T)');
    }
    setHasEnteredPortal(true);
    setScreen('home');
    setPortalNavIntent({
      nonce: Date.now(),
      app,
      panel: app === 'simulasi' ? 'beranda' : undefined,
    });
  };

  const handleJumpToCourseFromStudio = (code: CourseCode) => {
    const candidateProdis: ProdiId[] = activeProdi
      ? [activeProdi, ...(['PGSD', 'PAI', 'KEARSIPAN'] as ProdiId[]).filter((p) => p !== activeProdi)]
      : ['PGSD', 'PAI', 'KEARSIPAN'];

    for (const candidate of candidateProdis) {
      const foundSem = findSemesterInProdi(candidate, code);
      if (foundSem) {
        setActiveProdi(candidate);
        setActiveSemester(foundSem);
        break;
      }
    }

    const effectiveName = validateStudentName(studentName).valid ? studentName : 'Pengembang (Mr. T)';
    setStudentName(effectiveName);
    setHasEnteredPortal(true);
    setSelectedCourseCode(code);
    setActiveQuestions([]);
    setAnswers({});
    setElapsedSeconds(0);
    setScreen('portal');
  };

  const handleExecuteShortcutFromStudio = (shortcutValue: string) => {
    if (!studentName.trim()) {
      setStudentName('Pengembang (Mr. T)');
    }
    setHasEnteredPortal(true);
    setScreen('home');
    if (
      shortcutValue === 'dokumen' ||
      shortcutValue === 'drillbit' ||
      shortcutValue === 'modul' ||
      shortcutValue === 'karil'
    ) {
      setPortalNavIntent({ nonce: Date.now(), app: shortcutValue });
      return;
    }
    if (shortcutValue.startsWith('simulasi:')) {
      const panel = shortcutValue.replace('simulasi:', '') as WorkspacePanelId;
      setPortalNavIntent({ nonce: Date.now(), app: 'simulasi', panel });
    }
  };

  const resolvedBranding = resolveAppBranding(studioSnapshot.config, appEmblemLogo);

  let screenContent: React.ReactNode = !hasEnteredPortal ? (
    <WelcomeEntryGate
      branding={resolvedBranding}
      activePalette={activePalette}
      initialStudentName={studentName}
      initialRole={welcomeInitialRole}
      onEnterAsStudent={handleEnterAsStudent}
      onOpenDeveloperDashboard={() => setIsDeveloperDashboardOpen(true)}
    />
  ) : (
    <HomePage
      activeProdi={activeProdi}
      onSelectProdi={handleSelectProdi}
      activeSemester={activeSemester}
      onSelectSemester={setActiveSemester}
      studentName={studentName}
      studentMood={studentCheckinMood}
      onReturnToEntryGate={handleReturnToEntryGate}
      onSelectCourse={handleSelectCourse}
      activePalette={activePalette}
      onSelectPalette={handleSelectPalette}
      onOpenDeveloperDashboard={() => setIsDeveloperDashboardOpen(true)}
      onOpenDeveloperProfile={() => setIsDeveloperProfileOpen(true)}
      onPortalAppChange={setActivePortalApp}
      studioSnapshot={studioSnapshot}
      navigationIntent={portalNavIntent}
    />
  );

  if (screen === 'portal' && activeCourse) {
    const portalBranding = resolveAppBranding(studioSnapshot.config, appEmblemLogo);
    screenContent = (
      <ExamPortal
        course={activeCourse}
        prodiLabel={`Prodi ${activeProdiMeta.shortName}`}
        studentName={studentName}
        onStartExam={handleStartExam}
        onBackHome={handleBackHome}
        logoSrc={portalBranding.logoSrc}
        brandTitle={portalBranding.fullTitle}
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
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider scrollResetKey={`${screen}-${hasEnteredPortal ? 'portal' : 'welcome'}`}>
        <div className="min-h-screen flex flex-col">
          {hasEnteredPortal && shouldShowRelaxationMusic(screen, activePortalApp) && (
            <RelaxationMusicPlayer />
          )}
          <div className="flex-1 flex flex-col">{screenContent}</div>
          <OfflineIndicator />
          <DeveloperDashboardModal
            isOpen={isDeveloperDashboardOpen}
            onClose={() => {
              clearDeveloperAuthPending();
              syncDeveloperPanelSessionFlag(false);
              setIsDeveloperDashboardOpen(false);
            }}
            studioSnapshot={studioSnapshot}
            onStudioSnapshotChange={setStudioSnapshot}
            onJumpToCourse={handleJumpToCourseFromStudio}
            onJumpToApp={handleJumpToAppFromStudio}
            onExecuteInternalShortcut={handleExecuteShortcutFromStudio}
          />
          <DeveloperProfileModal
            isOpen={isDeveloperProfileOpen}
            onClose={() => setIsDeveloperProfileOpen(false)}
          />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

