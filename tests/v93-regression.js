"use strict";
/* V93: design tokens + 6-section nav; numbers/report parity unchanged. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
ok(EC.DESIGN93.navy==="#0B1930"&&EC.DESIGN93.gold==="#C6A15B","V93 navy/gold tokens");
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of ["#0B1930","#C6A15B",".v93-nav","min-height:48px"])
 ok(css.includes(s),"V93 CSS "+s);
ok(EC.NAV6_93.length===6,"V93 exactly six sections");
const screens=EC.NAV6_93.flatMap(s=>s.screens);
ok(new Set(screens).size===screens.length,"V93 no screen in two sections");
for(const id of ["home","forecast84","sections","whatif","decisionroom80","reports","assistant","time","trust","method"])
 ok(EC.navSection93(id),"V93 screen kept in a section: "+id);
ok(EC.navSection93("nonexistent-screen")===null,"V93 unknown screen -> null");
const expect={"2027-01-01":[95.30,3821,16.66,50.3017],
 "2027-02-01":[106.19,3861.05,16.13,50.3017],
 "2027-03-01":[96.76,3736.27,16.66,50.3017]};
for(const t of Object.keys(expect)){
 const u=EC.unifiedBoard89(D,t);
 ok(u.cards.every((c,i)=>Math.abs(c.next.point-expect[t][i])<0.01)
  &&u.approvedForecasts===0,"V93 numbers parity "+t);
 const pack=EC.reportPack88(D,{oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0},"ar",t);
 ok(pack.selectedTarget===t&&pack.csv.includes(t.slice(0,7)),"V93 report parity "+t);}
console.log("V93 regression:",n,"passed");
