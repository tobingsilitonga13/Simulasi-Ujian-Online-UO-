export type VisitorDeviceType = 'Desktop' | 'Mobile' | 'Tablet';
export type VisitorEventType = 'visit' | 'feature' | 'exam';
export type VisitorRoleType = 'pengunjung' | 'pengembang';
export type VisitorTimeRangeFilter = 'all' | 'today' | '7d' | '30d';

export interface VisitorLogEntry {
  id: string;
  visitorKey: string;
  displayName: string;
  appSection: string;
  eventType: VisitorEventType;
  deviceType: VisitorDeviceType;
  deviceBrand: string;
  browserName: string;
  osName: string;
  screenSize: string;
  referrerHost: string;
  visitorType: VisitorRoleType;
  visitedAt: string;
}

export interface VisitorEnvironmentSnapshot {
  visitorKey: string;
  displayName: string;
  appSection: string;
  eventType: VisitorEventType;
  deviceType: VisitorDeviceType;
  deviceBrand: string;
  browserName: string;
  osName: string;
  screenSize: string;
  referrerHost: string;
  visitorType: VisitorRoleType;
}

export const VISITOR_KEY_STORAGE_KEY = 'mrt_visitor_key_v1';
export const VISITOR_SESSION_LOGGED_KEY = 'mrt_visitor_session_logged_v1';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VISITOR_BOUNDS = {
  VISITOR_KEY_MIN: 4,
  VISITOR_KEY_MAX: 32,
  DISPLAY_NAME_MAX: 80,
  APP_SECTION_MIN: 2,
  APP_SECTION_MAX: 80,
  DEVICE_BRAND_MAX: 80,
  BROWSER_NAME_MAX: 40,
  OS_NAME_MAX: 40,
  SCREEN_SIZE_MAX: 24,
  REFERRER_HOST_MAX: 120,
} as const;

export const APP_SECTION_LABELS: Record<string, string> = {
  launcher: 'Beranda Portal',
  simulasi: 'Simulasi UO',
  dokumen: 'Alat Dokumen & PDF',
  drillbit: 'Pra-Cek Drillbit UT',
  modul: 'Modul Ajar PGSD',
  karil: 'Karil & Sitasi UT',
};

export function formatAppSectionLabel(section: string): string {
  const clean = section.trim();
  if (!clean) return 'Beranda Portal';
  if (clean in APP_SECTION_LABELS) return APP_SECTION_LABELS[clean];
  if (clean.startsWith('ujian:')) {
    return `Ujian ${clean.slice(6)}`;
  }
  return clean;
}

export function detectDeviceType(userAgent: string, viewportWidth?: number): VisitorDeviceType {
  const ua = userAgent.toLowerCase();
  if (/(ipad|tablet|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'Tablet';
  }
  if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) {
    return 'Mobile';
  }
  if (typeof viewportWidth === 'number' && viewportWidth > 0 && viewportWidth < 768) {
    return 'Mobile';
  }
  if (typeof viewportWidth === 'number' && viewportWidth >= 768 && viewportWidth <= 1024 && /touch/i.test(ua)) {
    return 'Tablet';
  }
  return 'Desktop';
}

