/* 외출·휴가판 — GitHub Pages 공유본 전용 서비스 워커.
   네트워크 우선, 실패하면 캐시로 연다(지하철·부대 안에서도 앱이 뜨도록).
   앱을 새로 배포하면 CACHE 이름의 날짜를 올려 예전 사본을 지운다. */
<<<<<<< HEAD
const CACHE = 'vacation-board-20261203g';
=======
const CACHE = 'vacation-board-20261203g';
>>>>>>> 80b0f6c (chore(vacation-board): 46차 — 홈 첫 화면 카드 세 장 경계 맞춤(빈 곳 없이) · 월급 탭 설명 문구 축소 · 포상/위로 사용기한(+6개월·기한 배지) · sw 캐시 20261203f)
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
