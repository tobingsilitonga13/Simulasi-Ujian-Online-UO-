import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  FileSearch,
  Files,
  Home,
  LayoutGrid,
  ListChecks,
  Lock,
  MessageSquareHeart,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { ProdiId, SemesterNumber } from '../types/exam';
import {
  formatWorkspaceStatusSummary,
  SIMULASI_WORKSPACE_PANELS,
  WorkspacePanelId,
} from '../utils/workspaceNavigation';

const PANEL_ICONS: Record<WorkspacePanelId, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  beranda: Home,
  matkul: BookOpen,
  sumatif: ListChecks,
  dokumen: Files,
  drillbit: FileSearch,
  refleksi: MessageSquareHeart,
  panduan: ClipboardCheck,
  pengembang: UserRound,
};

interface PanelVisualStyle {
  badgeBgClass: string;
  activeGradientClass: string;
  activeBorderClass: string;
  activeIconTextClass: string;
  countClass: string;
}

const PANEL_VISUALS: Record<WorkspacePanelId, PanelVisualStyle> = {
  beranda: {
    badgeBgClass: 'bg-gradient-to-br from-[#003B8E] via-[#2563EB] to-[#38BDF8] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#003B8E] to-[#1D4ED8]',
    activeBorderClass: 'border-[#FACC15]/80',
    activeIconTextClass: 'text-[#003B8E]',
    countClass: 'text-[#FDE047]',
  },
  matkul: {
    badgeBgClass: 'bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#34D399] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#0F766E] to-[#059669]',
    activeBorderClass: 'border-teal-300/70',
    activeIconTextClass: 'text-[#0F766E]',
    countClass: 'text-amber-300',
  },
  sumatif: {
    badgeBgClass: 'bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#10B981] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#0369A1] to-[#059669]',
    activeBorderClass: 'border-sky-300/80',
    activeIconTextClass: 'text-[#0369A1]',
    countClass: 'text-emerald-200',
  },
  dokumen: {
    badgeBgClass: 'bg-gradient-to-br from-[#0E7490] via-[#06B6D4] to-[#2DD4BF] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#0E7490] to-[#0284C7]',
    activeBorderClass: 'border-cyan-300/70',
    activeIconTextClass: 'text-[#0E7490]',
    countClass: 'text-cyan-200',
  },
  drillbit: {
    badgeBgClass: 'bg-gradient-to-br from-[#003B8E] via-[#1D4ED8] to-[#FACC15] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#003B8E] via-[#1D4ED8] to-[#CA8A04]',
    activeBorderClass: 'border-[#FACC15]/85',
    activeIconTextClass: 'text-[#003B8E]',
    countClass: 'text-[#FDE047]',
  },
  refleksi: {
    badgeBgClass: 'bg-gradient-to-br from-[#BE123C] via-[#E11D48] to-[#FB923C] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#BE123C] to-[#E11D48]',
    activeBorderClass: 'border-rose-300/70',
    activeIconTextClass: 'text-[#BE123C]',
    countClass: 'text-rose-200',
  },
  panduan: {
    badgeBgClass: 'bg-gradient-to-br from-[#B45309] via-[#D97706] to-[#FACC15] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#B45309] to-[#92400E]',
    activeBorderClass: 'border-amber-300/70',
    activeIconTextClass: 'text-[#B45309]',
    countClass: 'text-amber-200',
  },
  pengembang: {
    badgeBgClass: 'bg-gradient-to-br from-[#4338CA] via-[#6D28D9] to-[#F59E0B] text-white',
    activeGradientClass: 'bg-gradient-to-r from-[#4338CA] to-[#6D28D9]',
    activeBorderClass: 'border-indigo-300/70',
    activeIconTextClass: 'text-[#4338CA]',
    countClass: 'text-indigo-200',
  },
};

