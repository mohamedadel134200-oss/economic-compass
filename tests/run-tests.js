const EC=require("../assets/app.js");const fs=require("fs");const assert=require("assert");
let n=0;const ok=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
// T06
ok(10*80===800&&10*96===960&&960-800===160,"T06 800->960 diff160");
// reference engines
const o=EC.oilRef();ok(Math.abs(o.delta-44.25)<1e-9&&Math.abs(o.price-30)<1e-9&&Math.abs(o.fx-11.25)<1e-9&&Math.abs(o.inter-3)<1e-9,"oil 44.25=30+11.25+3");
const g=EC.gasRef();ok(Math.abs(g.delta-5.67)<1e-9,"gas 5.67");
// T04
const fx=EC.fxRef(2,5);ok(Math.abs(fx.gap-2.744)<1e-9&&Math.abs(fx.residual-0.744)<1e-9,"T04 gap 2.744->0.744");
ok(Math.abs(fx.peak-7.014)<1e-9&&fx.peakMonth===3,"peak 7.014 month3");
// T01 parity gate
ok(EC.verifyMemo("residual 0.744",0.744).ok,"T01 correct passes");
ok(!EC.verifyMemo("residual 9.999",0.744).ok,"T01 tamper 9.999 refused");
// T02 vintages
const V=[{published:"2026-12-19",value:90.2},{published:"2026-12-20",value:94},{published:"2026-12-21",value:96}];
ok(EC.vintageAsOf(V,"2026-12-19").value===90.2&&EC.vintageAsOf(V,"2026-12-20").value===94&&EC.vintageAsOf(V,"2026-12-21").value===96,"T02 90.20/94/96");
ok(EC.vintageAsOf(V,"2026-12-18")===null,"T02 before archive abstains");
// T03 ranking
for(const alts of [[{name:"A",amount:2,month:5,cost:1},{name:"B",amount:2,month:1,cost:0.1}],
 [{name:"Z",amount:2,month:5,cost:1},{name:"B",amount:2,month:1,cost:0.1}],
 [{name:"بديل عربي",amount:2,month:5,cost:1},{name:"B",amount:2,month:1,cost:0.1}],
 [{name:"B",amount:2,month:1,cost:0.1},{name:"A",amount:2,month:5,cost:1}]])
 ok(EC.rankAlternatives(alts).choice.name==="B","T03 chooses B rename/reorder");
ok(EC.delayLoss({amount:2,month:1,cost:0.1},2)===2,"T03 delay loss 2");
const tie=EC.rankAlternatives([{name:"A",amount:2,month:1,cost:0.1},{name:"B",amount:2,month:1,cost:0.1}]);
ok(tie.choice===null&&tie.tied.length===2,"T03 full tie declared");
ok(EC.minFinancing(2.744,0.744)===2,"reverse financing 2");
// import validation
const p=EC.parseCSV("series_id,period_start,value,unit\na,2026-01-01,١٢,x\nb,2026-01-01,,x");
ok(p.rows.length===1&&p.rows[0].value===12&&p.errors.length===1,"CSV arabic numerals + missing not zero");
// data bundle
const D=JSON.parse(fs.readFileSync("data/data.json","utf8"));
ok(D.sections.length===12,"12 sections");ok(D.additions.length===58,"58 additions");
ok(Object.keys(D.series).length===33,"33 licensed series");ok(D.counters.approved_forecasts===0,"0 approved forecasts");
ok(D.counters.execution_items===118,"118 execution items separate from 33 series");
// no secrets / no assistant product name in ANY tracked text file (pattern built dynamically)
const banned=new RegExp(["Mu","se"].join(""),"i");
let tracked;try{tracked=require("child_process").execSync("git ls-files",{encoding:"utf8"})
 .trim().split("\n")}catch(e){tracked=["index.html","404.html","README.md","assets/app.js",
 "assets/style.css","data/data.json","tests/run-tests.js","python/economic_compass.py",
 "python/test_economic_compass.py","python/README-AR.md",".github/workflows/pages.yml"]}
const textFiles=tracked.filter(f=>/\.(html|js|css|md|json|py|yml|yaml|txt|csv)$/.test(f)&&fs.existsSync(f));
const pub=textFiles.map(f=>fs.readFileSync(f,"utf8")).join("\n");
ok(!banned.test(pub)&&!/api[_-]?key|password\s*=/i.test(pub),
 "no assistant name/secrets in all "+textFiles.length+" tracked text files");
ok(pub.includes("بوصلة الاقتصاد")&&pub.includes("بوصلة القرار")&&pub.includes("نقرأ المؤشرات"),"brand/team/slogan present");
console.log(`\n${n}/${n} tests passed`);
// reconciliation (audit A)
const secSum=D.sections.reduce((a,s)=>a+s.series_ok,0);
assert(secSum===33,"section series reconcile 33");n++;console.log("✓ section reconcile");
const csvRows=fs.readFileSync("data/licensed-history-embedded.csv","utf8").trim().split("\n").length-1;
assert(csvRows===12139,"full licensed CSV 12139, got "+csvRows);n++;console.log("✓ full CSV 12139");
console.log(`TOTAL ${n} tests passed`);
// --- إضافات: ML بالمتصفح + خط + CSV مقتبس + وسيط ---
const ml=EC.mlBacktest(Array.from({length:200},(_,i)=>80+Math.sin(i/9)*8+i*0.02));
assert(ml.length===5&&ml.every(r=>r.n===140&&isFinite(r.mae)),"ML backtest 5 models n=140");n++;console.log("✓ ML walk-forward");
assert(ml[0].mae<=ml[ml.length-1].mae,"ML sorted by MAE");n++;console.log("✓ ML sorted");
const q=EC.parseCSV('series_id,period_start,value,unit\na,2026-01-01,"1,200","x,y"');
assert(q.rows[0].value===1200&&q.rows[0].unit==="x,y","quoted CSV");n++;console.log("✓ quoted CSV");
assert(EC.stats([1,2,3,4]).median===2.5,"even median");n++;console.log("✓ median");
assert(EC.fontScaleNext(1,1)===1.1&&EC.fontScaleNext(1.4,1)===1.4&&EC.fontScaleNext(0.8,-1)===0.8,"font scale bounds");n++;console.log("✓ font scale");
const pub2=fs.readFileSync("assets/app.js","utf8")+fs.readFileSync("assets/style.css","utf8");
for(const needle of ["fontPlus","fontMinus","data-hidenav","data-shownav","cardhide","bottomnav","mlRun","python/economic_compass.py"])
  assert(pub2.includes(needle),"feature present: "+needle);
