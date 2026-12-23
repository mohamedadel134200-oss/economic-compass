"use strict";
/* V88 Track C regression: pure engines + RENDERED output (DOM stub reused
   from dom-smoke.js makeWorld), not source-string checks only. */
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const EC = require("../assets/app.js");
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const SRC = fs.readFileSync("assets/app.js", "utf8");
const CSS = fs.readFileSync("assets/style.css", "utf8");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

/* ---- pure engines ---- */
const brief = EC.homeBrief88(D);
ok(brief.markets.length === 5 && brief.approvedForecasts === 0, "home brief: 5 markets, 0 approved");
for (const m of brief.markets) {
  ok(m.factors.length === 3, m.id + " top-3 factors");
  ok(Math.abs(m.factors[0].value) >= Math.abs(m.factors[1].value)
    && Math.abs(m.factors[1].value) >= Math.abs(m.factors[2].value),
    m.id + " factors ranked by |value|");
  ok(m.changed.newPeriod === m.lastPeriod && m.changed.available === m.lastAvailable,
    m.id + " what-changed matches latest observation");
}
ok(!brief.markets[3].abstained && brief.markets[3].lastValue === 50.3017
  && brief.markets[3].lastPeriod === "2026-08-01"
  && brief.markets[3].licence.includes("IMF")
  && brief.markets[3].stalenessDays === 82
  && brief.markets[3].blockedNote_en.includes("Daily CBE blocked"),
  "USD/EGP monthly IMF real value 50.3017@2026-08, licence+staleness, daily blocked");
ok(!brief.markets[4].abstained && brief.markets[4].lastValue === 6241.9292
  && brief.markets[4].blockedNote_en.includes("not a jeweller price"),
  "gold gram 21k theoretical 6241.9292, premium blocked, not jeweller");
const chart = EC.homeChart88(D, "brent");
ok(chart.history.length === 36 && chart.forecast.map(f => f.period).join() === "2027-01-01,2027-02-01,2027-03-01",
  "home chart V89: 36m history + Jan/Feb/Mar 2027 future");
ok(chart.forecast.every(f => f.lo <= f.point && f.point <= f.hi),
  "home chart: point inside uncertainty band at every horizon");
ok(!EC.homeChart88(D, "usd_egp_monthly").abstained && EC.homeChart88(D, "usd_egp_monthly").forecast.length === 3, "home chart USD/EGP monthly IMF history+forecast");
const imp = EC.egyptImpact88({ oilShock: 20, gasShock: 40, fxShock: 10, fin: 2, finMonth: 5 });
ok(imp.hypothetical && imp.gap > imp.residual && imp.peakImprovement >= 0,
  "Egypt impact hypothetical, gap>residual");

const tm = EC.timeMachine88(D, "brent", "2024-06-15", 1);
ok(tm.ok && tm.lastKnownAvailable <= "2024-06-15" && tm.targetPeriod === "2024-06-01",
  "time machine: only then-available info, target after origin");
ok(tm.realized != null && near(tm.error, tm.realized - tm.point, 0.001)
  && tm.inBand === (Math.abs(tm.realized - tm.point) <= (tm.hi - tm.lo) / 2 + 1e-9),
  "time machine: realized outcome scored against issued point/band");
/* leakage: changing the future realized value must not move the issued point */
const D2 = JSON.parse(JSON.stringify(D));
const lng = Object.values(D2.series).find(s => s.series_id.includes("series_lng_japan"));
const tmA = EC.timeMachine88(D, "lng_japan", "2024-06-15", 1);
lng.history = lng.history.map(x => x[0] >= "2024-06-01" ? [x[0], x[1] * 3, x[2]] : x);
const tmB = EC.timeMachine88(D2, "lng_japan", "2024-06-15", 1);
ok(tmA.point === tmB.point && tmA.realized !== tmB.realized,
  "time machine leakage guard: future change moves realized, never the point");
ok(EC.timeMachine88(D, "brent", "2007-01-01", 1).abstained, "time machine abstains <60 known points");
ok(EC.timeMachine88(D, "usd_egp_monthly", "2024-06-15", 1).ok, "time machine USD/EGP monthly IMF runs as-known");
ok(EC.timeMachine88(D, "brent", "15-06-2024", 1).abstained, "time machine invalid date abstains");

const why = EC.whyChanged88(D, "brent");
ok(!why.abstained && why.causal === false
  && near(why.revision, why.currentPoint - why.priorPoint, 0.002)
  && /غير سببي|Non-causal/.test(why.note_ar + why.note_en),
  "why-changed: same-target revision, labelled non-causal");
ok(!EC.whyChanged88(D, "usd_egp_monthly").abstained, "why-changed USD/EGP monthly IMF computed");

