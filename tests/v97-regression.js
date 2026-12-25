"use strict";
/* V97: report card parity + mobile/motion/a11y tokens. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
const scen={oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0};
const expect={"2027-01-01":[95.30,3821,16.66,50.3017],
 "2027-02-01":[106.19,3861.05,16.13,50.3017],
 "2027-03-01":[96.76,3736.27,16.66,50.3017]};
for(const t of Object.keys(expect)){
 const card=EC.reportCard97(D,scen,"ar",t);
 ok(card.selectedTarget===t&&card.parity===true
  &&card.markets.every((m,i)=>Math.abs(m.point-expect[t][i])<0.01)
  &&card.approvedForecasts===0,"V97 report card parity "+t);
 const pack=EC.reportPack88(D,scen,"ar",t);
 ok(pack.selectedTarget===t&&pack.csv.includes(t.slice(0,7))
  &&pack.onePage.includes(t.slice(0,7)),"V97 pack month in csv+onepage "+t);}
ok(EC.a11y97.touchMin>=48&&EC.a11y97.reducedMotion,"V97 a11y tokens");
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of [".bottomnav{position:fixed","safe-area-inset-bottom",
 "prefers-reduced-motion:reduce","content-visibility:auto",
 ":focus-visible{outline:3px solid #C6A15B","min-height:56px"])
 ok(css.includes(s),"V97 CSS "+s);
console.log("V97 regression:",n,"passed");