export function detectBrowserName(userAgent: string): string {
  const ua = userAgent;
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\//i.test(ua) || /Opera/i.test(ua)) return 'Opera';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  if (/Firefox\//i.test(ua) || /FxiOS\//i.test(ua)) return 'Firefox';
  if (/Chrome\//i.test(ua) || /CriOS\//i.test(ua)) return 'Chrome';
  if (/Safari\//i.test(ua)) return 'Safari';
  return 'Browser Lainnya';
}

export function detectOsName(userAgent: string): string {
  const ua = userAgent;
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows NT/i.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'OS Lainnya';
}

const GENERIC_DEVICE_MODEL_TOKENS = new Set([
  '',
  'k',
  'wv',
  'linux',
  'android',
  'mobile',
  'tablet',
  'unknown',
  'generic',
]);

function normalizeDeviceModelLabel(rawModel: string): string {
  return rawModel.replace(/\s+/g, ' ').trim();
}

function classifyBrandFromModelToken(modelToken: string): string | null {
  const clean = normalizeDeviceModelLabel(modelToken);
  if (!clean || GENERIC_DEVICE_MODEL_TOKENS.has(clean.toLowerCase())) {
    return null;
  }

  if (/^samsung\b/i.test(clean)) {
    return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(SM-|GT-|SCH-|SHV-|SC-|Galaxy\b)/i.test(clean)) {
    return `Samsung ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/\bPOCO\b|^POCO\s/i.test(clean)) {
    return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/\bRedmi\b|^Redmi\s/i.test(clean)) {
    return `Xiaomi ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Xiaomi|Mi\s|2[1-5]\d{5,}[A-Z]?|M2\d{3,})/i.test(clean)) {
    return /^Xiaomi/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Xiaomi (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(OPPO\b|CPH\d|PE[A-Z0-9]{4}|PG[A-Z0-9]{4}|PH[A-Z0-9]{4})/i.test(clean)) {
    return /^OPPO/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `OPPO (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(iQOO\b|I2\d{3})/i.test(clean)) {
    return /^iQOO/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `iQOO (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(vivo\b|V2\d{3})/i.test(clean)) {
    return /^vivo/i.test(clean)
      ? `vivo${clean.slice(4)}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `vivo (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(realme\b|RMX\d)/i.test(clean)) {
    return /^realme/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `realme (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Infinix\b|X6\d{2,})/i.test(clean)) {
    return /^Infinix/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Infinix (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(TECNO\b|KJ\d|CK\d|CL\d|LH\d)/i.test(clean)) {
    return /^TECNO/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `TECNO (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^itel\b/i.test(clean)) {
    return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^Pixel\b/i.test(clean)) {
    return `Google ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(ASUS|ROG|ZenFone|VivoBook|ZenBook|TUF\b)/i.test(clean)) {
    return /^ASUS/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `ASUS ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(HUAWEI\b|BLA-|ELS-|NOH-|ANA-|JLN-)/i.test(clean)) {
    return /^HUAWEI/i.test(clean)
      ? `Huawei${clean.slice(6)}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Huawei (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(HONOR\b|ANY-|CMA-)/i.test(clean)) {
    return /^HONOR/i.test(clean)
      ? `Honor${clean.slice(5)}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Honor (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(OnePlus|ONEPLUS|NE2\d|LE2\d)/i.test(clean)) {
    return /^OnePlus/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `OnePlus (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^Nokia\b/i.test(clean)) {
    return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Sony|Xperia|XQ-|SO-)/i.test(clean)) {
    return /^Sony/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Sony (${clean})`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Lenovo|ThinkPad|IdeaPad|Yoga|Legion|TB-)/i.test(clean)) {
    return /^Lenovo/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Lenovo ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Acer|Aspire|Nitro|Swift|Predator|TravelMate)/i.test(clean)) {
    return /^Acer/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Acer ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(HP\s|Pavilion|Envy|Spectre|EliteBook|ProBook|Victus|OMEN)/i.test(clean)) {
    return /^HP\b/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `HP ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Dell|Inspiron|Latitude|XPS|Vostro)/i.test(clean)) {
    return /^Dell/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Dell ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(MSI\b|Katana|Cyborg|GF63|Modern)/i.test(clean)) {
    return /^MSI/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `MSI ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Axioo|MyBook|Pongo|Hype\b)/i.test(clean)) {
    return /^Axioo/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Axioo ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^(Advan|Workplus|Soulmate)/i.test(clean)) {
    return /^Advan/i.test(clean)
      ? clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX)
      : `Advan ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^Zyrex\b/i.test(clean)) {
    return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  if (/^Surface\b/i.test(clean)) {
    return `Microsoft ${clean}`.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
  }
  return clean.slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX);
}

export function detectFallbackDeviceBrand(deviceType: VisitorDeviceType, osName: string): string {
  if (osName === 'iOS') return deviceType === 'Tablet' ? 'Apple iPad' : 'Apple iPhone';
  if (osName === 'macOS') return 'Apple MacBook / Mac';
  if (osName === 'Windows') return 'Laptop / PC Windows';
  if (osName === 'Linux') return 'Laptop / PC Linux';
  if (osName === 'Android') return deviceType === 'Tablet' ? 'Tablet Android' : 'HP Android';
  return deviceType === 'Desktop' ? 'Laptop / PC' : deviceType === 'Tablet' ? 'Tablet' : 'Smartphone';
}

export function detectDeviceBrand(userAgent: string, highEntropyModel?: string): string {
  const highModel = normalizeDeviceModelLabel(highEntropyModel ?? '');
  const classifiedHigh = classifyBrandFromModelToken(highModel);
  if (classifiedHigh) {
    return classifiedHigh;
  }

  const ua = userAgent || '';
  if (/iPhone/i.test(ua)) return 'Apple iPhone';
  if (/iPad/i.test(ua)) return 'Apple iPad';
  if (/iPod/i.test(ua)) return 'Apple iPod';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'Apple MacBook / Mac';
  if (/\bCrOS\b/i.test(ua)) return 'Chromebook';

  const androidMatch = ua.match(
    /Android\s+[^;]+;\s*(?:[a-z]{2}(?:-[A-Za-z0-9]+)?;\s*)?([^;)]+?)\s*(?:Build\/|[;)])/i
  );
  if (androidMatch && androidMatch[1]) {
    const classifiedUaModel = classifyBrandFromModelToken(androidMatch[1]);
    if (classifiedUaModel) {
      return classifiedUaModel;
    }
  }

  if (/SamsungBrowser/i.test(ua)) return 'Samsung Galaxy';
  if (/HeyTapBrowser|\bOPPO\b/i.test(ua)) return 'OPPO';
  if (/VivoBrowser|\bvivo\b/i.test(ua)) return 'vivo';
  if (/MiuiBrowser|\bXiaomi\b|\bRedmi\b/i.test(ua)) return 'Xiaomi / Redmi';
  if (/\bPOCO\b/i.test(ua)) return 'POCO';
  if (/RealmeBrowser|\brealme\b/i.test(ua)) return 'realme';
  if (/Infinix/i.test(ua)) return 'Infinix';
  if (/TECNO/i.test(ua)) return 'TECNO';
  if (/Huawei|Petal/i.test(ua)) return 'Huawei';

  if (/Windows NT/i.test(ua)) {
    if (/\bASUS\b/i.test(ua)) return 'Laptop ASUS (Windows)';
    if (/\bLenovo\b/i.test(ua)) return 'Laptop Lenovo (Windows)';
    if (/\bAcer\b/i.test(ua)) return 'Laptop Acer (Windows)';
    if (/\bDell\b/i.test(ua)) return 'Laptop Dell (Windows)';
    if (/\bMSI\b/i.test(ua)) return 'Laptop MSI (Windows)';
    if (/\bHP\b/i.test(ua)) return 'Laptop HP (Windows)';
    if (/\bAxioo\b/i.test(ua)) return 'Laptop Axioo (Windows)';
    if (/\bAdvan\b/i.test(ua)) return 'Laptop Advan (Windows)';
    return 'Laptop / PC Windows';
  }

  if (/Android/i.test(ua)) {
    return /Mobi/i.test(ua) ? 'HP Android' : 'Tablet Android';
  }
  if (/Linux/i.test(ua)) return 'Laptop / PC Linux';
  return 'Perangkat Lainnya';
}

export function extractReferrerHost(rawReferrer: string, currentHost?: string): string {
  const trimmed = rawReferrer.trim();
  if (!trimmed) return 'Langsung';
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./i, '').slice(0, VISITOR_BOUNDS.REFERRER_HOST_MAX);
    if (!host) return 'Langsung';
    if (currentHost && host.toLowerCase() === currentHost.replace(/^www\./i, '').toLowerCase()) {
      return 'Navigasi Internal';
    }
    return host;
  } catch {
    return 'Langsung';
  }
}

export function getOrCreateVisitorKey(): string {
  if (typeof window === 'undefined') return 'v-server01';
  try {
    const existing = window.localStorage.getItem(VISITOR_KEY_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{4,32}$/.test(existing)) {
      return existing;
    }
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    const timePart = Date.now().toString(36).slice(-4).toUpperCase();
    const created = `V-${timePart}${rand}`.slice(0, VISITOR_BOUNDS.VISITOR_KEY_MAX);
    window.localStorage.setItem(VISITOR_KEY_STORAGE_KEY, created);
    return created;
  } catch {
    return `V-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  }
}

export function generateVisitorLogId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `vlog-${Date.now()}-${rand}`;
}

export function buildFirestoreVisitorPayload(input: VisitorEnvironmentSnapshot): {
  visitorKey: string;
  displayName: string;
  appSection: string;
  eventType: VisitorEventType;
  deviceType: VisitorDeviceType;
  deviceBrand: string;
  browserName: string;
  osName: string;
  screenSize: string;
  referrerHost: string;
  visitorType: VisitorRoleType;
} {
  const safeKey = input.visitorKey.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, VISITOR_BOUNDS.VISITOR_KEY_MAX);
  const visitorKey = safeKey.length >= VISITOR_BOUNDS.VISITOR_KEY_MIN ? safeKey : 'V-ANON01';
  const displayName = input.displayName.trim().slice(0, VISITOR_BOUNDS.DISPLAY_NAME_MAX);
  const rawSection = input.appSection.trim().slice(0, VISITOR_BOUNDS.APP_SECTION_MAX);
  const appSection = rawSection.length >= VISITOR_BOUNDS.APP_SECTION_MIN ? rawSection : 'launcher';
  const eventType: VisitorEventType =
    input.eventType === 'feature' || input.eventType === 'exam' ? input.eventType : 'visit';
  const deviceType: VisitorDeviceType =
    input.deviceType === 'Mobile' || input.deviceType === 'Tablet' ? input.deviceType : 'Desktop';
  const browserName = input.browserName.trim().slice(0, VISITOR_BOUNDS.BROWSER_NAME_MAX) || 'Browser Lainnya';
  const osName = input.osName.trim().slice(0, VISITOR_BOUNDS.OS_NAME_MAX) || 'OS Lainnya';
  const deviceBrand =
    input.deviceBrand.trim().slice(0, VISITOR_BOUNDS.DEVICE_BRAND_MAX) ||
    detectFallbackDeviceBrand(deviceType, osName);
  const screenSize = input.screenSize.trim().slice(0, VISITOR_BOUNDS.SCREEN_SIZE_MAX) || '0x0';
  const referrerHost = input.referrerHost.trim().slice(0, VISITOR_BOUNDS.REFERRER_HOST_MAX) || 'Langsung';
  const visitorType: VisitorRoleType = input.visitorType === 'pengembang' ? 'pengembang' : 'pengunjung';

  return {
    visitorKey,
    displayName,
    appSection,
    eventType,
    deviceType,
    deviceBrand,
    browserName,
    osName,
    screenSize,
    referrerHost,
    visitorType,
  };
}

