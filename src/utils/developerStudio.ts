import {
  PORTAL_LAUNCHER_BARS,
  PortalLauncherBarMeta,
  PortalLauncherId,
} from './workspaceNavigation';

export type DeveloperFeatureCategory = 'sub-app' | 'tool' | 'panduan' | 'tautan';
export type DeveloperFeatureActionType =
  | 'guide-panel'
  | 'internal-shortcut'
  | 'external-link';
export type DeveloperFeatureAccent = 'blue' | 'emerald' | 'amber' | 'indigo' | 'rose';

export interface PortalStudioConfig {
  appName: string;
  appSubtitle: string;
  appLogoUrl: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementCountdownEnabled: boolean;
  announcementCountdownLabel: string;
  announcementCountdownTargetAt: string;
  marqueeWelcomeText: string;
  marqueeSubText: string;
  appOrder: PortalLauncherId[];
  disabledIds: string[];
  updatedAt: string;
}

export interface ResolvedAppBranding {
  appName: string;
  appSubtitle: string;
  fullTitle: string;
  logoSrc: string;
  isCustomName: boolean;
  isCustomLogo: boolean;
}

export interface DeveloperCustomFeature {
  id: string;
  title: string;
  shortLabel: string;
  badgeText: string;
  category: DeveloperFeatureCategory;
  description: string;
  actionType: DeveloperFeatureActionType;
  actionValue: string;
  contentBody: string;
  accentColor: DeveloperFeatureAccent;
  enabled: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface PortalBarOverride {
  id: PortalLauncherId;
  shortLabel: string;
  title: string;
  badgeText: string;
  subtitle: string;
  updatedAt: string;
}

export interface DeveloperStudioSnapshot {
  config: PortalStudioConfig;
  customFeatures: DeveloperCustomFeature[];
  barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>>;
}

export interface BuiltinFeatureItemMeta {
  key: string;
  group: 'Sub-Aplikasi Utama' | 'Panel Simulasi UO' | 'Alat Dokumen' | 'Fitur Tambahan Modul & Karil';
  label: string;
  description: string;
  lockHideReason?: string;
}

export const STUDIO_LOCAL_CACHE_KEY = 'mrt_developer_studio_snapshot_v1';

export const ARDUINO_MARQUEE_SPEED_KEY = 'mrt_arduino_marquee_speed_v1';

export const MARQUEE_SPEED_BOUNDS = {
  MIN: 0.4,
  MAX: 3.0,
  STEP: 0.1,
  DEFAULT: 1.0,
  HERO_BASE_SEC: 18,
  SUB_BASE_SEC: 22,
  RAINBOW_BASE_SEC: 4.5,
} as const;

export const DEFAULT_APP_NAME = 'Mr. T Official Apps';
export const DEFAULT_APP_SUBTITLE = 'Universitas Terbuka';

// Volumetric bounds synchronized verbatim with firebase-blueprint.json & firestore.rules
export const STUDIO_BOUNDS = {
  APP_NAME_MAX: 60,
  APP_SUBTITLE_MAX: 80,
  APP_LOGO_URL_MAX: 120000,
  ANNOUNCEMENT_MAX: 300,
  ANNOUNCEMENT_COUNTDOWN_LABEL_MAX: 60,
  ANNOUNCEMENT_COUNTDOWN_TARGET_MAX: 40,
  MARQUEE_MAX: 300,
  MAX_DISABLED_IDS: 40,
  MAX_FEATURES: 50,
  TITLE_MIN: 2,
  TITLE_MAX: 80,
  SHORT_LABEL_MIN: 2,
  SHORT_LABEL_MAX: 16,
  BADGE_MAX: 40,
  DESC_MIN: 5,
  DESC_MAX: 400,
  ACTION_VALUE_MAX: 500,
  CONTENT_BODY_MAX: 4000,
  BAR_SHORT_LABEL_MAX: 20,
  BAR_SUBTITLE_MAX: 300,
  SORT_ORDER_MIN: 0,
  SORT_ORDER_MAX: 999,
} as const;

export const DEFAULT_APP_ORDER: readonly PortalLauncherId[] = [
  'simulasi',
  'dokumen',
  'drillbit',
  'modul',
  'karil',
  'privasi',
];

export const DEFAULT_PORTAL_STUDIO_CONFIG: PortalStudioConfig = {
  appName: '',
  appSubtitle: '',
  appLogoUrl: '',
  announcementEnabled: false,
  announcementText: '',
  announcementCountdownEnabled: false,
  announcementCountdownLabel: '',
  announcementCountdownTargetAt: '',
  marqueeWelcomeText: '',
  marqueeSubText: '',
  appOrder: [...DEFAULT_APP_ORDER],
  disabledIds: [],
  updatedAt: '',
};

export const BUILTIN_FEATURE_CATALOG: readonly BuiltinFeatureItemMeta[] = [
  {
    key: 'app:simulasi',
    group: 'Sub-Aplikasi Utama',
    label: 'Simulasi Ujian Online (UO)',
    description: 'Portal simulasi 50 soal HOTS lintas prodi PGSD, PAI, dan Kearsipan.',
  },
  {
    key: 'app:dokumen',
    group: 'Sub-Aplikasi Utama',
    label: 'Alat Dokumen & PDF',
    description: 'Konverter Word/JPG/PDF dan kompresor dokumen lokal tanpa watermark.',
  },
  {
    key: 'app:drillbit',
    group: 'Sub-Aplikasi Utama',
    label: 'Pra-Cek Drillbit UT',
    description: 'Pemeriksa Similarity & AI Score dilengkapi sorotan stabilo & bantuan parafrase.',
  },
  {
    key: 'app:modul',
    group: 'Sub-Aplikasi Utama',
    label: 'Pembuat Modul Ajar PGSD',
    description: 'Generator RPP & Modul Ajar Kurikulum Merdeka Deep Learning + LKPD & Flash Card.',
  },
  {
    key: 'app:karil',
    group: 'Sub-Aplikasi Utama',
    label: 'Asisten Karil & Sitasi UT',
    description: 'Generator sitasi APA 7 dari 84 BMP UT dan pembuat kerangka PKP/PKM/Karil (.docx).',
  },
  {
    key: 'app:privasi',
    group: 'Sub-Aplikasi Utama',
    label: 'Kebijakan Privasi',
    description: 'Informasi privasi dan penafian resmi (selalu tersedia demi transparansi aplikasi).',
    lockHideReason: 'Demi keterbukaan informasi aplikasi, menu Kebijakan Privasi disarankan tetap tampil.',
  },
  {
    key: 'panel:sumatif',
    group: 'Panel Simulasi UO',
    label: 'Tes Sumatif per Modul BMP',
    description: 'Latihan singkat per modul BMP di dalam ruang kerja Simulasi Ujian Online.',
  },
  {
    key: 'panel:refleksi',
    group: 'Panel Simulasi UO',
    label: 'Refleksi & Rating Pengembang',
    description: 'Formulir evaluasi diri peserta dan kiriman rating bintang ke Firestore.',
  },
  {
    key: 'panel:panduan',
    group: 'Panel Simulasi UO',
    label: 'Kalkulator Nilai & Ketentuan UO',
    description: 'Simulasi bobot nilai TTM/Tuton/Praktik serta tata tertib ujian.',
  },
  {
    key: 'tool:word-to-pdf',
    group: 'Alat Dokumen',
    label: 'Alat: Word ke PDF',
    description: 'Konversi berkas .docx menjadi dokumen PDF di peramban.',
  },
  {
    key: 'tool:jpg-to-pdf',
    group: 'Alat Dokumen',
    label: 'Alat: JPG ke PDF',
    description: 'Gabungkan gambar JPG/PNG menjadi berkas PDF siap unggah.',
  },
  {
    key: 'tool:pdf-to-word',
    group: 'Alat Dokumen',
    label: 'Alat: PDF ke Word',
    description: 'Ekstrak isi berkas PDF menjadi dokumen Word (.docx).',
  },
  {
    key: 'tool:merge-pdf',
    group: 'Alat Dokumen',
    label: 'Alat: Gabungkan PDF',
    description: 'Susun ulang dan satukan beberapa file PDF menjadi satu dokumen.',
  },
  {
    key: 'tool:compress-jpg',
    group: 'Alat Dokumen',
    label: 'Alat: Kompres JPG',
    description: 'Kecilkan ukuran foto/scan JPG dengan target ukuran aman.',
  },
  {
    key: 'tool:compress-word',
    group: 'Alat Dokumen',
    label: 'Alat: Kompres Word',
    description: 'Optimasi media di dalam berkas .docx agar lebih ringan.',
  },
  {
    key: 'tool:compress-pdf',
    group: 'Alat Dokumen',
    label: 'Alat: Kompres PDF',
    description: 'Kompres ukuran PDF tugas/karil agar memenuhi batas unggah UT.',
  },
];

export const INTERNAL_SHORTCUT_TARGETS: ReadonlyArray<{
  value: string;
  label: string;
}> = [
  { value: 'simulasi:beranda', label: 'Simulasi UO — Beranda & Ringkasan' },
  { value: 'simulasi:matkul', label: 'Simulasi UO — Katalog 84 Mata Kuliah' },
  { value: 'simulasi:sumatif', label: 'Simulasi UO — Tes Sumatif per Modul BMP' },
  { value: 'simulasi:refleksi', label: 'Simulasi UO — Refleksi & Rating' },
  { value: 'simulasi:panduan', label: 'Simulasi UO — Kalkulator Nilai & Ketentuan' },
  { value: 'dokumen', label: 'Alat Dokumen & PDF' },
  { value: 'drillbit', label: 'Pra-Cek Drillbit UT' },
  { value: 'modul', label: 'Pembuat Modul Ajar PGSD' },
  { value: 'karil', label: 'Asisten Karil & Sitasi UT' },
];

export function getCurrentCopyrightYear(now: Date = new Date()): number {
  const year = now.getFullYear();
  return Number.isFinite(year) && year >= 2024 ? year : 2026;
}

export function formatCopyrightNotice(
  appName: string,
  now: Date = new Date()
): string {
  const safeBrand = appName.trim() || DEFAULT_APP_NAME;
  return `Copyright © ${getCurrentCopyrightYear(now)}, by: ${safeBrand}`;
}

export function isValidLauncherId(value: unknown): value is PortalLauncherId {
  return (
    value === 'simulasi' ||
    value === 'dokumen' ||
    value === 'drillbit' ||
    value === 'modul' ||
    value === 'karil' ||
    value === 'privasi'
  );
}

export function isValidCountdownIso(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > STUDIO_BOUNDS.ANNOUNCEMENT_COUNTDOWN_TARGET_MAX) return false;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/.test(trimmed)) return false;
  return !Number.isNaN(Date.parse(trimmed));
}

