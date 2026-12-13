const CACHE_NAME = 'renai-story-helper-v2';
const OFFLINE_ASSETS = [
  './',
  './index.html',
  './backstage.html',
  './figma.svg',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './og-cover.png',
  './renai_master_database.xlsx'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(OFFLINE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Network-First with Offline Cache Fallback so online users always see the latest version!
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(function (networkResp) {
      if (networkResp && networkResp.status === 200) {
        var copy = networkResp.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
      }
      return networkResp;
    }).catch(function () {
      return caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
        return cached || caches.match('./index.html');
      });
    })
  );
});
