"use strict";
/* V92 UI regression: visual layer only — numbers/month/report parity
   unchanged, rendered card markup carries v92 classes, CSS mobile-first. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
ok(fs.readFileSync("assets/app.js","utf8").includes("EC.BUILD=\"101\""),"V92 layer retained, build stamp now 101");
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of ["grid-template-columns:1fr;gap:1rem","repeat(2,1fr)","repeat(4,1fr)",
 ".v92-point",".v92-change.is-up","prefers-reduced-motion","min-height:52px"])
 ok(css.includes(s),"V92 CSS "+s);
const app=fs.readFileSync("assets/app.js","utf8");
for(const s of ["v92-card","v92-point","v92-months","v92-chart","v92-cta","data-market="])
 ok(app.includes(s),"V92 markup "+s);
const expect={"2027-01-01":[95.30,3821,16.66,50.3017],
 "2027-02-01":[106.19,3861.05,16.13,50.3017],
 "2027-03-01":[96.76,3736.27,16.66,50.3017]};
for(const t of Object.keys(expect)){
 const u=EC.unifiedBoard89(D,t);
 ok(u.selectedTarget===t&&u.cards.length===4&&u.cards.every((c,i)=>
  Math.abs(c.next.point-expect[t][i])<0.01),"V92 numbers unchanged "+t);
 const pack=EC.reportPack88(D,{oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0},"ar",t);
 ok(pack.selectedTarget===t&&pack.csv.includes(t.slice(0,7)),
  "V92 report month parity "+t);
}
console.log("V92 regression:",n,"passed");