export interface VisitorAnalyticsSummary {
  totalHits: number;
  uniqueVisitors: number;
  activeLast15Min: number;
  hitsLast24Hours: number;
  namedVisitorsCount: number;
  topSection: { section: string; label: string; count: number } | null;
  sectionBreakdown: Array<{ section: string; label: string; count: number; percent: number }>;
  deviceBreakdown: Array<{ device: VisitorDeviceType; count: number; percent: number }>;
  brandBreakdown: Array<{ brand: string; count: number; percent: number }>;
  browserBreakdown: Array<{ browser: string; count: number; percent: number }>;
  dailyTrend: Array<{ dateKey: string; label: string; hits: number; uniqueVisitors: number }>;
  visitorVisitCounts: Record<string, number>;
}

export function filterVisitorLogs(
  logs: readonly VisitorLogEntry[],
  options: {
    searchQuery?: string;
    deviceFilter?: 'all' | VisitorDeviceType;
    timeRange?: VisitorTimeRangeFilter;
    hideDeveloperTraffic?: boolean;
    nowMs?: number;
  }
): VisitorLogEntry[] {
  const nowMs = options.nowMs ?? Date.now();
  const q = (options.searchQuery ?? '').trim().toLowerCase();
  const deviceFilter = options.deviceFilter ?? 'all';
  const timeRange = options.timeRange ?? 'all';
  const hideDev = Boolean(options.hideDeveloperTraffic);

  const todayStart = new Date(nowMs);
  todayStart.setHours(0, 0, 0, 0);
  const cutoffMs =
    timeRange === 'today'
      ? todayStart.getTime()
      : timeRange === '7d'
        ? nowMs - 7 * 86400_000
        : timeRange === '30d'
          ? nowMs - 30 * 86400_000
          : 0;

  return logs.filter((entry) => {
    if (hideDev && entry.visitorType === 'pengembang') return false;
    if (deviceFilter !== 'all' && entry.deviceType !== deviceFilter) return false;
    if (cutoffMs > 0) {
      const ts = Date.parse(entry.visitedAt);
      if (Number.isNaN(ts) || ts < cutoffMs) return false;
    }
    if (!q) return true;
    const sectionLabel = formatAppSectionLabel(entry.appSection).toLowerCase();
    return (
      entry.visitorKey.toLowerCase().includes(q) ||
      entry.displayName.toLowerCase().includes(q) ||
      entry.appSection.toLowerCase().includes(q) ||
      sectionLabel.includes(q) ||
      entry.deviceType.toLowerCase().includes(q) ||
      entry.deviceBrand.toLowerCase().includes(q) ||
      entry.browserName.toLowerCase().includes(q) ||
      entry.osName.toLowerCase().includes(q) ||
      entry.referrerHost.toLowerCase().includes(q)
    );
  });
}

