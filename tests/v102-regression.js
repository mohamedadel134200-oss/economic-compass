"use strict";
/* V102 freshness/update/accuracy: official check 2026-12-26 found no
   newer licensed data; issue/numbers unchanged; zero approved. */
const EC = require("../assets/app.js");
const fs = require("fs"), assert = require("assert");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const D = JSON.parse(fs.readFileSync("data/data.json", "utf8"));
ok(EC.BUILD === "102" && EC.UI102.build === "102", "V102 build 102");
ok(fs.readFileSync("index.html","utf8").includes('content="102"')
  && fs.readFileSync("index.html","utf8").includes("app.js?v=102"), "V102 index stamp");
ok(EC.FRESH102.checkedAt === "2026-12-26"
  && EC.FRESH102.newerLicensedDataFound === false
  && EC.FRESH102.usdEgpImf.value === 50.3017
  && EC.FRESH102.usdEgpImf.sepNovPublished === false, "V102 IMF USD still Aug, Sep-Nov unpublished");
ok(EC.FRESH102.pinkSheet.latestPeriod === "2026-11"
  && EC.FRESH102.scheduledUpdate.activated === false
  && EC.FRESH102.approvedForecasts === 0, "V102 Pink Sheet Nov; schedule not activated; zero approved");
ok(EC.ACCURACY102.winners.length === 5
  && EC.ACCURACY102.winners.every(w => w.dmP > 0.05)
  && EC.ACCURACY102.approvedForecasts === 0, "V102 winners insignificant, zero approved");
const fresh = JSON.parse(fs.readFileSync("data/freshness-v102.json","utf8"));
ok(fresh.forecast_issue_date === "2026-12-21", "V102 issue date unchanged (no newer data)");
const reg = JSON.parse(fs.readFileSync("data/forecast-registry.json","utf8"));
ok(reg.entries.length === 12 && reg.entries.every(e => !e.approved && e.actual === null),
  "V102 registry 12 unapproved, no actuals yet");
const expect = {"2027-01-01":[95.30,3821,16.66,50.30],
 "2027-02-01":[106.19,3861.05,16.13,50.30],
 "2027-03-01":[96.76,3736.27,16.66,50.30]};
for (const t of Object.keys(expect)) {
  const u = EC.unifiedBoard89(D, t);
  ok(u.cards.every((c,i)=>Math.abs(c.next.point-expect[t][i])<0.01)
    && u.approvedForecasts === 0, "V102 numbers unchanged " + t);
}
ok(fs.existsSync("V102-CHANGELOG-AR.md")
  && fs.existsSync("V102-ACCURACY-PROTOCOL-AR.md")
  && fs.existsSync("tools/check_freshness.py"), "V102 docs + freshness gate present");
console.log("V102 regression:", n, "checks passed");