n++;console.log("✓ font/hide-show/responsive/ML/python wired");
assert(fs.existsSync("python/economic_compass.py")&&fs.existsSync("python/test_economic_compass.py"),"python package");n++;console.log("✓ python package");
console.log(`GRAND TOTAL ${n} tests passed`);

// --- انحدار عيوب المراجعة المستقلة ---
const pts=Array.from({length:120},(_,i)=>{const y=2016+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
 return [`${y}-${m}-01`,80+i*0.1,`${y}-${m}-28`]});
const mla=EC.mlBacktestAvail(pts,40);
assert(mla.length===5&&mla.every(r=>r.n>0&&isFinite(r.mae)),"ML availability-aware");n++;console.log("✓ ML availability");
const cr=EC.commonRebase([["2020-01-01",50],["2020-02-01",55]],[["2019-01-01",10],["2020-01-01",20],["2020-02-01",30]]);
assert(cr.common.length===2&&cr.a[0][1]===100&&cr.b[1][1]===150,"common rebase");n++;console.log("✓ common rebase");
const vi=EC.validateImportRows([{series_id:"a",period_start:"2026-01-01",value:null},
 {series_id:"a",period_start:"2026-01-01",value:5},{series_id:"a",period_start:"2026-01-01",value:6},
 {series_id:"b",period_start:"bad",value:1}]);
assert(vi.rows.length===1&&vi.errors.length===3,"import null/dup/bad rejected");n++;console.log("✓ import validation");
console.log(`FINAL TOTAL ${n} tests passed`);

// --- انحدار إصلاحات المراجعة المستقلة + رسوم الأقسام الـ12 ---
const A=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
// 1) CSV/JSON report content passes parity gate (rounded 3dp)
for(const fmt of ["csv","json","md","html","svg","txt"]){
 const c=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,
  memo:"gap "+EC.fmt(fx.gap)+" residual "+EC.fmt(fx.residual)+" peak "+EC.fmt(fx.peak),
  items:["<b>x</b> | y"]});
 A([fx.gap,fx.residual,fx.peak].every(v=>EC.verifyMemo(c,v).ok),"report "+fmt+" passes gate");
 if(fmt==="csv")A(c.includes("gap,2.744")&&c.charCodeAt(0)===0xfeff,"csv rounded+BOM");
 if(fmt==="json"){const j=JSON.parse(c);A(j.gap===2.744&&j.residual===0.744,"json rounded")}
 if(fmt==="md")A(!c.includes("<b>x</b> |"),"md items escaped");
}
A(EC.REPORT_MIME.csv.startsWith("text/csv")&&EC.REPORT_MIME.json.startsWith("application/json")
 &&EC.REPORT_MIME.md.startsWith("text/markdown"),"report MIME types");
// what-if double-count regression
const wr=EC.whatif({oilShock:(95/75-1)*100,gasShock:40,fxShock:10,fin:2,finMonth:5});
A(Math.abs(wr.billUSD-3.144)<1e-9&&Math.abs(wr.fx.gap-2.744)<1e-9&&Math.abs(wr.fx.residual-0.744)<1e-9,
 "whatif reference shocks gap 2.744 (no double count)");
const wd=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5});
A(Math.abs(wd.billUSD-2.994)<1e-9&&Math.abs(wd.fx.gap-2.594)<1e-9,"whatif default gap 2.594");
const wf=EC.whatif({oilShock:20,gasShock:40,fxShock:50,fin:2,finMonth:5});
A(Math.abs(wf.fx.gap-wd.fx.gap)<1e-9&&wf.oil.delta>wd.oil.delta,"FX shock: EGP burden up, USD gap same");
// 3) sanitizer coerces/drops corrupted state
const st=EC.sanitizeState({reportItems:["a","a",5,"<x>"],hiddenNav:"tools",
 scenario:{oilShock:"<script>",fin:"9"},alts:[{name:5,amount:"2",month:99,cost:"z"},"junk"],
 alerts:[{label:"x",threshold:"<img>"},{label:"y",threshold:"3"}],
 calendar:[{date:"2026-02-30",title:"bad"},{date:"2026-12-22",title:"ok",kind:"<x>",confirmed:"yes"}],
 savedScenarios:[{oilShock:"20"}],versions:[{rows:"9",data:[{series_id:"a",period_start:"2026-01-01",value:1}],at:5}],
 currentImport:{data:"nope"},hiddenCards:[1,"k"]});
A(st.reportItems.length===2&&st.scenario.oilShock===20&&st.scenario.fin===5,"sanitizer scenario/items");
A(st.alts.length===1&&st.alts[0].month===12&&st.alts[0].cost===null,"sanitizer alts");
A(st.alerts.length===1&&st.alerts[0].threshold===3,"sanitizer alerts");
A(st.calendar.length===1&&st.calendar[0].kind==="other"&&st.calendar[0].confirmed===false,"sanitizer calendar");
A(st.versions.length===1&&st.versions[0].rows===1&&st.currentImport===null,"sanitizer versions/import");
A(JSON.stringify(EC.sanitizeState(null).scenario)==='{"oilShock":20,"gasShock":40,"fxShock":10,"fin":2,"finMonth":5}',
 "sanitizer null defaults");
// 6) csvCell + ICS escaping
for(const v of ["=1+1","+x","-x","@x","\t=x","\r=x","  =x","|x"])
 A(EC.csvCell(v).startsWith("\"'"),"csvCell formula prefix "+JSON.stringify(v));
