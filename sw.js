const CACHE_NAME = 'renai-story-helper-v8';
const OFFLINE_ASSETS = [
  './',
  './index.html',
  './backstage.html',
  './renai.html',
  './pitch.html',
  './pitch/renai_coop_01.png',
  './pitch/renai_coop_02.png',
  './pitch/renai_coop_03.png',
  './pitch/renai_coop_04.png',
  './pitch/renai_coop_05.png',
  './pitch/pitch_card_01.png',
  './pitch/pitch_card_02.png',
  './pitch/pitch_card_03.png',
  './pitch/pitch_card_04.png',
  './pitch/pitch_card_05.png',
  './figma.svg',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './og-cover.png',
  './renai_master_database.xlsx'
];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(OFFLINE_ASSETS);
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

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request, { cache: 'no-store' }).then(function (networkResp) {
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
