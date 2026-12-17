import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileSearch,
  FileText,
  Files,
  Gauge,
  GraduationCap,
  Home,
  Info,
  LayoutGrid,
  ListChecks,
  Lock,
  Megaphone,
  Menu,
  MessageSquareHeart,
  MonitorCheck,
  ShieldCheck,
  Sparkles,
  User,
  UserRound,
} from 'lucide-react';
import {
  COURSES,
  getCoursesByProdiAndSemester,
  getSemestersByProdi,
  PRODI_LIST,
} from '../data/courses';
import {
  CourseCategory,
  CourseCode,
  CourseInfo,
  ProdiId,
  SemesterNumber,
} from '../types/exam';
import { PaletteId } from '../utils/themePalettes';
import { DocumentToolId } from '../utils/documentTools';
import {
  getHeaderAppTitle,
  getInitialPortalStateFromSearch,
  NestedNavActionTarget,
  PortalLauncherId,
  PortalViewId,
  shouldShowExamShortcutButton,
  WorkspacePanelId,
} from '../utils/workspaceNavigation';
import {
  clampMarqueeSpeed,
  computeMarqueeDurations,
  DeveloperCustomFeature,
  DeveloperStudioSnapshot,
  formatCopyrightNotice,
  isFeatureDisabled,
  isSafeHttpUrl,
  loadSavedMarqueeSpeed,
  MARQUEE_SPEED_BOUNDS,
  resolveAppBranding,
  resolveEffectiveLauncherBars,
  sanitizeCountdownTargetAt,
  saveMarqueeSpeed,
} from '../utils/developerStudio';
import { PaletteSwitcher } from './PaletteSwitcher';
import { ReflectionSection } from './ReflectionSection';
import { DeveloperRatingSection } from './DeveloperRatingSection';
import { PrivacyPolicyModal } from './PrivacyPolicyModal';
import { CustomFeatureReaderModal } from './CustomFeatureReaderModal';
import { PWAInstallButton } from './PWAInstallButton';
import { HeroControlPanel, HeroPanelTab } from './HeroControlPanel';
import { BlenderCampus3DScene } from './BlenderCampus3DScene';
import { RemotionPhoneShowcase } from './RemotionPhoneShowcase';
import {
  resolveChapterFromScrollProgress,
  Scene3DChapterId,
} from '../utils/scene3dChoreography';
import { RoughHighlight } from './RoughHighlight';
import { LottieIllustration } from './LottieIllustration';
import appEmblemLogo from '../assets/images/logo_mr_t_resmi.webp';
import { useSmoothScroll } from './SmoothScrollProvider';
import { DesktopSidebar, MobileBottomTabs } from './WorkspaceNavigation';
import { GradeCalculatorCard } from './GradeCalculatorCard';
import { DocumentToolsApp } from './DocumentToolsApp';
import { DrillbitCheckerApp, DrillbitSubTab } from './DrillbitCheckerApp';
import { KarilCitationApp, KarilSubTab } from './KarilCitationApp';
import { ModulAjarGeneratorApp, ModulPreviewTab } from './ModulAjarGeneratorApp';
import { TesSumatifPanel } from './TesSumatifPanel';
import { MorphingGlassButton } from './MorphingGlassButton';
import { NestedAppNavigator } from './NestedAppNavigator';
import { ArduinoCountdownDisplay } from './ArduinoCountdownDisplay';
import { CHECKIN_MOOD_LABELS, CheckinMoodId } from '../utils/welcomeCheckin';
import academicSparkAnim from '../assets/lottie/academicSpark.json';
import notesWriteAnim from '../assets/lottie/notesWrite.json';

export interface PortalNavigationIntent {
  nonce: number;
  app: PortalViewId;
  panel?: WorkspacePanelId;
}

interface HomePageProps {
  activeProdi: ProdiId | null;
  onSelectProdi: (prodi: ProdiId) => void;
  activeSemester: SemesterNumber | null;
  onSelectSemester: (semester: SemesterNumber) => void;
  studentName: string;
  studentMood?: CheckinMoodId | null;
  onReturnToEntryGate: () => void;
  onSelectCourse: (code: CourseCode) => void;
  activePalette: PaletteId;
  onSelectPalette: (id: PaletteId) => void;
  onOpenDeveloperDashboard: () => void;
  onOpenDeveloperProfile: () => void;
  onPortalAppChange?: (app: PortalViewId) => void;
  studioSnapshot: DeveloperStudioSnapshot;
  navigationIntent?: PortalNavigationIntent | null;
}

interface CategoryTheme {
  heading: string;
  topBar: string;
  cardSurface: string;
  codeColor: string;
  badgeClass: string;
  weightTextClass: string;
  buttonClass: string;
}

const CATEGORY_THEMES: Record<CourseCategory, CategoryTheme> = {
  TTM: {
    heading: 'Mata Kuliah TTM',
    topBar: 'bg-[#003B8E]',
    cardSurface:
      'bg-gradient-to-br from-[#F0F7FF] to-[#E1EEFF] border-blue-200/90 hover:border-[#003B8E]/60',
    codeColor: 'text-[#003B8E]',
    badgeClass: 'bg-[#EFF6FF] text-[#003B8E] border border-blue-200',
    weightTextClass: 'text-[#003B8E]',
    buttonClass:
      'bg-[#003B8E] hover:bg-[#002868] text-white focus-visible:outline-[#003B8E]',
  },
  Tuton: {
    heading: 'Mata Kuliah Tuton',
    topBar: 'bg-[#0F766E]',
    cardSurface:
      'bg-gradient-to-br from-[#F0FDFA] to-[#DCFAF3] border-teal-200/90 hover:border-[#0F766E]/60',
    codeColor: 'text-[#0F766E]',
    badgeClass: 'bg-[#F0FDFA] text-[#0F766E] border border-teal-200',
    weightTextClass: 'text-[#0F766E]',
    buttonClass:
      'bg-[#0F766E] hover:bg-[#115E59] text-white focus-visible:outline-[#0F766E]',
  },
  Berpraktik: {
    heading: 'Mata Kuliah Berpraktik',
    topBar: 'bg-[#4338CA]',
    cardSurface:
      'bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border-indigo-200/90 hover:border-[#4338CA]/60',
    codeColor: 'text-[#4338CA]',
    badgeClass: 'bg-[#EEF2FF] text-[#4338CA] border border-indigo-200',
    weightTextClass: 'text-[#4338CA]',
    buttonClass:
      'bg-[#4338CA] hover:bg-[#3730A3] text-white focus-visible:outline-[#4338CA]',
  },
  Praktik: {
    heading: 'Praktik Murni (100% Tutor)',
    topBar: 'bg-[#B45309]',
    cardSurface:
      'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-amber-200/90 hover:border-[#B45309]/65',
    codeColor: 'text-[#B45309]',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E] border border-amber-300',
    weightTextClass: 'text-[#92400E]',
    buttonClass:
      'bg-[#B45309] hover:bg-[#92400E] text-white focus-visible:outline-[#B45309]',
  },
};

const PRODI_REST_ACCENTS: Record<ProdiId, string> = {
  PGSD: 'bg-sky-100/80 text-sky-800 border-sky-300/70',
  PAI: 'bg-emerald-100/80 text-emerald-800 border-emerald-300/70',
  KEARSIPAN: 'bg-indigo-100/80 text-indigo-800 border-indigo-300/70',
};

const PRODI_REST_CARDS: Record<ProdiId, string> = {
  PGSD: 'bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-slate-900 border-sky-200/90 hover:border-sky-400',
  PAI: 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] text-slate-900 border-emerald-200/90 hover:border-emerald-400',
  KEARSIPAN: 'bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] text-slate-900 border-indigo-200/90 hover:border-indigo-400',
};

function getInitialPortalState(): { app: PortalViewId; panel: WorkspacePanelId } {
  if (typeof window === 'undefined') return { app: 'launcher', panel: 'beranda' };
  return getInitialPortalStateFromSearch(window.location.search);
}