interface DesktopSidebarProps {
  activePanel: WorkspacePanelId;
  onSelectPanel: (panel: WorkspacePanelId) => void;
  onBackToLauncher: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  studentName: string;
  activeProdi: ProdiId | null;
  activeSemester: SemesterNumber | null;
  onFocusStudentName: () => void;
  onOpenDeveloperProfile: () => void;
  onOpenDeveloperDashboard: () => void;
  onOpenPrivacy: () => void;
  disabledIds?: readonly string[];
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activePanel,
  onSelectPanel,
  onBackToLauncher,
  isCollapsed,
  onToggleCollapse,
  studentName,
  activeProdi,
  activeSemester,
  onFocusStudentName,
  onOpenDeveloperProfile,
  onOpenDeveloperDashboard,
  onOpenPrivacy,
  disabledIds = [],
}) => {
  const trimmedName = studentName.trim();
  const hasName = trimmedName.length >= 2;
  const catalogSummary = formatWorkspaceStatusSummary(activeProdi, activeSemester);
  const visiblePanels = SIMULASI_WORKSPACE_PANELS.filter(
    (panel) => panel.id === activePanel || !disabledIds.includes(`panel:${panel.id}`)
  );

  return (
    <aside
      aria-label="Sidebar Simulasi Ujian Online"
      data-testid="desktop-sidebar"
      className={`hidden lg:flex lg:flex-col shrink-0 sticky top-16 h-[calc(100vh-6.6rem)] sidebar-theme-surface text-white transition-[width,box-shadow] duration-200 shadow-[4px_0_24px_-10px_rgba(15,23,42,0.28)] z-20 ${
        isCollapsed ? 'w-[76px]' : 'w-68 xl:w-72'
      }`}
    >
      {/* Top Row: Panel Header + Collapse Toggle */}
      <div
        className={`h-12 px-3 border-b border-white/15 flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        {!isCollapsed && (
          <span className="text-xs font-bold text-white/90 tracking-wide px-1 whitespace-nowrap">
            Navigasi Simulasi UO
          </span>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          data-testid="sidebar-collapse-toggle"
          aria-label={isCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          title={isCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          className="min-w-[36px] min-h-[36px] rounded-lg border border-white/25 bg-white/12 text-white hover:bg-white/22 hover:border-white/45 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.35)] active:translate-y-0 flex items-center justify-center transition-all duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Return to 4-Bar Portal Menu */}
      <div className="px-2.5 pt-2.5">
        <button
          type="button"
          data-testid="sidebar-back-launcher"
          onClick={onBackToLauncher}
          title={isCollapsed ? 'Kembali ke Halaman Awal (4 Bar)' : undefined}
          className={`w-full min-h-[38px] rounded-xl border border-[#FACC15]/55 bg-[#FACC15]/15 hover:bg-[#FACC15]/25 text-[#FEF08A] hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'px-3 gap-2 text-left'
          }`}
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          {!isCollapsed && <span className="truncate whitespace-nowrap">Menu Utama (4 Bar)</span>}
        </button>
      </div>

      {/* Compact Participant Context (Expanded Only, Zero Pills) */}
      {!isCollapsed && (
        <div className="mt-2.5 px-4 py-2.5 border-y border-white/15 bg-white/10 backdrop-blur-xs space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white/75">Mahasiswa/Pengunjung</span>
            <button
              type="button"
              onClick={onFocusStudentName}
              className="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              {hasName ? 'Ganti' : 'Isi Nama'}
            </button>
          </div>
          <p className="text-sm font-bold text-white truncate">
            {hasName ? trimmedName : 'Nama belum diisi'}
          </p>
          <p className="text-[11px] text-white/80 truncate">{catalogSummary}</p>
        </div>
      )}

      {/* Simulasi Workspace Panels */}
      <nav
        aria-label="Pilih Panel Simulasi UO"
        className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-1.5"
      >
        {visiblePanels.map((panel) => {
          const Icon = PANEL_ICONS[panel.id];
          const visual = PANEL_VISUALS[panel.id];
          const isActive = activePanel === panel.id;

          return (
            <button
              key={panel.id}
              type="button"
              data-testid={`sidebar-panel-${panel.id}`}
              aria-current={isActive ? 'page' : undefined}
              title={isCollapsed ? panel.desktopLabel : undefined}
              onClick={() => onSelectPanel(panel.id)}
              className={`group w-full min-h-[44px] rounded-xl border transition-all duration-200 ease-out cursor-pointer flex items-center ${
                isCollapsed ? 'justify-center px-2 py-2' : 'px-2.5 py-2 gap-3 text-left'
              } hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(0,0,0,0.38)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? `${visual.activeGradientClass} ${visual.activeBorderClass} text-white font-bold shadow-[0_8px_18px_-6px_rgba(0,0,0,0.4)]`
                  : 'bg-white/10 border-white/15 text-white/95 hover:bg-white/20 hover:border-white/35 hover:text-white'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 shadow-xs ${
                  isActive
                    ? `bg-white ${visual.activeIconTextClass} ring-1 ring-white/70`
                    : `${visual.badgeBgClass} ring-1 ring-white/25`
                }`}
              >
                <Icon className="w-[17px] h-[17px]" aria-hidden="true" />
              </span>

              {!isCollapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-tight truncate whitespace-nowrap text-white">
                    {panel.desktopLabel}
                  </p>
                  <p
                    className={`text-[11px] leading-tight mt-0.5 truncate ${
                      isActive ? 'text-white/90 font-medium' : 'text-white/75'
                    }`}
                  >
                    {panel.subtitle}
                  </p>
                </div>
              )}
              {!isCollapsed && panel.id === 'matkul' && (
                <span
                  className={`font-mono-tabular text-[11px] font-bold whitespace-nowrap shrink-0 ${
                    isActive ? 'text-amber-200' : 'text-amber-300'
                  }`}
                >
                  84 MK
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Quick Modal Actions */}
      <div className="p-2 border-t border-white/15 space-y-1 bg-black/15">
        <button
          type="button"
          onClick={onOpenDeveloperProfile}
          title={isCollapsed ? 'Bionarasi Lengkap Mr. T' : undefined}
          className={`group w-full min-h-[38px] rounded-xl border border-white/12 bg-white/8 text-xs font-semibold text-white/95 hover:text-white hover:bg-white/18 hover:border-white/30 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-5px_rgba(0,0,0,0.3)] active:translate-y-0 transition-all duration-200 ease-out cursor-pointer flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            isCollapsed ? 'justify-center px-2' : 'px-2.5 gap-2.5 text-left'
          }`}
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4338CA] via-[#6D28D9] to-[#F59E0B] text-white ring-1 ring-white/25 flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
            <UserRound className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          {!isCollapsed && <span className="truncate whitespace-nowrap">Bionarasi Lengkap Mr. T</span>}
        </button>

        <button
          type="button"
          onClick={onOpenDeveloperDashboard}
          title={isCollapsed ? 'Panel Pengembang Real-Time' : undefined}
          className={`group w-full min-h-[38px] rounded-xl border border-white/12 bg-white/8 text-xs font-semibold text-white/95 hover:text-white hover:bg-white/18 hover:border-white/30 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-5px_rgba(0,0,0,0.3)] active:translate-y-0 transition-all duration-200 ease-out cursor-pointer flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            isCollapsed ? 'justify-center px-2' : 'px-2.5 gap-2.5 text-left'
          }`}
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#B45309] via-[#D97706] to-[#FACC15] text-white ring-1 ring-white/25 flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          {!isCollapsed && <span className="truncate whitespace-nowrap">Panel Pengembang Live</span>}
        </button>

        <button
          type="button"
          onClick={onOpenPrivacy}
          title={isCollapsed ? 'Kebijakan Privasi' : undefined}
          className={`group w-full min-h-[38px] rounded-xl border border-white/12 bg-white/8 text-xs font-semibold text-white/95 hover:text-white hover:bg-white/18 hover:border-white/30 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-5px_rgba(0,0,0,0.3)] active:translate-y-0 transition-all duration-200 ease-out cursor-pointer flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            isCollapsed ? 'justify-center px-2' : 'px-2.5 gap-2.5 text-left'
          }`}
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#34D399] text-white ring-1 ring-white/25 flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          {!isCollapsed && <span className="truncate whitespace-nowrap">Kebijakan Privasi</span>}
        </button>
      </div>
    </aside>
  );
};

interface MobileBottomTabsProps {
  activePanel: WorkspacePanelId;
  onSelectPanel: (panel: WorkspacePanelId) => void;
  onBackToLauncher: () => void;
  disabledIds?: readonly string[];
}

export const MobileBottomTabs: React.FC<MobileBottomTabsProps> = ({
  activePanel,
  onSelectPanel,
  onBackToLauncher,
  disabledIds = [],
}) => {
  const visiblePanels = SIMULASI_WORKSPACE_PANELS.filter(
    (panel) => panel.id === activePanel || !disabledIds.includes(`panel:${panel.id}`)
  );
  const totalSlots = visiblePanels.length + 1;
  const gridColsClass =
    totalSlots <= 4
      ? 'grid-cols-4'
      : totalSlots === 5
        ? 'grid-cols-5'
        : totalSlots === 6
          ? 'grid-cols-6'
          : 'grid-cols-7';

  return (
    <nav
      aria-label="Navigasi Tab Bawah Simulasi"
      data-testid="mobile-bottom-tabs"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden h-[68px] mobile-nav-theme-surface text-white shadow-[0_-6px_22px_rgba(15,23,42,0.22)] transition-shadow duration-200"
    >
      <div role="tablist" aria-label="Panel Simulasi UO Mobile" className={`grid ${gridColsClass} gap-0.5 h-full max-w-xl mx-auto px-1`}>
        <button
          type="button"
          data-testid="mobile-back-launcher"
          onClick={onBackToLauncher}
          className="group relative min-h-[44px] h-full rounded-xl flex flex-col items-center justify-center gap-1 px-0.5 transition-all duration-200 ease-out hover:-translate-y-1 active:translate-y-0 cursor-pointer text-[#FEF08A] hover:text-white hover:bg-white/10 font-semibold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          <span className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-gradient-to-br from-[#003B8E] via-[#1D4ED8] to-[#FACC15] text-white ring-1 ring-[#FACC15]/60">
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-[9.5px] leading-none whitespace-nowrap">Menu</span>
        </button>

        {visiblePanels.map((panel) => {
          const Icon = PANEL_ICONS[panel.id];
          const visual = PANEL_VISUALS[panel.id];
          const isActive = activePanel === panel.id;

          return (
            <button
              key={panel.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`mobile-tab-${panel.id}`}
              onClick={() => onSelectPanel(panel.id)}
              className={`group relative min-h-[44px] h-full rounded-xl flex flex-col items-center justify-center gap-1 px-0.5 transition-all duration-200 ease-out hover:-translate-y-1 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                isActive ? 'bg-white/15 text-white font-bold' : 'text-white/85 hover:text-white hover:bg-white/10 font-semibold'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-amber-300 transition-all duration-200 ${
                  isActive ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-70'
                }`}
              />
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 ${
                  isActive
                    ? `bg-white ${visual.activeIconTextClass} -translate-y-0.5 shadow-sm ring-1 ring-white/80`
                    : `${visual.badgeBgClass} ring-1 ring-white/25`
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[9.5px] leading-none whitespace-nowrap">
                {panel.mobileLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
