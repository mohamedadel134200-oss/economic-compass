"use strict";
/* V95: interactive chart model + compass; parity, no CDN. */
const EC=require("../assets/app.js");const fs=require("fs"),assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
for(const r of [12,36,60,0]){
 const m=EC.chartModel95(D,"brent",r,"2027-03-01");
 ok(!m.abstained&&(r===0?m.history.length>200:m.history.length===r)
  &&m.forecast.length===3,"V95 chart range "+r);}
const m=EC.chartModel95(D,"brent",36,"2027-03-01");
ok(Math.abs(m.forecast[2].point-96.76)<0.01&&m.forecast[2].selected
 &&!m.forecast[0].selected,"V95 selected March point in chart");
ok(EC.chartPoint95(m,-5).index===0,"V95 point clamp low");
const last=EC.chartPoint95(m,9999);
ok(last.kind==="forecast"&&Math.abs(last.value-96.76)<0.01,"V95 point clamp high = Mar");
ok(EC.chartModel95(D,"nope",36).abstained,"V95 unknown market abstains");
const comp=EC.compass95(D,"2027-02-01");
ok(comp.directions.length===4&&comp.selectedTarget==="2027-02-01","V95 compass 4 dirs");
const feb=[106.19,3861.05,16.13,50.3017];
ok(comp.directions.every((d,i)=>Math.abs(d.point-feb[i])<0.01),"V95 compass Feb parity");
ok(comp.risk&&Math.abs(comp.risk.index-EC.egyptRisk88(D).index)<1e-9
 &&comp.risk.hypothetical,"V95 centre = existing labelled risk index");
const app=fs.readFileSync("assets/app.js","utf8");
ok(!/echarts|chart\.js|cdn\./i.test(app.slice(app.indexOf("V95 (3/6)"))),
 "V95 no chart CDN in new layer");
const css=fs.readFileSync("assets/style.css","utf8");
for(const s of [".v95-canvas",".v95-compass",".v95-risk"])ok(css.includes(s),"V95 CSS "+s);
console.log("V95 regression:",n,"passed");