export function sanitizeCountdownTargetAt(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > STUDIO_BOUNDS.ANNOUNCEMENT_COUNTDOWN_TARGET_MAX) return '';
  const parsed = Date.parse(trimmed);
  if (Number.isNaN(parsed)) return '';
  const iso = new Date(parsed).toISOString();
  return isValidCountdownIso(iso) ? iso : '';
}

export function formatIsoForDateTimeLocalInput(isoString: string): string {
  const safeIso = sanitizeCountdownTargetAt(isoString);
  if (!safeIso) return '';
  const date = new Date(safeIso);
  const pad = (n: number) => String(n).padStart(2, '0');
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

export function parseDateTimeLocalToIso(localValue: string): string {
  const trimmed = String(localValue ?? '').trim();
  if (!trimmed) return '';
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return '';
  return sanitizeCountdownTargetAt(parsed.toISOString());
}

export interface ArduinoCountdownParts {
  valid: boolean;
  expired: boolean;
  totalRemainingMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  segments: {
    dd: string;
    hh: string;
    mm: string;
    ss: string;
  };
}

export function computeArduinoCountdownParts(
  targetIso: string,
  nowMs: number = Date.now()
): ArduinoCountdownParts {
  const safeIso = sanitizeCountdownTargetAt(targetIso);
  if (!safeIso) {
    return {
      valid: false,
      expired: false,
      totalRemainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      segments: { dd: '00', hh: '00', mm: '00', ss: '00' },
    };
  }

  const targetMs = Date.parse(safeIso);
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return {
      valid: true,
      expired: true,
      totalRemainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      segments: { dd: '00', hh: '00', mm: '00', ss: '00' },
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');

  return {
    valid: true,
    expired: false,
    totalRemainingMs: diffMs,
    days,
    hours,
    minutes,
    seconds,
    segments: {
      dd: pad2(days),
      hh: pad2(hours),
      mm: pad2(minutes),
      ss: pad2(seconds),
    },
  };
}

export function clampMarqueeSpeed(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return MARQUEE_SPEED_BOUNDS.DEFAULT;
  const clamped = Math.max(MARQUEE_SPEED_BOUNDS.MIN, Math.min(MARQUEE_SPEED_BOUNDS.MAX, num));
  return Math.round(clamped * 10) / 10;
}

export function computeMarqueeDurations(speedMultiplier: unknown): {
  speed: number;
  heroDurationSec: number;
  subDurationSec: number;
  rainbowDurationSec: number;
} {
  const speed = clampMarqueeSpeed(speedMultiplier);
  const round2 = (v: number) => Math.round(v * 100) / 100;
  return {
    speed,
    heroDurationSec: round2(MARQUEE_SPEED_BOUNDS.HERO_BASE_SEC / speed),
    subDurationSec: round2(MARQUEE_SPEED_BOUNDS.SUB_BASE_SEC / speed),
    rainbowDurationSec: round2(MARQUEE_SPEED_BOUNDS.RAINBOW_BASE_SEC / speed),
  };
}

export function loadSavedMarqueeSpeed(): number {
  if (typeof window === 'undefined') return MARQUEE_SPEED_BOUNDS.DEFAULT;
  try {
    const raw = window.localStorage.getItem(ARDUINO_MARQUEE_SPEED_KEY);
    if (!raw) return MARQUEE_SPEED_BOUNDS.DEFAULT;
    return clampMarqueeSpeed(raw);
  } catch {
    return MARQUEE_SPEED_BOUNDS.DEFAULT;
  }
}

export function saveMarqueeSpeed(speed: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ARDUINO_MARQUEE_SPEED_KEY, String(clampMarqueeSpeed(speed)));
  } catch {
    // Abaikan kegagalan penyimpanan lokal
  }
}

