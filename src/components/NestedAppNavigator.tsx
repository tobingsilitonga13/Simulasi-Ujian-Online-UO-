import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookMarked,
  BookOpenCheck,
  ChevronDown,
  ChevronsLeft,
  ExternalLink,
  FileSearch,
  Files,
  Home,
  MonitorCheck,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import {
  filterNestedNavGroups,
  NestedNavActionTarget,
  NestedNavGroupItem,
  PortalViewId,
  WorkspacePanelId,
} from '../utils/workspaceNavigation';
import {
  DeveloperCustomFeature,
  isSafeHttpUrl,
} from '../utils/developerStudio';
import { DocumentToolId } from '../utils/documentTools';
import { DrillbitSubTab } from './DrillbitCheckerApp';

import { ModulPreviewTab } from './ModulAjarGeneratorApp';
import { KarilSubTab } from './KarilCitationApp';

interface NestedAppNavigatorProps {
  isOpen: boolean;
  onClose: () => void;
  logoSrc: string;
  brandName?: string;
  brandSubtitle?: string;
  activeApp: PortalViewId;
  activeSimulasiPanel: WorkspacePanelId;
  activeDocTool: DocumentToolId;
  activeDrillbitTab: DrillbitSubTab;
  activeModulTab?: ModulPreviewTab;
  activeKarilTab?: KarilSubTab;
  studentName: string;
  onNavigateTarget: (target: NestedNavActionTarget) => void;
  disabledIds?: readonly string[];
  customFeatures?: readonly DeveloperCustomFeature[];
  onSelectCustomFeature?: (feature: DeveloperCustomFeature) => void;
  onExecuteInternalShortcut?: (shortcutValue: string) => void;
}

const GROUP_ICONS: Record<
  NestedNavGroupItem['iconKey'],
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  home: Home,
  simulasi: MonitorCheck,
  dokumen: Files,
  drillbit: FileSearch,
  modul: BookOpenCheck,
  karil: BookMarked,
  profil: UserRound,
  privasi: ShieldCheck,
};