function getLocalDateKey(ms: number): string {
  const d = new Date(ms);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function computeVisitorAnalyticsSummary(
  logs: readonly VisitorLogEntry[],
  nowMs: number = Date.now()
): VisitorAnalyticsSummary {
  const totalHits = logs.length;
  const uniqueSet = new Set<string>();
  const active15MinSet = new Set<string>();
  const namedSet = new Set<string>();
  let hitsLast24Hours = 0;

  const sectionCounts = new Map<string, number>();
  const deviceCounts = new Map<VisitorDeviceType, number>([
    ['Mobile', 0],
    ['Desktop', 0],
    ['Tablet', 0],
  ]);
  const browserCounts = new Map<string, number>();
  const brandCounts = new Map<string, number>();
  const visitorVisitCounts: Record<string, number> = {};

  // Build last 7 days buckets (oldest -> newest)
  const dayBuckets: Array<{
    dateKey: string;
    label: string;
    hits: number;
    visitors: Set<string>;
  }> = [];
  const dayMap = new Map<string, (typeof dayBuckets)[number]>();
  for (let i = 6; i >= 0; i -= 1) {
    const dayMs = nowMs - i * 86400_000;
    const dateKey = getLocalDateKey(dayMs);
    const d = new Date(dayMs);
    const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    const bucket = { dateKey, label, hits: 0, visitors: new Set<string>() };
    dayBuckets.push(bucket);
    dayMap.set(dateKey, bucket);
  }

  for (const entry of logs) {
    uniqueSet.add(entry.visitorKey);
    visitorVisitCounts[entry.visitorKey] = (visitorVisitCounts[entry.visitorKey] ?? 0) + 1;
    if (entry.displayName.trim()) {
      namedSet.add(entry.visitorKey);
    }

    const ts = Date.parse(entry.visitedAt);
    if (!Number.isNaN(ts)) {
      if (nowMs - ts <= 15 * 60_000) {
        active15MinSet.add(entry.visitorKey);
      }
      if (nowMs - ts <= 24 * 3600_000) {
        hitsLast24Hours += 1;
      }
      const key = getLocalDateKey(ts);
      const bucket = dayMap.get(key);
      if (bucket) {
        bucket.hits += 1;
        bucket.visitors.add(entry.visitorKey);
      }
    }

    sectionCounts.set(entry.appSection, (sectionCounts.get(entry.appSection) ?? 0) + 1);
    deviceCounts.set(entry.deviceType, (deviceCounts.get(entry.deviceType) ?? 0) + 1);
    browserCounts.set(entry.browserName, (browserCounts.get(entry.browserName) ?? 0) + 1);
    const brandLabel = entry.deviceBrand.trim() || detectFallbackDeviceBrand(entry.deviceType, entry.osName);
    brandCounts.set(brandLabel, (brandCounts.get(brandLabel) ?? 0) + 1);
  }

  const sectionBreakdown = Array.from(sectionCounts.entries())
    .map(([section, count]) => ({
      section,
      label: formatAppSectionLabel(section),
      count,
      percent: totalHits > 0 ? Math.round((count / totalHits) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const deviceBreakdown = (['Mobile', 'Desktop', 'Tablet'] as const)
    .map((device) => {
      const count = deviceCounts.get(device) ?? 0;
      return {
        device,
        count,
        percent: totalHits > 0 ? Math.round((count / totalHits) * 100) : 0,
      };
    })
    .sort((a, b) => b.count - a.count);

  const brandBreakdown = Array.from(brandCounts.entries())
    .map(([brand, count]) => ({
      brand,
      count,
      percent: totalHits > 0 ? Math.round((count / totalHits) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const browserBreakdown = Array.from(browserCounts.entries())
    .map(([browser, count]) => ({
      browser,
      count,
      percent: totalHits > 0 ? Math.round((count / totalHits) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const dailyTrend = dayBuckets.map((b) => ({
    dateKey: b.dateKey,
    label: b.label,
    hits: b.hits,
    uniqueVisitors: b.visitors.size,
  }));

  return {
    totalHits,
    uniqueVisitors: uniqueSet.size,
    activeLast15Min: active15MinSet.size,
    hitsLast24Hours,
    namedVisitorsCount: namedSet.size,
    topSection: sectionBreakdown[0]
      ? {
          section: sectionBreakdown[0].section,
          label: sectionBreakdown[0].label,
          count: sectionBreakdown[0].count,
        }
      : null,
    sectionBreakdown,
    deviceBreakdown,
    brandBreakdown,
    browserBreakdown,
    dailyTrend,
    visitorVisitCounts,
  };
}

function escapeCsvCell(raw: string): string {
  const safe = raw.replace(/"/g, '""');
  return `"${safe}"`;
}

export function exportVisitorLogsToCsv(logs: readonly VisitorLogEntry[]): string {
  const headers = [
    'Waktu Kunjungan',
    'ID Pengunjung',
    'Nama Tampilan',
    'Jenis',
    'Halaman / Fitur',
    'Aktivitas',
    'Perangkat',
    'Merk HP / Laptop',
    'Browser',
    'Sistem Operasi',
    'Ukuran Layar',
    'Sumber Rujukan',
  ];
  const rows = logs.map((entry) =>
    [
      entry.visitedAt,
      entry.visitorKey,
      entry.displayName || `Pengunjung #${entry.visitorKey.slice(-4)}`,
      entry.visitorType,
      formatAppSectionLabel(entry.appSection),
      entry.eventType,
      entry.deviceType,
      entry.deviceBrand || detectFallbackDeviceBrand(entry.deviceType, entry.osName),
      entry.browserName,
      entry.osName,
      entry.screenSize,
      entry.referrerHost,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
}