export function sanitizeStudioConfig(raw?: Partial<PortalStudioConfig> | null): PortalStudioConfig {
  const input = raw ?? {};
  const uniqueOrder: PortalLauncherId[] = [];
  if (Array.isArray(input.appOrder)) {
    for (const candidate of input.appOrder) {
      if (isValidLauncherId(candidate) && !uniqueOrder.includes(candidate)) {
        uniqueOrder.push(candidate);
      }
    }
  }
  for (const fallbackId of DEFAULT_APP_ORDER) {
    if (!uniqueOrder.includes(fallbackId)) {
      uniqueOrder.push(fallbackId);
    }
  }

  const disabledSet = new Set<string>();
  if (Array.isArray(input.disabledIds)) {
    for (const item of input.disabledIds) {
      if (typeof item === 'string') {
        const cleaned = item.trim();
        // Kunci privasi & pengembang tidak pernah disembunyikan demi transparansi & pemulihan
        if (cleaned && cleaned !== 'app:privasi' && cleaned !== 'app:pengembang') {
          disabledSet.add(cleaned);
          if (disabledSet.size >= STUDIO_BOUNDS.MAX_DISABLED_IDS) break;
        }
      }
    }
  }

  const rawLogo = String(input.appLogoUrl ?? '').trim();
  const safeLogo = isSafeLogoSource(rawLogo) ? rawLogo : '';

  return {
    appName: String(input.appName ?? '').trim().slice(0, STUDIO_BOUNDS.APP_NAME_MAX),
    appSubtitle: String(input.appSubtitle ?? '').trim().slice(0, STUDIO_BOUNDS.APP_SUBTITLE_MAX),
    appLogoUrl: safeLogo,
    announcementEnabled: Boolean(input.announcementEnabled),
    announcementText: String(input.announcementText ?? '').trim().slice(0, STUDIO_BOUNDS.ANNOUNCEMENT_MAX),
    announcementCountdownEnabled: Boolean(input.announcementCountdownEnabled),
    announcementCountdownLabel: String(input.announcementCountdownLabel ?? '')
      .trim()
      .slice(0, STUDIO_BOUNDS.ANNOUNCEMENT_COUNTDOWN_LABEL_MAX),
    announcementCountdownTargetAt: sanitizeCountdownTargetAt(input.announcementCountdownTargetAt),
    marqueeWelcomeText: String(input.marqueeWelcomeText ?? '').trim().slice(0, STUDIO_BOUNDS.MARQUEE_MAX),
    marqueeSubText: String(input.marqueeSubText ?? '').trim().slice(0, STUDIO_BOUNDS.MARQUEE_MAX),
    appOrder: uniqueOrder,
    disabledIds: Array.from(disabledSet),
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : '',
  };
}