A(EC.icsEscape("a,b;c\\d\ne")==="a\\,b\\;c\\\\d\\ne","ICS escape CRLF/comma/semicolon/backslash");
// 7) import parity: CSV rows through same validator; unit must be string; real dates
const pc=EC.parseCSV("series_id,period_start,value,unit\na,2026-02-30,1,x\na,2026-01-01,1,x\na,2026-01-01,2,x");
const vc=EC.validateImportRows(pc.rows);
A(vc.rows.length===1&&pc.errors.length+vc.errors.length===2,"CSV import parity date+duplicate");
A(EC.validateImportRows([{series_id:"a",period_start:"2026-01-01",value:1,unit:5}]).errors.length===1,
 "import unit must be string");
// 9/10) honest counters in data.json
A(D.counters.tools.computed_examples===12&&D.counters.tools.programmed_abstentions===7
 &&D.counters.tools.explanation_status===39,"tools 12/7/39 counters");
A(D.counters.quality.fresh===23&&D.counters.quality.quality_b===24
 &&D.counters.model_competition.windows[0].mae.M0===4.1616,"quality/model counters from data");
A(D.counters.rows===D.counters.usable+264&&D.counters.rows_note_ar.includes("264"),"rows_note reconciles");
// charts: 12 section charts, derived data, honest labels
const appSrc=fs.readFileSync("assets/app.js","utf8");
A(appSrc.includes('data-chart="${esc(sec.slug)}"')&&appSrc.includes("sectionFigure(sec)"),
 "sections view renders chart beside each section");
for(const sec of D.sections){
 const ch=EC.sectionChart(D,sec.slug),svg=EC.chartSVG(ch,"ar"),svgEn=EC.chartSVG(ch,"en");
 const hasData=ch.series.some(x=>x.pts.length>1)||ch.items.length>0||(ch.groups||[]).length>0;
 A(hasData&&svg.includes("<svg")&&svg.includes('role=img')&&!svg.includes("NaN")
   &&!svgEn.includes("NaN")&&ch.title_ar&&ch.title_en&&ch.unit&&ch.window,
   "chart "+sec.slug+" ("+ch.kind+")");
 A(EC.chartTableRows(ch).length>0,"chart table alternative "+sec.slug);
}
const s11=EC.sectionChart(D,"dashboard");
A(s11.items.reduce((a,i)=>a+i.value,0)===33,"S11 series-by-section sums to 33");
const s09=EC.sectionChart(D,"scenarios");
A(s09.items[0].value===2.744&&s09.items[2].value===0.744&&/افتراضي|hypothetical/i.test(s09.title_ar+s09.title_en),
 "S09 waterfall 2.744->0.744 hypothetical labelled");
const s01=EC.sectionChart(D,"target-prices");
A(s01.series.length===4&&s01.series.every(x=>Math.abs(x.pts[0][1]-100)<1e-9),"S01 normalised base100, spreads excluded");
const s06=EC.sectionChart(D,"energy");
A(s06.kind==="stacked"&&s06.series.length===2,"S06 stacked gas+other");
const s07=EC.sectionChart(D,"geopolitics");
A(s07.series.length===1&&/GDELT/.test(s07.note_ar),"S07 WGI line, GDELT near-zero disclosed");
// slogan punctuation + CSP + 404 hash
A(!pub.includes("نقرأ المؤشرات "+"ونستشرف"),"slogan comma everywhere");
const idx=fs.readFileSync("index.html","utf8");
A(idx.includes("base-uri 'none'")&&idx.includes("object-src 'none'"),"CSP base-uri/object-src");
A(fs.readFileSync("404.html","utf8").includes("location.hash"),"404 keeps hash");
// hidden guard + stable card keys present in UI code
A(appSrc.includes('hiddenNav().includes(v)')&&appSrc.includes("data-hk"),"hidden guard + stable card keys");
console.log(`REVIEW-FIX TOTAL ${n} tests passed`);

