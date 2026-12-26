"use strict";
/* V64 — حزمة تدقيق جودة/أمن/خصوصية مستقلة عن محركات التطبيق:
   تقرأ ملفات المستودع والبيانات مباشرة ولا تستورد assets/app.js.
   تدقيق أدلة معلنة: لا اختبار اختراق ولا شهادة أمن/خصوصية.
   Independent quality/security/privacy audit: reads repository files
   and data directly, never imports the app engines. Declared-evidence
   audit only — no penetration test, no certification claimed. */
const fs = require("fs"), assert = require("assert");
let n = 0;
const ok = (c, m) => { assert(c, m); n++; console.log("✓", m); };
const read = f => fs.readFileSync(f, "utf8");
const exists = f => fs.existsSync(f);

// --- جودة البيانات والادعاءات ---
const D = JSON.parse(read("data/data.json"));
ok(D.counters.approved_forecasts === 0, "quality: zero approved forecasts in data");
ok(Object.keys(D.series).length === 33, "quality: 33 licensed series");
ok(Object.values(D.series).every(s => s.licence && s.source),
   "quality: every series carries licence and source");
ok(D.sections.length === 12 && D.additions.length === 58,
   "quality: 12 sections and 58 additions reconcile");
ok(!!D.snapshot_id && !!D.as_of, "quality: snapshot id and as-of date present");

// --- أمن الصفحة والملفات ---
const index = read("index.html");
ok(index.includes("Content-Security-Policy")
   && index.includes("default-src 'self'")
   && index.includes("object-src 'none'"),
   "security: CSP default-src self, object-src none");
ok(!/<script[^>]+src="https?:/i.test(index),
   "security: no external scripts in index");
ok(index.includes('name="referrer" content="no-referrer"'),
   "security: referrer no-referrer");