export function resolveAppBranding(
  config: Pick<PortalStudioConfig, 'appName' | 'appSubtitle' | 'appLogoUrl'>,
  defaultLogoSrc: string
): ResolvedAppBranding {
  const cleanName = config.appName.trim();
  const cleanSubtitle = config.appSubtitle.trim();
  const cleanLogo = isSafeLogoSource(config.appLogoUrl) ? config.appLogoUrl.trim() : '';

  const appName = cleanName || DEFAULT_APP_NAME;
  const appSubtitle = cleanSubtitle || DEFAULT_APP_SUBTITLE;
  const fullTitle = appSubtitle ? `${appName} · ${appSubtitle}` : appName;

  return {
    appName,
    appSubtitle,
    fullTitle,
    logoSrc: cleanLogo || defaultLogoSrc,
    isCustomName: cleanName.length > 0 || cleanSubtitle.length > 0,
    isCustomLogo: cleanLogo.length > 0,
  };
}

export function isFeatureDisabled(
  config: PortalStudioConfig,
  featureKey: string
): boolean {
  if (!featureKey || featureKey === 'app:privasi') return false;
  return config.disabledIds.includes(featureKey);
}

export function reorderArrayItem(
  order: readonly PortalLauncherId[],
  index: number,
  direction: -1 | 1
): PortalLauncherId[] {
  const targetIndex = index + direction;
  if (index < 0 || index >= order.length || targetIndex < 0 || targetIndex >= order.length) {
    return [...order];
  }
  const next = [...order];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function resolveEffectiveLauncherBars(
  config: PortalStudioConfig,
  overrides: Partial<Record<PortalLauncherId, PortalBarOverride>>
): PortalLauncherBarMeta[] {
  const baseById = new Map<PortalLauncherId, PortalLauncherBarMeta>(
    PORTAL_LAUNCHER_BARS.map((bar) => [bar.id, bar])
  );
  const sanitizedConfig = sanitizeStudioConfig(config);

  const resolved: PortalLauncherBarMeta[] = [];
  for (const id of sanitizedConfig.appOrder) {
    const base = baseById.get(id);
    if (!base) continue;
    if (isFeatureDisabled(sanitizedConfig, `app:${id}`)) {
      continue;
    }
    const ov = overrides[id];
    if (ov) {
      resolved.push({
        ...base,
        shortLabel: ov.shortLabel.trim() || base.shortLabel,
        title: ov.title.trim() || base.title,
        badgeText: ov.badgeText.trim(),
        subtitle: ov.subtitle.trim() || base.subtitle,
      });
    } else {
      resolved.push(base);
    }
  }
  return resolved;
}

export interface CustomFeatureValidationResult {
  valid: boolean;
  error: string | null;
  sanitized: Omit<DeveloperCustomFeature, 'createdAt' | 'updatedAt'>;
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(trimmed);
}

export function isSafeLogoSource(rawLogo: string): boolean {
  const trimmed = rawLogo.trim();
  if (!trimmed) return true;
  if (trimmed.length > STUDIO_BOUNDS.APP_LOGO_URL_MAX) return false;
  if (isSafeHttpUrl(trimmed)) return true;
  return /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed);
}