export const HomePage: React.FC<HomePageProps> = ({
  activeProdi,
  onSelectProdi,
  activeSemester,
  onSelectSemester,
  studentName,
  studentMood = null,
  onReturnToEntryGate,
  onSelectCourse,
  activePalette,
  onSelectPalette,
  onOpenDeveloperDashboard,
  onOpenDeveloperProfile,
  onPortalAppChange,
  studioSnapshot,
  navigationIntent,
}) => {
  const [initialState] = useState(() => getInitialPortalState());
  const [activeApp, setActiveApp] = useState<PortalViewId>(initialState.app);
  const [activePanel, setActivePanel] = useState<WorkspacePanelId>(initialState.panel);
  const [activeDocTool, setActiveDocTool] = useState<DocumentToolId>('word-to-pdf');
  const [activeDrillbitTab, setActiveDrillbitTab] = useState<DrillbitSubTab>('checker');
  const [activeModulTab, setActiveModulTab] = useState<ModulPreviewTab>('all');
  const [activeKarilTab, setActiveKarilTab] = useState<KarilSubTab>('sitasi');
  const [drillbitPrefillText, setDrillbitPrefillText] = useState<string | null>(null);
  const [drillbitPrefillNonce, setDrillbitPrefillNonce] = useState(0);
  const [isNestedNavOpen, setIsNestedNavOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [activeCustomFeature, setActiveCustomFeature] = useState<DeveloperCustomFeature | null>(null);
  const [activeHeroTab, setActiveHeroTab] = useState<HeroPanelTab>('developer');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [calculatorScheme, setCalculatorScheme] = useState<CourseCategory>('TTM');
  const [marqueeSpeed, setMarqueeSpeed] = useState<number>(() => loadSavedMarqueeSpeed());
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (activeApp !== 'launcher' || typeof window === 'undefined') {
      setScrollProgress(0);
      return;
    }
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(next);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [activeApp]);

  useEffect(() => {
    const { speed, heroDurationSec, subDurationSec, rainbowDurationSec } =
      computeMarqueeDurations(marqueeSpeed);
    document.documentElement.style.setProperty('--arduino-hero-duration', `${heroDurationSec}s`);
    document.documentElement.style.setProperty('--arduino-sub-duration', `${subDurationSec}s`);
    document.documentElement.style.setProperty('--arduino-rainbow-duration', `${rainbowDurationSec}s`);
    saveMarqueeSpeed(speed);
  }, [marqueeSpeed]);

  useEffect(() => {
    onPortalAppChange?.(activeApp);
  }, [activeApp, onPortalAppChange]);

  useEffect(() => {
    if (!navigationIntent) return;
    setActiveApp(navigationIntent.app);
    if (navigationIntent.panel) {
      setActivePanel(navigationIntent.panel);
    }
    scrollTo(0, { immediate: true });
  }, [navigationIntent, scrollTo]);

  const activeProdiMeta = activeProdi
    ? PRODI_LIST.find((item) => item.id === activeProdi) ?? null
    : null;
  const prodiSemesters = activeProdi ? getSemestersByProdi(activeProdi) : [];
  const visibleCourses =
    activeProdi && activeSemester
      ? getCoursesByProdiAndSemester(activeProdi, activeSemester)
      : [];
  const currentSemesterMeta =
    activeSemester && prodiSemesters.length > 0
      ? prodiSemesters.find((item) => item.semester === activeSemester) ?? null
      : null;

  const handleSelectPanel = (panel: WorkspacePanelId) => {
    if (panel === 'dokumen') {
      handleOpenApp('dokumen');
      return;
    }
    if (panel === 'drillbit') {
      handleOpenApp('drillbit');
      return;
    }
    setActiveApp('simulasi');
    setActivePanel(panel);
    scrollTo(0, { immediate: true });
  };

  const handleOpenApp = (app: PortalViewId, panel: WorkspacePanelId = 'beranda') => {
    setActiveApp(app);
    setActivePanel(panel);
    scrollTo(0, { immediate: true });
  };

  const handleCloseNestedNav = useCallback(() => {
    setIsNestedNavOpen(false);
  }, []);

  const handleLauncherAction = (id: PortalLauncherId) => {
    if (id === 'simulasi') {
      handleOpenApp('simulasi', 'beranda');
      return;
    }
    if (id === 'dokumen') {
      handleOpenApp('dokumen');
      return;
    }
    if (id === 'drillbit') {
      handleOpenApp('drillbit');
      return;
    }
    if (id === 'modul') {
      handleOpenApp('modul');
      return;
    }
    if (id === 'karil') {
      handleOpenApp('karil');
      return;
    }
    setIsPrivacyOpen(true);
  };

  const handleSendKarilToDrillbit = (draftText: string) => {
    setDrillbitPrefillText(draftText);
    setDrillbitPrefillNonce((n) => n + 1);
    setActiveDrillbitTab('checker');
    handleOpenApp('drillbit');
  };

  const handleNestedNavigate = (target: NestedNavActionTarget) => {
    switch (target.kind) {
      case 'launcher':
        handleOpenApp('launcher');
        return;
      case 'simulasi':
        handleOpenApp('simulasi', target.panel);
        return;
      case 'dokumen':
        setActiveDocTool(target.toolId as DocumentToolId);
        handleOpenApp('dokumen');
        return;
      case 'drillbit':
        setActiveDrillbitTab(target.tab);
        handleOpenApp('drillbit');
        return;
      case 'modul':
        setActiveModulTab(target.previewTab);
        handleOpenApp('modul');
        return;
      case 'karil':
        setActiveKarilTab(target.tab);
        handleOpenApp('karil');
        return;
      case 'modal':
        if (target.modal === 'privacy') {
          setIsPrivacyOpen(true);
        } else if (target.modal === 'profile') {
          onOpenDeveloperProfile();
        } else {
          onOpenDeveloperDashboard();
        }
        return;
    }
  };

  const handleCourseClick = (course: CourseInfo) => {
    if (!studentName.trim() || studentName.trim().length < 2) {
      onReturnToEntryGate();
      return;
    }
    onSelectCourse(course.code);
  };

  const getComponentShort = (course: CourseInfo) => {
    if (course.category === 'Berpraktik' || course.category === 'Praktik') return 'Praktik';
    if (course.category === 'Tuton') return 'Tuton';
    return 'TTM';
  };

  const executeInternalShortcut = (shortcutValue: string) => {
    if (shortcutValue === 'dokumen' || shortcutValue === 'drillbit' || shortcutValue === 'modul' || shortcutValue === 'karil') {
      handleOpenApp(shortcutValue);
      return;
    }
    if (shortcutValue.startsWith('simulasi:')) {
      const panel = shortcutValue.replace('simulasi:', '') as WorkspacePanelId;
      handleOpenApp('simulasi', panel);
    }
  };

  const trimmedStudentName = studentName.trim();
  const isNameReady = trimmedStudentName.length >= 2;

  const studioConfig = studioSnapshot.config;
  const branding = resolveAppBranding(studioConfig, appEmblemLogo);
  const headerAppTitle = getHeaderAppTitle(activeApp, branding.appName);
  const disabledIds = studioConfig.disabledIds;
  const effectiveLauncherBars = resolveEffectiveLauncherBars(
    studioConfig,
    studioSnapshot.barOverrides
  );
  const enabledCustomFeatures = studioSnapshot.customFeatures.filter((f) => f.enabled);
  const welcomeMarqueeText =
    studioConfig.marqueeWelcomeText.trim() ||
    `Selamat Datang di ${branding.appName}, aplikasi ini dibuat untuk menunjang produktivitas Mahasiswa Universitas Terbuka (UT) dalam menjalani perkuliahan.`;
  const subMarqueeText =
    studioConfig.marqueeSubText.trim() ||
    'Silakan manfaatkan fitur-fitur yang ada disini secara gratis ya, semoga bermanfaat...🤩';
  const launcherDockGridClass =
    effectiveLauncherBars.length <= 2
      ? 'grid-cols-2'
      : effectiveLauncherBars.length === 3
        ? 'grid-cols-3'
        : effectiveLauncherBars.length === 4
          ? 'grid-cols-4'
          : effectiveLauncherBars.length === 5
            ? 'grid-cols-5'
            : 'grid-cols-6';

  const { chapterId: activeSceneChapter } = resolveChapterFromScrollProgress(scrollProgress);

  const handleJumpToChapter = (chapter: Scene3DChapterId) => {
    const idMap: Record<Scene3DChapterId, string> = {
      hero: '#remotion-ch-hero',
      apps: '#remotion-ch-apps',
      roles: '#remotion-ch-roles',
      radar: '#remotion-ch-radar',
      faq: '#remotion-ch-faq',
    };
    scrollTo(idMap[chapter], { offset: -76 });
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        activeApp === 'launcher'
          ? 'relative bg-[#070c17] text-slate-100'
          : 'text-slate-900 bg-academic-canvas'
      }`}
    >
      {activeApp === 'launcher' && (
        <>
          <BlenderCampus3DScene
            mode="remotion-scroll"
            paletteId={activePalette}
            scrollProgress={scrollProgress}
            className="fixed inset-0 z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(105deg, rgba(7, 12, 23, 0.78) 0%, rgba(7, 12, 23, 0.30) 52%, rgba(7, 12, 23, 0.62) 100%)',
            }}
          />
        </>
      )}

      {/* Top Bar Contract: Compact 3-zone sticky header */}
      <header
        className={`sticky top-0 z-30 text-white border-b transition-colors ${
          activeApp === 'launcher' ? 'bg-[#070c17]/92 border-white/15' : ''
        }`}
        style={
          activeApp === 'launcher'
            ? undefined
            : {
                backgroundColor: 'var(--theme-header-main)',
                borderColor: 'var(--theme-header-border)',
              }
        }
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-2 lg:gap-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => handleOpenApp('launcher')}
              aria-label={`Beranda ${branding.appName}`}
              className="flex items-center gap-2.5 font-bold text-xs sm:text-sm lg:text-[15px] leading-tight tracking-tight text-white min-w-0 text-left cursor-pointer"
            >
              <img
                src={branding.logoSrc}
                alt={`Logo ${branding.fullTitle}`}
                data-testid="header-app-logo"
                onError={(e) => {
                  if (e.currentTarget.src !== appEmblemLogo) {
                    e.currentTarget.src = appEmblemLogo;
                  }
                }}
                className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl object-contain drop-shadow-sm shrink-0"
              />
              {headerAppTitle && (
                <span data-testid="header-app-title" className="truncate whitespace-nowrap">
                  {headerAppTitle}
                </span>
              )}
            </button>

            <button
              type="button"
              data-testid="nested-nav-toggle"
              aria-label="Buka Navigator Aplikasi"
              title="Buka Navigator 4 Aplikasi"
              onClick={() => setIsNestedNavOpen(true)}
              className="w-9 h-9 rounded-xl border border-white/25 bg-white/12 hover:bg-white/22 hover:border-[#FACC15]/70 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {activeApp !== 'launcher' && (
            <nav
              aria-label="Navigasi Cepat Antar Aplikasi"
              className="hidden xl:flex items-center gap-1.5 text-[13px] font-medium text-white/90"
            >
              <button
                type="button"
                data-testid="top-nav-launcher"
                onClick={() => handleOpenApp('launcher')}
                className="px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-white/85 hover:text-white hover:bg-white/15 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0 text-[#FDE047]" aria-hidden="true" />
                <span>Menu Utama</span>
              </button>
              {(!isFeatureDisabled(studioConfig, 'app:simulasi') || activeApp === 'simulasi') && (
                <button
                  type="button"
                  data-testid="top-nav-simulasi"
                  onClick={() => handleOpenApp('simulasi', 'beranda')}
                  className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeApp === 'simulasi'
                      ? 'bg-white/20 text-white font-bold shadow-xs'
                      : 'text-white/85 hover:text-white hover:bg-white/15'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>Simulasi UO</span>
                </button>
              )}
              {(!isFeatureDisabled(studioConfig, 'app:dokumen') || activeApp === 'dokumen') && (
                <button
                  type="button"
                  data-testid="top-nav-dokumen"
                  onClick={() => handleOpenApp('dokumen')}
                  className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeApp === 'dokumen'
                      ? 'bg-white/20 text-white font-bold shadow-xs'
                      : 'text-white/85 hover:text-white hover:bg-white/15'
                  }`}
                >
                  <Files className="w-3.5 h-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>Alat Dokumen</span>
                </button>
              )}
              {(!isFeatureDisabled(studioConfig, 'app:drillbit') || activeApp === 'drillbit') && (
                <button
                  type="button"
                  data-testid="top-nav-drillbit"
                  onClick={() => handleOpenApp('drillbit')}
                  className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeApp === 'drillbit'
                      ? 'bg-gradient-to-r from-[#1D4ED8] to-[#EAB308] text-white font-bold border border-[#FDE047]/80 shadow-xs'
                      : 'bg-gradient-to-r from-[#1D4ED8]/45 to-[#EAB308]/35 text-white hover:from-[#1D4ED8]/75 hover:to-[#EAB308]/60 border border-[#FACC15]/45'
                  }`}
                >
                  <FileSearch className="w-3.5 h-3.5 shrink-0 text-[#FDE047]" aria-hidden="true" />
                  <span>Cek Drillbit</span>
                </button>
              )}
              {(!isFeatureDisabled(studioConfig, 'app:modul') || activeApp === 'modul') && (
                <button
                  type="button"
                  data-testid="top-nav-modul"
                  onClick={() => handleOpenApp('modul')}
                  className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeApp === 'modul'
                      ? 'bg-gradient-to-r from-[#059669] to-[#D97706] text-white font-bold border border-[#FDE047]/80 shadow-xs'
                      : 'bg-gradient-to-r from-[#059669]/45 to-[#EAB308]/35 text-white hover:from-[#059669]/75 hover:to-[#EAB308]/60 border border-emerald-300/45'
                  }`}
                >
                  <BookOpenCheck className="w-3.5 h-3.5 shrink-0 text-[#FDE047]" aria-hidden="true" />
                  <span>Modul Ajar</span>
                </button>
              )}
              {(!isFeatureDisabled(studioConfig, 'app:karil') || activeApp === 'karil') && (
                <button
                  type="button"
                  data-testid="top-nav-karil"
                  onClick={() => handleOpenApp('karil')}
                  className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeApp === 'karil'
                      ? 'bg-gradient-to-r from-[#1E40AF] to-[#0284C7] text-white font-bold border border-[#FDE047]/80 shadow-xs'
                      : 'bg-white/12 text-white hover:bg-white/20 border border-sky-200/35'
                  }`}
                >
                  <BookMarked className="w-3.5 h-3.5 shrink-0 text-[#FDE047]" aria-hidden="true" />
                  <span>Karil UT</span>
                </button>
              )}
              <button
                type="button"
                data-testid="top-nav-privasi"
                onClick={() => setIsPrivacyOpen(true)}
                className="px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-white/85 hover:text-white hover:bg-white/15 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                <span>Privasi</span>
              </button>
            </nav>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div
              data-testid="header-marquee-speed-control"
              title="Atur kecepatan teks berjalan LED Arduino"
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg border border-white/20 bg-slate-950/65 text-white shrink-0"
            >
              <Gauge className="w-3.5 h-3.5 text-[#FACC15] shrink-0" aria-hidden="true" />
              <label
                htmlFor="header-marquee-speed-slider"
                className="hidden md:inline text-[11px] font-bold text-slate-200 whitespace-nowrap cursor-pointer"
              >
                Kecepatan LED
              </label>
              <input
                id="header-marquee-speed-slider"
                data-testid="header-marquee-speed-slider"
                type="range"
                min={MARQUEE_SPEED_BOUNDS.MIN}
                max={MARQUEE_SPEED_BOUNDS.MAX}
                step={MARQUEE_SPEED_BOUNDS.STEP}
                value={marqueeSpeed}
                onChange={(e) => setMarqueeSpeed(clampMarqueeSpeed(e.target.value))}
                aria-label="Kecepatan animasi teks berjalan Arduino"
                aria-valuetext={`${marqueeSpeed.toFixed(1)} kali`}
                className="w-14 sm:w-24 h-2 accent-[#FACC15] cursor-pointer"
              />
              <span
                data-testid="header-marquee-speed-value"
                className="font-mono-tabular text-[11px] font-extrabold text-[#FDE047] min-w-[2.1rem] text-right whitespace-nowrap"
              >
                {marqueeSpeed.toFixed(1)}×
              </span>
            </div>

            <PWAInstallButton />
            {shouldShowExamShortcutButton(activeApp) && (
              <button
                type="button"
                data-testid="header-exam-shortcut-btn"
                onClick={() => handleOpenApp('simulasi', 'matkul')}
                className="px-2.5 sm:px-3.5 lg:px-4 py-2 rounded-lg text-xs lg:text-sm font-bold transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-4px_rgba(0,0,0,0.35)] hover:brightness-105 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                  backgroundColor: 'var(--theme-accent)',
                  color: 'var(--theme-accent-text)',
                }}
              >
                Pilih Ujian
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Body */}
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {activeApp === 'simulasi' && (
          <DesktopSidebar
            activePanel={activePanel}
            onSelectPanel={handleSelectPanel}
            onBackToLauncher={() => handleOpenApp('launcher')}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
            studentName={studentName}
            activeProdi={activeProdi}
            activeSemester={activeSemester}
            onFocusStudentName={onReturnToEntryGate}
            onOpenDeveloperProfile={onOpenDeveloperProfile}
            onOpenDeveloperDashboard={onOpenDeveloperDashboard}
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
            disabledIds={disabledIds}
          />
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          {/* HALAMAN AWAL: BLENDER + REMOTION FULL 3D SCROLL SHOWCASE */}
          {activeApp === 'launcher' && (
            <main id="beranda-utama" className="relative z-10 flex-1">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left Column: Remotion Scroll Story Chapters & Full Portal Controls */}
                  <div className="lg:col-span-7 space-y-12 lg:space-y-16">
                    {/* CHAPTER 1: HERO DIORAMA + ARDUINO MARQUEE + LAUNCHER DOCK */}
                    <section id="remotion-ch-hero" className="space-y-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={branding.logoSrc}
                          alt={`Logo ${branding.fullTitle}`}
                          data-testid="launcher-hero-logo"
                          onError={(e) => {
                            if (e.currentTarget.src !== appEmblemLogo) {
                              e.currentTarget.src = appEmblemLogo;
                            }
                          }}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] shrink-0"
                        />
                        <div>
                          <p
                            data-testid="launcher-brand-subtitle"
                            className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-amber-300"
                          >
                            {branding.fullTitle}
                          </p>
                          <p className="text-xs text-slate-300">
                            Lingkungan 3D Interaktif Mahasiswa Universitas Terbuka
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
                          Kampus Digital UT,{' '}
                          <span className="text-amber-300">hadir di genggamanmu.</span>
                        </h1>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                          Simulasi 84 mata kuliah HOTS, alat dokumen PDF &amp; Word lokal, pra-cek kemiripan Drillbit, Modul Ajar PGSD, hingga asisten Karil dalam satu ruang belajar 3D terpadu.
                        </p>
                      </div>

                      {/* Arduino LED Running Welcome Banner & Sub-Marquee */}
                      <div className="space-y-1.5">
                        <div
                          data-testid="launcher-arduino-marquee"
                          aria-label={welcomeMarqueeText}
                          className="w-full overflow-hidden rounded-xl border border-amber-400/30 bg-[#040812]/95 px-4 py-2.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.75)]"
                        >
                          <div className="arduino-marquee-hero-track text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap">
                            <span className="arduino-led-colored pr-16">
                              {welcomeMarqueeText}
                            </span>
                            <span aria-hidden="true" className="arduino-led-colored pr-16">
                              {welcomeMarqueeText}
                            </span>
                          </div>
                        </div>

                        <div
                          data-testid="launcher-sub-marquee"
                          aria-label={subMarqueeText}
                          className="w-full overflow-hidden py-0.5"
                        >
                          <div className="arduino-marquee-track text-xs font-semibold text-amber-200 whitespace-nowrap">
                            <span className="pr-16">{subMarqueeText}</span>
                            <span aria-hidden="true" className="pr-16">{subMarqueeText}</span>
                          </div>
                        </div>
                      </div>

                      {/* Pengumuman Pengembang + Countdown */}
                      {studioConfig.announcementEnabled &&
                        (studioConfig.announcementText.trim() ||
                          (studioConfig.announcementCountdownEnabled &&
                            Boolean(sanitizeCountdownTargetAt(studioConfig.announcementCountdownTargetAt)))) && (
                        <div
                          data-testid="portal-announcement-banner"
                          role="status"
                          className="rounded-2xl border border-amber-400/45 bg-amber-950/65 px-4 py-3.5 flex items-start gap-3 text-amber-50 shadow-md"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 mt-0.5">
                            <Megaphone className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                              Pengumuman Pengembang
                            </p>
                            {studioConfig.announcementText.trim() && (
                              <p className="text-xs sm:text-sm font-semibold leading-relaxed text-white mt-0.5">
                                {studioConfig.announcementText}
                              </p>
                            )}
                            {studioConfig.announcementCountdownEnabled &&
                              Boolean(sanitizeCountdownTargetAt(studioConfig.announcementCountdownTargetAt)) && (
                              <div className="mt-2.5">
                                <ArduinoCountdownDisplay
                                  targetAt={studioConfig.announcementCountdownTargetAt}
                                  label={studioConfig.announcementCountdownLabel}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Active Visitor / Role Context Line */}
                      <div
                        data-testid="launcher-active-user-bar"
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#0b1324]/90 px-4 py-2.5 text-xs sm:text-sm text-slate-300"
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <User className="w-3.5 h-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                          <span className="truncate">
                            Masuk sebagai:{' '}
                            <strong className="text-white">
                              {isNameReady ? trimmedStudentName : 'Mahasiswa/Pengunjung'}
                            </strong>
                            {studentMood && (
                              <>
                                <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span>
                                <span className="font-semibold text-amber-200">
                                  {CHECKIN_MOOD_LABELS[studentMood]}
                                </span>
                              </>
                            )}
                          </span>
                        </span>
                        <button
                          type="button"
                          data-testid="launcher-switch-role-btn"
                          onClick={onReturnToEntryGate}
                          className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Ganti Peran / Ubah Nama
                        </button>
                      </div>

                      {/* Menu Utama Portal (6 Bar Dinamis Mengikuti Organisasi Pengembang) */}
                      <nav
                        aria-label={`Navigasi Utama ${branding.appName}`}
                        data-testid="portal-launcher-bars"
                        className="fixed bottom-0 left-0 right-0 z-40 h-16 mobile-nav-theme-surface text-white shadow-[0_-6px_22px_rgba(15,23,42,0.45)] lg:static lg:w-full lg:h-[78px] lg:rounded-2xl lg:px-3 lg:border lg:border-white/20 lg:bg-[#0c1528]/94 lg:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)]"
                      >
                        <div className={`grid ${launcherDockGridClass} gap-0.5 sm:gap-1 h-full max-w-4xl mx-auto px-1`}>
                          {effectiveLauncherBars.map((bar) => {
                            const isSimulasi = bar.id === 'simulasi';
                            const isDokumen = bar.id === 'dokumen';
                            const isDrillbit = bar.id === 'drillbit';
                            const isModul = bar.id === 'modul';
                            const isKaril = bar.id === 'karil';

                            const badgeBgClass = isSimulasi
                              ? 'bg-gradient-to-br from-[#002868] via-[#2563EB] to-[#38BDF8] text-white'
                              : isDokumen
                                ? 'bg-gradient-to-br from-[#0F766E] via-[#06B6D4] to-[#10B981] text-white'
                                : isDrillbit
                                  ? 'bg-gradient-to-br from-[#003B8E] via-[#1D4ED8] to-[#EAB308] text-white'
                                  : isModul
                                    ? 'bg-gradient-to-br from-[#059669] via-[#10B981] to-[#FACC15] text-white'
                                    : isKaril
                                      ? 'bg-gradient-to-br from-[#1E3A8A] via-[#0284C7] to-[#F59E0B] text-white'
                                      : 'bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#F59E0B] text-white';

                            const BarIcon = isSimulasi
                              ? MonitorCheck
                              : isDokumen
                                ? Files
                                : isDrillbit
                                  ? FileSearch
                                  : isModul
                                    ? BookOpenCheck
                                    : isKaril
                                      ? BookMarked
                                      : ShieldCheck;

                            return (
                              <button
                                key={bar.id}
                                type="button"
                                data-testid={`launcher-bar-${bar.id}`}
                                title={bar.title}
                                aria-label={bar.title}
                                onClick={() => handleLauncherAction(bar.id)}
                                className="group relative min-h-[44px] h-full rounded-xl flex flex-col items-center justify-center gap-1 px-0.5 transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FACC15]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-amber-300 w-0 opacity-0 group-hover:w-8 group-hover:opacity-100 group-focus-visible:w-8 group-focus-visible:opacity-100 transition-all duration-200"
                                />
                                <span
                                  className={`w-7 h-6 sm:w-8 sm:h-7 lg:w-9 lg:h-8 rounded-lg flex items-center justify-center shrink-0 ring-1 ring-white/30 shadow-xs transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 ${badgeBgClass}`}
                                >
                                  <BarIcon className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px] lg:w-[18px] lg:h-[18px]" aria-hidden="true" />
                                </span>
                                <span className="text-[9.5px] sm:text-[10px] lg:text-xs leading-none whitespace-nowrap font-semibold text-white/95 group-hover:text-[#FEF08A]">
                                  {bar.shortLabel}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </nav>
                    </section>

                    {/* CHAPTER 2: RINGKASAN SUB-APLIKASI & FITUR KUSTOM */}
                    <section
                      id="remotion-ch-apps"
                      className="rounded-3xl border border-slate-700/80 bg-[#0b1324]/92 p-5 sm:p-7 space-y-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                            {Math.max(1, effectiveLauncherBars.filter((b) => b.id !== 'privasi').length)} Sub-Aplikasi Terpadu · Gratis untuk Mahasiswa UT
                          </p>
                          <h2 data-testid="summary-brand-title" className="font-display text-xl sm:text-2xl font-extrabold text-white">
                            {branding.appName}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                            Pilih langsung dari menu utama ({effectiveLauncherBars.map((b) => b.title).join(', ')}) atau buka navigator cepat untuk melompat ke sub-fitur spesifik.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <MorphingGlassButton
                            onClick={onOpenDeveloperProfile}
                            variant="blue-gold"
                            compact
                            leadingIcon={<UserRound className="w-4 h-4 shrink-0" aria-hidden="true" />}
                            label="Tentang Pengembang"
                          />
                          <MorphingGlassButton
                            onClick={() => setIsNestedNavOpen(true)}
                            variant="gold-blue"
                            compact
                            leadingIcon={<Menu className="w-4 h-4 shrink-0" aria-hidden="true" />}
                            label="Buka Navigator"
                          />
                        </div>
                      </div>

                      {enabledCustomFeatures.length > 0 && (
                        <div
                          data-testid="custom-features-section"
                          aria-label="Fitur Tambahan Pengembang"
                          className="pt-4 border-t border-slate-800 space-y-3"
                        >
                          <h3 className="text-sm font-extrabold text-amber-200 inline-flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
                            <span>Fitur Tambahan Pengembang ({enabledCustomFeatures.length})</span>
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {enabledCustomFeatures.map((feat) => {
                              const topBarBg =
                                feat.accentColor === 'emerald'
                                  ? 'bg-emerald-500'
                                  : feat.accentColor === 'amber'
                                    ? 'bg-amber-400'
                                    : feat.accentColor === 'indigo'
                                      ? 'bg-indigo-500'
                                      : feat.accentColor === 'rose'
                                        ? 'bg-rose-500'
                                        : 'bg-sky-500';

                              if (feat.actionType === 'external-link' && isSafeHttpUrl(feat.actionValue)) {
                                return (
                                  <a
                                    key={feat.id}
                                    href={feat.actionValue}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid={`custom-feature-card-${feat.id}`}
                                    className="group bg-slate-900/95 rounded-2xl border border-slate-700 hover:border-amber-400/60 overflow-hidden flex flex-col justify-between transition-all"
                                  >
                                    <div>
                                      <div className={`h-1.5 w-full ${topBarBg}`} />
                                      <div className="p-4 space-y-1">
                                        <p className="text-[11px] font-bold uppercase tracking-wide text-amber-300">
                                          {feat.shortLabel}
                                          {feat.badgeText ? ` · ${feat.badgeText}` : ''}
                                        </p>
                                        <h4 className="text-base font-extrabold text-white leading-snug">
                                          {feat.title}
                                        </h4>
                                        <p className="text-xs text-slate-300 leading-relaxed">
                                          {feat.description}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-amber-300">
                                      <span>Buka Tautan</span>
                                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                    </div>
                                  </a>
                                );
                              }

                              return (
                                <button
                                  key={feat.id}
                                  type="button"
                                  data-testid={`custom-feature-card-${feat.id}`}
                                  onClick={() => {
                                    if (feat.actionType === 'internal-shortcut') {
                                      executeInternalShortcut(feat.actionValue);
                                    } else {
                                      setActiveCustomFeature(feat);
                                    }
                                  }}
                                  className="group bg-slate-900/95 rounded-2xl border border-slate-700 hover:border-amber-400/60 overflow-hidden text-left flex flex-col justify-between transition-all cursor-pointer"
                                >
                                  <div>
                                    <div className={`h-1.5 w-full ${topBarBg}`} />
                                    <div className="p-4 space-y-1">
                                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber-300">
                                        {feat.shortLabel}
                                        {feat.badgeText ? ` · ${feat.badgeText}` : ''}
                                      </p>
                                      <h4 className="text-base font-extrabold text-white leading-snug">
                                        {feat.title}
                                      </h4>
                                      <p className="text-xs text-slate-300 leading-relaxed">
                                        {feat.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-amber-300">
                                    <span>
                                      {feat.actionType === 'internal-shortcut' ? 'Buka Pintasan' : 'Baca Panduan'}
                                    </span>
                                    <ArrowLeft className="w-3.5 h-3.5 rotate-180" aria-hidden="true" />
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </section>

                    {/* CHAPTER 3: SATU PORTAL, TIGA PERAN (REMOTION ROLE SHOWCASE) */}
                    <section id="remotion-ch-roles" className="space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                          Satu portal, tiga peran.
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                          Dirancang untuk perjalanan kuliahmu.
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                          Dari persiapan Ujian Online hingga penyusunan tugas Karil dan perangkat ajar PGSD, setiap kebutuhan berada di jalur yang rapi.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <button
                          type="button"
                          onClick={() => handleOpenApp('simulasi', 'beranda')}
                          className="rounded-2xl border border-slate-700/80 bg-[#0b1324]/92 p-4 text-left space-y-2 hover:border-amber-400/60 transition-colors cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/35 text-sky-300 flex items-center justify-center">
                            <GraduationCap className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <h3 className="text-sm font-extrabold text-white">Mahasiswa UT</h3>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Latihan 50 soal HOTS teracak, kalkulator bobot nilai &amp; tes sumatif per modul.
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenApp('modul')}
                          className="rounded-2xl border border-slate-700/80 bg-[#0b1324]/92 p-4 text-left space-y-2 hover:border-amber-400/60 transition-colors cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 flex items-center justify-center">
                            <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <h3 className="text-sm font-extrabold text-white">Calon Guru PGSD</h3>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Generator Modul Ajar Kurikulum Merdeka siap unduh tanpa format berantakan.
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenApp('drillbit')}
                          className="rounded-2xl border border-slate-700/80 bg-[#0b1324]/92 p-4 text-left space-y-2 hover:border-amber-400/60 transition-colors cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-lg bg-amber-400/15 border border-amber-400/35 text-amber-300 flex items-center justify-center">
                            <FileSearch className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <h3 className="text-sm font-extrabold text-white">Peneliti &amp; Karil</h3>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Pra-cek kemiripan Drillbit, penyusun sitasi APA 7 &amp; konversi dokumen lokal.
                          </p>
                        </button>
                      </div>
                    </section>

                    {/* CHAPTER 4: RADAR JANGKAUAN & PALET SUASANA 3D */}
                    <section
                      id="remotion-ch-radar"
                      className="rounded-3xl border border-amber-400/30 bg-[#0b1324]/92 p-5 sm:p-7 space-y-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                          Jangkauan &amp; Keunggulan Lokal
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                          Cepat, aman, &amp; langsung di perangkatmu.
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          Pemrosesan berkas dokumen dan simulasi berjalan langsung di browser tanpa mengunggah dokumen pribadimu ke pihak luar.
                        </p>
                      </div>

                      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/85 divide-y divide-slate-800 text-xs sm:text-sm">
                        <div className="px-4 py-3 flex items-center justify-between gap-4">
                          <span className="text-slate-300 font-semibold">Bank Soal Lintas Prodi</span>
                          <span className="font-mono-tabular font-extrabold text-amber-300">84 Mata Kuliah</span>
                        </div>
                        <div className="px-4 py-3 flex items-center justify-between gap-4">
                          <span className="text-slate-300 font-semibold">Utilitas Dokumen &amp; PDF Offline</span>
                          <span className="font-mono-tabular font-extrabold text-emerald-300">Gratis · Tanpa Batas</span>
                        </div>
                        <div className="px-4 py-3 flex items-center justify-between gap-4">
                          <span className="text-slate-300 font-semibold">Akses Mahasiswa UT Seluruh Daerah</span>
                          <span className="font-mono-tabular font-extrabold text-sky-300">24/7 Web &amp; PWA</span>
                        </div>
                      </div>

                      {/* Panel Ubah Warna mengubah tema UI sekaligus atmosfer pencahayaan 3D */}
                      <div className="pt-1">
                        <PaletteSwitcher activePalette={activePalette} onSelectPalette={onSelectPalette} />
                      </div>
                    </section>

                    {/* CHAPTER 5: FAQ & PASANG APLIKASI */}
                    <section id="remotion-ch-faq" className="space-y-4 pb-6">
                      <h2 className="font-display text-2xl font-extrabold text-white">
                        Yang sering ditanyakan
                      </h2>
                      <div className="space-y-2.5">
                        {[
                          {
                            q: 'Apakah semua fitur Simulasi UO dan Alat Dokumen benar-benar gratis?',
                            a: 'Ya, seluruh sub-aplikasi di platform Mr. T Official Apps dapat digunakan gratis tanpa biaya langganan untuk mendukung belajar mahasiswa UT.',
                          },
                          {
                            q: 'Apakah berkas Word/PDF dan naskah Pra-Cek Drillbit diunggah ke server?',
                            a: 'Tidak. Konversi Word/PDF, kompresi dokumen, dan analisis Pra-Cek Drillbit diproses langsung di perangkat Anda.',
                          },
                          {
                            q: 'Bagaimana cara memakai aplikasi saat sinyal kurang stabil?',
                            a: 'Anda dapat menekan tombol Pasang Aplikasi (PWA) di bilah atas agar aplikasi tersimpan di layar utama HP atau laptop dan tetap ringan saat dibuka kembali.',
                          },
                        ].map((item, idx) => {
                          const isOpen = openFaqIdx === idx;
                          return (
                            <div
                              key={item.q}
                              className="rounded-2xl border border-slate-700/80 bg-[#0b1324]/92 overflow-hidden"
                            >
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                                className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white hover:bg-white/5 transition-colors cursor-pointer"
                              >
                                <span>{item.q}</span>
                                <ChevronDown
                                  className={`w-4 h-4 shrink-0 text-amber-300 transition-transform duration-200 ${
                                    isOpen ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                              {isOpen && (
                                <div className="px-4 pb-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-2.5">
                                  {item.a}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>

                  {/* Right Column: Sticky Synchronized Remotion Phone Preview */}
                  <aside className="lg:col-span-5 lg:sticky lg:top-24 pt-2 lg:pt-4">
                    <RemotionPhoneShowcase
                      activeChapter={activeSceneChapter}
                      activeAppCount={Math.max(1, effectiveLauncherBars.filter((b) => b.id !== 'privasi').length)}
                      studentName={isNameReady ? trimmedStudentName : ''}
                      brandName={branding.appName}
                      onLaunchApp={(app) => handleOpenApp(app, 'beranda')}
                      onSelectChapter={handleJumpToChapter}
                    />
                  </aside>
                </div>
              </div>
            </main>
          )}

          {/* STANDALONE BAR APPS: ALAT DOKUMEN, PRA-CEK DRILLBIT, MODUL AJAR PGSD & KARIL UT */}
          {(activeApp === 'dokumen' || activeApp === 'drillbit' || activeApp === 'modul' || activeApp === 'karil') && (
            <main className="flex-1">
              <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xs">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    data-testid="app-back-to-launcher"
                    onClick={() => handleOpenApp('launcher')}
                    className="px-3.5 py-2 rounded-xl border border-blue-200 bg-[#EFF6FF] hover:bg-blue-100 text-xs font-bold text-[#003B8E] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Kembali ke Halaman Awal</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                    {(!isFeatureDisabled(studioConfig, 'app:simulasi')) && (
                      <button
                        type="button"
                        onClick={() => handleOpenApp('simulasi', 'beranda')}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Simulasi UO
                      </button>
                    )}
                    {(!isFeatureDisabled(studioConfig, 'app:dokumen') || activeApp === 'dokumen') && (
                      <button
                        type="button"
                        onClick={() => handleOpenApp('dokumen')}
                        className={`px-3 py-1.5 rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                          activeApp === 'dokumen'
                            ? 'bg-[#0E7490] border-[#0E7490] text-white'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Alat Dokumen
                      </button>
                    )}
                    {(!isFeatureDisabled(studioConfig, 'app:drillbit') || activeApp === 'drillbit') && (
                      <button
                        type="button"
                        onClick={() => handleOpenApp('drillbit')}
                        className={`px-3 py-1.5 rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                          activeApp === 'drillbit'
                            ? 'bg-gradient-to-r from-[#003B8E] to-[#CA8A04] border-[#003B8E] text-white'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Pra-Cek Drillbit
                      </button>
                    )}
                    {(!isFeatureDisabled(studioConfig, 'app:modul') || activeApp === 'modul') && (
                      <button
                        type="button"
                        onClick={() => handleOpenApp('modul')}
                        className={`px-3 py-1.5 rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                          activeApp === 'modul'
                            ? 'bg-gradient-to-r from-[#059669] to-[#D97706] border-[#059669] text-white'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Modul Ajar PGSD
                      </button>
                    )}
                    {(!isFeatureDisabled(studioConfig, 'app:karil') || activeApp === 'karil') && (
                      <button
                        type="button"
                        onClick={() => handleOpenApp('karil')}
                        className={`px-3 py-1.5 rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                          activeApp === 'karil'
                            ? 'bg-[#003B8E] border-[#003B8E] text-white'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Karil &amp; Sitasi UT
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsPrivacyOpen(true)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Kebijakan Privasi
                    </button>
                  </div>
                </div>
              </div>

              {activeApp === 'dokumen' ? (
                <DocumentToolsApp
                  selectedToolId={activeDocTool}
                  onToolChange={setActiveDocTool}
                  disabledToolIds={disabledIds}
                />
              ) : activeApp === 'drillbit' ? (
                <DrillbitCheckerApp
                  studentName={studentName}
                  activeProdi={activeProdi}
                  activeSubTab={activeDrillbitTab}
                  onSubTabChange={setActiveDrillbitTab}
                  externalDraftText={drillbitPrefillText}
                  draftNonce={drillbitPrefillNonce}
                />
              ) : activeApp === 'karil' ? (
                <KarilCitationApp
                  studentName={studentName}
                  activeProdi={activeProdi}
                  activeSubTab={activeKarilTab}
                  onSubTabChange={setActiveKarilTab}
                  onSendDraftToDrillbit={handleSendKarilToDrillbit}
                />
              ) : (
                <ModulAjarGeneratorApp
                  studentName={studentName}
                  initialPreviewTab={activeModulTab}
                  onPreviewTabChange={setActiveModulTab}
                />
              )}
            </main>
          )}

          {/* SIMULASI UJIAN ONLINE: HALAMAN SIMULASI UTUH SEPERTI ASLINYA */}
          {activeApp === 'simulasi' && (
            <main id="beranda" className="flex-1">
            {/* PANEL 1: BERANDA & IDENTITAS */}
            {activePanel === 'beranda' && (
              <motion.div
                key="panel-beranda"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {/* Hero Banner (Kiri) + Panel Khusus Terpadu (Kanan) */}
                <section
                  className="relative overflow-hidden bg-[#070c17] text-white border-b-4 transition-colors"
                  style={{
                    borderColor: 'var(--theme-accent)',
                  }}
                >
                  <BlenderCampus3DScene
                    mode="welcome"
                    paletteId={activePalette}
                    className="absolute inset-0 z-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-[1]"
                    style={{
                      background:
                        'linear-gradient(100deg, rgba(7, 12, 23, 0.88) 0%, rgba(7, 12, 23, 0.62) 60%, rgba(7, 12, 23, 0.78) 100%)',
                    }}
                  />
                  <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-7">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="lg:col-span-5 space-y-3.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={branding.logoSrc}
                            alt={`Logo ${branding.fullTitle}`}
                            onError={(e) => {
                              if (e.currentTarget.src !== appEmblemLogo) {
                                e.currentTarget.src = appEmblemLogo;
                              }
                            }}
                            className="w-12 h-12 rounded-xl object-contain drop-shadow-md shrink-0"
                          />
                          <div
                            data-testid="hero-arduino-marquee"
                            aria-label="Selamat Datang di Aplikasi Simulasi Ujian Online (UO) · by: Mr. T"
                            className="flex-1 min-w-0 overflow-hidden rounded-xl border border-white/25 bg-slate-950/85 px-3.5 py-2.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]"
                          >
                            <h1 className="sr-only">
                              Selamat Datang di Aplikasi Simulasi Ujian Online (UO) by: Mr. T
                            </h1>
                            <div className="arduino-marquee-hero-track text-sm sm:text-base font-extrabold tracking-wide whitespace-nowrap">
                              <span className="arduino-led-colored pr-12">
                                Selamat Datang di Aplikasi Simulasi Ujian Online (UO) · by: Mr. T
                              </span>
                              <span aria-hidden="true" className="arduino-led-colored pr-12">
                                Selamat Datang di Aplikasi Simulasi Ujian Online (UO) · by: Mr. T
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-white/95 text-sm sm:text-base leading-relaxed">
                          Latihan Ujian Online (UO) interaktif berbasis{' '}
                          <RoughHighlight type="underline" color="#FACC15" strokeWidth={2.5} padding={2}>
                            Buku Materi Pokok (BMP)
                          </RoughHighlight>{' '}
                          Universitas Terbuka (UT)
                        </p>

                        <div className="flex flex-col gap-y-2 pt-0.5 text-xs sm:text-sm text-white/90">
                          <span className="inline-flex items-center gap-1.5">
                            <FileText
                              className="w-4 h-4 shrink-0"
                              style={{ color: 'var(--theme-accent)' }}
                              aria-hidden="true"
                            />
                            Soal HOTS
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MonitorCheck
                              className="w-4 h-4 shrink-0"
                              style={{ color: 'var(--theme-accent)' }}
                              aria-hidden="true"
                            />
                            Mirip &amp; Sesuai dengan Soal Ujian Online di UT
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0"
                              style={{ color: 'var(--theme-accent)' }}
                              aria-hidden="true"
                            />
                            Koreksi &amp; Pembahasan Langsung
                          </span>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: 0.05, ease: 'easeOut' }}
                        className="lg:col-span-7 flex"
                      >
                        <HeroControlPanel
                          activeTab={activeHeroTab}
                          onTabChange={setActiveHeroTab}
                          onOpenPrivacy={() => setIsPrivacyOpen(true)}
                          onOpenDeveloperDashboard={onOpenDeveloperDashboard}
                          onOpenDeveloperProfile={onOpenDeveloperProfile}
                        />
                      </motion.div>
                    </div>
                  </div>
                </section>

                {/* Compact Simulasi UO Panel Shortcuts & Palette Strip */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
                    <motion.button
                      type="button"
                      onClick={() => handleSelectPanel('matkul')}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.16 }}
                      className="group morph-glass-card text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]"
                    >
                      <span aria-hidden="true" className="morph-glass-card-shine" />
                      <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-[#003B8E] via-[#1D4ED8] to-[#FACC15]" />
                      <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#003B8E]">
                            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Panel Mata Kuliah</span>
                          </div>
                          <h2 className="text-base font-extrabold text-slate-900">
                            84 Mata Kuliah Lintas Prodi
                          </h2>
                          <p className="text-xs text-slate-700 leading-relaxed prose-justify">
                            Pilih PGSD, PAI, atau Kearsipan, tentukan semester, lalu mulai simulasi 50 soal HOTS atau praktik Tutor.
                          </p>
                        </div>
                        <MorphingGlassButton
                          as="div"
                          compact
                          variant="blue-gold"
                          label="Buka Mata Kuliah"
                        />
                      </div>
                    </motion.button>

                    {!isFeatureDisabled(studioConfig, 'panel:sumatif') && (
                      <motion.button
                        type="button"
                        data-testid="shortcut-card-sumatif"
                        onClick={() => handleSelectPanel('sumatif')}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.16 }}
                        className="group morph-glass-card text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                      >
                        <span aria-hidden="true" className="morph-glass-card-shine" />
                        <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#10B981]" />
                        <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0369A1]">
                              <ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Panel Tes Sumatif BMP</span>
                            </div>
                            <h2 className="text-base font-extrabold text-slate-900">
                              Latihan Ringkas per Modul
                            </h2>
                            <p className="text-xs text-slate-700 leading-relaxed prose-justify">
                              Uji pemahaman per modul BMP sesuai kode mata kuliah dengan soal lebih singkat (A–D) dan pembahasan langsung.
                            </p>
                          </div>
                          <MorphingGlassButton
                            as="div"
                            compact
                            variant="blue-gold"
                            label="Buka Tes Sumatif"
                          />
                        </div>
                      </motion.button>
                    )}

                    {!isFeatureDisabled(studioConfig, 'panel:refleksi') && (
                      <motion.button
                        type="button"
                        onClick={() => handleSelectPanel('refleksi')}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.16 }}
                        className="group morph-glass-card text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]"
                      >
                        <span aria-hidden="true" className="morph-glass-card-shine" />
                        <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-[#1D4ED8] via-[#0F766E] to-[#FACC15]" />
                        <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#003B8E]">
                              <MessageSquareHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Panel Refleksi &amp; Rating</span>
                            </div>
                            <h2 className="text-base font-extrabold text-slate-900">
                              Evaluasi Diri &amp; Masukan
                            </h2>
                            <p className="text-xs text-slate-700 leading-relaxed prose-justify">
                              Catat modul yang perlu diperdalam dan kirim rating bintang langsung ke pengembang secara real-time.
                            </p>
                          </div>
                          <MorphingGlassButton
                            as="div"
                            compact
                            variant="blue-gold"
                            label="Buka Refleksi"
                          />
                        </div>
                      </motion.button>
                    )}

                    {!isFeatureDisabled(studioConfig, 'panel:panduan') && (
                      <motion.button
                        type="button"
                        onClick={() => handleSelectPanel('panduan')}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.16 }}
                        className="group morph-glass-card text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]"
                      >
                        <span aria-hidden="true" className="morph-glass-card-shine" />
                        <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-[#CA8A04] via-[#1D4ED8] to-[#003B8E]" />
                        <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#003B8E]">
                              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Panel Bobot &amp; Ketentuan</span>
                            </div>
                            <h2 className="text-base font-extrabold text-slate-900">
                              Kalkulator, Rumus &amp; Aturan
                            </h2>
                            <p className="text-xs text-slate-700 leading-relaxed prose-justify">
                              Simulasikan nilai tutorial &amp; UAS secara interaktif serta pelajari skema bobot dan ketentuan simulasi UO.
                            </p>
                          </div>
                          <MorphingGlassButton
                            as="div"
                            compact
                            variant="gold-blue"
                            label="Buka Bobot Nilai"
                          />
                        </div>
                      </motion.button>
                    )}
                  </div>

                  <PaletteSwitcher activePalette={activePalette} onSelectPalette={onSelectPalette} />
                </section>
              </motion.div>
            )}

            {/* PANEL 2: PROGRAM STUDI & MATA KULIAH */}
            {activePanel === 'matkul' && (
              <motion.section
                key="panel-matkul"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                id="mata-kuliah"
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8"
              >
                {/* Compact Student Name Readiness Strip */}
                <div
                  className={`mb-5 rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
                    isNameReady
                      ? 'panel-theme-card'
                      : 'bg-gradient-to-r from-[#FFFBEB] to-[#FEF3C7] border-amber-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 text-xs sm:text-sm">
                    <User
                      className="w-4 h-4 shrink-0"
                      style={{ color: isNameReady ? 'var(--theme-secondary)' : '#B45309' }}
                      aria-hidden="true"
                    />
                    {isNameReady ? (
                      <span className="text-slate-700 truncate">
                        Peserta aktif: <strong className="text-slate-900">{trimmedStudentName}</strong>
                      </span>
                    ) : (
                      <span className="text-amber-900 font-medium">
                        Nama Mahasiswa diisi melalui layar Masuk Sebagai sebelum ujian.
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onReturnToEntryGate}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--theme-tint-bg)',
                      borderColor: 'var(--theme-tint-border)',
                      color: 'var(--theme-primary)',
                    }}
                  >
                    {isNameReady ? 'Ganti Nama / Peran' : 'Isi Nama di Awal'}
                  </button>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                  <div>
                    <p
                      className="text-xs font-bold tracking-wider uppercase mb-1"
                      style={{ color: 'var(--theme-secondary)' }}
                    >
                      {activeProdiMeta && currentSemesterMeta
                        ? `Prodi ${activeProdiMeta.shortName} · ${currentSemesterMeta.label} · ${currentSemesterMeta.summary}`
                        : activeProdiMeta
                        ? `Prodi ${activeProdiMeta.shortName} · ${activeProdiMeta.semesterRangeLabel} · Pilih Semester`
                        : 'Katalog Simulasi UO · PGSD · PAI · Kearsipan'}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      Pilih{' '}
                      <RoughHighlight type="underline" color="#0F766E" strokeWidth={2.5} padding={2}>
                        Program Studi &amp; Mata Kuliah
                      </RoughHighlight>
                    </h1>
                  </div>
                  <p className="text-sm text-slate-600 max-w-md leading-relaxed prose-justify">
                    {!activeProdi
                      ? 'Langkah 1: Pilih Program Studi terlebih dahulu untuk melihat daftar semester.'
                      : !activeSemester
                      ? 'Langkah 2: Pilih semester untuk menampilkan daftar mata kuliahnya.'
                      : 'Klik salah satu panel mata kuliah untuk membuka portal ujian 50 soal atau panduan praktik 100% Tutor.'}
                  </p>
                </div>

                <div className="mb-5">
                  <PaletteSwitcher activePalette={activePalette} onSelectPalette={onSelectPalette} />
                </div>

                {/* Program Studi Switcher */}
                <div
                  role="group"
                  aria-label="Pilih Program Studi"
                  className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4"
                >
                  {PRODI_LIST.map((prodi, index) => {
                    const isSelected = prodi.id === activeProdi;
                    return (
                      <motion.button
                        key={prodi.id}
                        type="button"
                        data-testid={`prodi-tab-${prodi.id}`}
                        aria-pressed={isSelected}
                        onClick={() => onSelectProdi(prodi.id)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.04, ease: 'easeOut' }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.99 }}
                        className={`text-left px-4 py-3.5 rounded-xl border-2 transition-colors cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                          isSelected
                            ? 'text-white shadow-md'
                            : PRODI_REST_CARDS[prodi.id]
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: 'var(--theme-secondary)',
                                borderColor: 'var(--theme-accent)',
                              }
                            : undefined
                        }
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-black/15 border-white/25'
                                : PRODI_REST_ACCENTS[prodi.id]
                            }`}
                            style={isSelected ? { color: 'var(--theme-accent)' } : undefined}
                          >
                            <GraduationCap className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm sm:text-[15px] font-extrabold tracking-tight leading-snug">
                              {prodi.fullName}
                            </p>
                            <p
                              className={`text-xs mt-0.5 ${
                                isSelected ? 'text-white/85' : 'text-slate-500'
                              }`}
                            >
                              {prodi.semesterRangeLabel} · {prodi.courseSummary}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`font-mono-tabular text-xs font-extrabold px-2.5 py-1 rounded shrink-0 whitespace-nowrap ${
                            isSelected ? '' : 'bg-slate-100 text-slate-700'
                          }`}
                          style={
                            isSelected
                              ? {
                                  backgroundColor: 'var(--theme-accent)',
                                  color: 'var(--theme-accent-text)',
                                }
                              : undefined
                          }
                        >
                          {prodi.shortName}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {!activeProdi ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    data-testid="prompt-select-prodi"
                    className="panel-theme-card rounded-xl border border-dashed px-5 py-7 text-center text-sm text-slate-700"
                  >
                    <LottieIllustration
                      animationData={academicSparkAnim}
                      className="w-12 h-12 mx-auto mb-2"
                    />
                    Klik salah satu <strong className="text-slate-900">Program Studi</strong> di atas untuk memilih semester dan menampilkan mata kuliah.
                  </motion.div>
                ) : (
                  <>
                    {/* Semester Tabs */}
                    <div
                      role="group"
                      aria-label="Pilih Semester"
                      className={`grid gap-2.5 mb-5 ${
                        prodiSemesters.length === 1
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : prodiSemesters.length === 8
                          ? 'grid-cols-2 sm:grid-cols-4'
                          : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
                      }`}
                    >
                      {prodiSemesters.map((item, index) => {
                        const isActive = item.semester === activeSemester;
                        const count = getCoursesByProdiAndSemester(activeProdi, item.semester).length;
                        return (
                          <motion.button
                            key={`${activeProdi}-${item.semester}`}
                            type="button"
                            data-testid={`semester-tab-${item.semester}`}
                            aria-pressed={isActive}
                            onClick={() => onSelectSemester(item.semester)}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.18,
                              delay: Math.min(index * 0.03, 0.2),
                              ease: 'easeOut',
                            }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.99 }}
                            className={`text-left px-3.5 py-3 rounded-lg border-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                              isActive
                                ? 'text-white shadow-md'
                                : 'panel-theme-card text-slate-800 hover:brightness-97'
                            }`}
                            style={
                              isActive
                                ? {
                                    backgroundColor: 'var(--theme-header-main)',
                                    borderColor: 'var(--theme-accent)',
                                  }
                                : undefined
                            }
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-extrabold tracking-tight whitespace-nowrap shrink-0">
                                {item.label}
                              </span>
                              <span
                                className="font-mono-tabular text-xs font-bold whitespace-nowrap shrink-0"
                                style={{
                                  color: isActive ? 'var(--theme-accent)' : 'var(--theme-primary)',
                                }}
                              >
                                {count} MK
                              </span>
                            </div>
                            <p
                              className={`text-[11px] leading-snug mt-1 ${
                                isActive ? 'text-white/80' : 'text-slate-500'
                              }`}
                            >
                              {item.summary.replace(/^\d+\sMK\s*\(/, '').replace(/\)$/, '')}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>

                    {!activeSemester ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        data-testid="prompt-select-semester"
                        className="panel-theme-card rounded-xl border border-dashed px-5 py-7 text-center text-sm text-slate-700"
                      >
                        <LottieIllustration
                          animationData={notesWriteAnim}
                          className="w-12 h-12 mx-auto mb-2"
                        />
                        Pilih salah satu <strong className="text-slate-900">Semester</strong> di atas untuk menampilkan daftar mata kuliah Prodi{' '}
                        {activeProdiMeta?.shortName}.
                      </motion.div>
                    ) : (
                      <div data-testid="course-cards-grid">
                        {/* Clean Unboxed Color Category Key */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-xs text-slate-700">
                          <span className="font-bold text-slate-600">Kategori Bobot:</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#003B8E]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#003B8E]" aria-hidden="true" />
                            TTM (50/50)
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#0F766E]" aria-hidden="true" />
                            Tuton (30/70)
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4338CA]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#4338CA]" aria-hidden="true" />
                            Berpraktik (60/40)
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#92400E]">
                            <span className="w-2.5 h-2.5 rounded-xs bg-[#B45309]" aria-hidden="true" />
                            Praktik Murni (100% Tutor)
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {visibleCourses.map((course, index) => {
                            const theme = CATEGORY_THEMES[course.category];
                            const componentShort = getComponentShort(course);
                            const isPurePracticum = course.examWeight === 0;
                            const examLabel = course.category === 'Berpraktik' ? 'Ujian' : 'UAS';

                            return (
                              <motion.article
                                key={course.code}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.22,
                                  delay: Math.min(index * 0.04, 0.24),
                                  ease: 'easeOut',
                                }}
                                whileHover={{ y: -4 }}
                                className={`rounded-xl border overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md ${theme.cardSurface}`}
                              >
                                <div>
                                  <div className={`h-1.5 w-full ${theme.topBar}`} />
                                  <div className="p-5 sm:p-6 pb-0">
                                    <div className="flex items-center justify-between gap-3 mb-2.5 text-xs">
                                      <span
                                        className={`font-mono-tabular text-sm font-bold tracking-tight ${theme.codeColor}`}
                                      >
                                        {course.code}
                                      </span>
                                      <span className="font-semibold text-slate-500">
                                        {theme.heading}
                                      </span>
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-2">
                                      {course.title}
                                    </h3>

                                    <p className="text-sm text-slate-600 leading-relaxed prose-justify mb-5">
                                      {course.description}
                                    </p>
                                  </div>
                                </div>

                                <div className="p-5 sm:p-6 pt-4 border-t border-slate-300/45 space-y-4">
                                  {isPurePracticum ? (
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700 tabular-nums">
                                      <span>{course.moduleSummary}</span>
                                      <span aria-hidden="true">·</span>
                                      <span className="inline-flex items-center gap-1 font-bold text-[#92400E]">
                                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                                        Tanpa Ujian / UAS
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span className={`font-bold ${theme.weightTextClass}`}>
                                        100% Nilai Praktik Tutor
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 tabular-nums">
                                      <span>{course.moduleSummary}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{course.questionCount} Soal A–E</span>
                                      <span aria-hidden="true">·</span>
                                      <span className="inline-flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                                        {course.durationMinutes} Menit
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span className={`font-bold ${theme.weightTextClass}`}>
                                        Bobot {course.practiceOrTtmWeight}% {componentShort} +{' '}
                                        {course.examWeight}% {examLabel}
                                      </span>
                                    </div>
                                  )}

                                  <MorphingGlassButton
                                    onClick={() => handleCourseClick(course)}
                                    variant="blue-gold"
                                    compact
                                    label={
                                      isPurePracticum
                                        ? `Simulasi Praktik ${course.code}`
                                        : `Masuk Portal Ujian ${course.code}`
                                    }
                                  />
                                </div>
                              </motion.article>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </motion.section>
            )}

            {/* PANEL 2B: TES SUMATIF PER MODUL BMP */}
            {activePanel === 'sumatif' && (
              <TesSumatifPanel
                activeProdi={activeProdi}
                activeSemester={activeSemester}
                onStartFullExam={(code) => handleCourseClick(COURSES[code])}
              />
            )}

            {/* PANEL 3: REFLEKSI PESERTA & RATING PENGEMBANG */}
            {activePanel === 'refleksi' && (
              <motion.section
                key="panel-refleksi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                id="umpan-balik"
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p
                      className="text-xs font-bold tracking-wider uppercase mb-1"
                      style={{ color: 'var(--theme-secondary)' }}
                    >
                      Evaluasi Belajar &amp; Apresiasi Aplikasi
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      <RoughHighlight type="underline" color="#0F766E" strokeWidth={2.5} padding={2}>
                        Refleksi Peserta
                      </RoughHighlight>{' '}
                      &amp; Rating untuk Pengembang
                    </h1>
                    <p className="text-sm text-slate-600 max-w-2xl mt-1.5 leading-relaxed prose-justify">
                      Catat perkembangan belajar Anda setelah simulasi dan berikan rating bintang serta saran peningkatan aplikasi kepada Mr. T secara real-time.
                    </p>
                  </div>
                  <LottieIllustration
                    animationData={notesWriteAnim}
                    className="w-12 h-12 shrink-0 hidden sm:block"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <ReflectionSection studentName={studentName} />
                  <DeveloperRatingSection
                    studentName={studentName}
                    activeProdi={activeProdi ?? 'PGSD'}
                  />
                </div>
              </motion.section>
            )}

            {/* PANEL 4: BOBOT PENILAIAN & KETENTUAN UMUM */}
            {activePanel === 'panduan' && (
              <motion.section
                key="panel-panduan"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                id="bobot-nilai"
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8"
              >
                <div className="mb-6">
                  <p
                    className="text-xs font-bold tracking-wider uppercase mb-1"
                    style={{ color: 'var(--theme-secondary)' }}
                  >
                    Kalkulator Akademik &amp; Tata Tertib
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    <RoughHighlight type="underline" color="#003B8E" strokeWidth={2.5} padding={2}>
                      Kalkulator Nilai Tutorial &amp; UAS
                    </RoughHighlight>{' '}
                    serta Ketentuan
                  </h1>
                </div>

                <GradeCalculatorCard
                  selectedScheme={calculatorScheme}
                  onSelectScheme={setCalculatorScheme}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  <div id="ketentuan" className="panel-theme-card rounded-xl border p-5 sm:p-6 surface-elevated flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold mb-3.5" style={{ color: 'var(--theme-primary)' }}>
                        Ketentuan Umum Simulasi UO
                      </h2>
                      <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                        <li className="flex items-start gap-2.5">
                          <span className="font-mono-tabular font-bold mt-0.5 shrink-0" style={{ color: 'var(--theme-secondary)' }}>
                            01.
                          </span>
                          <span className="prose-justify">
                            Isi Nama Mahasiswa pada kolom identitas di Beranda sebelum memilih mata kuliah (tanpa perlu memasukkan NIM).
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="font-mono-tabular font-bold mt-0.5 shrink-0" style={{ color: 'var(--theme-secondary)' }}>
                            02.
                          </span>
                          <span className="prose-justify">
                            Setiap mata kuliah ujian terdiri dari 50 butir soal HOTS pilihan ganda (A, B, C, D, E) dari seluruh modul BMP yang urutan soal serta opsinya diacak otomatis secara real-time di setiap sesi.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="font-mono-tabular font-bold mt-0.5 shrink-0" style={{ color: 'var(--theme-secondary)' }}>
                            03.
                          </span>
                          <span className="prose-justify">
                            Waktu pengerjaan masing-masing ujian adalah 90 menit dan skor ujian langsung keluar saat menekan panel &quot;Selesai Ujian&quot;.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="font-mono-tabular font-bold mt-0.5 shrink-0" style={{ color: 'var(--theme-secondary)' }}>
                            04.
                          </span>
                          <span className="prose-justify">
                            Untuk mata kuliah Praktik Murni (100% Nilai Tutor), portal menampilkan rincian rubrik penilaian Tutor dan kalkulator simulasi nilai praktik tanpa UO.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="morph-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <h2
                        className="text-xl font-bold flex items-center gap-2"
                        style={{ color: 'var(--theme-primary)' }}
                      >
                        <Info
                          className="w-5 h-5 shrink-0"
                          style={{ color: 'var(--theme-secondary)' }}
                          aria-hidden="true"
                        />
                        <span>Penafian (Disclaimer) &amp; Privasi Data</span>
                      </h2>
                      <div
                        className="p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm text-slate-700"
                        style={{
                          backgroundColor: 'var(--theme-tint-bg)',
                          borderColor: 'var(--theme-tint-border)',
                        }}
                      >
                        <p className="leading-relaxed prose-justify">
                          Platform Mr. T Official Apps (Simulasi UO Mandiri, Alat Dokumen &amp; PDF, serta Pra-Cek Drillbit UT) merupakan alat bantu belajar mandiri dan tidak berafiliasi resmi dengan Universitas Terbuka maupun pihak Drillbit resmi. Nama peserta ujian, jawaban, berkas dokumen yang diproses, serta naskah yang dicek hanya diproses secara lokal di perangkat Anda.
                        </p>
                        <p className="leading-relaxed prose-justify">
                          Khusus catatan refleksi serta rating &amp; masukan yang dikirim melalui formulir umpan balik akan diteruskan ke server Firebase aplikasi beserta waktu pengirimannya agar pengembang (Mr. T) dapat meninjaunya secara real-time.
                        </p>
                      </div>
                    </div>

                    <div className="max-w-xs">
                      <MorphingGlassButton
                        onClick={() => setIsPrivacyOpen(true)}
                        variant="gold-blue"
                        compact
                        leadingIcon={<ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        label="Baca Kebijakan Privasi"
                      />
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* PANEL 5: PROFIL & PANEL PENGEMBANG */}
            {activePanel === 'pengembang' && (
              <motion.section
                key="panel-pengembang"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8"
              >
                <div className="mb-6">
                  <p
                    className="text-xs font-bold tracking-wider uppercase mb-1"
                    style={{ color: 'var(--theme-secondary)' }}
                  >
                    Kreator Edukasi &amp; Administrasi Aplikasi
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Profil{' '}
                    <RoughHighlight type="underline" color="#0F766E" strokeWidth={2.5} padding={2}>
                      Pengembang (Mr. T)
                    </RoughHighlight>{' '}
                    &amp; Panel Real-Time
                  </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-7 bg-gradient-to-br from-[#EFF6FF] via-[#E8F0FF] to-[#E0E7FF] rounded-xl border border-indigo-200/90 p-5 sm:p-6 surface-elevated flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full border-2 border-indigo-200 overflow-hidden bg-white shrink-0 shadow-xs">
                          {!avatarFailed ? (
                            <img
                              src="/assets/aistudio/Tobing_0c962d7e.jpeg"
                              alt="Foto profil Tobing Silitonga (Mr. T)"
                              referrerPolicy="no-referrer"
                              onError={() => setAvatarFailed(true)}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div
                              className="w-full h-full flex items-center justify-center text-white text-base font-extrabold"
                              style={{ backgroundColor: 'var(--theme-primary)' }}
                            >
                              TS
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                            Tobing Silitonga (Mr. T)
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-700 mt-1">
                            Mahasiswa PGSD FKIP Universitas Terbuka · Satpam SMKN 1 Banyuasin III · Pengembang 4 Sub-Aplikasi Mr. T Official Apps
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            Banyuasin · 13 Mei 2002 · IG @silitonga_t13 · TikTok @mr.tobing_
                          </p>
                        </div>
                      </div>

                      <p className="font-display text-sm text-slate-800 leading-relaxed prose-justify italic border border-indigo-200/80 bg-white/75 rounded-lg px-4 py-3">
                        &ldquo;Istighfar untuk masa lalu, Hamdalah untuk masa kini, dan Basmalah untuk masa depan.&rdquo;
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                        <div className="rounded-lg border border-indigo-200/75 bg-white/70 p-3">
                          <p className="font-bold text-slate-900">4 Sub-Aplikasi Dikembangkan</p>
                          <p className="mt-0.5 text-slate-600">Simulasi Ujian Online (84 MK), Alat Dokumen &amp; PDF, Pra-Cek Drillbit UT, serta Pembuat Modul Ajar PGSD</p>
                        </div>
                        <div className="rounded-lg border border-indigo-200/75 bg-white/70 p-3">
                          <p className="font-bold text-slate-900">Pendidikan &amp; Pekerjaan</p>
                          <p className="mt-0.5 text-slate-600">UT (PGSD FKIP), SMAN 1 Banyuasin III · Satpam SMKN 1 Banyuasin III (2024 – Sekarang)</p>
                        </div>
                        <div className="rounded-lg border border-indigo-200/75 bg-white/70 p-3">
                          <p className="font-bold text-slate-900">Organisasi</p>
                          <p className="mt-0.5 text-slate-600">PSHT, IRMAS Taqwa Petaling, PC PMII Banyuasin, OSIS SMAN 1 Banyuasin III (2017–2019)</p>
                        </div>
                        <div className="rounded-lg border border-amber-200/80 bg-amber-50/75 p-3">
                          <p className="font-bold text-slate-900">Prestasi</p>
                          <p className="mt-0.5 text-slate-700">Juara 3 Pidato Bahasa Inggris (English Speech) Kategori SMP · Dies Natalis SMAN Plus 2 Banyuasin III (2015)</p>
                        </div>
                      </div>
                    </div>

                    <MorphingGlassButton
                      testId="panel-open-dev-profile-btn"
                      onClick={onOpenDeveloperProfile}
                      variant="blue-gold"
                      leadingIcon={<UserRound className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      label="Buka Profil & Bionarasi Lengkap"
                    />
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-5">
                    <div className="morph-glass-card rounded-3xl p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--theme-primary)' }}>
                          <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Akses Pengembang</span>
                        </div>
                        <h2 className="text-lg font-extrabold text-slate-900">
                          Panel Pemantauan Real-Time
                        </h2>
                        <p className="text-sm text-slate-700 leading-relaxed prose-justify">
                          Masuk dengan akun Google pengembang resmi untuk melihat arus refleksi belajar peserta dan statistik rating bintang secara real-time.
                        </p>
                      </div>

                      <MorphingGlassButton
                        testId="panel-open-dev-dashboard-btn"
                        onClick={onOpenDeveloperDashboard}
                        variant="gold-blue"
                        leadingIcon={<Lock className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        label="Masuk Panel Pengembang"
                      />
                    </div>

                    <div className="morph-glass-card rounded-3xl p-5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900">Kebijakan Privasi &amp; Data</p>
                        <p className="text-xs text-slate-700 mt-0.5 leading-relaxed prose-justify">
                          Rincian pemrosesan lokal Simulasi UO, Alat Dokumen, Pra-Cek Drillbit, Modul Ajar PGSD &amp; sinkronisasi refleksi.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPrivacyOpen(true)}
                        className="px-3.5 py-2 rounded-xl border border-amber-300 bg-white/85 hover:bg-white text-xs font-bold text-amber-950 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Baca Privasi
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}
            </main>
          )}

          <footer
            className={`relative z-10 text-white/85 pt-5 border-t transition-colors ${
              activeApp === 'simulasi' || activeApp === 'launcher' ? 'pb-22 lg:pb-6' : 'pb-6'
            } ${activeApp === 'launcher' ? 'bg-[#060a14]/95 border-white/15' : ''}`}
            style={
              activeApp === 'launcher'
                ? undefined
                : {
                    backgroundColor: 'var(--theme-header-main)',
                    borderColor: 'var(--theme-header-border)',
                  }
            }
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
                <p className="font-semibold text-white text-center sm:text-left">
                  {branding.appName} · Simulasi UO, Alat Dokumen, Drillbit UT, Modul Ajar &amp; Karil Sitasi
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={onOpenDeveloperProfile}
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold underline underline-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <UserRound className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tentang Pengembang</span>
                  </button>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenDeveloperDashboard}
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold underline underline-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Panel Pengembang</span>
                  </button>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPrivacyOpen(true)}
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold underline underline-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kebijakan Privasi</span>
                  </button>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <p
                    className="font-semibold whitespace-nowrap shrink-0"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    Guru Hebat Indonesia Kuat
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-xs text-white/75 border-t border-white/10 pt-2.5">
                <p className="text-center sm:text-left leading-relaxed">
                  Disclaimer: Platform {branding.appName} (Simulasi UO, Alat Dokumen, Pra-Cek Drillbit, Pembuat Modul Ajar PGSD, dan Asisten Karil &amp; Sitasi UT) merupakan aplikasi bantu belajar mandiri dan tidak berafiliasi resmi dengan Universitas Terbuka maupun layanan Drillbit resmi.
                </p>
                <p
                  data-testid="footer-copyright-notice"
                  className="text-center sm:text-right font-semibold text-white/95 whitespace-nowrap shrink-0"
                >
                  {formatCopyrightNotice(branding.appName)}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar (Inside Simulasi Ujian Online) */}
      {activeApp === 'simulasi' && (
        <MobileBottomTabs
          activePanel={activePanel}
          onSelectPanel={handleSelectPanel}
          onBackToLauncher={() => handleOpenApp('launcher')}
          disabledIds={disabledIds}
        />
      )}

      <NestedAppNavigator
        isOpen={isNestedNavOpen}
        onClose={handleCloseNestedNav}
        logoSrc={branding.logoSrc}
        brandName={branding.appName}
        brandSubtitle={branding.appSubtitle}
        activeApp={activeApp}
        activeSimulasiPanel={activePanel}
        activeDocTool={activeDocTool}
        activeDrillbitTab={activeDrillbitTab}
        activeModulTab={activeModulTab}
        activeKarilTab={activeKarilTab}
        studentName={studentName}
        onNavigateTarget={handleNestedNavigate}
        disabledIds={disabledIds}
        customFeatures={studioSnapshot.customFeatures}
        onSelectCustomFeature={setActiveCustomFeature}
        onExecuteInternalShortcut={executeInternalShortcut}
      />

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />

      <CustomFeatureReaderModal
        feature={activeCustomFeature}
        onClose={() => setActiveCustomFeature(null)}
      />
    </div>
  );
};
