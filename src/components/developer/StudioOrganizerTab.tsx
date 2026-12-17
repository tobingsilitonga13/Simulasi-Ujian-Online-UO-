import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  ImagePlus,
  Megaphone,
  RotateCcw,
  Save,
  Sparkles,
  Timer,
} from 'lucide-react';
import appEmblemLogo from '../../assets/images/logo_mr_t_resmi.webp';
import {
  BUILTIN_FEATURE_CATALOG,
  DEFAULT_APP_NAME,
  DEFAULT_APP_ORDER,
  DEFAULT_APP_SUBTITLE,
  DEFAULT_PORTAL_STUDIO_CONFIG,
  formatIsoForDateTimeLocalInput,
  isFeatureDisabled,
  isSafeLogoSource,
  parseDateTimeLocalToIso,
  PortalBarOverride,
  PortalStudioConfig,
  processUploadedLogoFile,
  reorderArrayItem,
  resolveAppBranding,
  sanitizeCountdownTargetAt,
  STUDIO_BOUNDS,
} from '../../utils/developerStudio';
import { PORTAL_LAUNCHER_BARS, PortalLauncherId } from '../../utils/workspaceNavigation';
import { ArduinoCountdownDisplay } from '../ArduinoCountdownDisplay';

interface StudioOrganizerTabProps {
  config: PortalStudioConfig;
  barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>>;
  saving: boolean;
  onSaveConfig: (nextConfig: PortalStudioConfig) => Promise<void>;
  onSaveBarOverride: (override: PortalBarOverride) => Promise<void>;
  onResetBarOverride: (barId: PortalLauncherId) => Promise<void>;
}

