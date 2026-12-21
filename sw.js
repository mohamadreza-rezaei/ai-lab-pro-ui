/* AI Lab Pro — service worker (cache shell, network for APIs) */
const CACHE_PREFIX = `ailab-ui-${new URL(self.registration.scope).pathname}-`;
const CACHE_VERSION = `${CACHE_PREFIX}1.8.1`;
const SHELL = [
  './',
  './index.html',
  './css/style.css?v=1.8.1',
  './js/app.js?v=1.8.1',
  './js/service-catalog.js',
  './img/logo.png',
  './icon.svg',
  './favicon.ico',
  './icon.png',
  './apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './site.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL).catch(() => undefined))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_VERSION).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

function isDynamic(url) {
  return (
    url.pathname.includes('/api/models') ||
    url.pathname.includes('/v1/models') ||
    url.pathname.includes('/dash/probe/') ||
    url.origin !== self.location.origin
  );
}

self.addEventListener('fetch', (event) => {
  const {request} = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (isDynamic(url)) {
    // Network-only — never cache-fallback (would fake health as Online).
    event.respondWith(fetch(request));
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request);
    const network = async (cacheMode = request.cache) => {
      const response = await fetch(request, {cache: cacheMode});
      if (response.ok && response.type === 'basic') {
        await cache.put(request, response.clone()).catch(() => undefined);
      }
      return response;
    };

    if (request.mode === 'navigate' || url.pathname.endsWith('/js/service-catalog.js')) {
      try {
        return await network('no-cache');
      } catch {
        return cached || Response.error();
      }
    }

    return cached || network();
  })());
});