const reg = EC.forecastRegistry86(D);
const scored0 = EC.scoreRegistry88(reg.entries, {});
ok(scored0.awaiting === reg.entries.length && scored0.mae === null,
  "registry: awaiting actuals, no invented MAE");
const key = reg.entries[0].market + "|" + reg.entries[0].targetPeriod;
const scored1 = EC.scoreRegistry88(reg.entries, { [key]: reg.entries[0].point + 2 });
ok(scored1.scored === 1 && scored1.mae === 2
  && scored1.entries[0].point === reg.entries[0].point,
  "registry scoring attaches actual, issued point immutable");
const sim = EC.simulatedRegistry88(D, "brent", 12);
ok(sim.simulated && sim.scored === 12 && sim.mae > 0,
  "simulated past M0 registry scored and labelled simulation");

const risk = EC.egyptRisk88(D);
ok(Object.values(EC.RISK_WEIGHTS88).reduce((a, b) => a + b, 0) === 100,
  "risk weights documented and sum to 100");
ok(!risk.abstained && risk.coveragePct === 100 && risk.missing.length === 0
  && risk.official === false, "risk index computed, coverage recomputed 100% after Track A, not official");
ok(risk.components.find(c => c.id === "usd_egp").score === 50,
  "risk USD/EGP monthly component scored from IMF point gap (not missing/zero)");
ok(risk.gaps.some(g => g.includes("daily_cbe_outside_index_blocked")),
  "risk gaps declare daily CBE/premium/Egypt gas outside index blocked");
const riskEmpty = EC.egyptRisk88({ as_of: D.as_of, snapshot_id: "x", series: {} });
ok(riskEmpty.coveragePct === 75 && riskEmpty.missing.includes("gas_point_gap"),
  "risk without LNG series: coverage honestly 75%, gas missing not zero");
ok(EC.compositeIndex({ components: [{ id: "a", score: 50, weight: 30 },
  { id: "b", score: null, weight: 70 }], minCoveragePct: 70 }).abstained,
  "risk composite honestly abstains below 70% coverage");

const al = EC.alerts88(D);
ok(al.thresholdsDeclared && al.counts.grey === 3
  && al.signals.filter(s => s.level === "grey").every(s => s.value === null)
  && al.signals.some(s => s.id === "usd_egp_monthly_stale_days" && s.value === 82 && s.level === "red"),
  "alerts: 5 markets computed, USD/gram staleness red, daily/premium/gas-cost grey");

const aGold = EC.assistant88("ما سعر الذهب؟", D, {});
ok(!aGold.abstained && aGold.text.includes(EC.fmt(brief.markets[1].lastValue, 2))
  && aGold.citations[0].snapshot === D.snapshot_id,
  "assistant gold answer bound to computed engine value + snapshot");
const aUsd = EC.assistant88("ما سعر الدولار مقابل الجنيه؟", D, {});
ok(!aUsd.abstained && aUsd.text.includes("50.30") && aUsd.text.includes("IMF")
  && aUsd.text.includes("82") && aUsd.text.includes("اليومي CBE محجوب"),
  "assistant USD/EGP monthly IMF value+licence+staleness, daily blocked");
const aGram = EC.assistant88("ما سعر جرام الذهب 21؟", D, {});
ok(!aGram.abstained && aGram.text.includes("6,241.93")
  && aGram.text.includes("ليس سعر صاغة"),
  "assistant gram 21k theoretical value, premium blocked label");
ok(!EC.assistant88("لماذا تغيرت نقطة برنت؟", D, {}).abstained
  && /غير سببي/.test(EC.assistant88("لماذا تغيرت نقطة برنت؟", D, {}).text),
  "assistant why-changed bound + non-causal label");
ok(EC.assistant88("سؤال بلا دليل إطلاقًا xyz", D, {}).abstained,
  "assistant unknown question abstains");

const pack = EC.reportPack88(D, { oilShock: 20, gasShock: 40, fxShock: 10, fin: 2, finMonth: 5 }, "ar");
ok(pack.formats.join() === "print_pdf,xlsx,pptx,csv,json,one_page,comparison",
  "report pack: all 7 formats declared");
ok(pack.onePage.includes("صفر توقعات معتمدة") && pack.onePage.includes("50.30")
  && pack.onePage.includes("6,241.93") && pack.onePage.includes("محجوب بلا قيم")
  && pack.csv.trim().split("\n").length >= 6 && pack.csv.includes("فجوة,")
  && JSON.parse(pack.json).approvedForecasts === 0
  && JSON.parse(pack.json).risk.coveragePct === 100,
  "report pack one-page/CSV/JSON carry USD+gram values, blocked line, zero approved");
ok(pack.sheets.length === 4 && pack.slides.length === 4
  && pack.comparison.includes("سيناريو"), "report pack sheets/slides/comparison present");
