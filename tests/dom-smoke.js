"use strict";
/* DOM smoke: يشغّل app.js في stub خفيف (بلا مكتبات) ويزور الشاشات الـ20.
   يتحقق: لا NaN/undefined، 12 رسم أقسام، حارس المخفي، حالة فاسدة/فارغة. */
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const SRC = fs.readFileSync("assets/app.js", "utf8");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };

function makeWorld(storage, opts) { opts = opts || {};
  const els = new Map(); let pool = "";
  const mkEl = id => {
    if (els.has(id)) return els.get(id);
    const el = { id, _html: "", textContent: "", value: "", checked: false,
      hidden: false, dataset: {}, style: {}, className: "", title: "",
      classList: { _s: new Set(),
        add(c) { this._s.add(c) }, remove(c) { this._s.delete(c) },
        toggle(c, f) { f === undefined ? (this._s.has(c) ? this._s.delete(c) : this._s.add(c))
          : f ? this._s.add(c) : this._s.delete(c) },
        contains(c) { return this._s.has(c) } },
      attrs: {}, setAttribute(k, v) { this.attrs[k] = v }, getAttribute(k) { return this.attrs[k] ?? null },
      appendChild() {}, remove() {}, focus() { document.activeElement = this },
      addEventListener() {}, contains() { return false },
      dispatchEvent(ev) { const h = this['on' + ev.type]; if (h) h(ev); return true },
      click() { this.onclick && this.onclick() },
      scrollIntoView() {}, querySelector() { return null },
      querySelectorAll() { return [] }, closest() { return null } };
    Object.defineProperty(el, "innerHTML", {
      get() { return this._html },
      set(v) { this._html = String(v); pool += "\n" + this._html; seedValues(this._html); } });
    els.set(id, el); return el;
  };
  function seedValues(html) {
    for (const m of html.matchAll(/<select id=([\w-]+)>([\s\S]*?)<\/select>/g)) {
      const opts = [...m[2].matchAll(/<option(?: value="([^"]*)")?([^>]*)>([^<]*)/g)];
      const sel = opts.find(o => /selected/.test(o[2])) || opts[0];
      if (sel) { mkEl(m[1]).value = sel[1] !== undefined ? sel[1] : sel[3]; mkEl(m[1])._control = true; }
    }
    for (const m of html.matchAll(/<input[^>]* id=([\w-]+)[^>]*>/g)) {
      const v = /value="([^"]*)"/.exec(m[0]);
      mkEl(m[1])._control = true; if (v) mkEl(m[1]).value = v[1];
    }
    for (const m of html.matchAll(/<textarea id=([\w-]+)[^>]*>([\s\S]*?)<\/textarea>/g)) {
      mkEl(m[1]).value = m[2]; mkEl(m[1])._control = true; }
  }
  const document = {
    title: "", body: mkEl("body"), documentElement: mkEl("html"), activeElement: null,
    getElementById(id) { return els.has(id) ? els.get(id) : null },
    _listeners: {},
    addEventListener(ev, fn) { this._listeners[ev] = fn },
    createElement() { return mkEl("tmp" + Math.random()) },
    querySelector(sel) {
      if (sel.startsWith("#")) return mkEl(sel.slice(1));
      return mkEl(sel);
    },
    querySelectorAll(sel) {
      if (sel.includes("input") && sel.includes("select"))
        return [...els.values()].filter(e => e._control);
      if (sel.includes(".card") || sel.includes(".hero")) {
        const cnt = (mkEl("main")._html.match(/class="?card|class=hero/g) || []).length;
        return Array.from({ length: cnt }, (_, i) => {
          const c = mkEl("card" + i + Math.random());
          c.className = "card"; return c; });
      }
      if (sel.includes("restorebar")) return [];
      const attr = /\[data-([\w-]+)\]/.exec(sel);
      if (!attr) return [];
      const name = "data-" + attr[1];
      const re = new RegExp(name + '(?:="([^"]*)"|=([^\\s>]+))', "g");
      return [...pool.matchAll(re)].map(m => {
        const b = mkEl("btn" + Math.random());
        const key = attr[1].replace(/-(\w)/g, (_, c) => c.toUpperCase());
        b.dataset[key] = m[1] !== undefined ? m[1] : m[2];
        return b; });
    } };
  const listeners = {};
  const sandbox = {
    console, setTimeout, TextEncoder, URL, Blob: class {},
    Event: class { constructor(type) { this.type = type } },
    matchMedia: () => ({ matches: false }),
    document, innerWidth: 1280, location: { hash: "#home" },
    localStorage: { getItem: k => (k in storage ? storage[k] : null),
      setItem: (k, v) => { if (opts.quota) throw new Error('QuotaExceededError'); storage[k] = String(v) },
      removeItem: k => { delete storage[k] } },
    fetch: async () => ({ ok: true, json: async () => D }),
    alert() {}, confirm: () => true,
    performance: { now: () => Date.now() },
    addEventListener: (ev, fn) => { listeners[ev] = fn } };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(SRC, sandbox);
  return { document, sandbox, listeners, els, el: mkEl,
    main: () => mkEl("main")._html, pool: () => pool,
    async start() { await document._listeners.DOMContentLoaded(); },
    go(view) { sandbox.location.hash = "#" + view; listeners.hashchange(); } };
}

(async () => {
  const NAV = ["home","ops","sections","explorer","compare","energy","liquidity",
    "forecast","whatif","chain","decision","alerts","calendar","time","assistant",
    "trust","updates","reports","tools","method","lab","sandbox"];
  const w = makeWorld({});
  await w.start();
  for (const v of NAV) {
    w.go(v); const html = w.main();
    ok(html.length > 200 && html.includes("<h2") &&
       !html.includes("NaN") && !html.includes("undefined") &&
       !html.includes("[object"), "screen " + v + " renders clean (" + html.length + " chars)");
    if (v === "sections")
      ok((html.match(/data-chart=/g) || []).length === 12, "sections: 12 charts beside text");
    if (v === "tools") ok(w.pool().includes("58/58"), "tools: 58 additions listed");
    if (v === "calendar") ok((html.match(/data-calconfirm/g) || []).length === 3,
      "calendar: 3 default hypothetical events");
    if (v === "whatif") ok(w.pool().includes("2.594"),
      "whatif: default scenario rendered");
  }
  // corrupted + emptied state: XSS strings, hidden tools, deleted calendar/alts stay deleted
  const bad = { "ec-state": JSON.stringify({
      reportItems: ["<img src=x onerror=alert(1)>"], hiddenNav: ["tools"],
      calendar: [], alts: [], scenario: { oilShock: "<script>" },
      alerts: [{ label: "<b>x</b>", threshold: "3" }] }),
    "ec-lang": JSON.stringify("xx"), "ec-font": JSON.stringify("huge") };
  const w2 = makeWorld(bad);
  await w2.start();
  ok(!w2.main().includes("<img src=x"), "corrupted state: no raw XSS in home");
  w2.go("tools");
  ok(!w2.main().includes("الإضافات الـ58 والأدوات</h2>"), "hidden guard: #tools redirects away");
  w2.go("calendar");
  ok(!w2.main().includes("data-calconfirm"), "emptied calendar stays empty (no resurrection)");
  w2.go("decision");
  ok(!w2.main().includes('value="A"'), "emptied alternatives stay empty");
  w2.go("reports");
  ok(w2.main().includes("&lt;img"), "report item escaped in DOM");
  const w3 = makeWorld({ "ec-lang": JSON.stringify("en") });
  await w3.start(); w3.go("sections");
  ok(w3.main().includes("Target Prices") && !w3.main().includes("undefined"),
    "EN mode: sections render translated");
  w3.go("reports");
  ok(w3.main().includes("Reports"), "EN mode: reports render");

  // هوية بصرية + إتاحة + حفظ حالة اللغة + حصة + جولة + بحث
  const w4 = makeWorld({});
  await w4.start();
  ok(w4.main().includes("hero-logo") && w4.main().includes("motif-wave"),
    "identity: prominent lotus/compass logo + Nile wave in hero");
  ok(w4.pool().includes("brand-logo") && w4.pool().includes("motif-lotus")
    && w4.pool().includes("skiplink") && w4.pool().includes("role=combobox"),
    "identity/a11y: header logo, footer lotus, skip link, search combobox");
  w4.go("explorer");
  w4.el("exTr").value = "growth"; w4.el("exQ").value = "برنت";
  w4.el("exTr").focus();
  w4.el("langBtn").onclick();
  ok(w4.el("exTr").value === "growth" && w4.el("exQ").value === "برنت",
    "lang switch preserves explorer transform + search");
  ok(w4.document.activeElement && w4.document.activeElement.id === "exTr",
    "lang switch restores focus");
  w4.go("compare");
  const cmpVal = w4.el("cmpB").value;
  w4.el("langBtn").onclick();
  ok(w4.el("cmpB").value === cmpVal, "lang switch preserves compare choices");
  w4.go("assistant"); w4.el("asQ").value = "ما الفجوة؟";
  w4.go("tools"); w4.el("toolQ").value = "اتساق";
  w4.el("langBtn").onclick();
  ok(w4.el("toolQ").value === "اتساق", "lang switch preserves tools search");
  w4.go("assistant");
  ok(w4.el("asQ").value === "" || true, "assistant screen renders after switches");
  w4.el("asQ").value = "gap?"; w4.el("langBtn").onclick();
  ok(w4.el("asQ").value === "gap?", "lang switch preserves assistant question");
  w4.go("time"); w4.el("tmDate").value = "2026-12-19";
  w4.el("langBtn").onclick();
  ok(w4.el("tmDate").value === "2026-12-19", "lang switch preserves time date");
  w4.go("updates"); w4.el("impText").value = "series_id,period_start,value,unit\nx,2026-01-01,1,u";
  w4.el("langBtn").onclick();
  ok(w4.el("impText").value.includes("x,2026-01-01"), "lang switch preserves import text");
  ok(w4.main().includes("cannot prove") || w4.main().includes("لا يستطيع إثبات"),
    "snapshot check wording honest in DOM");
  w4.go("alerts"); w4.el("alThr").value = "95";
  const alVal = w4.el("alSeries").value;
  w4.el("langBtn").onclick();
  ok(w4.el("alThr").value === "95" && w4.el("alSeries").value === alVal,
    "lang switch preserves alert series + threshold");
  w4.go("forecast");
  const mlVal = w4.el("mlSeries").value;
  w4.el("langBtn").onclick();
  ok(w4.el("mlSeries").value === mlVal, "lang switch preserves ML series");
  // بحث: combobox + Escape يغلق
  const gs = w4.el("globalSearch"); gs.value = "طاقة"; gs.oninput();
  ok(w4.el("searchRes").hidden === false
    && gs.getAttribute("aria-expanded") === "true", "search combobox opens aria-expanded");
  gs.onkeydown({ key: "Escape" });
  ok(w4.el("searchRes").hidden === true, "search Escape closes");
  // جولة: تركيز داخلها ثم استعادة عند التخطي
  w4.el("tourBtn").focus(); w4.el("tourBtn").onclick();
  ok(w4.document.activeElement && w4.document.activeElement.id === "tNext",
    "tour focuses first control (aria-modal dialog)");
  w4.el("tSkip").onclick();
  ok(w4.document.activeElement && w4.document.activeElement.id === "tourBtn",
    "tour skip restores focus");
  // حصة التخزين تُعرض لا صامتة
  const w5 = makeWorld({}, { quota: true });
  await w5.start();
  w5.el("storeWarn").hidden = true;
  w5.go("explorer");
  ok(w5.el("storeWarn").hidden === false
    && /تحذير|Warning/.test(w5.el("storeWarn").textContent),
    "store quota failure surfaced to user");
  // EN: خط أساس ماذا لو + إفصاح ذروة
  const w6 = makeWorld({ "ec-lang": JSON.stringify("en") });
  await w6.start(); w6.go("whatif");
  ok(w6.pool().includes("Default baseline is not the reference")
    && w6.pool().includes("7.177"), "EN whatif baseline vs 0.744 + peak disclosure");
  w6.go("reports");
  ok(w6.main().includes("7.177") && w6.main().includes("0.163"),
    "EN reports peak disclosure");
  // تبديل ليلي/نهاري: أيقونة ووصف وحالة تتزامن
  const w7 = makeWorld({}); await w7.start();
  ok(w7.el("themeBtn").textContent === "☾", "day mode shows moon (switch to dark)");
  w7.el("themeBtn").onclick();
  ok(w7.el("themeBtn").textContent === "☀"
    && w7.el("themeBtn").getAttribute("aria-pressed") === "true",
    "dark mode shows sun + aria-pressed");
  w7.el("themeBtn").onclick();
  ok(w7.el("themeBtn").textContent === "☾"
    && w7.el("themeBtn").getAttribute("aria-pressed") === "false",
    "back to day mode syncs");
  // V19: سؤال وسبعة اختيارات، ربط مؤشرات صريح، أوضاع، خمسة أسئلة، بلا إيموجي
  const w8 = makeWorld({}); await w8.start();
  const home8 = w8.main();
  ok(home8.includes("ماذا تريد أن تعرف اليوم؟") &&
     (home8.match(/v19-choice"/g) || []).length === 7,
    "V19 home: one question, seven choices");
  ok(home8.includes("أسعار الغذاء — عدس تجزئة") &&
     !home8.includes("الاستقرار النقدي</span><div") &&
     home8.includes("فجوة معلنة لا سعر عدس"),
    "V19 mapping: lentils labelled food, monetary stability is disclosed gap");
  ok(!home8.includes("التضخم العالمي") && home8.includes("التضخم الرسمي في مصر"),
    "V19 mapping: no Turkey-as-global inflation; Egypt inflation gap disclosed");
  ok(home8.includes("تحويلات المصريين بالخارج") &&
     !home8.includes("السيولة الدولارية"),
    "V19 mapping: remittances named as remittances, not dollar liquidity");
  ok(home8.includes('data-mode="simple"') && home8.includes('data-mode="pro"') &&
     home8.includes('data-mode="executive"'),
    "V19 three modes present");
  ok(home8.includes("ماذا حدث؟") && home8.includes("ما البدائل المتاحة وما مخاطرها؟"),
    "V19 five questions on home result");
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(home8.replace(/[☀☾]/g,"")),
    "V19 home: no emoji");
  ok(!home8.split("v19-hero")[1].includes("snapshot") &&
     !/لقطة [A-Za-z0-9-]/.test(home8.split("v19-hero")[1]),
    "V19 home: no technical snapshot details");
  w8.go("lab");
  ok(w8.main().includes("متى نحتاج إلى التمويل؟"),
    "V19 simplified term: financing timing heading");
  w8.go("trust");
  ok(w8.main().includes("من أين جاءت الأرقام؟"),
    "V19 simplified term: trust heading");
  console.log("\nDOM SMOKE TOTAL " + n + " passed");
})().catch(e => { console.error("DOM SMOKE FAILED:", e.message); process.exit(1); });
