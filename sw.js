// offline cache: every app file is stored on install; served from the device first, refreshed from the network when online
const CACHE = "app-1797588873", FILES = ["play.html", "data.js", "data_saeng.js", "data_saeng1.js", "manifest.webmanifest", "img/bg0.png", "img/bg1.png", "img/bg2.png", "img/bg3.png", "img/bg4.png", "img/bg5.png", "img/hero_f0.png", "img/hero_f1.png", "img/hero_f2.png", "img/hero_f3.png", "img/hero_f4.png", "img/hero_f5.png", "img/hero_s0.png", "img/hero_s1.png", "img/hero_s2.png", "img/hero_s3.png", "img/hero_s4.png", "img/hero_s5.png", "img/icon-192.png", "img/icon-512.png", "img/logo.png", "img/room0.png", "img/room1.png", "img/room2.png", "img/walk_f0.png", "img/walk_f1.png", "img/walk_f2.png", "img/walk_f3.png", "img/walk_f4.png", "img/walk_f5.png", "img/walk_s0.png", "img/walk_s1.png", "img/walk_s2.png", "img/walk_s3.png", "img/walk_s4.png", "img/walk_s5.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }   // fonts etc. are kept after the first visit
    return res;
  })));
});
