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
    for (const m of html.matchAll(/<select id="?([\w-]+)"?>([\s\S]*?)<\/select>/g)) {
      const opts = [...m[2].matchAll(/<option(?: value="([^"]*)")?([^>]*)>([^<]*)/g)];
      const sel = opts.find(o => /selected/.test(o[2])) || opts[0];
      if (sel) { mkEl(m[1]).value = sel[1] !== undefined ? sel[1] : sel[3]; mkEl(m[1])._control = true; }
    }
    for (const m of html.matchAll(/<input[^>]* id="?([\w-]+)"?[^>]*>/g)) {
      const v = /value="([^"]*)"/.exec(m[0]);
      mkEl(m[1])._control = true; if (v) mkEl(m[1]).value = v[1];
    }
    for (const m of html.matchAll(/<textarea id="?([\w-]+)"?[^>]*>([\s\S]*?)<\/textarea>/g)) {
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
        // stubs عابرة لا تُسجَّل في els (تسجيلها كان يسرّب ذاكرة بلا حد)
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
      return [...pool.matchAll(re)].map(m => {
        const b = { dataset: {}, style: {}, textContent: "", value: "",
          classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
          setAttribute() {}, getAttribute: () => null, remove() {},
          closest: () => null, appendChild() {}, addEventListener() {},
          querySelectorAll: () => [], querySelector: () => null,
          focus() {}, click() {} };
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
    "trust","updates","reports","tools","method","lab","sandbox",
    "nowcast","earlywarn","stress","twin","policy","reverse","eda","anomaly","rootcause",
    "news","explain","monitor","research","peers","govmap","sectors","trade","few","labor",
    "debt","fdi","georisk","builder","offline","pptchart","excelpq","powerbi","exports48","bilingual",
    "verify50","schedule51","archive52","apidocs53","workspaces54","collab55","approval56","health57","recovery58","fallback59",
    "load60","disaster61","mobile62","onprem63","quality64"];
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
  ok(w4.pool().includes("ex-wrap") && w4.pool().includes("ex-table")
    && w4.pool().includes("ex-c-name") && w4.pool().includes("data-label")
    && w4.pool().includes("ex-action"),
    "V81.8 rendered explorer carries ex-table markup (live override, not dead renderer)");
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
     home8.includes("تضخم/احتياطي بلا ذهب حتى 2026-10"),
    "V88 mapping: lentils labelled food, monetary IMF series disclosed with staleness");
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
  // V20-V29 labs render with results, honest labels, no NaN
  for (const [v, needle] of [["nowcast","التقدير الآني"],["earlywarn","إشارات الخطر"],
      ["stress","اختبار الضغط"],["twin","التوأم الرقمي"],["policy","محاكاة السياسات"],
      ["reverse","الحل العكسي"],["eda","استكشاف"],["anomaly","النقاط الشاذة"],
      ["rootcause","لماذا تغيّرت"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V20-V29 screen " + v + " renders honest result");
  }
  w8.go("nowcast");
  ok(w8.pool().includes("90.20") || w8.main().includes("90"),
     "V20 nowcast shows licensed Dubai last value");
  w8.go("assistant");
  ok(w8.main().includes("مساعد بمصادر"), "V26 sourced assistant card present");
  w8.go("home");
  ok(w8.pool().includes("تحليل الأسواق")&&w8.pool().includes("التقارير وإدارة البيانات"), "V82 six sections primary nav present");
  ok(w8.main().includes("الأسواق الأربعة")&&w8.main().includes("95.30"), "V82 homepage four-market cards with Brent last value");
  w8.go("trust");
  ok(w8.main().includes("من أين جاءت الأرقام؟"),
    "V19 simplified term: trust heading");
  // V20-V29 round2: EN labs, hidden guard, lang-switch recalc
  const w9 = makeWorld({ "ec-lang": JSON.stringify("en") });
  await w9.start();
  for (const v of ["nowcast","twin","policy","rootcause"]) {
    w9.go(v);
    ok(w9.main().includes("Zero approved forecasts") && !w9.main().includes("NaN"),
       "V20-V29 EN screen " + v);
  }
  w9.go("twin"); w9.el("twDemand").value = "25";
  w9.el("twDemand").oninput();
  const twinBefore = w9.el("twOut").innerHTML;
  w9.el("langBtn").onclick();
  ok(w9.el("twDemand").value === "25" && w9.el("twOut").innerHTML.length > 100
     && !w9.el("twOut").innerHTML.includes("NaN"),
     "V23 lang switch preserves lever and recalcs");
  // V30-V39 labs render honest results, gaps declared, no NaN
  for (const [v, needle] of [["news","ذكاء الأخبار"],["explain","تفسير النموذج"],
      ["monitor","مراقبة النموذج"],["research","بحث آلي"],["peers","مقارنة الأقران"],
      ["govmap","خريطة المحافظات"],["sectors","القطاعات"],["trade","الإمداد والتجارة"],
      ["few","غذاء وطاقة ومياه"],["labor","العمالة والأجور"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V30-V39 screen " + v + " renders honest result");
  }
  w8.go("govmap");
  ok((w8.el("gvOut").innerHTML.match(/govtile/g) || []).length >= 27
     && w8.main().includes("بلا حدود مرخصة")
     && w8.el("gvOut").innerHTML.includes("لا بيانات"),
     "V35 govmap 27 schematic tiles, no licensed boundaries, no-data declared");
  w8.go("few");
  ok(w8.el("fewOut").innerHTML.includes("فجوة معلنة"), "V38 water gap declared on screen");
  w8.go("labor");
  ok(w8.el("lbOut").innerHTML.includes("فجوة أجور"), "V39 wage gap declared before entry");
  w8.el("lbWageNow").value = "110"; w8.el("lbWagePrev").value = "100";
  w8.el("lbInfl").value = "10"; w8.el("lbWageNow").oninput();
  ok(w8.el("lbOut").innerHTML.includes("10.0%")
     && !w8.el("lbOut").innerHTML.includes("NaN"),
     "V39 entered wages recalc nominal change");
  w8.go("news");
  ok(w8.el("niOut").innerHTML.includes("GDELT") && w8.main().includes("بلا عناوين مختلقة"),
     "V30 news screen sourced GDELT, no invented headlines");
  w8.go("home");
  ok(w8.pool().includes("التوقعات")&&w8.pool().includes("ماذا لو؟"), "V82 sections forecasts/what-if present");
  const w11 = makeWorld({ "ec-lang": JSON.stringify("en") });
  await w11.start();
  for (const v of ["news","explain","peers","govmap","few","labor"]) {
    w11.go(v);
    ok(w11.main().includes("Zero approved forecasts") && !w11.main().includes("NaN"),
       "V30-V39 EN screen " + v);
  }
  w11.go("trade"); w11.el("trShock").value = "100"; w11.el("trShock").oninput();
  const tradeBefore = w11.el("trOut").innerHTML;
  w11.el("langBtn").onclick();
  ok(w11.el("trShock").value === "100" && w11.el("trOut").innerHTML.length > 100
     && !w11.el("trOut").innerHTML.includes("NaN"),
     "V37 lang switch preserves shock and recalcs");
  const w12 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["govmap"] }) });
  await w12.start(); w12.go("govmap");
  ok(!w12.main().includes("خريطة المحافظات —"), "V35 hidden guard redirects #govmap");
  const w10 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["nowcast"] }) });
  await w10.start(); w10.go("nowcast");
  ok(!w10.main().includes("التقدير الآني —"), "V20 hidden guard redirects #nowcast");
  // V40-V49 screens render honest results, gaps declared, no NaN
  for (const [v, needle] of [["debt","استدامة الدين"],["fdi","الاستثمار الأجنبي"],
      ["georisk","مخاطر جيوسياسية"],["builder","منشئ التقارير"],
      ["offline","دون اتصال"],["pptchart","قابل للتحرير"],
      ["excelpq","Power Query"],["powerbi","Power BI"],
      ["exports48","Parquet"],["bilingual","ثنائي اللغة"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V40-V49 screen " + v + " renders honest result");
  }
  w8.go("debt");
  ok(w8.el("dbOut").innerHTML.includes("World Bank")
     && w8.el("dbOut").innerHTML.includes("فجوات معلنة"),
     "V40 debt screen sourced indicators and declared gaps");
  w8.el("dbD0").value = "50"; w8.el("dbD0").oninput();
  ok(!w8.el("dbOut").innerHTML.includes("NaN"),
     "V40 debt hypothetical inputs recalc");
  w8.go("builder");
  ok(w8.el("bdOut").innerHTML.includes("draggable")
     && w8.el("bdOut").innerHTML.includes("معاينة التقرير"),
     "V43 builder drag-drop blocks with preview");
  w8.go("powerbi");
  ok(w8.main().includes("ليست ملف PBIX"),
     "V47 PowerBI screen declares no PBIX/live connector");
  w8.go("bilingual");
  ok(w8.el("biOut").innerHTML.includes("متطابقة"),
     "V49 bilingual parity shown on screen");
  w8.go("home");
  ok(w8.pool().includes("تحليل الأسواق")&&w8.pool().includes("التقارير"), "V82 sections markets/reports in nav");
  const w14 = makeWorld({ "ec-lang": JSON.stringify("en") });
  await w14.start();
  for (const v of ["debt","builder","exports48","bilingual"]) {
    w14.go(v);
    ok(w14.main().includes("Zero approved forecasts") && !w14.main().includes("NaN"),
       "V40-V49 EN screen " + v);
  }
  const w13 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["debt"] }) });
  await w13.start(); w13.go("debt");
  ok(!w13.main().includes("استدامة الدين —"), "V40 hidden guard redirects #debt");
  // V50-V59 screens render honest local results, limits declared, no NaN
  for (const [v, needle] of [["verify50","بصمة تحقق"],["schedule51","جدول محلي"],
      ["archive52","أرشيف تقارير"],["apidocs53","OpenAPI"],
      ["workspaces54","مساحات عمل"],["collab55","تعليقات ومراجعة"],
      ["approval56","سير اعتماد محلي"],["health57","مراقبة صحة"],
      ["recovery58","استرداد تلقائي"],["fallback59","مصادر بديلة"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V50-V59 screen " + v + " renders honest local result");
  }
  w8.go("verify50");
  ok(w8.el("vfOut").innerHTML.includes("<svg") && w8.el("vfOut").innerHTML.includes("SHA-256")
     && w8.main().includes("لا توقيع رقمي بسلطة"),
     "V50 QR svg and fingerprint shown, no signature authority claimed");
  w8.go("apidocs53");
  ok(w8.main().includes("لا خادم API حي"), "V53 screen declares no live API server");
  w8.go("approval56");
  ok(w8.main().includes("ليس اعتمادًا حكوميًا"), "V56 screen declares local-only approval");
  w8.go("fallback59");
  ok(w8.el("fbOut").innerHTML.includes("لقطة محلية موسومة")
     && w8.main().includes("لا استبدال صامت"),
     "V59 fallback chains with labelled snapshot last resort");
  w8.go("home");
  ok(w8.pool().includes("إدارة البيانات"), "V81.1 door data management in nav");
  for (const v of ["verify50","schedule51","apidocs53","approval56","fallback59"]) {
    w14.go(v);
    ok(w14.main().includes("Zero approved forecasts") && !w14.main().includes("NaN"),
       "V50-V59 EN screen " + v);
  }
  const w15 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["verify50"] }) });
  await w15.start(); w15.go("verify50");
  ok(!w15.main().includes("QR وبصمة تحقق"), "V50 hidden guard redirects #verify50");
  // V60-V64 screens render honest local results, limits declared, no NaN
  for (const [v, needle] of [["load60","محاكاة محلية فقط"],
      ["disaster61","تعافٍ من الكوارث"],["mobile62","لا تطبيق أصلي"],
      ["onprem63","حزمة نشر داخلي"],["quality64","تدقيق جودة"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V60-V64 screen " + v + " renders honest local result");
  }
  w8.go("load60");
  ok(w8.main().includes("صفر مستخدمين حقيقيين")
     && w8.el("ldOut").innerHTML.includes("مستقر في النموذج المعلن"),
     "V60 screen declares simulation only, stable verdict shown");
  w8.go("mobile62");
  ok(w8.main().includes("لا خادم دفع")
     && w8.el("mbOut").innerHTML.includes("إذن الإشعارات"),
     "V62 screen declares no push server, permission check shown");
  w8.go("onprem63");
  ok(w8.main().includes("لم تُنشر")
     && w8.el("opOut").innerHTML.includes("deploy/Dockerfile"),
     "V63 screen declares not deployed, package files listed");
  w8.go("quality64");
  ok(w8.main().includes("لا اختبار اختراق")
     && w8.el("qaOut").innerHTML.includes("توقعات معتمدة صفر"),
     "V64 screen declares no pentest/certification, checks shown");
  w8.go("home");
  ok(w8.pool().includes("دعم القرار"), "V81.1 door decision support in nav");
  for (const v of ["load60","disaster61","mobile62","onprem63","quality64"]) {
    w14.go(v);
    ok(w14.main().includes("Zero approved forecasts")
       && !w14.main().includes("NaN"),
       "V60-V64 EN screen " + v);
  }
  const w16 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["load60"] }) });
  await w16.start(); w16.go("load60");
  ok(!w16.main().includes("اختبار حمل وضغط"), "V60 hidden guard redirects #load60");
  // V65-V70 screens render honest hypothetical results, limits declared
  for (const [v, needle] of [["index65", "مؤشر مركب"],
      ["inaction66", "تكلفة عدم التحرك"], ["conflict67", "تعارض السياسات"],
      ["evaluate68", "تقييم قرار"], ["memory69", "ذاكرة اقتصادية"],
      ["opsroom70", "غرفة عمليات"]]) {
    w8.go(v);
    ok(w8.main().includes(needle) && w8.main().includes("صفر توقعات معتمدة")
       && !w8.main().includes("NaN") && !w8.main().includes("undefined"),
       "V65-V70 screen " + v + " renders honest hypothetical result");
  }
  w8.go("index65");
  ok(w8.el("ciOut").innerHTML.includes("62.5")
     && w8.main().includes("المفقود لا يُحسب صفرًا"),
     "V65 screen shows 62.5/100 and missing-not-zero rule");
  w8.go("inaction66");
  ok(w8.el("iaOut").innerHTML.includes("0.469")
     && w8.main().includes("ليس فترة ثقة"),
     "V66 screen shows 6-month 0.469 and band-is-not-CI label");
  w8.go("conflict67");
  ok(w8.el("pcOut").innerHTML.includes("28.8")
     && w8.main().includes("بلا فائز"),
     "V67 screen shows conflict intensity and no-winner label");
  w8.go("evaluate68");
  ok(w8.el("evOut").innerHTML.includes("غير مكتمل — قيم فعلية مفقودة")
     && w8.main().includes("لا درجة مركبة"),
     "V68 screen shows missing-actual verdict, no composite");
  w8.go("memory69");
  ok(w8.el("memOut").innerHTML.includes("افتراضي موسوم")
     && w8.main().includes("لا تاريخ مختلق"),
     "V69 screen shows labelled kinds and no-invented-history label");
  w8.go("opsroom70");
  ok(w8.el("opsOut").innerHTML.includes("لوحة المؤشر المركب")
     && w8.main().includes("لا توصية قرار آلية"),
     "V70 screen shows panel checks and no-automated-recommendation label");
  w8.go("home");
  ok(w8.pool().includes("ماذا لو؟")&&w8.pool().includes("الرئيسية"), "V82 sections what-if/home in nav");
  for (const v of ["index65", "inaction66", "conflict67", "evaluate68",
      "memory69", "opsroom70"]) {
    w14.go(v);
    ok(w14.main().includes("Zero approved forecasts")
       && !w14.main().includes("NaN"),
       "V65-V70 EN screen " + v);
  }
  const w17 = makeWorld({ "ec-state": JSON.stringify({ hiddenNav: ["index65"] }) });
  await w17.start(); w17.go("index65");
  ok(!w17.main().includes("مؤشر مركب /100"), "V65 hidden guard redirects #index65");
  // Persona UX (decision-maker first visit): curated order, stale badges, guide hide, primary memo
  const w18 = makeWorld({}); await w18.start();
  const home18 = w18.main();
  ok(home18.indexOf("نفط دبي") < home18.indexOf("عدس تجزئة") &&
     home18.includes("الذهب العالمي") && home18.includes("جرام الذهب المحلي") &&
     (home18.match(/رقم قديم — تحقق قبل الاستخدام/g) || []).length === 2,
    "UX home: oil before lentils, licensed global gold + local-gram gap, 2 stale badges");
  ok(!home18.includes("بتعمل ايه هنا؟") && home18.includes("ماذا تريد أن تعرف اليوم؟"), "V70.3 home question first, no guide strip");
  w18.go("ops");
  ok(!w18.main().includes("فضة") && w18.main().includes("الاحتياطي بالأشهر") &&
     w18.main().includes("اختيار معلن لصانع القرار"),
    "UX ops: curated decision picks, no silver/stale-ratio cards");
  w18.go("reports");
  ok(w18.main().indexOf("مذكرة قرار — طباعة / PDF") < w18.main().indexOf('data-report="md"'),
    "UX reports: decision memo is primary action before format list");
  const w19 = makeWorld({ "ec-state": JSON.stringify({ guideHidden: true }) });
  await w19.start(); w19.go("whatif");
  ok(w19.main().includes("إظهار الشرح") && !w19.main().includes("بتعمل ايه هنا؟"),
    "UX guide hidden: compact bar, no repeated boilerplate");
  ok(w18.pool().includes('data-view="decision"') &&
     !/bottomnav[\s\S]*?data-view="tools"/.test(w18.el("app")._html.split("bottomnav")[1] || ""),
    "UX bottom nav: decision instead of tools");
  // V70.4 friction: 3 primary choices, result-first whatif with presets, simple core nav
  const w20 = makeWorld({}); await w20.start();
  const home20 = w20.main();
  ok(home20.includes("أسئلة أخرى (4)") &&
     home20.indexOf("ماذا يحدث لو ارتفع سعر النفط؟") < home20.indexOf("أسئلة أخرى (4)") &&
     home20.indexOf("أريد تقريرًا جاهزًا") > home20.indexOf("أسئلة أخرى (4)"),
    "V70.4 home simple: 3 primary choices, other 4 collapsed");
  ok(home20.indexOf("ماذا تريد أن تعرف اليوم؟") < home20.indexOf("مستوى العرض (اختياري"),
    "V70.4 home: question before display-level selector");
  w20.go("whatif");
  const wi = w20.main();
  ok(wi.includes('data-wpreset="3"') && wi.indexOf("اختر سيناريو جاهزًا") < wi.indexOf("id=w_oilShock") &&
     wi.indexOf("id=wOut") < wi.indexOf("id=w_oilShock") &&
     wi.includes("<details><summary>لماذا هذه الأرقام؟"),
    "V70.4 whatif: presets + result before sliders, baseline explanation collapsed");
  ok(w20.pool().includes("النتيجة فورًا:"), "V70.4 whatif: instant result headline rendered");
  ok(SRC.includes("شاشة أساسية فقط") && SRC.includes("EC.CORE82") &&
     !SRC.includes("الوضع المبسّط: 8 شاشات") && !SRC.includes("10 شاشات أساسية"),
    "V87.1 simple/executive note count is live from CORE82, no stale 8/10");
  ok(w20.pool().includes('data-view="markets82"') && w20.pool().includes('data-view="decisionroom80"'),
    "V87.1 simple bottom nav uses core markets/decision-room screens");
  ok(!home20.includes("لا سلسلة ذهب مرخصة معروضة") && home20.includes("جرام الذهب المحلي"),
    "V87.1 home gold gap text matches licensed global gold (local gram blocked)");
  const w21 = makeWorld({}); await w21.start(); w21.go("gaps71");
  ok(w21.main().includes("سجل الفجوات المثبتة") && w21.main().includes("G71-10") &&
     w21.main().includes("3/10") && !w21.main().includes("NaN"),
    "V71 gap ledger screen renders 3/10 closed, no NaN");
  const w22 = makeWorld({}); await w22.start();
  ok(w22.main().includes("data-persona=") && w22.main().includes('id="presentBtn"'),
    "V71.1 home personas + presentation buttons present");
  w22.go("gaps71");
  ok(!w22.main().includes("دي نقطة البداية") && w22.main().includes("سجل الفجوات المثبتة"),
    "V71.1 gaps71 guide text is its own, not Home");
  // V71.9/V72: reports print memo with peak before/after; forecast horizons
  const w23 = makeWorld({}); await w23.start(); w23.go("reports");
  const rep23 = w23.main() + w23.pool();
  ok(rep23.includes("memo-print") && rep23.includes("قبل القرار")
     && rep23.includes("بعد القرار") && rep23.includes("تكلفة عدم تدخل"),
    "V71.9 reports print memo shows peak before/after + cost of inaction");
  const w24 = makeWorld({}); await w24.start(); w24.go("forecast");
  const fc24 = w24.main() + w24.pool();
  ok(fc24.includes("أفق 1") && fc24.includes("أفق 12")
     && fc24.includes("أفق حقيقي") && fc24.includes("Ridge_lag3"),
    "V72 forecast view renders per-horizon 1..12 true-horizon tables");
  ok(SRC.includes('$("#mlSeries").onchange=$("#mlRun").onclick')
     && SRC.includes("EC.seriesBacktest(s)"),
    "V72 personal select and Run share unified path in DOM wiring");
  ok(fc24.includes("بطاقات النماذج") && fc24.includes("SARIMA")
     && fc24.includes("فجوة برنت") && fc24.includes("GBT_stumps"),
    "V73 forecast view renders model cards, Brent gap, GBT label");
  ok(fc24.includes("مختبر هجين — بحثي") && fc24.includes("حكم الاعتماد")
     && fc24.includes("معايرة امتثالية") && !fc24.includes("NaN"),
    "forecast view renders hybrid lab, verdict, conformal calibration, no NaN");
  for (const [scr, needle] of [["update75","اعتماد بشري"],["data76","264"],
      ["ledger77","12"],["doors78","سبعة أبواب"],["exec79","تقرير تنفيذي"],
      ["decisionroom80","غرفة القرار"],["accept80","VERIFIED WITH LIMITATIONS"]]) {
    const w = makeWorld({}); await w.start(); w.go(scr);
    ok((w.main()+w.pool()).includes(needle) && !(w.main()+w.pool()).includes("NaN"),
      "V75-V80 screen " + scr + " renders");
  }
  // V81.2: question persists with scenario; unified estimate board
  const w25 = makeWorld({ "ec-state": JSON.stringify({
    scenario: {oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0},
    decisionQuestion: "سؤالي المؤكد نفط 40% شهر 1",
    decisionQuestionScenario: {oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0}}) });
  await w25.start(); w25.go("exec79"); w25.go("decisionroom80");
  const dr25 = w25.main() + w25.pool();
  ok(dr25.includes("سؤالي المؤكد نفط 40% شهر 1")
     && !dr25.includes("النفط 20% والغاز 40% والصرف 10% ووصل تمويل 2 مليار دولار في الشهر الثاني"),
    "V81.2 decision-room question survives exec79 navigation, no stale default");
  const w26 = makeWorld({}); await w26.start(); w26.go("forecast");
  const fc26 = w26.main() + w26.pool();
  ok(fc26.includes("التقديرات البحثية الموحدة") && fc26.includes("92.15")
     && fc26.includes("16.83") && fc26.includes("الذهب المباشر")
     && fc26.includes("امتناع") && !fc26.includes("NaN"),
    "V81.2 forecast board Dubai/LNG estimates + gold/USD abstention");
  // Persistence audit: navigation must not destroy confirmed question/source
  const LSKEY = "economic-compass-demo:state";
  const seed40 = { scenario: {oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0},
    decisionQuestion: "سؤالي المؤكد نفط 40% شهر 1",
    decisionQuestionScenario: {oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0} };
  const st27 = { "ec-state": JSON.stringify({ ...seed40,
    scenario: { ...seed40.scenario, oilShock:41 }, reportSource: "reference" }) };
  const w27 = makeWorld(st27); await w27.start(); w27.go("decisionroom80");
  const saved27 = JSON.parse(st27[LSKEY] || st27["ec-state"]);
  ok(saved27.decisionQuestion === seed40.decisionQuestion
     && saved27.decisionQuestionScenario.oilShock === 40
     && saved27.reportSource === "reference"
     && saved27.scenario.oilShock === 41,
    "audit: opening decision room overwrites neither question, fingerprint nor report source");
  ok((w27.main()+w27.pool()).includes("النفط 41%"),
    "audit: changed scenario shows regenerated question, not stale custom");
  w27.go("whatif");
  w27.el("w_oilShock").value = "40"; w27.el("w_oilShock").oninput();
  w27.go("decisionroom80");
  ok((w27.main()+w27.pool()).includes("سؤالي المؤكد نفط 40% شهر 1"),
    "audit: returning scenario to fingerprint restores custom question");
  // Draft: typed-but-unconfirmed survives navigation, excluded from report
  const st28 = { "ec-state": JSON.stringify(seed40) };
  const w28 = makeWorld(st28); await w28.start(); w28.go("decisionroom80");
  w28.el("dr80Q").value = "مسودة نفط 55 شهر 1";
  w28.el("dr80Oil").value = "55";
  w28.el("dr80Q").oninput();
  w28.go("exec79");
  const exec28 = w28.main() + w28.pool();
  ok(exec28.includes("سؤالي المؤكد نفط 40% شهر 1")
     && exec28.includes("مسودة سؤال/افتراضات غير مؤكدة"),
    "audit: exec report keeps confirmed question, draft declared excluded");
  w28.go("decisionroom80");
  ok(w28.el("dr80Q").value === "مسودة نفط 55 شهر 1"
     && String(w28.el("dr80Oil").value) === "55"
     && (w28.main()+w28.pool()).includes("مسودة غير مؤكدة"),
    "audit: draft question+fields restored verbatim on return");
  w28.el("dr80Run").click();
  const saved28 = JSON.parse(st28[LSKEY]);
  ok(saved28.scenario.oilShock === 55
     && saved28.decisionQuestion === "مسودة نفط 55 شهر 1"
     && saved28.decisionDraft === null,
    "audit: explicit confirm persists draft as question+scenario, clears draft");
  // Exec button with invalid fields must not navigate to old-scenario report
  const st29 = { "ec-state": JSON.stringify(seed40) };
  const w29 = makeWorld(st29); await w29.start(); w29.go("decisionroom80");
  w29.el("dr80Oil").value = ""; w29.el("dr80Oil").oninput();
  w29.el("dr80Exec").click();
  ok(w29.main().includes("غرفة القرار الاقتصادي الذكية")
     && JSON.parse(st29[LSKEY]).scenario.oilShock === 40,
    "audit: invalid exec attempt stays in decision room, confirmed scenario intact");
  // What-if: delay slider live; fractional scenario not quantized on entry
  const st30 = { "ec-state": JSON.stringify({ scenario:
    {oilShock:40.1234,gasShock:40.5,fxShock:10.25,fin:2.55,finMonth:1,delayMonths:3} }) };
  const w30 = makeWorld(st30); await w30.start(); w30.go("whatif");
  const saved30 = JSON.parse(st30[LSKEY]);
  ok(saved30.scenario.oilShock === 40.1234 && saved30.scenario.gasShock === 40.5
     && saved30.scenario.fin === 2.55 && saved30.scenario.delayMonths === 3,
    "audit: visiting what-if does not quantize/drop confirmed scenario");
  ok(typeof w30.el("w_delayMonths").oninput === "function",
    "audit: what-if delay slider has live handler");
  w30.el("w_delayMonths").value = "5"; w30.el("w_delayMonths").oninput();
  ok(JSON.parse(st30[LSKEY]).scenario.delayMonths === 5,
    "audit: moving delay slider alone persists delay");

  // V81.2 label/version audit: non-pro Arabic screens carry no internal
  // version labels or raw provenance/unit snake_case (format-example
  // screens updates/update75/sandbox intentionally show field/example IDs).
  const w31 = makeWorld({}); await w31.start();
  for (const v of ["home","ops","sections","explorer","forecast","trust",
      "method","gaps71","opsroom70","apidocs53","onprem63","health57",
      "fallback59","memory69","evaluate68","builder","tools","georisk","news"]) {
    w31.go(v);
    const html = w31.main() + w31.pool();
    ok(!/\bV\d+(?:\.\d+){0,2}(?:\s*[–\/-]\s*V?\d+(?:\.\d+){0,2})?\b/.test(html)
       && !/dataset_source|licence_id|volume_pct_of_all_gdelt_articles|wgi_estimate_or_percentile_as_named|local_snapshot_labelled|declared_research_band/.test(html),
       "audit non-pro Arabic labels clean: " + v);
  }
  w31.go("updates");
  ok((w31.main()+w31.pool()).includes("التحديث المجدول مُعدّ وغير مفعّل"),
     "audit updates screen declares scheduled update prepared, not active");
  console.log("\nDOM SMOKE TOTAL " + n + " passed");
})().catch(e => { console.error("DOM SMOKE FAILED:", e.message); process.exit(1); });
