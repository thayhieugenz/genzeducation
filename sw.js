// [00] FILE HEADER – GENZ EDUCATION PWA SERVICE WORKER / v0.3.1
// CODE INDEX: [01] Cache configuration | [02] Install | [03] Activate | [04] Fetch
// [01] CACHE CONFIGURATION – TÀI NGUYÊN GIAO DIỆN CƠ BẢN
const CACHE_NAME = "genzeducation-portal-v0.3.1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./logo.png",
  "./css/variables.css",
  "./css/global.css",
  "./css/components.css",
  "./css/layout.css",
  "./css/responsive.css",
  "./js/core/app.js"
];

// [02] INSTALL – LƯU BỘ KHUNG ỨNG DỤNG
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// [03] ACTIVATE – DỌN CACHE PHIÊN BẢN CŨ
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// [04] FETCH – ƯU TIÊN MẠNG, DÙNG CACHE KHI NGOẠI TUYẾN
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        return response;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request))
  );
});
