"use strict";
/* V90.1 regression tests for the V90 3-track audit defects B1/B2/A1/A2
   (+ B3/B4/B7 guards). Run: node tests/v901-regression.js */
const EC = require("../assets/app.js");
const fs = require("fs"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const appSrc = fs.readFileSync("assets/app.js", "utf8");

/* B1: no undefined scenario function; pack gate uses current scenario */
ok(!appSrc.includes("scenarioResult81"), "B1 scenarioResult81 gone");
const mandatory = { scenario: { oilShock: 40, gasShock: 40, fxShock: 10,
  fin: 2, finMonth: 1, delayMonths: 0 } };
const pack = EC.reportPack88(D, mandatory.scenario, "ar");
const imp = JSON.parse(pack.json).impact;
ok(Math.abs(imp.gap - 3.044) < 1e-9 && Math.abs(imp.residual - 1.044) < 1e-9
  && Math.abs(imp.peakBefore - 7.164) < 1e-9
  && Math.abs(imp.peakAfter - 5.164) < 1e-9,
  "B1 mandatory scenario 3.044/1.044/7.164->5.164 in pack");
/* B2: every format carries gap+residual; gate passes, tamper refused */
for (const [name, text] of [["onePage", pack.onePage], ["csv", pack.csv],
    ["comparison", pack.comparison], ["html", pack.html],
    ["sheets", JSON.stringify(pack.sheets)],
    ["slides", JSON.stringify(pack.slides)]])
  ok(text.includes("3.044") && text.includes("1.044"),
    "B2 pack " + name + " contains gap+residual");
ok(EC.packParity901(pack, mandatory) === true, "B2 parity gate passes");
const tamperedJson = JSON.parse(pack.json); tamperedJson.impact.gap = 9.999;
ok(EC.packParity901({ ...pack, json: JSON.stringify(tamperedJson) },
  mandatory) === false, "B2 tamper 9.999 in JSON refused");
ok(EC.packParity901({ ...pack, csv: pack.csv + "\n9.999" },
  mandatory) === false, "B2 tamper 9.999 in CSV refused");
ok(EC.packParity901({ ...pack, onePage: pack.onePage + " 9.999" },
  mandatory) === false, "B2 tamper 9.999 in one-page refused");

/* A2: band_half/point_gap recomputed from displayed Jan range/point */
const brief = EC.marketBrief88(D, "brent");
const band = brief.factorsAll.find(f => f.id === "band_half");
const gapF = brief.factorsAll.find(f => f.id === "point_gap");
const expectBand = Math.abs(brief.next.hi - brief.next.lo) / 2
  / Math.abs(brief.next.point) * 100;
ok(Math.abs(band.value - 11.962) < 0.001
  && Math.abs(band.value - expectBand) < 0.001,
  "A2 Brent band_half 11.962% from displayed Jan range/point");
ok(Math.abs(gapF.value
  - (brief.next.point / brief.lastValue - 1) * 100) < 0.001,
  "A2 point_gap from displayed Jan point vs last");

/* A1: inject Brent 999 available 2030 (duplicate + new period):
   brief/chart/why/assistant/calendar must not change */
const before = {
  brief: JSON.stringify(EC.marketBrief88(D, "brent")),
  chart: JSON.stringify(EC.homeChart88(D, "brent")),
  why: JSON.stringify(EC.whyChanged88(D, "brent")),
  cal: JSON.stringify(EC.calendarForecast89(D, "brent", "2027-01-01")),
  ans: EC.assistant88("ما سعر برنت؟", D, { lang: "ar" }).text,
  whyAns: EC.assistant88("لماذا تغيرت نقطة برنت؟", D, { lang: "ar" }).text,
};
const origLen = EC.CORE83.brent.length;
try {
  EC.CORE83.brent.push(["2026-11-01", 999, "2030-01-01"],
    ["2026-12-01", 999, "2030-01-01"]);
  ok(JSON.stringify(EC.marketBrief88(D, "brent")) === before.brief,
    "A1 marketBrief88 immune to 999@2030");
  ok(JSON.stringify(EC.homeChart88(D, "brent")) === before.chart,
    "A1 homeChart88 immune to 999@2030");
  ok(JSON.stringify(EC.whyChanged88(D, "brent")) === before.why,
    "A1 whyChanged88 immune to 999@2030");
  ok(JSON.stringify(EC.calendarForecast89(D, "brent", "2027-01-01"))
    === before.cal, "A1 calendarForecast89 dedupe+issue filter");
  ok(EC.assistant88("ما سعر برنت؟", D, { lang: "ar" }).text === before.ans
    && EC.assistant88("لماذا تغيرت نقطة برنت؟", D, { lang: "ar" }).text
      === before.whyAns, "A1 assistant88 immune to 999@2030");
} finally { EC.CORE83.brent.length = origLen; }

/* B3: Arabic model names in display surfaces, raw ids stay in data */
ok(EC.modelLabel90("M0_last_value", "ar") === "آخر قيمة (خط أساس)"
  && EC.modelLabel90("Ridge_lag3", "ar").includes("Ridge"),
  "B3 modelLabel90 Arabic labels");
ok(!pack.onePage.includes("M0_last_value")
  && !pack.onePage.includes("Ridge_lag3")
  && !pack.csv.includes("M0_last_value"),
  "B3 pack one-page/CSV show Arabic model names");
ok(!before.ans.includes("M0_last_value")
  && !before.whyAns.includes("Ridge_lag3"),
  "B3 assistant Arabic answers show model labels");

/* B4: Cairo date + banner wired to the five extra views */
ok(EC.cairoToday901(new Date("2026-12-21T22:30:00Z")) === "2026-12-22",
  "B4 cairoToday901 uses Africa/Cairo not UTC");
ok(EC.snapshotStale901(D, new Date("2026-12-21T22:30:00Z")) === true
  && EC.snapshotStale901(D, new Date("2026-12-21T10:00:00Z")) === false,
  "B4 snapshot staleness by Cairo date");
for (const v of ["forecast84", "reports", "exec79", "explorer", "whatif"])
  ok(appSrc.includes('"' + v + '"') && appSrc.includes("snapshot-banner901"),
    "B4 snapshot banner wired: " + v);

/* B7: abstention paths do not crash */
ok(EC.acceptance89({}).approvedForecasts === 0,
  "B7 acceptance89 empty data abstains without crash");
ok(EC.calendarForecast89(D, "brent", null).abstained === true,
  "B7 calendarForecast89 null target abstains");
ok(EC.whyChanged88({}, "brent").abstained === true,
  "B7 whyChanged88 no issue date abstains");
ok(EC.unifiedBoard89({}).currentMonth === null
  && EC.unifiedBoard89({}).cards.every(c => c.next === null),
  "B7 unifiedBoard89 null current/next guarded");

/* anchors */
const feb = EC.unifiedBoard89(D, "2027-02-01");
ok(Math.abs(feb.cards[0].next.point - 106.19) < 0.01
  && Math.abs(feb.cards[1].next.point - 3861.05) < 0.01
  && Math.abs(feb.cards[2].next.point - 16.13) < 0.01
  && Math.abs(feb.cards[3].next.point - 50.30) < 0.01
  && feb.approvedForecasts === 0,
  "anchors Feb2027 Brent106.19 gold3861.05 gas16.13 USD50.30, zero approved");
console.log(`V90.1 REGRESSION TOTAL ${n} tests passed`);
