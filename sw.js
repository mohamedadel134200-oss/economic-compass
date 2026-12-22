/* بوصلة الاقتصاد — عامل خدمة PWA: شبكة أولًا، وذاكرة عند الانقطاع.
   لا دفع خلفي (لا push)، لا مزامنة، لا بيانات مستخدم تُرفع.
   Economic Compass PWA service worker: network-first, cache fallback.
   No push, no background sync, no user data leaves the browser. */
"use strict";
const CACHE = "economic-compass-v71.4";
const SHELL = ["./", "index.html", "404.html", "manifest.webmanifest",
  "assets/app.js?v=71.4", "assets/style.css?v=71.4", "assets/logo.jpg", "assets/icon-192.png", "assets/icon-512.png",
  "data/data.json"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(SHELL))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(key => key.startsWith("economic-compass-") && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(fetch(req).then(res => {
    if (res && res.ok && SHELL.some(s => url.pathname.endsWith(s.split("?")[0].replace("./","/")))) {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
    }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })
    .then(hit => hit || (req.mode === "navigate"
      ? caches.match("index.html") : Response.error()))));
});
