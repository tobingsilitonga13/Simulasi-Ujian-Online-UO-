export type SwCacheStrategy =
  | 'network-first'
  | 'cache-first'
  | 'stale-while-revalidate'
  | 'ignore';

export interface ReloadDecisionParams {
  hadController: boolean;
  isRefreshing: boolean;
  lastReloadAtMs: number;
  nowMs: number;
  cooldownMs?: number;
  isDeferred?: boolean;
}

export interface ManifestValidationResult {
  valid: boolean;
  issues: string[];
}

export interface PwaManifestIcon {
  src: string;
  sizes?: string;
  type?: string;
  purpose?: string;
}

export interface PwaManifestLike {
  id?: string;
  name?: string;
  short_name?: string;
  start_url?: string;
  scope?: string;
  display?: string;
  icons?: PwaManifestIcon[];
}

export const PWA_BRAND_NAME = 'Mr. T Official Apps · Universitas Terbuka';
export const PWA_BRAND_SHORT_NAME = 'Mr. T Apps';
export const PWA_ASSET_VERSION = '20261213';
const RELOAD_STORAGE_KEY = 'mrt_pwa_last_sw_reload_at';
const UPDATE_CHECK_THROTTLE_MS = 30_000;
const RELOAD_COOLDOWN_MS = 15_000;

/**
 * Menentukan strategi cache Service Worker per request.
 * Manifest, navigasi HTML, dan seluruh aset ikon PWA wajib memakai network-first
 * agar perubahan nama aplikasi, logo, maupun shell HTML pasca-republish segera aktif.
 */
export function classifySwCacheStrategy(
  pathname: string,
  isNavigate: boolean,
  origin: string,
  appOrigin: string
): SwCacheStrategy {
  const isSameOrigin = origin === appOrigin;
  const isGoogleFont =
    origin === 'https://fonts.googleapis.com' ||
    origin === 'https://fonts.gstatic.com';

  if (!isSameOrigin && !isGoogleFont) {
    return 'ignore';
  }

  if (origin === 'https://fonts.gstatic.com') {
    return 'cache-first';
  }

  if (origin === 'https://fonts.googleapis.com') {
    return 'stale-while-revalidate';
  }

  if (isNavigate) {
    return 'network-first';
  }

  if (
    pathname === '/' ||
    pathname === '/index.html' ||
    pathname === '/manifest.json' ||
    pathname === '/apple-touch-icon.png' ||
    pathname === '/favicon.ico' ||
    pathname.startsWith('/icons/')
  ) {
    return 'network-first';
  }

  // Chunk Vite bertanda hash aman disajikan cache-first karena nama file berubah tiap build
  if (pathname.startsWith('/assets/')) {
    return 'cache-first';
  }

  // Aset lain (seperti /src/assets/images/* yang tidak di-hash) memakai network-first
  // dengan fallback cache saat offline agar pembaruan gambar langsung tampil.
  return 'network-first';
}

let swAutoReloadDeferred = false;

export function setSwAutoReloadDeferred(deferred: boolean): void {
  swAutoReloadDeferred = deferred;
}

export function isSwAutoReloadDeferred(): boolean {
  return swAutoReloadDeferred;
}

/**
 * Mencegah loop reload tak terbatas saat Service Worker baru mengambil alih kontrol.
 * Reload otomatis hanya dijalankan jika halaman sebelumnya memang sudah dikontrol SW lama,
 * belum baru saja reload dalam jendela cooldown, dan tidak sedang ada proses penting (seperti login/ujian).
 */
export function shouldTriggerSwReload({
  hadController,
  isRefreshing,
  lastReloadAtMs,
  nowMs,
  cooldownMs = RELOAD_COOLDOWN_MS,
  isDeferred = false,
}: ReloadDecisionParams): boolean {
  if (!hadController || isRefreshing || isDeferred) {
    return false;
  }
  if (lastReloadAtMs > 0 && nowMs - lastReloadAtMs < cooldownMs) {
    return false;
  }
  return true;
}