export const StudioOrganizerTab: React.FC<StudioOrganizerTabProps> = ({
  config,
  barOverrides,
  saving,
  onSaveConfig,
  onSaveBarOverride,
  onResetBarOverride,
}) => {
  const [draftConfig, setDraftConfig] = useState<PortalStudioConfig>(config);
  const [editingBarId, setEditingBarId] = useState<PortalLauncherId | null>(null);
  const [barForm, setBarForm] = useState<{
    shortLabel: string;
    title: string;
    badgeText: string;
    subtitle: string;
  }>({ shortLabel: '', title: '', badgeText: '', subtitle: '' });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [logoUploading, setLogoUploading] = useState(false);
  const logoFileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setDraftConfig(config);
  }, [config]);

  const brandingPreview = useMemo(
    () => resolveAppBranding(draftConfig, appEmblemLogo),
    [draftConfig]
  );

  const isDataUriLogo = draftConfig.appLogoUrl.startsWith('data:image/');

  const baseBarById = useMemo(
    () => new Map(PORTAL_LAUNCHER_BARS.map((bar) => [bar.id, bar])),
    []
  );

  const groupedSubFeatures = useMemo(() => {
    const groups = new Map<string, typeof BUILTIN_FEATURE_CATALOG[number][]>();
    for (const item of BUILTIN_FEATURE_CATALOG) {
      if (item.group === 'Sub-Aplikasi Utama') continue;
      const list = groups.get(item.group) ?? [];
      list.push(item);
      groups.set(item.group, list);
    }
    return Array.from(groups.entries());
  }, []);

  const showSavedFeedback = (message: string) => {
    setSavedNotice(message);
    window.setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleToggleFeatureKey = (key: string) => {
    if (key === 'app:privasi') return;
    setDraftConfig((prev) => {
      const exists = prev.disabledIds.includes(key);
      return {
        ...prev,
        disabledIds: exists
          ? prev.disabledIds.filter((item) => item !== key)
          : [...prev.disabledIds, key],
      };
    });
  };

  const handleMoveBar = (index: number, direction: -1 | 1) => {
    setDraftConfig((prev) => ({
      ...prev,
      appOrder: reorderArrayItem(prev.appOrder, index, direction),
    }));
  };

  const handleStartEditBar = (id: PortalLauncherId) => {
    const base = baseBarById.get(id);
    if (!base) return;
    const ov = barOverrides[id];
    setEditingBarId(id);
    setBarForm({
      shortLabel: ov?.shortLabel || base.shortLabel,
      title: ov?.title || base.title,
      badgeText: ov?.badgeText ?? base.badgeText,
      subtitle: ov?.subtitle || base.subtitle,
    });
  };

  const handleSaveBarEdit = async () => {
    if (!editingBarId) return;
    await onSaveBarOverride({
      id: editingBarId,
      shortLabel: barForm.shortLabel.trim(),
      title: barForm.title.trim(),
      badgeText: barForm.badgeText.trim(),
      subtitle: barForm.subtitle.trim(),
      updatedAt: new Date().toISOString(),
    });
    setEditingBarId(null);
    showSavedFeedback('Label & deskripsi bar diperbarui.');
  };

  const handleResetAllDefaults = async () => {
    const cleanDefault: PortalStudioConfig = {
      ...DEFAULT_PORTAL_STUDIO_CONFIG,
      appOrder: [...DEFAULT_APP_ORDER],
      disabledIds: [],
      updatedAt: '',
    };
    setDraftConfig(cleanDefault);
    setLogoError(null);
    await onSaveConfig(cleanDefault);
    showSavedFeedback('Susunan, nama, dan logo aplikasi dikembalikan ke setelan awal.');
  };

  const handleSaveChanges = async () => {
    if (draftConfig.appLogoUrl.trim() && !isSafeLogoSource(draftConfig.appLogoUrl)) {
      setLogoError('URL logo harus diawali https:// atau http:// yang valid.');
      return;
    }
    setLogoError(null);
    await onSaveConfig(draftConfig);
    showSavedFeedback('Identitas & organisasi aplikasi tersimpan ke cloud.');
  };

  const handleUploadLogoFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setLogoUploading(true);
    setLogoError(null);
    try {
      const optimizedDataUrl = await processUploadedLogoFile(file);
      setDraftConfig((prev) => ({
        ...prev,
        appLogoUrl: optimizedDataUrl,
      }));
      showSavedFeedback('Logo baru siap diterapkan. Klik "Simpan Nama & Logo" untuk menyinkronkan.');
    } catch (err) {
      setLogoError(err instanceof Error ? err.message : 'Gagal memproses file logo.');
    } finally {
      setLogoUploading(false);
    }
  };

  const handleResetBrandingDraft = () => {
    setLogoError(null);
    setDraftConfig((prev) => ({
      ...prev,
      appName: '',
      appSubtitle: '',
      appLogoUrl: '',
    }));
  };

  return (
    <div className="space-y-5">
      {/* App Identity: Custom Logo & App Name */}
      <div
        data-testid="studio-branding-section"
        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-700" aria-hidden="true" />
              <span>Identitas, Nama &amp; Logo Aplikasi</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Ubah nama aplikasi, subjudul, dan unggah logo baru agar langsung tampil di seluruh header, beranda, navigator, serta tab browser.
            </p>
          </div>
          {(brandingPreview.isCustomName || brandingPreview.isCustomLogo) && (
            <button
              type="button"
              data-testid="studio-reset-branding-btn"
              onClick={handleResetBrandingDraft}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembalikan Nama &amp; Logo Bawaan</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Logo Preview & Upload Controls */}
          <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-[#002868] border-2 border-[#FACC15]/70 p-1.5 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                <img
                  src={brandingPreview.logoSrc}
                  alt={`Pratinjau logo ${brandingPreview.appName}`}
                  data-testid="studio-logo-preview"
                  onError={(e) => {
                    if (e.currentTarget.src !== appEmblemLogo) {
                      e.currentTarget.src = appEmblemLogo;
                    }
                  }}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-800">
                  {brandingPreview.isCustomLogo ? 'Logo Kustom Aktif' : 'Logo Bawaan'}
                </p>
                <p className="text-sm font-extrabold text-slate-900 truncate">
                  {brandingPreview.appName}
                </p>
                <p className="text-xs text-slate-600 truncate">
                  {brandingPreview.appSubtitle}
                </p>
              </div>
            </div>

            <input
              ref={logoFileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleUploadLogoFile}
              className="hidden"
              aria-label="Unggah berkas gambar logo aplikasi"
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="studio-upload-logo-btn"
                disabled={logoUploading || saving}
                onClick={() => logoFileInputRef.current?.click()}
                className="px-3 py-2 rounded-lg text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{logoUploading ? 'Memproses...' : 'Unggah Logo Baru'}</span>
              </button>

              {draftConfig.appLogoUrl && (
                <button
                  type="button"
                  data-testid="studio-reset-logo-btn"
                  onClick={() => {
                    setLogoError(null);
                    setDraftConfig((prev) => ({ ...prev, appLogoUrl: '' }));
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hapus Logo Kustom
                </button>
              )}
            </div>

            <p className="text-[11px] text-slate-500 leading-snug">
              Format PNG, JPG, WebP, atau SVG (dioptimalkan otomatis ke ukuran ikon crisp 192×192 agar cepat dimuat).
            </p>
          </div>

          {/* App Name, Subtitle & Optional HTTPS URL */}
          <div className="md:col-span-7 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="studio-app-name-input"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Nama Aplikasi Utama (maks {STUDIO_BOUNDS.APP_NAME_MAX} karakter)
                </label>
                <input
                  id="studio-app-name-input"
                  data-testid="studio-app-name-input"
                  type="text"
                  maxLength={STUDIO_BOUNDS.APP_NAME_MAX}
                  value={draftConfig.appName}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({ ...prev, appName: e.target.value }))
                  }
                  placeholder={DEFAULT_APP_NAME}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="studio-app-subtitle-input"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Subjudul / Tagline Aplikasi (maks {STUDIO_BOUNDS.APP_SUBTITLE_MAX} karakter)
                </label>
                <input
                  id="studio-app-subtitle-input"
                  data-testid="studio-app-subtitle-input"
                  type="text"
                  maxLength={STUDIO_BOUNDS.APP_SUBTITLE_MAX}
                  value={draftConfig.appSubtitle}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({ ...prev, appSubtitle: e.target.value }))
                  }
                  placeholder={DEFAULT_APP_SUBTITLE}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="studio-logo-url-input"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Atau Tempel Tautan URL Logo (https://...)
              </label>
              <input
                id="studio-logo-url-input"
                data-testid="studio-logo-url-input"
                type="url"
                value={isDataUriLogo ? '' : draftConfig.appLogoUrl}
                onChange={(e) => {
                  setLogoError(null);
                  setDraftConfig((prev) => ({ ...prev, appLogoUrl: e.target.value }));
                }}
                placeholder={
                  isDataUriLogo
                    ? 'Logo aktif berasal dari unggahan perangkat (klik Hapus Logo Kustom untuk ganti URL)'
                    : 'https://contoh.com/logo-aplikasi.png (kosongkan untuk logo bawaan)'
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            {logoError && (
              <p
                role="alert"
                className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"
              >
                {logoError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <p className="text-[11px] text-slate-500">
                Kosongkan kolom untuk memakai nama bawaan ({DEFAULT_APP_NAME}).
              </p>
              <button
                type="button"
                disabled={saving || logoUploading}
                data-testid="studio-save-branding-btn"
                onClick={handleSaveChanges}
                className="px-3.5 py-2 rounded-lg text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{saving ? 'Menyimpan...' : 'Simpan Nama & Logo'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner & Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Pengumuman Portal &amp; Teks Beranda
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Atur pengumuman penting untuk mahasiswa serta ubah teks berjalan (marquee) di halaman awal.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={draftConfig.announcementEnabled}
              onChange={(e) =>
                setDraftConfig((prev) => ({ ...prev, announcementEnabled: e.target.checked }))
              }
              className="w-4 h-4 rounded border-slate-300 text-[#002868] focus:ring-[#002868]"
            />
            <span>Tampilkan Pengumuman</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          <div>
            <label
              htmlFor="studio-announcement-input"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Isi Pengumuman Portal (maks {STUDIO_BOUNDS.ANNOUNCEMENT_MAX} karakter)
            </label>
            <div className="relative">
              <Megaphone
                className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="studio-announcement-input"
                data-testid="studio-announcement-input"
                type="text"
                maxLength={STUDIO_BOUNDS.ANNOUNCEMENT_MAX}
                value={draftConfig.announcementText}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, announcementText: e.target.value }))
                }
                placeholder="Contoh: Jadwal UO UT Semester 2026 dimulai pekan depan — siapkan latihan 50 soal!"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          {/* Arduino Countdown Timer Settings for Announcements */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-[#003B8E]" aria-hidden="true" />
                  <span>Timer Hitung Mundur Arduino untuk Pengumuman</span>
                </p>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Tampilkan papan hitung mundur digital bergaya LED Arduino secara langsung di bawah isi pengumuman.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer select-none">
                <input
                  type="checkbox"
                  data-testid="studio-countdown-enabled-checkbox"
                  checked={draftConfig.announcementCountdownEnabled}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      announcementCountdownEnabled: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 rounded border-slate-300 text-[#002868] focus:ring-[#002868]"
                />
                <span>Aktifkan Timer</span>
              </label>
            </div>

            {draftConfig.announcementCountdownEnabled && (
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="studio-countdown-label-input"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Label / Judul Timer (maks {STUDIO_BOUNDS.ANNOUNCEMENT_COUNTDOWN_LABEL_MAX} karakter)
                    </label>
                    <input
                      id="studio-countdown-label-input"
                      data-testid="studio-countdown-label-input"
                      type="text"
                      maxLength={STUDIO_BOUNDS.ANNOUNCEMENT_COUNTDOWN_LABEL_MAX}
                      value={draftConfig.announcementCountdownLabel}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          announcementCountdownLabel: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Batas Waktu UO / UAS Dimulai Dalam"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studio-countdown-target-input"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Tanggal &amp; Jam Target Berakhir
                    </label>
                    <div className="relative">
                      <Clock
                        className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="studio-countdown-target-input"
                        data-testid="studio-countdown-target-input"
                        type="datetime-local"
                        value={formatIsoForDateTimeLocalInput(draftConfig.announcementCountdownTargetAt)}
                        onChange={(e) =>
                          setDraftConfig((prev) => ({
                            ...prev,
                            announcementCountdownTargetAt: parseDateTimeLocalToIso(e.target.value),
                          }))
                        }
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Preset Durasi Cepat */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-600 mr-1">Setel Cepat:</span>
                  {[
                    { label: '+1 Jam', hours: 1 },
                    { label: '+6 Jam', hours: 6 },
                    { label: '+24 Jam', hours: 24 },
                    { label: '+3 Hari', hours: 72 },
                    { label: '+7 Hari', hours: 168 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          announcementCountdownEnabled: true,
                          announcementCountdownTargetAt: new Date(
                            Date.now() + preset.hours * 3600_000
                          ).toISOString(),
                        }))
                      }
                      className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-300 text-[11px] font-bold text-slate-700 cursor-pointer transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                  {draftConfig.announcementCountdownTargetAt && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          announcementCountdownTargetAt: '',
                        }))
                      }
                      className="px-2.5 py-1 rounded-md border border-rose-200 bg-rose-50 hover:bg-rose-100 text-[11px] font-bold text-rose-700 cursor-pointer"
                    >
                      Kosongkan Waktu
                    </button>
                  )}
                </div>

                {sanitizeCountdownTargetAt(draftConfig.announcementCountdownTargetAt) ? (
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-slate-600">
                      Pratinjau Timer Arduino Langsung:
                    </p>
                    <ArduinoCountdownDisplay
                      targetAt={draftConfig.announcementCountdownTargetAt}
                      label={draftConfig.announcementCountdownLabel}
                      compact
                      testId="studio-countdown-preview"
                    />
                  </div>
                ) : (
                  <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    Pilih tanggal &amp; jam target atau gunakan tombol Setel Cepat agar timer hitung mundur Arduino tampil di pengumuman.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="studio-marquee-welcome"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Kustomisasi Teks Utama LED Marquee (kosong = teks bawaan)
              </label>
              <input
                id="studio-marquee-welcome"
                type="text"
                maxLength={STUDIO_BOUNDS.MARQUEE_MAX}
                value={draftConfig.marqueeWelcomeText}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, marqueeWelcomeText: e.target.value }))
                }
                placeholder="Biarkan kosong untuk teks Selamat Datang bawaan"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="studio-marquee-sub"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Kustomisasi Teks Pendamping Marquee (kosong = teks bawaan)
              </label>
              <input
                id="studio-marquee-sub"
                type="text"
                maxLength={STUDIO_BOUNDS.MARQUEE_MAX}
                value={draftConfig.marqueeSubText}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, marqueeSubText: e.target.value }))
                }
                placeholder="Biarkan kosong untuk teks ajakan bawaan"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={saving}
              data-testid="studio-save-announcement-btn"
              onClick={handleSaveChanges}
              className="px-3.5 py-2 rounded-lg text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Pengumuman & Timer'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 6 Launcher Bars Order, Rename & Visibility */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Susunan &amp; Identitas 6 Menu Utama Portal
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Atur urutan tampil bar navigasi utama, sembunyikan sementara modul tertentu, atau ubah judul dan keterangannya.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
          {draftConfig.appOrder.map((barId, index) => {
            const base = baseBarById.get(barId);
            if (!base) return null;
            const ov = barOverrides[barId];
            const effectiveTitle = ov?.title || base.title;
            const effectiveShort = ov?.shortLabel || base.shortLabel;
            const effectiveBadge = ov ? ov.badgeText : base.badgeText;
            const featureKey = `app:${barId}`;
            const hidden = isFeatureDisabled(draftConfig, featureKey);
            const isLocked = barId === 'privasi';
            const isEditing = editingBarId === barId;

            return (
              <div key={barId} className="p-3.5 bg-white space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-slate-400">
                        #{index + 1}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900">
                        {effectiveTitle}
                      </span>
                      <span className="text-xs text-slate-500">
                        · {effectiveShort}
                        {effectiveBadge ? ` · ${effectiveBadge}` : ''}
                      </span>
                      {ov && (
                        <span className="text-[11px] font-bold text-blue-700">
                          · Dikustomisasi
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {ov?.subtitle || base.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveBar(index, -1)}
                      aria-label={`Naikkan posisi ${effectiveTitle}`}
                      className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={index === draftConfig.appOrder.length - 1}
                      onClick={() => handleMoveBar(index, 1)}
                      aria-label={`Turunkan posisi ${effectiveTitle}`}
                      className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStartEditBar(barId)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ubah Label</span>
                    </button>

                    {ov && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => onResetBarOverride(barId)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Reset Label
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleToggleFeatureKey(featureKey)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                        hidden
                          ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      }`}
                    >
                      {hidden ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Disembunyikan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tampil</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Label Singkat (maks 20)
                        </label>
                        <input
                          type="text"
                          maxLength={STUDIO_BOUNDS.BAR_SHORT_LABEL_MAX}
                          value={barForm.shortLabel}
                          onChange={(e) =>
                            setBarForm((prev) => ({ ...prev, shortLabel: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Judul Lengkap
                        </label>
                        <input
                          type="text"
                          maxLength={STUDIO_BOUNDS.TITLE_MAX}
                          value={barForm.title}
                          onChange={(e) =>
                            setBarForm((prev) => ({ ...prev, title: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Keterangan Singkat
                        </label>
                        <input
                          type="text"
                          maxLength={STUDIO_BOUNDS.BADGE_MAX}
                          value={barForm.badgeText}
                          onChange={(e) =>
                            setBarForm((prev) => ({ ...prev, badgeText: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Deskripsi Singkat Menu
                      </label>
                      <input
                        type="text"
                        maxLength={STUDIO_BOUNDS.BAR_SUBTITLE_MAX}
                        value={barForm.subtitle}
                        onChange={(e) =>
                          setBarForm((prev) => ({ ...prev, subtitle: e.target.value }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-xs text-slate-900"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingBarId(null)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={saving || barForm.shortLabel.trim().length < 1 || barForm.title.trim().length < 2}
                        onClick={handleSaveBarEdit}
                        className="px-3.5 py-1.5 rounded-lg text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                        style={{ backgroundColor: 'var(--theme-primary)' }}
                      >
                        Simpan Label
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sub-feature Granular Toggles */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Kontrol Sub-Fitur &amp; Alat Individual
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Aktifkan atau nonaktifkan fitur spesifik di dalam Simulasi UO maupun Alat Dokumen secara langsung.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {groupedSubFeatures.map(([groupName, items]) => (
            <div key={groupName} className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200 text-xs font-extrabold text-slate-800">
                {groupName}
              </div>
              <div className="divide-y divide-slate-200">
                {items.map((item) => {
                  const disabled = isFeatureDisabled(draftConfig, item.key);
                  return (
                    <div
                      key={item.key}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900">{item.label}</p>
                        <p className="text-[11px] text-slate-500 leading-snug">{item.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleFeatureKey(item.key)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                          disabled
                            ? 'border-slate-300 bg-slate-100 text-slate-600'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        }`}
                      >
                        {disabled ? 'Nonaktif' : 'Aktif'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save Sticky Action Row */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{savedNotice}</span>
            </span>
          ) : (
            <span className="text-slate-600">
              Perubahan diterapkan langsung untuk pengguna setelah menekan Simpan.
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={saving}
            onClick={handleResetAllDefaults}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pulihkan Bawaan</span>
          </button>

          <button
            type="button"
            disabled={saving}
            data-testid="studio-save-organizer-btn"
            onClick={handleSaveChanges}
            className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: 'var(--theme-primary)' }}
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{saving ? 'Menyimpan...' : 'Simpan Susunan ke Cloud'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