const xlsx = EC.ooxml("xlsx", pack.onePage.split("\n"), "t", { sheets: pack.sheets });
const pptx = EC.ooxml("pptx", pack.onePage.split("\n"), "t", { slides: pack.slides });
ok(Buffer.from(xlsx).slice(0, 2).toString() === "PK"
  && Buffer.from(pptx).slice(0, 2).toString() === "PK",
  "report pack Excel/PowerPoint bytes are real OOXML (PK)");

const a11y = EC.a11yCheck88(CSS, '<canvas role="img" aria-label="x"></canvas><button>ok</button>');
ok(a11y.passed === a11y.total && a11y.contrast.every(c => c.ratio >= 4.5),
  "WCAG/mobile code checks all pass, contrast AA computed");
ok(EC.contrast88("#000000", "#FFFFFF") === 21, "contrast ratio black/white = 21");

/* ---- rendered output (DOM stub from dom-smoke) ---- */
const smoke = fs.readFileSync("tests/dom-smoke.js", "utf8");
const cut = smoke.indexOf("(async () => {");
const makeWorld = eval(smoke.slice(smoke.indexOf("function makeWorld"), cut)
  + ";makeWorld");
(async () => {
  const w = makeWorld({});
  await w.start();
  const clean = (html, v) => ok(!/NaN|undefined/.test(html), v + " rendered clean (no NaN/undefined)");

  w.go("home"); let html = w.main(); clean(html, "home");
  ok(html.includes("v89-home") && !html.includes('class="card v88-home"'),
    "V89 home decluttered, V88 strip suppressed");
  for (const m of ["البترول (برنت)", "الذهب العالمي", "الغاز المسال (اليابان)", "الدولار مقابل الجنيه"])
    ok(html.includes(m), "home ≤2 clicks: market visible — " + m);
  ok((html.match(/data-market89=/g) || []).length === 4, "V89 home market selector 4 buttons");
  ok(/<canvas[^>]*role="img"[^>]*aria-label=/.test(html), "home chart canvas role=img + aria-label");
  ok(html.includes("متقطع") && html.includes("نطاق 80"), "home chart legend: dashed forecast + 80% band");
  ok(html.includes("يناير 2027") && html.includes("الشهر الجاري")
    && html.includes("ليست سعر اليوم"),
    "V89 home future/current/age labels rendered");
  ok(html.includes("جرّب تأثيره على مصر") && html.includes('data-go="whatif"')
    && html.includes('data-go="exec79"') && html.includes('data-go="forecast84"'),
    "home Egypt impact + scenario/report/detail buttons (1 click)");
  const homeA11y = EC.a11yCheck88(CSS, html);
  ok(homeA11y.checks.canvasRoleImg && homeA11y.checks.canvasAriaLabel
    && homeA11y.checks.buttonsHaveText, "home rendered HTML passes canvas/button a11y checks");

  w.go("forecast84"); html = w.main(); clean(html, "forecast84");
  ok(html.includes("v88-why") && html.includes(EC.fmt(why.currentPoint, 2)),
    "forecast84 why-changed panel with engine value");
  w.go("update86"); html = w.main(); clean(html, "update86");
  ok(html.includes("v88-registry") && html.includes("بانتظار")
    && html.includes("MAE " + EC.fmt(sim.mae, 3)),
    "update86 registry vs actual + simulated MAE rendered");
  w.go("time"); html = w.main(); clean(html, "time");
  ok(html.includes("v88-time") && html.includes('for="tm88Date"')
    && html.includes('id="tm88Run"'), "time machine simulator rendered with labelled inputs");
  w.el("tm88Run").click();
  const tmOut = w.el("tm88Out").innerHTML;
  ok(tmOut.includes(EC.fmt(tm.point, 2)) && tmOut.includes(EC.fmt(tm.realized, 2)),
    "time machine run renders issued point + realized outcome");
  w.go("assistant"); html = w.main(); clean(html, "assistant");
  ok((html.match(/data-q88=/g) || []).length === 7, "assistant computed-question buttons rendered");
  w.go("exec79"); html = w.main(); clean(html, "exec79");
  ok((html.match(/data-pack88=/g) || []).length === 7
    && html.includes("حزمة تقرير تلقائية"), "exec79 report pack 7 format buttons rendered");
  w.go("earlywarn"); html = w.main(); clean(html, "earlywarn");
  ok(html.includes("v88-risk") && html.includes("تغطية") && html.includes("100"),
    "earlywarn risk weights table, coverage 100% recomputed");
  w.go("markets82"); html = w.main(); clean(html, "markets82");
  ok(html.includes("الأسواق الأربعة"), "markets82 still present (no tool deleted)");

  console.log("V88 Track C TOTAL " + n + " tests passed");
})().catch(e => { console.error(e); process.exit(1); });
