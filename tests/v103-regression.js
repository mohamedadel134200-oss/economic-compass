"use strict";
/* V103 six items: daily licence honesty, probabilities/ranges, live
   Egypt impact, forecast vs actual, early warning, upload changes
   numbers automatically with fixed base. Zero approved. */
const EC = require("../assets/app.js");
const fs = require("fs"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
ok(EC.BUILD === "104" && EC.UI103.build === "104" && EC.UI103.items === 7,
  "V103 items preserved, build 104");
ok(fs.readFileSync("index.html", "utf8").includes('content="104"')
  && fs.readFileSync("index.html", "utf8").includes("app.js?v=104"),
  "V103 index stamp");
/* 1 daily licensed honesty */
ok(EC.DAILY103.activated === false && EC.DAILY103.markets.length === 4
  && EC.DAILY103.markets.every(m => m.status !== "activated"),
  "V103 daily not fabricated/activated");
ok(EC.DAILY103.markets[0].status.includes("prepared")
  && EC.DAILY103.fredRejected_ar.includes("FRED"),
  "V103 EIA path prepared, FRED rejected on terms");
/* base numbers preserved before upload */
const expect = {"2027-01-01":[95.30,3821,16.66,50.30],
 "2027-02-01":[106.19,3861.05,16.13,50.30],
 "2027-03-01":[96.76,3736.27,16.66,50.30]};
for (const t of Object.keys(expect)) {
  const u = EC.unifiedBoard89(D, t);
  ok(u.issueDate === "2026-12-21"
    && u.cards.every((c,i)=>Math.abs(c.next.point-expect[t][i])<0.01),
    "V103 base preserved " + t);
}
/* 2 probabilities */
const pr = EC.probabilities103(D, "2027-02-01");
ok(pr.rows.length === 4 && pr.calibrated === false
  && pr.rows.every(r => !r.abstained && r.q10 < r.q50 && r.q50 < r.q90
    && r.probUpPct >= 0 && r.probUpPct <= 100
    && Math.abs(r.probUpPct + r.probDownPct - 100) < 0.01),
  "V103 probabilities q10/q50/q90 coherent, uncalibrated labelled");
ok(pr.rows[0].probUpPct > 50 && pr.rows[2].probUpPct < 50,
  "V103 Brent Feb up-prob >50, LNG <50 (sign matches point)");
/* 3 live Egypt impact vs fixed base */
const im = EC.egyptImpactLive103(D, "2027-02-01", {});
ok(im.hypothetical && im.live.scenario.oilShock === 11.422
  && im.baseFixed.scenario.oilShock === 20
  && im.live.gap !== im.baseFixed.gap,
  "V103 impact shocks from forecast, base fixed separate");
const im2 = EC.egyptImpactLive103(D, "2027-02-01",
  {oilShock: 60, gasShock: 40, fxShock: 10, fin: 2, finMonth: 5});
ok(im2.live.gap > im.live.gap, "V103 arrow/shock up -> gap number up");
/* 5 early warning */
const w = EC.earlyWarning103(D, "2027-02-01");
ok(w.signals.length === 4 && w.thresholdsDeclared
  && w.counts.red + w.counts.amber + w.counts.green + w.counts.grey === 4,
  "V103 early warning four declared-threshold signals");
/* 4 forecast vs actual before actuals */
let fva = EC.forecastVsActual103(D);
ok(fva.issued === 12 && fva.scored === 0 && fva.awaiting === 12
  && fva.mae === null, "V103 no actual -> no invented MAE");
/* 6 upload validation + live change + reset */
const bad = EC.parseUpload103(
  "market,period,value,available,source,licence\n"
  + "gold,2026-12-01,4000,2027-01-10,,\n"
  + "brent,2026-13-01,10,2027-01-10,S,L\n", "x.csv");
ok(!bad.ok && bad.rejected.length === 2,
  "V103 upload rejects missing licence and invalid date");
const good = EC.parseUpload103(
  "market,period,value,available,source,licence\n"
  + "brent,2026-12-01,120,2027-01-10,Test Source,CC BY 4.0\n"
  + "brent,2027-01-01,100,2027-02-10,Test Source,CC BY 4.0\n", "x.csv");
ok(good.ok && good.rows.length === 2, "V103 upload parses documented rows");
EC.applyLive103(good.rows, "x.csv");
const u2 = EC.unifiedBoard89(D);
ok(u2.cards[0].lastValue === 100 && u2.cards[0].lastPeriod === "2027-01-01",
  "V103 uploaded data changes card last price automatically");
const pr2 = EC.probabilities103(D, u2.selectedTarget);
ok(pr2.rows[0].lastValue === 100, "V103 probabilities follow upload");
fva = EC.forecastVsActual103(D);
ok(fva.issueDate === "2026-12-21" && fva.scored === 1
  && fva.entries.find(e => e.market === "brent"
    && e.targetPeriod === "2027-01-01").error === 4.7,
  "V103 actual scores frozen issued point, past not re-issued");
const pack = EC.reportPack88(D, {}, "ar", u2.selectedTarget);
ok(JSON.stringify(pack).includes("100"),
  "V103 report pack follows live layer");
EC.resetLive103();
const u3 = EC.unifiedBoard89(D);
ok(u3.issueDate === "2026-12-21" && u3.cards[0].lastValue === 95.3
  && Math.abs(u3.cards[0].next.point - 95.30) < 0.01,
  "V103 reset returns to fixed base exactly");
ok(EC.template103.includes("market,period,value,available,source,licence"),
  "V103 upload template present");
ok(fs.existsSync("V103-CHANGELOG-AR.md"), "V103 changelog present");
/* 7 UI/UX expert + jury mode + honest user-test protocol */
ok(EC.JURY103.realUsersTested === 0 && EC.JURY103.targetSeconds === 30
  && EC.JURY103.tasks.length === 5, "V103 jury protocol honest zero users");
const app103 = fs.readFileSync("assets/app.js", "utf8");
const css103 = fs.readFileSync("assets/style.css", "utf8");
ok(app103.includes("v103Jury") && app103.includes("<svg width=\"16\"")
  && css103.includes("body.v103-jury")
  && css103.includes("tabular-nums"), "V103 jury mode + SVG icons + unified type");
ok(fs.existsSync("V103-USER-TEST-PROTOCOL-AR.md")
  && fs.readFileSync("V103-USER-TEST-PROTOCOL-AR.md", "utf8")
    .includes("صفر مستخدمين حقيقيين"), "V103 user-test protocol present, zero claimed");
console.log("V103 regression:", n, "checks passed");
