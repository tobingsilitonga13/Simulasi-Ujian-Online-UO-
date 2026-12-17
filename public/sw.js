const SW_VERSION = 'dev-20261213';
const CACHE_NAME = 'mrt-apps-' + SW_VERSION;

const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/apple-touch-icon.png',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-512x512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const response = await fetch(
              new Request(assetUrl, { cache: 'reload', credentials: 'same-origin' })
            );
            if (response && response.ok) {
              await cache.put(assetUrl, response);
            }
          } catch {
            // Abaikan sementara jika offline saat instalasi awal
          }
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isManifestOrIconPath(pathname) {
  return (
    pathname === '/manifest.json' ||
    pathname === '/apple-touch-icon.png' ||
    pathname === '/favicon.ico' ||
    pathname.startsWith('/icons/')
  );
}

async function networkFirstSameOrigin(request, url, isNavigate) {
  try {
    const networkRequest = new Request(url.href, {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const response = await fetch(networkRequest);
    if (response && response.status === 200) {
      const copy = response.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, copy);
    }
    return response;
  } catch {
    const cachedExact = await caches.match(request, { ignoreSearch: true });
    if (cachedExact) return cachedExact;
    if (isNavigate) {
      const cachedIndex = await caches.match('/index.html', { ignoreSearch: true });
      if (cachedIndex) return cachedIndex;
      const cachedRoot = await caches.match('/', { ignoreSearch: true });
      if (cachedRoot) return cachedRoot;
    }
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.status === 200) {
    const copy = response.clone();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, copy);
  }
  return response;
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  const networkPromise = fetch(request)
    .then(async (response) => {
      if (response && response.status === 200) {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, copy);
      }
      return response;
    })
    .catch(() => cached);
  return cached || networkPromise;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFontCss = url.origin === 'https://fonts.googleapis.com';
  const isGoogleFontAsset = url.origin === 'https://fonts.gstatic.com';

  if (url.pathname.startsWith('/__/')) return;

  if (!isSameOrigin && !isGoogleFontCss && !isGoogleFontAsset) return;

  if (isGoogleFontAsset) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (isGoogleFontCss) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  const isNavigate = request.mode === 'navigate';

  if (
    isNavigate ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    isManifestOrIconPath(url.pathname) ||
    !url.pathname.startsWith('/assets/')
  ) {
    event.respondWith(networkFirstSameOrigin(request, url, isNavigate));
    return;
  }

  // Chunk Vite (/assets/*) sudah ber-hash unik per build
  event.respondWith(cacheFirst(request));
});