// --- انحدار إصلاحات التحقق النهائي المستقل (2 متوسطة + منخفضة) ---
// M1: ألوان رسوم بمتغيرات CSS (تباين ليلي) لا hex ثابت في SVG
for(const sec of D.sections){
 const svg=EC.chartSVG(EC.sectionChart(D,sec.slug),"ar");
 A(!/#[0-9a-f]{6}/i.test(svg)&&svg.includes("var(--"),"chart "+sec.slug+" themed colors (dark contrast)");
 const ch=EC.sectionChart(D,sec.slug);
 A(!!(ch.source_ar||ch.sources.length)&&!!(ch.source_en||ch.sources.length),
   "chart "+sec.slug+" source labelled AR/EN");
}
const css=fs.readFileSync("assets/style.css","utf8");
A(css.includes("body.dark{")&&css.includes("--chart1:")&&css.includes("svg.chart{min-width:0"),
 "CSS dark chart palette + mobile chart scroll");
// M2: تكافؤ التقارير — عناصر + تمويل فعلي + لقطة في كل صيغة
const fx5=EC.fxRef(5,1);
for(const fmt of ["csv","json","md","html","svg","txt"]){
 const c=EC.buildReport(fmt,fx5,{snapshot:"SNAP1",as_of:"2026-12-20",
  memo:"gap 2.744 residual 0.000 peak 7.014",items:["ITEMX"]});
 A(c.includes("ITEMX"),"report "+fmt+" includes user items");
 if(fmt!=="txt")A(c.includes("SNAP1"),"report "+fmt+" includes snapshot");
 if(fmt==="csv")A(c.includes("financing,5.000"),"csv financing actual not hardcoded 2");
 if(fmt==="json"){const j=JSON.parse(c);A(j.financing===5&&j.items[0]==="ITEMX","json financing+items")}
}
A(EC.fxRef(2,5).fin===2&&EC.fxRef(2,5).finMonth===5,"fxRef exposes fin/finMonth");
// M3: حذف الكل لا يُحيي الافتراضي
A(EC.sanitizeState({calendar:[],alts:[]}).calendar.length===0
 &&EC.sanitizeState({calendar:[],alts:[]}).alts.length===0,"emptied calendar/alts stay empty");
A(EC.sanitizeState({}).calendar===null&&EC.sanitizeState({}).alts.length===2,
 "absent calendar/alts get defaults");
// M4: محور زمني بالتاريخ + لا عناوين 0/0 في اللوحات
const mult=EC.chartSVG(EC.sectionChart(D,"egypt-monetary"),"ar");
A(!mult.includes(">0.00<"),"multiples no fake 0/0 axis labels");
const s01b=EC.sectionChart(D,"target-prices");
A(s01b.window==="2016-01-01 – 2026-11-01","S01 window actual min/max");
// L: ICS طيّ 75 بايت + UID ثابت + مؤكد فقط
const ics=EC.buildICS([{date:"2026-12-22",title:"حدث ".repeat(40),kind:"check",confirmed:true},
 {date:"2026-12-23",title:"x",kind:"check",confirmed:false}],"2026-12-21T00:00:00.000Z");
A(ics.count===1&&ics.text.split("\r\n").every(l=>Buffer.byteLength(l)<=75),"ICS folded <=75 octets, confirmed only");
A(EC.buildICS([{date:"2026-12-22",title:"a",kind:"check",confirmed:true}],"2026-12-21T00:00:00Z").text
 .includes(EC.buildICS([{date:"2026-12-22",title:"a",kind:"check",confirmed:true}],"2027-01-01T00:00:00Z").text
 .match(/UID:[^\r]+/)[0]),"ICS UID stable");
// L: تجميع مصادر مكررة + CSV مقارنة مؤشر + fmt فارغ
A(EC.aggregateSources(D.sources).length<D.sources.length
 &&EC.aggregateSources(D.sources).reduce((a,x)=>a+x.series_count,0)===33,"sources aggregated, sum 33");
const cmpR=EC.commonRebase([["2020-01-01",50],["2020-02-01",55]],[["2020-01-01",20],["2020-02-01",30]]);
A(EC.compareCSV({label_ar:"أ"},{label_ar:"ب"},cmpR).includes("2020-02-01,110,150"),"compare CSV index values");
A(EC.fmt("")==="غير معرّف"&&EC.fmt(null)==="غير معرّف","fmt blank/null undefined not zero");
A(appSrc.includes("data-hk=\"tool-${a.id}\"")&&appSrc.includes("data-nohide"),
 "stable card keys tools + dynamic no-hide");
console.log(`FINAL-FIX TOTAL ${n} tests passed`);

// --- جولة العيوب الأخيرة (17 بندًا) ---
// (1) mlBacktestAvail fail-closed: بلا available_date يُستبعد، نسخ كما-معروف، فجوة تقويم
{
 const mk=(i,v,av)=>{const y=2020+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
  return [`${y}-${m}-01`,v,av===undefined?`${y}-${m}-28`:av]};
 // قيمة شاذة بلا تاريخ إتاحة في الماضي لا تدخل التدريب أبدًا
 const base=Array.from({length:60},(_,i)=>mk(i,100+i));
 const poison=[...base,mk(10,99999,null),mk(11,99999,"not-a-date"),mk(12,99999,"")];
 const r1=EC.mlBacktestAvail(base,40),r2=EC.mlBacktestAvail(poison,40);
 A(JSON.stringify(r1.map(x=>[x.model,x.n,x.mae]))===JSON.stringify(r2.map(x=>[x.model,x.n,x.mae])),
   "avail: points without available_date excluded (fail-closed)");
 // نسخة منقحة لاحقًا لا تتسرب لتدريب أصل سابق: تعديل نسخة متاحة بعد الأصل لا يغير MAE خطوة قبلها
 const rev=base.map(p=>[...p]);
 rev.push(["2023-06-01",55555,"2024-01-01"]); // نسخة ثانية لفترة موجودة، متاحة متأخرًا جدًا
 const r3=EC.mlBacktestAvail(rev,40);
 A(r3.every((x,i)=>x.n===r1[i].n),"avail: late vintage does not create/alter earlier steps count");
 // available_date == period_start للهدف لا يكفي (يلزم <): سلسلة متاحة دائمًا أول الشهر التالي
 const lagged=Array.from({length:60},(_,i)=>{const y=2020+Math.floor((i+1)/12),m=String((i+1)%12+1).padStart(2,"0");
  const p=mk(i,100+i);return [p[0],p[1],`${y}-${m}-01`]});
 const r4=EC.mlBacktestAvail(lagged,40);
 A(r4[0].n>0&&r4.excludedSteps>0,"avail: available_date < target period_start enforced, steps counted");
 // فجوة تقويمية في المنتصف: الخطوات بعدها تحتاج سلسلة متتالية كافية
 const gapped=base.filter((_,i)=>i!==30);
 const r5=EC.mlBacktestAvail(gapped,40);
 A(r5[0].n<r1[0].n,"avail: calendar gap excludes steps until consecutive run rebuilds");
 A(r1.origin.includes("available_date <"),"avail: origin documented");
}
// (2) Ridge بلا صفر مختلق: تاريخ قصير/NaN يمتنع، والتعليق فروق أولى
A(EC.ridgeLag([1,2,3])===null&&EC.ridgeLag(Array(20).fill(NaN))===null,"ridge short/NaN abstains");
A(!appSrc.includes("لوغاريتمية تقريبية")&&appSrc.includes("فروق أولى (ليست لوغاريتمية)"),"ridge log comment fixed");
{
 const tr=Array.from({length:30},(_,i)=>100+i*2);
 const f=EC.ridgeLag(tr);A(f&&Math.abs(f(tr)-160)<1e-6,"ridge exact on linear diffs (no invented zero)");
}
// (3) تحقق المحركات
A((()=>{try{EC.rankAlternatives([{name:"A",amount:1,month:1,cost:-1}]);return false}catch(e){return true}})(),
  "rank: negative cost rejected");
A((()=>{try{EC.rankAlternatives([{name:"A",amount:-1,month:1,cost:0}]);return false}catch(e){return true}})(),
  "rank: negative amount rejected");
{
 const r=EC.rankAlternatives([{name:"Late",amount:10,month:9,cost:0},{name:"Now",amount:1,month:1,cost:5}]);
 const late=r.scored.find(x=>x.name==="Late");
 A(late.afterHorizon&&late.residual===2&&late.peakResidual===3&&r.choice.name==="Now",
   "rank: month>horizon cannot reduce gap/peak inside horizon");
}
A((()=>{try{EC.minFinancing(2.744,-1);return false}catch(e){return true}})(),"minFinancing target>=0");
{
 const cr2=EC.commonRebase(
  [["2020-02-01",55],["2020-01-01",50],["2020-01-01",50],["2020-03-01",NaN],["bad",1],["2020-04-01",null]],
  [["2020-01-01",20],["2020-02-01",30],["2020-03-01",40]]);
 A(cr2.common.join()==="2020-01-01,2020-02-01"&&Math.abs(cr2.a[1][1]-110)<1e-9&&cr2.b[1][1]===150,
   "commonRebase drops NaN/null/dupes, sorted");
 const g=EC.transformSeries([["2020-01-01",0],["2020-02-01",5],["2020-03-01",10]],"growth");
 A(g.length===1&&g[0][0]==="2020-03-01"&&g[0][1]===100,"explorer growth zero denominator = gap not 0");
}
// (4) إفصاح الذروة في كل التقارير
for(const fmt of ["csv","json","md","html","svg","txt"]){
 const c=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,lang:"en",
  memo:"gap 2.744 residual 0.744 peak 7.014",items:[]});
 A(c.includes("7.177")&&c.includes("0.163"),"peak disclosure in report "+fmt);
}
A(appSrc.includes("EC.PEAK_NOTE_AR")&&appSrc.split("PEAK_NOTE").length>6,"peak note wired whatif/memo/reports/assistant/tools");
// (5) استيراد صارم
A(EC.validDate("2026-99-99")===false&&EC.validDate("2026-01-01junk")===false
 &&EC.validDate("2026-02-30")===false&&EC.validDate("2026-02-28")===true,"strict calendar date");