const app = read("assets/app.js"), sw = read("sw.js");
ok(!/\beval\s*\(/.test(app) && !/\beval\s*\(/.test(sw),
   "security: no eval call in app or service worker");
ok(!/document\.write\s*\(/.test(app), "security: no document.write in app");
const banned = new RegExp(["Mu", "se"].join(""), "i");
const secretRe = new RegExp(["api", "key"].join("[-_]?")
  + "|" + ["pass", "word"].join("") + "\\s*=", "i");
const walk = dir => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap(e => e.name === ".git" || e.name === "__pycache__" ? []
    : e.isDirectory() ? walk(dir + "/" + e.name)
    : [dir + "/" + e.name]);
const textFiles = walk(".").filter(f =>
  /\.(html|js|css|md|json|py|yml|yaml|txt|sh|webmanifest)$/.test(f)
  || /(^|\/)(Dockerfile|nginx\.conf|\.env\.example)$/.test(f));
const pub = textFiles.map(read).join("\n");
ok(!banned.test(pub) && !secretRe.test(pub),
   "security: no assistant name or secret pattern in "
   + textFiles.length + " text files");
ok(!/privileged:\s*true/.test(read("deploy/docker-compose.yml")),
   "security: on-prem container not privileged");

// --- خصوصية وPWA ---
const manifest = JSON.parse(read("manifest.webmanifest"));
ok(manifest.display === "standalone" && manifest.lang === "ar"
   && manifest.dir === "rtl" && manifest.icons.length >= 1,
   "privacy/pwa: manifest standalone Arabic RTL with icon");
ok(!/addEventListener\(["']push["']/.test(sw)
   && sw.includes('"no-cache"') && sw.includes("allSettled")
   && sw.includes('k.startsWith("economic-compass-") && k !== CACHE'),
   "privacy/pwa: service worker network-first, no push handler");
ok(app.includes("local_notifications_only_no_push_server")
   && app.includes("pwa_not_native_app_no_app_store_build"),
   "privacy/pwa: local-only notification and non-native limits declared");

// --- حزمة النشر الداخلي V63 ---
for (const f of ["deploy/Dockerfile", "deploy/docker-compose.yml",
    "deploy/nginx.conf", "deploy/.env.example", "deploy/verify.sh",
    "deploy/README-AR.md"])
  ok(exists(f), "onprem: package file present " + f);
const nginx = read("deploy/nginx.conf");
ok((nginx.match(/add_header X-Content-Type-Options/g) || []).length >= 3
   && (nginx.match(/add_header Content-Security-Policy/g) || []).length >= 3
   && nginx.includes("X-Content-Type-Options")
   && nginx.includes("Content-Security-Policy")
   && nginx.includes("limit_except GET HEAD")
   && nginx.includes("/healthz"),
   "onprem: nginx security headers, GET/HEAD only, health endpoint");
const compose = read("deploy/docker-compose.yml");
ok(compose.includes("read_only: true")
   && compose.includes("cap_drop: [ALL]")
   && compose.includes("no-new-privileges"),
   "onprem: compose read-only, cap_drop ALL, no-new-privileges");
ok(read("deploy/README-AR.md").includes("صفر توقعات معتمدة")
   && read("deploy/README-AR.md").includes("مسؤولية المشغّل"),
   "onprem: docs declare zero approved and operator responsibility");

// --- محركات V60–V64 ومرآتها ---
for (const name of ["loadStressSimulation", "disasterRecoveryPlan",
    "drBackupBundle", "pwaReadiness", "notificationPlan",
    "onPremPack", "qualityAudit"])
  ok(app.includes("EC." + name + "="), "engines: JS " + name + " present");
const py = read("python/economic_compass.py");
for (const name of ["load_stress_simulation", "disaster_recovery_plan",
    "dr_backup_bundle", "pwa_readiness", "notification_plan",
    "onprem_pack", "quality_audit"])
  ok(py.includes("def " + name + "("), "engines: Python " + name + " present");
ok(app.includes("V64_NAV") && app.includes("مختبرات V60–V64"),
   "ui: V60-V64 nav group wired");
ok(exists("V60-V64-CHANGELOG-AR.md")
   && read("V60-V64-CHANGELOG-AR.md").includes("صفر توقعات"),
   "docs: V60-V64 changelog present with zero-approved label");
ok(read("README.md").includes("V60–V64")
   && read("README.md").includes("صفر توقعات معتمدة"),
   "docs: README covers V60-V64 with zero-approved label");

// --- محركات V65–V70 ومرآتها ---
for (const name of ["compositeIndex", "costOfInaction",
    "policyConflict", "decisionEvaluation", "economicMemory",
    "operationsRoom"])
  ok(app.includes("EC." + name + "="), "engines: JS " + name + " present");
for (const name of ["composite_index", "cost_of_inaction",
    "policy_conflict", "decision_evaluation", "economic_memory",
    "operations_room"])
  ok(py.includes("def " + name + "("), "engines: Python " + name + " present");
ok(app.includes("V70_NAV") && app.includes("مختبرات V65–V70"),
   "ui: V65-V70 nav group wired");
ok(exists("V65-V70-CHANGELOG-AR.md")
   && read("V65-V70-CHANGELOG-AR.md").includes("صفر توقعات"),
   "docs: V65-V70 changelog present with zero-approved label");
ok(read("README.md").includes("V65–V70")
   && read("README.md").includes("صفر توقعات معتمدة"),
   "docs: README covers V65-V70 with zero-approved label");

const pages = read(".github/workflows/pages.yml");
ok(pages.includes("sw.js") && pages.includes("run-quality-audit"),
   "ci: Pages staging ships sw.js and runs quality audit");

// --- V71.9/V72 وثائق ---
ok(exists("V71.9-CHANGELOG-AR.md")
   && read("V71.9-CHANGELOG-AR.md").includes("صفر توقعات معتمدة")
   && read("V71.9-CHANGELOG-AR.md").includes("4.939"),
  "docs: V71.9 changelog present with peak-after review case");
ok(exists("V72-CHANGELOG-AR.md")
   && read("V72-CHANGELOG-AR.md").includes("صفر توقعات معتمدة")
   && read("V72-CHANGELOG-AR.md").includes("7.0807"),
  "docs: V72 changelog present with horizon-aware Dubai MAE");
ok(read("README.md").includes("V81") && read("README.md").includes("V75")
   && read("index.html").includes('name="ec-build" content="101"'),
  "docs: README + ec-build stamp at V90");
ok(exists("V73-CHANGELOG-AR.md")
   && read("V73-CHANGELOG-AR.md").includes("صفر توقعات معتمدة")
   && read("V73-CHANGELOG-AR.md").includes("ليس SARIMA")
   && read("V73-CHANGELOG-AR.md").includes("4.4801"),
  "docs: V73 changelog present with labelled approximations");
ok(exists("V74-CHANGELOG-AR.md")
   && read("V74-CHANGELOG-AR.md").includes("صفر توقعات معتمدة")
   && read("V74-CHANGELOG-AR.md").includes("الاعتماد مجمد")
   && read("V74-CHANGELOG-AR.md").includes("79.27"),
  "docs: V74 changelog present with frozen adoption verdict");

for (const v of ["V75","V76","V77","V78","V79","V80","V81","V81.1","V81.2","V81.3","V81.4","V81.5","V81.6","V81.8","V82","V83","V84","V85","V86","V87","V87.1","V87.2","V88","V88.1","V89","V90","V90.1","V91","V92"])
  ok(exists(v+"-CHANGELOG-AR.md") && read(v+"-CHANGELOG-AR.md").includes("صفر توقعات معتمدة"),
    "docs: "+v+" changelog present with zero-approved label");
for (const name of ["updateCycle75","dataLedger76","additionsLedger77","plainTerm78","executiveReport79","decisionRoom80","acceptance80"])
  ok(app.includes("EC."+name+"="), "engines: JS "+name+" present");
for (const name of ["update_cycle_75","data_ledger_76","additions_ledger_77","plain_term_78","executive_report_79","decision_room_80","acceptance_80"])
  ok(py.includes("def "+name+"("), "engines: Python "+name+" present");
ok(app.includes("V80_NAV") && app.includes("غرفة القرار الاقتصادي الذكية"),
   "ui: V75-V80 nav + decision room wired");

// --- V81.2 label/version/scheduled audit ---
ok(app.includes("EC.unitLabel=")&&app.includes("EC.publicText=")
   &&app.includes("التحديث المجدول مُعدّ وغير مفعّل")
   &&!app.includes("Scheduler off by default"),
  "audit: Arabic label helpers wired; scheduled claim not active");
const updWf = read(".github/workflows/update-data.yml");
const updTool = read("tools/update_world_bank.py");
ok(updWf.includes("tools/update_world_bank.py")
   && updTool.includes("Incomplete World Bank payload")
   && updTool.includes("Previous committed update is unreadable/invalid;")
   && pages.includes("github.event_name == 'workflow_run' && 'main'"),
  "audit: scheduled workflows fail-closed and Pages redeploys main");
console.log("\nQUALITY AUDIT TOTAL " + n + " passed");