export async function processUploadedLogoFile(file: File): Promise<string> {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Pilih file gambar yang valid (PNG, JPG, WebP, atau SVG).');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Ukuran file logo maksimal 5 MB.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Gagal membaca berkas gambar.'));
      }
    };
    reader.onerror = () => reject(new Error('Berkas gambar tidak dapat dibaca.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Format gambar tidak didukung oleh peramban.'));
    image.src = rawDataUrl;
  });

  const trySizes = [192, 144, 112];
  for (const dim of trySizes) {
    const canvas = document.createElement('canvas');
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');
    if (!ctx) break;
    ctx.clearRect(0, 0, dim, dim);

    const scale = Math.min(dim / (img.width || dim), dim / (img.height || dim));
    const drawW = Math.round((img.width || dim) * scale);
    const drawH = Math.round((img.height || dim) * scale);
    const offsetX = Math.round((dim - drawW) / 2);
    const offsetY = Math.round((dim - drawH) / 2);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    const webpUrl = canvas.toDataURL('image/webp', 0.88);
    if (webpUrl.startsWith('data:image/webp;base64,') && webpUrl.length <= STUDIO_BOUNDS.APP_LOGO_URL_MAX) {
      return webpUrl;
    }

    const pngUrl = canvas.toDataURL('image/png');
    if (pngUrl.startsWith('data:image/png;base64,') && pngUrl.length <= STUDIO_BOUNDS.APP_LOGO_URL_MAX) {
      return pngUrl;
    }

    const jpegUrl = canvas.toDataURL('image/jpeg', 0.85);
    if (jpegUrl.startsWith('data:image/jpeg;base64,') && jpegUrl.length <= STUDIO_BOUNDS.APP_LOGO_URL_MAX) {
      return jpegUrl;
    }
  }

  throw new Error('Ukuran logo hasil optimasi terlalu besar untuk disimpan ke cloud. Gunakan logo lebih sederhana atau URL https://.');
}