A(isNaN(EC.parseImportNumber("0x10"))&&isNaN(EC.parseImportNumber("1abc"))
 &&isNaN(EC.parseImportNumber("Infinity"))&&isNaN(EC.parseImportNumber("1,2")),
 "import number rejects hex/trailing junk/Infinity/bad grouping");
A(EC.parseImportNumber("١٢٫٥")===12.5&&EC.parseImportNumber("1,200.5")===1200.5
 &&EC.parseImportNumber("-3.5e2")===-350,"import Arabic digits/decimal separator + grouping");
A(EC.validateImportRows([{series_id:"a",period_start:"2026-99-99",value:1}]).errors.length===1
 &&EC.validateImportRows([{series_id:"a",period_start:"2026-01-01",value:"0x10"}]).errors.length===1,
 "validateImportRows strict date + hex");
// (6) CSV سلسلة ببيانات وصفية وتحذير اقتطاع
{
 const trunc=Object.values(D.series).find(x=>x.history.length<x.history_total);
 const csv=EC.seriesCSV(trunc);
 A(csv.includes("series_id,label_ar,label_en,section")&&csv.includes(trunc.series_id)
  &&csv.includes("WARNING truncated")&&csv.includes("licensed-history-embedded.csv"),
  "series CSV metadata + truncation warning");
 const full=Object.values(D.series).find(x=>x.history.length===x.history_total);
 A(!EC.seriesCSV(full).includes("WARNING"),"series CSV full window no warning");
}
// (7) محتوى البيانات
{
 const csvText=fs.readFileSync("data/licensed-history-embedded.csv","utf8");
 const rows=EC.parseCSVRows(csvText);const head=rows[0];
 const idIdx=head.indexOf("series_id");
 const csvIds=new Set(rows.slice(1).map(r=>r[idIdx]));
 A([...csvIds].every(id=>id in D.series)&&csvIds.size===33,"data: CSV series subset of 33");
 A(D.counters.published_series===Object.keys(D.series).length
  &&D.counters.quality.published===33
  &&D.counters.quality.registered===D.counters.quality.published+D.counters.quality.licence_blocked,
  "data: counters vs keys");
 const q=D.counters.quality;
 A(q.fresh+q.late+q.very_late===33&&q.quality_a+q.quality_b+q.quality_d===33,
  "data: freshness/quality sums 33");
 A(D.counters.tools.computed_examples+D.counters.tools.programmed_abstentions
   +D.counters.tools.explanation_status===D.counters.tools.additions
  &&D.counters.rows===D.counters.usable+264&&D.counters.usable===rows.length-1,
  "data: tools/rows counters reconcile");
 A(D.sections.reduce((a,x)=>a+x.series_ok,0)===33
  &&D.sections.reduce((a,x)=>a+x.rows,0)===D.counters.usable,"data: section sums");
 const slugs=new Set(D.sections.map(x=>x.slug));
 A(D.sections.every(sec=>sec.series_ok===Object.values(D.series)
    .filter(x=>x.section===sec.slug).length),"data: per-section series counts match");
 A(D.additions.map(a=>a.id).join()===Array.from({length:58},(_,i)=>i+1).join(),
  "data: additions 1..58 unique ordered");
 let histOk=true,latestOk=true,secOk=true;
 for(const x of Object.values(D.series)){
  if(!slugs.has(x.section))secOk=false;
  const ps=x.history.map(h=>h[0]);
  if(ps.join()!==[...ps].sort().join()||new Set(ps).size!==ps.length)histOk=false;
  if(x.history.some(h=>!h[2]||h[2]<h[0]))histOk=false;
  const last=x.history[x.history.length-1];
  if(!x.latest||x.latest.period_start!==last[0]||x.latest.value!==last[1]
   ||x.latest.available_date!==last[2])latestOk=false;
  if(x.history_total<x.history.length||x.rows!==x.history_total)histOk=false;
 }
 A(secOk&&histOk,"data: series.section valid, history sorted unique, available>=period");
 A(latestOk,"data: latest matches last history point");
}
// (8) ذهبي مشترك JS/Python
{
 const G=JSON.parse(fs.readFileSync("tests/golden.json","utf8"));
 const near=(a,b)=>Math.abs(a-b)<1e-9;
 A(near(o.delta,G.oil.delta)&&near(g.delta,G.gas_delta)&&near(fx.gap,G.fx.gap)
  &&near(fx.peak,G.fx.peak)&&fx.peakFrozenCalendar===G.fx.peak_frozen_calendar
  &&fx.shocks.total===G.fx.shocks_total,"golden JS oil/gas/fx/peak/shocks");
 A(near(wd.billUSD,G.whatif_default.bill_usd)&&near(wd.fx.residual,G.whatif_default.residual)
  &&near(wr.fx.gap,G.whatif_reference.gap),"golden JS whatif default/reference");
 const rk=EC.rankAlternatives([{name:"A",amount:2,month:5,cost:1},{name:"B",amount:2,month:1,cost:0.1}]);
 A(rk.choice.name===G.rank.choice&&rk.scored[1].peakResidual===G.rank.b_peak_residual
  &&rk.scored[0].peakResidual===G.rank.a_peak_residual,"golden JS rank");
 A(EC.minFinancing(2.744,0.744)===G.min_financing
  &&EC.delayLoss({amount:2,month:1},2)===G.delay_loss,"golden JS minFinancing/delayLoss");
 const gg=EC.transformSeries([["2020-01-01",0],["2020-02-01",5],["2020-03-01",10]],"growth");
 A(JSON.stringify(gg)===JSON.stringify(G.growth_zero_gap),"golden JS growth zero gap");
 // ML NaN/short guards
 const nanRes=EC.mlBacktest([1,2,NaN,...Array.from({length:100},(_,i)=>i)],10);
 A(nanRes.every(r=>r.n===0&&r.mae===null),"mlBacktest NaN in history excludes steps, no silent filter");
 const short=EC.mlBacktest([1,2,3],60);
 A(short.every(r=>r.n===0&&r.mae===null),"mlBacktest short history guards");
}
// (14) مساحة عمل ذهاب/عودة شاملة لغة/خط/ليلي
{
 const exp=EC.workspaceExport(state0(),{lang:"en",fontScale:1.3,dark:true,at:"2026-12-21T00:00:00Z"});
 function state0(){return EC.sanitizeState({reportItems:["x"],scenario:{oilShock:33}})}
 const back=EC.parseWorkspace(exp);
 A(back.lang==="en"&&back.fontScale===1.3&&back.dark===true
  &&back.state.reportItems[0]==="x"&&back.state.scenario.oilShock===33,
  "workspace round-trip lang/font/dark/state");
 const legacy=EC.parseWorkspace(JSON.stringify({reportItems:["y"]}));
 A(legacy.state.reportItems[0]==="y"&&legacy.lang===null,"workspace legacy raw-state import");
 A(EC.parseWorkspace("not json")===null&&EC.parseWorkspace("[1]")===null,"workspace invalid rejected");
}
// UI نصوص/سمات حاضرة (التفاصيل في DOM smoke)
for(const needle of ["skiplink","aria-live=polite","role=combobox","aria-modal",
 "switchLang","storeWarn","wsFile","Arabic source","لا يستطيع إثبات أنها الأحدث",
 "خط الأساس الافتراضي ليس المرجع","aria-pressed","prefers-reduced-motion"])
 A(appSrc.includes(needle),"UI wiring: "+needle);
