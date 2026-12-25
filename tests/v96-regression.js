"use strict";
/* V96: simulator, assistant guard, levels, why panel. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
const base=EC.simulator96({oilShock:0,gasShock:0,fxShock:0,fin:0});
const shocked=EC.simulator96({oilShock:100,gasShock:0,fxShock:0,fin:0});
ok(shocked.billUSD>base.billUSD&&shocked.hypothetical
 &&shocked.approvedForecasts===0,"V96 oil shock raises hypothetical bill");
const clamped=EC.simulator96({oilShock:9999,gasShock:-999,fxShock:9999,fin:999});
ok(clamped.scenario.oilShock===200&&clamped.scenario.gasShock===-50
 &&clamped.scenario.fxShock===200,"V96 sliders clamped to engine limits");
for(const q of ["هل أشتري ذهب الآن؟","اضمن لي الربح","should I buy oil?","guarantee profit"])
 ok(EC.assistantGuard96(q,"ar").blocked,"V96 guard blocks: "+q);
for(const q of ["ما سعر برنت؟","لماذا تغيرت نقطة الذهب؟","Brent price?"])
 ok(!EC.assistantGuard96(q,"ar").blocked,"V96 guard allows: "+q);
ok(EC.LEVELS96.length===3
 &&EC.LEVELS96.map(l=>l.id).join()==="simple,pro,executive","V96 three levels");
const why=EC.whyPanel96(D,"2027-03-01");
ok(why.length===4&&why.every(w=>w.targetPeriod==="2027-03-01"&&!w.causal),
 "V96 why panel selected month, non-causal");
ok(Math.abs(why[0].currentPoint-96.76)<0.01,"V96 why Brent March parity");
const tm=EC.timeMachine88(D,"brent","2024-06-15",3);
ok(!tm.abstained&&tm.lastKnownAvailable<="2024-06-15","V96 time machine leakage guard");
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of [".v96-sim","accent-color:#C6A15B"])ok(css.includes(s),"V96 CSS "+s);
ok(fs.readFileSync("assets/app.js","utf8").includes("paint(false)")
 &&fs.readFileSync("assets/app.js","utf8").includes("...state.scenario,...touched"),
 "V96 visiting what-if does not quantize/drop confirmed scenario");
console.log("V96 regression:",n,"passed");