export function generateSafeFeatureId(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `feat-${slug || 'custom'}-${suffix}`.slice(0, 64);
}

export function validateCustomFeatureInput(
  raw: Partial<DeveloperCustomFeature> & { id?: string }
): CustomFeatureValidationResult {
  const title = String(raw.title ?? '').trim().slice(0, STUDIO_BOUNDS.TITLE_MAX);
  const shortLabel = String(raw.shortLabel ?? '').trim().slice(0, STUDIO_BOUNDS.SHORT_LABEL_MAX);
  const badgeText = String(raw.badgeText ?? '').trim().slice(0, STUDIO_BOUNDS.BADGE_MAX);
  const description = String(raw.description ?? '').trim().slice(0, STUDIO_BOUNDS.DESC_MAX);
  const category: DeveloperFeatureCategory =
    raw.category === 'sub-app' ||
    raw.category === 'tool' ||
    raw.category === 'panduan' ||
    raw.category === 'tautan'
      ? raw.category
      : 'panduan';
  const actionType: DeveloperFeatureActionType =
    raw.actionType === 'guide-panel' ||
    raw.actionType === 'internal-shortcut' ||
    raw.actionType === 'external-link'
      ? raw.actionType
      : 'guide-panel';
  const actionValue = String(raw.actionValue ?? '').trim().slice(0, STUDIO_BOUNDS.ACTION_VALUE_MAX);
  const contentBody = String(raw.contentBody ?? '').trim().slice(0, STUDIO_BOUNDS.CONTENT_BODY_MAX);
  const accentColor: DeveloperFeatureAccent =
    raw.accentColor === 'blue' ||
    raw.accentColor === 'emerald' ||
    raw.accentColor === 'amber' ||
    raw.accentColor === 'indigo' ||
    raw.accentColor === 'rose'
      ? raw.accentColor
      : 'blue';
  const enabled = raw.enabled !== undefined ? Boolean(raw.enabled) : true;
  const parsedSort = Number(raw.sortOrder);
  const sortOrder = Number.isFinite(parsedSort)
    ? Math.max(
        STUDIO_BOUNDS.SORT_ORDER_MIN,
        Math.min(STUDIO_BOUNDS.SORT_ORDER_MAX, Math.round(parsedSort))
      )
    : 10;

  const cleanId =
    raw.id && /^[a-zA-Z0-9_-]{1,128}$/.test(raw.id)
      ? raw.id
      : generateSafeFeatureId(title);

  let error: string | null = null;
  if (title.length < STUDIO_BOUNDS.TITLE_MIN) {
    error = 'Judul fitur minimal 2 karakter.';
  } else if (shortLabel.length < STUDIO_BOUNDS.SHORT_LABEL_MIN) {
    error = 'Label singkat minimal 2 karakter (maksimal 16 karakter).';
  } else if (description.length < STUDIO_BOUNDS.DESC_MIN) {
    error = 'Deskripsi fitur minimal 5 karakter.';
  } else if (actionType === 'external-link' && !isSafeHttpUrl(actionValue)) {
    error = 'Tautan eksternal harus diawali https:// atau http:// yang valid.';
  } else if (
    actionType === 'internal-shortcut' &&
    !INTERNAL_SHORTCUT_TARGETS.some((t) => t.value === actionValue)
  ) {
    error = 'Pilih target pintasan internal yang valid.';
  } else if (actionType === 'guide-panel' && contentBody.length < 5) {
    error = 'Isi panduan / konten panel minimal 5 karakter.';
  }

  return {
    valid: error === null,
    error,
    sanitized: {
      id: cleanId,
      title,
      shortLabel,
      badgeText,
      category,
      description,
      actionType,
      actionValue,
      contentBody,
      accentColor,
      enabled,
      sortOrder,
    },
  };
}