for(const needle of ["body.dark .notice.err","body.dark .notice.okn","@media print",
 "main button,main input",".tblwrap{overflow:visible","header.top{",
 "#menuBtn{display:none}","min-height:44px","outline:3px",".barrow"])
 A(css.includes(needle),"CSS wiring: "+needle);
A((appSrc.match(/<label for=/g)||[]).length>=25&&!appSrc.includes("<label>"),
 "label for/id pairs, no bare labels");
console.log(`LAST-PASS TOTAL ${n} tests passed`);

// هوية بصرية مصرية
for(const needle of ["--navy:#081D35","--navy-2:#102840","--bg:#F4F6F8","--gold:#D4AA55",
 "--teal:#00796B","--red:#C2414B","--violet:#7357C8","IBM Plex Sans Arabic","Inter",
 ".hero-logo",".motif-wave",".motif-lotus","header.top img.brand-logo"])
 A(css.includes(needle),"Egyptian identity CSS: "+needle);
for(const needle of ["class=brand-logo","class=hero-logo","class=motif-wave","class=motif-lotus",
 'aria-hidden="true" focusable="false"'])
 A(appSrc.includes(needle),"Egyptian identity markup: "+needle);
console.log(`IDENTITY TOTAL ${n} tests passed`);

// مراجعة خبراء 21 ديسمبر 2026 (UI/UX/تحكيم/بيانات/AI/أمن/بنية/خوارزميات/منصات عالمية)
A(!EC.verifyMemo("gap 9.999 residual 9.999 peak 9.999 note 2.744 0.744 7.014",0.744,["residual"]).ok,"parity masking refused (labelled field)");
A(EC.verifyMemo("residual ٠٫٧٤٤",0.744,["residual"]).ok,"parity Arabic digits");
A(EC.csvCell(-5)==="-5","csv negative number stays numeric");
A(EC.parseWorkspace('{"hello":1}')===null,"random JSON workspace refused");
A(EC.vintageAsOf([{published:"2026-01-01",value:1}],"2026-13-99")===null,"vintage invalid date abstains");
A(EC.commonRebase([["2020-01-01",-2],["2020-02-01",2]],[["2020-01-01",1],["2020-02-01",2]]).common.length<2,"rebase negative base refused");
A(EC.transformSeries([["2020-01-01",-10],["2020-02-01",10]],"growth").length===0,"growth negative base omitted");
A(EC.stats([1,NaN,3]).mean===2,"stats finite only");
let threw=0;for(const f of[()=>EC.fxRef(-1),()=>EC.fxRef(2,99),()=>EC.decompose(-1,1,1,1,1,1),()=>EC.whatif({oilShock:-150})]){try{f()}catch(e){threw++}}
A(threw===4,"engine input validation throws");
A(Math.abs(EC.fxRef(0,1,1).peakDiff-(7.177-EC.fxRef(0,1,1).peak))<0.001,"peakDiff derived not constant");
A(EC.minFinancing(2.744,0.744,{peak:7.014,peakTarget:5,month:5,peakMonth:3}).feasible===false,"reverse financing after peak infeasible");
const debtCh=EC.sectionChart(D,"debt");A(debtCh.kind==="multiples","debt separate denominator panels");
const mlPts=Array.from({length:60},(_,i)=>{const y=2020+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
 const ny=2020+Math.floor((i+2)/12),nm=String((i+2)%12+1).padStart(2,"0");
 return [`${y}-${m}-01`,100+i,`${ny}-${nm}-01`];});
