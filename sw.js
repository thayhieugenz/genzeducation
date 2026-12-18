// [00] FILE HEADER – GENZ EDUCATION PWA SERVICE WORKER / v0.3.2
// CODE INDEX: [01] Cache configuration | [02] Install | [03] Activate | [04] Fetch
// [01] CACHE CONFIGURATION – TĂNG PHIÊN BẢN ĐỂ LÀM MỚI TÀI NGUYÊN
const CACHE_NAME = "genzeducation-portal-v0.3.2";
const APP_SHELL = [
  "./","./index.html","./manifest.webmanifest",
  "./css/variables.css","./css/global.css","./css/components.css",
  "./css/layout.css","./css/responsive.css","./js/core/app.js"
];
const OPTIONAL_ASSETS = ["./logo.png"];

// [02] INSTALL – CACHE APP SHELL; LOGO LÀ TÀI NGUYÊN TÙY CHỌN ĐỂ KHÔNG LÀM HỎNG CÀI ĐẶT
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await Promise.all(OPTIONAL_ASSETS.map(async asset => {
      try { await cache.add(asset); } catch (_) { /* logo sẽ được tải lại khi tệp được bổ sung */ }
    }));
    await self.skipWaiting();
  })());
});

// [03] ACTIVATE – DỌN CACHE PHIÊN BẢN CŨ
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("genzeducation-portal-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

// [04] FETCH – ƯU TIÊN MẠNG; LOGO DÙNG CACHE-BUSTING TỪ HTML
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
      return response;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
