"use strict";
/* Track D — no-forgetting / security / update audit (independent of
   the app engines where possible; reads files + data directly).
   Declared-evidence audit: not a penetration test, no certification.
   صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. */
const fs = require("fs"), path = require("path"), assert = require("assert"),
  crypto = require("crypto");
let n = 0;
const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const read = f => fs.readFileSync(f, "utf8");
const walk = dir => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap(e => e.name === ".git" || e.name === "__pycache__"
    || e.name === ".update-quarantine" ? []
    : e.isDirectory() ? walk(dir + "/" + e.name)
    : [dir + "/" + e.name]);

/* ---- 1) every file inventoried ---- */
const files = walk(".").map(f => f.replace(/^\.\//, "")).sort();
const byDir = {};
files.forEach(f => {
  const d = f.includes("/") ? f.split("/").slice(0, -1).join("/") : "(root)";
  byDir[d] = (byDir[d] || 0) + 1;
});
console.log("inventory:", files.length, "files", JSON.stringify(byDir));
ok(files.length >= 86, "trackD inventory: all files counted (" + files.length + ")");
for (const f of ["tools/update_world_bank.py", "tests/test_update_cycle.py",
    "tests/run-trackd-audit.js", "tests/fixtures/README.md",
    "P0-DEFINITIONS-UNAPPROVED-AR.md", "UPDATE-ACTIVATION-OWNER-AR.md",
    ".github/workflows/update-data.yml", ".github/workflows/pages.yml",
    "deploy/Dockerfile", "deploy/nginx.conf", "deploy/verify.sh",
    "V88-CHANGELOG-AR.md", "data/trackb-model-competition.json",
    "TRACKB-MODEL-COMPETITION-AR.md", "tests/trackC-v88.js"])
  ok(files.includes(f), "trackD inventory: present " + f);
ok(!files.some(f => /(^|\/)\.env$/.test(f) || /\.pem$|\.key$/.test(f)),
  "trackD inventory: no .env/key files in package");

/* ---- 2) data cell checks (from the data itself) ---- */
const D = JSON.parse(read("data/data.json"));
ok(D.counters.approved_forecasts === 0, "data: zero approved forecasts");
ok(D.sections.length === 12 && D.additions.length === 58
  && Object.keys(D.series).length === 33,
  "data: 12 sections / 58 additions / 33 series reconcile");
const states = {};
D.sections.forEach(s => states[s.state] = (states[s.state] || 0) + 1);
ok(!states.complete, "data: no section labelled complete " + JSON.stringify(states));
let pts = 0, badCells = 0;
for (const s of Object.values(D.series)) {
  if (!s.licence || !s.source || !s.unit) badCells++;
  const dates = (s.history || []).map(p => p[0]);
  if (JSON.stringify(dates) !== JSON.stringify([...dates].sort())) badCells++;
  for (const p of s.history || []) {
    pts++;
    if (!Array.isArray(p) || typeof p[1] !== "number"
      || !Number.isFinite(p[1])) badCells++;
  }
}
ok(badCells === 0 && pts > 3000,
  "data: " + pts + " history cells finite, sorted, licensed/sourced");
const csvLines = read("data/licensed-history-embedded.csv").trim().split("\n");
ok(csvLines.length - 1 === 12139
  && csvLines.every(l => l.split(",").length >= 12),
  "data: licensed CSV 12,139 rows, 12 columns each");
const fc = JSON.parse(read("data/forecast-core.json"));
ok(Object.keys(fc.series).length === 14
  && fc.series.usd_egp_monthly.history.length === 240
  && fc.series.usd_egp_monthly.history.at(-1)[1] === 50.3017
  && fc.series.gold_gram21_theoretical.history.at(-1)[1] === 6241.9292
  && fc.series.usd_egp_annual.history.at(-1)[1] > 49.22
  && Array.isArray(fc.blocked) && fc.blocked.length === 4
  && fc.blocked.every(b => b.status.startsWith("blocked")),
  "data: forecast-core 14 series (USD monthly IMF 50.3017, gram21 theoretical) + 4 blocked declared");
ok(D.counters.rows === 12403 && D.counters.usable === 12139
  && D.counters.rows - D.counters.usable === 264,
  "data: 12,403 scanned = 12,139 usable + 264 unexplained (declared)");

/* ---- 3) update cycle wiring + UI/report proof ---- */
const upd = read(".github/workflows/update-data.yml");
const pages = read(".github/workflows/pages.yml");
const tool = read("tools/update_world_bank.py");
ok(upd.includes("tools/update_world_bank.py")
  && !upd.includes("urllib.request.urlopen"),
  "update: workflow is a thin caller; logic in testable tools/ script");
ok(upd.includes("permissions: {}") && upd.includes("contents: write")
  && upd.includes("update-quarantine") && upd.includes("if: failure()"),
  "update: least-privilege job permission + quarantine artifact + alert");
ok(tool.includes("Incomplete World Bank payload")
  && tool.includes("isinstance(value, bool)")
  && tool.includes("Missing years in annual GDP-growth payload")
  && tool.includes("allowed lag 3")
  && tool.includes("Previous committed update is unreadable/invalid;")
  && tool.includes("MAX_BYTES") && tool.includes("os.replace")
  && tool.includes("write_quarantine") && tool.includes("def rollback"),
  "update: fail-closed validation, size cap, atomic publish, quarantine, rollback");
ok(!/api[_-]?key|password\s*=/i.test(upd + tool),
  "update: zero secrets in workflow/tool");
ok(pages.includes("persist-credentials: false")
  && pages.includes("world-bank-egypt-gdp-growth.json UPDATE-LOG.md")
  && !pages.includes("cp -r data/public-updates/.")
  && pages.includes("data/forecast-core.json")
  && pages.includes("data/trackb-model-competition.json")
  && pages.includes("V88-CHANGELOG-AR.md")
  && pages.includes("node tests/trackC-v88.js"),
  "update: Pages staging allowlists update files only + V88 data/docs, trackC in CI");
ok(read("UPDATE-ACTIVATION-OWNER-AR.md").includes("workflows")
  && read("UPDATE-ACTIVATION-OWNER-AR.md").includes("dry_run=true"),
  "update: exact owner activation steps documented");
const EC = require("../assets/app.js");
const fixture = JSON.parse(
  read("tests/fixtures/wb-gdp-growth-recorded-shape.json"));
const doc = {
  indicator: "NY.GDP.MKTP.KD.ZG",
  indicator_name: "GDP growth (annual %)", country: "EGY",
  country_name: "Egypt", unit: "percent per year",
  source: "World Bank WDI API",
  licence: "CC BY 4.0 (World Bank open data)",
  status: "public reference series; not an approved forecast",
  observations: fixture[1].filter(r => r.value !== null)
    .map(r => ({ year: +r.date, value_percent: r.value }))
    .sort((a, b) => a.year - b.year),
};
const v = EC.validatePublicUpdate88(doc, 2026);
ok(v.ok && v.latestYear === 2024 && v.schedulingProven === false,
  "update: producer-shaped file passes strict UI validation, scheduling not proven by file");
const rep = EC.publicUpdateReport88(doc, "en", 2026);
ok(rep.ok && rep.text.includes("2024") && rep.text.includes("Zero approved"),
  "update: validated data reaches report summary text");
const truncated = { ...doc, observations: doc.observations.slice(0, 3) };
ok(!EC.validatePublicUpdate88(truncated, 2026).ok,
  "update: truncated file refused by UI (was accepted pre-Track-D)");
const gapped = { ...doc,
  observations: doc.observations.filter(o => o.year !== 2010) };
ok(EC.validatePublicUpdate88(gapped, 2026).reason
  === "years_not_consecutive",
  "update: gapped years refused by UI validator");
ok(EC.validatePublicUpdate88(doc, 2030).reason === "stale_latest_year",
  "update: stale file refused by UI validator");

/* ---- 4) security hardening ---- */
const index = read("index.html"), app = read("assets/app.js"),
  sw = read("sw.js"), nginx = read("deploy/nginx.conf"),
  compose = read("deploy/docker-compose.yml");
ok(index.includes("script-src 'self'") && index.includes("object-src 'none'")
  && index.includes("base-uri 'none'") && index.includes("connect-src 'self'"),
  "security: index CSP script/object/base/connect locked to self/none");
const notFound = read("404.html");
const scriptBody = notFound.match(/<script>([\s\S]*?)<\/script>/)[1];
const hash = crypto.createHash("sha256").update(scriptBody).digest("base64");
ok(notFound.includes("sha256-" + hash) && nginx.includes("sha256-" + hash)
  && !nginx.includes("script-src 'unsafe-inline'"),
  "security: 404 inline script pinned by CSP hash in page + nginx");
ok(!/\beval\s*\(/.test(app) && !/new Function/.test(app)
  && !/document\.write\s*\(/.test(app),
  "security: no eval/Function/document.write in app");
ok(compose.includes("127.0.0.1:${EC_PORT:-8080}:80")
  && compose.includes("read_only: true") && compose.includes("cap_drop: [ALL]")
  && compose.includes("no-new-privileges"),
  "security: compose binds localhost only (proxy cannot be bypassed), read-only, cap_drop");
ok((nginx.match(/Permissions-Policy/g) || []).length >= 7
  && nginx.includes("Cross-Origin-Opener-Policy")
  && nginx.includes("frame-ancestors 'none'")
  && nginx.includes("server_tokens off")
  && nginx.includes("limit_except GET HEAD"),
  "security: nginx permissions/COOP/frame-ancestors/tokens/methods");
const verify = read("deploy/verify.sh");
ok(verify.includes("invalid host") && verify.includes("--max-time"),
  "security: verify.sh validates host/port, curl time-capped");
const pack = EC.onPremPack({ port: 8080, host: "localhost",
  snapshot: D.snapshot_id });
for (const f of Object.keys(pack.files))
  ok(pack.files[f] === read(f),
    "security: embedded on-prem template matches real file " + f);
ok(app.includes("RESERVED") && app.includes("__proto__"),
  "security: import rejects prototype-pollution series ids");
ok(!/RBAC|role-based access control/i.test(app)
  || /no authentication|unverified/i.test(app),
  "security: no RBAC claim without honest no-auth/unverified label");
ok(app.includes("no_live_api_server") || app.includes("no live API"),
  "security: static/no-live-server limit declared in app");

/* ---- 5) claims vs capability + dead-code/override risk ---- */
const renderWraps = (app.match(/const _render\w*=render/g) || []).length;
const viewAssigns = app.match(/VIEWS\.\w+=/g) || [];
const viewNames = [...new Set(viewAssigns.map(x => x.slice(6, -1)))];
console.log("override layers: render wrapped x" + renderWraps
  + ", VIEWS assignments " + viewAssigns.length
  + " for " + viewNames.length + " screens");
ok(renderWraps >= 10 && viewNames.length >= 80,
  "audit: override-layer risk measured and declared (render x"
  + renderWraps + ", " + viewNames.length + " screens)");
const readme = read("README.md");
ok(readme.includes("صفر توقعات معتمدة")
  && readme.includes("8 تعريفات P0"),
  "claims: README zero-approved + P0-blocked declared");
const p0 = read("P0-DEFINITIONS-UNAPPROVED-AR.md");
ok((p0.match(/UNAPPROVED/g) || []).length >= 8
  && (p0.match(/UNASSIGNED/g) || []).length >= 8,
  "claims: 8 P0 definitions UNAPPROVED, owners UNASSIGNED (none invented)");
const ledger = read("NO-FORGETTING-LEDGER-AR.md");
ok(ledger.includes("تبسيط المواطن") && ledger.includes("صفر توقعات معتمدة"),
  "claims: ledger keeps citizen-simplification unimplemented + zero approved");
const banned = new RegExp(["Mu", "se"].join(""), "i");
const textFiles = files.filter(f =>
  /\.(html|js|css|md|json|py|yml|yaml|txt|sh|webmanifest)$/.test(f));
const pub = textFiles.map(read).join("\n");
ok(!banned.test(pub), "claims: no assistant name in " + textFiles.length + " text files");
ok(!/(BEGIN (RSA |EC )?PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/.test(pub),
  "security: no private-key/token patterns in package text");

console.log("\nTRACK D AUDIT TOTAL " + n + " passed");