const mlRes=EC.mlBacktestAvail(mlPts,10);
A(mlRes.horizonSteps===3,"ML horizon gap disclosed (3 steps)");
A(EC.mlBacktestAvail(mlPts.map(p=>[p[0],0,p[2]]),10).degenerate===true,"degenerate series flagged");
for(const needle of ["aria-current","sideClose","herowarn","secjump","economic-compass-demo:","Object.hasOwn"])
 A(appSrc.includes(needle),"expert-review wiring: "+needle);
const idxSrc=require("fs").readFileSync("index.html","utf8");
for(const needle of ["og:title","twitter:card","manifest.webmanifest","no-referrer","الأقسام الـ12"])
 A(idxSrc.includes(needle),"index meta: "+needle);
console.log(`EXPERT-REVIEW TOTAL ${n} tests passed`);

// إعادة تصميم الجودة والتقسيم والوضوح
for(const needle of ["NAVGROUPS","navgroup","summary3","sumcard","hero-grid","hero-meta",
 "kpilabel","journeycard","stepnum","sechead","crumb","ابدأ من هنا"])
 A(appSrc.includes(needle),"redesign markup: "+needle);
{const css2=require("fs").readFileSync("assets/style.css","utf8");
 for(const needle of [".summary3{",".grid.kpis{grid-template-columns:repeat(3,1fr)}",
  ".hero-grid{",".navgroup{",".kpilabel{","IBM Plex Sans Arabic",
  "@media(max-width:820px)",".grid.kpis{grid-template-columns:repeat(2,1fr)"])
  A(css2.includes(needle),"redesign css: "+needle);
 // كل شاشات التنقل داخل مجموعة واحدة بالضبط (لا بند ضائع ولا مكرر)
 const groups=[["home","ops","sections"],["explorer","compare","forecast"],
  ["energy","liquidity","chain"],["whatif","lab","decision","sandbox"],
  ["alerts","calendar","time"],["assistant","trust","updates","reports","tools","method"]];
 const flat=groups.flat();A(flat.length===22&&new Set(flat).size===22,"V2 nav 6 groups cover 22 screens once");}
console.log(`REDESIGN TOTAL ${n} tests passed`);

// تنسيق وألوان نهاري/ليلي: تباين محسوب لا ادعاء
{const css3=fs.readFileSync("assets/style.css","utf8");
 for(const needle of ["color-scheme:light","color-scheme:dark","--surface2:","--gold-text:",
  "#themeBtn{",".bottomnav{background:var(--card)","::selection{"])
  A(css3.includes(needle),"theme css: "+needle);
 const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
   .map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4));
  return .2126*c[0]+.7152*c[1]+.0722*c[2]};
 const cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
 // نهاري: نص/ثانوي/رابط/فيروزي/ذهبي على عاجي وأبيض؛ ليلي: عاجي/ثانوي/رابط/ذهبي/فيروزي على بطاقة
 for(const[a,b]of[["#0B1E38","#FAF8F1"],["#45566E","#FFFFFF"],["#154586","#FFFFFF"],
  ["#066B70","#FFFFFF"],["#7A5A00","#FFFFFF"],["#FFFFFF","#154586"],["#071831","#C99A39"],
  ["#F7F3E8","#0C2342"],["#C2D0E4","#0C2342"],["#A8C8FF","#0C2342"],
  ["#E8B34B","#0C2342"],["#5EEAD4","#0C2342"],["#071831","#E8B34B"]])
  A(cr(a,b)>=4.5,`contrast ${a} on ${b} = ${cr(a,b).toFixed(2)} >= 4.5`);
 A(appSrc.includes("syncTheme")&&appSrc.includes('"☀"')&&appSrc.includes('"☾"')
  &&appSrc.includes('meta[name="theme-color"]'),"theme button icon/label/meta sync");}
console.log(`THEME TOTAL ${n} tests passed`);

// مقارنة عالمية + تحسينات قابلة للتنفيذ
{const bench=fs.readFileSync("GLOBAL-BENCHMARK-AR.md","utf8");
 for(const name of ["FRED","DBnomics","IMF","World Bank","OECD","Our World in Data","Gapminder","Bloomberg","EIA"])
  A(bench.includes(name),"benchmark covers "+name);
 for(const needle of ["copyLink","copyCite","مقارنة مع المنصات العالمية","globalSearch"])
  A(appSrc.includes(needle),"benchmark feature: "+needle);
 A(appSrc.includes('e.key==="/"'),"slash focuses global search");}
console.log(`BENCHMARK TOTAL ${n} tests passed`);

