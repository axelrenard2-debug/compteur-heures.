const CACHE = "compteur-heures-v1.0.0";
const CORE = ["./","./index.html","./manifest.webmanifest","./css/style.css","./js/app.js","./assets/icon.svg","./assets/icon-192.png","./assets/icon-512.png","./assets/couleuvre.svg","./assets/sonneur.svg","./assets/cistude.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("compteur-heures-") && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const cache = await caches.open(CACHE); cache.put(event.request, response.clone());
      }
      return response;
    } catch (e) {
      if (event.request.mode === "navigate") return caches.match("./index.html");
      throw e;
    }
  })());
});