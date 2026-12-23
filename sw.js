/* بوصلة الاقتصاد — عامل خدمة PWA V90.1: شبكة أولًا مع إعادة تحقق،
   وذاكرة عند الانقطاع فقط. لا دفع خلفي، لا مزامنة، لا بيانات مستخدم.
   Economic Compass PWA service worker V90.1 (cache hardening):
   network-first with revalidation for shell/data, versioned immutable
   assets, cache ONLY as offline fallback. No push, no background sync. */
"use strict";
const CACHE = "economic-compass-v90.1";
const SHELL = ["./", "index.html", "404.html", "manifest.webmanifest?v=90.1",
  "assets/app.js?v=90.1", "assets/style.css?v=90.1",
  "assets/logo.jpg?v=90.1", "assets/icon-192.png?v=90.1",
  "assets/icon-512.png?v=90.1", "assets/icon-maskable-512.png?v=90.1",
  "assets/apple-touch-icon.png?v=90.1", "data/data.json",
  "data/forecast-core.json", "data/trackb-model-competition.json"];
const CORE = ["index.html", "assets/app.js?v=90.1",
  "assets/style.css?v=90.1", "data/data.json"];
const shellPaths = new Set(SHELL.map(s =>
  new URL(s, self.registration.scope).pathname));
self.addEventListener("install", event => {
  /* Per-item adds with cache:"reload": one missing optional asset must
     not atomically kill the whole install (old atomic failure mode),
     and install never copies a stale HTTP-cached shell. */
  event.waitUntil(caches.open(CACHE).then(async cache => {
    const results = await Promise.allSettled(SHELL.map(s =>
      cache.add(new Request(s, { cache: "reload" }))));
    const coreFailed = CORE.some(c =>
      results[SHELL.indexOf(c)].status === "rejected");
    if (coreFailed) throw new Error("core shell unavailable");
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    /* Remove EVERY older cached version of this platform entirely and
       replace it with the newest shell. Prefix-scoped on purpose: the
       github.io origin is shared with other sites (e.g. the real-estate
       platform), whose caches must never be wiped from here. */
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k.startsWith("economic-compass-") && k !== CACHE)
      .map(k => caches.delete(k)));
    if (self.registration.navigationPreload)
      try { await self.registration.navigationPreload.enable(); } catch (e) {}
    await self.clients.claim();
  })());
});
self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* Scheduled-update payloads: always fresh, never cached. */
  const noStore = url.pathname.includes("/data/public-updates/");
  const isShellPath = shellPaths.has(url.pathname);
  const isShell = isShellPath ||
    (req.mode === "navigate" && /\/(index\.html)?$/.test(url.pathname));
  if (!isShell && !noStore) return; /* browser default for the rest */
  event.respondWith((async () => {
    try {
      const preload = event.preloadResponse
        ? await event.preloadResponse : null;
      /* Revalidate shell/data against the network instead of trusting
         HTTP cache (GitHub Pages serves max-age on html/json): a new
         publish is seen on the next load, not up to a cache lifetime
         later. Versioned ?v= assets may use the HTTP cache safely. */
      const versioned = /[?&]v=/.test(url.search);
      const fresh = preload || await fetch(url.href, {
        cache: noStore ? "no-store" : versioned ? "default" : "no-cache",
        credentials: "same-origin" });
      if (fresh && fresh.ok && fresh.type === "basic" && !noStore) {
        const copy = fresh.clone();
        const key = (req.mode === "navigate" && /\/(index\.html)?$/.test(url.pathname)) ? "index.html" : req;
        caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {});
      }
      return fresh;
    } catch (e) {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") {
        const shell = await caches.match("index.html");
        if (shell) return shell;
      }
      return new Response("offline", { status: 504,
        headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