// وضوح الرسوم: شبكة/محاور/قيم/مفتاح/بيانات وصفية بلا فواصل مربعات
for(const sec of D.sections){
 const ch=EC.sectionChart(D,sec.slug),svg=EC.chartSVG(ch,"ar");
 A(svg.includes("axis-title")&&svg.includes("الوحدة:")&&svg.includes("val-label"),
   "chart clarity axes/unit/values "+sec.slug);
 A(!svg.includes("·")&&!ch.window.includes("·")&&!ch.window.includes("←"),
   "chart clarity no missing-glyph separators "+sec.slug);
 if(ch.kind==="lines"||ch.kind==="stacked"||ch.kind==="grouped"||ch.kind==="waterfall")
  A((svg.match(/gridline/g)||[]).length>=4,"chart gridlines "+sec.slug);
}
A(appSrc.includes("chartmeta-row")&&appSrc.includes("charttable")&&appSrc.includes("sw line"),
 "chart caption chips + legend line + table caption");
A(css.includes("svg.chart .val-label")&&css.includes(".chartmeta{"),
 "chart clarity CSS");
console.log(`CHART-CLARITY TOTAL ${n} tests passed`);

// V2.0: مذكرة سيناريو منفصلة + بيانات شخصية + انتشار + OOXML
{const r21=EC.whatif({oilShock:21,gasShock:40,fxShock:10,fin:2,finMonth:5});
 A(Math.abs(r21.billUSD-3.017)<0.002&&Math.abs(r21.fx.gap-2.617)<0.002
  &&Math.abs(r21.fx.residual-0.617)<0.002,"V2 review case oil21 bill/gap/residual");
 const m=EC.memoFor(r21,"ar",D,[]);
 A(EC.verifyScenarioMemo(m.text,r21,"ar").ok,"V2 scenario memo verifies vs scenario not reference");
 A(m.text.includes("0.617")&&m.text.includes("المرجع (منفصل"),"V2 memo labels reference separately");
 const tampered=m.text.replace("0.617","9.999");
 A(!EC.verifyScenarioMemo(tampered,r21,"ar").ok,"V2 scenario memo tamper refused");
 const st={currentImport:{data:[
  {series_id:"qa_demo",period_start:"2026-01-01",value:90.2,unit:"$/bbl"},
  {series_id:"qa_demo",period_start:"2026-02-01",value:80,unit:"$/bbl"}]}};
 const imp=EC.importedSeries(st);
 A(imp.qa_demo&&imp.qa_demo.latest.value===80&&imp.qa_demo.history.length===2,
  "V2 imported qa_demo enters series cycle");
 A(Object.keys(EC.allSeries(D,st)).length===34,"V2 allSeries 33 licensed + 1 personal");
 A(EC.stats(imp.qa_demo.history.map(h=>h[1])).mean===85.1,"V2 imported stats");
 const cr=EC.commonRebase(imp.qa_demo.history,imp.qa_demo.history);
 A(cr.common.length===2,"V2 imported comparable base100");
 A(EC.tornado({scenario:{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5}}).length===5,
  "V2 tornado 5 assumptions");
 const rp=EC.reversePlan(2.744,1,5,7.014,3,0.05);
 A(rp.feasible===false,"V2 reverse after peak infeasible declared");
 A(EC.safeFormula("qa_demo * 2 + 1",{qa_demo:80})===161,"V2 safe formula");
 let threw=false;try{EC.safeFormula("x;process.exit()",{x:1})}catch(e){threw=true}
 A(threw,"V2 formula injection refused");
 for(const fmt of ["xlsx","docx","pptx"]){
  const b=EC.ooxml(fmt,["metric\tvalue","residual\t0.617"],"بوصلة الاقتصاد");
  A(b[0]===0x50&&b[1]===0x4B&&b.length>500,"V2 "+fmt+" generated locally (zip/OOXML)");}
 for(const needle of ["نبض الاقتصاد","data-persona","presentBtn","data-xray",
  "استخدم السيناريو الحالي","مختبر القرار","مساحتي الشخصية","xlsxToCSV","v2-asst-fab"])
  A(appSrc.includes(needle),"V2 feature: "+needle);}
{ // V2.1 regression
 A(EC.validateImportRows([{series_id:"__proto__",period_start:"2026-01-01",value:1}]).errors.length===1,"V2.1 proto rejected");
 A(EC.validateImportRows([{series_id:"constructor",period_start:"2026-01-01",value:1}]).errors.length===1,"V2.1 constructor rejected");
 const st=EC.sanitizeState({persona:"analyst",pins:["qa_demo"],reportSource:"reference",scenario:{oilShock:null}});
 A(st.persona==="analyst"&&st.pins[0]==="qa_demo"&&st.reportSource==="reference"&&st.scenario.oilShock===20,"V2.1 state persisted");
 const r=EC.whatif({oilShock:21,gasShock:40,fxShock:10,fin:2,finMonth:5});
 const D={snapshot_id:"snap1",as_of:"2026-12-21"};const m=EC.memoFor(r,"en",D,[]);
 A(m.text.includes("3.017")&&EC.verifyScenarioMemo(m.text,r,"en",D).ok,"V2.1 memo bill+verify");
 A(!EC.verifyScenarioMemo(m.text.replace("0.617","9.999"),r,"en",D).ok,"V2.1 memo tamper refused");
 A(!EC.verifyScenarioMemo(m.text.replace("financing 2 month 5","financing 9 month 5"),r,"en",D).ok,"V2.1 memo financing tamper refused");
 A(EC.safeFormula("(qa_demo+20)/2",{qa_demo:80})===50&&!appSrc.includes("Function("),"V2.1 formula parser no eval");
 const coll=EC.allSeries({series:{qa_demo:{series_id:"qa_demo",label_ar:"L",history:[]}}},
  {currentImport:{data:[{series_id:"qa_demo",period_start:"2026-01-01",value:1,unit:""}]}});
 A(Object.keys(coll).length===2&&coll["personal:qa_demo"],"V2.1 collision namespaced");
 A(appSrc.includes('if(view==="lab")')&&appSrc.indexOf('if(view==="lab")')<appSrc.indexOf("V2.0 ب"),"V2.1 lab binding inside render");
}
console.log(`V2 TOTAL ${n} tests passed`);
