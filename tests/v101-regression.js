"use strict";
/* V101 UX regression (V100 review): slogan contrast, browser-back to
   no-hash home preserving selected month, prices+month first,
   unified nav/sidebar defaults, unified build stamp 101, simplify.
   Numbers/report parity unchanged; zero approved forecasts. */
const EC = require("../assets/app.js");
const fs = require("fs"), vm = require("vm"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const app = fs.readFileSync("assets/app.js", "utf8");
const css = fs.readFileSync("assets/style.css", "utf8");
const idx = fs.readFileSync("index.html", "utf8");

/* 5) unified stamp 101 */
ok(EC.BUILD === "101" && EC.UI101.build === "101", "V101 EC.BUILD=101");
ok(idx.includes('name="ec-build" content="101"')
  && idx.includes("assets/app.js?v=101")
  && idx.includes("assets/style.css?v=101")
  && idx.includes("manifest.webmanifest?v=101"), "V101 index stamp 101");
ok(fs.readFileSync("manifest.webmanifest", "utf8").includes("?v=101")
  && !fs.readFileSync("manifest.webmanifest", "utf8").includes("?v=99"),
  "V101 manifest stamp 101");
const sw = fs.readFileSync("sw.js", "utf8");
ok(sw.includes("economic-compass-v101") && sw.includes("assets/app.js?v=101")
  && !sw.includes("?v=99"), "V101 service worker cache/assets 101");
ok(!app.includes("?v=99") && app.includes('EC.BUILD="101"')
  && app.includes("ec-purged-101"), "V101 app assets/purge stamp 101");
ok(EC.openApiStatic({}).openapi.info.version === "V101",
  "V101 OpenAPI JS version V101");
ok(fs.readFileSync("python/economic_compass.py", "utf8")
  .includes('"version": "V101"'), "V101 OpenAPI Python version V101");
for (const f of ["deploy/Dockerfile", ".github/workflows/pages.yml",
                 "assets/app.js", "python/economic_compass.py"])
  ok(fs.readFileSync(f, "utf8").includes("V101-CHANGELOG-AR.md"),
     "V101 copy list carries changelog: " + f);
ok(fs.existsSync("V101-CHANGELOG-AR.md")
  && fs.readFileSync("README.md", "utf8").includes("V101"),
  "V101 changelog + README entry");

/* 1) slogan contrast, computed not hand-copied */
ok(EC.contrast101("#FFFFFF", "#0B1930") >= 7
  && EC.contrast101("#E7CE9A", "#0B1930") >= 7,
  "V101 slogan white/gold on navy >= 7:1 ("
  + EC.contrast101("#FFFFFF", "#0B1930") + "/"
  + EC.contrast101("#E7CE9A", "#0B1930") + ")");
ok(EC.contrast101("#FFFFFF", "#12264A") >= 7
  && EC.contrast101("#E7CE9A", "#12264A") >= 4.5,
  "V101 slogan contrast holds on lightest gradient stop");
ok(app.includes('class="v101-accent">التغيّر')
  && app.includes('class="v101-accent">الأثر')
  && app.includes('class="v101-accent">القرار'),
  "V101 gold accent words in live hero markup");
ok(css.includes("body.v101 .v99-title.v101-slogan{color:#FFFFFF")
  && css.includes(".v101-slogan .v101-accent{color:#E7CE9A"),
  "V101 slogan CSS white + gold accent wins over main h2");
ok(css.includes("body.v101.dark .v99-title.v101-slogan{color:#FFFFFF")
  && css.includes("body.v101 .v99-title.v101-slogan{color:#0B1930"),
  "V101 slogan dark-mode white, print navy");

/* 3/4/6) compact first viewport, unified nav, simplify (CSS contract) */
ok(css.includes("body.v101 .v99-hero{margin:0;padding:.95rem 1.25rem"),
  "V101 compact hero height");
ok(css.includes("body.v101.mode-simple nav.side")
  && css.includes("body.v101.mode-executive nav.side{display:none}")
  && css.includes("body.v101.mode-pro nav.side{display:block}"),
  "V101 sidebar hidden citizen/decision, shown researcher");
ok(EC.UI101.sidebarDefault.simple === "hidden"
  && EC.UI101.sidebarDefault.executive === "hidden"
  && EC.UI101.sidebarDefault.pro === "shown"
  && EC.NAV6_93.length === 6 && EC.UI101.topNavSections === 6,
  "V101 one top nav of six sections, sidebar defaults");
ok(EC.UI101.deletedScreens === 0 && EC.UI101.approvedForecasts === 0
  && EC.UI101.published === false, "V101 no deletion, zero approved, unpublished");
ok(app.includes('if(state.mode!=="pro")return; /* V101')
  && css.includes("body.v101.mode-simple .cardhide"),
  "V101 no repeated hide buttons outside researcher mode");
ok(css.includes("body.v101.mode-simple .v101-tech")
  && app.includes('class="v101-tech"'),
  "V101 technical terms hidden in simple mode, kept in data");
ok(app.includes("grid.parentNode.insertBefore(ticker,grid.nextSibling)"),
  "V101 ticker moved below cards in live render path");

/* numbers + report month parity, exact */
const expect = { "2027-01-01": [95.30, 3821, 16.66, 50.30],
  "2027-02-01": [106.19, 3861.05, 16.13, 50.30],
  "2027-03-01": [96.76, 3736.27, 16.66, 50.30] };
for (const t of Object.keys(expect)) {
  const u = EC.unifiedBoard89(D, t);
  ok(u.selectedTarget === t && u.cards.length === 4
    && u.cards.every((c, i) => Math.abs(c.next.point - expect[t][i]) < 0.01)
    && u.approvedForecasts === 0, "V101 numbers unchanged " + t);
  const pack = EC.reportPack88(D,
    { oilShock: 40, gasShock: 40, fxShock: 10, fin: 2, finMonth: 1, delayMonths: 0 },
    "ar", t);
  ok(pack.selectedTarget === t && pack.csv.includes(t.slice(0, 7))
    && pack.onePage.includes(t.slice(0, 7)),
    "V101 report month parity " + t);
}

/* 2) rendered DOM: browser back to URL without # renders home and
   preserves the selected month (March 2027). Minimal stub world,
   same approach as tests/dom-smoke.js, plus insertAdjacentHTML so
   the V93 nav / V99 hero injection actually renders. */
function makeWorld(storage) {
  const els = new Map(); const btnCache = new Map(); let pool = "";
  const mkEl = id => {
    if (els.has(id)) return els.get(id);
    const el = { id, _html: "", textContent: "", value: "", checked: false,
      hidden: false, dataset: {}, style: {}, className: "", title: "",
      classList: { _s: new Set(),
        add(c) { this._s.add(c) }, remove(c) { this._s.delete(c) },
        toggle(c, f) { f === undefined
          ? (this._s.has(c) ? this._s.delete(c) : this._s.add(c))
          : f ? this._s.add(c) : this._s.delete(c) },
        contains(c) { return this._s.has(c) } },
      attrs: {}, setAttribute(k, v) { this.attrs[k] = v },
      getAttribute(k) { return this.attrs[k] ?? null },
      appendChild() {}, remove() {},
      focus() { document.activeElement = this },
      addEventListener() {}, contains() { return false },
      dispatchEvent(ev) { const h = this["on" + ev.type];
        if (h) h(ev); return true },
      click() { this.onclick && this.onclick() },
      scrollIntoView() {},
      querySelector(sel) { return sel === ".v93-nav"
        ? document.querySelector(sel) : null },
      querySelectorAll() { return [] }, closest() { return null },
      insertAdjacentHTML(pos, html) {
        pool += "\n" + html;
        if (pos === "afterbegin") this._html = html + this._html;
        else if (pos === "beforeend") this._html = this._html + html;
        seedValues(html); } };
    Object.defineProperty(el, "innerHTML", {
      get() { return this._html },
      set(v) { this._html = String(v); pool += "\n" + this._html;
        seedValues(this._html); } });
    els.set(id, el); return el;
  };
  function seedValues(html) {
    for (const m of html.matchAll(/<select id="?([\w-]+)"?>([\s\S]*?)<\/select>/g)) {
      const opts = [...m[2].matchAll(/<option(?: value="([^"]*)")?([^>]*)>([^<]*)/g)];
      const sel = opts.find(o => /selected/.test(o[2])) || opts[0];
      if (sel) { mkEl(m[1]).value = sel[1] !== undefined ? sel[1] : sel[3];
        mkEl(m[1])._control = true; }
    }
    for (const m of html.matchAll(/<input[^>]* id="?([\w-]+)"?[^>]*>/g)) {
      const v = /value="([^"]*)"/.exec(m[0]);
      mkEl(m[1])._control = true; if (v) mkEl(m[1]).value = v[1];
    }
    for (const m of html.matchAll(/<textarea id="?([\w-]+)"?[^>]*>([\s\S]*?)<\/textarea>/g)) {
      mkEl(m[1]).value = m[2]; mkEl(m[1])._control = true; }
  }
  const document = {
    title: "", body: mkEl("body"), documentElement: mkEl("html"),
    activeElement: null,
    getElementById(id) { return els.has(id) ? els.get(id) : null },
    _listeners: {},
    addEventListener(ev, fn) { this._listeners[ev] = fn },
    createElement() { return mkEl("tmp" + Math.random()) },
    querySelector(sel) {
      if (sel.startsWith("#")) return mkEl(sel.slice(1));
      if (sel === ".v93-nav") return {
        /* real-browser path: hero is inserted after the nav element */
        insertAdjacentHTML(pos, html) {
          pool += "\n" + html;
          const main = mkEl("main"), i = main._html.indexOf("</nav>");
          if (pos === "afterend" && i > -1)
            main._html = main._html.slice(0, i + 6) + html
              + main._html.slice(i + 6);
          seedValues(html); } };
      return mkEl(sel);
    },
    querySelectorAll(sel) {
      if (sel.includes("input") && sel.includes("select"))
        return [...els.values()].filter(e => e._control);
      if (sel.includes(".card") || sel.includes(".hero")) {
        const cnt = (mkEl("main")._html.match(/class="?card|class=hero/g) || []).length;
        return Array.from({ length: cnt }, () => ({
          className: "card", dataset: {}, style: {}, textContent: "",
          classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
          querySelectorAll: () => [], querySelector: () => null,
          closest: () => null, appendChild() {}, addEventListener() {},
          setAttribute() {}, getAttribute: () => null, remove() {},
          focus() {}, click() {} }));
      }
      if (sel.includes("restorebar")) return [];
      const attr = /\[data-([\w-]+)\]/.exec(sel);
      if (!attr) return [];
      const name = "data-" + attr[1];
      const re = new RegExp(name + '(?:="([^"]*)"|=([^\\s>]+))', "g");
      const seen = {};
      return [...pool.matchAll(re)].map(m => {
        const val = m[1] !== undefined ? m[1] : m[2];
        seen[val] = (seen[val] || 0) + 1;
        const cacheKey = sel + "|" + val + "|" + seen[val];
        if (btnCache.has(cacheKey)) return btnCache.get(cacheKey);
        const b = { dataset: {}, style: {}, textContent: "", value: "",
          classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
          setAttribute() {}, getAttribute: () => null, remove() {},
          closest: () => null, appendChild() {}, addEventListener() {},
          querySelectorAll: () => [], querySelector: () => null,
          focus() {}, click() { this.onclick && this.onclick() } };
        const key = attr[1].replace(/-(\w)/g, (_, c) => c.toUpperCase());
        b.dataset[key] = val;
        btnCache.set(cacheKey, b);
        return b; });
    } };
  const listeners = {};
  const sandbox = {
    console, setTimeout, TextEncoder, URL, Blob: class {},
    Event: class { constructor(type) { this.type = type } },
    matchMedia: () => ({ matches: false }),
    document, innerWidth: 1363, location: { hash: "" },
    localStorage: { getItem: k => (k in storage ? storage[k] : null),
      setItem: (k, v) => { storage[k] = String(v) },
      removeItem: k => { delete storage[k] } },
    fetch: async () => ({ ok: true, json: async () => D }),
    alert() {}, confirm: () => true,
    performance: { now: () => Date.now() },
    addEventListener: (ev, fn) => { listeners[ev] = fn } };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(app, sandbox);
  return { document, sandbox, listeners, el: mkEl,
    main: () => mkEl("main")._html, pool: () => pool,
    async start() { await document._listeners.DOMContentLoaded(); } };
}

(async () => {
  const w = makeWorld({});
  await w.start();
  let html = w.main();
  ok(html.includes("v101-home") && html.includes("v92-months")
    && html.includes("v92-grid"), "V101 rendered home: months + cards");
  ok(html.includes('class="v101-accent">التغيّر')
    && html.includes("v99-hero"),
    "V101 rendered hero slogan with gold accent");
  ok(html.indexOf("v93-nav") > -1
    && html.indexOf("v93-nav") < html.indexOf("v99-hero")
    && html.indexOf("v99-hero") < html.indexOf("v92-months")
    && html.indexOf("v92-months") < html.indexOf("v92-grid")
    && html.indexOf("v92-grid") < html.indexOf("v92-chart"),
    "V101 rendered order: nav, hero, month, cards, chart");
  for (const label of ["يناير 2027", "فبراير 2027", "مارس 2027"])
    ok(html.includes(label), "V101 month selector shows " + label);
  ok(w.document.body.classList.contains("v101")
    && w.document.body.classList.contains("mode-simple"),
    "V101 body v101 + citizen mode by default");
  /* select March 2027 through the live month button */
  const mar = w.document.querySelectorAll("[data-target89]")
    .find(b => b.dataset.target89 === "2027-03-01");
  ok(!!mar && typeof mar.onclick === "function",
    "V101 March month button wired in live path");
  mar.click();
  html = w.main();
  ok(html.includes("96.76") && html.includes("3,736.27")
    && html.includes("16.66") && html.includes("50.30"),
    "V101 March 2027 numbers rendered after selection");
  /* navigate away, then browser-back to URL without # */
  w.sandbox.location.hash = "#whatif"; w.listeners.hashchange();
  ok(!w.main().includes("v101-home"), "V101 hashchange to whatif leaves home");
  w.sandbox.location.hash = ""; w.listeners.hashchange();
  html = w.main();
  ok(html.includes("v101-home") && html.includes("v92-grid"),
    "V101 back to no-hash URL renders home");
  ok(html.includes("96.76") && html.includes("3,736.27"),
    "V101 selected month March preserved after back");
  ok(/data-target89="2027-03-01" class="gold" aria-pressed="true"/.test(html),
    "V101 March selector still pressed after back");
  /* unknown hash and explicit #home stay safe */
  w.sandbox.location.hash = "#no-such-screen"; w.listeners.hashchange();
  ok(w.main().includes("v101-home"), "V101 unknown hash falls back home");
  w.sandbox.location.hash = "#home"; w.listeners.hashchange();
  ok(w.main().includes("96.76"), "V101 explicit #home keeps March");
  console.log("V101 regression:", n, "passed");
})().catch(e => { console.error(e); process.exit(1); });