export const NestedAppNavigator: React.FC<NestedAppNavigatorProps> = ({
  isOpen,
  onClose,
  logoSrc,
  brandName = 'Mr. T Official Apps',
  brandSubtitle = 'Universitas Terbuka',
  activeApp,
  activeSimulasiPanel,
  activeDocTool,
  activeDrillbitTab,
  activeModulTab = 'all',
  activeKarilTab = 'sitasi',
  studentName,
  onNavigateTarget,
  disabledIds = [],
  customFeatures = [],
  onSelectCustomFeature,
  onExecuteInternalShortcut,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    simulasi: true,
    dokumen: false,
    drillbit: true,
    modul: true,
    karil: true,
    custom: true,
    profil: false,
  });

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery((prev) => (prev ? '' : prev));
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (
      activeApp === 'simulasi' ||
      activeApp === 'dokumen' ||
      activeApp === 'drillbit' ||
      activeApp === 'modul' ||
      activeApp === 'karil'
    ) {
      setExpandedGroups((prev) => (prev[activeApp] ? prev : { ...prev, [activeApp]: true }));
    }
  }, [activeApp]);

  const filteredGroups = useMemo(() => {
    const baseGroups = filterNestedNavGroups(searchQuery);
    const disabledSet = new Set(disabledIds);

    return baseGroups
      .filter((group) => {
        if (
          (group.id === 'simulasi' ||
            group.id === 'dokumen' ||
            group.id === 'drillbit' ||
            group.id === 'modul' ||
            group.id === 'karil') &&
          disabledSet.has(`app:${group.id}`)
        ) {
          return false;
        }
        return true;
      })
      .map((group) => {
        if (!group.children) return group;
        const visibleChildren = group.children.filter((child) => {
          if (child.target.kind === 'simulasi') {
            return !disabledSet.has(`panel:${child.target.panel}`);
          }
          if (child.target.kind === 'dokumen') {
            return !disabledSet.has(`tool:${child.target.toolId}`);
          }
          return true;
        });
        return {
          ...group,
          children: visibleChildren,
        };
      })
      .filter((group) => !group.children || group.children.length > 0);
  }, [searchQuery, disabledIds]);

  const visibleCustomFeatures = useMemo(() => {
    const enabled = customFeatures.filter((f) => f.enabled);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enabled;
    return enabled.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.shortLabel.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
  }, [customFeatures, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  const isTargetActive = (target?: NestedNavActionTarget): boolean => {
    if (!target) return false;
    switch (target.kind) {
      case 'launcher':
        return activeApp === 'launcher';
      case 'simulasi':
        return activeApp === 'simulasi' && activeSimulasiPanel === target.panel;
      case 'dokumen':
        return activeApp === 'dokumen' && activeDocTool === target.toolId;
      case 'drillbit':
        return activeApp === 'drillbit' && activeDrillbitTab === target.tab;
      case 'modul':
        return activeApp === 'modul' && activeModulTab === target.previewTab;
      case 'karil':
        return activeApp === 'karil' && activeKarilTab === target.tab;
      default:
        return false;
    }
  };

  const isGroupActive = (group: NestedNavGroupItem): boolean => {
    if (group.target && isTargetActive(group.target)) return true;
    return (
      (group.id === 'simulasi' && activeApp === 'simulasi') ||
      (group.id === 'dokumen' && activeApp === 'dokumen') ||
      (group.id === 'drillbit' && activeApp === 'drillbit') ||
      (group.id === 'modul' && activeApp === 'modul') ||
      (group.id === 'karil' && activeApp === 'karil')
    );
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const handleSelectTarget = (target: NestedNavActionTarget) => {
    onNavigateTarget(target);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="nested-app-navigator-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className={`fixed inset-0 z-50 flex ${isOpen ? '' : 'pointer-events-none'}`}
          role="dialog"
          aria-modal="true"
          aria-label={`Navigator Aplikasi ${brandName}`}
          data-testid="nested-app-navigator"
        >
          {/* Scrim Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60"
          />

          {/* MyUT-Inspired Deep Royal Blue Nested Drawer */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[86vw] max-w-[330px] h-full flex flex-col bg-gradient-to-b from-[#002868] via-[#003388] to-[#001D4E] text-white shadow-[12px_0_38px_-8px_rgba(0,18,52,0.75)] border-r border-white/15 overflow-hidden"
          >
            {/* Top-right Collapse Arrow & Centered Emblem Brand */}
            <div className="relative pt-4 pb-3 px-4 flex flex-col items-center border-b border-white/10">
              <button
                ref={closeBtnRef}
                type="button"
                data-testid="close-nested-navigator"
                onClick={onClose}
                aria-label="Tutup Navigator Aplikasi"
                className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <ChevronsLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <img
                src={logoSrc}
                alt={`Logo ${brandName}`}
                className="w-12 h-12 rounded-2xl object-contain drop-shadow-md"
              />
              <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FEF08A] text-center truncate max-w-[260px]">
                {brandSubtitle ? `${brandName} · ${brandSubtitle}` : brandName}
              </p>
              {studentName.trim().length >= 2 && (
                <p className="mt-0.5 text-xs font-semibold text-white/80 truncate max-w-[240px]">
                  {studentName.trim()}
                </p>
              )}
            </div>

            {/* Search Menu Field (matching MyUT "Cari Menu...") */}
            <div className="px-4 pt-3.5 pb-2">
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-white/65 absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  data-testid="nested-nav-search"
                  aria-label="Cari menu atau fitur aplikasi"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Menu..."
                  className="w-full rounded-xl bg-white/10 border border-white/15 focus:border-[#FACC15]/80 focus:bg-white/15 pl-10 pr-8 py-2.5 text-sm text-white placeholder:text-white/65 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Bersihkan pencarian menu"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 p-1 rounded-md text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Nested Accordion Tree */}
            <nav
              aria-label="Daftar Menu Bertingkat 3 Aplikasi"
              className="flex-1 overflow-y-auto px-3 py-2 space-y-1"
            >
              {filteredGroups.length === 0 && visibleCustomFeatures.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-white/70">
                  Menu &ldquo;{searchQuery}&rdquo; tidak ditemukan.
                </p>
              ) : (
                filteredGroups.map((group) => {
                  const Icon = GROUP_ICONS[group.iconKey];
                  const hasChildren = Boolean(group.children && group.children.length > 0);
                  const isExpanded = isSearching || Boolean(expandedGroups[group.id]);
                  const active = isGroupActive(group);

                  if (!hasChildren && group.target) {
                    return (
                      <button
                        key={group.id}
                        type="button"
                        data-testid={`nested-nav-item-${group.id}`}
                        onClick={() => handleSelectTarget(group.target!)}
                        className={`w-full px-3 py-3 rounded-xl flex items-center gap-3.5 text-left text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FACC15] ${
                          active
                            ? 'text-[#FACC15] bg-white/10 font-bold'
                            : 'text-white/95 hover:text-white hover:bg-white/8'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 shrink-0 ${
                            active ? 'text-[#FACC15]' : 'text-white/90'
                          }`}
                          aria-hidden={true}
                        />
                        <span className="truncate flex-1">{group.label}</span>
                      </button>
                    );
                  }

                  return (
                    <div key={group.id} className="space-y-0.5">
                      <button
                        type="button"
                        data-testid={`nested-nav-group-${group.id}`}
                        aria-expanded={isExpanded}
                        onClick={() => toggleGroup(group.id)}
                        className={`w-full px-3 py-3 rounded-xl flex items-center justify-between gap-3 text-left text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FACC15] ${
                          active
                            ? 'text-[#FACC15] bg-white/12 font-bold'
                            : 'text-white/95 hover:text-white hover:bg-white/8'
                        }`}
                      >
                        <span className="flex items-center gap-3.5 min-w-0">
                          <Icon
                            className={`w-5 h-5 shrink-0 ${
                              active ? 'text-[#FACC15]' : 'text-white/90'
                            }`}
                            aria-hidden={true}
                          />
                          <span className="truncate">{group.label}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-white/80 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#FACC15]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && group.children && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="ml-5 pl-3.5 py-1 border-l border-white/20 space-y-0.5">
                              {group.children.map((child) => {
                                const childActive = isTargetActive(child.target);
                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    data-testid={`nested-nav-child-${child.id}`}
                                    onClick={() => handleSelectTarget(child.target)}
                                    className={`w-full px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-left text-xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FACC15] ${
                                      childActive
                                        ? 'bg-[#FACC15]/18 text-[#FEF08A] font-bold'
                                        : 'text-white/85 hover:text-white hover:bg-white/10 font-medium'
                                    }`}
                                  >
                                    <span className="truncate">{child.label}</span>
                                    {child.badge && (
                                      <span className="font-mono-tabular text-[10px] font-bold text-[#FACC15] shrink-0">
                                        {child.badge}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}

              {visibleCustomFeatures.length > 0 && (
                <div className="space-y-0.5 pt-1 border-t border-white/10">
                  <button
                    type="button"
                    data-testid="nested-nav-group-custom"
                    aria-expanded={isSearching || Boolean(expandedGroups.custom)}
                    onClick={() => toggleGroup('custom')}
                    className="w-full px-3 py-3 rounded-xl flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#FEF08A] hover:bg-white/8 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FACC15]"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <Sparkles className="w-5 h-5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                      <span className="truncate">Fitur Tambahan Pengembang</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-white/80 transition-transform duration-200 ${
                        isSearching || expandedGroups.custom ? 'rotate-180 text-[#FACC15]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {(isSearching || expandedGroups.custom) && (
                    <div className="ml-5 pl-3.5 py-1 border-l border-white/20 space-y-0.5">
                      {visibleCustomFeatures.map((feat) => {
                        if (feat.actionType === 'external-link' && isSafeHttpUrl(feat.actionValue)) {
                          return (
                            <a
                              key={feat.id}
                              href={feat.actionValue}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid={`nested-nav-custom-${feat.id}`}
                              onClick={onClose}
                              className="w-full px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-left text-xs text-white/90 hover:text-white hover:bg-white/10 font-medium transition-all"
                            >
                              <span className="truncate">{feat.shortLabel || feat.title}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                            </a>
                          );
                        }

                        return (
                          <button
                            key={feat.id}
                            type="button"
                            data-testid={`nested-nav-custom-${feat.id}`}
                            onClick={() => {
                              if (feat.actionType === 'internal-shortcut' && onExecuteInternalShortcut) {
                                onExecuteInternalShortcut(feat.actionValue);
                              } else {
                                onSelectCustomFeature?.(feat);
                              }
                              onClose();
                            }}
                            className="w-full px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-left text-xs text-white/90 hover:text-white hover:bg-white/10 font-medium transition-all cursor-pointer"
                          >
                            <span className="truncate">{feat.shortLabel || feat.title}</span>
                            {feat.badgeText && (
                              <span className="font-mono-tabular text-[10px] font-bold text-[#FACC15] shrink-0">
                                {feat.badgeText}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
