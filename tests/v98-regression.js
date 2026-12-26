"use strict";
/* V98: desk simulation honest zero real users + final parity + stamp. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
const sim=EC.deskSim98(D);
ok(sim.realUsers===0&&sim.kind==="desk_simulation","V98 zero real users declared");
ok(sim.total===10&&sim.passed===10,"V98 desk tasks 10/10 automated");
ok(sim.tasks.every(t=>t.steps>=1),"V98 tasks carry step counts");
ok(EC.UI98.deletedScreens===0&&EC.UI98.published===false,"V98 no deletion, unpublished");
const expect={"2027-01-01":[95.30,3821,16.66,50.3017],
 "2027-02-01":[106.19,3861.05,16.13,50.3017],
 "2027-03-01":[96.76,3736.27,16.66,50.3017]};
for(const t of Object.keys(expect)){
 const u=EC.unifiedBoard89(D,t);
 ok(u.cards.every((c,i)=>Math.abs(c.next.point-expect[t][i])<0.01)
  &&u.approvedForecasts===0,"V98 final numbers parity "+t);}
const app=fs.readFileSync("assets/app.js","utf8");
const idx=fs.readFileSync("index.html","utf8");
ok(app.includes('EC.BUILD="105"')&&idx.includes('name="ec-build" content="105"')
 &&idx.includes("assets/app.js?v=105"),"V98 build stamp 104");
for(const v of [93,94,95,96,97,98])
 ok(fs.existsSync("V"+v+"-CHANGELOG-AR.md")
  &&fs.existsSync("tests/v"+v+"-regression.js"),"V98 checkpoint files V"+v);
ok(!app.includes("محاكاة مكتبية V98"),"V98 no internal version label in visible nav");
console.log("V98 regression:",n,"passed");
