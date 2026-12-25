"use strict";
/* V94: smart cards/sparklines from licensed history + unified source. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
for(const id of ["brent","gold","lng_japan","usd_egp_monthly"]){
 const s=EC.sparkline94(D,id,24);
 ok(!s.abstained&&s.points.length===24&&s.path.startsWith("M")
  &&s.points.every(p=>isFinite(p.x)&&isFinite(p.y)),"V94 sparkline "+id);
 const h=EC._hist88(D,id);
 ok(s.last===h.rows[h.rows.length-1][1],"V94 spark last = licensed last "+id);}
ok(EC.sparkline94(D,"no-such-market").abstained,"V94 unknown market abstains");
const expect={"2027-01-01":[95.30,3821,16.66,50.3017],
 "2027-02-01":[106.19,3861.05,16.13,50.3017],
 "2027-03-01":[96.76,3736.27,16.66,50.3017]};
const ids=["brent","gold","lng_japan","usd_egp_monthly"];
for(const t of Object.keys(expect))ids.forEach((id,i)=>{
 const m=EC.smartCard94(D,id,t);
 ok(Math.abs(m.point-expect[t][i])<0.01&&m.selectedTarget===t
  &&m.approvedForecasts===0,"V94 card parity "+id+" "+t);});
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of [".v94-spark",".v94-smart"])ok(css.includes(s),"V94 CSS "+s);
console.log("V94 regression:",n,"passed");
