/* ==========================================================================
   Len's December Calendar — Offline Service Worker
   Pre-caches the app shell, all 24 MP3 voiceovers, and runtime Google Fonts,
   with HTTP Range support so cached MP3s play offline on iOS Safari & Chrome.
   ========================================================================== */

const CACHE_NAME = 'len-calendar-v18';
const ASSET_VER = 'v18';

const CORE_ASSETS = [
  './',
  './index.html',
  `./styles.css?v=${ASSET_VER}`,
  './favicon.svg',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  `./js/data.js?v=${ASSET_VER}`,
  `./js/art.js?v=${ASSET_VER}`,
  `./js/audio.js?v=${ASSET_VER}`,
  `./js/app.js?v=${ASSET_VER}`,
];

const AUDIO_CLIPS = [
  'home',
  'dec-16',
  'dec-17',
  'dec-21',
  'dec-22',
  'dec-23',
  'dec-24',
  'dec-25',
  'dec-26',
  'dec-27',
  'dec-28',
  'dec-29',
  'dec-30',
  'jan-01',
  'jan-02',
  'jan-04',
  'jan-daycare',
  'jan-mon',
  'jan-sat',
];

const AUDIO_ASSETS = ['en', 'ja'].flatMap((lang) =>
  AUDIO_CLIPS.map((clip) => `./audio/${lang}/${clip}.mp3?v=${ASSET_VER}`)
);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS.map((url) => new Request(url, { cache: 'no-cache' })));
      // Pre-cache all voiceovers without failing install if a clip is missing
      await Promise.allSettled(
        AUDIO_ASSETS.map((url) => cache.add(new Request(url, { cache: 'no-cache' })))
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

async function handleRangeRequest(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader || !cachedResponse) return cachedResponse;

  const buffer = await cachedResponse.arrayBuffer();
  const total = buffer.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return cachedResponse;

  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;

  if (start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }

  const chunk = buffer.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(chunk.byteLength),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Cache Google Fonts stylesheets & font binaries on first online load
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === 'opaque')) {
            cache.put(request, response.clone());
          }
          return response;
        } catch (_) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Only intercept same-origin requests
  if (url.origin !== self.location.origin) return;

  // Handle Range requests for cached audio (required for iOS Safari offline playback)
  if (request.headers.has('range')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request.url);
        if (cached) return handleRangeRequest(request, cached);
        return fetch(request);
      })
    );
    return;
  }

  // Navigation requests: network-first (using URL string so mode:'navigate' doesn't throw) with offline fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = (await cache.match('./index.html')) || (await cache.match('./'));
        try {
          const network = await fetch(request.url, { cache: 'no-cache' });
          if (network && network.ok) {
            cache.put('./index.html', network.clone());
          }
          return network;
        } catch (_) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Code & manifest assets: network-first (revalidating HTTP cache) with offline fallback
  const isCodeAsset =
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.webmanifest');

  if (isCodeAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const network = await fetch(request.url, { cache: 'no-cache' });
          if (network && network.ok) {
            cache.put(request, network.clone());
          }
          return network;
        } catch (_) {
          return (await cache.match(request)) || Response.error();
        }
      })
    );
    return;
  }

  // Media & icon assets (MP3s, PNGs, SVGs): cache-first for fast offline playback
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const network = await fetch(request);
        if (network && network.ok) {
          cache.put(request, network.clone());
        }
        return network;
      } catch (_) {
        return cached || Response.error();
      }
    })
  );
});
