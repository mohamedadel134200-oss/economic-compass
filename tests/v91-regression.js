"use strict";
/* V91 regression: selected month in every report format.
   4 markets x 3 target months x all formats parity incl.
   target/model/issue date. Run: node tests/v91-regression.js */
const EC = require("../assets/app.js");
const fs = require("fs"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const sc = { oilShock: 40, gasShock: 40, fxShock: 10, fin: 2,
  finMonth: 1, delayMonths: 0 };
const targets = ["2027-01-01", "2027-02-01", "2027-03-01"];
const expect = {
  "2027-01-01": [95.30, 3821.00, 16.66, 50.3017],
  "2027-02-01": [106.19, 3861.05, 16.13, 50.3017],
  "2027-03-01": [96.76, 3736.27, 16.66, 50.3017] };
for (const t of targets) {
  for (const lang of ["ar", "en"]) {
    const pack = EC.reportPack88(D, sc, lang, t);
    const j = JSON.parse(pack.json);
    ok(pack.selectedTarget === t && j.selectedTarget === t
      && pack.issueDate === "2026-12-21" && j.issueDate === "2026-12-21",
      `V91 ${t} ${lang} pack carries selected target + issue date`);
    ok(j.markets.length === 4 && j.markets.every((m, i) =>
      m.next.targetPeriod === t
      && Math.abs(m.next.point - expect[t][i]) < 0.01
      && !!m.next.pointModel),
      `V91 ${t} ${lang} 4 market points/models match review values`);
    const texts = { onePage: pack.onePage, csv: pack.csv,
      comparison: pack.comparison, html: pack.html,
      sheets: JSON.stringify(pack.sheets),
      slides: JSON.stringify(pack.slides), json: pack.json };
    for (const [name, text] of Object.entries(texts)) {
      ok(text.includes(t) && text.includes("2026-12-21"),
        `V91 ${t} ${lang} ${name} includes target+issue`);
      for (const m of j.markets) {
        const pt = String(EC.round3(m.next.point));
        ok(text.includes(pt) || text.includes(EC.fmt(m.next.point, 2)),
          `V91 ${t} ${lang} ${name} includes ${m.id} point`);
        ok(text.includes(EC.modelLabel90(m.next.pointModel, lang))
          || text.includes(m.next.pointModel),
          `V91 ${t} ${lang} ${name} includes ${m.id} model`);
      }
    }
    ok(EC.packParity91(pack, { scenario: sc }, D) === true,
      `V91 ${t} ${lang} parity gate passes`);
    /* tamper: wrong month point (Jan Brent in Mar pack) refused
       when it replaces the selected point in JSON */
    const bad = JSON.parse(pack.json);
    bad.markets[0].next.point = 95.30;
    if (t !== "2027-01-01")
      ok(EC.packParity91({ ...pack, json: JSON.stringify(bad) },
        { scenario: sc }, D) === false,
        `V91 ${t} ${lang} Jan point substituted in pack refused`);
  }
}
/* default (no selection) = first future target, never past/current */
ok(EC.reportPack88(D, sc, "ar").selectedTarget === "2027-01-01",
  "V91 default pack target is Jan 2027 future");
ok(EC.reportPack88(D, sc, "ar", "2026-09-01").selectedTarget
  === "2027-01-01", "V91 past target selection falls back to future");
/* date contract */
const dc = EC.dateContract91(D);
ok(dc.issueDate === "2026-12-21"
  && dc.forecastCoreFileAssembled === "2026-12-23"
  && dc.note_ar.includes("إعداد ملف فقط"),
  "V91 date contract: issue 21 Dec, file assembly 23 Dec explained");
/* card simplification is in the live render path */
const src = fs.readFileSync("assets/app.js", "utf8");
ok(src.includes("v91-advanced") && src.includes("التفاصيل المتقدمة")
  && src.includes("data-chart91") && src.includes("التأثير على مصر"),
  "V91 simplified card + advanced details + 3 buttons in live path");
ok(src.includes("EC._getSelTarget91()")
  && src.includes("EC.packParity91(pack,state,D)"),
  "V91 download handler passes selected target + parity gate");

/* executive/memo/buildReport formats carry selected month */
{const fb=EC.forecastBlock91(D,"ar","2027-03-01");
 const r=EC.scenarioResult({scenario:sc});
 for(const fmt of ["csv","json","md","html","svg","txt"]){
  const out=EC.buildReport(fmt,r.fx,{snapshot:D.snapshot_id,
   as_of:D.as_of,memo:"memo",lang:"ar",
   selectedTarget:fb.selectedTarget,forecastLines:fb.lines,
   forecastMarkets:fb.markets});
  ok(out.includes("2027-03-01")&&out.includes("96.76"),
   "V91 buildReport "+fmt+" carries March target+Brent point");}
 ok(JSON.stringify(EC.executiveSheets81(r,{snapshot:D.snapshot_id,
   as_of:D.as_of,lang:"ar",selectedTarget:fb.selectedTarget,
   forecastLines:fb.lines})).includes("96.76"),
  "V91 executive Excel sheets carry March");
 ok(JSON.stringify(EC.executiveSlides81(r,{snapshot:D.snapshot_id,
   as_of:D.as_of,selectedTarget:fb.selectedTarget,
   forecastLines:fb.lines})).includes("96.76"),
  "V91 executive PowerPoint slides carry March");
 ok(Math.abs(EC.marketBrief88(D,"brent","2027-03-01").next.point-96.76)<0.01
  &&EC.whyChanged88(D,"brent","2027-03-01").targetPeriod==="2027-03-01",
  "V91 brief/why at selected March, not fixed January");
 ok(EC.assistant88("ما سعر برنت؟",D,{lang:"ar",
   selectedTarget:"2027-03-01"}).text.includes("96.76"),
  "V91 assistant answers at selected March");}
console.log(`V91 TOTAL ${n} tests passed`);