export function validateManifestConfig(manifest: PwaManifestLike): ManifestValidationResult {
  const issues: string[] = [];

  if (manifest.id !== '/') {
    issues.push('Manifest id harus tetap "/" agar WebAPK yang terpasang memperbarui aplikasi yang sama.');
  }
  if (!manifest.name || !manifest.name.trim()) {
    issues.push('Manifest name tidak boleh kosong.');
  }
  if (!manifest.short_name || manifest.short_name.trim().length === 0) {
    issues.push('Manifest short_name tidak boleh kosong.');
  } else if (manifest.short_name.trim().length > 12) {
    issues.push('Manifest short_name melebihi batas 12 karakter.');
  }
  if (manifest.start_url !== '/') {
    issues.push('Manifest start_url harus "/".');
  }
  if (manifest.scope !== '/') {
    issues.push('Manifest scope harus "/".');
  }
  if (manifest.display !== 'standalone') {
    issues.push('Manifest display harus "standalone".');
  }

  const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
  const has192Any = icons.some(
    (icon) => icon.sizes === '192x192' && icon.purpose === 'any'
  );
  const has512Any = icons.some(
    (icon) => icon.sizes === '512x512' && icon.purpose === 'any'
  );
  const has512Maskable = icons.some(
    (icon) => icon.sizes === '512x512' && icon.purpose === 'maskable'
  );
  const hasCombinedPurpose = icons.some(
    (icon) => typeof icon.purpose === 'string' && icon.purpose.includes('any') && icon.purpose.includes('maskable')
  );
  const allVersioned = icons.length > 0 && icons.every((icon) => icon.src.includes('?v='));

  if (!has192Any) issues.push('Wajib menyediakan ikon 192x192 dengan purpose "any".');
  if (!has512Any) issues.push('Wajib menyediakan ikon 512x512 dengan purpose "any".');
  if (!has512Maskable) issues.push('Wajib menyediakan ikon 512x512 dengan purpose "maskable".');
  if (hasCombinedPurpose) issues.push('Purpose "any" dan "maskable" tidak boleh digabung dalam satu entri ikon.');
  if (!allVersioned) issues.push('URL ikon di manifest wajib memiliki query versi (?v=...) untuk invalidasi cache WebAPK.');

  return {
    valid: issues.length === 0,
    issues,
  };
}

function readLastReloadAt(): number {
  try {
    const raw = window.sessionStorage.getItem(RELOAD_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeLastReloadAt(timestampMs: number): void {
  try {
    window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(timestampMs));
  } catch {
    // Abaikan jika sessionStorage diblokir mode privat
  }
}

export function registerServiceWorkerWithAutoUpdate(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  let isRefreshing = false;
  let lastUpdateCheckAt = 0;

  window.addEventListener('load', async () => {
    const hadController = Boolean(navigator.serviceWorker.controller);

    const requestReloadOnControllerChange = () => {
      const nowMs = Date.now();
      const lastReloadAtMs = readLastReloadAt();
      if (
        !shouldTriggerSwReload({
          hadController,
          isRefreshing,
          lastReloadAtMs,
          nowMs,
          isDeferred: swAutoReloadDeferred,
        })
      ) {
        return;
      }
      isRefreshing = true;
      writeLastReloadAt(nowMs);
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener('controllerchange', requestReloadOnControllerChange);

    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        updateViaCache: 'none',
      });

      const activateWaitingWorker = (worker: ServiceWorker | null) => {
        if (worker && worker.state === 'installed' && navigator.serviceWorker.controller) {
          worker.postMessage({ type: 'SKIP_WAITING' });
        }
      };

      if (registration.waiting) {
        activateWaitingWorker(registration.waiting);
      }

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          activateWaitingWorker(newWorker);
        });
      });

      const checkForUpdate = (force = false) => {
        if (swAutoReloadDeferred) {
          return;
        }
        const now = Date.now();
        if (!force && now - lastUpdateCheckAt < UPDATE_CHECK_THROTTLE_MS) {
          return;
        }
        lastUpdateCheckAt = now;
        registration.update().catch(() => {});
      };

      // Cek pembaruan segera saat aplikasi PWA dibuka
      checkForUpdate(true);

      // Cek ulang ketika mahasiswa kembali membuka aplikasi dari background atau saat kembali online
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkForUpdate(false);
        }
      });

      window.addEventListener('focus', () => checkForUpdate(false));
      window.addEventListener('online', () => checkForUpdate(true));
    } catch (err) {
      console.error('Pendaftaran Service Worker gagal:', err);
    }
  });
}
