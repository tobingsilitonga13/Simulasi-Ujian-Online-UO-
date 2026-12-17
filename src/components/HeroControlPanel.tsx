import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Lock,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

export type HeroPanelTab = 'developer' | 'about';

interface HeroControlPanelProps {
  activeTab: HeroPanelTab;
  onTabChange: (tab: HeroPanelTab) => void;
  onOpenPrivacy: () => void;
  onOpenDeveloperDashboard: () => void;
  onOpenDeveloperProfile: () => void;
}

export const HeroControlPanel: React.FC<HeroControlPanelProps> = ({
  activeTab,
  onTabChange,
  onOpenPrivacy,
  onOpenDeveloperDashboard,
  onOpenDeveloperProfile,
}) => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <div
      data-testid="unified-hero-panel"
      className="panel-theme-card text-slate-900 rounded-xl overflow-hidden shadow-xl border flex flex-col w-full"
    >
      {/* Subtle Top Accent Bar */}
      <div
        className="h-1.5 shrink-0"
        style={{
          background:
            'linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent))',
        }}
      />

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        {/* Segmented 2-Mode Panel Switcher */}
        <div
          role="tablist"
          aria-label="Panel Pengembang dan Tentang Mr. T"
          className="flex flex-col sm:flex-row sm:items-center gap-1.5 p-1.5 bg-white/65 rounded-xl border border-slate-300/60"
        >
          <button
            type="button"
            role="tab"
            id="hero-tab-developer"
            data-testid="hero-tab-developer"
            aria-selected={activeTab === 'developer'}
            aria-controls="hero-tabpanel-developer"
            onClick={() => onTabChange('developer')}
            className={`group sm:flex-auto min-w-0 px-2.5 py-2.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_6px_14px_-4px_rgba(15,23,42,0.16)] active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              activeTab === 'developer'
                ? 'text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white'
            }`}
            style={activeTab === 'developer' ? { backgroundColor: 'var(--theme-primary)' } : undefined}
          >
            <Lock
              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                activeTab === 'developer' ? 'text-white' : 'text-[#B45309]'
              }`}
              aria-hidden="true"
            />
            <span>Masuk Pengembang</span>
          </button>

          <button
            type="button"
            role="tab"
            id="hero-tab-about"
            data-testid="hero-tab-about"
            aria-selected={activeTab === 'about'}
            aria-controls="hero-tabpanel-about"
            onClick={() => onTabChange('about')}
            className={`group sm:flex-auto min-w-0 px-2.5 py-2.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_6px_14px_-4px_rgba(15,23,42,0.16)] active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              activeTab === 'about'
                ? 'text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white'
            }`}
            style={activeTab === 'about' ? { backgroundColor: 'var(--theme-primary)' } : undefined}
          >
            <UserRound
              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                activeTab === 'about' ? 'text-white' : 'text-[#0F766E]'
              }`}
              aria-hidden="true"
            />
            <span>Tentang Mr. T</span>
          </button>
        </div>

        {/* Tab 1: Masuk sebagai Pengembang */}
        {activeTab === 'developer' && (
          <motion.div
            key="tab-developer"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            id="hero-tabpanel-developer"
            aria-labelledby="hero-tab-developer"
            data-testid="developer-panel-card"
            className="flex-1 sm:min-h-[264px] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--theme-tint-bg)',
                    borderColor: 'var(--theme-tint-border)',
                    color: 'var(--theme-primary)',
                  }}
                >
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold leading-snug" style={{ color: 'var(--theme-primary)' }}>
                    Panel Pengembang (Real-Time)
                  </h2>
                  <p className="text-xs text-slate-500">Akses khusus pengembang aplikasi</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed prose-justify">
                Panel ini khusus untuk pengembang aplikasi guna masuk dan memantau refleksi peserta serta rating aplikasi secara real-time beserta stempel waktu pengirimannya.
              </p>

              <button
                type="button"
                data-testid="open-dev-dashboard-btn"
                onClick={onOpenDeveloperDashboard}
                className="w-full py-3 px-4 rounded-lg text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Masuk sebagai Pengembang</span>
              </button>
            </div>

            <div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>Sinkronisasi Real-Time</span>
                <span className="font-semibold text-slate-700">Khusus Pengembang Terdaftar</span>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-500">Ingin mengenal profil pembuat aplikasi?</span>
                <button
                  type="button"
                  onClick={() => onTabChange('about')}
                  className="inline-flex items-center gap-1 font-semibold text-[#003B8E] hover:text-[#002868] underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  <UserRound className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lihat Tentang Pengembang</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 2: Tentang Pengembang */}
        {activeTab === 'about' && (
          <motion.div
            key="tab-about"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            id="hero-tabpanel-about"
            aria-labelledby="hero-tab-about"
            data-testid="about-developer-panel-card"
            className="flex-1 sm:min-h-[264px] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-14 h-14 rounded-full border-2 border-slate-200 overflow-hidden bg-slate-100 shrink-0 shadow-xs">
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
                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    Tobing Silitonga (Mr. T)
                  </h2>
                  <p className="text-xs font-medium text-slate-600 leading-relaxed mt-0.5">
                    Mahasiswa PGSD FKIP UT · Satpam SMKN 1 Banyuasin III · Pengembang 4 Sub-Aplikasi Mr. T Official Apps &amp; Kreator Edukasi
                  </p>
                </div>
              </div>

              <p className="font-display text-xs sm:text-sm text-slate-800 leading-relaxed prose-justify italic border border-slate-300/60 bg-white/70 rounded-lg px-3.5 py-2.5">
                &ldquo;Istighfar untuk masa lalu, Hamdalah untuk masa kini, dan Basmalah untuk masa depan.&rdquo;
              </p>

              <button
                type="button"
                data-testid="open-dev-profile-btn"
                onClick={onOpenDeveloperProfile}
                className="w-full py-3 px-4 rounded-lg text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <UserRound className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Buka Profil &amp; Bionarasi Lengkap</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>Banyuasin · 13 Mei 2002</span>
                <span className="font-semibold text-slate-700">IG @silitonga_t13 · TikTok @mr.tobing_</span>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">Data disimpan lokal di perangkat saja.</span>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="inline-flex items-center gap-1 font-semibold text-[#003B8E] hover:text-[#002868] underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kebijakan Privasi</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
