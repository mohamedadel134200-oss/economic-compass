"use strict";
/* V104 visual preview implemented: less text, SVG icons, big
   numbers; 7 V103 items and base numbers preserved. Zero approved. */
const EC = require("../assets/app.js");
const fs = require("fs"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
const app = fs.readFileSync("assets/app.js", "utf8");
const css = fs.readFileSync("assets/style.css", "utf8");
const idx = fs.readFileSync("index.html", "utf8");
ok(EC.BUILD === "104" && EC.UI104.build === "104" && EC.UI104.items === 7
  && EC.UI104.visualFirst && EC.UI104.published === false,
  "V104 build 104, visual-first, 7 items, unpublished");
ok(idx.includes('content="104"') && idx.includes("app.js?v=104")
  && idx.includes("style.css?v=104"), "V104 index stamp 104");
/* base numbers preserved, all three months */
const expect = {"2027-01-01":[95.30,3821,16.66,50.30],
 "2027-02-01":[106.19,3861.05,16.13,50.30],
 "2027-03-01":[96.76,3736.27,16.66,50.30]};
for (const t of Object.keys(expect)) {
  const u = EC.unifiedBoard89(D, t);
  ok(u.issueDate === "2026-12-21" && u.approvedForecasts === 0
    && u.cards.every((c,i)=>Math.abs(c.next.point-expect[t][i])<0.01),
    "V104 numbers preserved " + t);
}
/* visual home in live render path */
for (const s of ["أين تتجه الأسعار؟","v104-card","v104-icon","v104-point",
  "v104-bar","v104-impact","v104-actions","data-upload104",
  "ارفع بيانات","توقعات معتمدة","ICON104"])
  ok(app.includes(s), "V104 live path has " + s);
for (const s of [".v104-point",".v104-bar",".v104-impact-num",
  "tabular-nums","prefers-reduced-motion","@media print"])
  ok(css.includes(s), "V104 css has " + s);
/* probability bar values match engine (Feb: 84/63/37/50 rounded) */
const pr = EC.probabilities103(D, "2027-02-01");
ok(pr.rows.map(r=>Math.round(r.probUpPct)).join(",") === "84,63,37,50",
  "V104 card prob bars match engine 84/63/37/50");
/* Egypt impact card numbers match engine (Feb residual/gap) */
const im = EC.egyptImpactLive103(D, "2027-02-01", {});
ok(im.live.residual === 0.31 && im.live.gap === 2.31 && im.hypothetical,
  "V104 impact card 0.310 residual / 2.310 gap, hypothetical");
/* 7 items still present */
ok(EC.DAILY103.activated === false, "V104 item1 daily prepared, not activated");
ok(pr.calibrated === false && pr.rows.length === 4, "V104 item2 probabilities uncalibrated");
ok(EC.earlyWarning103(D,"2027-02-01").signals.length === 4, "V104 item5 warning");
const fva = EC.forecastVsActual103(D);
ok(fva.issued === 12 && fva.mae === null, "V104 item4 forecast vs actual, no invented MAE");
ok(app.includes("v103File") && app.includes("v103Jury")
  && EC.JURY103.realUsersTested === 0, "V104 item6 upload + item7 jury, zero real users");
/* upload still changes numbers, reset restores base */
const good = EC.parseUpload103(
  "market,period,value,available,source,licence\n"
  + "brent,2026-12-01,120,2027-01-10,Test Source,CC BY 4.0\n"
  + "brent,2027-01-01,100,2027-02-10,Test Source,CC BY 4.0\n", "x.csv");
EC.applyLive103(good.rows, "x.csv");
ok(EC.unifiedBoard89(D).cards[0].lastValue === 100,
  "V104 uploaded data changes card automatically");
EC.resetLive103();
ok(EC.unifiedBoard89(D).cards[0].lastValue === 95.3,
  "V104 reset returns to fixed base");
ok(fs.existsSync("V104-CHANGELOG-AR.md"), "V104 changelog present");
console.log("V104 regression:", n, "checks passed");