export function sortCustomFeatures(
  features: readonly DeveloperCustomFeature[]
): DeveloperCustomFeature[] {
  return [...features].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.title.localeCompare(b.title, 'id');
  });
}

export function exportStudioBackupJson(snapshot: DeveloperStudioSnapshot): string {
  return JSON.stringify(
    {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      config: sanitizeStudioConfig(snapshot.config),
      customFeatures: sortCustomFeatures(snapshot.customFeatures),
      barOverrides: snapshot.barOverrides,
    },
    null,
    2
  );
}

export function parseStudioBackupJson(rawJson: string): {
  valid: boolean;
  error?: string;
  snapshot?: DeveloperStudioSnapshot;
} {
  try {
    const parsed = JSON.parse(rawJson) as Partial<{
      config: Partial<PortalStudioConfig>;
      customFeatures: Array<Partial<DeveloperCustomFeature>>;
      barOverrides: Partial<Record<PortalLauncherId, Partial<PortalBarOverride>>>;
    }>;

    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, error: 'Format cadangan JSON tidak valid.' };
    }

    const config = sanitizeStudioConfig(parsed.config);
    const customFeatures: DeveloperCustomFeature[] = [];
    if (Array.isArray(parsed.customFeatures)) {
      for (const item of parsed.customFeatures.slice(0, STUDIO_BOUNDS.MAX_FEATURES)) {
        const res = validateCustomFeatureInput(item);
        if (res.valid) {
          customFeatures.push({
            ...res.sanitized,
            createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
            updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
          });
        }
      }
    }

    const barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>> = {};
    if (parsed.barOverrides && typeof parsed.barOverrides === 'object') {
      for (const [key, val] of Object.entries(parsed.barOverrides)) {
        if (isValidLauncherId(key) && val && typeof val === 'object') {
          barOverrides[key] = {
            id: key,
            shortLabel: String(val.shortLabel ?? '').trim().slice(0, STUDIO_BOUNDS.BAR_SHORT_LABEL_MAX),
            title: String(val.title ?? '').trim().slice(0, STUDIO_BOUNDS.TITLE_MAX),
            badgeText: String(val.badgeText ?? '').trim().slice(0, STUDIO_BOUNDS.BADGE_MAX),
            subtitle: String(val.subtitle ?? '').trim().slice(0, STUDIO_BOUNDS.BAR_SUBTITLE_MAX),
            updatedAt: typeof val.updatedAt === 'string' ? val.updatedAt : '',
          };
        }
      }
    }

    return {
      valid: true,
      snapshot: {
        config,
        customFeatures,
        barOverrides,
      },
    };
  } catch {
    return { valid: false, error: 'File JSON rusak atau tidak dapat dibaca.' };
  }
}

