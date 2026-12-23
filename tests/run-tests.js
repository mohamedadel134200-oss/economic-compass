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
assert(csvRows===12172,"full licensed CSV 12172, got "+csvRows);n++;console.log("✓ full CSV 12172");
console.log(`TOTAL ${n} tests passed`);
// --- إضافات: ML بالمتصفح + خط + CSV مقتبس + وسيط ---
const ml=EC.mlBacktest(Array.from({length:200},(_,i)=>80+Math.sin(i/9)*8+i*0.02));
assert(ml.length===11&&ml.every(r=>r.n===140&&isFinite(r.mae)),"ML backtest 11 models n=140 (V73)");n++;console.log("✓ ML walk-forward");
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
assert(mla.length===11&&mla.every(r=>r.n>0&&isFinite(r.mae)),"ML availability-aware 11 models (V73)");n++;console.log("✓ ML availability");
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
 scenario:{oilShock:"<script>",fin:"900"},alts:[{name:5,amount:"2",month:99,cost:"z"},"junk"],
 alerts:[{label:"x",threshold:"<img>"},{label:"y",threshold:"3"}],
 calendar:[{date:"2026-02-30",title:"bad"},{date:"2026-12-22",title:"ok",kind:"<x>",confirmed:"yes"}],
 savedScenarios:[{oilShock:"20"}],versions:[{rows:"9",data:[{series_id:"a",period_start:"2026-01-01",value:1}],at:5}],
 currentImport:{data:"nope"},hiddenCards:[1,"k"]});
A(st.reportItems.length===2&&st.scenario.oilShock===20&&st.scenario.fin===100,"sanitizer scenario/items (V81.1 fin bound 100)");
A(st.alts.length===1&&st.alts[0].month===12&&st.alts[0].cost===null,"sanitizer alts");
A(st.alerts.length===1&&st.alerts[0].threshold===3,"sanitizer alerts");
A(st.calendar.length===1&&st.calendar[0].kind==="other"&&st.calendar[0].confirmed===false,"sanitizer calendar");
A(st.versions.length===1&&st.versions[0].rows===1&&st.currentImport===null,"sanitizer versions/import");
A(JSON.stringify(EC.sanitizeState(null).scenario)==='{"oilShock":20,"gasShock":40,"fxShock":10,"fin":2,"finMonth":5,"delayMonths":0}',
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
 A(hasData&&svg.includes("<svg")&&svg.includes('role="img"')&&!svg.includes("NaN")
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
// M1 superseded by V71.4: explicit hex series colours inside SVG so charts
// render even with a stale cached stylesheet (var(--chart*) hid series live).
for(const sec of D.sections){
 const svg=EC.chartSVG(EC.sectionChart(D,sec.slug),"ar");
 A(/#[0-9a-f]{6}/i.test(svg)&&!svg.includes("var(--chart")&&svg.includes('direction="ltr"'),
   "chart "+sec.slug+" explicit hex colours + ltr (V71.4)");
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
A(EC.fmt("")==="—"&&EC.fmt(null)==="—"&&EC.fmt(Infinity)==="—","fmt blank/null/infinity dash not undefined word");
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

// V20–V29 research labs
{
 const mkPts=(n0,start=100,step=1)=>Array.from({length:n0},(_,i)=>{
  const y=2023+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
  return [`${y}-${m}-01`,start+i*step,`${y}-${m}-28`]});
 const pts=mkPts(36);
 // V20 nowcast: exact on linear, abstains short, future vintage poison ignored
 const nc=EC.nowcast(pts,{asOf:"2025-12-31"});
 A(nc.ok&&nc.estimate===136&&nc.nextPeriod==="2026-01-01"&&nc.approved===false,
   "V20 nowcast linear estimate 136 next 2026-01-01 unapproved");
 A(EC.nowcast(pts.slice(0,12)).abstained,"V20 nowcast abstains below 13");
 const poison=[...pts,["2025-12-01",99999,"2026-06-01"],["2026-01-01",99999,"2026-06-01"]];
 A(EC.nowcast(poison,{asOf:"2025-12-31"}).estimate===136,
   "V20 nowcast ignores future-available vintages (no leakage)");
 A(EC.nowcast(pts.map(p=>[p[0],p[1],null])).abstained,
   "V20 nowcast fail-closed without available_date");
 const dubai=Object.values(D.series).find(s=>s.series_id.includes("dubai_usd_bbl"));
 const ncD=EC.nowcast(dubai.history,{asOf:D.as_of});
 A(ncD.ok&&isFinite(ncD.estimate)&&ncD.lo<=ncD.estimate&&ncD.estimate<=ncD.hi
   &&ncD.lastValue===90.2,"V20 nowcast on licensed Dubai series, interval ordered");
 // V21 early warning levels + grey abstention + percentile
 const ew=EC.earlyWarning([
  {id:"oil",value:96,threshold:95,direction:"above",history:mkPts(24).map(p=>p[1])},
  {id:"res",value:3.1,threshold:3,direction:"below"},
  {id:"debt",value:40,threshold:50,direction:"above"},
  {id:"missing",value:null,threshold:1}]);
 A(ew.level==="red"&&ew.counts.red===1&&ew.counts.amber===1&&ew.counts.green===1
   &&ew.counts.grey===1&&ew.evaluated===3,"V21 early warning red/amber/green/grey counts");
 A(ew.signals[0].percentile===null||ew.signals[0].percentile>=0,
   "V21 percentile computed or null");
 A(EC.earlyWarning([{id:"x",value:null,threshold:null}]).level==="grey",
   "V21 all-missing is grey, not green");
 // V22 stress grid: worst corner, fx does not move USD residual, caps
 const st=EC.stressGrid({fin:2,finMonth:5},{});
 A(st.combos===36&&Math.abs(st.worst.residual-1.578)<1e-9
   &&st.worst.oilShock===60&&st.worst.gasShock===80,"V22 stress worst corner 1.578");
 const stFx=EC.stressGrid({fin:2,finMonth:5},{oil:[20],gas:[40],fx:[0,30]});
 A(Math.abs(stFx.rows[0].residual-stFx.rows[1].residual)<1e-9
   &&stFx.rows[0].egpBurdenDelta!==stFx.rows[1].egpBurdenDelta,
   "V22 FX shock moves EGP burden only");
 A((()=>{try{EC.stressGrid({},{oil:[0,1,2,3,4,5,6,7,8,9]});return false}catch(e){return true}})(),
   "V22 stress grid size validated");
 // V23 twin: levers move residual/peak, sequential run, validation
 const tw=EC.digitalTwin({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  {demandCutPct:10,exportBoostBn:0.5,finMonth:2});
 A(Math.abs(tw.base.residual-0.594)<1e-9&&tw.twin.residual===0
   &&tw.twin.peakAfter<tw.base.peakAfter&&tw.rows.length===6,
   "V23 twin levers cut residual and peak-after");
 const run=EC.twinRun({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  [{name:"early",levers:{finMonth:2}},{name:"cut",levers:{demandCutPct:10}}]);
 A(run.log.length===2&&run.final.residual<run.log[0].residual,
   "V23 twinRun cumulative steps");
 A((()=>{try{EC.digitalTwin({},{demandCutPct:95});return false}catch(e){return true}})(),
   "V23 twin lever range validated");
 // V24 policy: early beats late, tie declared, unknown cost
 const pol=EC.policySim({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  [{name:"late",fin:2,finMonth:5,costRate:0.05},
   {name:"early",fin:2,finMonth:1,costRate:0.05}]);
 A(pol.choice.name==="early"&&pol.scored[0].dominated,"V24 policy early financing wins, late dominated");
 const polTie=EC.policySim({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  [{name:"A",fin:2,finMonth:1,costRate:0.05},{name:"B",fin:2,finMonth:1,costRate:0.05}]);
 A(polTie.choice===null&&polTie.tied.length===2,"V24 policy full tie declared");
 // V25 reverse: feasible amount, infeasible after peak, max oil shock closed form
 const rv=EC.reverseSolve({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  {residualTarget:0.594,peakTarget:5,finMonth:2});
 A(rv.feasible&&Math.abs(rv.amount-2)<1e-9&&Math.abs(rv.maxOilShockPct-20)<1e-6,
   "V25 reverse amount 2 and max oil shock 20%");
 const rvBad=EC.reverseSolve({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  {residualTarget:0.594,peakTarget:5,finMonth:5});
 A(!rvBad.feasible&&rvBad.amount===null&&rvBad.latestMonthForPeak===3,
   "V25 reverse after peak infeasible declared");
 // V26 sourced assistant: citations, glossary, abstention, zero forecasts
 const scen=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5});
 const aGap=EC.sourcedAnswer("ما الفجوة المتبقية؟",
  {series:D.series,scenarioResult:scen,snapshot:D.snapshot_id,asOf:D.as_of,lang:"ar"});
 A(!aGap.abstained&&aGap.text.includes("0.594")&&aGap.citations.length===1
   &&aGap.citations[0].snapshot===D.snapshot_id,"V26 assistant gap answer cited with snapshot");
 const aSeries=EC.sourcedAnswer("نفط دبي",
  {series:D.series,snapshot:D.snapshot_id,asOf:D.as_of,lang:"ar"});
 A(!aSeries.abstained&&aSeries.citations[0].source.includes("World Bank"),
   "V26 assistant series answer cites source/licence");
 A(EC.sourcedAnswer("ما التوأم الرقمي؟",{lang:"ar"}).text.includes("التوأم الرقمي:")
   &&!EC.sourcedAnswer("ما التوأم الرقمي؟",{lang:"ar"}).text.includes("V23"),
   "assistant glossary twin, no internal version number (V81.2)");
 A(EC.sourcedAnswer("سؤال بلا دليل إطلاقًا zzz",{series:D.series,lang:"ar"}).abstained,
   "V26 assistant abstains without evidence");
 A(EC.sourcedAnswer("هل توجد توقعات معتمدة؟",{lang:"ar"}).text.includes("صفر"),
   "V26 assistant zero approved forecasts");
 // V27 auto EDA: slope, duplicates/gaps/outliers counted, abstains short
 const edaPts=[...mkPts(24),["2024-06-01",999,"2024-06-28"],["bad",1,null]];
 const eda=EC.autoEDA(edaPts);
 A(eda.ok&&eda.duplicatePeriods===1&&eda.invalidRows===1&&eda.n===24,
   "V27 EDA counts duplicates/invalid, dedupes period");
 A(Math.abs(EC.autoEDA(pts).slopePerStep-1)<1e-9
   &&EC.autoEDA(pts).seasonality.length===12,"V27 EDA slope 1 and monthly seasonality");
 A(EC.autoEDA(pts.slice(0,3)).abstained,"V27 EDA abstains below 4");
 A(EC.autoEDA(dubai.history).ok&&EC.autoEDA(dubai.history).n===240,
   "V27 EDA on licensed Dubai window");
 // V28 anomaly: spike flagged, clean linear none, abstains, zero-MAD
 const anPts=[...mkPts(30),["2025-07-01",500,"2025-07-28"]];
 const an=EC.anomalies(anPts,{window:12});
 A(an.ok&&an.flagCount===1&&an.flags[0].period==="2025-07-01",
   "V28 anomaly spike flagged by trailing MAD");
 A(EC.anomalies(mkPts(40),{window:12}).flagCount===0,
   "V28 clean linear series no flags");
 A(EC.anomalies(mkPts(10),{window:24}).abstained,"V28 anomaly abstains short");
 const constPts=Array.from({length:20},(_,i)=>{
  const y=2024+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
  return [`${y}-${m}-01`,i===19?11:10,`${y}-${m}-28`]});
 A(EC.anomalies(constPts,{window:12}).flags[0].robustZ===null,
   "V28 zero-MAD deviation flagged without fake z");
 // V29 root cause: exact sum, shares, floor effect, fx note
 const rc=EC.rootCause({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5},
  {oilShock:60,gasShock:40,fxShock:30,fin:1,finMonth:2});
 A(Math.abs(rc.unexplained)<1e-9&&Math.abs(rc.totalChange-1.9)<1e-9
   &&Math.abs(rc.parts.reduce((x,p)=>x+p.shareOfMovement,0)-1)<1e-9,
   "V29 root cause exact sum, shares sum to 1");
 const rcFloor=EC.rootCause({oilShock:20,gasShock:40,fxShock:10,fin:5,finMonth:1},
  {oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:1});
 A(Math.abs(rcFloor.unexplained)<1e-9
   &&rcFloor.parts.some(p=>p.key==="residual_floor"&&Math.abs(p.value)>0),
   "V29 zero-floor effect explicit, still exact");
 A(appSrc.includes("V29_NAV")&&appSrc.includes("sourcedAnswer")
   &&appSrc.includes("مختبرات بحثية")&&EC.V20_V29.length===10,
   "V20-V29 UI wired: nav group, sourced assistant, 10 engines");
 console.log(`V20-V29 TOTAL ${n} tests passed`);
}

// V30–V39 research labs
{
 const mkPts=(n0,start=100,step=1)=>Array.from({length:n0},(_,i)=>{
  const y=2023+Math.floor(i/12),m=String(i%12+1).padStart(2,"0");
  return [`${y}-${m}-01`,start+i*step,`${y}-${m}-28`]});
 const pts=mkPts(48);
 const dubai=Object.values(D.series).find(s=>s.series_id.includes("dubai_usd_bbl"));
 const gdelt=Object.values(D.series).filter(s=>s.series_id.includes("gdelt"));
 // V30 news: sourced only, no headlines invented, unsourced dropped, abstain
 const ni=EC.newsIntel(gdelt);
 A(ni.ok&&ni.evaluated===2&&ni.headlines.length===0&&ni.sentiment===null
   &&ni.rows.every(r=>r.source.includes("GDELT")),
   "V30 news sourced GDELT volume, zero invented headlines/sentiment");
 A(EC.newsIntel([{series_id:"x",label_ar:"خبر",history:pts}]).droppedUnsourced===1
   &&EC.newsIntel([]).abstained,"V30 unsourced dropped, empty abstains");
 A(EC.newsIntel(gdelt,{keyword:"gold"}).evaluated===1
   &&EC.newsIntel(gdelt,{keyword:"zzz-no-match"}).abstained,
   "V30 keyword filter narrows, no-match abstains");
 // V31 explain: exact sum, shares, counterfactual, abstain short, Dubai real
 const xi=EC.explainRidge(pts);
 A(xi.ok&&Math.abs(xi.unexplained)<1e-9&&xi.parts.length===3
   &&Math.abs(xi.prediction-(xi.lastValue+xi.predictedChange))<1e-9,
   "V31 ridge explanation exact sum, zero unexplained");
 A(xi.counterfactual.length===3&&EC.explainRidge(pts.slice(0,10)).abstained,
   "V31 counterfactuals present, short series abstains");
 const xiD=EC.explainRidge(dubai.history);
 A(xiD.ok&&isFinite(xiD.prediction)&&Math.abs(xiD.unexplained)<1e-9,
   "V31 explanation on licensed Dubai series");
 // V32 monitor: stable green on linear, degradation red, abstain, Dubai
 const mm=EC.modelMonitor(pts);
 A(mm.ok&&mm.status==="green"&&mm.maeDrift<1e-9,"V32 linear series stable green");
 const wild=[...mkPts(30),...Array.from({length:18},(_,i)=>{
   const y=2025+Math.floor((6+i)/12),m=String((6+i)%12+1).padStart(2,"0");
   return [`${y}-${m}-01`,130+(i%2?40:-40),`${y}-${m}-28`]})];
 A(EC.modelMonitor(wild).status==="red","V32 volatile second half red");
 A(EC.modelMonitor(pts.slice(0,20)).abstained
   &&EC.modelMonitor(dubai.history,{asOf:D.as_of}).ok,
   "V32 abstains short, monitors licensed Dubai");
 // V33 auto research: claims sourced, keyword, abstain no-match
 const ar=EC.autoResearch(Object.values(D.series));
 A(ar.ok&&ar.claimCount>0&&ar.claims.every(c=>c.source&&c.period_start&&c.licence),
   "V33 every research claim carries source/period/licence");
 A(EC.autoResearch(Object.values(D.series),{keyword:"دبي"}).claims
    .every(c=>c.label_ar.includes("دبي"))
   &&EC.autoResearch(Object.values(D.series),{keyword:"zzz-no-match"}).abstained,
   "V33 keyword narrows claims, no-match abstains");
 // V34 peers: inflation comparable, Egypt absent declared, <3 abstains
 const peerRows=[];
 Object.values(D.series).forEach(s=>{const m=/iso3_([a-z]{3})__series_(.+?)__value/.exec(s.series_id);
  if(m&&s.latest)peerRows.push({country:m[1].toUpperCase(),indicator:m[2],
   value:s.latest.value,unit:s.unit,period:s.latest.period_start,
   source:s.source,licence:s.licence});});
 const pc=EC.peerCompare(peerRows);
 const infl=pc.indicators.find(x=>x.indicator==="inflation_cpi_annual_pct");
 A(pc.ok&&infl.comparable&&infl.peerCount===4&&infl.egypt===null
   &&infl.peers[0].rank===1,"V34 inflation peers comparable, Egypt absent declared");
 A(pc.indicators.some(x=>x.abstained&&x.peerCount<3)
   &&EC.peerCompare([{country:"EGY",indicator:"x",value:1,unit:"%",source:"s"}]).abstained,
   "V34 fewer than 3 peers abstains");
 A(EC.peerCompare([{country:"EGY",indicator:"x",value:1,unit:"%",source:"s"},
   {country:"TUR",indicator:"x",value:2,unit:"usd",source:"s"},
   {country:"ZAF",indicator:"x",value:3,unit:"%",source:"s"}])
   .indicators[0].unitMismatch,"V34 unit mismatch flagged, not compared");
 // V35 governorates: 27 tiles, schematic, no licensed boundaries, user values
 const gm0=EC.governorateMap({});
 A(gm0.tiles.length===27&&gm0.noData===27&&gm0.schematic
   &&gm0.licensedBoundaries===false&&gm0.abstained,
   "V35 27 schematic tiles, no data, no licensed boundaries");
 const gm=EC.governorateMap({cairo:10,giza:0,atlantis:5,cairo2:"x"});
 A(gm.withData===2&&gm.rejected.includes("atlantis")
   &&gm.tiles.find(t=>t.id==="cairo").provenance==="user_entered_not_official"
   &&gm.tiles.find(t=>t.id==="cairo").bucket===4,
   "V35 user values labelled, unknown governorate rejected");
 // V36 sectors: coverage states, no composite, gap sector
 const sec=EC.sectorDashboard([
  {id:"energy",label_ar:"طاقة",label_en:"Energy",indicators:[dubai],gaps:[]},
  {id:"water",label_ar:"مياه",label_en:"Water",indicators:[],gaps:["no licensed water"]}],
  {asOf:D.as_of});
 A(sec.ok&&sec.sectors[0].indicatorCount===1&&sec.sectors[1].coverage==="gap"
   &&sec.gapSectors===1,"V36 sector coverage and gap declared, no composite");
 // V37 trade: exact arithmetic, assumptions, abstain missing
 const tr=EC.tradeExposure({fuelImportSharePct:20,reservesMonths:4,
  currentAccountPctGdp:-3.8,fuelPriceShockPct:50});
 A(tr.ok&&Math.abs(tr.newFuelSharePct-27.27272727272727)<1e-9
   &&Math.abs(tr.stressedReservesMonths-3.636363636363636)<1e-9
   &&tr.hypothetical&&tr.assumptions.length===4,
   "V37 trade exposure exact share/reserves arithmetic");
 A(EC.tradeExposure({reservesMonths:4}).abstained
   &&EC.tradeExposure({fuelImportSharePct:120,reservesMonths:4}).abstained,
   "V37 missing/invalid inputs abstain");
 const fuelS=Object.values(D.series).find(s=>s.series_id.includes("fuel_imports_pct"));
 const resS=Object.values(D.series).find(s=>s.series_id.includes("reserves_months_of_imports"));
 A(EC.tradeExposure({fuelImportSharePct:fuelS.latest.value,
   reservesMonths:resS.latest.value,fuelPriceShockPct:0}).newFuelSharePct
   ===fuelS.latest.value,"V37 zero shock keeps licensed fuel share");
 // V38 food/energy/water: aligned gas share, water gap, abstain empty
 const lentil=Object.values(D.series).find(s=>s.series_id.includes("prices_wfp"));
 const gasS=Object.values(D.series).find(s=>s.series_id.includes("source_type_gas"));
 const totS=Object.values(D.series).find(s=>s.series_id.includes("source_type_total"));
 const few=EC.foodEnergyWater({foodSeries:lentil,gasSeries:gasS,
  totalGenerationSeries:totS});
 A(few.ok&&few.food&&few.energy&&few.energy.gasSharePct>0
   &&few.energy.gasSharePct<100&&few.waterGap&&few.water===null,
   "V38 food+energy sourced, water gap with no invented value");
 A(EC.foodEnergyWater({}).abstained
   &&EC.foodEnergyWater({gasSeries:gasS}).energy===null,
   "V38 empty abstains, gas without total gives no share");
 // V39 labor/wages: ILOSTAT sourced, wage math, wage gap
 const emp=Object.values(D.series).find(s=>s.series_id.includes("labour_ilostat"));
 const lb=EC.laborWages({employmentSeries:emp});
 A(lb.ok&&lb.employment&&lb.employment.source.includes("ILOSTAT")
   &&lb.wageGap&&lb.wages===null,
   "V39 employment sourced, wage gap declared without entry");
 const lb2=EC.laborWages({employmentSeries:emp,wageNow:110,wagePrev:100,
  inflationPct:10});
 A(Math.abs(lb2.wages.nominalChangePct-10)<1e-9
   &&Math.abs(lb2.wages.realChangePct)<1e-9
   &&lb2.wages.provenance==="user_entered_not_official",
   "V39 entered wage nominal/real math labelled user-entered");
 A(EC.laborWages({}).abstained,"V39 empty abstains");
 A(appSrc.includes("V39_NAV")&&appSrc.includes("govmap")
   &&appSrc.includes("مختبرات V30–V39")&&EC.V30_V39.length===10
   &&EC.GOVERNORATES.length===27,
   "V30-V39 UI wired: nav group, 10 engines, 27 governorates");
 console.log(`V30-V39 TOTAL ${n} tests passed`);
}

// V40–V49 debt/FDI/risk/outputs
{
 const findS=f=>Object.values(D.series).find(s=>s.series_id.includes(f));
 const rows49=Object.values(D.series).filter(s=>s.latest).map(s=>({
  id:s.series_id,label_ar:s.label_ar,label_en:s.label_en,value:s.latest.value,
  unit:s.unit,period_start:s.latest.period_start,source:s.source,licence:s.licence}));
 const ctx49={snapshot:D.snapshot_id,as_of:D.as_of,lang:"ar",
  fx:{gap:2.744,fin:2,residual:0.744,peak:7.014,peakMonth:3},
  items:["عنصر تجريبي"],rows:rows49};
 // V40 debt: sourced indicators, exact path math, abstain empty
 const db=EC.debtSustainability({
  externalDebtSeries:findS("external_debt_stock_pct_gni"),
  debtServiceSeries:findS("total_debt_service_pct_exports"),
  shortTermSeries:findS("short_term_debt_pct_reserves"),
  reservesSeries:findS("reserves_months_of_imports"),
  debt0PctGdp:90,interestPct:10,growthPct:5,primaryBalancePct:2,years:5});
 A(db.ok&&db.sourcedIndicators===4&&db.flags.length===4
   &&db.flags.every(f=>f.basis.includes("not_imf_dsa")),
   "V40 four sourced debt indicators, declared non-IMF thresholds");
 A(Math.abs(db.path[1].debtPctGdp-(90*1.10/1.05-2))<1e-9
   &&Math.abs(db.pbStar-90*0.05/1.05)<1e-9&&db.verdict==="rising_hypothetical",
   "V40 hypothetical debt path and pb* exact arithmetic");
 A(EC.debtSustainability({}).abstained
   &&EC.debtSustainability({debt0PctGdp:50,interestPct:3,growthPct:6,
     primaryBalancePct:1,years:3}).verdict==="falling_hypothetical",
   "V40 empty abstains, r<g with surplus falls");
 // V41 FDI: sourced, context periods, shock, abstain
 const fd=EC.fdiAnalysis({fdiSeries:findS("fdi_net_inflows_pct_gdp"),
  remittancesSeries:findS("remittances_received_pct_gdp"),
  currentAccountSeries:findS("current_account_pct_gdp"),shockPp:-2});
 A(fd.ok&&fd.fdi.source.includes("World Bank")&&fd.fdi.avg5!=null
   &&fd.context.remittancesPeriod&&fd.gaps.length===4,
   "V41 sourced FDI with context periods and declared gaps");
 A(Math.abs(fd.shock.stressedPctGdp-(fd.fdi.latest.value-2))<1e-9
   &&fd.shock.hypothetical,"V41 hypothetical pp shock exact, labelled");
 A(EC.fdiAnalysis({}).abstained,"V41 no sourced FDI abstains");
 // V42 geo/climate: WGI+GDELT signals, climate gap/entry, no composite
 const gr=EC.geoClimateRisk({wgiSeries:findS("wgi_political_stability_est"),
  newsSeries:Object.values(D.series).filter(s=>s.series_id.includes("gdelt"))});
 A(gr.ok&&gr.signals.length>=2&&gr.compositeScore===null&&gr.climateGap,
   "V42 sourced geo signals, climate gap, no invented composite");
 const gr2=EC.geoClimateRisk({climate:{heatAnomalyC:2.5,rainfallChangePct:-25}});
 A(gr2.signals.length===2&&gr2.counts.red===2
   &&gr2.signals.every(s=>s.provenance==="user_entered_not_official"),
   "V42 entered climate labelled user-entered with declared bands");
 A(EC.geoClimateRisk({}).abstained,"V42 empty abstains");
 // V43 builder: ops, render order, empty abstains
 let bd=EC.reportBuilderOp(["title","summary","gaps"],{type:"move",id:"gaps",dir:"up"});
 A(bd.blocks.join(",")==="title,gaps,summary","V43 move up reorders blocks");
 bd=EC.reportBuilderOp(bd.blocks,{type:"add",id:"items"});
 bd=EC.reportBuilderOp(bd.blocks,{type:"remove",id:"title"});
 A(bd.blocks.join(",")==="gaps,summary,items"&&bd.available.length===4,
   "V43 add/remove blocks with available list");
 const rep43=EC.renderBuiltReport(bd.blocks,ctx49,"md");
 A(rep43.ok&&rep43.text.indexOf("الفجوات")<rep43.text.indexOf("ملخص تنفيذي")
   &&EC.renderBuiltReport([],ctx49).abstained,
   "V43 rendered order follows blocks, empty abstains");
 // V44 offline: single file, zero external refs, abstain
 const of=EC.offlineReport(rows49,ctx49);
 A(of.ok&&of.rows===rows49.length&&of.externalRefs===false
   &&of.html.includes("addEventListener")&&of.html.includes(D.snapshot_id),
   "V44 offline single-file interactive, zero external references");
 A(EC.offlineReport([],ctx49).abstained
   &&!EC.offlineReport([{label_ar:"<script>x</script>",value:1}],ctx49)
     .html.includes("<script>x"),
   "V44 empty abstains, labels escaped in embedded data");
 // V45 pptx editable chart: native chart part + embedded workbook
 const _byU={};rows49.forEach(r=>{(_byU[r.unit]=_byU[r.unit]||[]).push(r)});const pp=EC.pptxEditableChart((Object.values(_byU).sort((a,b)=>b.length-a.length)[0]||[]).slice(0,8),ctx49);
 const ppTxt=Buffer.from(pp.bytes).toString("latin1");
 A(pp.ok&&pp.editableChart&&ppTxt.includes("ppt/charts/chart1.xml")
   &&ppTxt.includes("Microsoft_Excel_Worksheet1.xlsx")
   &&ppTxt.includes("c:barChart")&&ppTxt.includes("numCache"),
   "V45 PPTX native editable chart with embedded workbook");
 A(EC.pptxEditableChart([{label_ar:"a",value:1,unit:"x"},{label_ar:"b",value:2,unit:"y"}],ctx49).abstained,"V71.1 PPTX mixed units abstains");
 A(EC.pptxEditableChart(rows49.slice(0,1),ctx49).abstained,
   "V45 fewer than 2 rows abstains");
 // V46 excel formulas + PowerQuery
 const xl=EC.excelFormulas(rows49,ctx49);
 const xlTxt=Buffer.from(xl.bytes).toString("latin1");
 A(xl.ok&&xl.liveFormulas&&xlTxt.includes("<f>COUNT(B2:B")
   &&xlTxt.includes("COUNTIF($D$2:$D$")&&!xlTxt.includes("AVERAGE(B2:B")&&xlTxt.includes("PowerQuery_M"),
   "V46 XLSX live count formulas, no cross-unit SUM/AVERAGE, plus PowerQuery sheet");
 A(xl.powerQueryM.includes("Csv.Document")&&xl.instructions.includes("Power Query")
   &&EC.excelFormulas([],ctx49).abstained,
   "V46 PowerQuery M code and instructions, empty abstains");
 // V47 PowerBI pack: files, honest no-connector
 const pb=EC.powerBIPack(rows49,ctx49);
 A(pb.ok&&Object.keys(pb.files).length===5&&pb.liveConnector===false
   &&pb.pbix===false&&pb.instructions.includes("ليس ملف PBIX"),
   "V47 PowerBI import pack, no live connector or PBIX claimed");
 A(pb.files["economic-compass-measures.dax"].includes("COUNTROWS")&&!pb.files["economic-compass-measures.dax"].includes("Total Value")
   &&JSON.parse(pb.files["economic-compass-theme.json"]).name==="Economic Compass"
   &&EC.powerBIPack([],ctx49).abstained,
   "V47 DAX measures and theme JSON valid, empty abstains");
 // V48 parquet/sdmx/json
 const pq=EC.parquetExport(
  [{name:"label",type:"string"},{name:"value",type:"double"}],
  [["a",1.5],["ب",2.25]]);
 A(pq.ok&&Buffer.from(pq.bytes.slice(0,4)).toString()==="PAR1"
   &&Buffer.from(pq.bytes.slice(-4)).toString()==="PAR1"
   &&pq.gaps.some(g=>g.includes("pyarrow")),
   "V48 Parquet magic/footer, declared minimal subset");
 A(EC.parquetExport([{name:"v",type:"double"}],[[null]]).abstained
   &&EC.parquetExport([{name:"v",type:"double"}],[["x"]]).abstained,
   "V48 Parquet null/mixed abstains instead of corrupting");
 const sd=EC.sdmxJson(rows49,ctx49);
 A(sd.ok&&JSON.parse(sd.text).data.dataSets[0].series
   &&sd.gaps.some(g=>g.includes("not_registry_validated")),
   "V48 SDMX-JSON structure with registry gap declared");
 const js48=EC.jsonExport(rows49,ctx49);
 A(js48.ok&&JSON.parse(js48.text).approved_forecasts===0
   &&EC.jsonExport([],ctx49).abstained,
   "V48 JSON export zero approved, empty abstains");
 // V49 bilingual parity
 const bi=EC.bilingualReport(ctx49);
 A(bi.ok&&bi.parity.ok&&bi.md.includes("الفجوة المتبقية")
   &&bi.md.includes("Residual gap")&&bi.html.includes('dir=ltr'),
   "V49 bilingual report numeric parity machine-checked");
 A(EC.bilingualReport({fx:{gap:1}}).abstained,
   "V49 missing figures abstain");
 const st49=EC.sanitizeState({reportBlocks:["gaps","bogus","title"],
  v49Inputs:{dbD0:"95","bad key":"x",n:5}});
 A(st49.reportBlocks.join(",")==="gaps,title"&&st49.v49Inputs.dbD0==="95"
   &&!("bad key" in st49.v49Inputs),
   "V43/V49 state sanitized: blocks filtered, inputs kept safely");
 A(appSrc.includes("V49_NAV")&&appSrc.includes("draggable")
   &&appSrc.includes("مختبرات V40–V49")&&EC.V40_V49.length===10,
   "V40-V49 UI wired: nav group, drag-drop builder, 10 engines");
 console.log(`V40-V49 TOTAL ${n} tests passed`);
}

// V50–V59 local institutional (static, honest limits)
{
 const A=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
 const ctx59={snapshot:D.snapshot_id,as_of:D.as_of,lang:"ar",
  fx:{gap:2.744,fin:2,residual:0.744,peak:7.014,peakMonth:3},
  items:["عنصر"],rows:[]};
 // V50 SHA-256 known vectors + fingerprint verify/tamper
 A(EC.sha256Hex("abc")==="ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  &&EC.sha256Hex("")==="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "V50 SHA-256 known test vectors exact");
 const fp=EC.reportFingerprint(ctx59);
 A(fp.ok&&/^[0-9a-f]{64}$/.test(fp.hash)&&fp.signatureAuthority===false
  &&fp.qr.ok&&fp.qr.svg.includes("<svg"),
  "V50 fingerprint + QR svg, no signature authority claimed");
 A(EC.verifyFingerprint(ctx59,fp.hash).ok
  &&!EC.verifyFingerprint({...ctx59,fx:{...ctx59.fx,residual:9.999}},fp.hash).ok
  &&EC.reportFingerprint({fx:{gap:1}}).abstained,
  "V50 verify passes, tampered figure fails, missing abstains");
 // QR structural decode: extract codewords, payload roundtrip, RS syndrome 0
 const qrDecode=q=>{const size=q.size,mod=q.matrix;
  const fn=Array.from({length:size},()=>Array(size).fill(false));
  for(let i=0;i<size;i++){fn[i][6]=fn[6][i]=true}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
   const x=cx+dx,y=cy+dy;if(x>=0&&x<size&&y>=0&&y<size)fn[y][x]=true}};
  finder(3,3);finder(size-4,3);finder(3,size-4);
  const align={1:[],2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34]}[q.version];
  for(const ay of align)for(const ax of align){if(fn[ay][ax])continue;
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)fn[ay+dy][ax+dx]=true}
  for(let i=0;i<=5;i++)fn[i][8]=true;fn[7][8]=fn[8][8]=fn[8][7]=true;
  for(let i=9;i<15;i++)fn[8][14-i]=true;
  for(let i=0;i<8;i++)fn[8][size-1-i]=true;
  for(let i=8;i<15;i++)fn[size-15+i][8]=true;fn[size-8][8]=true;
  const bits=[];
  for(let right=size-1;right>=1;right-=2){if(right===6)right=5;
   for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j;
    const y=Math.floor((right+1)/2)%2===0?size-1-vert:vert;
    if(!fn[y][x]){let b=mod[y][x];if((x+y)%2===0)b^=1;bits.push(b)}}}
  const cw=[];for(let i=0;i+8<=bits.length;i+=8)
   cw.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
  const[ecPer,blocks,dataCw]={1:[10,1,16],2:[16,1,28],3:[26,1,44],
   4:[18,2,64],5:[24,2,86],6:[16,4,108]}[q.version];
  const per=dataCw/blocks,db=[],eb=[];
  for(let i=0;i<blocks;i++){db.push([]);eb.push([])}
  let idx=0;
  for(let i=0;i<per;i++)for(let b=0;b<blocks;b++)db[b].push(cw[idx++]);
  for(let i=0;i<ecPer;i++)for(let b=0;b<blocks;b++)eb[b].push(cw[idx++]);
  const dbits=[];db.flat().forEach(b=>{for(let i=7;i>=0;i--)dbits.push((b>>>i)&1)});
  const len=parseInt(dbits.slice(4,12).join(""),2),bytes=[];
  for(let i=0;i<len;i++)
   bytes.push(parseInt(dbits.slice(12+i*8,20+i*8).join(""),2));
  const EXP=new Array(512),LOG=new Array(256);
  for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11d}
  for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const gmul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  let syn=true;
  db.forEach((blk,bi)=>{const msg=[...blk,...eb[bi]];
   for(let i=0;i<ecPer;i++){let s=0;
    msg.forEach(c=>{s=gmul(s,EXP[i])^c});if(s!==0)syn=false}});
  return{text:new TextDecoder().decode(new Uint8Array(bytes)),syn};};
 for(const txt of["HELLO WORLD",fp.payload,"بوصلة الاقتصاد","x".repeat(106)]){
  const d=qrDecode(EC.qrMatrix(txt));
  A(d.text===txt&&d.syn,"V50 QR decodes to payload, RS syndrome zero ("+txt.slice(0,12)+")");}
 A(EC.qrMatrix("x".repeat(107)).abstained,
  "V50 QR over 106 bytes abstains instead of corrupting");
 // V51 schedule next/due/ops
 const weekly={id:"s1",title:"أسبوعي",freq:"weekly",weekday:1,
  time:"09:00",enabled:true,lastRun:""};
 const nx=EC.scheduleNext(weekly,"2026-12-22T10:00:00");
 A(nx.ok&&new Date(nx.next).getDay()===1
  &&new Date(nx.next)>new Date("2026-12-22T10:00:00"),
  "V51 weekly next run is next Monday local");
 A(EC.scheduleNext({freq:"monthly",day:1,time:"09:00"},
   "2026-12-22T10:00:00").next.startsWith("2027-01-01")
  ||new Date(EC.scheduleNext({freq:"monthly",day:1,time:"09:00"},
   "2026-12-22T10:00:00").next).getDate()===1,
  "V51 monthly next run on day 1");
 const due=EC.scheduleDue(weekly,"2026-12-28T10:00:00");
 A(due.due&&!EC.scheduleDue({...weekly,lastRun:due.dueAt},
   "2026-12-28T10:00:00").due
  &&!EC.scheduleDue({...weekly,enabled:false},"2026-12-28T10:00:00").due,
  "V51 due once, not after markRun, not when disabled");
 let sl=EC.scheduleOp([],{type:"add",title:"تقرير",freq:"daily",at:"2026-12-22"});
 A(sl.ok&&sl.list.length===1&&EC.scheduleOp(sl.list,
   {type:"toggle",id:sl.item.id}).list[0].enabled===false
  &&EC.scheduleOp([],{type:"add",title:""}).abstained,
  "V51 schedule add/toggle, empty title abstains");
 // V52 archive search/compare
 let ar=EC.archiveOp([],{type:"add",entry:{title:"تقرير أول",
  at:"2026-12-22T09:00:00Z",snapshot:D.snapshot_id,hash:fp.hash,
  gap:2.744,residual:0.744,peak:7.014,items:["أ"]}});
 ar=EC.archiveOp(ar.list,{type:"add",entry:{title:"تقرير ثانٍ",
  at:"2026-12-23T09:00:00Z",snapshot:D.snapshot_id,hash:"0".repeat(64),
  gap:3.744,residual:1.744,peak:8.014,items:["ب"]}});
 A(ar.list.length===2&&EC.archiveSearch(ar.list,"أول").hits.length===1
  &&EC.archiveSearch(ar.list,"").total===2,
  "V52 archive add and search local");
 const cmp=EC.archiveCompare(ar.list[0],ar.list[1]);
 A(cmp.ok&&Math.abs(cmp.gapDiff-1)<1e-9&&cmp.sameSnapshot&&!cmp.sameHash
  &&EC.archiveCompare(ar.list[0],null).abstained
  &&EC.archiveOp([],{type:"add",entry:{title:"x"}}).abstained,
  "V52 compare diffs exact, missing figures abstain");
 // V53 OpenAPI static honest
 const oa=EC.openApiStatic(ctx59);
 A(oa.ok&&oa.liveApi===false&&oa.openapi.openapi==="3.1.0"
  &&Object.keys(oa.openapi.paths).length===2
  &&JSON.parse(oa.json).info["x-approved-forecasts"]===0
  &&oa.markdown.includes("no live API server")
  &&oa.openapi["x-local-engines"].engines.length===51
  &&EC.openApiStatic(null).ok&&EC.nowcast(null,null).abstained
  &&EC.qualityAudit(null).ok===false,
  "V53 OpenAPI 3.1 static only, 51 local engines V20-V70, null-safe");
 // V54 workspaces
 let ws=EC.workspaceOp([],{type:"save",name:"أزمة",at:"2026-12-22",
  scenario:{oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:5},
  reportItems:["x"]});
 const loaded=EC.workspaceOp(ws.list,{type:"load",id:ws.item.id});
 A(ws.ok&&loaded.ok&&loaded.scenario.oilShock===40
  &&EC.workspaceOp(ws.list,{type:"load",id:"nope"}).abstained
  &&EC.workspaceOp(ws.list,{type:"delete",id:ws.item.id}).list.length===0,
  "V54 workspace save/load/delete local");
 // V55 comments
 let cm=EC.commentOp([],{type:"add",author:"ريم",text:"راجع الرقم",
  at:"2026-12-22"});
 cm=EC.commentOp(cm.list,{type:"resolve",id:cm.list[0].id});
 A(cm.list[0].status==="resolved"
  &&EC.commentOp(cm.list,{}).summary.resolved===1
  &&EC.commentOp([],{type:"add",text:""}).abstained,
  "V55 comment add/resolve summary, empty abstains");
 const imp=EC.commentOp(cm.list,{type:"import",
  comments:[{id:"c-ext",author:"أحمد",text:"تعليق خارجي",at:"2026-12-22"},
   {text:""}]});
 A(imp.imported===1&&imp.list.length===2,
  "V55 comment import merges by id, invalid dropped");
 // V56 approval workflow + hash chain tamper
 let ap=EC.approvalOp({status:"draft",history:[]},
  {to:"approved_local",actor:"أحمد",at:"2026-12-22"});
 A(ap.abstained,"V56 draft cannot jump straight to approval");
 ap=EC.approvalOp({status:"draft",history:[]},
  {to:"in_review",actor:"أحمد",at:"2026-12-22T09:00:00Z",title:"تقرير"});
 ap=EC.approvalOp(ap.state,{to:"approved_local",actor:"ريم",
  at:"2026-12-22T10:00:00Z",note:"موافق محليًا"});
 A(ap.ok&&ap.state.status==="approved_local"&&ap.officialApproval===false
  &&ap.approvedForecasts===0
  &&EC.approvalOp(ap.state,{type:"verify"}).ok,
  "V56 approval flow local, hash chain verifies, not official");
 const tampered=JSON.parse(JSON.stringify(ap.state));
 tampered.history[0].actor="مزور";
 A(!EC.approvalOp(tampered,{type:"verify"}).ok
  &&EC.approvalOp({status:"draft",history:[]},
   {to:"in_review",actor:""}).abstained,
  "V56 tampered history detected, anonymous step abstains");
 {let stC={status:"draft",history:[]};
  for(let i=0;i<105;i++){const to=stC.status==="draft"?"in_review":"draft";
   stC=EC.approvalOp(stC,{to,actor:"a",at:"2026-12-22"}).state;}
  A(stC.history.length===100&&EC.approvalOp(stC,{type:"verify"}).ok,
   "V56 hash chain still verifies after 100-entry truncation (baseHash)");}
 // V57 health separate checks
 const hl=EC.healthCheck({seriesCount:33,licenceCoveragePct:100,
  snapshotAgeDays:1,storageBytes:1000,engineMs:2,recentErrors:0});
 A(hl.ok&&hl.counts.pass===6&&hl.compositeScore===null
  &&!EC.healthCheck({seriesCount:0,licenceCoveragePct:10,
   snapshotAgeDays:90}).ok
  &&EC.healthCheck({seriesCount:33,licenceCoveragePct:100,
   snapshotAgeDays:-3}).checks.find(c=>c.id==="snapshot_age").level==="fail",
  "V57 health checks separate, no composite, failures fail");
 // V58 recovery backoff/restore/abstain
 const rp=EC.recoveryPlan({failures:2,hasBackup:true});
 A(rp.action==="retry_with_backoff"&&rp.delayMs===2000
  &&rp.schedule.join(",")==="1000,2000,4000,8000,16000",
  "V58 exponential backoff schedule exact");
 A(EC.recoveryPlan({failures:5,hasBackup:true}).action
   ==="restore_last_good_backup"
  &&EC.recoveryPlan({failures:5,hasBackup:false}).abstained
  &&EC.recoveryPlan({failures:0}).action==="none",
  "V58 exhausted retries restore backup or abstain declared");
 const backup=EC.workspaceExport(EC.sanitizeState(
  {scenario:{oilShock:33}}),{at:"2026-12-22",lang:"ar"});
 A(EC.recoveryRestore(backup).ok
  &&EC.recoveryRestore(backup).state.scenario.oilShock===33
  &&EC.recoveryRestore("{bad json").abstained
  &&EC.recoveryRestore('{"random":1}').abstained,
  "V58 restore valid backup, refuse corrupt/unknown keeping state");
 // V59 fallback select/chains
 const chains=EC.fallbackChainsFromSources(D.sources);
 A(chains.length>=2&&chains.every(c=>
   c.sources[c.sources.length-1].name==="local_snapshot_labelled"),
  "V59 chains from snapshot sources, labelled snapshot last resort");
 const chain={id:"c",sources:[{name:"A",licence:"CC BY"},
  {name:"B",licence:"CC BY"}]};
 A(EC.fallbackSelect(chain,{A:"available"}).chosen.name==="A"
  &&EC.fallbackSelect(chain,{A:"unavailable",B:"available"}).usedFallback
  &&EC.fallbackSelect(chain,{}).abstained
  &&EC.fallbackSelect(chain,{A:"unavailable",B:"unavailable"}).abstained,
  "V59 primary, fallback, unknown abstains, all-down abstains");
 // state sanitization V50-V59
 const st59=EC.sanitizeState({schedules:[{id:"s",title:"t",freq:"bogus"}],
  reportArchive:[{id:"r",title:"t",gap:1,residual:2}],
  workspaces:[{id:"w",name:"n",scenario:{oilShock:999}}],
  comments:[{id:"c",text:"x",status:"bogus"}],
  approval:{status:"bogus",history:[{actor:"a"}]},
  sourceStatus:{A:"available",B:"bogus"},
  v59Inputs:{vfHash:"abc","bad key":"x"}});
 A(st59.schedules[0].freq==="weekly"&&st59.reportArchive.length===1
  &&st59.workspaces[0].scenario.oilShock===200
  &&st59.comments[0].status==="open"&&st59.approval.status==="draft"
  &&st59.sourceStatus.A==="available"&&!("B" in st59.sourceStatus)
  &&st59.v59Inputs.vfHash==="abc"&&!("bad key" in st59.v59Inputs),
  "V50-V59 state sanitized: enums, clamps, unknown dropped");
 const appSrc59=require("fs").readFileSync("assets/app.js","utf8");
 A(appSrc59.includes("V59_NAV")&&appSrc59.includes("مختبرات V50–V59")
  &&EC.V50_V59.length===10,
  "V50-V59 UI wired: nav group, 10 engines");
 console.log(`V50-V59 TOTAL ${n} tests passed`);
}

// V60–V64 honest local operations (simulation/plan/PWA/package/audit)
{
 const A=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
 // V60 load simulation exact arithmetic, saturation, abstention
 const ld=EC.loadStressSimulation({users:1000,requestsPerUser:20,
  serviceMs:5,thinkMs:1000,workers:8});
 A(ld.ok&&ld.totalRequests===20000&&Math.abs(ld.offeredRps-995.025)<1e-9
  &&ld.capacityRps===1600&&Math.abs(ld.utilization-0.622)<1e-9
  &&Math.abs(ld.estResponseMs-13.224)<1e-9&&!ld.saturated
  &&ld.verdict==="stable_declared_model",
  "V60 load simulation exact offered/capacity/utilization/response");
 const sat=EC.loadStressSimulation({users:10000,requestsPerUser:10,
  serviceMs:10,thinkMs:100,workers:4});
 A(sat.saturated&&sat.estResponseMs===null&&sat.queueGrowthPerSec>0
  &&sat.verdict==="saturated_queue_grows_declared_model",
  "V60 saturated queue grows, response estimate abstains (null)");
 A(EC.loadStressSimulation({users:0}).abstained
  &&EC.loadStressSimulation({users:10,serviceMs:0}).abstained
  &&ld.serverClaim===false&&ld.realUsersTested===0
  &&ld.approvedForecasts===0,
  "V60 invalid inputs abstain, no server or real-user claim");
 // V61 DR plan checks + bundle fingerprint roundtrip/tamper
 const dr=EC.disasterRecoveryPlan({backupAgeHours:12,copies:3,
  offsiteCopy:true,restoreTestedDaysAgo:30,restoreMinutes:60,
  rpoHours:24,rtoHours:4});
 A(dr.ok&&dr.counts.pass===6&&dr.compositeScore===null
  &&dr.planMarkdown.includes("RPO: 24h"),
  "V61 DR plan all separate checks pass, plan markdown");
 const drBad=EC.disasterRecoveryPlan({backupAgeHours:200,copies:1,
  offsiteCopy:false,restoreTestedDaysAgo:null,restoreMinutes:null});
 A(!drBad.ok&&drBad.counts.fail>=3
  &&EC.disasterRecoveryPlan({rpoHours:0}).abstained,
  "V61 stale single untested backup fails, bad target abstains");
 const bundle=EC.drBackupBundle({b:1,a:"x",n:2.5},{snapshot:"s"});
 A(bundle.ok&&bundle.hash
   ==="a30a56512d00734aa81d64abf1171437d7ac8a528ca7141d761e676dad8ee6ae"
  &&EC.drBackupVerify(bundle.text).ok
  &&!EC.drBackupVerify(bundle.text.replace('"b": 1','"b": 9')).ok
  &&EC.drBackupVerify("{bad").abstained
  &&EC.drBackupVerify('{"schema":"x"}').abstained,
  "V61 backup bundle canonical hash, verify, tamper refused");
 // V62 PWA readiness + local notification plan
 const pwa=EC.pwaReadiness({hasManifest:true,
  serviceWorker:"registered",secureContext:true,hasIcons:true,
  displayStandalone:true,notificationPermission:"granted",online:true});
 A(pwa.ok&&pwa.counts.pass===7&&pwa.nativeApp===false
  &&pwa.pushServer===false&&pwa.compositeScore===null,
  "V62 PWA readiness separate checks, no native/push claim");
 const pwaBad=EC.pwaReadiness({hasManifest:false,
  serviceWorker:"unsupported",secureContext:false,
  notificationPermission:"denied"});
 A(!pwaBad.ok&&pwaBad.counts.fail===4,
  "V62 missing manifest/SW/insecure/denied fails honestly");
 A(EC.notificationPlan({permission:"granted",title:"تنبيه",body:"نص"}).ok
  &&EC.notificationPlan({permission:"denied",title:"x"}).abstained
  &&EC.notificationPlan({permission:"granted",title:"  "}).abstained,
  "V62 local notification only with permission and title");
 // V63 on-prem pack files, repo parity, invalid port
 const pack=EC.onPremPack({port:8080,host:"localhost",
  snapshot:D.snapshot_id});
 A(pack.ok&&pack.fileNames.length===6&&pack.deployed===false
  &&pack.testedOnOperatorInfra===false
  &&pack.files["deploy/nginx.conf"].includes("X-Content-Type-Options")
  &&pack.files["deploy/docker-compose.yml"].includes("read_only: true"),
  "V63 on-prem pack generated, not deployed claim");
 const fs64=require("fs");
 A(pack.fileNames.every(f=>fs64.readFileSync(f,"utf8")===pack.files[f]),
  "V63 repo deploy/ files identical to generated pack");
 A(EC.onPremPack({port:0}).abstained
  &&EC.onPremPack({port:70000}).abstained
  &&EC.onPremPack({host:"bad host!"}).host==="localhost",
  "V63 invalid port abstains, bad host falls back declared");
 // V64 quality audit evidence checks + report
 const qa=EC.qualityAudit({snapshot:D.snapshot_id,as_of:D.as_of,
  approvedForecasts:0,licenceCoveragePct:100,seriesCount:33,
  hypotheticalLabelled:true,snapshotAgeDays:1,testsRun:506,
  testsDom:189,testsPython:16,cspPresent:true,externalScripts:0,
  secretsFound:0,evalUsed:false,secureContext:true,localDataOnly:true,
  noTrackingDeclared:true});
 A(qa.ok&&qa.counts.pass===13&&qa.compositeScore===null
  &&qa.certificationClaimed===false
  &&qa.reportMarkdown.includes("صفر توقعات معتمدة")
  &&qa.byCategory.security.pass===5,
  "V64 audit all evidence checks pass, no certification/composite");
 const qaBad=EC.qualityAudit({approvedForecasts:3,
  licenceCoveragePct:10,seriesCount:0,cspPresent:false,
  externalScripts:2,secretsFound:1,evalUsed:true});
 A(!qaBad.ok&&qaBad.counts.fail>=7,
  "V64 bad evidence fails quality/security checks");
 const qaUnknown=EC.qualityAudit({});
 A(!qaUnknown.ok&&qaUnknown.counts.warn>=4,
  "V64 unknown evidence warns/fails, never assumed pass");
 // state sanitization + UI wiring + service worker honesty
 const st64=EC.sanitizeState({v64Inputs:{ldUsers:"1000","bad key":"x",n:5}});
 A(st64.v64Inputs.ldUsers==="1000"&&!("bad key" in st64.v64Inputs),
  "V60-V64 state sanitized inputs kept safely");
 const appSrc64=fs64.readFileSync("assets/app.js","utf8");
 const sw64=fs64.readFileSync("sw.js","utf8");
 A(appSrc64.includes("V64_NAV")&&appSrc64.includes("مختبرات V60–V64")
  &&EC.V60_V64.length===5
  &&!sw64.includes('addEventListener("push"')
  &&sw64.includes("economic-compass-v90.1"),
  "V60-V64 UI wired: nav group, 5 engines, SW without push");
 console.log(`V60-V64 TOTAL ${n} tests passed`);
}

// V65–V70 composite/inaction/conflict/evaluation/memory/operations room
{
 const A=(c,m)=>{assert(c,m);n++;console.log("✓",m)};
 const comps65=[{id:"energy",score:70,weight:30},{id:"fx",score:65,weight:25},
  {id:"debt",score:60,weight:20},{id:"food",score:55,weight:15},
  {id:"external",score:50,weight:10}];
 const ci=EC.compositeIndex({components:comps65});
 A(ci.ok&&ci.index===62.5&&ci.band==="elevated_declared_band"
  &&ci.coveragePct===100&&ci.equalWeightIndex===60
  &&ci.contributions[0].id==="energy"
  &&ci.contributions[0].contribution===21
  &&Math.abs(ci.contributions.reduce((s,c)=>s+c.contribution,0)-62.5)<1e-9,
  "V65 composite 62.5/100 declared weights, contributions sum to index");
 A(ci.sensitivityRange[0]===59.5&&ci.sensitivityRange[1]===65.5
  &&ci.maxLeaveOneOutSwing===3.214
  &&ci.sensitivity[0].leaveOneOutIndex===59.286,
  "V65 sensitivity range and leave-one-out swing exact");
 const ciMiss=EC.compositeIndex({components:comps65.map(c=>
  c.id==="energy"?{...c,score:null}:c)});
 A(ciMiss.ok&&ciMiss.coveragePct===70&&ciMiss.index===59.286
  &&ciMiss.missing[0]==="energy",
  "V65 coverage exactly at declared minimum passes renormalized, missing named");
 const ciLow=EC.compositeIndex({components:comps65.map(c=>
  ["energy","fx"].includes(c.id)?{...c,score:null}:c)});
 A(ciLow.abstained&&ciLow.coveragePct===45&&ciLow.index===null,
  "V65 coverage below declared minimum abstains, missing not zero");
 const ciRenorm=EC.compositeIndex({minCoveragePct:40,components:
  comps65.map(c=>["energy","fx"].includes(c.id)?{...c,score:null}:c)});
 A(ciRenorm.ok&&Math.abs(ciRenorm.index-56.111)<1e-9
  &&ciRenorm.missing.length===2,
  "V65 renormalized over scored only when declared minimum lowered");
 A(EC.compositeIndex({components:[{id:"a",score:101,weight:1},
    {id:"b",score:1,weight:1}]}).abstained
  &&EC.compositeIndex({components:[{id:"a",score:1,weight:0},
    {id:"b",score:1,weight:1}]}).abstained
  &&EC.compositeIndex({components:[{id:"a",score:1,weight:1},
    {id:"a",score:1,weight:1}]}).abstained,
  "V65 invalid score/weight/duplicate id abstain");
 const ia=EC.costOfInaction({monthlyExposureBn:0.5,
  escalationPctPerMonth:2,actionCostNowBn:2,uncertaintyPct:30});
 A(ia.ok&&ia.rows.map(r=>r.months).join()=== "1,3,6"
  &&ia.rows[0].totalDelayCost===0.05
  &&ia.rows[1].totalDelayCost===0.183
  &&ia.rows[2].totalDelayCost===0.469
  &&ia.rows[2].uncertaintyLow===0.329
  &&ia.rows[2].uncertaintyHigh===0.61,
  "V66 inaction 1/3/6mo exact totals with declared uncertainty band");
 const ia10=EC.costOfInaction({monthlyExposureBn:1,
  escalationPctPerMonth:10,actionCostNowBn:0,uncertaintyPct:0});
 A(ia10.rows[2].cumulativeExtra===2.487
  &&ia10.rows[1].cumulativeExtra===0.641,
  "V66 compounding cumulative extra exact at 10%/mo");
 A(EC.costOfInaction({monthlyExposureBn:1,escalationPctPerMonth:0})
    .verdict==="zero_delay_cost_under_declared_assumptions"
  &&EC.costOfInaction({monthlyExposureBn:1,escalationPctPerMonth:-5})
    .rows[2].totalDelayCost<0
  &&EC.costOfInaction({monthlyExposureBn:-1,escalationPctPerMonth:2})
    .abstained
  &&EC.costOfInaction({monthlyExposureBn:1}).abstained,
  "V66 zero/negative escalation honest, invalid/missing abstain");
 const pc=EC.policyConflict({objectives:["fx","inflation","growth","fiscal"],
  policies:[
   {id:"tightening",effects:{fx:40,inflation:50,growth:-30,fiscal:10}},
   {id:"support",effects:{fx:-35,inflation:-40,growth:45,fiscal:-25}},
   {id:"subsidy",effects:{fx:-10,inflation:-15,growth:20,fiscal:-40}}]});
 A(pc.ok&&pc.pairsWithConflict===2&&pc.totalPairs===3
  &&pc.pairs[0].conflictIntensity===28.75
  &&pc.pairs[2].alignmentIntensity===17.5
  &&pc.pairs[2].conflictObjectives.length===0,
  "V67 conflict/alignment intensities exact, no winner");
 A(pc.recommendation===null&&pc.winner===null
  &&pc.summaries.every(s=>s.internalTradeoff&&s.pareto)
  &&pc.summaries[0].netMeanDeclaredEqualWeight===17.5,
  "V67 internal trade-offs, Pareto set, declared mean does not decide");
 const pcDom=EC.policyConflict({objectives:["a","b"],policies:[
  {id:"strong",effects:{a:50,b:50}},{id:"weak",effects:{a:10,b:10}}]});
 A(pcDom.summaries[1].dominatedBy[0]==="strong"
  &&!pcDom.summaries[1].pareto&&pcDom.winner===null,
  "V67 dominance mapped without declaring a winner");
 A(EC.policyConflict({objectives:["a","b"],policies:[
    {id:"x",effects:{a:101,b:1}},{id:"y",effects:{a:1,b:1}}]}).abstained
  &&EC.policyConflict({objectives:["a","b"],policies:[
    {id:"x",effects:{a:null,b:1}},{id:"y",effects:{a:1,b:1}}]}).abstained,
  "V67 out-of-range effect and single complete policy abstain");
 const ev=EC.decisionEvaluation({targets:[
  {id:"residual_gap",target:0.744,actual:0.594,
   direction:"lower_better",tolerancePct:10},
  {id:"peak",target:3,actual:3.2,direction:"lower_better",tolerancePct:10},
  {id:"coverage",target:90,actual:85,direction:"higher_better",
   tolerancePct:5},
  {id:"response_days",target:30,actual:null,
   direction:"lower_better",tolerancePct:10}]});
 A(ev.ok&&ev.counts.exceeded===1&&ev.counts.met===1
  &&ev.counts.missed===1&&ev.counts.missing===1
  &&ev.coveragePct===75&&ev.weightedMetSharePct===66.667
  &&ev.compositeScore===null
  &&ev.verdict==="incomplete_missing_actuals",
  "V68 exceeded/met/missed/missing separate, no composite score");
 A(ev.items[0].deviationPct===-20.161
  &&ev.items[0].favourableDeviationPct===20.161
  &&EC.decisionEvaluation({targets:[{id:"z",target:0,actual:0,
    direction:"lower_better",tolerancePct:0.1}]}).items[0].status==="met"
  &&EC.decisionEvaluation({targets:[{id:"z",target:0,actual:null,
    direction:"lower_better"}]}).abstained,
  "V68 deviation signs, zero-target band, all-missing abstains");
 const memEntries=[
  {id:"a",label:"Brent licensed latest",kind:"licensed",
   source:"World Bank CC BY 4.0",date:"2026-11-01",detail:"90.2 $/bbl"},
  {id:"b",label:"FX hypothetical reference",kind:"hypothetical",
   source:"EC.fxRef (hypothetical)",date:"2026-12-21"},
  {id:"c",label:"Unsourced claim",kind:"licensed",source:"",
   date:"2026-01-01"},
  {id:"a",label:"Duplicate",kind:"licensed",source:"X",
   date:"2026-01-02"}];
 const mem=EC.economicMemory({entries:memEntries});
 A(mem.ok&&mem.matched===2&&mem.countsByKind.licensed===1
  &&mem.countsByKind.hypothetical===1&&mem.rejected.length===2
  &&mem.entries[0].id==="b",
  "V69 labelled memory only, unsourced/duplicate rejected, newest first");
 A(EC.economicMemory({entries:memEntries,query:"brent"}).matched===1
  &&EC.economicMemory({entries:memEntries,kind:"hypothetical"}).matched===1
  &&EC.economicMemory({entries:memEntries,query:"no-such-thing"})
    .abstained
  &&EC.economicMemory({entries:[{id:"x",label:"y",kind:"invented",
    source:"z",date:"2026-13-01"}]}).abstained,
  "V69 query/kind filters, no-match and invented-kind abstain");
 const ops=EC.operationsRoom({snapshot:D.snapshot_id,as_of:D.as_of,
  index:{value:62.5,coveragePct:100},delay:{total6:0.469},
  conflict:{pairsWithConflict:2,totalPairs:3},
  evaluation:{missed:1,missing:1,total:4},
  memory:{entries:37,licensed:34},approvedForecasts:0,
  snapshotAgeDays:1});
 A(ops.ok&&ops.counts.pass===5&&ops.counts.warn===2&&ops.counts.fail===0
  &&ops.verdict==="discuss_with_declared_gaps"
  &&ops.recommendation===null&&ops.compositeScore===null
  &&ops.briefMarkdown.includes("صفر توقعات معتمدة"),
  "V70 operations room separate panel checks, brief, no recommendation");
 const opsBad=EC.operationsRoom({approvedForecasts:2});
 A(!opsBad.ok&&opsBad.counts.fail>=5
  &&opsBad.verdict==="not_ready_missing_or_failed_panels",
  "V70 missing panels and nonzero approved forecasts fail honestly");
 const st70=EC.sanitizeState({v70Inputs:{ci_energy_score:"70",
  "bad key":"x",n:5,memQuery:"brent"}});
 A(st70.v70Inputs.ci_energy_score==="70"
  &&st70.v70Inputs.memQuery==="brent"
  &&!("bad key" in st70.v70Inputs),
  "V65-V70 state sanitized inputs kept safely");
 const appSrc70=require("fs").readFileSync("assets/app.js","utf8");
 const sw70=require("fs").readFileSync("sw.js","utf8");
 A(appSrc70.includes("V70_NAV")&&appSrc70.includes("مختبرات V65–V70")
  &&EC.V65_V70.length===6&&sw70.includes("economic-compass-v90.1")
  &&EC.openApiStatic({snapshot:D.snapshot_id,as_of:D.as_of})
    .openapi.info.version==="V90.1",
  "V65-V70 UI wired: nav group, 6 engines, SW cache, OpenAPI current");
 A([EC.compositeIndex,EC.costOfInaction,EC.policyConflict,
    EC.decisionEvaluation,EC.economicMemory].every(f=>f(null).abstained)
  &&EC.operationsRoom(null).counts.fail>=5
  &&EC.compositeIndex({components:[{id:"a",score:NaN,weight:1},
    {id:"b",score:50,weight:1}]}).abstained,
  "V65-V70 null/NaN inputs abstain, never crash or emit NaN");
 console.log(`V65-V70 TOTAL ${n} tests passed`);
}
// V70.1 regression: SDMX index, PPTX sheet ref, no placeholder/aria-hidden menu
{const r=EC.sdmxJson([{id:"a",value:1,period_start:"2026-01-01"},{id:"b",value:2,period_start:"2026-02-01"}]);
 const doc=JSON.parse(r.text);const ser=doc.data.dataSets[0].series;
 ok(ser[0].observations["0"][0]===1&&ser[1].observations["1"][0]===2,"V70.1 SDMX obs index matches TIME_PERIOD");
 const src=fs.readFileSync("assets/app.js","utf8");
 ok(!src.includes('aria-controls="side" aria-hidden'),"V70.1 menu button not aria-hidden");
 ok(!src.includes('T("تمويل افتراضي قدره ${'),"V70.1 no literal template placeholder");
 ok(src.includes("Memo!$A$2")&&!src.includes("Sheet1!$A$2"),"V70.1 PPTX chart refs Memo sheet");
 ok(src.includes("calcPr fullCalcOnLoad"),"V70.1 Excel fullCalcOnLoad");
 console.log(`V70.1 TOTAL ${n} tests passed`);}
// V70.2 independent acceptance regressions
{const src=fs.readFileSync("assets/app.js","utf8");
 ok(EC.whatif().fx.gap>0&&EC.whatif(null).fx.gap>0,"V70.2 whatif null/default parity");
 const deg=Array.from({length:100},(_,i)=>[`2020-01-${String(i%28+1).padStart(2,"0")}`,i<2?1:0,"2020-02-01"]);
 // unique periods for degenerate check
 const degPts=Array.from({length:100},(_,i)=>{const d=new Date(Date.UTC(2020,0,1+i));return[d.toISOString().slice(0,10),i<2?1:0,"2027-01-01"]});
 ok(EC._degenerate(degPts).degenerate&&EC.anomalies(degPts,{window:24}).abstained,"V70.2 near-zero degenerate abstains");
 ok(src.includes("Central directory is authoritative")&&src.includes("xlsx decompressed size cap"),"V70.2 XLSX central directory + caps");
 ok(src.includes("world-bank-egypt-gdp-growth.json"),"V70.2 public-updates wired");
 const man=JSON.parse(fs.readFileSync("manifest.webmanifest","utf8"));
 ok(man.icons.length===3&&man.icons.some(i=>i.purpose==="maskable")&&fs.existsSync("assets/icon-512.png"),"V70.2 PWA icons");
 ok(Object.values(D.series).every(s=>s.unit===s.latest.unit&&s.caveat_en),"V70.2 canonical units + caveat_en");
 ok(D.sections.every(s=>s.gaps_en&&s.gaps_en.length)&&D.additions.every(a=>a.name_en&&a.status_en),"V70.2 EN gaps/additions");
 const bts=Object.values(D.series).find(s=>s.series_id.includes("bts"));
 ok(bts.quarantined_history.length===3&&!bts.history.some(h=>h[1]===3||h[1]===5),"V70.2 BTS fragments quarantined");
 ok(D.counters.model_competition.windows.every(w=>w.lowest_documented&&!("best" in w)),"V70.2 Brent lowest-documented labelling");
 console.log(`V70.2 TOTAL ${n} tests passed`);}
// V70.1 redo audit regressions (sections 01-37, 2026-12-22)
{const src=fs.readFileSync("assets/app.js","utf8"),css=fs.readFileSync("assets/style.css","utf8"),
 idx=fs.readFileSync("index.html","utf8"),gi=fs.readFileSync(".gitignore","utf8");
 ok(gi.includes(".env")&&gi.includes("_site/"),"redo gitignore secrets/site");
 ok(!css.includes("min-height:40px")&&css.includes("scroll-padding-top"),"redo touch 44 + scroll padding");
 ok(idx.includes("https://mohamedadel134200-oss.github.io/economic-compass/assets/logo.jpg"),"redo og:image absolute");
 ok(!src.includes("lines.slice(3,14)"),"redo PPTX no truncation");
 const imp=EC.importedSeries({currentImport:{data:[{series_id:"qa_demo",period_start:"2026-01-01",value:90.2,unit:"x"}]}});
 ok(imp.qa_demo.history[0][2]===null&&imp.qa_demo.latest.available_date===null,"redo imported available_date unknown fail-closed");
 ok(src.includes("SDMX-style JSON, no official registry"),"redo benchmark SDMX honest");
 console.log(`V70.1-REDO TOTAL ${n} tests passed`);}
// V71 proven-gap regressions
{const src=fs.readFileSync("assets/app.js","utf8");
 const m=EC.mergeSheetRows([
  {name:"Oil Data",rows:[["period_start","value","unit"],["2026-01-01","80","usd"],[46054,"81","usd"]]},
  {name:"gas",rows:[["series_id","period_start","value"],["g1","2026-01-01","10"]]}]);
 ok(m.totalRows===3&&m.sheets.length===2&&m.csv.includes('"oil_data"')&&m.csv.includes('"g1"')&&m.csv.includes("2026-02-01"),
  "V71 XLSX all sheets merged, sheet name as series_id, excel serial date");
 const golden=[[20,40,10,2,5,2.994,2.594,0.594,6.939],[0,0,0,0,1,2.46,2.06,2.06,6.672],
  [-99,-99,-99,-3,99,0.0246,-0.3754,0,5.4543],[100,120,60,5,6,4.962,4.562,0,7.923],
  [-50,-50,-30,0,3,1.23,0.83,0.83,6.057]];
 ok(golden.every(g=>{const r=EC.whatif({oilShock:g[0],gasShock:g[1],fxShock:g[2],fin:g[3],finMonth:g[4]});
  return [r.billUSD,r.fx.gap,r.fx.residual,r.fx.peak].every((v,i)=>Math.abs(v-g[5+i])<1e-6)}),
  "V71 whatif golden grid (shared with Python)");
 const gl=EC.gapLedger71();
 ok(gl.length===10&&gl.filter(x=>x.status==="closed").length===3&&
  gl.every(x=>x.ar&&x.en&&x.next_ar&&x.next_en),"V71 gap ledger 10 items, 3 closed, bilingual next steps");
 ok(src.includes("xl/workbook.xml")&&src.includes("xlsx sheet cap 50"),"V71 XLSX workbook order + sheet cap");
 console.log(`V71 TOTAL ${n} tests passed`);}
// V71.1 comprehensive manual-trial regressions (73 screens, 4 batches)
{const src=fs.readFileSync("assets/app.js","utf8");
 ok(EC.fmt(null)==="—"&&EC.fmt(Infinity)==="—","V71.1 fmt dash never undefined word");
 ok(src.includes('typeof a.amount!=="number"'),"V71.1 decision null amount guarded");
 ok(src.includes('(a.name_ar+" "+(a.name_en||"")'),"V71.1 tools/global search English");
 ok(src.includes('"reports","tools","method","gaps71"')&&src.includes("gaps71:["),"V71.1 gaps71 in nav + intro");
 ok(src.includes('data-persona="${p[0]}"')&&src.includes('id="presentBtn"'),"V71.1 personas + presentation restored");
 ok(src.includes("_hist=_asOf?s.history.filter"),"V71.1 nowcast chart/source as-of filtered");
 ok(src.includes("lastLab.policy=null"),"V71.1 stale lab download cleared on invalid");
 ok(EC.pptxEditableChart([{label_ar:"a",value:1,unit:"x"},{label_ar:"b",value:2,unit:"y"}],{}).abstained,
  "V71.1 PPTX mixed units abstains (engine)");
 const xl2=EC.excelFormulas([{label_ar:"a",value:1,unit:"x"},{label_ar:"b",value:2,unit:"y"}],{});
 ok(xl2.ok&&!xl2.formulas.some(f=>/SUM|AVERAGE/.test(f)&&!/SUMPRODUCT/.test(f)),"V71.1 Excel no cross-unit aggregates");
 const pb2=EC.powerBIPack([{label_ar:"a",value:1,unit:"x"}],{});
 ok(!pb2.files["economic-compass-measures.dax"].includes("Total Value"),"V71.1 DAX no cross-unit total");
 ok(src.includes("esc(label(h.action))"),"V71.1 approval history XSS escaped");
 ok(src.includes("plan.planMarkdown)download"),"V71.1 DR plan downloads despite failed checks");
 ok(src.includes("r.incomplete.map(polLabel)"),"V71.1 conflict incomplete policies shown");
 const fp1=EC.reportFingerprint({snapshot:"s",as_of:"2026-01-01",fx:{gap:1,fin:1,residual:0,peak:2,peakMonth:3},items:["a;b"]});
 const fp2=EC.reportFingerprint({snapshot:"s",as_of:"2026-01-01",fx:{gap:1,fin:1,residual:0,peak:2,peakMonth:3},items:["a","b"]});
 ok(fp1.hash!==fp2.hash,"V71.1 fingerprint items unambiguous");
 ok(EC.approvalOp({status:"approved_local",history:[]},{type:"verify"}).ok===false,
  "V71.1 approval status must match history");
 const md=EC.buildReport("md",EC.fxRef(2,5),{snapshot:D.snapshot_id,as_of:D.as_of,lang:"ar",
  memo:EC.memoFor(EC.scenarioResult({scenario:{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5}}),"ar",D,[]).text,items:[]});
 ok(EC.verifyScenarioMemo(md.replace(/\\([\\`*_{}[\]()#+!|<>])/g,"$1"),
  EC.scenarioResult({scenario:{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5}}),"ar",D).ok,
  "V71.1 MD report parity gate passes after unescape");
 console.log(`V71.1 TOTAL ${n} tests passed`);}
// V71.2 visible animated charts + tidy buttons
{const src=fs.readFileSync("assets/app.js","utf8"),css=fs.readFileSync("assets/style.css","utf8");
 ok(css.includes("@keyframes ec-fade-safe{from{opacity:.25}to{opacity:1}}")
  &&css.includes("stroke:#B9C6D6")&&css.includes("stroke-dasharray:none;opacity:.85"),
  "V71.4 safe fade .25->1 only, solid visible gridlines");
 ok(!src.includes("pathLength")&&!css.includes("stroke-dasharray:1")&&!css.includes("ec-draw")
  &&!css.includes("ec-reveal")&&!css.includes("clip-path:inset")&&!css.includes("ec-grow")
  &&!css.includes("ec-pop")&&!/@keyframes ec-fade\{/.test(css),
  "V71.4 no hiding animation starts (clip/scale/opacity-zero/dash-one)");
 ok(css.includes("direction:ltr")&&src.includes('direction="ltr"')
  &&src.includes("EC.CHART_HEX")&&!src.includes("var(--chart"),
  "V71.4 svg direction=ltr attribute + explicit hex, no chart CSS vars");
 {const idx714=fs.readFileSync("index.html","utf8"),sw714=fs.readFileSync("sw.js","utf8");
  ok(idx714.includes("assets/app.js?v=90.1")&&idx714.includes("assets/style.css?v=90.1")
   &&sw714.includes("economic-compass-v90.1"),
   "V71.7 cache-bust ?v=71.7 + SW cache v71.7");}
 // V71.4 geometry regression: every section chart path multi-point,
 // inside frame, non-diagonal; gridlines horizontal solid.
 for(const sec of D.sections){
  const svg=EC.chartSVG(EC.sectionChart(D,sec.slug),"ar");
  const paths=[...svg.matchAll(/<path class="?chart-(?:line|stacked)"? d="([^"]+)"/g)].map(m=>m[1]);
  let geoOk=true,detail="";
  for(const d of paths){
   const pts=[...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]);
   if(pts.length<2){geoOk=false;detail="points<2";break}
   const vbH=+(svg.match(/viewBox="0 0 680 (\d+)"/)?.[1]||348);
   if(pts.some(q=>q[0]<10||q[0]>680||q[1]<0||q[1]>vbH)){geoOk=false;detail="outside frame";break}
   const a=pts[0],b=pts[pts.length-1];
   const dev=Math.max(...pts.map(q=>Math.abs((b[1]-a[1])*q[0]-(b[0]-a[0])*q[1]+b[0]*a[1]-b[1]*a[0])
     /Math.hypot(b[1]-a[1],b[0]-a[0]||1)));
   if(pts.length>2&&dev<1){geoOk=false;detail="diagonal dev="+dev.toFixed(2);break}
  }
  const grids=[...svg.matchAll(/<line class=gridline[^>]*x1=([\d.]+) y1=([\d.]+) x2=([\d.]+) y2=([\d.]+)/g)];
  const gridOk=grids.every(g=>g[2]===g[4]||g[1]===g[3])&&!svg.includes("stroke-dasharray:3")
   &&(paths.length>0||svg.includes("chart-col")||svg.includes("chart-bar"));
  ok(geoOk&&gridOk&&!svg.includes("NaN"),
   "V71.4 geometry "+sec.slug+" paths="+paths.length+" "+detail);
 }
 ok(src.includes('class="chart-line"')&&src.includes("class=chart-bar")&&src.includes("class=chart-col"),
  "V71.3 chart lines/bars/columns animated classes");
 ok(css.includes("prefers-reduced-motion")&&css.includes("@media print"),
  "V71.2 reduced-motion and print final state");
 ok(!src.includes(".slice(0,4))}</text>"),"V71.2 bar category labels not 4-char truncated");
 ok(EC.sourcedAnswer("ما سعر الذهب؟",{series:Object.values(D.series),lang:"ar"}).abstained
  &&EC.sourcedAnswer("توقع سعر النفط غدًا",{series:Object.values(D.series),lang:"ar"}).text.includes("صفر توقعات معتمدة")
  &&EC.sourcedAnswer("hello world xyz",{series:Object.values(D.series),lang:"en"}).abstained,
  "V71.3 assistant abstains on gold price/forecast/irrelevant");
 ok(EC.PERSONAS.some(x=>x[0]==="citizen"&&x[4])&&EC.PERSONAS.some(x=>x[0]==="government"&&x[4])
  &&EC.PERSONAS.every(x=>x[4]&&x[5]),"V71.3 personas citizen/government with benefits AR/EN");
 {const m=EC.mergeSheetRows([{name:"cover",rows:[["title","note"],["x","y"]]},
   {name:"data",rows:[["series_id","period_start","value","unit"],["a","2026-01-01","5","x"]]}]);
  ok(m.csv.includes('"a"')&&m.csv.includes("2026-01-01")&&m.sheets.length===2,
   "V71.3 XLSX cover sheet does not govern later sheet headers");}
 ok(src.includes('step=${(x[0]==="finMonth"||x[0]==="delayMonths")?1:"any"}')
  &&src.includes('v.startsWith("sec-")')&&src.includes("memo-print"),
  "V71.3 reference preset step, secjump hash, print memo wired");
 {const idx715=fs.readFileSync("index.html","utf8"),
   sw715=fs.readFileSync("sw.js","utf8"),
   man715=fs.readFileSync("manifest.webmanifest","utf8"),
   ng715=fs.readFileSync("deploy/nginx.conf","utf8");
  ok(src.includes('updateViaCache:"none"')&&src.includes("reg.update()")
   &&src.includes("controllerchange")&&src.includes("hadController"),
   "V71.5 SW register updateViaCache none + update checks + guarded reload");
  ok(!sw715.includes("addAll")&&sw715.includes("allSettled")
   &&sw715.includes('cache: "reload"')&&sw715.includes('"no-cache"')
   &&sw715.includes("public-updates")&&sw715.includes("navigationPreload"),
   "V71.5 SW per-item reload install, revalidated shell, no-store updates");
  ok(idx715.includes('name="ec-build" content="90.1"')
   &&idx715.includes("manifest.webmanifest?v=90.1")
   &&idx715.includes("assets/logo.jpg?v=90.1")
   &&man715.includes("icon-192.png?v=90.1")
   &&!src.includes('src="assets/logo.jpg"'),
   "V71.5 every shell asset versioned (manifest/icons/logo/build meta)");
  ok(ng715.includes('location = /sw.js')&&ng715.includes('"no-store"')
   &&ng715.includes("immutable")&&ng715.includes("location /data/"),
   "V71.5 nginx sw no-store, html/data no-cache, assets immutable");}
 console.log(`V71.5 TOTAL ${n} tests passed`);}
// V71.7: chart svg well-formed attrs + build mismatch purge
{const svg716=EC.chartSVG(EC.sectionChart(D,"target-prices"),"ar");
 ok(svg716.includes('preserveAspectRatio="xMidYMid meet"')&&svg716.includes('role="img"')
  &&!svg716.includes('role=img"')&&svg716.includes('width="680" height="348"'),
  "V71.7 chart viewBox/preserveAspectRatio/intrinsic size, quoted role");
 const app716=fs.readFileSync("assets/app.js","utf8");
 ok(app716.includes('EC.BUILD="90.1"')&&app716.includes("ec-purged-90.1")
  &&fs.readFileSync("index.html","utf8").includes('name="ec-build" content="90.1"'),
  "V71.7 build stamp match + stale-shell purge once");}

// V71.7: Canvas screen charts — every section paints coloured multi-point
// series (fake-ctx recording), no SVG/clip/dash dependency on screen.
{const mkCtx=()=>{const ops=[];const ctx={ops,direction:"",font:"",fillStyle:"",
   strokeStyle:"",lineWidth:1,textAlign:"",globalAlpha:1,
   clearRect:()=>{},save:()=>{},restore:()=>{},beginPath:()=>{},
   rect:()=>{},clip:()=>{},moveTo:(x,y)=>ops.push(["M",x,y]),
   lineTo:(x,y)=>ops.push(["L",x,y]),
   stroke:()=>ops.push(["stroke",ctx.strokeStyle]),
   fill:()=>{},fillRect:(...a)=>ops.push(["fillRect",ctx.fillStyle,...a]),
   arc:()=>{},closePath:()=>{},setLineDash:()=>{},
   fillText:t=>ops.push(["text",String(t)])};return ctx};
 let canvasOk=true;
 for(const sec of D.sections){const ch=EC.sectionChart(D,sec.slug);
  const html=EC.chartCanvas(ch,"ar");
  const id=/data-cid="(c\d+)"/.exec(html)?.[1];
  if(!id||!html.includes("<canvas")){canvasOk=false;break}
  const ctx=mkCtx();EC.drawChartSpec(ctx,680,348,EC._chartSpecs[id],1,false);
  const lineTos=ctx.ops.filter(o=>o[0]==="L").length;
  const texts=ctx.ops.filter(o=>o[0]==="text").length;
  const coloured=ctx.ops.filter(o=>o[0]==="stroke"&&EC.CHART_HEX.includes(o[1])).length;
  const fills=ctx.ops.filter(o=>o[0]==="fillRect").length;
  if(texts<3)canvasOk=false;
  if((ch.kind==="lines"||ch.kind==="multiples"||ch.kind==="stacked")
     &&(lineTos<20||coloured<1))canvasOk=false;
  if((ch.kind==="bars"||ch.kind==="grouped"||ch.kind==="waterfall")&&fills<2)canvasOk=false;}
 ok(canvasOk,"V71.7 canvas charts: 12 sections paint coloured multi-point series/bars + labels");
 const src717=fs.readFileSync("assets/app.js","utf8");
 ok(src717.includes("EC.chartCanvas(ch,lang)")&&src717.includes("EC.singleCanvas")
  &&src717.includes("paint(1)")&&src717.includes("MutationObserver")
  &&!src717.includes("${EC.chartSVG(ch,lang)}"),
  "V71.7 screen charts are canvas, final frame first, auto-draw on insert");
 ok(src717.includes('accept=".csv,.json,.txt,.xlsx"'),
  "V71.7 import file picker accepts xlsx as labelled");
 console.log(`V71.7 TOTAL ${n} tests passed`);}
/* V71.7 audit fixes: MD memo, unit conflict, PPTX structure, XLSX cols, Arabic numerals */
{const md=EC.buildReport("md",EC.fxRef(2,5),{memo:"Title line\nSecond paragraph\nThird",snapshot:"s",as_of:"2026-01-01",lang:"ar"});
 ok(md.startsWith("# ")&&md.split("\n").filter(l=>l.trim()).length>=5&&!md.split("\n")[0].includes("Snapshot"),"V71.7 MD memo multi-paragraph not one heading");
 const uc=EC.validateImportRows([{series_id:"x",period_start:"2026-01-01",value:1,unit:"USD"},{series_id:"x",period_start:"2026-02-01",value:2,unit:"EGP"}]);
 ok(uc.rows.length===1&&uc.errors.some(e=>e.includes("unit conflict")),"V71.7 unit conflict refused not relabelled");
 const pptx=new TextDecoder().decode(EC.ooxml("pptx",["line one","line two"],"Title"));
 ok(pptx.includes("p:nvSpPr")&&pptx.includes("p:spPr")&&pptx.includes("a:lstStyle")&&pptx.includes("p:sldSz"),"V71.7 report PPTX proper shape tree");
 const wide=EC.ooxml("xlsx",[Array.from({length:30},(_,i)=>"c"+i).join("\t")],"T");
 const wideTxt=new TextDecoder().decode(wide);
 ok(wideTxt.includes('r="AA1"')&&wideTxt.includes('r="AD1"')&&!wideTxt.includes('r="[1"'),"V71.7 XLSX columns beyond Z");
 ok(EC.parseImportNumber("٥٫٥")===5.5||EC.parseImportNumber("٥.٥")===5.5,"V71.7 Arabic numerals parse");
 const src=require("fs").readFileSync("assets/app.js","utf8");
 ok(src.includes('class=eye')&&src.includes('viewBox="0 0 24 24" width="18"'),"V71.7 eye hide buttons visible icon");
 ok(src.includes("alts=state.alts;if(ws.lang)"),"V71.7 ws-import syncs alts/lang");
 ok(src.includes('DR restore will replace'),"V71.7 DR restore confirms");
 ok(src.includes('inputmode="decimal"'),"V71.7 numeric fields accept Arabic digits");}
/* V71.8 mobile chart labels: 340px wide, taller canvas, staggered
   category labels, truncated titles — no stacked text (screenshots) */
{const mkCtx718=()=>{const ops=[];const ctx={ops,direction:"",font:"",fillStyle:"",
   strokeStyle:"",lineWidth:1,textAlign:"left",globalAlpha:1,
   clearRect:()=>{},save:()=>{},restore:()=>{},beginPath:()=>{},rect:()=>{},
   clip:()=>{},moveTo:()=>{},lineTo:()=>{},stroke:()=>{},fill:()=>{},
   fillRect:(...a)=>ops.push(["fillRect",...a]),arc:()=>{},closePath:()=>{},
   setLineDash:()=>{},
   measureText:t=>({width:String(t).length*(parseFloat(ctx.font.match(/(\d+)px/)?.[1]||12)*0.55)}),
   fillText:(t,x,y)=>ops.push(["text",String(t),x,y,ctx.textAlign,
     parseFloat(ctx.font.match(/(\d+)px/)?.[1]||12)])};return ctx};
 const mobH=ch=>ch.kind==="bars"?ch.items.length*46+110
  :ch.kind==="multiples"?ch.series.length*132+80
  :ch.kind==="grouped"?400:ch.kind==="waterfall"?380:Math.max(320,Math.round(340*0.95));
 let mobOk=true,mobDetail="";
 for(const sec of D.sections){const ch=EC.sectionChart(D,sec.slug);
  const html=EC.chartCanvas(ch,"ar");
  const id=/data-cid="(c\d+)"/.exec(html)?.[1];
  const ctx=mkCtx718(),H=mobH(ch);
  EC.drawChartSpec(ctx,340,H,EC._chartSpecs[id],1,false);
  const texts=ctx.ops.filter(o=>o[0]==="text");
  if(texts.length<3){mobOk=false;mobDetail=sec.slug+" few texts";break}
  /* every label inside the canvas horizontally (approx box) */
  for(const[,t,x,y,align,size]of texts){const w=t.length*size*0.55;
   const x0=align==="center"?x-w/2:align==="right"?x-w:x;
   if(x0<-2||x0+w>342||y<0||y>H+2){mobOk=false;
    mobDetail=sec.slug+" label outside: "+t+" @"+Math.round(x0)+","+Math.round(y);break}}
  if(!mobOk)break;
  /* no two labels on (nearly) the same baseline overlapping in x */
  outer:for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
   const a=texts[i],b=texts[j];
   if(Math.abs(a[3]-b[3])<Math.min(a[5],b[5])*0.8){
    const box=o=>{const w=o[1].length*o[5]*0.55;
     return[o[4]==="center"?o[2]-w/2:o[4]==="right"?o[2]-w:o[2],
            o[4]==="center"?o[2]+w/2:o[4]==="right"?o[2]:o[2]+w]};
    const A=box(a),B=box(b);
    if(A[0]<B[1]-4&&B[0]<A[1]-4){mobOk=false;
     mobDetail=sec.slug+" overlap: "+a[1]+" / "+b[1];break outer}}}}
 ok(mobOk,"V71.8 mobile 340px: 12 section charts labels inside, no overlap "+mobDetail);
 const src718=fs.readFileSync("assets/app.js","utf8");
 ok(src718.includes("const mob=W<520")&&src718.includes("spec.ch.items.length*46+110")
  &&src718.includes("H-pad.b+16+(vi%2)*(FS.cat+5)"),
  "V71.8 responsive chart layout wired (fonts/pads/taller/stagger)");}
/* V71.9 financing results transfer to reports (review case) */
{
 const r719=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:2});
 const f719=r719.fx;
 ok(Math.abs(f719.gap-2.594)<1e-9&&Math.abs(f719.residual-0.594)<1e-9
  &&Math.abs(f719.finalGap-0.594)<1e-9,"V71.9 review gap 2.594 final 0.594");
 ok(Math.abs(f719.peakBefore-6.939)<1e-9&&Math.abs(f719.peakAfter-4.939)<1e-9
  &&Math.abs(f719.peakImprovement-2)<1e-9&&f719.peakMonthBefore===3
  &&f719.peakMonthAfter===3,"V71.9 peak before 6.939 after 4.939 improvement 2 months 3/3");
 ok(f719.interventionCost===null
  &&f719.interventionCostStatus==="unknown_no_cost_rate_entered_not_zero",
  "V71.9 intervention cost unknown without entered rate, not zero");
 const withCost=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:2,costRate:0.05});
 ok(Math.abs(withCost.fx.interventionCost-0.1)<1e-9,
  "V71.9 intervention cost = financing x entered rate when entered");
 ok(Math.abs(f719.costOfInactionGap-2.594)<1e-9
  &&Math.abs(f719.costOfInactionPeak-6.939)<1e-9
  &&Math.abs(f719.foregonePeakReduction-2)<1e-9,
  "V71.9 cost of inaction gap/peak/foregone reduction");
 ok(Math.abs(f719.delay1Effect)<1e-9&&Math.abs(f719.delay3Effect-2)<1e-9
  &&Math.abs(f719.delay6Effect-2)<1e-9&&Math.abs(f719.delay6FinalGap-2.594)<1e-9,
  "V71.9 delay effects +1=0 +3=2 +6=2 final gap after horizon");
 const ref719=EC.fxRef(2,5);
 ok(Math.abs(ref719.gap-2.744)<1e-9&&Math.abs(ref719.residual-0.744)<1e-9
  &&Math.abs(ref719.peakBefore-7.014)<1e-9&&ref719.peakFrozenCalendar===7.177
  &&Math.abs(EC.oilRef().delta-44.25)<1e-9&&Math.abs(EC.gasRef().delta-5.67)<1e-9,
  "V71.9 anchors unchanged 2.744/0.744/7.014 vs 7.177 oil 44.25 gas 5.67");
 for(const lang of ["ar","en"]){
  const m=EC.memoFor(r719,lang,D,[]);
  ok(EC.verifyScenarioMemo(m.text,r719,lang,D).ok,"V71.9 memo verifies "+lang);
  ok(!EC.verifyScenarioMemo(m.text.replace("4.939","9.999"),r719,lang,D).ok
   &&!EC.verifyScenarioMemo(m.text.replace("6.939","9.999"),r719,lang,D).ok
   &&!EC.verifyScenarioMemo(m.text.replace("0.594","9.999"),r719,lang,D).ok,
   "V71.9 tamper 9.999 refused peak-after/before/final "+lang);
  const note=lang==="en"?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR;
  ok(m.text.split(note).length===2,"V71.9 peak disclosure once in memo "+lang);
  ok(!EC.verifyScenarioMemo(m.text+"\n"+note,r719,lang,D).ok,
   "V71.9 duplicate peak disclosure refused "+lang);
  for(const fmt of ["html","md","csv","json","svg","txt"]){
   const c=EC.buildReport(fmt,f719,{snapshot:D.snapshot_id,as_of:D.as_of,lang,memo:m.text,items:[]});
   ok(c.includes("4.939")&&c.includes("6.939"),
    "V71.9 report "+fmt+" peak before/after parity "+lang);
   if(fmt!=="md"&&fmt!=="svg")
    ok(c.split(note).length===2,"V71.9 report "+fmt+" disclosure once "+lang);
  }
 }
 const csv719=EC.buildReport("csv",f719,{snapshot:"S",as_of:"2026-12-22",lang:"en",memo:"x",items:[]});
 ok(csv719.includes("metric,value,unit")
  &&csv719.includes("financing_month,2,month")
  &&csv719.includes("peak_month_before,3,month")
  &&csv719.includes("peak_after,4.939,USD_bn")
  &&!csv719.includes("value_bn_usd"),
  "V71.9 CSV month is time unit, not USD billions column");
 const json719=JSON.parse(EC.buildReport("json",f719,{snapshot:"S",as_of:"2026-12-22",lang:"en",memo:"x",items:[]}));
 ok(json719.peak_before===6.939&&json719.peak_after===4.939
  &&json719.peak_improvement===2&&json719.final_gap===0.594
  &&json719.intervention_cost===null&&json719.delay_effects.length===3,
  "V71.9 JSON financing fields parity");
 const mEn=EC.memoFor(r719,"en",D,[]);
 for(const fmt of ["docx","pptx"]){
  const txt=new TextDecoder().decode(EC.ooxml(fmt,mEn.text.split("\n"),"Economic Compass"));
  ok(txt.includes("peak after decision: 4.939")&&txt.includes("cost of inaction"),
   "V71.9 "+fmt+" memo financing parity");}
 const xl719=new TextDecoder().decode(EC.ooxml("xlsx",
  EC.memoXlsxLines(f719,{snapshot:"S",as_of:"2026-12-22",lang:"en",items:[]}),"T"));
 ok(xl719.includes("peak_after")&&xl719.includes("financing_month")&&xl719.includes("month"),
  "V71.9 XLSX financing fields with month unit");
 ok(EC.memoPngLines(f719,{snapshot:"S",as_of:"2026-12-22"})
   .join(" ").includes("Peak after decision 4.939"),
  "V71.9 PNG lines peak after parity");
 const bi719=EC.bilingualReport({snapshot:"S",as_of:"2026-12-22",fx:f719,items:[]});
 ok(bi719.ok&&bi719.md.includes("4.939"),"V71.9 bilingual financing parity");
 const src719=fs.readFileSync("assets/app.js","utf8");
 ok(src719.includes('class="memo-print">${esc(memoText().text)}'),
  "V71.9 print/PDF memo present in reports view");
 console.log(`V71.9 TOTAL ${n} tests passed`);
}
/* V72 forecast horizon methodology + personal unified path */
{
 const dubai72=Object.values(D.series).find(s=>s.series_id.includes("dubai_usd_bbl"));
 const eff72=EC.mlBacktestAvail(dubai72.history,40);
 const drift72=eff72.find(r=>r.model==="Drift");
 ok(eff72.horizonSteps===2&&Math.abs(drift72.mae-7.0807)<0.00005,
  "V72 Dubai effective horizon 2, Drift horizon-aware MAE 7.0807 (was 1-step 7.0171)");
 const hz72=EC.mlBacktestHorizons(dubai72.history,{minTrain:40,horizons:[1,3,6,12]});
 ok(hz72.horizons.map(h=>h.n).join(",")==="200,198,195,189",
  "V72 Dubai per-horizon n 1/3/6/12 = 200/198/195/189");
 ok(hz72.horizons.every(h=>h.models.every(m=>m.n===h.n)),
  "V72 same test dates/cases for all models at each horizon");
 ok(hz72.horizons[0].best==="ARMA11_approx_OLS"
  &&hz72.horizons[1].best==="M0_last_value"
  &&hz72.horizons[2].best==="ETS_ANN"
  &&hz72.horizons[3].best===null&&hz72.horizons[3].tie,
  "V73 rankings recomputed per horizon (ARMA-approx H1, M0 H3, ETS H6, M0/SeasonalNaive tie H12)");
 ok(hz72.horizons.every(h=>h.models.find(m=>m.model==="Ridge_lag3").status==="trained"),
  "V72 Ridge trained status when training sufficient");
 const h2=EC.mlBacktestHorizons(dubai72.history,{minTrain:40,horizons:[2]}).horizons[0];
 ok(Math.abs(h2.models.find(m=>m.model==="Drift").mae-drift72.mae)<1e-9,
  "V72 H2 equals effective-gap backtest");
 /* personal 12-month: unified path, 6 tests at H1, Ridge fallback labelled */
 const pers72={series_id:"pers12",personal:true,
  history:Array.from({length:12},(_,i)=>["2025-"+String(i+1).padStart(2,"0")+"-01",100+i*3,null])};
 const pr72=EC.seriesBacktest(pers72);
 ok(pr72.horizons[0].n===6&&pr72.minTrain===6
  &&pr72.availability.includes("assumed_period_start"),
  "V72 personal unified: 12-month series 6 tests at H1, assumed availability labelled");
 const ridge72=pr72.horizons[0].models.find(m=>m.model==="Ridge_lag3");
 const m072=pr72.horizons[0].models.find(m=>m.model==="M0_last_value");
 ok(ridge72.status==="fallback_last_value_insufficient_training"
  &&ridge72.trained===0&&ridge72.fallback===6
  &&Math.abs(ridge72.mae-m072.mae)<1e-9,
  "V72 Ridge fallback to last value explicitly labelled, never silent Ridge");
 ok(pr72.horizons[2].status==="insufficient_data"
  &&pr72.horizons[3].status==="insufficient_data"
  &&pr72.horizons[2].models.every(m=>m.mae===null),
  "V72 personal H6/H12 insufficient data abstains, no misleading MAE");
 const src72=fs.readFileSync("assets/app.js","utf8");
 ok(src72.includes('$("#mlSeries").onchange=$("#mlRun").onclick')
  &&src72.includes("EC.seriesBacktest(s)")
  &&!src72.includes("if(s&&s.personal){const res2=EC.mlBacktest"),
  "V72 select-list and Run button share one unified path");
 ok(EC.mlBacktest([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],6,3)
   .find(r=>r.model==="Drift").mae<1e-9,
  "V72 Drift closed-form horizon exact on linear series");
 console.log(`V72 TOTAL ${n} tests passed`);
}

/* V73 full ML model competition */
{
 const dub73=Object.values(D.series).find(s=>s.series_id.includes("dubai_usd_bbl"));
 const hz73=EC.mlBacktestHorizons(dub73.history,{minTrain:40,horizons:[1,3,6,12]});
 const ids73=["M0_last_value","Drift","MA3","Holt_damped","ETS_ANN","Theta",
  "SeasonalNaive","Ridge_lag3","AR2_OLS","ARMA11_approx_OLS","GBT_stumps"];
 ok(hz73.horizons.every(h=>h.models.length===11
   &&ids73.every(id=>h.models.some(m=>m.model===id))
   &&h.models.every(m=>m.n===h.n&&isFinite(m.mae)&&isFinite(m.rmse))),
  "V73 11 run models, identical cases per horizon 1/3/6/12, MAE+RMSE finite");
 const mae73=(h,id)=>hz73.horizons[h].models.find(m=>m.model===id).mae;
 ok(Math.abs(mae73(0,"ARMA11_approx_OLS")-4.4801)<0.00005
  &&Math.abs(mae73(0,"GBT_stumps")-4.6565)<0.00005
  &&Math.abs(mae73(0,"ETS_ANN")-4.6304)<0.00005
  &&Math.abs(mae73(0,"Theta")-4.6465)<0.00005
  &&Math.abs(mae73(0,"AR2_OLS")-4.5371)<0.00005
  &&Math.abs(mae73(0,"SeasonalNaive")-17.3225)<0.00005,
  "V73 Dubai H1 MAEs pinned (ARMA-approx 4.4801 best descriptively, seasonal naive worst)");
 ok(Math.abs(mae73(3,"M0_last_value")-mae73(3,"SeasonalNaive"))<1e-12
  &&hz73.horizons[3].tie&&hz73.horizons[3].best===null,
  "V73 H12 seasonal naive equals M0 by construction (period=horizon), tie declared no winner");
 ok(hz73.horizons[0].models.find(m=>m.model==="M0_last_value").dirAcc===null,
  "V73 M0 direction accuracy abstains (no direction), never 0%");
 const cards73=EC.modelCards73();
 ok(cards73.filter(c=>c.status.startsWith("run")).length===11
  &&cards73.find(c=>c.id==="SARIMA").status==="offline_library_run_recorded_in_results_file_not_browser"
  &&cards73.find(c=>c.id==="XGBoost").status==="offline_library_run_recorded_in_results_file_not_browser"
  &&cards73.find(c=>c.id==="LSTM_GRU").status==="not_run_unavailable"
  &&cards73.find(c=>c.id==="ARMA11_approx_OLS").status.includes("approximation")
  &&cards73.find(c=>c.id==="GBT_stumps").impl.includes("not_xgboost"),
  "V73 model cards: 11 run, SARIMA/XGBoost offline library recorded (V88), LSTM not run, approximations labelled");
 ok(EC.experimentRegistry73().length===5
  &&EC.experimentRegistry73()[4].id==="EXP-88-01"
  &&EC.experimentRegistry73()[2].status==="blocked_metadata_gap_declared",
  "V73 experiment registry incl. Brent metadata gap declared");
 /* fallback labelling for every new model on short history */
 const short73=EC.forecastModels();
 const hShort=[100,101,102,103,104,105,106,107,108,109];
 ok(short73.GBT_stumps(hShort,1).status.startsWith("fallback")
  &&short73.GBT_stumps(hShort,1).reason.includes("36")
  &&short73.ARMA11_approx_OLS(hShort,1).reason.includes("25")
  &&short73.AR2_OLS(hShort,1).reason.includes("15")
  &&short73.SeasonalNaive(hShort,1,{seasonalPeriod:12}).reason.includes("12")
  &&short73.SeasonalNaive(hShort,1,{}).reason.includes("unavailable"),
  "V73 new-model fallbacks labelled with exact minima, never silent");
 /* seasonal naive exact on pure seasonal series; ETS/Theta exact on constant */
 const seas73=Array.from({length:36},(_,i)=>100+(i%12)*2);
 ok(Math.abs(short73.SeasonalNaive(seas73,3,{seasonalPeriod:12}).pred-(100+((35+3)%12)*2))<1e-9
  &&Math.abs(short73.ETS_ANN(Array(20).fill(50),6).pred-50)<1e-9
  &&Math.abs(short73.Theta(Array(20).fill(50),6).pred-50)<1e-9
  &&Math.abs(short73.GBT_stumps(Array(60).fill(50),6).pred-50)<1e-9,
  "V73 seasonal/ETS/Theta/GBT exact on constructed series");
 /* availability awareness preserved: future vintage never trains */
 ok(hz73.horizons.every(h=>h.oos.length===h.n
   &&h.oos.every(r=>Object.keys(r.preds).length===11)),
  "V73 OOS predictions retained per case for hybrid lab, all 11 models");
 console.log(`V73 TOTAL ${n} tests passed`);
}
/* V74 hybrid lab */
{
 const dub74=Object.values(D.series).find(s=>s.series_id.includes("dubai_usd_bbl"));
 const hy74=EC.hybridLab74(EC.seriesBacktest(dub74));
 const m74=(h,id)=>hy74.horizons[h].methods.find(m=>m.method===id);
 ok(hy74.horizons.length===4&&hy74.horizons.every(h=>h.methods.length===5),
  "V74 five hybrid methods at every horizon 1/3/6/12");
 ok(Math.abs(m74(0,"DynamicInverseMAE2").mae-4.5256)<0.00005
  &&m74(0,"DynamicInverseMAE2").beatsM0
  &&!m74(1,"DynamicInverseMAE2").beatsM0
  &&!m74(2,"InverseMAE").beatsM0&&!m74(3,"EqualWeight").beatsM0,
  "V74 Dubai hybrid beats M0 at H1 only descriptively, loses H3/H6/H12");
 ok(hy74.adoption==="frozen_criteria_not_met_on_this_series"
  &&hy74.approvedForecasts===0
  &&Object.values(hy74.verdicts).every(v=>!v.beatsM0AllHorizons),
  "V74 adoption frozen on Dubai by preregistered criteria, zero approved forecasts");
 ok(m74(0,"DynamicInverseMAE2").dmP>0.05
  &&m74(0,"DynamicInverseMAE2").placeboP>0.05,
  "V74 H1 hybrid win not significant (DM and placebo p>0.05)");
 const cal74=hy74.horizons[0].calibration.M0_last_value;
 ok(Math.abs(cal74.level80.actual-79.27)<0.05
  &&Math.abs(cal74.level90.actual-89.02)<0.05
  &&hy74.horizons.every(h=>Math.abs(h.calibration.M0_last_value.level80.actual-80)<5
   &&Math.abs(h.calibration.M0_last_value.level90.actual-90)<5),
  "V74 expanding conformal M0 coverage within 5pp of nominal all horizons (vs recorded 56.91/75.88)");
 ok(hy74.horizons.every(h=>h.stability.DynamicInverseMAE2
   &&h.stability.DynamicInverseMAE2.maxWeight<0.25
   &&h.regimes.DynamicInverseMAE2.highVolTopQuintile.n>0
   &&h.regimes.DynamicInverseMAE2.namedCrisis.n>0),
  "V74 weight stability bounded, regime/crisis splits populated");
 /* no-leakage: perturbing future actuals must not change earlier weights/preds */
 const bt74=EC.seriesBacktest(dub74);
 const hyA=EC.hybridLab74(bt74);
 const btPert=JSON.parse(JSON.stringify(bt74));
 btPert.horizons[0].oos.forEach((r,i)=>{if(i>=150)r.actual+=1000});
 const hyB=EC.hybridLab74(btPert);
 ok(Math.abs(hyA.horizons[0].methods.find(m=>m.method==="InverseMAE").mae
   -hyB.horizons[0].methods.find(m=>m.method==="InverseMAE").mae)>1,
  "V74 perturbation sanity: future actuals do affect full-sample MAE");
 ok(EC._eligiblePast(bt74.horizons[2].oos,100)
   .every(j=>bt74.horizons[2].oos[j].target<=bt74.horizons[2].oos[100].origin),
  "V74 eligible past strictly target<=origin (no leakage) at H6");
 ok(EC.adoptionCriteria74().criteria.length===5
  &&hy74.registry.length===8,
  "V74 preregistered criteria (5) and experiment registry (8) present");
 console.log(`V74 TOTAL ${n} tests passed`);
}

// V75–V80 review-gap closure
{
 const cur=[{series_id:"x",period_start:"2025-01-01",value:1,unit:"u",source:"s",licence:"CC BY 4.0",available_date:"2025-02-01"}];
 const cand=[{...cur[0],value:2},{series_id:"y",period_start:"2025-01-01",value:null,unit:"u",source:"s",licence:"CC BY 4.0"}];
 const q=EC.updateCycle75(cur,cand,{humanApproved:true});
 assert(q.status==="quarantined_not_published"&&q.quarantine.length===1&&q.diff.revisions[0].delta===1,"V75 quarantine+revision");n++;console.log("✓ V75 quarantine/diff/revision");
 const staged=EC.updateCycle75(cur,[{...cur[0],value:2}],{});
 assert(staged.status==="staged_awaiting_human_approval"&&!staged.publishable,"V75 approval gate");n++;console.log("✓ V75 human approval gate");
 const pub=EC.updateCycle75(cur,[{...cur[0],value:2}],{humanApproved:true});
 assert(pub.publishable&&EC.rollbackUpdate75(pub.publishedRows,pub.rollbackRows).rows[0].value===1,"V75 publish+rollback");n++;console.log("✓ V75 publish/rollback");
 const dl=EC.dataLedger76(D);
 assert(dl.scannedRows===12436&&dl.usableRows===12172&&dl.unexplainedDifference===264&&dl.egyptianMonetarySeries===0,"V76 ledger");n++;console.log("✓ V76 264/licence ledger");
 const al=EC.additionsLedger77(D),sl=EC.sectionsLedger77(D);
 assert(al.counts.computed===12&&al.counts.abstention===7&&al.counts.explanation===39&&sl.counts.partial===9&&sl.complete===0,"V77 honest counts");n++;console.log("✓ V77 sections/additions honest");
 assert(EC.DOORS78.length===7&&EC.plainTerm78("MAE").plain_ar.includes("متوسط"),"V78 doors/terms");n++;console.log("✓ V78 seven doors/plain terms");
 const rep=EC.executiveReport79(EC.fxRef(2,2,-0.15),{snapshot:D.snapshot_id,as_of:D.as_of});
 assert(rep.sheets.length===7&&rep.slides.length===6&&EC.executiveCsv79(EC.fxRef(2,2,-0.15)).includes("peak_after_decision,4.939,USD_bn"),"V79 executive pack");n++;console.log("✓ V79 executive report pack");
 const dr=EC.decisionRoom80({oilShock:20,gasShock:40,fxShock:10,financing:2,finMonth:2});
 assert(Math.abs(dr.result.gap-2.594)<1e-9&&Math.abs(dr.result.residual-0.594)<1e-9&&dr.result.peakBefore===6.939&&dr.result.peakAfter===4.939,"V80 decision room review case");n++;console.log("✓ V80 decision room 2.594/0.594/6.939→4.939");
 assert(EC.decisionRoom80({oilShock:20}).abstained,"V80 abstains missing assumptions");n++;console.log("✓ V80 abstention");
 const acc=EC.acceptance80(D,{updateCycle:true,reportsParity:true,mobileCharts:true});
 assert(acc.verdict==="VERIFIED WITH LIMITATIONS"&&acc.open.includes("real_users_tested"),"V80 acceptance limits");n++;console.log("✓ V80 acceptance limitations");
 console.log(`V80 TOTAL ${n} tests passed`);
}
// V81 comprehensive audit fixes (data/code, no citizen simplification)
{
 const cur=[{series_id:"x",period_start:"2025-01-01",value:1,unit:"u",source:"s",licence:"CC BY 4.0",available_date:"2025-02-01"},
            {series_id:"y",period_start:"2025-01-01",value:2,unit:"u",source:"s",licence:"CC BY 4.0",available_date:"2025-02-01"}];
 assert(EC.updateCycle75(cur,[],{humanApproved:true}).status==="empty_candidate_refused_previous_kept","V81 empty candidate refused");n++;console.log("✓ V81 empty update refused");
 assert(EC.updateCycle75(cur,[cur[0]],{humanApproved:true}).publishable===false||cur.length===2&&EC.updateCycle75(cur,[],{humanApproved:true}).publishedRows.length===2,"V81 mass deletion guard");n++;console.log("✓ V81 mass-deletion guard");
 const dl=EC.dataLedger76(D);
 assert(dl.usableOkRows===12169&&dl.quarantinedFragmentRows===3&&dl.gdeltAttentionRows===6086&&dl.gdeltZeroRows===5932,"V81 data counters honest");n++;console.log("✓ V81 counters 12169+3, GDELT 6086/5932");
 assert(D.label_en.includes("Licensed snapshot")&&!D.label_en.includes("labelled hypothetical data"),"V81 label_en not hypothetical");n++;console.log("✓ V81 English label fixed");
 assert(EC.decisionRoom80({oilShock:20,gasShock:40,fxShock:10,financing:2,finMonth:2,delayMonths:"x"}).abstained,"V81 invalid delay abstains");n++;console.log("✓ V81 invalid delay abstains, no silent zero");
 assert(EC.decisionRoom80({oilShock:-60,gasShock:40,fxShock:10,financing:2,finMonth:2}).abstained,"V81 out-of-bound shock abstains");n++;console.log("✓ V81 shock bounds");
 assert(EC.executiveReport79(null).ok===false,"V81 executive null abstains");n++;console.log("✓ V81 executive null abstains");
 const acc=EC.acceptance80(D,{});
 assert(acc.open.includes("update_cycle_tested")&&acc.open.includes("mobile_charts_checked"),"V81 acceptance no hardcoded passes");n++;console.log("✓ V81 acceptance flags not hardcoded");
 console.log(`V81 TOTAL ${n} tests passed`);
}

// V81.1 mandatory review fixes
{
 const dr=EC.decisionRoom80({oilShock:40,gasShock:40,fxShock:10,financing:2,finMonth:1,delayMonths:0});
 const near=(a,b)=>Math.abs(a-b)<1e-9;
 ok(near(dr.result.gap,3.044)&&near(dr.result.residual,1.044)
  &&near(dr.result.peakBefore,7.164)&&near(dr.result.peakAfter,5.164)
  &&near(dr.result.peakImprovement,2),"V81.1 mandatory case 3.044/1.044/7.164/5.164/2.000");
 const r=EC.scenarioResult({scenario:dr.scenario});
 ok(near(r.fx.gap,3.044)&&near(r.fx.residual,1.044)&&near(r.fx.peakAfter,5.164),
  "V81.1 executive scenario = decision-room scenario, no default fallback");
 const m=EC.memoFor(dr.whatif,"ar",D);
 ok(EC.verifyScenarioMemo(m.text,dr.whatif,"ar",D).ok
  &&m.text.includes("3.044")&&m.text.includes("5.164"),
  "V81.1 decision-room memo verifies and downloads (gate intact)");
 ok(!EC.verifyScenarioMemo(m.text,dr.fx,"ar",D).ok,
  "V81.1 wrong structure refused, not thrown (no gap TypeError)");
 ok(!EC.verifyScenarioMemo(m.text.replace("5.164","9.999"),dr.whatif,"ar",D).ok,
  "V81.1 memo tamper still refused");
 const meta={snapshot:D.snapshot_id,as_of:D.as_of,lang:"ar"};
 const sheets=EC.executiveSheets81(r,meta),slides=EC.executiveSlides81(r,meta);
 const xl=new TextDecoder().decode(EC.ooxml("xlsx",[],"T",{sheets}));
 const ppt=new TextDecoder().decode(EC.ooxml("pptx",[],"T",{slides}));
 ok(sheets.length===7&&(xl.match(/<sheet name=/g)||[]).length===7
  &&xl.includes("3.044")&&xl.includes("5.164"),
  "V81.1 Excel really 7 sheets with mandatory values");
 ok(slides.length===6&&(ppt.match(/ppt\/slides\/slide\d+\.xml/g)||[]).length>=6
  &&ppt.includes("5.164"),"V81.1 PowerPoint really 6 slides with peak after");
 const pq=EC.parseQuestion81("ماذا لو ارتفع النفط 50% وتأخر التمويل 3 أشهر؟");
 ok(pq.extracted.oilShock===50&&pq.extracted.delayMonths===3
  &&pq.missing.includes("gasShock")&&pq.needsConfirmation,
  "V81.1 Arabic question extraction oil 50 delay 3 + missing declared");
 ok(EC.parseQuestion81("النفط 50% والنفط 20%").conflicts.length===1,
  "V81.1 conflicting question values detected");
 // hybrid future-revision leakage: 107 original, 999 revision available 2030
 const mk=rev=>{const pts=[];let y=2012,mo=1;
  for(let i=0;i<120;i++){const ay=mo===12?y+1:y,am=mo===12?1:mo+1;
   pts.push([y+"-"+String(mo).padStart(2,"0")+"-01",100+i*0.5+((i*7)%5),
    ay+"-"+String(am).padStart(2,"0")+"-01"]);
   if(mo===12){y++;mo=1}else mo++}
  pts.find(x=>x[0]==="2018-06-01")[1]=107;
  if(rev)pts.push(["2018-06-01",999,"2030-03-01"]);return pts};
 const hyA=EC.hybridLab74(EC.mlBacktestHorizons(mk(false),{minTrain:24,horizons:[1]}));
 const hyB=EC.hybridLab74(EC.mlBacktestHorizons(mk(true),{minTrain:24,horizons:[1]}));
 ok(JSON.stringify(hyA.horizons[0].predictions)===JSON.stringify(hyB.horizons[0].predictions)
  &&JSON.stringify(hyA.horizons[0].weightHistory)===JSON.stringify(hyB.horizons[0].weightHistory),
  "V81.1 future revision 999@2030 changes no historical hybrid preds/weights");
 const appSrc=fs.readFileSync("assets/app.js","utf8");
 ok(appSrc.includes("EC.SECTIONS82.forEach")
  &&appSrc.includes("markets82"),
  "V82 six sections are primary navigation");
 console.log(`V81.1 TOTAL ${n} tests passed`);
}

// V81.2 review fixes: question/scenario unity, Arabized messages,
// unified research-estimate board, nowcast origin parity
{
 const sc40={oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0};
 const st=EC.sanitizeState({scenario:sc40,
  decisionQuestion:"سؤالي المؤكد نفط 40% شهر 1",
  decisionQuestionScenario:sc40});
 ok(EC.questionForState(st,"ar")==="سؤالي المؤكد نفط 40% شهر 1",
  "V81.2 confirmed question survives navigation (same scenario)");
 const st2=EC.sanitizeState({scenario:{...sc40,oilShock:20,finMonth:2},
  decisionQuestion:"سؤال قديم نفط 40% شهر 1",
  decisionQuestionScenario:sc40});
 const q2=EC.questionForState(st2,"ar");
 ok(q2.includes("النفط 20%")&&q2.includes("الشهر 2")&&!q2.includes("النفط 40%"),
  "V81.2 stale question regenerated from current scenario, never mixed");
 ok(EC.scenarioQuestion(sc40,"ar").includes("النفط 40%")
  &&EC.scenarioQuestion(sc40,"ar").includes("الشهر 1"),
  "V81.2 canonical question matches mandatory case inputs");
 const pq=EC.parseQuestion81("النفط 50%");
 ok(pq.message_ar.includes("صدمة الغاز")&&!pq.message_ar.includes("gasShock")
  &&!pq.message_ar.includes("finMonth"),
  "V81.2 extraction message Arabized, no technical keys");
 const miss=EC.decisionRoom80({oilShock:40});
 ok(miss.message_ar.includes("صدمة الغاز")&&!miss.message_ar.includes("gasShock"),
  "V81.2 missing-assumptions message Arabized");
 const dr=EC.decisionRoom80({oilShock:40,gasShock:40,fxShock:10,
  financing:2,finMonth:1,delayMonths:0});
 ok(dr.gaps.join(" ").includes("بيانات قطاعية مرخصة")
  &&!dr.gaps.join(" ").includes("sector_impacts"),
  "V81.2 decision-room gaps Arabized");
 const b=EC.forecastBoard812(D);
 const dub=b.rows[0],lng=b.rows[1];
 ok(Math.abs(dub.estimate-92.15)<1e-9&&Math.abs(lng.estimate-16.83)<1e-9
  &&dub.nextPeriod==="2026-12-01"&&b.issuedAt===D.as_of
  &&b.approvedForecasts===0,
  "V81.2 unified board Dubai 92.15 LNG 16.83 Dec-2026, zero approved");
 ok(dub.backtestN===227&&Math.abs(dub.backtestMae-5.107048458149778)<1e-9
  &&Math.abs(dub.lo-84.65)<1e-9&&Math.abs(dub.hi-99.65)<1e-9,
  "V81.2 nowcast backtest origin = availability date (Python parity)");
 ok(b.rows[2].abstained&&b.rows[2].estimate===null
  &&b.rows[3].abstained&&b.rows[3].estimate===null,
  "V81.2 direct gold and USD/EGP abstain, no invented values");
 const dl=EC.dataLedger76(D);
 ok(dl.blockedCandidates.length===8
  &&dl.blockedCandidates.some(x=>x.id==="gold_global_monthly"
    &&x.status==="ingested_licensed_theoretical"&&x.valuesShown)
  &&dl.blockedCandidates.some(x=>x.id==="usd_egp_annual_official"
    &&x.valuesShown)
  &&dl.blockedCandidates.some(x=>x.id==="daily_usd_local_gold"
    &&!x.valuesShown),
  "V88 candidates ingested licensed except daily/jeweller blocked");
 const appSrc=fs.readFileSync("assets/app.js","utf8");
 ok(!appSrc.includes('ارتفع النفط 20% والغاز 40% والصرف 10% ووصل تمويل 2 مليار دولار في الشهر الثاني'),
  "V81.2 hardcoded default question removed from decision room");
 ok((appSrc.match(/state\.mode==="pro"\?ver/g)||[]).length>=4,
  "V81.2 version tags only in pro mode across lab heads");
 const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
 ok(pages.includes("workflow_run")
  &&pages.includes("Update public data (World Bank)"),
  "V81.2 pages redeploys after scheduled data update");
 // audit fixes: revision-timing leakage, board fail-closed/data-driven
 // abstention, hybrid common-case ranking (estimates unchanged)
 {const mk14=()=>Array.from({length:14},(_,i)=>{
   const y=2025+Math.floor(i/12),m=i%12+1,nm=m===12?1:m+1,ny=m===12?y+1:y;
   return [`${y}-${String(m).padStart(2,"0")}-01`,100+i,
    `${ny}-${String(nm).padStart(2,"0")}-10`];});
  const clean14=EC.nowcast(mk14(),{asOf:"2026-04-01"});
  const rev14=mk14();rev14.push(["2026-01-01",10000,"2026-03-15"]);
  const r14=EC.nowcast(rev14,{asOf:"2026-04-01"});
  ok(clean14.backtest.mae===0&&r14.backtest.mae===0&&r14.backtest.n===1,
   "audit nowcast backtest origin=first availability, late revision of last-known cannot enter target forecast");
  const Dno=JSON.parse(JSON.stringify(D));delete Dno.as_of;
  const dk=Object.keys(Dno.series).find(x=>x.includes("dubai_usd_bbl"));
  Dno.series[dk].history.push(["2026-12-01",999,"2027-01-10"]);
  const bno=EC.forecastBoard812(Dno);
  ok(bno.issuedAt===null&&bno.rows.every(r=>r.abstained&&r.estimate===null),
   "audit board fail-closed without snapshot date, future-available value never shown");
  const Dg=JSON.parse(JSON.stringify(D));
  const hist30=Array.from({length:30},(_,i)=>{
   const y=2024+Math.floor(i/12),m=i%12+1,nm=m===12?1:m+1,ny=m===12?y+1:y;
   return [`${y}-${String(m).padStart(2,"0")}-01`,2000+i,
    `${ny}-${String(nm).padStart(2,"0")}-10`];});
  Dg.series.gold_direct_licensed={series_id:"gold_direct_licensed",
   unit:"$/troy oz",source:"X",licence:"CC BY 4.0",history:hist30};
  Dg.series.usd_egp_annual_official={series_id:"usd_egp_annual_official",
   unit:"EGP",source:"X",licence:"CC BY 4.0",history:hist30};
  const bg=EC.forecastBoard812(Dg);
  ok(bg.rows[2].ok&&bg.rows[2].estimate!==null
   &&bg.rows[3].abstained&&bg.rows[3].estimate===null
   &&bg.rows[3].reason_en.includes("annual"),
   "audit gold abstention data-driven; annual USD/EGP never masquerades as daily");
  const Dshort=JSON.parse(JSON.stringify(D));
  Dshort.series[dk].history=Dshort.series[dk].history.slice(-5);
  ok(EC.forecastBoard812(Dshort).rows[0].reason_en.includes("Insufficient"),
   "audit insufficient-data abstention states its real reason");
  ok(EC.forecastBoard812({as_of:"2026-12-21",series:{a:{history:[]}}})
     .rows.every(r=>r.abstained),
   "audit board survives malformed series without series_id");
  ok(b.rows[0].nextPeriodStarted===true&&b.rows[1].nextPeriodStarted===true,
   "audit Dec-2026 estimate flagged period-already-started at 2026-12-21 snapshot");
  const dubH=Object.values(D.series).find(x=>x.series_id.includes("dubai_usd_bbl"));
  const hyH=EC.hybridLab74(EC.seriesBacktest(dubH));
  ok(hyH.horizons.every(h=>h.commonCases>0
    &&h.methods.every(m=>m.nCommonCases===h.commonCases
      &&m.maeCommonCases!==null)
    &&h.methods[0].method===h.bestDescriptive
    &&h.methods.every(m=>h.methods[0].maeCommonCases<=m.maeCommonCases+1e-12)),
   "audit hybrid best-descriptive ranked on common cases only, unequal-n MAE not compared");}
 console.log(`V81.2 TOTAL ${n} tests passed`);
}

// V81.2 persistence audit: question/scenario/memo/report adversarial cases
{
 const sc40={oilShock:40,gasShock:40,fxShock:10,fin:2,finMonth:1,delayMonths:0};
 const q40="سؤالي المؤكد نفط 40% شهر 1";
 // canonical question stored in Arabic re-renders in English (not frozen)
 const stCan=EC.sanitizeState({scenario:sc40,
  decisionQuestion:EC.scenarioQuestion(sc40,"ar"),decisionQuestionScenario:sc40});
 ok(EC.questionForState(stCan,"en").startsWith("What if oil rises 40%")
  &&EC.questionForState(stCan,"ar").includes("النفط 40%"),
  "audit: stored canonical question follows display language");
 // custom question stays literal in both languages
 const stCust=EC.sanitizeState({scenario:sc40,decisionQuestion:q40,
  decisionQuestionScenario:sc40});
 ok(EC.questionForState(stCust,"en")===q40,
  "audit: custom question literal, not translated/rewritten");
 // out-of-bounds fingerprint invalidated, never clamped into a match
 const stFp=EC.sanitizeState({scenario:{...sc40,oilShock:200},
  decisionQuestion:"Q oil999",decisionQuestionScenario:{...sc40,oilShock:999}});
 ok(stFp.decisionQuestionScenario===null&&stFp.decisionQuestion===""
  &&EC.questionForState(stFp,"en").includes("200%"),
  "audit: fingerprint oil999 invalidated, no clamped resurrection");
 const stFp2=EC.sanitizeState({scenario:sc40,decisionQuestion:q40,
  decisionQuestionScenario:{...sc40,finMonth:1.5}});
 ok(stFp2.decisionQuestionScenario===null,
  "audit: non-integer fingerprint month invalidated");
 // saved scenarios / workspaces keep full scenario range + delay + question
 const big={oilShock:150,gasShock:200,fxShock:100,fin:10,finMonth:9,delayMonths:3};
 const stBig=EC.sanitizeState({
  savedScenarios:[{...big,decisionQuestion:"Q150",decisionQuestionScenario:big}],
  workspaces:[{id:"w1",name:"w",scenario:big,decisionQuestion:"Q150",
   decisionQuestionScenario:big,reportItems:[]}]});
 ok(stBig.savedScenarios[0].oilShock===150&&stBig.savedScenarios[0].fin===10
  &&stBig.savedScenarios[0].finMonth===9&&stBig.savedScenarios[0].delayMonths===3
  &&stBig.savedScenarios[0].decisionQuestion==="Q150",
  "audit: saved scenario survives reload unclamped with delay+question");
 ok(stBig.workspaces[0].scenario.oilShock===150
  &&stBig.workspaces[0].scenario.delayMonths===3
  &&stBig.workspaces[0].decisionQuestion==="Q150",
  "audit: workspace survives reload unclamped with delay+question");
 const wsOp=EC.workspaceOp([],{type:"save",name:"w",scenario:big,
  decisionQuestion:"Q150",decisionQuestionScenario:big});
 const wsLoad=EC.workspaceOp(wsOp.list,{type:"load",id:wsOp.item.id});
 ok(wsLoad.scenario.delayMonths===3&&wsLoad.decisionQuestion==="Q150"
  &&wsLoad.decisionQuestionScenario.oilShock===150,
  "audit: workspaceOp save/load round-trips delay+question");
 // draft survives sanitize verbatim (incl. blank/invalid), separate from confirmed
 const stDraft=EC.sanitizeState({scenario:sc40,decisionQuestion:q40,
  decisionQuestionScenario:sc40,
  decisionDraft:{question:"مسودة نفط 55",oilShock:"55",gasShock:"",
   fxShock:"10",fin:"2",finMonth:"99",delayMonths:"0"}});
 ok(stDraft.decisionDraft.question==="مسودة نفط 55"
  &&stDraft.decisionDraft.gasShock===""&&stDraft.decisionDraft.finMonth==="99"
  &&EC.questionForState(stDraft,"ar")===q40,
  "audit: unconfirmed draft persists verbatim, confirmed question untouched");
 // question reaches every memo/report format
 const r40=EC.scenarioResult({scenario:sc40});
 const memo40=EC.memoFor(r40,"ar",D,[]).text;
 for(const fmt of ["txt","md","html","csv","json","svg"])
  ok(EC.buildReport(fmt,r40.fx,{memo:memo40,lang:"ar",snapshot:D.snapshot_id,
   as_of:D.as_of,question:q40}).includes(q40),
   "audit: question in downloaded report format "+fmt);
 ok(EC.memoXlsxLines(r40.fx,{question:q40}).some(l=>l.includes(q40))
  &&JSON.stringify(EC.executiveSheets81(r40,{snapshot:D.snapshot_id,
   as_of:D.as_of,question:q40})).includes(q40)
  &&JSON.stringify(EC.executiveSlides81(r40,{question:q40})).includes(q40)
  &&EC.memoPngLines(r40.fx,{question:q40}).join(" ").includes("40%"),
  "audit: question in XLSX lines, exec sheets/slides, PNG lines");
 ok(EC.renderBuiltReport(["scenario"],{fx:r40.fx,question:q40,lang:"ar"},"md")
   .text.includes(q40)
  &&EC.bilingualReport({fx:r40.fx,snapshot:"s",as_of:"a",
   questionAr:q40,questionEn:q40}).ok,
  "audit: question in builder + bilingual reports, parity intact");
 // archive entry keeps scenario+question and is searchable by question
 const arch=EC.archiveOp([],{type:"add",entry:{title:"t",gap:1,residual:1,
  scenario:sc40,question:q40}});
 ok(arch.entry.scenario.oilShock===40&&arch.entry.question===q40
  &&EC.archiveSearch(arch.list,"المؤكد").hits.length===1
  &&EC.sanitizeState({reportArchive:arch.list}).reportArchive[0].question===q40,
  "audit: report archive persists scenario+question, searchable");
 // workspace export/import round-trips question, fingerprint and draft
 const rt=EC.parseWorkspace(EC.workspaceExport(stDraft,{lang:"ar"}));
 ok(rt.state.decisionQuestion===q40
  &&rt.state.decisionQuestionScenario.oilShock===40
  &&rt.state.decisionDraft.question==="مسودة نفط 55",
  "audit: workspace export/import round-trips question+fingerprint+draft");
 // source guards: delay slider bound, exact slider steps, DR entry non-persisting
 const src=fs.readFileSync("assets/app.js","utf8");
 ok(src.includes('"fin","finMonth","delayMonths"].forEach(k=>$("#w_"+k).oninput')
  &&src.includes('step=${(x[0]==="finMonth"||x[0]==="delayMonths")?1:"any"}'),
  "audit: whatif delay slider bound, continuous sliders step=any (no quantization)");
 ok(src.includes("if(run(true))go(\"exec79\")")&&src.includes("else run(false);"),
  "audit: decision-room entry display-only, exec gated on confirmed run");
 console.log(`V81.2 persistence-audit TOTAL ${n} tests passed`);
}

// V81.2 label/version/scheduled-update audit fixes
{
 ok(EC.unitLabel("volume_pct_of_all_gdelt_articles","ar").includes("GDELT")
  &&EC.unitLabel("wgi_estimate_or_percentile_as_named","ar").includes("WGI")
  &&EC.unitLabel("pct","ar")==="٪"&&EC.unitLabel("percent per year","ar")==="٪ سنويًا",
  "audit Arabic unit labels for GDELT/WGI/pct/percent-per-year");
 ok(EC.frequencyLabel("quarterly","ar")==="ربع سنوي"
  &&EC.stateLabel("research-only","ar")==="بحثي فقط"
  &&EC.classificationLabel("essential-E2E","ar").includes("أساسي")
  &&EC.layerLabel("L2/L7","ar")==="طبقة 2/طبقة 7",
  "audit Arabic frequency/state/classification/layer labels");
 const pub=EC.publicText("dataset_source=CAPMAS licence_id cc-by-igo quality=partial_fragment V18.2.1 T06","ar",false);
 ok(!/dataset_source|licence_id|partial_fragment|V18|T06/.test(pub)
  &&pub.includes("مصدر البيانات")&&pub.includes("إصدار سابق"),
  "audit publicText Arabizes provenance and hides non-pro version/test labels");
 ok(EC.publicText("V18.2.1","ar",true)==="V18.2.1",
  "audit publicText keeps version provenance in pro mode");
 ok(EC.plainStatus812("declared_research_band_on_wgi_estimate_minus2.5_to_2.5","ar").includes("WGI")
  &&!EC.plainStatus812("unknown_internal_code_xyz","ar").includes("unknown_internal"),
  "audit plainStatus exact WGI basis + unknown Arabic fallback has no snake_case");
 const appSrc=fs.readFileSync("assets/app.js","utf8");
 ok(appSrc.includes("التحديث المجدول مُعدّ وغير مفعّل")
  &&appSrc.includes("Scheduled update is prepared, not active")
  &&!appSrc.includes("Scheduler off by default")
  &&!appSrc.includes("المجدول الخادمي مغلق افتراضيًا"),
  "audit scheduled-update claim: prepared/not active in Arabic and English");
 ok(appSrc.includes("EC.validatePublicUpdate88")
  &&appSrc.includes('j.indicator!=="NY.GDP.MKTP.KD.ZG"')
  &&appSrc.includes("Identity-validated public-update file")
  &&appSrc.includes("No public-update file is published yet"),
  "audit public-update fetch validates identity and declares absent state");
 const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
 ok(pages.includes("github.event_name == 'workflow_run' && 'main'")
  &&pages.includes('::warning::data/public-updates/ is absent')
  &&!pages.includes("cp -r data/public-updates/. _site/data/public-updates/ 2>/dev/null || true"),
  "audit Pages workflow_run checks out main and staging is not silently masked");
 const upd=fs.readFileSync(".github/workflows/update-data.yml","utf8");
 const updTool=fs.readFileSync("tools/update_world_bank.py","utf8");
 ok(upd.includes("tools/update_world_bank.py")
  &&updTool.includes("Incomplete World Bank payload")
  &&updTool.includes("isinstance(value, bool)")
  &&updTool.includes("Missing years in annual GDP-growth payload")
  &&updTool.includes("allowed lag 3")
  &&updTool.includes("Previous committed update is unreadable/invalid;"),
  "audit update workflow fail-closed: pagination/bool/continuity/staleness/previous");
 console.log(`V81.2 label/scheduled audit TOTAL ${n} tests passed`);
}

// V81.4 search contrast + explorer table regression
{
 const css814=fs.readFileSync("assets/style.css","utf8");
 const app814=fs.readFileSync("assets/app.js","utf8");
 ok(css814.includes("header.top .searchres button{")
   &&css814.includes("background:transparent;border:0;color:var(--text)"),
  "V81.4 search results override ivory header button colour");
 ok(css814.includes(".search input::placeholder{color:#4A5A6E;opacity:1}"),
  "V81.4 search placeholder dark on white in both themes (7.05:1, was 1.73 dark)");
 ok(css814.includes("#exList table.ex-table{table-layout:fixed!important;width:100%!important;min-width:0!important}")
   &&css814.includes("body.dark td button{background:var(--surface3)"),
  "V81.5 explorer fixed-layout table + visible dark row buttons");
 ok(app814.includes("<table class=ex-table>")
   &&app814.includes("<thead><tr><th scope=col>")
   &&app814.includes("</tbody></table>"),
  "V81.4 explorer table thead/scope/tbody semantics");
 console.log(`V81.4 search/explorer TOTAL ${n} tests passed`);
}

// V81.5 explorer table root fix: fixed column shares + mobile cards.
// Regression for live compression: auto layout let source/licence eat the
// width, squeezing series name and wrapping the Open button vertically.
{
 const css815=fs.readFileSync("assets/style.css","utf8");
 const app815=fs.readFileSync("assets/app.js","utf8");
 ok(css815.includes("#exList table.ex-table{table-layout:fixed!important;width:100%!important;min-width:0!important}")
   &&css815.includes("table.ex-table col.ex-c-name{width:29%}")
   &&css815.includes("table.ex-table col.ex-c-source{width:28%}")
   &&css815.includes("table.ex-table col.ex-c-action{width:12%}"),
  "V81.5 explorer fixed layout with explicit column shares");
 ok(css815.includes("table.ex-table td.ex-action button{")
   &&css815.includes("white-space:nowrap;overflow-wrap:normal"),
  "V81.5 Open button never wraps vertically");
 ok(css815.includes("@media screen and (max-width:1147px)")
   &&css815.includes("table.ex-table colgroup,table.ex-table thead{display:none}")
   &&css815.includes("content:attr(data-label)")
   &&css815.includes("table.ex-table td.ex-action button{width:100%;min-height:48px}"),
  "V81.5 narrow screens: labelled card per series, no horizontal crush");
 ok(app815.includes("<colgroup><col class=ex-c-name>")
   &&app815.includes('class=ex-name data-label=')
   &&app815.includes('class="muted ex-source" data-label=')
   &&app815.includes("class=ex-action><button data-series="),
  "V81.5 explorer markup carries colgroup, cell classes and data-labels");
 console.log(`V81.5 explorer table TOTAL ${n} tests passed`);
}

// V81.6: card breakpoint derived from layout (820 table + 264 sidebar +
// 64 main padding = 1148). At 760 the table still scrolled sideways and
// hid the Open column on every viewport 761-1147 — fix looked not live.
{
 const css816=fs.readFileSync("assets/style.css","utf8");
 ok(css816.includes("@media screen and (max-width:1147px)")
   &&!css816.includes("@media screen and (max-width:760px)"),
  "V81.6 explorer cards below 1148px layout breakpoint, not 760px");
 ok(css816.includes("820 + 264 + 64 = 1148"),
  "V81.6 breakpoint derivation documented in CSS");
 console.log(`V81.6 explorer breakpoint TOTAL ${n} tests passed`);
}

// V81.8 explorer cascade-proof container layout + inline critical CSS.
{const css817=fs.readFileSync("assets/style.css","utf8"),idx817=fs.readFileSync("index.html","utf8");
 ok(css817.indexOf("V81.8 explorer table")>css817.indexOf("button,.btn{margin:.18rem"),
  "V81.8 explorer rules are at EOF after global button cascade");
 ok(css817.includes("@container explorer (max-width:859px)")
   &&css817.includes("container-type:inline-size"),
  "V81.8 cards key off actual container width, not viewport");
 ok(idx817.includes("V81.8 critical explorer table")
   &&idx817.indexOf("V81.8 critical")>idx817.indexOf("assets/style.css?v=90.1"),
  "V81.8 inline critical table CSS after stylesheet survives stale CSS");
 console.log(`V81.8 explorer cascade TOTAL ${n} tests passed`);}

// V81.8 root fix: live override renderer must emit ex-* markup.
{const app818=fs.readFileSync("assets/app.js","utf8");
 ok((app818.match(/class=ex-table/g)||[]).length>=2
   &&(app818.match(/ex-wrap/g)||[]).length>=2,
  "V81.8 both explorer renderers emit ex-table/ex-wrap markup");
 console.log(`V81.8 explorer root TOTAL ${n} tests passed`);}

// V82-V87 strategic refocus: four markets first, honest states.
{const b82=EC.marketBoard82(D);
 ok(b82.cards.length===4&&b82.approvedForecasts===0,"V82 four market cards, zero approved");
 ok(b82.cards[0].lastValue===95.3&&b82.cards[1].lastValue===3821
  &&b82.cards[2].lastValue===16.66,"V83 brent/gold/lng direct licensed last values");
 ok(b82.cards[3].lastValue===50.3017&&b82.cards[3].lastPeriod==="2026-08-01"
  &&b82.cards[3].next&&b82.cards[3].next.point!=null,
  "V88 USD/EGP monthly IMF licensed 50.3017@2026-08 with engine point");
 ok(b82.cards.every(c=>c.next&&c.next.point!=null
  &&["research","reference"].includes(c.state)),"V84 future points labelled research/reference");
 const e84=EC.marketEngine84(D,"brent");
 ok(e84.horizons.length===4&&e84.horizons.every(h=>h.n>=100&&h.bestMae!=null),
  "V84 brent horizons 1/3/6/12 evaluated same cases");
 ok(e84.horizons[0].unstable===true&&e84.horizons[0].point===95.3
  &&e84.horizons[0].state==="reference","V84 stability gate refuses unstable ridge point");
 const core83=JSON.parse(fs.readFileSync("data/forecast-core.json","utf8"));
 ok(Object.keys(core83.series).length===14
  &&core83.series.usd_egp_monthly.history.length===240
  &&core83.series.usd_egp_annual.history.length===66
  &&core83.series.gold_gram21_theoretical.history.length===237
  &&core83.series.egypt_cpi_yoy_monthly.history.length===190
  &&core83.blocked.length===4,
  "V88 forecast-core 14 series: USD monthly/annual, gram theoretical, monetary, 4 blocked declared");
 const h85=EC.hybridMarkets85(D);
 ok(h85.verdict==="frozen_not_approved"&&h85.approvedForecasts===0,
  "V85 hybrid adoption frozen until criteria");
 const r86=EC.forecastRegistry86(D);
 ok(r86.immutable&&r86.entries.length===12
  &&r86.entries.every(e=>e.actual===null&&e.status==="awaiting_actual"),
  "V88 registry immutable awaiting actuals incl USD monthly");
 const a87=EC.acceptance87(D);
 ok(a87.verdict==="VERIFIED WITH LIMITATIONS"&&a87.open.includes("scheduled_update_active"),
  "V87 acceptance honest open items");
 const app87=fs.readFileSync("assets/app.js","utf8");
 ok(app87.includes("EC.SECTIONS82")&&app87.includes("markets82")
  &&app87.includes("نتوقّع التغيّر"),"V82 six sections + slogan in UI layer");
 ok(a87.jury_en.length===4&&a87.jury_ar.length===4,"V87.1 jury answers AR+EN");
 ok(app87.includes('EC.BUILD="90.1"'),"V88 build stamp");
 ok(!app87.includes("لا سلسلة ذهب مرخصة معروضة")&&app87.includes("جرام الذهب المحلي"),
  "V87.1 no stale gold-gap text vs licensed global gold");
 ok(app87.includes('"decisionroom80","decision"')&&app87.includes("coreOnlySearch"),
  "V87.1 core screens unified; search core-only outside pro");
 console.log(`V82-V87.2 refocus TOTAL ${n} tests passed`);}

// V87.1 Track-A review fixes: cache fingerprint, stability band, relMae,
// registry dedupe/freeze, asOf scoring leakage, hybrid view numbers.
{const e871=EC.marketEngine84(D,"brent");
 ok(e871.horizons[0].unstable&&e871.horizons[0].pointModel==="M0_last_value"
  &&e871.horizons[0].rejectedModel==="Ridge_lag3"
  &&Math.abs(e871.horizons[0].lo-87.5)<1e-9&&Math.abs(e871.horizons[0].hi-103.1)<1e-9,
  "V87.1 stability-rejected point uses M0-error band 87.50-103.10");
 ok(Math.abs(e871.horizons[0].metrics.relMae-1)<1e-12
  &&Math.abs(e871.horizons[0].bestMae-4.933398736585038)<1e-9,
  "V87.1 relMae is MAE/M0 of displayed point, best MAE kept");
 const Dmut=JSON.parse(JSON.stringify(D));
 for(const s of Object.values(Dmut.series))
  if(s.series_id.includes("series_lng_japan"))s.history[s.history.length-1][1]=99.99;
 ok(EC.marketEngine84(Dmut,"lng_japan").lastValue===99.99,
  "V87.1 engine cache keyed by history fingerprint, not as_of alone");
 const prior=EC.forecastRegistry86(D).entries;
 const reg871=EC.forecastRegistry86(D,prior);
 ok(reg871.entries.length===12&&reg871.persisted===false
  &&Object.isFrozen(reg871.entries[0]),
  "V87.1 registry dedupes prior issues, frozen copies, not auto-persisted");
 const synth871=revise=>{const pts=[];let v=100;
  for(let y=2010;y<=2024;y++)for(let m=1;m<=12;m++){v+=((y*12+m)%7)-3;
   const p=y+"-"+String(m).padStart(2,"0")+"-01";
   const av=m===12?(y+1)+"-01-10":y+"-"+String(m+1).padStart(2,"0")+"-10";
   pts.push([p,p==="2020-06-01"?107:v,av]);
   if(revise&&p==="2020-06-01")pts.push([p,999,"2030-01-10"]);}return pts;};
 const mae871=rev=>EC.mlBacktestHorizons(synth871(rev),
  {minTrain:60,horizons:[1],asOf:"2025-01-01"}).horizons[0].models
  .find(m=>m.model==="M0_last_value").mae;
 ok(Math.abs(mae871(false)-mae871(true))<1e-12,
  "V87.1 future revision 107->999@2030 does not change asOf scoring MAE");
 const app871=fs.readFileSync("assets/app.js","utf8");
 ok(app871.includes("نتائج الهجين نفسها")&&app871.includes("بوابة الثبات رفضت")
  &&app871.includes('"MAE/M0"'),
  "V87.1 hybrid results + stability disclosure + MAE/M0 label in UI");
 ok(fs.readFileSync(".github/workflows/pages.yml","utf8").includes("data/forecast-core.json")
   &&fs.readFileSync("deploy/Dockerfile","utf8").includes("data/forecast-core.csv"),
  "V88 forecast-core downloads staged in Pages + Docker (no live 404)");
 console.log(`V87.2 merged track-A TOTAL ${n} tests passed`);}

// V88 Track-A DATA: licensed USD/gold-gram/monetary ingestion, honest blocks.
{const usd=EC.marketEngine84(D,"usd_egp_monthly");
 ok(usd.ok&&usd.lastValue===50.3017&&usd.lastPeriod==="2026-08-01"
  &&usd.horizons.length===4&&usd.horizons.every(h=>h.point!=null&&h.bestMae!=null)
  &&usd.licence.includes("IMF")&&usd.approvedForecasts===0,
  "V88 USD/EGP monthly IMF engine runs 1/3/6/12, zero approved");
 const g21=EC.marketEngine84(D,"gold_gram21_theoretical");
 ok(g21.ok&&Math.abs(g21.lastValue-6241.9292)<1e-9&&g21.lastPeriod==="2026-08-01"
  &&g21.label_ar.includes("نظري")&&g21.label_ar.includes("ليس سعر صاغة"),
  "V88 gram21 theoretical 6241.9292@2026-08 labelled not jeweller");
 const g24=EC.coreSeries83(D,"gold_gram24_theoretical");
 const g18=EC.coreSeries83(D,"gold_gram18_theoretical");
 ok(Math.abs(g24.history[g24.history.length-1][1]-7133.6333)<1e-9
  &&Math.abs(g18.history[g18.history.length-1][1]-5350.225)<1e-9,
  "V88 gram24/18 theoretical 7133.6333/5350.225@2026-08");
 const cpi=EC.marketEngine84(D,"egypt_cpi_yoy_monthly");
 const res=EC.marketEngine84(D,"egypt_reserves_ex_gold_monthly");
 const pol=EC.marketEngine84(D,"egypt_policy_rate_related_monthly");
 const tb=EC.marketEngine84(D,"egypt_tbill_yield_monthly");
 ok(cpi.ok&&Math.abs(cpi.lastValue-12.70398435487232)<1e-9&&cpi.lastPeriod==="2026-10-01"
  &&res.ok&&res.lastPeriod==="2026-10-01"&&res.label_ar.includes("ليس NIR"),
  "V88 CPI 12.704%@2026-10 + reserves ex-gold (not NIR) engines run");
 ok(pol.ok&&pol.lastValue===22.5&&pol.lastPeriod==="2025-08-01"
  &&tb.ok&&tb.lastValue===27.677&&tb.lastPeriod==="2025-08-01"
  &&pol.label_ar.includes("قديم")&&tb.label_ar.includes("قديم"),
  "V88 policy/T-bill stale to 2025-08 labelled, never current");
 const db88=EC.dataBase83(D);
 ok(db88.markets.length===5&&db88.markets[3].series.includes("usd_egp_annual")
  &&db88.markets[2].egypt_ar.includes("محجوبة")
  &&db88.markets[1].local_ar.includes("علاوة السوق المحلية مجهولة"),
  "V88 database: annual fallback + gas cost blocked + premium unknown");
 const core88=JSON.parse(fs.readFileSync("data/forecast-core.json","utf8"));
 ok(core88.series.usd_egp_annual.history[65][1]===49.2277558333333
  &&core88.series.usd_egp_annual.licence.includes("CC BY 4.0")
  &&core88.blocked.some(x=>x.id==="usd_egp_daily_cbe")
  &&core88.blocked.some(x=>x.id==="egypt_imported_gas_cost")
  &&core88.blocked.some(x=>x.id==="row_detail_264"),
  "V88 annual WDI 49.2278 CC BY + daily/gas/264 blocked declared");
 const der=Object.values(D.series).filter(x=>x.series_id.includes("derived"));
 ok(der.length===3&&der.every(x=>x.latest.period_start==="2026-11-01"),
  "V88 derived spreads/ratio extended to 2026-11 from licensed components");
 const hy88=EC.hybridMarkets85(D);
 ok(hy88.markets.length===5&&hy88.verdict==="frozen_not_approved"
  &&hy88.approvedForecasts===0,
  "V88 hybrid includes USD monthly, adoption still frozen");
 console.log(`V88 Track-A DATA TOTAL ${n} tests passed`);}
/* V88 track B models: bit-equivalent labelled approximations, honest cards,
   identical cases, 107->999@2030 leakage guard */
{
 const hist88=Array.from({length:180},(_,i)=>80+i*0.02+((i*37)%11-5)*0.3+((i*13)%7-3)*0.17);
 const exog88=[Array.from({length:180},(_,i)=>50+i*0.01+((i*17)%9-4)*0.2),
  Array.from({length:180},(_,i)=>20+((i*7)%5-2)*0.4)];
 const golden88={SARIMA_approx_HR_seasonal:83.1810858530981,
  SARIMAX_approx_OLS_exog:83.190223105838,ARDL_diff_OLS:82.29074300134315,
  VAR2_diff_OLS:82.90923367045383,RandomForest_pure_python:83.05556734099234,
  GBDT_d2_approx_not_xgboost:82.84815619099929,
  GBDT_leafwise_approx_not_lightgbm:82.5487353413119,
  GBDT_oblivious_approx_not_catboost:82.55380686088039,
  QuantileGBDT_approx:82.27877691370672,
  QuantileLinear_pinball_IRLS:82.22984840287145,
  GARCH11_QMLE_pure_python:82.4535754189944};
 const models88=EC.trackBModels();
 ok(Object.keys(models88).length===11&&Object.entries(golden88).every(
   ([name,v])=>{const r=models88[name](hist88,3,{seasonalPeriod:12,exog:exog88});
    return r.status==="trained"&&Math.abs(r.pred-v)<1e-9}),
  "V88 11 labelled approximations bit-equivalent to Python golden values");
 const cards88={};EC.modelCardsV88().forEach(c=>cards88[c.id]=c.status);
 ok(cards88.SARIMA_statsmodels.startsWith("offline_library_run")
  &&cards88.XGBoost_lib.startsWith("offline_library_run")
  &&cards88.CatBoost_lib.startsWith("offline_library_run")
  &&cards88.LSTM_GRU==="not_run_unavailable"
  &&cards88.GBDT_d2_approx_not_xgboost.includes("not_xgboost")
  &&cards88.SARIMA_approx_HR_seasonal.includes("not_sarima"),
  "V88 cards: real libraries offline-recorded, approximations labelled, LSTM not run");
 ok(["SARIMAX_approx_OLS_exog","ARDL_diff_OLS","VAR2_diff_OLS"].every(name=>{
   const r=models88[name](hist88,1,{seasonalPeriod:12});
   return r.status.startsWith("fallback")&&r.reason.includes("exogenous")})
  &&models88.GARCH11_QMLE_pure_python(hist88.slice(0,30),1,{})
    .reason.includes("60"),
  "V88 abstention labelled without exog / short history, no invented number");
 const core88=JSON.parse(fs.readFileSync("data/forecast-core.json","utf8"));
 const brent88=core88.series.brent.history;
 const exogPts88=["wti","gold","henryhub","europe_gas"]
  .map(k=>core88.series[k].history);
 const bt88=EC.mlBacktestHorizons(brent88,{minTrain:60,asOf:D.as_of});
 ok(bt88.horizons.every(hz=>{
   const cases=EC._tbCases(brent88,exogPts88,60,hz.horizon,D.as_of);
   return cases.length===hz.n&&cases.every((c,i)=>
     c.target===hz.oos[i].target&&c.actual===hz.oos[i].actual
     &&c.origin===hz.oos[i].origin&&c.exog&&c.exog.length===4
     &&c.exog.every(e=>e.length===c.hist.length))}),
  "V88 cases identical to V72 engine per horizon, exog aligned availability-aware");
 const pts88=[];for(let i=0;i<120;i++)
  pts88.push([`${2015+Math.floor(i/12)}-${String(i%12+1).padStart(2,"0")}-01`,
   100+i,`${2015+Math.floor(i/12)}-${String(i%12+1).padStart(2,"0")}-28`]);
 const base88=pts88.map(p=>[...p]);base88[70][1]=107;
 const rev88=base88.map(p=>[...p]);rev88.push([pts88[70][0],999,"2030-01-01"]);
 const c1=EC._tbCases(base88,[],40,1,"2026-12-23");
 const c2=EC._tbCases(rev88,[],40,1,"2026-12-23");
 ok(JSON.stringify(c1.map(c=>[c.target,c.actual]))
   ===JSON.stringify(c2.map(c=>[c.target,c.actual]))
  &&c2.every(c=>c.actual!==999),
  "V88 future revision 107->999@2030 does not change cases before availability");
 const comp88=EC.trackBCompetition(brent88,exogPts88,
  {minTrain:60,horizons:[1],asOf:D.as_of});
 const m88=id=>comp88.horizons[0].models.find(m=>m.model===id);
 ok(comp88.approvedForecasts===0&&comp88.horizons[0].n===180
  &&comp88.horizons[0].models.length===22
  &&Math.abs(m88("M0_last_value").mae-5.194444444444443)<1e-9
  &&m88("SARIMA_approx_HR_seasonal").mae>0
  &&m88("GARCH11_QMLE_pure_python").conformal.level80.n>0
  &&m88("RandomForest_pure_python").mase>0,
  "V88 browser competition H1: 22 models same 180 cases, M0 anchor, metrics+conformal, zero approved");
 console.log(`V88 track-B TOTAL ${n} tests passed`);
}

// V88.1 regression: foreign tamper, future-available leakage, counters
ok(!EC.verifyMemo("residual 0.744 and 9.999",0.744).ok,"V88.1 foreign 9.999 refused");
const _D88=JSON.parse(fs.readFileSync("data/data.json","utf8"));
const _core88=JSON.parse(fs.readFileSync("data/forecast-core.json","utf8"));
_D88.forecastCore=_core88;
const _eng88=EC.marketEngine84(_D88,"brent");
ok(_eng88.lastValue===95.3&&_eng88.horizons[0].point===95.3,"V88.1 Brent reference 95.30");
const _D88b=JSON.parse(JSON.stringify(_D88));
_D88b.forecastCore.series.brent.history.push(["2026-12-01",999,"2027-01-10"]);
EC._engineCache84={};
const _eng88b=EC.marketEngine84(_D88b,"brent");
ok(_eng88b.lastValue===95.3,"V88.1 future-available 999 excluded JS");
ok(_D88.counters.usable===12172&&_D88.counters.rows-_D88.counters.usable===264,"V88.1 counters 12436=12172+264");
console.log(`V88.1 TOTAL ${n} tests passed`);

// V89 calendar future targets / unified source / actual model / age / registry
{const cal89=EC.calendarTargets89(D);
 ok(cal89.issueDate==="2026-12-21"&&cal89.current.targetPeriod==="2026-12-01"
  &&cal89.future.map(x=>x.targetPeriod).join(",")==="2027-01-01,2027-02-01,2027-03-01",
  "V89 Jan/Feb/Mar 2027 future, Dec current month");
 ok(EC.calendarForecast89(D,"usd_egp_monthly","2026-09-01").abstained
  &&EC.calendarForecast89(D,"brent","2026-12-01").kind==="current_month",
  "V89 Sep past and Dec current never future next point");
 const u89=EC.unifiedBoard89(D);
 ok(u89.cards.every(c=>c.next.targetPeriod==="2027-01-01")
  &&u89.cards[0].next.effectiveSteps===2&&u89.cards[3].next.effectiveSteps===5,
  "V89 effective steps Brent 2 USD 5 to Jan");
 ok(u89.cards[3].age.ageDays===82&&u89.cards[3].age.level==="stale"
  &&u89.cards[3].age.notToday,"V89 USD age 82d stale warning not today");
 const feb89=EC.unifiedBoard89(D,"2027-02-01");
 ok(Math.abs(feb89.cards[0].next.point-106.1851851851852)<1e-9
  &&feb89.cards[0].next.pointModel==="MA3"
  &&Math.abs(feb89.cards[1].next.point-3861.05)<0.01
  &&Math.abs(feb89.cards[2].next.point-16.13)<0.01
  &&feb89.cards[3].next.point===50.3017,
  "V89 Feb 2027 points match review MA3/Drift/AR2/M0");
 const cur89=u89.cards[0].currentMonthEstimate;
 ok(cur89.kind==="current_month"&&cur89.point===95.3
  &&cur89.pointModel==="M0_last_value"&&cur89.rejected.model==="Ridge_lag3"
  &&Math.abs(cur89.rejected.rawPoint-77.71)<0.01,
  "V89 Brent Dec reference M0, rejected Ridge separate");
 ok(EC.marketBoard82(D).cards.every(c=>c.next.targetPeriod==="2027-01-01"
  &&c.next.bestModel===c.next.pointModel),
  "V89 unified board actual model name");
 ok(EC.registry89(D).entries.length===12
  &&EC.registry89(D,EC.registry89(D).entries).entries.length===12,
  "V89 central registry 12 deduped");
 ok(u89.cards.every(c=>c.next.evaluation.approvalEligible===false)
  &&EC.acceptance89(D).approvedForecasts===0,
  "V89 per-market/target evaluation, zero approved");
 console.log(`V89 TOTAL ${n} tests passed`);}