export function loadCachedStudioSnapshot(): DeveloperStudioSnapshot {
  if (typeof window === 'undefined') {
    return {
      config: { ...DEFAULT_PORTAL_STUDIO_CONFIG, appOrder: [...DEFAULT_APP_ORDER], disabledIds: [] },
      customFeatures: [],
      barOverrides: {},
    };
  }
  try {
    const raw = window.localStorage.getItem(STUDIO_LOCAL_CACHE_KEY);
    if (!raw) {
      return {
        config: { ...DEFAULT_PORTAL_STUDIO_CONFIG, appOrder: [...DEFAULT_APP_ORDER], disabledIds: [] },
        customFeatures: [],
        barOverrides: {},
      };
    }
    const parsed = parseStudioBackupJson(raw);
    if (parsed.valid && parsed.snapshot) {
      return parsed.snapshot;
    }
  } catch {
    // Abaikan kegagalan localStorage
  }
  return {
    config: { ...DEFAULT_PORTAL_STUDIO_CONFIG, appOrder: [...DEFAULT_APP_ORDER], disabledIds: [] },
    customFeatures: [],
    barOverrides: {},
  };
}

export function saveCachedStudioSnapshot(snapshot: DeveloperStudioSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDIO_LOCAL_CACHE_KEY, exportStudioBackupJson(snapshot));
  } catch {
    // Abaikan bila quota penuh
  }
}

export interface LocalStorageEntryInfo {
  key: string;
  bytes: number;
  preview: string;
}

export function inspectBrowserLocalStorage(): LocalStorageEntryInfo[] {
  if (typeof window === 'undefined') return [];
  const entries: LocalStorageEntryInfo[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      const val = window.localStorage.getItem(key) ?? '';
      const bytes = new TextEncoder().encode(val).length;
      entries.push({
        key,
        bytes,
        preview: val.length > 140 ? `${val.slice(0, 140)}…` : val,
      });
    }
  } catch {
    return [];
  }
  return entries.sort((a, b) => b.bytes - a.bytes);
}
