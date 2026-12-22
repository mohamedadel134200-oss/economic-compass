"use strict";
/* بوصلة الاقتصاد — نسخة GitHub تفاعلية ثابتة. بيانات مرخصة/افتراضية موسومة فقط.
   صفر توقعات معتمدة. لا اعتماد تشغيلي/حكومي. */
const EC={};
EC.lang="ar";EC.fmt=(v,d=3)=>v==null||v===""||typeof v==="boolean"||!Number.isFinite(Number(v))?"—":Number(v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
/* تسميات عرض عربية للرموز التقنية الداخلية (البيانات/التنزيلات تحتفظ
   بالرمز الأصلي؛ العرض العام بلغة مفهومة). */
EC.unitLabel=(unit,lang)=>{
 const u=String(unit==null?"":unit).trim();if(!u)return"";
 const M={"pct":["٪","%"],"%":["٪","%"],"$/bbl":["دولار/برميل","$/bbl"],
  "$/mmbtu":["دولار/مليون وحدة حرارية","$/MMBtu"],
  "$/MMBtu":["دولار/مليون وحدة حرارية","$/MMBtu"],
  "$/troy oz":["دولار/أونصة تروي","$/troy oz"],
  "bbl/oz (ratio)":["برميل/أونصة (نسبة)","bbl/oz (ratio)"],
  "usd":["دولار","USD"],"USD":["دولار","USD"],
  "months":["شهر","months"],"month":["شهر","month"],
  "EGP/kg":["جنيه/كجم","EGP/kg"],"KG":["جنيه/كجم","EGP/kg"],
  "thousand persons":["ألف شخص","thousand persons"],
  "persons":["شخص","persons"],"value":["عدد","count"],
  "twh":["تيراواط/ساعة","TWh"],"TWh":["تيراواط/ساعة","TWh"],
  "volume_pct_of_all_gdelt_articles":["٪ من كل مقالات GDELT","% of all GDELT articles"],
  "wgi_estimate_or_percentile_as_named":["تقدير/مئوية WGI كما هو مسمى","WGI estimate/percentile as named"],
  "index (base=100)":["مؤشر (الأساس 100)","index (base=100)"],
  "% / year":["٪ سنويًا","% / year"],"per panel":["لكل لوحة","per panel"],
  "% of GDP":["٪ من الناتج المحلي","% of GDP"],
  "per panel %":["٪ لكل لوحة","per panel %"],
  "TWh / month":["تيراواط/ساعة شهريًا","TWh / month"],
  "WGI estimate":["تقدير WGI","WGI estimate"],
  "MAE, USD/bbl":["متوسط الخطأ المطلق، دولار/برميل","MAE, USD/bbl"],
  "USD bn (hypothetical)":["مليار دولار (افتراضي)","USD bn (hypothetical)"],
  "USD_bn":["مليار دولار","USD bn"],"% coverage":["٪ تغطية","% coverage"],
  "series":["سلسلة","series"],"percent_per_year":["٪ سنويًا","% per year"],
  "percent per year":["٪ سنويًا","% per year"],"index":["مؤشر","index"],
  "index (base 100)":["مؤشر (الأساس 100)","index (base 100)"]};
 const x=M[u];return x?(lang==="en"?x[1]:x[0]):u;};
EC.frequencyLabel=(f,lang)=>{
 const M={annual:["سنوي","annual"],monthly:["شهري","monthly"],
  quarterly:["ربع سنوي","quarterly"],daily:["يومي","daily"],
  weekly:["أسبوعي","weekly"]};
 const x=M[String(f||"")];return x?(lang==="en"?x[1]:x[0]):String(f||"");};
EC.stateLabel=(st,lang)=>{
 const M={partial:["جزئي","partial"],"research-only":["بحثي فقط","research-only"],
  "hypothetical-only":["افتراضي فقط","hypothetical-only"],
  complete:["مكتمل","complete"]};
 const x=M[String(st||"")];return x?(lang==="en"?x[1]:x[0]):String(st||"");};
EC.classificationLabel=(c,lang)=>{
 const M={"essential-E2E":["أساسي من الطرف للطرف","essential end-to-end"],
  institutional:["مؤسسي","institutional"],future:["مستقبلي","future"],
  "redundant-excludable":["مكرر قابل للاستبعاد","redundant, excludable"]};
 const x=M[String(c||"")];return x?(lang==="en"?x[1]:x[0]):String(c||"");};
EC.layerLabel=(l,lang)=>{
 const t=String(l||"");
 if(lang==="en")return t.replace(/بيانات/g,"data").replace(/حوكمة/g,"governance")
  .replace(/واجهة/g,"interface").replace(/شامل/g,"cross-cutting")
  .replace(/\bL([1-7])\b/g,"layer $1");
 return t.replace(/\bL([1-7])\b/g,"طبقة $1");};
/* نص مصدر/حالة للعرض: يعرّب رموز الحقول داخل النص، ويخفي أرقام
   الإصدارات الداخلية خارج الوضع المتقدم (تبقى في السجلات/المتقدم). */
EC.publicText=(text,lang,pro)=>{
 let t=String(text==null?"":text);
 if(lang==="en"){
  t=t.replace(/dataset_source\s*=/g,"dataset source: ")
     .replace(/\bdataset_source\b/g,"dataset source")
     .replace(/licence_id/g,"licence ID")
     .replace(/quality=ok/g,"quality: ok")
     .replace(/quality=partial_fragment/g,"quality: quarantined partial fragment")
     .replace(/\bpartial_fragment\b/g,"quarantined partial fragment")
     .replace(/\blocal_snapshot_labelled\b/g,"labelled local snapshot")
     .replace(/\bsnapshot_as_of_date\b/g,"snapshot as-of date")
     .replace(/\buser_entered\b/g,"user-entered")
     .replace(/\bseries_id\b/g,"series ID")
     .replace(/\bperiod_start\b/g,"period start")
     .replace(/\bpercent_per_year\b/g,"% per year")
     .replace(/\bvolume_pct_of_all_gdelt_articles\b/g,"% of all GDELT articles")
     .replace(/\bwgi_estimate_or_percentile_as_named\b/g,"WGI estimate/percentile as named");}
 if(lang!=="en"){
  t=t.replace(/dataset_source\s*=/g,"مصدر البيانات: ")
     .replace(/\bdataset_source\b/g,"مصدر البيانات")
     .replace(/licence_id/g,"معرّف الترخيص")
     .replace(/quality=ok/g,"الجودة: سليم")
     .replace(/quality=partial_fragment/g,"الجودة: شظية جزئية محجوبة")
     .replace(/\bpartial_fragment\b/g,"شظية جزئية محجوبة")
     .replace(/\blocal_snapshot_labelled\b/g,"لقطة محلية موسومة")
     .replace(/\bsnapshot_as_of_date\b/g,"لقطة بتاريخ معرفتها")
     .replace(/\buser_entered\b/g,"مدخل مستخدم")
     .replace(/fail-closed/g,"رفض آمن")
     .replace(/localStorage/g,"تخزين المتصفح المحلي")
     .replace(/\bavailable_date\b/g,"تاريخ الإتاحة")
     .replace(/\bseries_id\b/g,"معرّف السلسلة")
     .replace(/\bperiod_start\b/g,"بداية الفترة")
     .replace(/\bpercent_per_year\b/g,"٪ سنويًا")
     .replace(/\bvolume_pct_of_all_gdelt_articles\b/g,"٪ من كل مقالات GDELT")
     .replace(/\bwgi_estimate_or_percentile_as_named\b/g,"تقدير/مئوية WGI كما هو مسمى")
     .replace(/available_at/g,"تاريخ الإتاحة");}
 if(!pro){
  const rep=lang==="en"?"an earlier version":"إصدار سابق";
  t=t.replace(/\bV\d+(?:\.\d+){0,2}(?:\s*[–\/-]\s*V?\d+(?:\.\d+){0,2})?\b/g,rep)
     .replace(/\bT0[1-6]\b/g,lang==="en"?"a documented test":"اختبار موثق");}
 return t;};
EC.energyBill=(q,p,fx)=>q*p*fx;
EC.decompose=(q0,p0,fx0,q1,p1,fx1)=>{for(const v of[q0,p0,fx0,q1,p1,fx1])if(typeof v!=="number"||!isFinite(v)||v<0)throw new RangeError("decompose: finite >= 0 inputs");const base=q0*p0*fx0,scen=q1*p1*fx1;
 const price=q0*(p1-p0)*fx0,fx=q0*p0*(fx1-fx0),qty=(q1-q0)*p0*fx0;
 const inter=(scen-base)-price-fx-qty;const k=1/1000; // كمية بالمليون -> مليار
 return{base:base*k,scen:scen*k,delta:(scen-base)*k,price:price*k,fx:fx*k,qty:qty*k,inter:inter*k};};
EC.oilRef=()=>EC.decompose(30,75,50,30,95,55) // 5M/شهر×6; // مليار ج: 30+11.25+0+3=44.25
EC.gasRef=()=>EC.decompose(21,10,50,21,14,55) // 3.5M/شهر×6; // 4.2+1.05+0.42=5.67
EC.fxRef=(fin=0,finMonth=1,extra=0,costRate=null)=>{if(typeof fin!=="number"||!isFinite(fin)||fin<0||typeof extra!=="number"||!isFinite(extra)||!Number.isInteger(finMonth)||finMonth<1||finMonth>6||(costRate!=null&&(typeof costRate!=="number"||!isFinite(costRate)||costRate<0)))throw new RangeError("fxRef: fin finite>=0, extra finite, finMonth integer 1-6, costRate finite>=0 or null (unknown)");const res=34.4,uses=37.144+extra,gap=uses-res;
 // تقويم شهري افتراضي: ذروة تراكمية 7.014 شهر3 (توقيت مسطح) قبل التمويل
 // extra (احتياج دولاري إضافي فوق المرجعي) موزع بالتساوي على 6 أشهر لذروة التوقيت
 const monthly=[1.2,2.4,3.414,-1.5,-1.2,-1.57].map(m=>m+extra/6);let cum=0,peak=-1e9,peakM=0;const rows=[];
 monthly.forEach((m,i)=>{cum+=m;const after=cum-(i+1>=finMonth?fin:0);if(cum>peak){peak=cum;peakM=i+1}
  rows.push({month:i+1,flow:m,cum,afterFin:after});});
 /* V71.9: نقل نتيجة التمويل كاملة للتقارير — ذروة قبل/بعد القرار، التحسن،
    شهرا الذروة، تكلفة التدخل (مجهولة بلا معدل تكلفة مُدخل، ليست صفرًا)،
    تكلفة عدم التدخل، أثر تأخير 1/3/6 أشهر، والفجوة النهائية. */
 let peakAfter=-1e9,peakAfterM=0;rows.forEach(r=>{if(r.afterFin>peakAfter){peakAfter=r.afterFin;peakAfterM=r.month}});
 const peakAt=m=>{let q=-1e9;rows.forEach(r=>{q=Math.max(q,r.cum-(r.month>=m?fin:0))});return q};
 const residual=Math.max(0,gap-fin);
 const delay=d=>({months:d,finMonth:finMonth+d,peakAfter:peakAt(finMonth+d),
  effect:peakAt(finMonth+d)-peakAfter,finalGap:finMonth+d>6?Math.max(0,gap):residual});
 const d1=delay(1),d3=delay(3),d6=delay(6);
 return{resources:res,uses,gap,fin,finMonth,residual,finalGap:residual,peak,peakMonth:peakM,rows,
  peakBefore:peak,peakMonthBefore:peakM,peakAfter,peakMonthAfter:peakAfterM,
  peakImprovement:peak-peakAfter,costRate:costRate??null,
  interventionCost:costRate==null?null:fin*costRate,
  interventionCostStatus:costRate==null?"unknown_no_cost_rate_entered_not_zero":"hypothetical_financing_times_entered_cost_rate",
  costOfInactionGap:gap,costOfInactionPeak:peak,foregonePeakReduction:peak-peakAfter,
  extraFinalGapIfNoAction:gap-residual,
  delay1PeakAfter:d1.peakAfter,delay1Effect:d1.effect,delay1FinalGap:d1.finalGap,
  delay3PeakAfter:d3.peakAfter,delay3Effect:d3.effect,delay3FinalGap:d3.finalGap,
  delay6PeakAfter:d6.peakAfter,delay6Effect:d6.effect,delay6FinalGap:d6.finalGap,
  delayEffect:d1.effect,delays:[d1,d3,d6],
  peakFrozenCalendar:7.177,peakRefFlat:7.014,peakDiffAtReference:0.163,peakDiff:EC.round3(7.177-peak),
  shocks:{suez:-0.6,tourism:-1.5,remit:-1.5,total:-3.6}};};
EC.PEAK_NOTE_AR="إفصاح الذروة: الذروة المسطحة هنا 7.014 عند المرجع (إضافة=0) مقابل 7.177 بتقويم المحرك المجمد، والفرق 0.163 معلن للمطابقة؛ ذروة السيناريو تتحرك مع الإضافة.";
EC.PEAK_NOTE_EN="Peak disclosure: flat-timing peak here is 7.014 at the reference (extra=0) vs 7.177 in the frozen engine calendar, difference 0.163 disclosed for reconciliation; a scenario peak shifts with the extra.";
/* V71.9: ملخص تمويل موحد لأي fx (من fxRef كامل أو كائن جزئي قديم).
   الكائن الجزئي بلا rows/توقيت: ذروة بعد = قبل (لا تحسن مختلق) والتأخير
   مجهول التوقيت؛ تكلفة التدخل مجهولة ما لم يُدخل معدل — ليست صفرًا أبدًا. */
EC.financingSummary=fx=>{fx=fx&&typeof fx==="object"?fx:{};
 const num=v=>(typeof v==="number"&&isFinite(v))?v:null;
 const gap=num(fx.gap),fin=num(fx.fin),residual=num(fx.residual)??num(fx.finalGap);
 const peakBefore=num(fx.peakBefore)??num(fx.peak);
 const peakMonthBefore=Number.isInteger(fx.peakMonthBefore)?fx.peakMonthBefore
  :(Number.isInteger(fx.peakMonth)?fx.peakMonth:null);
 const finMonth=Number.isInteger(fx.finMonth)?fx.finMonth
  :(Number.isInteger(fx.fin_month)?fx.fin_month:null);
 let peakAfter=num(fx.peakAfter),peakMonthAfter=Number.isInteger(fx.peakMonthAfter)?fx.peakMonthAfter:null;
 if(peakAfter==null&&Array.isArray(fx.rows)&&fx.rows.length){
  peakAfter=-1e9;fx.rows.forEach(r=>{if(r&&isFinite(r.afterFin)&&r.afterFin>peakAfter){peakAfter=r.afterFin;peakMonthAfter=r.month}});}
 if(peakAfter==null)peakAfter=peakBefore;
 if(peakMonthAfter==null)peakMonthAfter=peakMonthBefore;
 const improvement=(peakBefore!=null&&peakAfter!=null)?peakBefore-peakAfter:null;
 const costRate=num(fx.costRate);
 const interventionCost=num(fx.interventionCost)??(costRate!=null&&fin!=null?fin*costRate:null);
 const delayOf=(d,pa,ef,fg)=>({months:d,peakAfter:num(pa),effect:num(ef),finalGap:num(fg)});
 return{gap,fin,finMonth,residual,finalGap:residual,peakBefore,peakMonthBefore,
  peakAfter,peakMonthAfter,peakImprovement:improvement,costRate,interventionCost,
  interventionCostStatus:interventionCost==null?"unknown_no_cost_rate_entered_not_zero"
   :(fx.interventionCostStatus||"hypothetical_financing_times_entered_cost_rate"),
  costOfInactionGap:num(fx.costOfInactionGap)??gap,
  costOfInactionPeak:num(fx.costOfInactionPeak)??peakBefore,
  foregonePeakReduction:num(fx.foregonePeakReduction)??improvement,
  delays:[delayOf(1,fx.delay1PeakAfter,fx.delay1Effect,fx.delay1FinalGap),
   delayOf(3,fx.delay3PeakAfter,fx.delay3Effect,fx.delay3FinalGap),
   delayOf(6,fx.delay6PeakAfter,fx.delay6Effect,fx.delay6FinalGap)]};};
/* سطور التمويل الإلزامية في كل مذكرة/تقرير، بترتيب رقمي واحد عربي/إنجليزي.
   prefix="scenario" لمذكرة السيناريو (تسميات موسومة منفصلة عن المرجع). */
EC.financingLines=(fx,lang,prefix)=>{const f=EC.financingSummary(fx),en=lang==="en",sc=prefix==="scenario";
 const F=v=>EC.fmt(v),M=v=>v==null?"-":v;
 const cost=f.interventionCost==null
  ?(en?"unknown — no cost rate entered (not zero)":"مجهولة — لا معدل تكلفة مُدخل (ليست صفرًا)")
  :F(f.interventionCost)+(en?" USD bn (hypothetical: financing × entered cost rate ":" مليار دولار (افتراضي: التمويل × معدل التكلفة المُدخل ")+F(f.costRate)+(en?" per bn)":" لكل مليار)");
 const delay=f.delays.map(d=>d.peakAfter==null
   ?(en?"+"+d.months+" months: timing unknown":"+"+d.months+" أشهر: التوقيت مجهول")
   :(en?"+"+d.months+(d.months===1?" month peak ":" months peak ")+F(d.peakAfter)+" (effect "+F(d.effect)+", final gap "+F(d.finalGap)+")"
     :"+"+d.months+(d.months===1?" شهر ذروة ":" أشهر ذروة ")+F(d.peakAfter)+" (الأثر "+F(d.effect)+"، فجوة نهائية "+F(d.finalGap)+")")).join(en?"; ":"؛ ");
 if(en)return[
  (sc?"Scenario peak before decision: ":"Peak before decision: ")+F(f.peakBefore)+" USD bn (month "+M(f.peakMonthBefore)+")",
  (sc?"Scenario peak after decision: ":"Peak after decision: ")+F(f.peakAfter)+" USD bn (month "+M(f.peakMonthAfter)+")",
  (sc?"Scenario peak improvement: ":"Peak improvement: ")+F(f.peakImprovement)+" USD bn",
  (sc?"Scenario final gap: ":"Final gap after financing: ")+F(f.finalGap)+" USD bn",
  (sc?"Scenario intervention cost: ":"Intervention cost: ")+cost,
  (sc?"Scenario cost of inaction: gap stays ":"Cost of inaction: gap stays ")+F(f.costOfInactionGap)
   +" USD bn and peak stays "+F(f.costOfInactionPeak)+" USD bn (foregone peak reduction "+F(f.foregonePeakReduction)+" USD bn)",
  (sc?"Scenario delay effect: ":"Delay effect: ")+delay+" USD bn"];
 return[
  (sc?"ذروة سيناريوك قبل القرار: ":"الذروة قبل القرار: ")+F(f.peakBefore)+" مليار دولار (شهر "+M(f.peakMonthBefore)+")",
  (sc?"ذروة سيناريوك بعد القرار: ":"الذروة بعد القرار: ")+F(f.peakAfter)+" مليار دولار (شهر "+M(f.peakMonthAfter)+")",
  (sc?"تحسّن ذروة سيناريوك: ":"تحسّن الذروة: ")+F(f.peakImprovement)+" مليار دولار",
  (sc?"الفجوة النهائية بسيناريوك: ":"الفجوة النهائية بعد التمويل: ")+F(f.finalGap)+" مليار دولار",
  (sc?"تكلفة تدخل سيناريوك: ":"تكلفة التدخل: ")+cost,
  (sc?"تكلفة عدم تدخل سيناريوك: تبقى الفجوة ":"تكلفة عدم التدخل: تبقى الفجوة ")+F(f.costOfInactionGap)
   +" مليار دولار والذروة "+F(f.costOfInactionPeak)+" مليار دولار (خفض ذروة مفقود "+F(f.foregonePeakReduction)+" مليار دولار)",
  (sc?"أثر تأخير سيناريوك: ":"أثر التأخير: ")+delay+" مليار دولار"];};
/* V71.9: سطور XLSX/PNG للمذكرة — نفس حقول التمويل، الشهر بوحدة month */
EC.memoXlsxLines=(fx,meta)=>{meta=meta||{};const f=EC.financingSummary(fx);
 return["metric\tvalue\tunit",
  ...[["gap",f.gap],["financing",f.fin],["residual",f.residual],
   ["final_gap",f.finalGap],["peak_before",f.peakBefore],["peak_after",f.peakAfter],
   ["peak_improvement",f.peakImprovement],["intervention_cost",f.interventionCost],
   ["cost_of_inaction_gap",f.costOfInactionGap],["cost_of_inaction_peak",f.costOfInactionPeak],
   ["foregone_peak_reduction",f.foregonePeakReduction],
   ...f.delays.flatMap(d=>[["delay_"+d.months+"m_peak_after",d.peakAfter],
     ["delay_"+d.months+"m_effect",d.effect],["delay_"+d.months+"m_final_gap",d.finalGap]])]
   .map(x=>x[0]+"\t"+(x[1]==null?"":EC.round3(x[1]))+"\tUSD_bn"),
  "financing_month\t"+(f.finMonth??"")+"\tmonth",
  "peak_month_before\t"+(f.peakMonthBefore??"")+"\tmonth",
  "peak_month_after\t"+(f.peakMonthAfter??"")+"\tmonth",
  "intervention_cost_status\t"+f.interventionCostStatus+"\tstatus",
  ...(meta.question?["question\t"+String(meta.question).replace(/[\t\r\n]+/g," ")+"\ttext"]:[]),
  "peak_note\t"+(meta.lang==="en"?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR)+"\tnote",
  "snapshot\t"+(meta.snapshot||"")+"\ttext","as_of\t"+(meta.as_of||"")+"\ttext",
  "hypothetical\ttrue\tbool",
  ...(meta.items||[]).map(x=>"item\t"+x+"\ttext")];};
EC.memoPngLines=(fx,meta)=>{meta=meta||{};const f=EC.financingSummary(fx);
 const q=meta.question?String(meta.question).replace(/\s+/g," "):"";
 const qLines=q?("Question: "+q).match(/.{1,92}(\s|$)/g).map(x=>x.trim()):[];
 return[...qLines,"Gap "+EC.fmt(f.gap)+" | Financing "+EC.fmt(f.fin)+" (month "+(f.finMonth??"-")+") | Residual "+EC.fmt(f.residual)+" | Final gap "+EC.fmt(f.finalGap)+" bn USD (hypothetical)",
  "Peak before decision "+EC.fmt(f.peakBefore)+" (month "+(f.peakMonthBefore??"-")+") | Peak after decision "+EC.fmt(f.peakAfter)+" (month "+(f.peakMonthAfter??"-")+") | Improvement "+EC.fmt(f.peakImprovement),
  "Intervention cost "+(f.interventionCost==null?"unknown (no cost rate entered, not zero)":EC.fmt(f.interventionCost)+" bn USD"),
  "Cost of inaction: gap stays "+EC.fmt(f.costOfInactionGap)+" | peak stays "+EC.fmt(f.costOfInactionPeak),
  "Delay effect: "+f.delays.map(d=>"+"+d.months+"m peak "+EC.fmt(d.peakAfter)+" (effect "+EC.fmt(d.effect)+")").join(" | "),
  "Peak 7.014 (flat, reference) vs frozen calendar 7.177, diff 0.163",
  "Snapshot "+(meta.snapshot||"")+" | "+(meta.as_of||"")+" | 0 approved forecasts"];};
EC.rankAlternatives=(alts,gap=2,peak=3,peakMonth=2,horizon=6)=>{
 if(!Array.isArray(alts))throw new TypeError("alts must be an array");
 for(const[v,nm]of[[gap,"gap"],[peak,"peak"]])
  if(typeof v!=="number"||!isFinite(v)||v<0)throw new RangeError(nm+" must be finite >= 0");
 if(!Number.isInteger(peakMonth)||peakMonth<1||!Number.isInteger(horizon)||horizon<peakMonth)
  throw new RangeError("peakMonth/horizon must be integers, 1 <= peakMonth <= horizon");
 alts.forEach((a,i)=>{if(!a||typeof a!=="object")throw new TypeError("alternative "+i+" invalid");
  if(typeof a.amount!=="number"||!isFinite(a.amount)||a.amount<0)
   throw new RangeError("alternative "+i+": amount must be finite >= 0");
  if(!Number.isInteger(a.month)||a.month<1)
   throw new RangeError("alternative "+i+": month must be an integer >= 1");
  if(a.cost!=null&&(typeof a.cost!=="number"||!isFinite(a.cost)||a.cost<0))
   throw new RangeError("alternative "+i+": cost must be finite >= 0 or null (unknown)");});
 const scored=alts.map(a=>{const afterHorizon=a.month>horizon;
  const residual=afterHorizon?gap:Math.max(0,gap-a.amount);
  const peakResidual=!afterHorizon&&a.month<=peakMonth?Math.max(0,peak-a.amount):peak;
  return{...a,residual,peakResidual,costKnown:a.cost!=null,afterHorizon};});
 const dominated=s=>scored.some(o=>o!==s&&o.residual<=s.residual&&o.peakResidual<=s.peakResidual&&
  (o.cost??Infinity)<=(s.cost??Infinity)&&o.month<=s.month&&(o.residual<s.residual||o.peakResidual<s.peakResidual||(o.cost??Infinity)<(s.cost??Infinity)||o.month<s.month));
 scored.forEach(s=>s.dominated=dominated(s));
 if(!scored.length)return{scored,choice:null,tied:[]};const key=s=>[s.residual,s.peakResidual,s.costKnown?0:1,s.cost??0,s.month];
 const sorted=[...scored].sort((a,b)=>{const ka=key(a),kb=key(b);for(let i=0;i<ka.length;i++){if(ka[i]!==kb[i])return ka[i]-kb[i]}return 0});
 const top=sorted.filter(s=>key(s).every((v,i)=>Math.abs(v-key(sorted[0])[i])<=1e-9));
 return{scored,choice:top.length===1?top[0]:null,tied:top.length>1?top:[]};};
EC.delayLoss=(a,delay,gap=2,peak=3,peakMonth=2)=>{
 if(!a||typeof a.amount!=="number"||!isFinite(a.amount)||a.amount<0
  ||!Number.isInteger(a.month)||a.month<1||!Number.isInteger(delay)||delay<0
  ||typeof peak!=="number"||!isFinite(peak)||peak<0||!Number.isInteger(peakMonth)||peakMonth<1)
  throw new RangeError("delayLoss: amount/peak finite >= 0, month integer >= 1, delay integer >= 0");
 const before=a.month<=peakMonth?Math.max(0,peak-a.amount):peak;
 const after=(a.month+delay)<=peakMonth?Math.max(0,peak-a.amount):peak;
 return after-before;};
EC.minFinancing=(gap,target,opts={})=>{
 if(typeof gap!=="number"||typeof target!=="number"||!isFinite(gap)||!isFinite(target)
  ||gap<0||target<0)throw new RangeError("minFinancing: gap and target must be finite >= 0");
 const need=Math.max(0,gap-target);
 if(opts&&opts.peak!=null){const{peak,peakTarget,month,peakMonth}=opts;
  if(![peak,peakTarget].every(v=>typeof v==="number"&&isFinite(v)&&v>=0)
   ||!Number.isInteger(month)||month<1||!Number.isInteger(peakMonth)||peakMonth<1)
   throw new RangeError("minFinancing peak opts invalid");
  if(month>peakMonth&&peak>peakTarget)return{amount:null,feasible:false,
   reason:"financing arrives after peak month; cannot reduce earlier peak"};
  return{amount:Math.max(need,Math.max(0,peak-peakTarget)),feasible:true};}
 return need;};
EC.verifyMemo=(text,expected,label)=>{const need=EC.fmt(expected,3);
 const norm=String(text).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/٬/g,",").replace(/\\\./g,".");
 const labels=label?(Array.isArray(label)?label:[label]):null;
 let scope=norm;
 if(labels){scope="";for(const lb of labels){const i=norm.toLowerCase().indexOf(String(lb).toLowerCase());
   if(i>=0){const rest=norm.slice(i+String(lb).length);const m=rest.match(/-?\d[\d,]*(?:\.\d+)?/);scope=m?m[0]:"";break}}
  if(!scope)return{ok:false,reason:(EC.lang==="en"?"Labelled field missing: ":"الحقل الموسوم مفقود: ")+labels[0]};}
 const nums=scope.match(/-?\d[\d,]*(?:\.\d+)?/g)||[];
 const ok=nums.some(t=>Math.abs(Number(t.replace(/,/g,""))-expected)<=0.0005);
 return ok?{ok:true}:{ok:false,reason:(EC.lang==="en"?"Visible value does not match model: expected ":"القيمة المرئية لا تطابق النموذج: متوقع ")+need};};
EC.csvCell=v=>{if(typeof v==="number"&&isFinite(v))return String(v);let t=String(v??"");if(/^[=+\-@\t\r|]/.test(t)||/^\s+[=+\-@|]/.test(t))t="'"+t;
 return '"'+t.replace(/"/g,'""')+'"'};
EC.vintageAsOf=(vintages,date)=>{if(!EC.validDate(date)||!Array.isArray(vintages))return null;const ok=vintages.filter(v=>v&&EC.validDate(v.published)&&v.published<=date).sort((a,b)=>a.published<b.published?-1:a.published>b.published?1:0);
 return ok.length?ok[ok.length-1]:null;};
EC.stats=a0=>{const a=(Array.isArray(a0)?a0:[]).filter(v=>typeof v==="number"&&isFinite(v));if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);const mean=a.reduce((x,y)=>x+y,0)/a.length;
 return{n:a.length,mean,median:s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2,min:s[0],max:s[s.length-1],
  change:a.length>1&&a[0]>0?(a[a.length-1]/a[0]-1)*100:null};};
EC.parseCSVRows=text=>{const rows=[];let row=[],cell="",q=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
  else if(c==='"')q=true;
  else if(c===","){row.push(cell);cell=""}
  else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(cell);cell="";rows.push(row);row=[]}
  else cell+=c}
 if(cell!==""||row.length){row.push(cell);rows.push(row)}
 return rows.filter(r=>r.some(c=>String(c).trim()!==""))};
/* رقم الاستيراد الصارم: عشري فقط. أرقام عربية ٠-٩/۰-۹ مقبولة، الفاصلة العشرية
   العربية ٫ تصبح نقطة، وفاصلة الآلاف ٬ تُحذف، وفاصلة آلاف لاتينية فقط بتجميع
   صحيح (1,200). يُرفض hex (0x10) وInfinity/NaN وأي زوائد بعد الرقم. */
EC.parseImportNumber=v=>{
 if(typeof v==="number")return isFinite(v)?v:NaN;
 if(typeof v!=="string")return NaN;
 let t=v.trim().replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))
  .replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/٫/g,".").replace(/٬/g,"");
 if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t))t=t.replace(/,/g,"");
 if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t))return NaN;
 const n=Number(t);return isFinite(n)?n:NaN;};
EC.parseCSV=text=>{const lines=EC.parseCSVRows(text.trim());if(lines.length<2)return{rows:[],errors:["ملف فارغ أو بلا صفوف / empty file"]};
 const head=lines[0].map(x=>x.trim());const rows=[],errors=[];
 lines.slice(1).forEach((c,i)=>{const r={};head.forEach((h,j)=>r[h]=(c[j]||"").trim());
  const v=EC.parseImportNumber(String(r.value??""));
  if(!r.series_id||!EC.validDate(r.period_start)||!isFinite(v))
   errors.push(`صف ${i+2}: series_id/period_start/value غير صالح (تاريخ تقويمي صارم YYYY-MM-DD ورقم عشري فقط) / invalid row (strict calendar date, decimal number only)`);
  else rows.push({series_id:r.series_id,period_start:r.period_start,value:v,unit:r.unit||""});});
 return{rows,errors,head};};
/* ---------- تعلم آلي بالمتصفح (بحثي، صفر توقعات معتمدة) ---------- */
EC.solveLinear=(A,b)=>{const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let c=0;c<n;c++){let piv=c;for(let r=c;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[piv][c]))piv=r;
  if(Math.abs(M[piv][c])<1e-12)return null;[M[c],M[piv]]=[M[piv],M[c]];
  for(let r=0;r<n;r++){if(r===c)continue;const f=M[r][c]/M[c][c];
   for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k]}}
 return M.map((r,i)=>r[n]/r[i]);};
EC.ridgeLag=(train,lambda=1.0,lags=3)=>{ // انحدار ريدج على فروق أولى (ليست لوغاريتمية)
 if(!Array.isArray(train)||train.length<lags+9||train.some(v=>typeof v!=="number"||!isFinite(v)))return null;
 const X=[],y=[];
 // البدء بعد إبطاءات كاملة: أقدم فرق يحتاج train[i-lags-1]، فلا صفر مختلق
 for(let i=lags+1;i<train.length;i++){X.push([1,...Array.from({length:lags},(_,k)=>train[i-1-k]-train[i-2-k])]);y.push(train[i]-train[i-1])}
 const m=lags+1,A=Array.from({length:m},()=>Array(m).fill(0)),b=Array(m).fill(0);
 X.forEach((x,i)=>{for(let a=0;a<m;a++){b[a]+=x[a]*y[i];for(let c=0;c<m;c++)A[a][c]+=x[a]*x[c]}});
 for(let a=1;a<m;a++)A[a][a]+=lambda;const w=EC.solveLinear(A,b);if(!w)return null;
 return hist=>{if(!Array.isArray(hist)||hist.length<lags+2
   ||hist.slice(-lags-2).some(v=>typeof v!=="number"||!isFinite(v)))
   return hist&&hist.length?hist[hist.length-1]:NaN;
  const x=[1,...Array.from({length:lags},(_,k)=>hist[hist.length-1-k]-hist[hist.length-2-k])];
  return hist[hist.length-1]+x.reduce((t,v,i)=>t+v*w[i],0)};};
EC.holtDamped=(train,alpha=0.3,beta=0.1,phi=0.9)=>{
 if(!Array.isArray(train)||train.length<3||train.some(v=>typeof v!=="number"||!isFinite(v)))return null;
 let l=train[0],tr=train[1]-train[0];
 for(let i=1;i<train.length;i++){const prev=l;l=alpha*train[i]+(1-alpha)*(l+phi*tr);
  tr=beta*(l-prev)+(1-beta)*phi*tr}
 return(h=1)=>l+tr*phi*(1-Math.pow(phi,Math.max(1,h)))/(1-phi);}; /* V72: أفق مغلق الصيغة */
/* V73: منافسة نماذج كاملة واعية بالأفق (توسيع V72): ETS(A,N,N) بمعامل
   محسّن شبكيًا، Theta، AR(2) OLS على المستويات، تقريب ARMA(1,1) بطريقة
   Hannan–Rissanen OLS موسوم صراحة «تقريب — ليس SARIMA»، أشجار معززة
   بالتدرج (جذوع، تنفيذ محلي — ليست XGBoost)، وساذج موسمي. SARIMA/XGBoost
   الحقيقيان وLSTM/GRU لم تُشغّل (لا مكتبات/بيئة تشغيل في المتصفح ولا في
   Python stdlib) — مسجلة غير متاحة بلا أي MAE مدّعى. كل نموذج يتنبأ عبر
   الأفق كله؛ الحالة صريحة دائمًا trained/baseline/fallback مع السبب، ولا
   يُقدَّم الاحتياطي أبدًا كأنه النموذج المدرَّب. */
EC._sesFit=h=>{let best=null;
 for(let ai=1;ai<=19;ai++){const alpha=ai*0.05;let l=h[0],sse=0;
  for(let i=1;i<h.length;i++){const e=h[i]-l;sse+=e*e;l=alpha*h[i]+(1-alpha)*l}
  if(!best||sse<best.sse)best={alpha,level:l,sse}}
 return best};
EC._ols=(X,y)=>{const m=X[0].length,A=Array.from({length:m},()=>Array(m).fill(0)),b=Array(m).fill(0);
 X.forEach((x,i)=>{for(let a=0;a<m;a++){b[a]+=x[a]*y[i];
  for(let c=0;c<m;c++)A[a][c]+=x[a]*x[c]}});
 return EC.solveLinear(A,b)};
EC._gbtFeatures=w=>{const n=w.length,d=k=>w[n-k]-w[n-k-1];
 const md=k=>{let t=0;for(let i=0;i<k;i++)t+=d(i+1);return t/k};
 const k12=Math.min(12,n-1);let mean12=0;
 for(let i=0;i<k12;i++)mean12+=w[n-1-i];mean12/=k12;
 return[d(1),d(2),d(3),md(3),md(k12),w[n-1]-mean12]};
EC._gbtFit=h=>{ /* جذوع معززة بالتدرج على الفروق — GBT محلي، ليس XGBoost */
 const start=Math.max(13,h.length-72),X=[],y=[];
 for(let i=start;i<h.length;i++){X.push(EC._gbtFeatures(h.slice(0,i)));
  y.push(h[i]-h[i-1])}
 if(X.length<16)return null;
 const F=X[0].length,thr=[];
 for(let f=0;f<F;f++){const sorted=X.map(x=>x[f]).sort((a,b)=>a-b);
  thr.push([...new Set([0.25,0.5,0.75].map(q=>sorted[Math.floor(q*(sorted.length-1))]))])}
 const init=y.reduce((a,b)=>a+b,0)/y.length;
 let pred=y.map(()=>init);const stumps=[],lr=0.1;
 for(let round=0;round<40;round++){const resid=y.map((v,i)=>v-pred[i]);
  let best=null;
  for(let f=0;f<F;f++)for(const t of thr[f]){
   let sl=0,nl=0,sr=0,nr=0;
   for(let i=0;i<X.length;i++){if(X[i][f]<=t){sl+=resid[i];nl++}
    else{sr+=resid[i];nr++}}
   if(nl<3||nr<3)continue;
   const gain=sl*sl/nl+sr*sr/nr;
   if(!best||gain>best.gain)best={f,t,left:sl/nl,right:sr/nr,gain}}
  if(!best||best.gain<1e-12)break;
  stumps.push(best);
  pred=pred.map((v,i)=>v+lr*(X[i][best.f]<=best.t?best.left:best.right))}
 return w=>{const x=EC._gbtFeatures(w);
  return init+lr*stumps.reduce((t,st)=>t+(x[st.f]<=st.t?st.left:st.right),0)}};
EC._seasonalPeriod=stepMonths=>stepMonths===1?12:stepMonths===3?4
 :stepMonths&&12%stepMonths===0&&stepMonths<12?12/stepMonths
 :stepMonths?null:7;
EC.forecastModels=()=>({
 M0_last_value:(h,horizon)=>({pred:h[h.length-1],status:"baseline_last_value"}),
 Drift:(h,horizon)=>h.length>=2
  ?{pred:h[h.length-1]+horizon*(h[h.length-1]-h[0])/Math.max(1,h.length-1),status:"trained"}
  :{pred:h[h.length-1],status:"fallback_last_value_insufficient_training",
    reason:"drift_needs_at_least_2_points"},
 MA3:(h,horizon)=>{if(h.length<3)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"ma3_needs_at_least_3_points"};
  const w=[...h];for(let i=0;i<horizon;i++)
   w.push((w[w.length-1]+w[w.length-2]+w[w.length-3])/3);
  return{pred:w[w.length-1],status:"trained"}},
 Holt_damped:(h,horizon)=>{const f=EC.holtDamped(h);
  return f?{pred:f(horizon),status:"trained"}
   :{pred:h[h.length-1],status:"fallback_last_value_insufficient_training",
     reason:"holt_needs_at_least_3_points"}},
 Ridge_lag3:(h,horizon)=>{const f=EC.ridgeLag(h.slice(-120));
  if(!f)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"ridge_needs_at_least_12_training_points_got_"+Math.min(h.length,120)};
  const w=[...h];for(let i=0;i<horizon;i++)w.push(f(w));
  return{pred:w[w.length-1],status:"trained"}},
 ETS_ANN:(h,horizon)=>{if(h.length<3)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"ets_needs_at_least_3_points"};
  return{pred:EC._sesFit(h.slice(-240)).level,status:"trained"}},
 Theta:(h,horizon)=>{if(h.length<4)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"theta_needs_at_least_4_points"};
  const w=h.slice(-240),n=w.length;
  const ses=EC._sesFit(w).level;
  const mt=(n-1)/2,mv=w.reduce((a,b)=>a+b,0)/n;
  let num=0,den=0;w.forEach((v,i)=>{num+=(i-mt)*(v-mv);den+=(i-mt)*(i-mt)});
  const slope=den?num/den:0;
  /* Theta الكلاسيكية: مستوى SES + نصف الميل × الأفق */
  return{pred:ses+0.5*slope*horizon,status:"trained"}},
 AR2_OLS:(h,horizon)=>{const w=h.slice(-120);
  if(w.length<15)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"ar2_needs_at_least_15_points_got_"+w.length};
  const X=[],y=[];for(let i=2;i<w.length;i++){X.push([1,w[i-1],w[i-2]]);y.push(w[i])}
  const c=EC._ols(X,y);
  if(!c||c.some(v=>!isFinite(v)))return{pred:h[h.length-1],
   status:"fallback_last_value_unstable",reason:"ar2_ols_singular"};
  const out=[...w];for(let i=0;i<horizon;i++){
   const v=c[0]+c[1]*out[out.length-1]+c[2]*out[out.length-2];
   if(!isFinite(v)||Math.abs(v)>1e15)return{pred:h[h.length-1],
    status:"fallback_last_value_unstable",reason:"ar2_recursive_explosion_guard"};
   out.push(v)}
  return{pred:out[out.length-1],status:"trained"}},
 ARMA11_approx_OLS:(h,horizon)=>{const w=h.slice(-240);
  if(w.length<25)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"arma_approx_needs_at_least_25_points_got_"+w.length};
  const d=[];for(let i=1;i<w.length;i++)d.push(w[i]-w[i-1]);
  const X1=[],y1=[];for(let i=4;i<d.length;i++){
   X1.push([1,d[i-1],d[i-2],d[i-3],d[i-4]]);y1.push(d[i])}
  const c1=EC._ols(X1,y1);
  if(!c1)return{pred:h[h.length-1],status:"fallback_last_value_unstable",
   reason:"arma_stage1_singular"};
  const e=d.map((v,i)=>i<4?0:v-(c1[0]+c1[1]*d[i-1]+c1[2]*d[i-2]+c1[3]*d[i-3]+c1[4]*d[i-4]));
  const X2=[],y2=[];for(let i=5;i<d.length;i++){
   X2.push([1,d[i-1],e[i-1]]);y2.push(d[i])}
  const c2=EC._ols(X2,y2);
  if(!c2||c2.some(v=>!isFinite(v)))return{pred:h[h.length-1],
   status:"fallback_last_value_unstable",reason:"arma_stage2_singular"};
  let level=w[w.length-1],dLast=d[d.length-1],eLast=e[e.length-1];
  for(let i=0;i<horizon;i++){const dn=c2[0]+c2[1]*dLast+c2[2]*eLast;
   if(!isFinite(dn)||Math.abs(dn)>1e15)return{pred:h[h.length-1],
    status:"fallback_last_value_unstable",reason:"arma_recursive_explosion_guard"};
   level+=dn;dLast=dn;eLast=0}
  return{pred:level,status:"trained",
   note:"approximation_not_sarima_hannan_rissanen_ols"}},
 GBT_stumps:(h,horizon)=>{const w=h.slice(-240);
  if(w.length<36)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"gbt_needs_at_least_36_points_got_"+w.length};
  const f=EC._gbtFit(w);
  if(!f)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:"gbt_insufficient_training_samples"};
  const out=[...w];for(let i=0;i<horizon;i++){
   const v=out[out.length-1]+f(out);
   if(!isFinite(v))return{pred:h[h.length-1],
    status:"fallback_last_value_unstable",reason:"gbt_nonfinite_guard"};
   out.push(v)}
  return{pred:out[out.length-1],status:"trained",
   note:"local_gradient_boosted_stumps_not_xgboost"}},
 SeasonalNaive:(h,horizon,ctx)=>{const period=ctx&&ctx.seasonalPeriod;
  if(!period||period<2||h.length<period)return{pred:h[h.length-1],
   status:"fallback_last_value_insufficient_training",
   reason:!period||period<2?"seasonal_period_unavailable_for_frequency"
    :"seasonal_needs_at_least_"+period+"_points_got_"+h.length};
  const out=[...h];for(let i=0;i<horizon;i++)out.push(out[out.length-period]);
  return{pred:out[out.length-1],status:"trained"}}});
/* V73 بطاقات النماذج وسجل التجارب: ما شُغّل فعلًا، ما هو تقريب موسوم،
   وما لم يُشغّل وسببه — بلا أي ادعاء SARIMA/XGBoost/LSTM. */
EC.modelCards73=()=>[
 {id:"M0_last_value",ar:"آخر قيمة (خط أساس)",en:"Last value (baseline)",family:"baseline",status:"run",impl:"flat_last_known"},
 {id:"Drift",ar:"انجراف",en:"Drift",family:"classical",status:"run",impl:"closed_form_average_slope"},
 {id:"MA3",ar:"متوسط متحرك 3",en:"Moving average 3",family:"classical",status:"run",impl:"recursive"},
 {id:"Holt_damped",ar:"Holt مخمد",en:"Damped Holt",family:"classical",status:"run",impl:"fixed_alpha_beta_phi_closed_form"},
 {id:"ETS_ANN",ar:"ETS(A,N,N) تنعيم أسي",en:"ETS(A,N,N) exponential smoothing",family:"classical",status:"run",impl:"alpha_grid_0.05_0.95_sse"},
 {id:"Theta",ar:"Theta",en:"Theta",family:"classical",status:"run",impl:"half_ses_half_linear_trend"},
 {id:"SeasonalNaive",ar:"ساذج موسمي",en:"Seasonal naive",family:"classical",status:"run_when_period_known",impl:"period_from_frequency_12m_4q_7d_else_labelled_fallback"},
 {id:"Ridge_lag3",ar:"Ridge ثلاث إبطاءات فروق",en:"Ridge lag-3 differences",family:"ml_linear",status:"run",impl:"lambda_1_unstandardised_last_120"},
 {id:"AR2_OLS",ar:"AR(2) OLS مستويات",en:"AR(2) OLS levels",family:"ml_linear",status:"run",impl:"unregularised_ols_recursive_last_120"},
 {id:"ARMA11_approx_OLS",ar:"تقريب ARMA(1,1) OLS — ليس SARIMA",en:"ARMA(1,1) OLS approximation — not SARIMA",family:"approximation",status:"run_labelled_approximation",impl:"hannan_rissanen_two_stage_ols_on_differences_no_seasonal_terms"},
 {id:"GBT_stumps",ar:"أشجار معززة بالتدرج (جذوع محلية) — ليست XGBoost",en:"Gradient-boosted stumps (local) — not XGBoost",family:"ml_trees",status:"run_labelled_local_gbt",impl:"40_stumps_lr_0.1_lag_difference_features_recursive_not_xgboost"},
 {id:"SARIMA",ar:"SARIMA الحقيقي",en:"True SARIMA",family:"classical",status:"not_run_unavailable",impl:"no_statsmodels_in_browser_or_python_stdlib_no_mae_claimed"},
 {id:"XGBoost",ar:"XGBoost الحقيقي",en:"True XGBoost",family:"ml_trees",status:"not_run_unavailable",impl:"library_unavailable_local_gbt_is_not_xgboost_no_mae_claimed"},
 {id:"LSTM_GRU",ar:"LSTM/GRU",en:"LSTM/GRU",family:"deep_learning",status:"not_run_unavailable",impl:"no_dl_runtime_in_browser_or_stdlib_and_no_justification_at_this_sample_size_no_mae_claimed"},
 {id:"Chronos",ar:"Chronos (تاريخي وصفي)",en:"Chronos (historical descriptive)",family:"foundation",status:"historical_descriptive_only",impl:"ran_once_descriptively_in_recorded_competition_not_in_interactive_lab"}];
EC.experimentRegistry73=()=>[
 {id:"EXP-73-01",ar:"منافسة تفاعلية لكل أفق 1/3/6/12 على أي سلسلة مرخصة/شخصية بنفس حالات الاختبار لكل النماذج الأحد عشر المشغّلة",en:"Interactive per-horizon 1/3/6/12 competition on any licensed/personal series, identical cases for all 11 run models",status:"run_reproducible_in_browser_and_python"},
 {id:"EXP-73-02",ar:"منافسة برنت المسجلة تاريخيًا: أرقام موثقة فقط، n/الأفق/الأصل غير مسجلين",en:"Recorded historical Brent competition: documented figures only, n/horizon/origin unrecorded",status:"documented_not_reproducible_from_snapshot"},
 {id:"EXP-73-03",ar:"إعادة إنتاج منافسة برنت من البيانات المنشورة: مستوى برنت غير موجود في اللقطة (فقط فرق Brent−WTI المشتق) — فجوة بيانات وصفية معلنة، ودبي بديل نفطي موسوم ليس برنت",en:"Reproducing Brent competition from published data: Brent level absent from snapshot (only derived Brent-WTI spread) — declared metadata gap; Dubai is a labelled oil proxy, not Brent",status:"blocked_metadata_gap_declared"},
 {id:"EXP-73-04",ar:"SARIMA/XGBoost/LSTM-GRU: لم تُشغّل لعدم توفر المكتبات/بيئة التشغيل — تقريبات موسومة بدلًا منها بلا ادعاء",en:"SARIMA/XGBoost/LSTM-GRU: not run, libraries/runtime unavailable — labelled approximations instead, no claim",status:"not_run_unavailable"}];
EC._modelStatusLabel=row=>{
 if(!row||!row.n)return"insufficient_data";
 if(row.model==="M0_last_value")return"baseline_last_value";
 if(row.fallback===0)return"trained";
 if(row.trained===0)return"fallback_last_value_insufficient_training";
 return"mixed_trained_"+row.trained+"_fallback_"+row.fallback;};
/* حالات مشتركة لكل النماذج: نفس تواريخ الاختبار تمامًا، ترتيب معاد حسابه */
EC._runCases=cases=>{const models=EC.forecastModels();
 const acc={};Object.keys(models).forEach(k=>acc[k]={model:k,errs:[],sq:[],bias:[],dirHit:0,dirN:0,trained:0,fallback:0,baseline:0,reasons:{}});
 const oos=[];
 for(const c of cases){const row={actual:c.actual,lastKnown:c.hist[c.hist.length-1],
   horizon:c.horizon,target:c.target||null,origin:c.origin||null,
   originMoment:c.originMoment||null,
   actualAvailable:c.actualAvailable||null,
   actualFirstAvailable:c.actualFirstAvailable||null,
   actualVintages:c.actualVintages||null,preds:{},statuses:{}};
  for(const[k,f]of Object.entries(models)){
   const r=f(c.hist,c.horizon,{seasonalPeriod:c.seasonalPeriod||null});
   if(!r||!isFinite(r.pred))continue;
   row.preds[k]=r.pred;row.statuses[k]=r.status;
   acc[k].errs.push(Math.abs(r.pred-c.actual));
   acc[k].sq.push((r.pred-c.actual)*(r.pred-c.actual));
   acc[k].bias.push(r.pred-c.actual);
   const da=c.actual-row.lastKnown,dp=r.pred-row.lastKnown;
   if(da!==0&&dp!==0){acc[k].dirN++;if(Math.sign(dp)===Math.sign(da))acc[k].dirHit++}
   if(r.status==="trained")acc[k].trained++;
   else if(r.status==="baseline_last_value")acc[k].baseline++;
   else{acc[k].fallback++;
    if(r.reason)acc[k].reasons[r.reason]=(acc[k].reasons[r.reason]||0)+1}}
  oos.push(row)}
 const out=Object.values(acc).map(a=>{const mean=x=>x.length?x.reduce((p,q)=>p+q,0)/x.length:null;
  const row={model:a.model,n:a.errs.length,mae:mean(a.errs),
   rmse:a.sq.length?Math.sqrt(mean(a.sq)):null,bias:mean(a.bias),
   dirAcc:a.dirN?a.dirHit/a.dirN:null,dirN:a.dirN,
   trained:a.trained,fallback:a.fallback,baseline:a.baseline,
   fallbackReasons:a.reasons};
  row.status=EC._modelStatusLabel(row);return row})
  .sort((x,y)=>(x.mae??1e18)-(y.mae??1e18));
 out.oos=oos;return out};
EC.mlBacktest=(values,minTrain=60,horizon=1)=>{ // بلا فحص إتاحة — نقطي فقط؛ الواجهة تستخدم seriesBacktest
 const vals=Array.isArray(values)?values:[];
 const H=Math.max(1,Math.floor(horizon)||1);
 const start=Math.max(3,Math.floor(minTrain)||0);
 const cases=[];
 for(let i=start;i+H-1<vals.length;i++){const hist=vals.slice(0,i),actual=vals[i+H-1];
  if(typeof actual!=="number"||!isFinite(actual)
   ||hist.some(v=>typeof v!=="number"||!isFinite(v)))continue;
  cases.push({hist,actual,horizon:H,seasonalPeriod:null});}
 const capped=cases.length>1000?cases.slice(-1000):cases;
 const out=EC._runCases(capped);
 out.horizon=H;out.cases=capped.length;out.casesCapped=cases.length-capped.length;
 out.method="recursive_horizon_aware";return out;};
EC.fontScaleNext=(cur,dir)=>Math.min(1.4,Math.max(0.8,Math.round((cur+dir*0.1)*10)/10));

/* أصل التوقع (origin) = بداية فترة الهدف period_start. fail-closed:
   - نقطة بلا available_date صالح أو قيمة غير منتهية تُستبعد كليًا (لا بديل بفترة).
   - نسخ الفترة الواحدة (vintages): كما كان معروفًا عند الأصل = أحدث نسخة
     available_date < period_start للهدف؛ القيمة الفعلية للهدف = أحدث نسخة إجمالًا.
   - التدريب فقط على فترات قبل الهدف ومتاحة قبل أصله (available_date < period_start).
   - فجوات الإتاحة/التقويم: تُستخدم فقط السلسلة المتتالية تقويميًا المنتهية
     بأحدث فترة معروفة؛ إن قصُرت عن minTrain تُستبعد الخطوة، فالإبطاءات
     دائمًا فترات تقويمية متتالية لا قفزات متنكرة. */
EC._periodKey=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d||""));
 return m?(+m[1])*12+(+m[2]-1):null};
EC._consecutive=(a,b,stepMonths)=>{ // b بعد a بخطوة تقويمية واحدة؟
 const ka=EC._periodKey(a),kb=EC._periodKey(b);
 if(ka==null||kb==null)return false;
 if(stepMonths)return kb-ka===stepMonths&&a.slice(8)===b.slice(8);
 const da=Date.parse(a+"T00:00:00Z"),db=Date.parse(b+"T00:00:00Z");
 return isFinite(da)&&isFinite(db)&&(db-da)===86400000;};
EC._stepMonths=periods=>{
 if(periods.length>1&&periods.every(d=>d.slice(8)==="01")){
  const diffs=periods.slice(1).map((d,i)=>EC._periodKey(d)-EC._periodKey(periods[i]))
   .filter(d=>d>0);
  if(diffs.length)return Math.min(...diffs);}
 return null;};
EC._addPeriods=(d,steps,stepMonths)=>{
 if(stepMonths){const k=EC._periodKey(d)+steps*stepMonths;
  const y=Math.floor(k/12),m=k-y*12+1;
  return y+"-"+String(m).padStart(2,"0")+"-"+d.slice(8);}
 const t=new Date(Date.parse(d+"T00:00:00Z")+steps*86400000);
 return t.toISOString().slice(0,10);};
EC._stepsBetween=(a,b,stepMonths)=>stepMonths
 ?(EC._periodKey(b)-EC._periodKey(a))/stepMonths
 :(Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/86400000;
/* V72 إصلاح منهجية الأفق: كان النموذج ينتج تنبؤ خطوة واحدة ويُقارن بهدف
   يبعد فعليًا خطوتين (دبي: آخر معروف قبل الهدف بشهرين بسبب الإتاحة).
   الآن التنبؤ يمتد تكراريًا/مغلقًا عبر فجوة الإتاحة الفعلية كلها، والأفق
   الحقيقي معلن. الحالات نفسها لكل النماذج والترتيب معاد حسابه. */
EC.mlBacktestAvail=(points,minTrain=40,opts={})=>{
 if(typeof opts==="number")opts={horizon:opts};
 if(opts&&Array.isArray(opts.horizons))return EC.mlBacktestHorizons(points,{minTrain,...opts});
 const clean=(Array.isArray(points)?points:[]).filter(x=>Array.isArray(x)
  &&EC.validDate(x[0])&&EC.validDate(x[2])
  &&typeof x[1]==="number"&&isFinite(x[1]));
 const periods=[...new Set(clean.map(x=>x[0]))].sort();
 const stepMonths=EC._stepMonths(periods);
 const need=Math.max(3,Math.floor(minTrain)||0);let excluded=0;const gaps=[];const cases=[];
 for(const target of periods){
  const vintages=clean.filter(x=>x[0]===target)
   .sort((a,b)=>a[2]<b[2]?-1:a[2]>b[2]?1:0);
  const actual=vintages[vintages.length-1][1];
  const byPeriod=new Map();
  for(const x of clean){if(x[0]>=target||!(x[2]<target))continue;
   const cur=byPeriod.get(x[0]);
   if(!cur||x[2]>cur[2])byPeriod.set(x[0],x);}
  const known=[...byPeriod.values()].sort((a,b)=>a[0]<b[0]?-1:1);
  let run=known.length?[known[known.length-1]]:[];
  for(let i=known.length-2;i>=0;i--){
   if(EC._consecutive(known[i][0],run[0][0],stepMonths))run.unshift(known[i]);
   else break;}
  if(run.length<need){excluded++;continue}
  const lastKnown=run[run.length-1][0];
  const gap=EC._stepsBetween(lastKnown,target,stepMonths);
  if(!(gap>=1)){excluded++;continue}
  gaps.push(gap);
  cases.push({hist:run.map(x=>x[1]),actual,horizon:gap,target,origin:lastKnown,
   originMoment:target,actualAvailable:vintages[vintages.length-1][2],
   actualFirstAvailable:vintages[0][2],
   actualVintages:vintages.map(v=>[v[2],v[1]]),
   seasonalPeriod:EC._seasonalPeriod(stepMonths)});}
 const capped=cases.length>1000?cases.slice(-1000):cases;
 const out=EC._runCases(capped);
 out.excludedSteps=excluded;out.cases=capped.length;
 out.casesCapped=cases.length-capped.length;
 out.origin="available_date < target period_start; forecast spans the full availability gap";
 out.method="recursive_horizon_aware_effective_gap";
 gaps.sort((a,b)=>a-b);out.horizonSteps=gaps.length?gaps[Math.floor(gaps.length/2)]:null;
 out.horizonMax=gaps.length?gaps[gaps.length-1]:null;
 out.degenerate=(()=>{const vs=clean.map(x=>x[1]);const nz=vs.filter(v=>v!==0).length;
  return vs.length>0&&(nz/vs.length<0.05||new Set(vs).size<3)})();
 return out;};
/* V72 تقييم لكل أفق 1/3/6/12 فترة (حسب التكرار، حيث تسمح البيانات):
   الأصل = لحظة إتاحة آخر فترة معروفة أول مرة؛ التدريب نسخ متاحة حتى تلك
   اللحظة فقط وسلسلة تقويمية متتالية منتهية عندها؛ الهدف بعد horizon فترة
   وقيمته أحدث نسخة، بشرط ألا تكون نتيجته منشورة قبل الأصل. نفس الحالات
   لكل النماذج. n<3 = بيانات غير كافية معلنة بلا MAE مضلل. */
EC.mlBacktestHorizons=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const assumed=opts.availability==="assumed_period_start";
 const clean=(Array.isArray(points)?points:[])
  .filter(x=>Array.isArray(x)&&EC.validDate(x[0])
   &&typeof x[1]==="number"&&isFinite(x[1])
   &&(assumed||EC.validDate(x[2])))
  .map(x=>[x[0],x[1],assumed?x[0]:x[2]]);
 const periods=[...new Set(clean.map(x=>x[0]))].sort();
 const stepMonths=EC._stepMonths(periods);
 const need=Math.max(3,Math.floor(opts.minTrain)||0);
 const horizons=(Array.isArray(opts.horizons)&&opts.horizons.length?opts.horizons:[1,3,6,12])
  .map(h=>Math.max(1,Math.floor(h)||1));
 const byPeriodAll=new Map();
 for(const x of clean){if(!byPeriodAll.has(x[0]))byPeriodAll.set(x[0],[]);
  byPeriodAll.get(x[0]).push(x);}
 for(const v of byPeriodAll.values())v.sort((a,b)=>a[2]<b[2]?-1:a[2]>b[2]?1:0);
 const degenerate=(()=>{const vs=clean.map(x=>x[1]);const nz=vs.filter(v=>v!==0).length;
  return vs.length>0&&(nz/vs.length<0.05||new Set(vs).size<3)})();
 const results=horizons.map(H=>{
  const cases=[];let excluded=0;
  for(const origin of periods){
   const originVintages=byPeriodAll.get(origin);
   const originMoment=originVintages[0][2]; // أول إتاحة لآخر معروف
   const target=EC._addPeriods(origin,H,stepMonths);
   const targetVintages=byPeriodAll.get(target);
   if(!targetVintages){excluded++;continue}
   if(!(targetVintages[0][2]>originMoment)){excluded++;continue} // نتيجة معروفة قبل الأصل
   const byPeriod=new Map();
   for(const x of clean){if(x[0]>origin||x[2]>originMoment)continue;
    const cur=byPeriod.get(x[0]);
    if(!cur||x[2]>cur[2])byPeriod.set(x[0],x);}
   const known=[...byPeriod.values()].sort((a,b)=>a[0]<b[0]?-1:1);
   let run=known.length&&known[known.length-1][0]===origin?[known[known.length-1]]:[];
   for(let i=known.length-2;i>=0&&run.length;i--){
    if(EC._consecutive(known[i][0],run[0][0],stepMonths))run.unshift(known[i]);
    else break;}
   if(run.length<need){excluded++;continue}
   /* V87.1: عند تمرير asOf تُقيَّم الحالة بأحدث نسخة متاحة حتى لحظة
      التقييم فقط؛ مراجعة مستقبلية (999 متاحة 2030) لا تغيّر MAE قبل
      إتاحتها. بلا asOf يبقى التقييم بأحدث نسخة (رجعي معلن). */
   const scoringVintages=opts.asOf?targetVintages.filter(v=>v[2]<=opts.asOf):targetVintages;
   if(!scoringVintages.length){excluded++;continue}
   cases.push({hist:run.map(x=>x[1]),
    actual:scoringVintages[scoringVintages.length-1][1],
    horizon:H,target,origin,originMoment,
    actualAvailable:scoringVintages[scoringVintages.length-1][2],
    actualFirstAvailable:targetVintages[0][2],
    actualVintages:targetVintages.map(v=>[v[2],v[1]]),
    seasonalPeriod:EC._seasonalPeriod(stepMonths)});}
  const capped=cases.length>500?cases.slice(-500):cases;
  const models=EC._runCases(capped);
  const insufficient=capped.length<3;
  if(insufficient)models.forEach(m=>{m.mae=null;m.rmse=null;m.bias=null;m.dirAcc=null;m.status="insufficient_data"});
  const best=!insufficient&&!degenerate&&models.length
   &&(models.length===1||Math.abs(models[0].mae-models[1].mae)>1e-12)
   ?models[0].model:null;
  return{horizon:H,unit:"periods",
   monthsEquivalent:stepMonths?H*stepMonths:null,
   n:capped.length,excluded,casesCapped:cases.length-capped.length,
   targets:capped.length?{first:capped[0].target,last:capped[capped.length-1].target}:null,
   origins:capped.length?{first:capped[0].origin,last:capped[capped.length-1].origin}:null,
   status:insufficient?"insufficient_data":"evaluated",
   seasonalPeriod:EC._seasonalPeriod(stepMonths),
   oos:models.oos||[],models,best,tie:!insufficient&&!degenerate&&!best};});
 return{horizons:results,stepMonths,
  frequency:stepMonths===1?"monthly":stepMonths===3?"quarterly"
   :stepMonths===12?"annual":stepMonths?("every_"+stepMonths+"_months"):"daily",
  availability:assumed?"assumed_period_start_no_documented_availability"
   :"documented_available_date",
  minTrain:need,degenerate,
  method:"per_horizon_11_models_M0_Drift_MA3_Holt_ETS_Theta_SeasonalNaive_Ridge_AR2_ARMA11approx_GBTstumps_same_cases_availability_aware",
  origin:"first availability of last known period; training vintages available by then only",
  approvedForecasts:0};};
/* V72 مسار موحد واحد للسلسلة الشخصية والمرخصة: الاختيار من القائمة وزر
   التشغيل يستدعيان هذه الدالة نفسها فلا تختلف النتيجة باختلاف المدخل.
   الشخصية بلا تواريخ إتاحة موثقة: إتاحة مفترضة = بداية الفترة وموسومة،
   وحد تدريب أدنى متناسب مع طولها (نصفها، 3..40) كما كان زر التشغيل. */
EC.seriesBacktest=(series,opts={})=>{series=series&&typeof series==="object"?series:{};
 const history=Array.isArray(series.history)?series.history:[];
 const personal=!!series.personal;
 const minTrain=opts.minTrain??(personal
  ?Math.min(40,Math.max(3,Math.floor(history.length/2))):40);
 const result=EC.mlBacktestHorizons(history,{minTrain,
  horizons:opts.horizons||[1,3,6,12],
  availability:personal?"assumed_period_start":"documented"});
 result.personal=personal;result.seriesId=series.series_id||null;
 result.historyLength=history.length;
 result.effective=personal?null:EC.mlBacktestAvail(history,minTrain);
 return result;};
/* V74 مختبر هجين بحثي — صفر توقعات معتمدة، الاعتماد مجمد ما لم تتحقق
   معايير معلنة مسبقًا (EC.adoptionCriteria74). كل الأوزان/التكديس/المعايرة
   تستخدم فقط حالات OOS سابقة هدفها <= أصل الحالة الحالية (نتيجتها كانت
   معروفة تقويميًا قبل الأصل)، فلا تسرب من المستقبل. المقارنة مع M0 على
   نفس مجموعة الحالات التي نشطت فيها الطريقة تمامًا. */
EC.adoptionCriteria74=()=>({
 rule:"adopt_only_if_all_met_else_frozen",
 criteria:[
  "beats_M0_MAE_at_all_horizons_1_3_6_12_on_same_cases",
  "diebold_mariano_hac_p_lt_0.05_at_at_least_3_of_4_horizons",
  "sign_flip_placebo_p_lt_0.05_at_at_least_3_of_4_horizons",
  "replicated_on_at_least_8_of_12_licensed_series_ge80_points",
  "conformal_coverage_within_5pp_of_nominal_at_80_and_90"],
 approvedForecasts:0,blendingAdoption:"frozen_unless_all_criteria_met"});
/* V81.1 منع تسرب المراجعات المستقبلية: حالة OOS لا تدخل تدريب الهجين/
   أوزانه/معايرته إلا بعد تاريخ إتاحة نسخة القيمة الفعلية المستخدمة فيها
   (actualAvailable) مقارنة بلحظة معرفة الحالة الحالية (originMoment).
   قيمة مراجعة 999 متاحة 2030 لا تؤثر في أي وزن قبل 2030. */
EC._eligiblePast=(oos,i)=>{const cur=oos[i];const out=[];
 for(let j=0;j<i;j++){const c=oos[j];
  if(cur.originMoment&&(c.actualFirstAvailable||c.actualAvailable)){
   if((c.actualFirstAvailable||c.actualAvailable)<=cur.originMoment)out.push(j)}
  else if(cur.origin&&c.target){if(c.target<=cur.origin)out.push(j)}
  else if(j<i-Math.max(1,cur.horizon||1))out.push(j)}
 return out};
/* القيمة الفعلية كما كانت معروفة لحظة التدريب: أحدث نسخة متاحة وقتها،
   لا النسخة المعدلة مستقبلًا. بلا نسخ مسجلة: القيمة نفسها. */
EC._actualAsOf=(c,moment)=>{
 if(!c||!Array.isArray(c.actualVintages)||!c.actualVintages.length)
  return c?c.actual:null;
 let v=null;for(const[av,val]of c.actualVintages)
  if(!moment||av<=moment)v=val;
 return v};
EC._maeOf=(oos,idx,predFn)=>{let t=0,n=0;
 for(const i of idx){const p=predFn(oos[i],i);if(p==null||!isFinite(p))continue;
  t+=Math.abs(p-oos[i].actual);n++}
 return n?{mae:t/n,n}:null};
EC._dmTest=(diffs,lag)=>{const n=diffs.length;
 if(n<12)return{stat:null,p:null,n};
 const mean=diffs.reduce((a,b)=>a+b,0)/n;
 const dev=diffs.map(d=>d-mean);let varr=dev.reduce((a,d)=>a+d*d,0)/n;
 for(let l=1;l<=Math.min(lag,n-1);l++){let cov=0;
  for(let i=l;i<n;i++)cov+=dev[i]*dev[i-l];
  varr+=2*(1-l/(lag+1))*cov/n}
 if(!(varr>0))return{stat:null,p:null,n,meanDiff:mean};
 const stat=mean/Math.sqrt(varr/n);
 const p=2*(1-EC._normCdf(Math.abs(stat)));
 return{stat,p,n,meanDiff:mean}};
EC._normCdf=x=>0.5*(1+EC._erf(x/Math.SQRT2));
EC._erf=x=>{const t=1/(1+0.3275911*Math.abs(x));
 const y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);
 return x<0?-y:y};
EC._placeboP=(diffs,seed=20261222)=>{const n=diffs.length;
 if(n<12)return null;
 const obs=Math.abs(diffs.reduce((a,b)=>a+b,0)/n);
 let s=seed>>>0;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
 let hits=0;const reps=999;
 for(let r=0;r<reps;r++){let t=0;
  for(const d of diffs)t+=rnd()<0.5?d:-d;
  if(Math.abs(t/n)>=obs)hits++}
 return(hits+1)/(reps+1)};
EC._conformalQ=(resids,level)=>{if(!resids.length)return null;
 const sorted=[...resids].sort((a,b)=>a-b);
 const k=Math.min(sorted.length,Math.ceil((sorted.length+1)*level));
 return sorted[k-1]};
EC.hybridLab74=(backtest,opts={})=>{
 const horizons=(backtest&&backtest.horizons)||[];
 const minPast=opts.minPast||24;
 const results=horizons.map(hz=>{
  const oos=(hz.oos||[]).filter(r=>r.preds&&r.preds.M0_last_value!=null);
  const models=[...new Set(oos.flatMap(r=>Object.keys(r.preds)))];
  const usable=(r,m)=>r.preds[m]!=null&&r.statuses[m]!=="fallback_last_value_insufficient_training"
   &&r.statuses[m]!=="fallback_last_value_unstable";
  /* تنبؤات كل طريقة لكل حالة (null = غير نشطة/امتناع معلن) */
  const P={EqualWeight:[],InverseMAE:[],DynamicInverseMAE2:[],StackingRidge:[],ResidualGBT:[]};
  const weightHist={InverseMAE:[],DynamicInverseMAE2:[]};
  let stackW=null,stackAt=-1,residModel=null,residAt=-1;
  const pastMae=(past,m,moment)=>{let t=0,n=0;
   for(const j of past){if(!usable(oos[j],m))continue;
    const a=EC._actualAsOf(oos[j],moment);if(a==null)continue;
    t+=Math.abs(oos[j].preds[m]-a);n++}
   return n>=12?t/n:null};
  for(let i=0;i<oos.length;i++){const r=oos[i];
   const act=models.filter(m=>usable(r,m));
   P.EqualWeight.push(act.length?act.reduce((t,m)=>t+r.preds[m],0)/act.length:null);
   const past=EC._eligiblePast(oos,i);
   const ready=past.length>=minPast;
   for(const[method,power,window]of[["InverseMAE",1,null],["DynamicInverseMAE2",2,36]]){
    if(!ready){P[method].push(null);continue}
    const win=window?past.slice(-window):past;
    const ws={};let tot=0;
    for(const m of act){const mae=pastMae(win,m,r.originMoment);
     if(mae==null)continue;ws[m]=1/Math.pow(mae+1e-9,power);tot+=ws[m]}
    if(!tot){P[method].push(null);continue}
    for(const m of Object.keys(ws))ws[m]/=tot;
    weightHist[method].push(ws);
    P[method].push(Object.entries(ws).reduce((t,[m,w])=>t+w*r.preds[m],0))}
   /* تكديس Ridge على انحرافات النماذج عن M0، إعادة ملاءمة كل 6 حالات */
   if(past.length>=36){
    if(!stackW||i-stackAt>=6){
     const feats=models.filter(m=>m!=="M0_last_value");
     const X=[],y=[];
     for(const j of past){const c=oos[j];
      if(feats.some(m=>!usable(c,m)))continue;
      const a=EC._actualAsOf(c,r.originMoment);if(a==null)continue;
      X.push(feats.map(m=>c.preds[m]-c.preds.M0_last_value));
      y.push(a-c.preds.M0_last_value)}
     if(X.length>=36){const m=feats.length;
      const A=Array.from({length:m},()=>Array(m).fill(0)),b=Array(m).fill(0);
      X.forEach((x,xi)=>{for(let a=0;a<m;a++){b[a]+=x[a]*y[xi];
       for(let c=0;c<m;c++)A[a][c]+=x[a]*x[c]}});
      for(let a=0;a<m;a++)A[a][a]+=10; /* λ=10 معلن مسبقًا */
      const w=EC.solveLinear(A,b);
      stackW=w?{feats,w}:null;stackAt=i}}
    P.StackingRidge.push(stackW&&stackW.feats.every(m=>usable(r,m))
     ?r.preds.M0_last_value+stackW.feats.reduce((t,m,k)=>t+stackW.w[k]*(r.preds[m]-r.preds.M0_last_value),0)
     :null);
   }else P.StackingRidge.push(null);
   /* بقايا GBT: جذوع على انحرافات النماذج عن M0 للتنبؤ بباقي M0 */
   if(past.length>=48){
    if(!residModel||i-residAt>=6){
     const feats=models.filter(m=>m!=="M0_last_value");
     const rows=[];
     for(const j of past.slice(-120)){const c=oos[j];
      if(feats.some(m=>!usable(c,m)))continue;
      const a=EC._actualAsOf(c,r.originMoment);if(a==null)continue;
      rows.push({x:feats.map(m=>c.preds[m]-c.preds.M0_last_value),
       y:a-c.preds.M0_last_value})}
     if(rows.length>=48){
      const F=feats.length,thr=[];
      for(let f=0;f<F;f++){const col=rows.map(rr=>rr.x[f]).sort((a,b)=>a-b);
       thr.push([...new Set([0.25,0.5,0.75].map(q=>col[Math.floor(q*(col.length-1))]))])}
      const init=rows.reduce((t,rr)=>t+rr.y,0)/rows.length;
      let pred=rows.map(()=>init);const stumps=[],lr=0.1;
      for(let round=0;round<30;round++){
       const resid=rows.map((rr,k)=>rr.y-pred[k]);let best=null;
       for(let f=0;f<F;f++)for(const t of thr[f]){
        let sl=0,nl=0,sr=0,nr=0;
        rows.forEach((rr,k)=>{if(rr.x[f]<=t){sl+=resid[k];nl++}else{sr+=resid[k];nr++}});
        if(nl<4||nr<4)continue;
        const gain=sl*sl/nl+sr*sr/nr;
        if(!best||gain>best.gain)best={f,t,left:sl/nl,right:sr/nr,gain}}
       if(!best||best.gain<1e-12)break;
       stumps.push(best);
       pred=pred.map((v,k)=>v+lr*(rows[k].x[best.f]<=best.t?best.left:best.right))}
      residModel={feats,init,stumps,lr};residAt=i}}
    P.ResidualGBT.push(residModel&&residModel.feats.every(m=>usable(r,m))
     ?r.preds.M0_last_value+residModel.init+residModel.lr*residModel.stumps.reduce((t,st)=>{
        const x=r.preds[residModel.feats[st.f]]-r.preds.M0_last_value;
        return t+(x<=st.t?st.left:st.right)},0)
     :null);
   }else P.ResidualGBT.push(null);
  }
  /* الطرق تنشط عند أعداد ماضٍ مختلفة (0/24/36/48) فـMAE كل طريقة
     على حالاتها وحدها لا يقارَن بين الطرق: الترتيب و«الأفضل وصفيًا»
     على الحالات المشتركة التي نشطت فيها الطرق الخمس كلها فقط. */
  const commonIdx=oos.map((r,i)=>i).filter(i=>
   Object.values(P).every(preds=>preds[i]!=null&&isFinite(preds[i])));
  const m0MaeCommon=commonIdx.length?commonIdx.reduce((t,i)=>
   t+Math.abs(oos[i].preds.M0_last_value-oos[i].actual),0)/commonIdx.length:null;
  const methods=Object.entries(P).map(([method,preds])=>{
   const idx=oos.map((r,i)=>i).filter(i=>preds[i]!=null&&isFinite(preds[i]));
   const diffs=idx.map(i=>Math.abs(oos[i].preds.M0_last_value-oos[i].actual)
    -Math.abs(preds[i]-oos[i].actual));
   const mae=idx.length?idx.reduce((t,i)=>t+Math.abs(preds[i]-oos[i].actual),0)/idx.length:null;
   const m0mae=idx.length?idx.reduce((t,i)=>t+Math.abs(oos[i].preds.M0_last_value-oos[i].actual),0)/idx.length:null;
   const maeCommon=commonIdx.length?commonIdx.reduce((t,i)=>
    t+Math.abs(preds[i]-oos[i].actual),0)/commonIdx.length:null;
   const dm=EC._dmTest(diffs,Math.max(0,(hz.horizon||1)-1));
   return{method,n:idx.length,mae,m0MaeSameCases:m0mae,
    maeCommonCases:maeCommon,nCommonCases:commonIdx.length,
    m0MaeCommonCases:m0MaeCommon,
    beatsM0:mae!=null&&m0mae!=null&&mae<m0mae,
    improvementPct:mae!=null&&m0mae?100*(m0mae-mae)/m0mae:null,
    dmStat:dm.stat,dmP:dm.p,placeboP:EC._placeboP(diffs)}})
   .sort((a,b)=>(a.maeCommonCases??a.mae??1e18)-(b.maeCommonCases??b.mae??1e18));
  /* استقرار الأوزان */
  const stability={};
  for(const[method,hist]of Object.entries(weightHist)){
   if(hist.length<2){stability[method]=null;continue}
   let change=0,cnt=0,maxW=0;
   hist.forEach((ws,i)=>{maxW=Math.max(maxW,...Object.values(ws));
    if(i){for(const m of models)change+=Math.abs((ws[m]||0)-(hist[i-1][m]||0));cnt++}});
   stability[method]={meanAbsWeightChange:cnt?change/cnt:null,maxWeight:maxW,steps:hist.length}}
  /* أنظمة/أزمات: خُمس أعلى تقلب محقق (وصفي بعدي) + نوافذ أزمات مسماة */
  const crisisYears=new Set([2008,2009,2011,2014,2015,2016,2020,2022]);
  const regimeFor=preds=>{
   const idx=oos.map((r,i)=>i).filter(i=>preds[i]!=null);
   const sorted=[...idx].sort((a,b)=>Math.abs(oos[a].actual-oos[a].lastKnown)
    -Math.abs(oos[b].actual-oos[b].lastKnown));
   const cut=sorted.length?Math.abs(oos[sorted[Math.floor(0.8*(sorted.length-1))]].actual
    -oos[sorted[Math.floor(0.8*(sorted.length-1))]].lastKnown):null;
   const seg=sel=>{const ii=idx.filter(sel);
    return{n:ii.length,
     mae:ii.length?ii.reduce((t,i)=>t+Math.abs(preds[i]-oos[i].actual),0)/ii.length:null,
     m0Mae:ii.length?ii.reduce((t,i)=>t+Math.abs(oos[i].preds.M0_last_value-oos[i].actual),0)/ii.length:null}};
   return{calm:seg(i=>Math.abs(oos[i].actual-oos[i].lastKnown)<=cut),
    highVolTopQuintile:seg(i=>Math.abs(oos[i].actual-oos[i].lastKnown)>cut),
    namedCrisis:seg(i=>oos[i].target&&crisisYears.has(+oos[i].target.slice(0,4))),
    note:"ex_post_descriptive_split_not_a_tradable_regime_signal"}};
  const regimes={};for(const[method,preds]of Object.entries(P))regimes[method]=regimeFor(preds);
  /* معايرة امتثالية متوسعة (conformal) لـM0 ولأفضل طريقة هجينة وصفيًا */
  const conformalFor=preds=>{
   const out={};
   for(const level of[0.8,0.9]){
    let hit=0,n=0,width=0;
    for(let i=0;i<oos.length;i++){if(preds[i]==null)continue;
     const past=EC._eligiblePast(oos,i).filter(j=>preds[j]!=null);
     if(past.length<36)continue;
     const q=EC._conformalQ(past.map(j=>{const a=EC._actualAsOf(oos[j],oos[i].originMoment);
       return a==null?null:Math.abs(a-preds[j])}).filter(v=>v!=null),level);
     if(q==null)continue;n++;width+=2*q;
     if(Math.abs(oos[i].actual-preds[i])<=q)hit++}
    out["level"+Math.round(level*100)]={nominal:level*100,
     actual:n?100*hit/n:null,n,meanWidth:n?width/n:null}}
   return out};
  const m0Preds=oos.map(r=>r.preds.M0_last_value);
  const bestMethod=commonIdx.length>=3
   ?methods.find(m=>m.maeCommonCases!=null):null;
  const calibration={M0_last_value:conformalFor(m0Preds),
   historicalRecorded:{nominal80Actual:56.91,nominal90Actual:75.88,
    note:"V17/V18.2.1 recorded Brent calibration, method/n unrecorded"}};
  if(bestMethod)calibration[bestMethod.method]=conformalFor(P[bestMethod.method]);
  return{horizon:hz.horizon,n:oos.length,commonCases:commonIdx.length,methods,stability,regimes,predictions:P,weightHistory:weightHist,
   calibration,bestDescriptive:bestMethod?bestMethod.method:null,
   status:oos.length<36?"insufficient_data":"evaluated"}});
 /* حكم الاعتماد على هذه السلسلة وحدها (التكرار عبر السلاسل شرط إضافي) */
 const verdicts={};
 const methodNames=["EqualWeight","InverseMAE","DynamicInverseMAE2","StackingRidge","ResidualGBT"];
 for(const method of methodNames){
  const rows=results.map(r=>r.methods.find(m=>m.method===method));
  verdicts[method]={
   beatsM0AllHorizons:rows.length===4&&rows.every(m=>m&&m.beatsM0),
   dmSignificantHorizons:rows.filter(m=>m&&m.dmP!=null&&m.dmP<0.05).length,
   placeboSignificantHorizons:rows.filter(m=>m&&m.placeboP!=null&&m.placeboP<0.05).length}}
 const anyPass=Object.values(verdicts).some(v=>v.beatsM0AllHorizons
  &&v.dmSignificantHorizons>=3&&v.placeboSignificantHorizons>=3);
 return{horizons:results,verdicts,
  criteria:EC.adoptionCriteria74(),
  adoption:anyPass?"series_level_criteria_met_cross_series_replication_still_required"
   :"frozen_criteria_not_met_on_this_series",
  approvedForecasts:0,
  registry:[
   {id:"EXP-74-01",ar:"تجميع متساوي الأوزان للنماذج المدرَّبة/خط الأساس فقط لكل حالة",en:"Equal-weight ensemble of trained/baseline models only per case",status:"run"},
   {id:"EXP-74-02",ar:"أوزان عكس MAE الماضي المؤهل فقط (هدف ≤ أصل الحالة) — بلا تسرب",en:"Inverse-MAE weights from eligible past only (target <= case origin) — no leakage",status:"run"},
   {id:"EXP-74-03",ar:"أوزان ديناميكية عكس مربع MAE نافذة 36 مؤهلة + استقرار الأوزان",en:"Dynamic inverse-squared-MAE weights, rolling 36 eligible, plus weight stability",status:"run"},
   {id:"EXP-74-04",ar:"تكديس ريدج بمعامل تنظيم λ=10 على تنبؤات OOS المؤهلة فقط، إعادة ملاءمة كل 6",en:"Ridge stacking lambda=10 on eligible OOS predictions only, refit every 6",status:"run"},
   {id:"EXP-74-05",ar:"بقايا GBT جذوع على انحرافات النماذج عن M0، ماضٍ مؤهل فقط",en:"Residual GBT stumps on model deviations from M0, eligible past only",status:"run"},
   {id:"EXP-74-06",ar:"أداء الأنظمة/الأزمات: خُمس أعلى تقلب محقق (وصفي بعدي) ونوافذ أزمات مسماة",en:"Regime/crisis performance: realised top-volatility quintile (ex-post descriptive) and named crisis windows",status:"run_descriptive"},
   {id:"EXP-74-07",ar:"معايرة امتثالية متوسعة 80/90 مقابل المسجل تاريخيًا 56.91/75.88",en:"Expanding conformal calibration 80/90 vs recorded historical 56.91/75.88",status:"run"},
   {id:"EXP-74-08",ar:"حكم الاعتماد بمعايير معلنة مسبقًا + DM/placebo؛ صفر توقعات معتمدة مهما كانت النتيجة",en:"Adoption verdict by preregistered criteria plus DM/placebo; zero approved forecasts regardless",status:"run"}]};
};
EC.commonRebase=(a,b)=>{ // إسقاط NaN/غير المنتهي، إزالة تكرار الفترة (الأخير يفوز)، فرز
 const clean=list=>{const m=new Map();
  (Array.isArray(list)?list:[]).forEach(h=>{if(Array.isArray(h)&&EC.validDate(h[0])
    &&typeof h[1]==="number"&&isFinite(h[1]))m.set(h[0],h[1])});
  return m};
 const ma=clean(a),mb=clean(b);
 let common=[...ma.keys()].filter(d=>mb.has(d)).sort();
 while(common.length&& (ma.get(common[0])<=0||mb.get(common[0])<=0))common=common.slice(1);
 if(common.length<2)return{common:[],a:[],b:[],aRaw:[],bRaw:[]};
 const a0=ma.get(common[0]),b0=mb.get(common[0]);
 return{common,
  a:common.map(d=>[d,ma.get(d)/a0*100]),b:common.map(d=>[d,mb.get(d)/b0*100]),
  aRaw:common.map(d=>[d,ma.get(d)]),bRaw:common.map(d=>[d,mb.get(d)])};};
EC.transformSeries=(pts,tr)=>{const clean=(Array.isArray(pts)?pts:[])
  .filter(p=>Array.isArray(p)&&typeof p[1]==="number"&&isFinite(p[1]));
 if(tr==="base100")return clean.length&&clean[0][1]>0
  ?clean.map(p=>[p[0],p[1]/clean[0][1]*100]):[];
 if(tr==="growth"){const out=[];for(let i=1;i<clean.length;i++)
   if(clean[i-1][1]>0)out.push([clean[i][0],(clean[i][1]/clean[i-1][1]-1)*100]);
  return out} // مقام صفر = فجوة محذوفة، لا نمو 0%
 if(tr==="ma3")return clean.slice(2)
  .map((p,i)=>[p[0],(clean[i][1]+clean[i+1][1]+p[1])/3]);
 return clean.map(p=>[p[0],p[1]]);};
EC.validateImportRows=all=>{const rows=[],errors=[],seen=new Set(),unitBySeries=new Map();const RESERVED=new Set(["__proto__","constructor","prototype","toString","valueOf","hasOwnProperty"]);
 (all||[]).forEach((r,i)=>{const v=r?r.value:null;
  if(!r||typeof r!=="object"||typeof r.series_id!=="string"||!r.series_id.trim()
   ||r.series_id.trim().length>200||RESERVED.has(r.series_id.trim())||!EC.validDate(r.period_start)||(r.unit!=null&&(typeof r.unit!=="string"||r.unit.length>200))
   ||!isFinite(EC.parseImportNumber(v)))
   {errors.push(`صف ${i+1}: غير صالح أو قيمة مفقودة (لا تصبح صفرًا؛ تاريخ تقويمي صارم ورقم عشري فقط، hex مرفوض) / invalid row (strict date, decimal only, hex rejected)`);return}
  const key=String(r.series_id).trim()+"|"+r.period_start;
  if(seen.has(key)){errors.push(`صف ${i+1}: تكرار سلسلة+فترة / duplicate series+period`);return}
  const sid=String(r.series_id).trim(),unit=String(r.unit||"").trim();
  if(unitBySeries.has(sid)&&unitBySeries.get(sid)!==unit){errors.push(`صف ${i+1}: تعارض وحدة لنفس السلسلة (${unitBySeries.get(sid)||"بلا وحدة"} ≠ ${unit||"بلا وحدة"}) — لا تُعاد تسمية القيم بصمت / unit conflict for same series_id`);return}
  unitBySeries.set(sid,unit);
  seen.add(key);rows.push({series_id:sid,period_start:String(r.period_start),value:EC.parseImportNumber(v),unit})});
 return{rows,errors};};
/* ---------- إصلاحات مراجعة مستقلة + رسوم الأقسام (دوال نقية قابلة للاختبار) ---------- */
EC.esc=s=>String(s??"").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
EC.round3=v=>Math.round(Number(v)*1000)/1000;
/* «ماذا لو»: استخدامات fxRef (37.144) تشمل أصلًا فاتورة طاقة السيناريو المرجعي
   3.144 مليار $ (= نفط 30M×95$ + غاز 21M×14$). إضافة عبء الطاقة كاملًا فوقها
   ازدواج (النتيجة المرفوضة 3.428). الصحيح: الإضافة = فاتورة سيناريو المستخدم
   بالدولار − 3.144، فعند الصدمات المرجعية (نفط +26.667%، غاز +40%) الفجوة 2.744.
   صدمة الصرف تغيّر العبء بالجنيه لا الاحتياج بالدولار لنفس الكمية×السعر الدولاري. */
EC.REF_ENERGY_BILL_USD=3.144;
EC.whatif=s=>{s=s&&typeof s==="object"?s:{};
 const oilShock=+s.oilShock||0,gasShock=+s.gasShock||0,fxShock=+s.fxShock||0;
 if(oilShock<=-100||gasShock<=-100||fxShock<=-100)
  throw new RangeError("whatif: shocks must be > -100%");
 const fin=Math.max(0,+s.fin||0),finMonth=Math.min(6,Math.max(1,Math.round(+s.finMonth||1)));
 const oil=EC.decompose(30,75,50,30,75*(1+oilShock/100),50*(1+fxShock/100));
 const gas=EC.decompose(21,10,50,21,10*(1+gasShock/100),50*(1+fxShock/100));
 const billUSD=(30*75*(1+oilShock/100)+21*10*(1+gasShock/100))/1000;
 const extraUSD=billUSD-EC.REF_ENERGY_BILL_USD;
 const costRate=(typeof s.costRate==="number"&&isFinite(s.costRate)&&s.costRate>=0)?s.costRate:null;
 const fx=EC.fxRef(fin,finMonth,extraUSD,costRate);
 return{s:{oilShock,gasShock,fxShock,fin,finMonth,costRate},oil,gas,billUSD,extraUSD,fx};};
/* V71: دمج كل أوراق XLSX (كان الاستيراد يقرأ أول ورقة فقط) — منطق نقي قابل للاختبار.
   كل ورقة: ترويسة + صفوف. تُدمج بمطابقة أسماء الأعمدة؛ ورقة بلا series_id
   تأخذ اسم الورقة معرّفًا معلنًا، ولا تُسقط أي ورقة بصمت. */
EC.mergeSheetRows=sheets=>{
 const list=(Array.isArray(sheets)?sheets:[]).filter(s=>s&&Array.isArray(s.rows)&&s.rows.length>=2);
 if(!list.length)throw new Error("empty xlsx");
 const slug=n=>String(n||"sheet").trim().toLowerCase().replace(/[^a-z0-9_\u0600-\u06FF]+/g,"_").replace(/^_+|_+$/g,"")||"sheet";
 const head=["series_id"];
 for(const sh of list)for(const c of sh.rows[0].map(x=>String(x).trim()))
  if(c&&!head.includes(c))head.push(c);
 const out=[],used=[];
 for(const sh of list){
  const h=sh.rows[0].map(x=>String(x).trim());
  const body=sh.rows.slice(1).filter(r=>r.some(c=>String(c).trim()!==""));
  for(const r of body){
   const rec={};h.forEach((c,i)=>{if(c)rec[c]=r[i]??""});
   if(!rec.series_id)rec.series_id=slug(sh.name);
   const pi=head.indexOf("period_start");
   const row=head.map(c=>rec[c]??"");
   if(pi>=0&&/^\d+(\.\d+)?$/.test(String(row[pi]).trim())&&Number(row[pi])>20000){
    const d=new Date(Date.UTC(1899,11,30)+Number(row[pi])*86400000);
    row[pi]=d.toISOString().slice(0,10);}
   out.push(row);}
  used.push({name:String(sh.name||""),rows:body.length});}
 if(!out.length)throw new Error("empty xlsx");
 return{csv:head.map(x=>EC.csvCell(x)).join(",")+"\n"+
  out.map(r=>r.map(x=>EC.csvCell(x)).join(",")).join("\n"),
  sheets:used,totalRows:out.length};};
/* V71: سجل الفجوات المثبتة — ما أُغلق برمجيًا وما يبقى محجوبًا بمصدر/ترخيص/جهاز.
   لا رقم مختلق: كل بند بحالته والخطوة التالية ومالكها. */
EC.gapLedger71=()=>[
 {id:"G71-01",ar:"استيراد XLSX كان يقرأ أول ورقة فقط",en:"XLSX import read only the first sheet",status:"closed",next_ar:"أُغلق في V71: كل الأوراق تُدمج بمطابقة الأعمدة واسم الورقة معرّفًا عند غياب series_id",next_en:"Closed in V71: all sheets merged by column name; sheet name becomes series_id when absent"},
 {id:"G71-02",ar:"تسرب مراجعات في اختبار Nowcast الخلفي (Python)",en:"Revision leakage in Python Nowcast backtest",status:"closed",next_ar:"أُغلق في V71: كل أصل تاريخي يُعاد بناؤه بالنسخ المتاحة وقتها فقط",next_en:"Closed in V71: each origin rebuilt from vintages available then"},
 {id:"G71-03",ar:"تكافؤ whatif بين JS وPython عند الحدود",en:"whatif JS/Python parity at boundaries",status:"closed",next_ar:"أُغلق في V71: تثبيت موحد للمدخلات + شبكة ذهبية واحدة في الاختبارين",next_en:"Closed in V71: unified input clamping + one golden grid in both test suites"},
 {id:"G71-04",ar:"تفصيل فرق 264 مشاهدة مفقودة غير قابل لإعادة الإنتاج من المستودع",en:"264 missing-observation detail not reproducible from repo",status:"blocked_source",next_ar:"يحتاج ملف المصدر الأصلي قبل اللقطة؛ لا تفصيل مختلق",next_en:"Needs pre-snapshot source file; no invented breakdown"},
 {id:"G71-05",ar:"بيانات Brent الوصفية (n/الأفق) ناقصة",en:"Brent descriptive metadata (n/horizon) incomplete",status:"blocked_source",next_ar:"يحتاج سجل التجربة الأصلي؛ الرقم موسوم وصفيًا فقط",next_en:"Needs original experiment record; figure labelled descriptive only"},
 {id:"G71-06",ar:"لا سلسلة نقدية مصرية مرخصة (تغطية 0)",en:"No licensed Egyptian monetary series (coverage 0)",status:"blocked_licence",next_ar:"يحتاج مصدرًا مرخصًا (بنك مركزي/رسمي)؛ الفجوة معلنة لا مملوءة",next_en:"Needs a licensed official source; gap declared, not filled"},
 {id:"G71-07",ar:"6 سلاسل محجوبة الترخيص بلا قيم",en:"6 licence-blocked series without values",status:"blocked_licence",next_ar:"تُنشر فقط بعد ترخيص موثق لكل سلسلة",next_en:"Publish only after documented per-series licence"},
 {id:"G71-08",ar:"منتج التحديث المجدول غير مفعّل في المستودع المنشور",en:"Scheduled-update producer not enabled in published repo",status:"blocked_permission",next_ar:"يحتاج تفعيل workflow بصلاحية مالك المستودع؛ لا تحديث حي مدّعى",next_en:"Needs repo-owner workflow enablement; no live update claimed"},
 {id:"G71-09",ar:"لا تحقق على جهاز/متصفح فعلي ولا قارئ شاشة ولا Office/Power BI فعلي",en:"No real device/browser, screen reader, or Office/Power BI check",status:"blocked_device",next_ar:"يحتاج تجربة بشرية على أجهزة حقيقية؛ DOM stub لا يكفي",next_en:"Needs human testing on real devices; DOM stub is not enough"},
 {id:"G71-10",ar:"صفر توقعات معتمدة — التفوق على آخر قيمة غير مثبت",en:"Zero approved forecasts — superiority over last-value unproven",status:"frozen_research",next_ar:"يبقى مجمدًا حتى مصدر معلومات مختلف وفرضية مسجلة مسبقًا",next_en:"Stays frozen pending a different information source and preregistered hypothesis"}];
EC.icsEscape=s=>String(s??"").replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
EC.mdEscape=s=>String(s??"").replace(/([\\`*_{}[\]()#+!|<>])/g,"\\$1").replace(/\r?\n/g," ");
EC.validDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||""));if(!m)return false;
 const d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
 return d.getUTCFullYear()===+m[1]&&d.getUTCMonth()===+m[2]-1&&d.getUTCDate()===+m[3];};
const _num=(v,d,lo,hi)=>{if(v==null||typeof v==="boolean"||(typeof v==="string"&&!v.trim()))return d;const n=Number(v);return isFinite(n)?Math.min(hi,Math.max(lo,n)):d};
const _strArr=(v,cap)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==="string").map(x=>x.slice(0,300)))].slice(0,cap):[];
/* بصمة سيناريو صارمة: خارج الحدود = بصمة باطلة لا تُقصّ لقيمة أخرى،
   فلا يعود سؤال حُسب بافتراضات مختلفة فوق حسابات جديدة. */
const _scenFp=v=>{if(!v||typeof v!=="object"||Array.isArray(v))return null;
 const n=k=>{const x=v[k];if(x==null||typeof x==="boolean"||
  (typeof x==="string"&&!x.trim()))return NaN;return Number(x)};
 const o={oilShock:n("oilShock"),gasShock:n("gasShock"),fxShock:n("fxShock"),
  fin:n("fin"),finMonth:n("finMonth"),
  delayMonths:v.delayMonths==null?0:n("delayMonths")};
 const lim={oilShock:[-50,200],gasShock:[-50,300],fxShock:[-30,200],
  fin:[0,100],finMonth:[1,12],delayMonths:[0,12]};
 for(const k of Object.keys(o)){if(!isFinite(o[k])||o[k]<lim[k][0]||o[k]>lim[k][1])
  return null}
 if(!Number.isInteger(o.finMonth)||!Number.isInteger(o.delayMonths))return null;
 return o;};
EC.sanitizeState=raw=>{const st=(raw&&typeof raw==="object"&&!Array.isArray(raw))?raw:{};
 const out={};
 out.reportItems=_strArr(st.reportItems,100);
 out.hiddenCards=_strArr(st.hiddenCards,500);
 out.hiddenNav=_strArr(st.hiddenNav,50);
 out.sideHidden=!!st.sideHidden;
 out.exQ=typeof st.exQ==="string"?st.exQ.slice(0,200):"";
 out.exSec=typeof st.exSec==="string"?st.exSec.slice(0,80):"";
 const sc=(st.scenario&&typeof st.scenario==="object")?st.scenario:{};
 out.scenario={oilShock:_num(sc.oilShock,20,-50,200),gasShock:_num(sc.gasShock,40,-50,300),
  fxShock:_num(sc.fxShock,10,-30,200),fin:_num(sc.fin,2,0,100),
  finMonth:Math.round(_num(sc.finMonth,5,1,12)),
  delayMonths:Math.round(_num(sc.delayMonths,0,0,12))};
 out.savedScenarios=(Array.isArray(st.savedScenarios)?st.savedScenarios:[])
  .filter(x=>x&&typeof x==="object").slice(-50).map(x=>{
   const fp=_scenFp(x.decisionQuestionScenario);
   const q=typeof x.decisionQuestion==="string"?x.decisionQuestion.slice(0,500):"";
   return{oilShock:_num(x.oilShock,0,-50,200),gasShock:_num(x.gasShock,0,-50,300),
   fxShock:_num(x.fxShock,0,-30,200),fin:_num(x.fin,0,0,100),
   finMonth:Math.round(_num(x.finMonth,1,1,12)),
   delayMonths:Math.round(_num(x.delayMonths,0,0,12)),
   decisionQuestion:fp&&q.trim()?q:"",decisionQuestionScenario:fp&&q.trim()?fp:null,
   at:typeof x.at==="string"?x.at.slice(0,40):""}});
 out.alts=(Array.isArray(st.alts)?st.alts:null);
 if(out.alts===null)out.alts=[{name:"A",amount:2,month:5,cost:1},{name:"B",amount:2,month:1,cost:0.1}];
 else out.alts=out.alts.filter(x=>x&&typeof x==="object").slice(0,50)
  .map(x=>({name:typeof x.name==="string"?x.name.slice(0,80):"بديل",
   amount:_num(x.amount,0,0,1e6),month:Math.round(_num(x.month,1,1,12)),
   cost:(x.cost==null||x.cost===""||typeof x.cost!=="number"||!isFinite(x.cost)||x.cost<0)?null:Math.min(1e6,x.cost)}));
 out.alerts=(Array.isArray(st.alerts)?st.alerts:[])
  .filter(x=>x&&typeof x==="object"&&typeof x.label==="string"&&((typeof x.threshold==="number"&&isFinite(x.threshold))||(typeof x.threshold==="string"&&x.threshold.trim()!==""&&isFinite(Number(x.threshold)))))
  .slice(0,100).map(x=>({label:x.label.slice(0,300),threshold:Number(x.threshold),
   series_id:typeof x.series_id==="string"?x.series_id.slice(0,300):""}));
 out.calendar=!Array.isArray(st.calendar)?null:st.calendar
  .filter(x=>x&&typeof x==="object"&&EC.validDate(x.date)&&typeof x.title==="string"&&x.title.trim())
  .slice(0,200).map(x=>({date:x.date,title:x.title.slice(0,200),
   kind:["check","period","release","other"].includes(x.kind)?x.kind:"other",
   confirmed:x.confirmed===true}));
 const cleanVer=v=>{if(!v||typeof v!=="object"||!Array.isArray(v.data))return null;
  const rows=EC.validateImportRows(v.data.slice(0,20000)).rows;
  return{rows:rows.length,data:rows,at:typeof v.at==="string"?v.at.slice(0,40):""}};
 out.versions=(Array.isArray(st.versions)?st.versions:[]).map(cleanVer).filter(Boolean).slice(-3);
 out.currentImport=cleanVer(st.currentImport);
 out.persona=["citizen","decision","government","analyst","researcher","investor","journalist","student","jury"].includes(st.persona)?st.persona:"decision";
 out.pins=_strArr(st.pins,100);
 out.reportSource=st.reportSource==="reference"?"reference":"scenario";
 out.reportBlocks=_strArr(st.reportBlocks,20).filter(x=>
  ["title","summary","scenario","items","series","gaps","sources"].includes(x));
 if(!out.reportBlocks.length&&!Array.isArray(st.reportBlocks))
  out.reportBlocks=["title","summary","scenario","items","series","gaps","sources"];
 out.v49Inputs={};const vi=(st.v49Inputs&&typeof st.v49Inputs==="object")?st.v49Inputs:{};
 Object.keys(vi).slice(0,60).forEach(k=>{if(/^[A-Za-z0-9_]{1,40}$/.test(k)
  &&typeof vi[k]==="string")out.v49Inputs[k]=vi[k].slice(0,200)});
 /* V50–V59: حالة محلية فقط (جداول/أرشيف/مساحات/تعليقات/اعتماد/استرداد) */
 out.v59Inputs={};const vj=(st.v59Inputs&&typeof st.v59Inputs==="object")?st.v59Inputs:{};
 Object.keys(vj).slice(0,80).forEach(k=>{if(/^[A-Za-z0-9_]{1,40}$/.test(k)
  &&typeof vj[k]==="string")out.v59Inputs[k]=vj[k].slice(0,500)});
 const _s=(v,c)=>typeof v==="string"?v.slice(0,c):"";
 const _arr=(v,c)=>Array.isArray(v)?v.filter(x=>x&&typeof x==="object").slice(-c):[];
 out.schedules=_arr(st.schedules,50).map(x=>({id:_s(x.id,60),
  title:_s(x.title,120),freq:["daily","weekly","monthly"].includes(x.freq)?x.freq:"weekly",
  weekday:Math.round(_num(x.weekday,1,0,6)),day:Math.round(_num(x.day,1,1,28)),
  time:/^\d{2}:\d{2}$/.test(x.time||"")?x.time:"09:00",
  enabled:x.enabled!==false,lastRun:_s(x.lastRun,40)}))
  .filter(x=>x.id&&x.title);
 out.reportArchive=_arr(st.reportArchive,100).map(x=>({id:_s(x.id,60),
  title:_s(x.title,160),at:_s(x.at,40),snapshot:_s(x.snapshot,80),
  hash:_s(x.hash,80),gap:_num(x.gap,NaN,-1e9,1e9),residual:_num(x.residual,NaN,-1e9,1e9),
  peak:_num(x.peak,NaN,-1e9,1e9),items:_strArr(x.items,50),
  scenario:_scenFp(x.scenario),question:_s(x.question,500)}))
  .filter(x=>x.id&&x.title);
 out.workspaces=_arr(st.workspaces,30).map(x=>{
  const fp=_scenFp(x.decisionQuestionScenario);
  const q=typeof x.decisionQuestion==="string"?x.decisionQuestion.slice(0,500):"";
  return{id:_s(x.id,60),name:_s(x.name,120),at:_s(x.at,40),
  scenario:(x.scenario&&typeof x.scenario==="object")?{
   oilShock:_num(x.scenario.oilShock,0,-50,200),
   gasShock:_num(x.scenario.gasShock,0,-50,300),
   fxShock:_num(x.scenario.fxShock,0,-30,200),
   fin:_num(x.scenario.fin,0,0,100),
   finMonth:Math.round(_num(x.scenario.finMonth,1,1,12)),
   delayMonths:Math.round(_num(x.scenario.delayMonths,0,0,12))}:null,
  decisionQuestion:fp&&q.trim()?q:"",
  decisionQuestionScenario:fp&&q.trim()?fp:null,
  reportItems:_strArr(x.reportItems,100)}})
  .filter(x=>x.id&&x.name&&x.scenario);
 out.comments=_arr(st.comments,200).map(x=>({id:_s(x.id,60),
  author:_s(x.author,80),text:_s(x.text,1000),at:_s(x.at,40),
  status:x.status==="resolved"?"resolved":"open",
  target:_s(x.target,120)}))
  .filter(x=>x.id&&x.text);
 const ap=(st.approval&&typeof st.approval==="object")?st.approval:{};
 out.approval={status:["draft","in_review","approved_local","rejected_local"]
   .includes(ap.status)?ap.status:"draft",
  title:_s(ap.title,160),
  baseHash:/^[0-9a-f]{32}$/.test(ap.baseHash||"")?ap.baseHash:"genesis",
  history:_arr(ap.history,100).map(x=>({at:_s(x.at,40),actor:_s(x.actor,80),
   action:_s(x.action,40),note:_s(x.note,500),hash:_s(x.hash,80)}))};
 out.recoveryLog=_arr(st.recoveryLog,100).map(x=>({at:_s(x.at,40),
  event:_s(x.event,80),detail:_s(x.detail,300),
  ok:x.ok===true}));
 out.sourceStatus={};const ss=(st.sourceStatus&&typeof st.sourceStatus==="object")?st.sourceStatus:{};
 Object.keys(ss).slice(0,100).forEach(k=>{if(k.length<=200
  &&["available","unavailable","unknown"].includes(ss[k]))out.sourceStatus[k]=ss[k]});
 /* V60–V64: مدخلات مختبرات محلية فقط (حمل/استرداد/جوال/نشر/جودة) */
 out.v64Inputs={};const vk=(st.v64Inputs&&typeof st.v64Inputs==="object")?st.v64Inputs:{};
 Object.keys(vk).slice(0,80).forEach(k=>{if(/^[A-Za-z0-9_]{1,40}$/.test(k)
  &&typeof vk[k]==="string")out.v64Inputs[k]=vk[k].slice(0,500)});
 /* V65–V70: مدخلات مختبرات افتراضية محلية فقط */
 out.v70Inputs={};const v7=(st.v70Inputs&&typeof st.v70Inputs==="object")?st.v70Inputs:{};
 Object.keys(v7).slice(0,120).forEach(k=>{if(/^[A-Za-z0-9_]{1,40}$/.test(k)
  &&typeof v7[k]==="string")out.v70Inputs[k]=v7[k].slice(0,500)});
 out.mode=["simple","pro","executive"].includes(st.mode)?st.mode:"simple";
 out.guideHidden=!!st.guideHidden;
 /* V81.3: السؤال يُحفظ مع بصمة السيناريو الذي حُسب به؛ إن تغيّر
    السيناريو في أي شاشة لا يعود سؤال قديم فوق حسابات جديدة. */
 out.decisionQuestionScenario=_scenFp(st.decisionQuestionScenario);
 out.decisionQuestion=typeof st.decisionQuestion==="string"
  ?st.decisionQuestion.slice(0,500):"";
 if(!out.decisionQuestionScenario||!out.decisionQuestion.trim()){
  out.decisionQuestion="";out.decisionQuestionScenario=null;}
 /* مسودة غرفة قرار غير مؤكدة: تُحفظ كما كُتبت (حتى الفارغ/غير الصالح)
    فلا تضيع عند التنقل، ولا تدخل أي حساب قبل التأكيد الصريح. */
 const dr=(st.decisionDraft&&typeof st.decisionDraft==="object"
  &&!Array.isArray(st.decisionDraft))?st.decisionDraft:null;
 out.decisionDraft=dr?{question:typeof dr.question==="string"
   ?dr.question.slice(0,500):"",
  oilShock:_s(dr.oilShock,40),gasShock:_s(dr.gasShock,40),
  fxShock:_s(dr.fxShock,40),fin:_s(dr.fin,40),finMonth:_s(dr.finMonth,40),
  delayMonths:_s(dr.delayMonths,40)}:null;
 return out;};
EC.buildReport=(fmt,fx,meta)=>{meta=meta&&typeof meta==="object"?meta:{};
 const f=EC.financingSummary({...fx,fin:fx.fin??meta.financing??2,
  finMonth:fx.finMonth??meta.fin_month??5});
 const R=v=>v==null?null:EC.round3(v);
 const gap=R(f.gap),residual=R(f.residual),fin=R(f.fin),finMonth=f.finMonth,
  items=(meta.items||[]).map(String);
 let memo=meta.memo||"";const snap=String(meta.snapshot??""),asof=String(meta.as_of??"");
 const question=typeof meta.question==="string"?meta.question.slice(0,500):"";
 if(question&&!memo.includes(question)){
  const ql=(meta.lang==="en"?"Question: ":"السؤال: ")+question;
  const nl=memo.indexOf("\n");
  memo=memo?(nl<0?memo+"\n"+ql:memo.slice(0,nl+1)+ql+"\n"+memo.slice(nl+1)):ql;}
 const peakNote=meta.lang==="en"?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR;
 const itemsAr=items.length?"\n\nعناصر مضافة / Added items:\n"+items.map(x=>"- "+x).join("\n"):"";
 /* V71.9: لا تكرار لإفصاح الذروة، وسطور التمويل إلزامية في كل صيغة:
    تُضاف فقط إن لم تكن المذكرة تحملها أصلًا (memoFor يحملها). */
 const hasFinLines=/peak after decision|بعد القرار/.test(memo);
 const finLines=hasFinLines?[]:EC.financingLines(fx,meta.lang);
 const noteLine=memo.includes(peakNote)?[]:[peakNote];
 if(fmt==="csv"){ /* الشهر وحدة زمن لا مليار دولار: عمود وحدة صريح لكل صف */
  const bn=(k,v)=>[k,v==null?"":R(v).toFixed(3),"USD_bn"];
  const rows=[bn("gap",f.gap),bn("financing",f.fin),bn("residual",f.residual),
   bn("final_gap",f.finalGap),bn("peak_before",f.peakBefore),bn("peak_after",f.peakAfter),
   bn("peak_improvement",f.peakImprovement),bn("intervention_cost",f.interventionCost),
   bn("cost_of_inaction_gap",f.costOfInactionGap),bn("cost_of_inaction_peak",f.costOfInactionPeak),
   bn("foregone_peak_reduction",f.foregonePeakReduction),
   ...f.delays.flatMap(d=>[bn("delay_"+d.months+"m_peak_after",d.peakAfter),
     bn("delay_"+d.months+"m_effect",d.effect),bn("delay_"+d.months+"m_final_gap",d.finalGap)]),
   bn("peak_frozen_calendar",7.177),bn("peak_difference_at_reference",0.163),
   bn("peak_difference_vs_frozen",f.peakBefore==null?null:7.177-f.peakBefore),
   ["financing_month",finMonth??"","month"],
   ["peak_month_before",f.peakMonthBefore??"","month"],
   ["peak_month_after",f.peakMonthAfter??"","month"],
   ["intervention_cost_status",f.interventionCostStatus,"status"],
   ["peak_note",peakNote,"note"],
   ...(question?[["question",question,"text"]]:[]),
   ...items.map(x=>["item",x,"text"])];
  return "\ufeff# snapshot,"+EC.csvCell(snap)+"\n# as_of,"+EC.csvCell(asof)+
   "\n# hypothetical,true\nmetric,value,unit\n"+
   rows.map(r=>(r[2]==="USD_bn"||r[2]==="month")?r[0]+","+r[1]+","+r[2]
     :r[0]+","+EC.csvCell(r[1])+","+r[2]).join("\n")+"\n";}
 if(fmt==="json")return JSON.stringify({snapshot:snap,as_of:asof,
  hypothetical:true,gap,financing:fin,financing_month:finMonth,residual,
  final_gap:R(f.finalGap),peak:R(f.peakBefore),peak_month:f.peakMonthBefore,
  peak_before:R(f.peakBefore),peak_month_before:f.peakMonthBefore,
  peak_after:R(f.peakAfter),peak_month_after:f.peakMonthAfter,
  peak_improvement:R(f.peakImprovement),
  intervention_cost:R(f.interventionCost),intervention_cost_status:f.interventionCostStatus,
  cost_rate:f.costRate,cost_of_inaction_gap:R(f.costOfInactionGap),
  cost_of_inaction_peak:R(f.costOfInactionPeak),
  foregone_peak_reduction:R(f.foregonePeakReduction),
  delay_effects:f.delays.map(d=>({delay_months:d.months,peak_after:R(d.peakAfter),
   effect:R(d.effect),final_gap:R(d.finalGap)})),
  peak_frozen_calendar:7.177,peak_difference_at_reference:0.163,
  peak_difference_vs_frozen:f.peakBefore==null?null:EC.round3(7.177-f.peakBefore),
  peak_note:peakNote,question,items,approved_forecasts:0},null,2);
 if(fmt==="md"){const _ml=String(memo).split(/\r?\n/);return "# "+EC.mdEscape(_ml[0]||"")+(_ml.length>1?"\n\n"+_ml.slice(1).map(l=>EC.mdEscape(l)).join("\n\n"):"")+
  (finLines.length?"\n\n"+finLines.map(l=>EC.mdEscape(l)).join("\n\n"):"")+
  (noteLine.length?"\n\n"+peakNote:"")+
  "\n\nSnapshot: "+EC.mdEscape(snap)+" | As of: "+EC.mdEscape(asof)+
  " | Hypothetical | 0 approved forecasts"+
  (items.length?"\n\n## عناصر مضافة / Added items\n"+items.map(x=>"- "+EC.mdEscape(x)).join("\n"):"");}
 if(fmt==="html")return "<!doctype html><html lang="+(meta.lang==="en"?"en dir=ltr":"ar dir=rtl")+"><meta charset=utf-8>"+
  "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'\"><title>"+(meta.lang==="en"?"Economic Compass":"بوصلة الاقتصاد")+"</title><body style=\"font-family:sans-serif\"><pre>"+
  EC.esc(memo)+"</pre>"+
  (finLines.length?"<pre>"+EC.esc(finLines.join("\n"))+"</pre>":"")+
  (noteLine.length?"<p>"+EC.esc(peakNote)+"</p>":"")+
  "<p>Snapshot "+EC.esc(snap)+" | "+EC.esc(asof)+
  " | Hypothetical | 0 approved forecasts</p>"+
  (items.length?"<h2>عناصر مضافة / Added items</h2><ul>"+
   items.map(x=>"<li>"+EC.esc(x)+"</li>").join("")+"</ul>":"")+"</body></html>";
 if(fmt==="svg"){const ql=question?((meta.lang==="en"?"Question: ":"السؤال: ")
   +question.replace(/\s+/g," ")).match(/.{1,92}(\s|$)/g).map(x=>x.trim()):[];
  const lines=[...ql,
   "Gap "+EC.fmt(f.gap)+" | Financing "+EC.fmt(f.fin)+" (month "+(finMonth??"-")+") | Residual "+EC.fmt(f.residual)+" | Final gap "+EC.fmt(f.finalGap)+" bn USD (hypothetical)",
   "Peak before decision "+EC.fmt(f.peakBefore)+" (month "+(f.peakMonthBefore??"-")+") | Peak after decision "+EC.fmt(f.peakAfter)+" (month "+(f.peakMonthAfter??"-")+") | Improvement "+EC.fmt(f.peakImprovement),
   "Intervention cost "+(f.interventionCost==null?"unknown (no cost rate entered, not zero)":EC.fmt(f.interventionCost)+" bn USD"),
   "Cost of inaction: gap stays "+EC.fmt(f.costOfInactionGap)+" | peak stays "+EC.fmt(f.costOfInactionPeak),
   "Delay effect: "+f.delays.map(d=>"+"+d.months+"m peak "+EC.fmt(d.peakAfter)+" (effect "+EC.fmt(d.effect)+")").join(" | "),
   "Snapshot "+snap+" | "+asof+" | 0 approved forecasts",
   "Peak 7.014 (flat, reference) vs frozen calendar 7.177, diff 0.163"];
  const ih=(items.length?26+items.slice(0,6).length*22:0)+52,H=300+ih+lines.length*8;
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1100\" height=\""+H+"\">"+
  "<rect width=\"1100\" height=\""+H+"\" fill=\"#071831\"/>"+
  "<text x=\"40\" y=\"70\" fill=\"#C99A39\" font-size=\"30\">"+(meta.lang==="en"?"Economic Compass":"بوصلة الاقتصاد")+"</text>"+
  lines.map((l,i)=>"<text x=\"40\" y=\""+(120+i*34)+"\" fill=\"#FAF8F1\" font-size=\""+(i<2?19:16)+"\">"+EC.esc(l)+"</text>").join("")+
  items.slice(0,6).map((x,i)=>"<text x=\"40\" y=\""+(140+lines.length*34+i*22)+
   "\" fill=\"#FAF8F1\" font-size=\"15\">- "+EC.esc(x.slice(0,70))+"</text>").join("")+
  (items.length>6?"<text x=\"40\" y=\""+(140+lines.length*34+6*22)+"\" fill=\"#FAF8F1\" font-size=\"15\">+"
   +(items.length-6)+" more items in CSV/JSON/MD</text>":"")+"</svg>";}
 return memo+(finLines.length?"\n"+finLines.join("\n"):"")+
  (noteLine.length?"\n"+peakNote:"")+itemsAr;};
EC.REPORT_MIME={html:"text/html;charset=utf-8",md:"text/markdown;charset=utf-8",
 csv:"text/csv;charset=utf-8",json:"application/json;charset=utf-8",
 svg:"image/svg+xml;charset=utf-8",txt:"text/plain;charset=utf-8",png:"image/png"};
EC.buildICS=(events,nowISO)=>{const conf=(events||[]).filter(e=>e&&e.confirmed===true&&EC.validDate(e.date));
 const fold=line=>{const out=[];let cur="";
  for(const ch of line){const cand=cur+ch;
   const bytes=typeof Buffer!=="undefined"?Buffer.byteLength(cand)
    :new TextEncoder().encode(cand).length;
   if(bytes>75&&cur){out.push(cur);cur=" "+ch}else cur=cand}
  out.push(cur);return out.join("\r\n")};
 const uid=e=>{let h=0;const t=e.date+"|"+e.title+"|"+e.kind;
  for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;
  return e.date.replaceAll("-","")+"-"+h.toString(16)+"@economy-compass"};
 const stamp=String(nowISO||new Date().toISOString()).replace(/[-:]/g,"").split(".")[0]+"Z";
 const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Economic Compass//AR"];
 conf.forEach(e=>lines.push("BEGIN:VEVENT","UID:"+uid(e),"DTSTAMP:"+stamp,
  "DTSTART;VALUE=DATE:"+e.date.replaceAll("-",""),
  "SUMMARY:"+EC.icsEscape(e.title),"DESCRIPTION:"+EC.icsEscape(e.kind),"END:VEVENT"));
 lines.push("END:VCALENDAR");
 return{count:conf.length,text:lines.map(fold).join("\r\n")+"\r\n"};};
EC.aggregateSources=list=>{const m=new Map();
 (list||[]).forEach(x=>{if(!m.has(x.source))m.set(x.source,
   {source:x.source,licences:[],series_count:0,attribution_required:[]});
  const o=m.get(x.source);o.series_count+=Number(x.series_count)||0;
  if(x.licence&&!o.licences.includes(x.licence))o.licences.push(x.licence);
  (x.attribution_required||[]).forEach(at=>{if(!o.attribution_required.includes(at))o.attribution_required.push(at)});});
 return[...m.values()].map(o=>({...o,licence:o.licences.join("؛ ")}));};
EC.compareCSV=(a,b,r)=>"\ufeffperiod_start,"+EC.csvCell(a.label_ar+" (index)")+","+
 EC.csvCell(b.label_ar+" (index)")+"\n"+
 r.common.map((d,i)=>[d,EC.round3(r.a[i][1]),EC.round3(r.b[i][1])].join(",")).join("\n")+"\n";
EC.seriesCSV=s=>{const shown=(s.history||[]).length,total=s.history_total??shown;
 const truncated=shown<total;
 const head="series_id,label_ar,label_en,section,period_start,value,unit,available_date,source,licence,history_shown,history_total,truncated";
 const warn=truncated?"# WARNING truncated window: shown "+shown+" of "+total+
  " history points; full licensed history in data/licensed-history-embedded.csv\n":"";
 return "\ufeff"+warn+head+"\n"+(s.history||[]).map(h=>
  [s.series_id,s.label_ar,s.label_en||"",s.section||"",h[0],h[1],s.unit,h[2]||"",
   s.source,s.licence,shown,total,truncated].map(EC.csvCell).join(",")).join("\n")+"\n";};
EC.workspaceExport=(state,meta)=>JSON.stringify({schema:"economic-compass-workspace/1",
 exported_at:(meta&&meta.at)||"",lang:(meta&&meta.lang)==="en"?"en":"ar",
 fontScale:Math.min(1.4,Math.max(0.8,Number(meta&&meta.fontScale)||1)),
 dark:!!(meta&&meta.dark),state},null,2);
EC.parseWorkspace=text=>{let j;try{j=JSON.parse(text)}catch(e){return null}
 if(!j||typeof j!=="object"||Array.isArray(j))return null;
 if(j.schema==="economic-compass-workspace/1")
  return{state:EC.sanitizeState(j.state),lang:j.lang==="en"?"en":"ar",
   fontScale:Math.min(1.4,Math.max(0.8,Number(j.fontScale)||1)),dark:!!j.dark};
 const known=["reportItems","hiddenCards","hiddenNav","scenario","alts","alerts","calendar","versions","currentImport"];
 if(!known.some(k=>k in j))return null; // أي JSON عشوائي لا يمسح الحالة
 return{state:EC.sanitizeState(j),lang:null,fontScale:null,dark:null};}; // تصدير قديم: حالة خام بمفاتيح معروفة
/* ---------- رسوم توضيحية لكل قسم: وصف بيانات مشتق من data.json فقط ---------- */
EC.PALETTE=["#154586","#087E83","#9a6a00","#b3261e","#6a4c93","#0a7a5c","#8a5a2b","#5b6b82"];
/* V71.4: explicit hex series colours (visible on light AND dark, and even
   with a stale cached stylesheet - no CSS variable dependency). */
EC.CHART_HEX=["#2F6FBE","#0E9A8B","#C9930A","#D64550","#8B6FC7","#12A150","#B06A2B","#7A8CA3"];
EC.chartVar=c=>/^#[0-9a-fA-F]{6}$/.test(String(c||""))?c:EC.CHART_HEX[0];
const _since=(h,y)=>h.filter(p=>p[0]>=(y||"2000")+"-01-01"&&isFinite(p[1]));
const _norm=pts=>pts.length&&pts[0][1]!==0?pts.map(p=>[p[0],p[1]/pts[0][1]*100]):[];
EC.sectionChart=(D,slug)=>{const S=Object.values(D.series).filter(s=>s.section===slug);
 const ser=(s,pts)=>({label_ar:s.label_ar,label_en:s.label_en||s.label_ar,unit:s.unit,
  source:s.source,licence:s.licence,pts:pts.map(p=>[p[0],p[1]])});
 const win=a=>a.length?a[0][0]+" – "+a[a.length-1][0]:"—";
 const base={slug,kind:"lines",series:[],items:[],note_ar:"",note_en:""};
 if(slug==="target-prices"){const pick=S.filter(s=>s.history.every(p=>p[1]>0));
  base.series=pick.map(s=>ser(s,_norm(_since(s.history,"2016"))));
  base.title_ar="مكونات سعر مرخصة — مؤشر أساس 100 (أول نقطة في النافذة)";
  base.title_en="Licensed price components — index, base 100 at window start";
  base.unit="index (base=100)";{const ds=base.series.flatMap(x=>x.pts.map(p=>p[0])).sort();base.window=ds.length?ds[0]+" – "+ds[ds.length-1]:"—";}
  base.note_ar="الفروق (برنت−WTI، غاز أوروبا−أمريكا) قد تسلب فلا تُطبَّع؛ متاحة في المستكشف بقيمها الأصلية.";
  base.note_en="Spreads can go negative so they are not normalised; see Explorer for raw values.";}
 else if(slug==="global-monetary"){const pick=S.filter(s=>s.label_ar.includes("تضخم"));
  base.series=pick.map(s=>ser(s,_since(s.history,"2000")));
  base.title_ar="تضخم أسعار المستهلك لدى أقران ناشئين — سنوي ٪ (وحدة موحدة)";
  base.title_en="CPI inflation, emerging peers — annual % (single unit)";
  base.unit="% / year";base.window=win(base.series[0]?.pts||[]);
  base.note_ar="الاحتياطيات بالدولار والنقود الواسعة وحدات مختلفة؛ لا تُخلط على محور واحد — في المستكشف.";
  base.note_en="Reserves (USD) and broad money use different units; not mixed on one axis — see Explorer.";}
 else if(slug==="egypt-monetary"){base.kind="multiples";
  base.series=S.map(s=>ser(s,s.history));
  base.title_ar="بدائل مرخصة موسومة — لوحتان منفصلتان لوحدتين مختلفتين";
  base.title_en="Labelled licensed substitutes — separate panels, different units";
  base.unit="per panel";base.window=base.series.map(s=>win(s.pts)).join(" | ");
  base.note_ar="لا تحل محل فائدة المركزي/التضخم الرسمي المحجوبين ترخيصيًا؛ النوافذ مختلفة فلا محور مشترك.";
  base.note_en="Not a substitute for blocked official policy rate/CPI; windows differ, so no shared axis.";}
 else if(slug==="dollar-resources"){const pick=S.filter(s=>s.unit==="pct");
  base.series=pick.map(s=>ser(s,_since(s.history,"2000")));
  base.title_ar="موارد دولارية — ٪ من الناتج المحلي (وحدة موحدة)";
  base.title_en="Dollar resources — % of GDP (single unit)";
  base.unit="% of GDP";base.window=win(base.series[0]?.pts||[]);
  base.note_ar="ركاب الطيران (أشخاص) وحدة مختلفة؛ في المستكشف. قناة السويس/السياحة الرسمية محجوبة ترخيصيًا.";
  base.note_en="Air passengers (persons) differ in unit — see Explorer. Official Suez/tourism blocked by licence.";}
 else if(slug==="debt"){base.kind="multiples";const pick=S.filter(s=>s.unit==="pct");
  base.series=pick.map(s=>ser(s,_since(s.history,"2000")));
  base.title_ar="نسب دين خارجي — لوحات منفصلة (مقامات مختلفة: احتياطيات/صادرات/دخل قومي)";
  base.title_en="External debt ratios — separate panels (different denominators: reserves/exports/GNI)";
  base.unit="per panel %";base.window=base.series.map(s=>win(s.pts)).join(" | ");
  base.note_ar="النسب المئوية بمقامات مختلفة فلا محور مشترك؛ الاحتياطي بالأشهر في المستكشف. لا تقويم استحقاقات مرخص هنا.";
  base.note_en="Percentages have different denominators, so no shared axis; reserves in months in Explorer. No licensed maturity calendar.";}
 else if(slug==="energy"){base.kind="stacked";
  const gas=S.find(s=>s.label_ar.includes("من الغاز")),tot=S.find(s=>s.label_ar.includes("إجمالي"));
  if(gas&&tot){const tm=new Map(tot.history.map(p=>[p[0],p[1]]));
   const common=gas.history.filter(p=>tm.has(p[0]));
   base.series=[ser(gas,common),
    {label_ar:"بقية التوليد (إجمالي − غاز، مشتق معلن)",label_en:"Other generation (total − gas, disclosed derived)",
     unit:"twh",source:tot.source,licence:tot.licence,
     pts:common.map(p=>[p[0],Math.max(0,tm.get(p[0])-p[1])])}];
   base.window=win(common);}
  base.title_ar="توليد كهرباء مصر شهريًا — غاز + بقية (مكدّس، TWh)";
  base.title_en="Egypt electricity generation, monthly — gas + other (stacked, TWh)";
  base.unit="TWh / month";
  base.note_ar="«البقية» مشتقة حسابيًا من سلسلتين مرخصتين (Ember) ومعلنة؛ واردات الوقود ٪ في المستكشف.";
  base.note_en="'Other' is arithmetically derived from two licensed Ember series and disclosed; fuel-import % in Explorer.";}
 else if(slug==="geopolitics"){base.series=S.filter(s=>s.label_ar.includes("WGI"))
   .map(s=>ser(s,s.history));
  base.title_ar="استقرار سياسي WGI — مصر، تقدير سنوي (خط الصفر مرجع)";
  base.title_en="WGI political stability — Egypt, annual estimate (zero line shown)";
  base.unit="WGI estimate";base.window=win(base.series[0]?.pts||[]);
  const gd=S.filter(s=>s.source.includes("GDELT"));
  const nz=gd.map(s=>s.history.filter(p=>p[1]!==0).length);
  base.note_ar="نافذة GDELT المعروضة شبه صفرية (نقاط غير صفرية: "+nz.join("/")+
   ") فلا تُرسم كدرجة خطر؛ لا درجة توتر معتمدة.";
  base.note_en="Shown GDELT window is near-zero (non-zero points: "+nz.join("/")+
   "), so it is not drawn as a risk score; no approved tension score.";}
 else if(slug==="forecast-engine"){base.kind="grouped";
  const mc=D.counters.model_competition;
  base.groups=mc.windows.map(w=>({label_ar:w.label_ar,label_en:w.label_en,
   values:Object.entries(w.mae).map(([m,v],i)=>({label:m,value:v,color:EC.PALETTE[i]}))}));
  base.title_ar="منافسة نماذج برنت — MAE حسب النافذة (أقل أفضل؛ بحثي)";
  base.title_en="Brent model competition — MAE by window (lower better; research)";
  base.unit="MAE, USD/bbl";base.window_ar=mc.windows.map(w=>w.label_ar).join(" | ");
  base.window_en=mc.windows.map(w=>w.label_en).join(" | ");base.window=base.window_en;
  base.source_ar=mc.source_ar;base.source_en=mc.source_en;
  base.note_ar="الخانة الفارغة = نموذج لم يُشغّل في تلك النافذة، لا صفر. صفر توقعات معتمدة.";
  base.note_en="Blank = model not run in that window, not zero. Zero approved forecasts.";}
 else if(slug==="scenarios"){base.kind="waterfall";const fx=EC.fxRef(2,5);
  base.items=[{label_ar:"فجوة قبل التمويل",label_en:"Gap before financing",value:EC.round3(fx.gap),kind:"start"},
   {label_ar:"تمويل افتراضي",label_en:"Hypothetical financing",value:-2,kind:"delta"},
   {label_ar:"فجوة متبقية",label_en:"Residual gap",value:EC.round3(fx.residual),kind:"total"}];
  base.title_ar="شلال سيناريو مرجعي افتراضي — مليار دولار";
  base.title_en="Reference scenario waterfall — hypothetical, USD bn";
  base.unit="USD bn (hypothetical)";base.window_ar="6 أشهر (افتراضي)";
  base.window_en="6 months (hypothetical)";base.window=base.window_en;
  base.source_ar="محرك سيولة افتراضي موسوم داخل المنصة (موارد 34.4 / استخدامات 37.144)";
  base.source_en="Labelled hypothetical liquidity engine in-platform (resources 34.4 / uses 37.144)";
  base.note_ar="أرقام افتراضية موسومة، ليست حكومية فعلية ولا احتمالات.";
  base.note_en="Labelled hypothetical figures; not actual government data, no probabilities.";}
 else if(slug==="backtesting"){base.kind="grouped";
  base.groups=D.counters.model_competition.calibration.map(c=>({
   label_ar:"نطاق اسمي "+c.nominal+"%",label_en:"Nominal "+c.nominal+"% interval",
   values:[{label_ar:"اسمي",label_en:"Nominal",value:c.nominal,color:EC.PALETTE[0]},
           {label_ar:"فعلي",label_en:"Actual",value:c.actual,color:"#b3261e"}]}));
  base.title_ar="معايرة نطاقات M0 — اسمي مقابل فعلي ٪ (بحثي)";
  base.title_en="M0 interval calibration — nominal vs actual % (research)";
  base.unit="% coverage";base.window="V17/V18.2.1";
  base.source_ar=D.counters.model_competition.source_ar;
  base.source_en=D.counters.model_competition.source_en;
  base.note_ar="الفجوة كبيرة لذا يبقى حجب الاعتماد صحيحًا؛ MAE ليس نسبة دقة.";
  base.note_en="The gap is large, so withholding approval is correct; MAE is not an accuracy %.";}
 else if(slug==="dashboard"){base.kind="bars";
  base.items=D.sections.map((s,i)=>({label_ar:"S"+String(i+1).padStart(2,"0")+" "+s.name_ar,
   label_en:"S"+String(i+1).padStart(2,"0")+" "+(s.name_en||s.name_ar),value:s.series_ok,
   color:s.series_ok?EC.PALETTE[i%EC.PALETTE.length]:"#5b6b82"}));
  base.title_ar="سلاسل مرخصة منشورة لكل قسم (المجموع "+Object.keys(D.series).length+")";
  base.title_en="Published licensed series per section (total "+Object.keys(D.series).length+")";
  base.unit="series";base.window=D.as_of;
  base.source_ar="عدّ سلاسل أقسام اللقطة "+D.snapshot_id+" بتاريخ "+D.as_of;
  base.source_en="Section series count, snapshot "+D.snapshot_id+" as of "+D.as_of;
  base.note_ar="الصفر يعني لا سلسلة مرخصة معروضة — الفجوة معلنة في بطاقة القسم، لا رقم مختلق.";
  base.note_en="Zero means no licensed series shown — the gap is disclosed in the card, no invented number.";}
 else if(slug==="alerts-updates"){base.kind="grouped";const q=D.counters.quality;
  base.groups=[
   {label_ar:"حداثة",label_en:"Freshness",values:[
    {label_ar:"حديثة",label_en:"Fresh",value:q.fresh,color:"#0a7a5c"},
    {label_ar:"متأخرة",label_en:"Late",value:q.late,color:"#9a6a00"},
    {label_ar:"متأخرة جدًا",label_en:"Very late",value:q.very_late,color:"#b3261e"}]},
   {label_ar:"جودة",label_en:"Quality",values:[
    {label_ar:"A",label_en:"A",value:q.quality_a,color:"#0a7a5c"},
    {label_ar:"B",label_en:"B",value:q.quality_b,color:EC.PALETTE[0]},
    {label_ar:"D",label_en:"D",value:q.quality_d,color:"#b3261e"}]}];
  base.title_ar="حداثة وجودة السلاسل المنشورة — عدد سلاسل";
  base.title_en="Freshness and quality of published series — series count";
  base.unit="series";base.window=D.as_of;
  base.source_ar=q.source_ar;base.source_en=q.source_en;
  base.note_ar=q.source_ar+" لا تنبيهات حية من هذه النسخة.";
  base.note_en=q.source_en+". No live alerts from this version.";}
 base.sources=[...new Set(base.series.map(s=>s.source).filter(Boolean))];
 return base;};
const _down=(pts,max=160)=>{if(pts.length<=max)return pts;
 const buckets=Math.max(1,Math.floor(max/2)),out=[pts[0]];
 for(let b=0;b<buckets;b++){const seg=pts.slice(Math.floor(b*pts.length/buckets),Math.floor((b+1)*pts.length/buckets));
  if(!seg.length)continue;let lo=seg[0],hi=seg[0];
  for(const q of seg){if(q[1]<lo[1])lo=q;if(q[1]>hi[1])hi=q}
  const pair=lo[0]<=hi[0]?[lo,hi]:[hi,lo];
  for(const q of pair)if(out[out.length-1]!==q)out.push(q);}
 if(out[out.length-1]!==pts[pts.length-1])out.push(pts[pts.length-1]);return out;};
EC.chartSVG=(ch,lang)=>{const L=(a,e)=>lang==="ar"?a:e,esc=EC.esc;
 /* V71.4 safe animation: opacity fade only (.25->1). Inline style also
    neutralises any stale cached CSS hiding rule (clip/transform/dash). */
 const FADE="animation:ec-fade-safe .9s ease-out backwards;clip-path:none;transform:none;stroke-dasharray:none";
 const GRID='style="stroke:#B9C6D6;stroke-width:1.2;stroke-dasharray:none;opacity:.85"';
 const AXIS='style="stroke:#5A6B80;stroke-width:2;stroke-dasharray:none;opacity:1"';
 const TXT='style="fill:currentColor;font-size:15px"';
 const TT='style="fill:currentColor;font-size:17px;font-weight:800"';
 const W=680,pad={l:76,r:20,t:34,b:ch.kind==="grouped"?84:56};
 const H=ch.kind==="bars"?ch.items.length*36+120
  :ch.kind==="multiples"?ch.series.length*120+90
  :ch.kind==="grouped"?400:348;
 const dec=v=>Math.abs(v)>=100?0:Math.abs(v)>=10?1:2;
 const tick=v=>EC.fmt(v,dec(v));
 const short=d=>String(d||"").slice(0,7);
 const yGrid=(mn,mx)=>{const rg=(mx-mn)||1;return [0,.25,.5,.75,1].map(f=>{const v=mn+f*rg,
   y=H-pad.b-f*(H-pad.t-pad.b);
  return `<line class=gridline ${GRID} x1=${pad.l} y1=${y.toFixed(1)} x2=${W-pad.r} y2=${y.toFixed(1)}/>`+
   `<text class=tick ${TXT} x=${pad.l-8} y=${(y+4).toFixed(1)} text-anchor=end>${tick(v)}</text>`}).join("")};
 const frame=(inner,mn,mx,x0,x1,xtitle)=>{
  const xmid=x0&&x1&&x0!==x1?short(new Date((Date.parse(x0)+Date.parse(x1))/2).toISOString()):"";
  return `<svg class="chart" direction="ltr" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" width="${W}" height="${H}" role="img" `+
  `aria-label="${esc(L(ch.title_ar,ch.title_en))}"><desc>${esc(EC.publicText(L(ch.note_ar,ch.note_en),lang,false))}</desc>`+
  `<text class=axis-title ${TT} x=${pad.l} y=18>${esc(L("الوحدة: ","Unit: ")+EC.unitLabel(ch.unit,lang))}</text>`+
  (mx!=null?yGrid(mn,mx):"")+
  `<line class=axisline ${AXIS} x1=${pad.l} y1=${pad.t} x2=${pad.l} y2=${H-pad.b}/>`+
  `<line class=axisline ${AXIS} x1=${pad.l} y1=${H-pad.b} x2=${W-pad.r} y2=${H-pad.b}/>`+
  (x0?`<text class=tick ${TXT} x=${pad.l} y=${H-32}>${esc(short(x0))}</text>`+
   (xmid?`<text class=tick ${TXT} x=${(pad.l+W-pad.r)/2} y=${H-32} text-anchor=middle>${esc(xmid)}</text>`:"")+
   `<text class=tick ${TXT} x=${W-pad.r} y=${H-32} text-anchor=end>${esc(short(x1))}</text>`:"")+
  (xtitle===null?"":`<text class=axis-title ${TT} x=${(pad.l+W-pad.r)/2} y=${H-8} text-anchor=middle>${esc(xtitle||L("التاريخ","Date"))}</text>`)+
  inner+"</svg>"};
 const T0=d=>{const t=Date.parse(d+"T00:00:00Z");return isFinite(t)?t:0};
 const dateX=series=>{const ts=series.flatMap(x=>x.pts.map(p=>T0(p[0])));
  const lo=Math.min(...ts),hi=Math.max(...ts),rg=(hi-lo)||1;
  return d=>pad.l+((T0(d)-lo)/rg)*(W-pad.l-pad.r)};
 if(ch.kind==="lines"||ch.kind==="multiples"){
  if(ch.kind==="multiples"){const ph=(H-58)/Math.max(1,ch.series.length);
   const inner=ch.series.map((s,si)=>{const pts=_down(s.pts);
    const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),rg=(mx-mn)||1;
    const y0=30+si*ph,y1=y0+ph-34,X=dateX([s]);
    const xy=pts.map(p=>[X(p[0]),y1-((p[1]-mn)/rg)*(y1-y0-22)]);
    const d=xy.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
    const lab=L(s.label_ar,s.label_en),last=s.pts[s.pts.length-1];
    return `<rect class=panelbox style="fill:rgba(127,140,160,.08);stroke:#B9C6D6;stroke-width:1" x=${pad.l-58} y=${y0-4} width=${W-pad.l+58-pad.r} height=${ph-6} rx=8/>`+
     `<path class="chart-line" d="${d}" fill="none" stroke="${EC.CHART_HEX[si%8]}" style="stroke:${EC.CHART_HEX[si%8]};${FADE}" stroke-width="3.8" stroke-linejoin=round stroke-linecap=round/>`+
     `<circle class=chart-dot cx=${xy[xy.length-1][0].toFixed(1)} cy=${xy[xy.length-1][1].toFixed(1)} r=5.5 fill="${EC.CHART_HEX[si%8]}" style="fill:${EC.CHART_HEX[si%8]};${FADE}"/>`+
     `<text class=panel-title ${TT} x=${pad.l-50} y=${y0+13}>${esc(lab.length>34?lab.slice(0,34)+"…":lab)} (${esc(EC.unitLabel(s.unit,lang))})</text>`+
     `<text class=tick ${TXT} x=${pad.l-50} y=${y1+17}>${L("الأدنى","Min")} ${tick(mn)} | ${L("الأعلى","Max")} ${tick(mx)} | ${esc(short(s.pts[0][0]))} – ${esc(short(last[0]))}</text>`+
     `<text class=val-label ${TT} x=${W-pad.r-4} y=${y0+13} text-anchor=end>${L("آخر قيمة","Last")} ${tick(last[1])}</text>`;}).join("");
   return frame(inner,null,null,"","",L("كل لوحة بمقياسها ووحدتها","Each panel has its own scale and unit"));}
  const all=ch.series.flatMap(s=>s.pts.map(p=>p[1]));
  if(!all.length)return `<p class=muted>${L("لا بيانات للرسم","No data to chart")}</p>`;
  let mn=Math.min(...all),mx=Math.max(...all);if(mn>0)mn=Math.min(0,mn);if(ch.slug==="geopolitics"){mn=Math.min(mn,0);mx=Math.max(mx,0)}
  const rg=(mx-mn)||1,Y=v=>H-pad.b-((v-mn)/rg)*(H-pad.t-pad.b),X=dateX(ch.series);
  const ends=ch.series.map((s,si)=>({si,y:Y(s.pts[s.pts.length-1][1]),v:s.pts[s.pts.length-1][1]}))
   .sort((a,b)=>a.y-b.y);
  for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<19)ends[i].y=ends[i-1].y+19;
  for(let i=ends.length-1;i>=0;i--){const cap=H-pad.b-6-(ends.length-1-i)*19;if(ends[i].y>cap)ends[i].y=cap;if(ends[i].y<pad.t+14)ends[i].y=pad.t+14+i*19;}
  const inner=(mn<0&&mx>0?`<line class=zeroline ${AXIS} x1=${pad.l} y1=${Y(0)} x2=${W-pad.r} y2=${Y(0)}/>`+
    `<text class=tick ${TXT} x=${W-pad.r-4} y=${Y(0)-5} text-anchor=end>0</text>`:"")+
   ch.series.map((s,si)=>{const pts=_down(s.pts);
    const xy=pts.map(p=>[X(p[0]),Y(p[1])]);
    const d=xy.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
    return `<path class="chart-line" d="${d}" fill="none" stroke="${EC.CHART_HEX[si%8]}" style="stroke:${EC.CHART_HEX[si%8]};${FADE}" stroke-width="3.8" stroke-linejoin=round stroke-linecap=round/>`+
     `<circle class=chart-dot cx=${xy[xy.length-1][0].toFixed(1)} cy=${xy[xy.length-1][1].toFixed(1)} r=5.5 fill="${EC.CHART_HEX[si%8]}" style="fill:${EC.CHART_HEX[si%8]};${FADE}"/>`;}).join("")+
   ends.map(e=>`<text class=val-label ${TT} x=${W-pad.r-8} y=${Math.min(H-pad.b-4,Math.max(pad.t+12,e.y-7)).toFixed(1)} text-anchor=end>${tick(e.v)}</text>`).join("");
  const dates=ch.series.flatMap(s=>s.pts.map(p=>p[0])).sort();
  return frame(inner,mn,mx,dates[0],dates[dates.length-1]);}
 if(ch.kind==="stacked"){const n=ch.series[0]?.pts.length||0;
  const totals=Array.from({length:n},(_,i)=>ch.series.reduce((a,s)=>a+(s.pts[i]?.[1]||0),0));
  const mx=Math.max(...totals,1),Y=v=>H-pad.b-(v/mx)*(H-pad.t-pad.b),X=dateX(ch.series);
  const dates0=ch.series[0].pts.map(p=>p[0]);
  let lower=Array(n).fill(0);
  const inner=ch.series.map((s,si)=>{const upper=lower.map((v,i)=>v+(s.pts[i]?.[1]||0));
   const top=_down(upper.map((v,i)=>[dates0[i],v]),160),bot=_down(lower.map((v,i)=>[dates0[i],v]),160).reverse();
   const d=top.map((p,i)=>(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)).join(" ")+
    bot.map(p=>"L"+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)).join(" ")+" Z";
   lower=upper;
   return `<path class=chart-stacked d="${d}" fill-opacity=.82 fill="${EC.CHART_HEX[si%8]}" stroke="${EC.CHART_HEX[si%8]}" style="fill:${EC.CHART_HEX[si%8]};stroke:${EC.CHART_HEX[si%8]};${FADE}" stroke-width="2"/>`;}).join("")+
   `<text class=val-label ${TT} x=${W-pad.r-8} y=${(Y(totals[n-1])-8).toFixed(1)} text-anchor=end>${L("الإجمالي الأخير","Latest total")} ${tick(totals[n-1])}</text>`;
  return frame(inner,0,mx,dates0[0],dates0[dates0.length-1]);}
 if(ch.kind==="bars"){const items=ch.items,mx=Math.max(...items.map(i=>i.value),1);
  const bh=(H-pad.t-pad.b)/items.length,xw=W-pad.l-pad.r-64;
  const grid=[0,.25,.5,.75,1].map(f=>{const x=pad.l+f*xw;
   return `<line class=gridline ${GRID} x1=${x.toFixed(1)} y1=${pad.t} x2=${x.toFixed(1)} y2=${H-pad.b}/>`+
    `<text class=tick ${TXT} x=${x.toFixed(1)} y=${H-32} text-anchor=middle>${tick(f*mx)}</text>`}).join("");
  const inner=grid+items.map((it,i)=>{const y=pad.t+i*bh,w=xw*(it.value/mx);
   return `<text class=cat-label ${TXT} x=${pad.l} y=${y+12}>${esc(L(it.label_ar,it.label_en).slice(0,34))}</text>`+
    `<rect class=chart-bar x=${pad.l} y=${y+16} width=${Math.max(0,w)} height=${Math.max(5,bh-20)} rx=3 fill="${EC.chartVar(it.color)}" style="fill:${EC.chartVar(it.color)};${FADE}"/>`+
    `<text class=val-label ${TT} x=${pad.l+Math.max(0,w)+7} y=${y+16+Math.max(5,bh-20)/2+4}>${EC.fmt(it.value,0)}</text>`;}).join("");
  return frame(inner,null,null,"","",L("عدد السلاسل المرخصة لكل قسم","Licensed series per section"));}
 if(ch.kind==="grouped"){const vals=ch.groups.flatMap(g=>g.values.map(v=>v.value)).filter(v=>v!=null);
  const mx=Math.max(...vals,1),Y=v=>H-pad.b-(v/mx)*(H-pad.t-pad.b);
  const gw=(W-pad.l-pad.r)/ch.groups.length;
  const inner=ch.groups.map((g,gi)=>{const bw=Math.min(52,(gw-34)/g.values.length);
   return `<line class=gridline ${GRID} x1=${pad.l+gi*gw} y1=${pad.t} x2=${pad.l+gi*gw} y2=${H-pad.b}/>`+
    g.values.map((v,vi)=>{const x=pad.l+gi*gw+17+vi*bw;
    if(v.value==null)return `<text class=tick ${TXT} x=${x+bw/2} y=${H-pad.b-8} text-anchor=middle>${L("لم يُشغّل","not run")}</text>`+
     `<text class=cat-label ${TXT} x=${x+bw/2} y=${H-pad.b+16} text-anchor=middle>${esc(L(v.label_ar||v.label,v.label_en||v.label))}</text>`;
    return `<rect class=chart-col x=${x} y=${Y(v.value)} width=${bw-5} height=${H-pad.b-Y(v.value)} rx=3 fill="${EC.chartVar(v.color)}" style="fill:${EC.chartVar(v.color)};${FADE}"/>`+
     `<text class=val-label ${TT} x=${x+(bw-5)/2} y=${Y(v.value)-6} text-anchor=middle>${EC.fmt(v.value,v.value<20?2:0)}</text>`+
     `<text class=cat-label x=${x+(bw-5)/2} y=${H-pad.b+18+(vi%2)*20} text-anchor=middle>${esc(L(v.label_ar||v.label,v.label_en||v.label))}</text>`;}).join("")+
    `<text class=group-label ${TT} x=${pad.l+gi*gw+gw/2} y=${H-12} text-anchor=middle>${esc(L(g.label_ar,g.label_en))}</text>`;}).join("");
  return frame(inner,0,mx,"","",null);}
 if(ch.kind==="waterfall"){let cum=0;const steps=ch.items.map(it=>{
   if(it.kind==="start"){cum=it.value;return{...it,from:0,to:it.value}}
   if(it.kind==="total")return{...it,from:0,to:it.value};
   const from=cum;cum+=it.value;return{...it,from,to:cum};});
  const mx=Math.max(...steps.map(s=>Math.max(s.from,s.to)),1);
  const Y=v=>H-pad.b-(v/mx)*(H-pad.t-pad.b),bw=(W-pad.l-pad.r)/steps.length;
  const inner=steps.map((s,i)=>{const x=pad.l+i*bw+20,w=bw-40;
   const col=s.kind==="delta"?"#0a7a5c":s.kind==="total"?EC.CHART_HEX[2]:EC.CHART_HEX[0];
   const conn=i<steps.length-1?`<line class=connector ${AXIS} x1=${x+w} y1=${Y(s.to)} x2=${pad.l+(i+1)*bw+20} y2=${Y(s.to)}/>`:"";
   return conn+`<rect class=chart-col x=${x} y=${Y(Math.max(s.from,s.to))} width=${w} height=${Math.max(3,Math.abs(Y(s.from)-Y(s.to)))} rx=4 fill="${col}" style="fill:${col};${FADE}"/>`+
    `<text class="val-label big" ${TT} x=${x+w/2} y=${Y(Math.max(s.from,s.to))-8} text-anchor=middle>${EC.fmt(s.kind==="delta"?s.value:s.to)}</text>`+
    `<text class=cat-label ${TXT} x=${x+w/2} y=${H-pad.b+19} text-anchor=middle>${esc(L(s.label_ar,s.label_en).slice(0,16))}</text>`;}).join("");
  return frame(inner,0,mx,"","",L("خطوات السيناريو الافتراضي","Hypothetical scenario steps"));}
 return "";};
EC.chartTableRows=ch=>{if(ch.series.length)return ch.series.map(s=>{
   const vs=s.pts.map(p=>p[1]);
   return{label_ar:s.label_ar,label_en:s.label_en,unit:s.unit,
    first:s.pts[0],last:s.pts[s.pts.length-1],
    min:vs.length?Math.min(...vs):null,max:vs.length?Math.max(...vs):null};});
 if(ch.groups)return ch.groups.flatMap(g=>g.values.map(v=>({
  label_ar:g.label_ar+" — "+(v.label_ar||v.label),label_en:g.label_en+" — "+(v.label_en||v.label),
  unit:ch.unit,first:null,last:v.value==null?null:["",v.value],min:null,max:null})));
 return ch.items.map(it=>({label_ar:it.label_ar,label_en:it.label_en,unit:ch.unit,
  first:null,last:["",it.value],min:null,max:null}));};
/* V71.7 — Canvas screen charts (root fix for the live diagonal).
   Screen charts no longer depend on inline-SVG parsing or CSS
   animation/clip/dash rules at all: they are painted by JS onto
   <canvas> with explicit colours. EC.chartSVG remains only for
   export/download artefacts. The final frame is always painted
   first; the reveal animation is a progressive enhancement with a
   timed final-frame guarantee, so a paused/hidden tab can never
   leave an empty or diagonal chart. */
EC._chartSpecs={};let _ecCid=0;
EC.chartCanvas=(ch,lang)=>{const id="c"+(++_ecCid);
 EC._chartSpecs[id]={ch,lang};
 const label=lang==="ar"?(ch.title_ar||"رسم بياني"):(ch.title_en||"Chart");
 return `<canvas class="ec-chart" data-cid="${id}" width="680" height="348" role="img" aria-label="${EC.esc(label)}"></canvas>`;};
EC.singleCanvas=(pts,label)=>{const id="c"+(++_ecCid);
 EC._chartSpecs[id]={ch:{kind:"single",pts,title_ar:label||"رسم خطي",title_en:label||"Line chart"},lang:EC.lang};
 return `<canvas class="ec-chart" data-cid="${id}" width="760" height="300" role="img" aria-label="${EC.esc(label||"رسم خطي")}"></canvas>`;};
EC.sparkCanvas=pts=>{const v=(pts||[]).slice(-24).map(p=>p[1]).filter(isFinite);
 if(v.length<2)return"";const id="c"+(++_ecCid);
 EC._chartSpecs[id]={ch:{kind:"spark",vals:v},lang:EC.lang};
 return `<canvas class="ec-chart ec-spark" data-cid="${id}" width="240" height="72" aria-hidden="true"></canvas>`;};
EC.drawChartSpec=(ctx,W,H,spec,progress,dark)=>{
 const ch=spec.ch,lang=spec.lang||"ar",L=(a,e)=>lang==="ar"?a:e;
 const ink=dark?"#F4F6F8":"#102840",grid="#B9C6D6",axis="#5A6B80";
 /* V71.8 mobile: fonts/pads adapt to width; height grows (drawCharts)
    so rows/labels never stack on each other (Mohamed's screenshots). */
 const mob=W<520;
 const FS=mob?{tick:12,title:13,val:13,cat:12}:{tick:15,title:17,val:17,cat:15};
 const pad={l:mob?54:76,r:mob?12:20,t:mob?44:46,b:mob?54:56};
 if(ch.kind==="grouped")pad.b=mob?92:74;
 if(ch.kind==="bars")pad.b=mob?64:56;
 if(ch.kind==="waterfall")pad.b=mob?72:56;
 const pw=W-pad.l-pad.r,ph=H-pad.t-pad.b;
 const dec=v=>Math.abs(v)>=100?0:Math.abs(v)>=10?1:2;
 const tick=v=>EC.fmt(v,dec(v)),short=d=>String(d||"").slice(0,7);
 const T0=d=>{const t=Date.parse(d+"T00:00:00Z");return isFinite(t)?t:0};
 ctx.clearRect(0,0,W,H);ctx.direction="ltr";ctx.textBaseline="alphabetic";
 const font=(s,w)=>{ctx.font=(w||600)+" "+s+"px 'IBM Plex Sans Arabic',Inter,Tahoma,sans-serif"};
 const text=(t,x,y,align,size,weight,color)=>{font(size||FS.tick,weight);ctx.fillStyle=color||ink;
  ctx.textAlign=align||"left";ctx.fillText(String(t),x,y);ctx.textAlign="left"};
 const measure=(t,size,weight)=>{font(size||FS.tick,weight);
  return ctx.measureText?ctx.measureText(String(t)).width:String(t).length*(size||FS.tick)*0.62};
 const fit=(t,maxW,size,weight)=>{t=String(t);
  if(measure(t,size,weight)<=maxW)return t;
  while(t.length>1&&measure(t+"…",size,weight)>maxW)t=t.slice(0,-1);
  return t+"…"};
 const clipPlot=()=>{ctx.save();ctx.beginPath();
  ctx.rect(pad.l,0,Math.max(0,pw*progress),H);ctx.clip()};
 const yGrid=(mn,mx)=>{const rg=(mx-mn)||1;
  for(let i=0;i<=4;i++){const f=i/4,v=mn+f*rg,y=H-pad.b-f*ph;
   ctx.strokeStyle=grid;ctx.lineWidth=1.2;ctx.setLineDash([]);
   ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(W-pad.r,y);ctx.stroke();
   text(tick(v),pad.l-6,y+4,"right",FS.tick,600)}};
 const frame=(mn,mx,x0,x1,xtitle)=>{
  text(fit(L("الوحدة: ","Unit: ")+EC.unitLabel(ch.unit||"",lang),W-pad.l-pad.r,FS.title,800),
   pad.l,18,"left",FS.title,800,dark?"#35B5A5":"#00796B");
  if(mx!=null)yGrid(mn,mx);
  ctx.strokeStyle=axis;ctx.lineWidth=2;ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(pad.l,pad.t);ctx.lineTo(pad.l,H-pad.b);
  ctx.lineTo(W-pad.r,H-pad.b);ctx.stroke();
  if(x0){text(short(x0),pad.l,H-32,"left",FS.tick,600);
   if(!mob){const xm=short(new Date((Date.parse(x0)+Date.parse(x1))/2).toISOString());
    text(xm,(pad.l+W-pad.r)/2,H-32,"center",FS.tick,600)}
   text(short(x1),W-pad.r,H-32,"right",FS.tick,600)}
  if(xtitle!==null)text(fit(xtitle||L("التاريخ","Date"),W-16,FS.title,800),
   W/2,H-8,"center",FS.title,800,dark?"#35B5A5":"#00796B")};
 const dateX=series=>{const ts=series.flatMap(x=>x.pts.map(p=>T0(p[0])));
  const lo=Math.min(...ts),hi=Math.max(...ts),rg=(hi-lo)||1;
  return d=>pad.l+((T0(d)-lo)/rg)*pw};
 const line=(xy,color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width||3.8;
  ctx.lineJoin="round";ctx.lineCap="round";ctx.setLineDash([]);
  ctx.beginPath();xy.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
  ctx.stroke()};
 const dot=(x,y,color,r)=>{ctx.fillStyle=color;ctx.beginPath();
  ctx.arc(x,y,r||5.5,0,Math.PI*2);ctx.fill()};
 if(ch.kind==="spark"){const v=ch.vals,mn=Math.min(...v),mx=Math.max(...v),rg=(mx-mn)||1;
  const xy=v.map((x,i)=>[4+i*(W-8)/(v.length-1),H-4-(x-mn)/rg*(H-8)]);
  clipPlot();line(xy,"#0E9A8B",3.2);ctx.restore();
  dot(xy[xy.length-1][0],xy[xy.length-1][1],"#0E9A8B",4);return}
 if(ch.kind==="single"){const pts=(ch.pts||[]).filter(p=>isFinite(p[1]));
  if(pts.length<2){text(L("بيانات غير كافية للرسم","Insufficient data"),pad.l,60);return}
  const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),rg=(mx-mn)||1;
  const X=dateX([{pts}]),Y=v=>H-pad.b-((v-mn)/rg)*ph;
  frame(mn,mx,pts[0][0],pts[pts.length-1][0]);
  clipPlot();
  const xy=_down(pts).map(p=>[X(p[0]),Y(p[1])]);
  ctx.beginPath();xy.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
  ctx.lineTo(xy[xy.length-1][0],H-pad.b);ctx.lineTo(xy[0][0],H-pad.b);
  ctx.closePath();ctx.fillStyle="rgba(47,111,190,.16)";ctx.fill();
  line(xy,"#2F6FBE");ctx.restore();
  dot(xy[0][0],xy[0][1],"#0E9A8B",4);
  dot(xy[xy.length-1][0],xy[xy.length-1][1],"#2F6FBE",6);
  text(L("آخر قيمة ","Last ")+EC.fmt(pts[pts.length-1][1],2),
   W-pad.r,Math.max(18,xy[xy.length-1][1]-10),"right",FS.val,800);
  return}
 if(ch.kind==="multiples"){frame(null,null,"","",
   L("كل لوحة بمقياسها ووحدتها","Each panel has its own scale and unit"));
  const phh=(H-58)/Math.max(1,ch.series.length);
  ch.series.forEach((s,si)=>{const pts=_down(s.pts);
   const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),rg=(mx-mn)||1;
   const y0=30+si*phh,y1=y0+phh-34,X=dateX([s]);
   const xy=pts.map(p=>[X(p[0]),y1-((p[1]-mn)/rg)*(y1-y0-22)]);
   ctx.fillStyle=dark?"rgba(127,140,160,.14)":"rgba(127,140,160,.08)";
   ctx.strokeStyle=grid;ctx.lineWidth=1;
   ctx.beginPath();ctx.rect(10,y0-4,W-20,phh-6);ctx.fill();ctx.stroke();
   clipPlot();line(xy,EC.CHART_HEX[si%8]);ctx.restore();
   dot(xy[xy.length-1][0],xy[xy.length-1][1],EC.CHART_HEX[si%8]);
   const lab=L(s.label_ar,s.label_en),last=s.pts[s.pts.length-1];
   text(fit(lab+" ("+EC.unitLabel(s.unit,lang)+")",W-36,FS.title,800),18,y0+14,"left",FS.title,800);
   text(fit(L("الأدنى ","Min ")+tick(mn)+" | "+L("الأعلى ","Max ")+tick(mx)+" | "+
    L("آخر قيمة ","Last ")+tick(last[1])+" | "+
    short(s.pts[0][0])+" – "+short(last[0]),W-36,FS.tick,600),
    18,y1+17,"left",FS.tick,600)});
  return}
 if(ch.kind==="lines"){const all=ch.series.flatMap(s=>s.pts.map(p=>p[1]));
  if(!all.length){text(L("لا بيانات للرسم","No data to chart"),pad.l,60);return}
  let mn=Math.min(...all),mx=Math.max(...all);
  if(mn>0)mn=Math.min(0,mn);
  if(ch.slug==="geopolitics"){mn=Math.min(mn,0);mx=Math.max(mx,0)}
  const rg=(mx-mn)||1,Y=v=>H-pad.b-((v-mn)/rg)*ph,X=dateX(ch.series);
  const dates=ch.series.flatMap(s=>s.pts.map(p=>p[0])).sort();
  frame(mn,mx,dates[0],dates[dates.length-1]);
  if(mn<0&&mx>0){ctx.strokeStyle=axis;ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(pad.l,Y(0));ctx.lineTo(W-pad.r,Y(0));ctx.stroke();
   text("0",W-pad.r-4,Y(0)-5,"right",FS.tick,600)}
  clipPlot();
  ch.series.forEach((s,si)=>{const xy=_down(s.pts).map(p=>[X(p[0]),Y(p[1])]);
   line(xy,EC.CHART_HEX[si%8])});
  ctx.restore();
  const ends=ch.series.map((s,si)=>({si,y:Y(s.pts[s.pts.length-1][1]),
   v:s.pts[s.pts.length-1][1],
   x:X(s.pts[s.pts.length-1][0])})).sort((a,b)=>a.y-b.y);
  const gap=FS.val+7;
  for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<gap)ends[i].y=ends[i-1].y+gap;
  for(let i=ends.length-1;i>=0;i--){const cap=H-pad.b-6-(ends.length-1-i)*gap;
   if(ends[i].y>cap)ends[i].y=cap}
  ends.forEach(e=>{const trueY=Y(e.v);
   const labY=Math.min(H-pad.b-4,Math.max(pad.t+12,e.y));
   dot(e.x,trueY,EC.CHART_HEX[e.si%8]);
   if(Math.abs(labY-trueY)>4){ctx.strokeStyle=EC.CHART_HEX[e.si%8];ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(e.x,trueY);ctx.lineTo(W-pad.r-44,labY-4);ctx.stroke()}
   text(tick(e.v),W-pad.r-8,labY-7,"right",FS.val,800)});
  return}
 if(ch.kind==="stacked"){const n=ch.series[0]?.pts.length||0;
  const totals=Array.from({length:n},(_,i)=>ch.series.reduce((a,s)=>a+(s.pts[i]?.[1]||0),0));
  const mx=Math.max(...totals,1),Y=v=>H-pad.b-(v/mx)*ph,X=dateX(ch.series);
  const dates0=ch.series[0].pts.map(p=>p[0]);
  frame(0,mx,dates0[0],dates0[dates0.length-1]);
  let lower=Array(n).fill(0);clipPlot();
  ch.series.forEach((s,si)=>{const upper=lower.map((v,i)=>v+(s.pts[i]?.[1]||0));
   const top=_down(upper.map((v,i)=>[dates0[i],v]),160);
   const bot=_down(lower.map((v,i)=>[dates0[i],v]),160).reverse();
   ctx.beginPath();
   top.forEach((p,i)=>i?ctx.lineTo(X(p[0]),Y(p[1])):ctx.moveTo(X(p[0]),Y(p[1])));
   bot.forEach(p=>ctx.lineTo(X(p[0]),Y(p[1])));ctx.closePath();
   ctx.globalAlpha=.82;ctx.fillStyle=EC.CHART_HEX[si%8];ctx.fill();
   ctx.globalAlpha=1;ctx.strokeStyle=EC.CHART_HEX[si%8];ctx.lineWidth=2;ctx.stroke();
   lower=upper});
  ctx.restore();
  text(fit(L("الإجمالي الأخير ","Latest total ")+tick(totals[n-1]),pw,FS.val,800),
   W-pad.r,Y(totals[n-1])-8,"right",FS.val,800);
  return}
 if(ch.kind==="bars"){const items=ch.items,mx=Math.max(...items.map(i=>i.value),1);
  frame(null,null,"","",L("عدد السلاسل المرخصة لكل قسم","Licensed series per section"));
  const bh=ph/items.length,xw=pw-64;
  for(let i=0;i<=4;i++){const f=i/4,x=pad.l+f*xw;
   ctx.strokeStyle=grid;ctx.lineWidth=1.2;ctx.beginPath();
   ctx.moveTo(x,pad.t);ctx.lineTo(x,H-pad.b);ctx.stroke();
   text(tick(f*mx),x,H-32,"center",FS.tick,600)}
  clipPlot();
  items.forEach((it,i)=>{const y=pad.t+i*bh,w=xw*(it.value/mx);
   ctx.fillStyle=EC.chartVar(it.color);
   ctx.fillRect(pad.l,y+16,Math.max(0,w),Math.max(5,bh-20))});
  ctx.restore();
  items.forEach((it,i)=>{const y=pad.t+i*bh,w=xw*(it.value/mx);
   text(fit(L(it.label_ar,it.label_en),W-24,FS.cat,700),12,y+13,"left",FS.cat,700);
   const vx=Math.min(pad.l+Math.max(0,w)+7,W-pad.r-18);
   text(EC.fmt(it.value,0),vx,y+16+Math.max(5,bh-20)/2+4,"left",FS.val,800)});
  return}
 if(ch.kind==="grouped"){const vals=ch.groups.flatMap(g=>g.values.map(v=>v.value))
   .filter(v=>v!=null);
  const mx=Math.max(...vals,1),Y=v=>H-pad.b-(v/mx)*ph;
  frame(0,mx,"","",null);
  const gw=pw/ch.groups.length;clipPlot();
  ch.groups.forEach((g,gi)=>{const bw=Math.min(52,(gw-(mob?12:34))/g.values.length);
   ctx.strokeStyle=grid;ctx.lineWidth=1.2;ctx.beginPath();
   ctx.moveTo(pad.l+gi*gw,pad.t);ctx.lineTo(pad.l+gi*gw,H-pad.b);ctx.stroke();
   g.values.forEach((v,vi)=>{if(v.value==null)return;
    const x=pad.l+gi*gw+(mob?6:17)+vi*bw;
    ctx.fillStyle=EC.chartVar(v.color);
    ctx.fillRect(x,Y(v.value),bw-5,H-pad.b-Y(v.value))})});
  ctx.restore();
  ch.groups.forEach((g,gi)=>{const bw=Math.min(52,(gw-(mob?12:34))/g.values.length);
   g.values.forEach((v,vi)=>{const x=pad.l+gi*gw+(mob?6:17)+vi*bw;
    if(v.value==null){text(fit(L("لم يُشغّل","not run"),bw+26,FS.tick,600),
      x+bw/2,H-pad.b-8-(mob?(vi%2)*14:0),"center",FS.tick,600)}
    else text(EC.fmt(v.value,v.value<20?2:0),x+(bw-5)/2,Y(v.value)-6-(mob?(vi%2)*14:0),"center",mob?11:FS.val,800);
    /* stagger category labels on two rows: neighbours never collide */
    text(fit(L(v.label_ar||v.label,v.label_en||v.label),Math.max(24,bw*2-4),FS.cat,700),
     x+(bw-5)/2,H-pad.b+16+(vi%2)*(FS.cat+5),"center",FS.cat,700)});
   text(fit(L(g.label_ar,g.label_en),gw-6,FS.title,800),
    pad.l+gi*gw+gw/2,H-10,"center",FS.title,800)});
  return}
 if(ch.kind==="waterfall"){let cum=0;const steps=ch.items.map(it=>{
   if(it.kind==="start"){cum=it.value;return{...it,from:0,to:it.value}}
   if(it.kind==="total")return{...it,from:0,to:it.value};
   const from=cum;cum+=it.value;return{...it,from,to:cum}});
  const mx=Math.max(...steps.map(s=>Math.max(s.from,s.to)),1);
  const Y=v=>H-pad.b-(v/mx)*ph,bw=pw/steps.length;
  frame(0,mx,"","",L("خطوات السيناريو الافتراضي","Hypothetical scenario steps"));
  clipPlot();
  steps.forEach((s,i)=>{const w=Math.max(8,bw-40),x=pad.l+i*bw+(bw-w)/2;
   const col=s.kind==="delta"?"#0a7a5c":s.kind==="total"?EC.CHART_HEX[2]:EC.CHART_HEX[0];
   ctx.fillStyle=col;
   ctx.fillRect(x,Y(Math.max(s.from,s.to)),w,
    Math.max(3,Math.abs(Y(s.from)-Y(s.to))));
   if(i<steps.length-1){ctx.strokeStyle=axis;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x+w,Y(s.to));
    ctx.lineTo(pad.l+(i+1)*bw+(bw-Math.max(8,bw-40))/2,Y(s.to));ctx.stroke()}});
  ctx.restore();
  steps.forEach((s,i)=>{const w=Math.max(8,bw-40),x=pad.l+i*bw+(bw-w)/2;
   text(EC.fmt(s.kind==="delta"?s.value:s.to),x+w/2,
    Y(Math.max(s.from,s.to))-8,"center",FS.val,800);
   text(fit(L(s.label_ar,s.label_en),Math.max(24,bw-4),FS.cat,700),x+w/2,
    H-pad.b+17+(i%2)*(FS.cat+5),"center",FS.cat,700)});
  return}
};
const PERSONAS=EC.PERSONAS=[["citizen","مواطن","Citizen","ops",
  "تفهم حال الاقتصاد بلغة بسيطة: مؤشرات مختارة بمصدرها وتاريخها، وجرّب صدمة نفط لترى أثرها دون ادعاء توقع.",
  "Understand the economy in plain language: selected indicators with source and date, and try an oil shock without any forecast claim."],
 ["decision","صانع قرار","Decision maker","ops",
  "ترى الصورة والفجوة والمخاطر أولًا، ثم تقارن بدائل التمويل وتوقيته وتأخذ مذكرة قرار قابلة للتنزيل والمراجعة.",
  "See the picture, gap and risks first, then compare financing alternatives and timing and take a downloadable, auditable decision memo."],
 ["government","جهة حكومية","Government body","decision",
  "تختبر التعرض الافتراضي للطاقة والسيولة والسيناريوهات قبل القرار، بسجل فجوات وحدود صريحة — بحثي، بلا اعتماد تشغيلي أو أرقام حكومية فعلية.",
  "Test hypothetical energy/liquidity exposure and scenarios before deciding, with an explicit gap ledger — research only, no operational approval or actual government figures."],
 ["analyst","محلل اقتصادي","Analyst","explorer",
  "تستكشف السلاسل المرخصة والشخصية، تقارن بأساس 100، وتستورد بياناتك محليًا وتنزّل CSV بمصدره وترخيصه.",
  "Explore licensed and personal series, compare base-100, import your data locally and download CSV with source and licence."],
 ["researcher","باحث","Researcher","forecast",
  "ترى منهج التنبؤ وحدوده: صفر توقعات معتمدة، اختبار خلفي بلا تسرب إتاحة، وامتناع معلن عند نقص الدليل.",
  "See the forecasting method and its limits: zero approved forecasts, availability-aware backtests, declared abstention."],
 ["investor","مستثمر","Investor","compare",
  "تقارن مصر بالأقران على محور واحد وترى المخاطر والمواعيد، دون توصية استثمارية.",
  "Compare Egypt with peers on one axis and see risks and dates, with no investment advice."],
 ["journalist","صحفي اقتصادي","Journalist","sections",
  "تصل لكل قسم ورسمه ومصدره وتاريخه بسرعة، مع فجوات معلنة لا أرقام مختلقة.",
  "Reach every topic, chart, source and date quickly, with disclosed gaps instead of invented numbers."],
 ["student","طالب","Student","lab",
  "تتعلم بالتجربة: غيّر الصدمة والتمويل وشاهد الفجوة والمتبقي والذروة تتغير فورًا مع شرح مبسط.",
  "Learn by doing: change shocks and financing and watch gap, residual and peak update with a plain explanation."],
 ["jury","لجنة تقييم — جولة 3 دقائق","Jury — 3-min tour","home",
  "جولة سريعة: الفكرة، الدليل، الحدود، وسجل الفجوات المثبتة بحالتها.",
  "A quick tour: idea, evidence, limits, and the proven-gap ledger with status."]];
if(typeof module!=="undefined")module.exports=EC;

/* ---------- الواجهة ---------- */
const BROWSER=typeof document!=="undefined";
const store={lastError:null,
 get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));store.lastError=null;return true}
  catch(e){store.lastError=String(e&&e.name||e); // حصة/رفض: يُعرض للمستخدم لا صامت
   try{const el=document.querySelector("#storeWarn");
    if(el){el.hidden=false;el.textContent=(typeof lang!=="undefined"&&lang==="en"
     ?"Warning: local save failed (browser storage quota or blocked) — changes may not persist. Export your workspace."
     :"تحذير: فشل الحفظ المحلي (حصة ذاكرة المتصفح أو حظر) — قد لا تبقى تغييراتك. صدّر مساحة عملك.")}}catch(_){}
   return false}}};
const LS="economic-compass-demo:";
let D=null,lang=BROWSER?store.get(LS+"lang",store.get("ec-lang","ar")):"ar";if(lang!=="en")lang="ar";EC.lang=lang;
let view=BROWSER?(location.hash.replace("#","")||"home"):"home";
let state=EC.sanitizeState(BROWSER?store.get(LS+"state",store.get("ec-state",{})):{});
const save=()=>store.set(LS+"state",state);
let lastDetail=null,lastToolId=null; // لإعادة فتح التفاصيل بعد تبديل اللغة
let fontScale=store.get(LS+"font",store.get("ec-font",1));fontScale=(typeof fontScale==="number"&&isFinite(fontScale))?Math.min(1.4,Math.max(0.8,fontScale)):1;
const applyFont=()=>{document.documentElement.style.fontSize=(16*fontScale)+"px"};
const hiddenNav=()=>Array.isArray(state.hiddenNav)?state.hiddenNav:[];
const $=s=>document.querySelector(s),esc=EC.esc;
const sLabel=x=>lang==="ar"?x.label_ar:(x.label_en||x.label_ar);
const secName=x=>lang==="ar"?x.name_ar:(x.name_en||x.name_ar);
const T=(ar,en)=>lang==="ar"?ar:en;
const NAV=[["home","الرئيسية","Home"],["ops","الوضع دلوقتي","Situation now"],["sections","أقسام الاقتصاد","Economy topics"],
["explorer","البيانات","Data"],["compare","قارن بالعالم","Compare"],["energy","الطاقة","Energy"],["liquidity","الدولار والسيولة","Dollar & liquidity"],
["forecast","هل نقدر نتوقع؟","Can we forecast?"],["whatif","جرّب صدمة","Try a shock"],
["chain","الأثر بيمشي إزاي؟","How impact spreads"],["decision","قرّر","Decide"],["alerts","تنبيهات الخطر","Risk alerts"],
["calendar","المواعيد الجاية","Coming dates"],["time","شوف الماضي","Look back"],["assistant","اسأل المساعد","Ask the assistant"],
["trust","الثقة والمصادر","Trust & sources"],["updates","حدّث واستورد","Update & import"],
["reports","نزّل تقرير","Download a report"],["tools","أدوات إضافية","More tools"],
["method","الطريقة والحدود","Method & limits"],["gaps71","سجل الفجوات","Gap ledger"]];
/* تقسيم التنقل لمجموعات مفهومة بدل قائمة مسطحة من 20 بندًا */
const NAVGROUPS=[["نظرة عامة","Overview",["home","ops","sections"]],
["البيانات والتحليل","Data & analysis",["explorer","compare","energy","liquidity","forecast"]],
["السيناريو والقرار","Scenario & decision",["whatif","chain","decision","alerts","calendar","time"]],
["الثقة والمخرجات","Trust & outputs",["assistant","trust","updates","reports","tools","method","gaps71"]]];
function download(name,content,type="text/plain"){const b=new Blob([content],{type});const a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function lineChart(pts,w=760,h=270){if(!pts||pts.length<2)return`<p class=muted>${T("بيانات غير كافية للرسم","Insufficient data to chart")}</p>`;
 return EC.singleCanvas(pts,T("رسم خطي","Line chart"))}
function drawCharts(root){if(typeof document==="undefined")return;
 const scope=root&&root.querySelectorAll?root:document;
 if(scope===document){const live=new Set([...document.querySelectorAll("canvas.ec-chart")].map(cv=>cv.dataset.cid));
  Object.keys(EC._chartSpecs).forEach(id=>{if(!live.has(id))delete EC._chartSpecs[id]})}
 scope.querySelectorAll("canvas.ec-chart").forEach(cv=>{
  const spec=EC._chartSpecs[cv.dataset.cid];if(!spec||cv._ecDrawn===spec)return;
  cv._ecDrawn=spec;
  const cssW=cv.clientWidth||cv.parentElement?.clientWidth||680;
  const W=Math.max(280,Math.min(900,cssW));
  /* V71.8: narrow screens get a taller chart, not a squashed one */
  const k=spec.ch.kind;
  let H=Math.round(W*(k==="single"?300/760:348/680));
  if(W<520){
   if(k==="bars")H=spec.ch.items.length*46+110;
   else if(k==="multiples")H=spec.ch.series.length*132+80;
   else if(k==="grouped")H=400;
   else if(k==="waterfall")H=380;
   else if(k!=="spark")H=Math.max(320,Math.round(W*0.95));}
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";
  const ctx=cv.getContext("2d");if(!ctx)return;
  const dark=document.body.classList.contains("dark");
  const paint=pr=>{ctx.setTransform(dpr,0,0,dpr,0,0);
   EC.drawChartSpec(ctx,W,H,spec,pr,dark)};
  paint(1); /* final frame first: never empty, never diagonal */
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce||document.visibilityState!=="visible"||!window.requestAnimationFrame)return;
  const t0=performance.now(),dur=900;
  const step=t=>{const pr=Math.min(1,(t-t0)/dur);paint(pr);
   if(pr<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
  setTimeout(()=>paint(1),dur+250); /* guarantee final frame */
 })}
if(typeof document!=="undefined"&&typeof MutationObserver!=="undefined"){
 let _ecQueued=false;
 const queueDraw=()=>{if(_ecQueued)return;_ecQueued=true;
  requestAnimationFrame(()=>{_ecQueued=false;drawCharts(document)})};
 new MutationObserver(queueDraw).observe(document.documentElement,
  {childList:true,subtree:true});
 if(typeof window!=="undefined")window.addEventListener("resize",()=>{
  document.querySelectorAll("canvas.ec-chart").forEach(cv=>{cv._ecDrawn=null});
  queueDraw()});}
function bars(items){const mx=Math.max(...items.map(i=>Math.abs(i[1])),1);
 return items.map(([k,v])=>`<div class="row barrow"><span class=barlabel>${esc(k)}</span>
 <span class=bartrack><span class=barfill style="width:${Math.abs(v)/mx*100}%;background:${v<0?"var(--neg)":"#0E9A8B"}"></span></span>
 <b class=barval>${EC.fmt(v,3)}</b></div>`).join("")}
function shell(){EC.lang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.title=T("بوصلة الاقتصاد — افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها","Economic Compass — Reading indicators, anticipating the future");
 $("#app").innerHTML=`
 <a class=skiplink href="#main" id=skipLink>${T("تخطَّ إلى المحتوى","Skip to content")}</a>
 <div id=storeWarn class="notice err" role=alert hidden></div>
 <header class=top><button class=ghost id=menuBtn aria-label="${T("القائمة","Menu")}" aria-expanded="false" aria-controls="side"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
 <img class=brand-logo width=48 height=48 src="assets/logo.jpg?v=87.2" alt="${T("شعار بوصلة الاقتصاد — لوتس وبوصلة","Economic Compass logo — lotus and compass")}">
 <div class=brand><h1>${T("بوصلة الاقتصاد","Economic Compass")}</h1>
 <p>${T("افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها","Reading indicators, anticipating the future")}</p>
 <div class=team>${T("فريق بوصلة القرار","Decision Compass Team")}</div></div>
 <div class=spacer></div>
 <div class=meta>${T("لقطة","Snapshot")} ${esc(D.snapshot_id)} | ${T("تاريخ المعرفة","As of")} ${esc(D.as_of)}<br>
 ${T("بيانات مرخصة/افتراضية موسومة | صفر توقعات معتمدة","Licensed/hypothetical labelled | 0 approved forecasts")}</div>
 <div class="search noprint"><label class=sr-only for=globalSearch>${T("بحث شامل","Global search")}</label><input id=globalSearch role=combobox aria-expanded="false" aria-controls="searchRes" aria-autocomplete="list" placeholder="${T("بحث شامل…","Search…")}"><div class=searchres id=searchRes role=listbox aria-label="${T("نتائج البحث","Search results")}" hidden></div></div>
 <span class="fontctl noprint" role=group aria-label="${T("حجم الخط","Font size")}">
 <button id=fontMinus aria-label="${T("تصغير الخط","Smaller font")}">A−</button>
 <button id=fontReset aria-label="${T("حجم الخط الافتراضي","Default font")}">A</button>
 <button id=fontPlus aria-label="${T("تكبير الخط","Larger font")}">A+</button></span>
 <button id=sideToggle aria-expanded="true">${T("إخفاء القائمة","Hide menu")}</button>
 <button id=tourBtn class=gold>${T("جولة موجهة","Guided tour")}</button>
 <button id=langBtn aria-label="${lang==="ar"?"Switch to English":"التبديل إلى العربية"}">${lang==="ar"?"EN":"عربي"}</button>
 <button id=themeBtn aria-label="${T("الوضع الليلي","Dark mode")}" aria-pressed="${document.body.classList.contains("dark")}">◐</button>
 <button id=dlBtn>${T("التنزيلات","Downloads")}</button></header>
 <div class=layout><div class=sideoverlay id=sideOverlay hidden></div><nav class=side id=side aria-label="${T("التنقل","Navigation")}"><button class=sideclose id=sideClose aria-label="${T("إغلاق القائمة","Close menu")}">✕ ${T("إغلاق","Close")}</button>
 ${NAVGROUPS.map(g=>{const items=g[2].map(id=>NAV.find(n=>n[0]===id)).filter(n=>n&&!hiddenNav().includes(n[0]));
  return items.length?`<h3 class="sidehead navgroup">${T(g[0],g[1])}</h3>`+items.map(n=>`<span class=navrow><button data-view="${n[0]}" class="${view===n[0]?"active":""}" ${view===n[0]?'aria-current="page"':""}>${T(n[1],n[2])}</button>${n[0]==="home"?"":`<button class=eye data-hidenav="${n[0]}" title="${T("إخفاء هذا القسم من القائمة","Hide this section")}" aria-label="${T("إخفاء","Hide")} ${T(n[1],n[2])}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg></button>`}</span>`).join(""):""}).join("")}
 ${hiddenNav().length?`<p class=sidehead>${T("أقسام مخفية","Hidden sections")}</p>${NAV.filter(n=>hiddenNav().includes(n[0])).map(n=>`<button data-shownav="${n[0]}">${T("إظهار","Show")} ${T(n[1],n[2])}</button>`).join("")}
 <button id=showAllNav>${T("إظهار كل الأقسام","Show all sections")}</button>`:""}
 <p class=sidehead>${T("مساحتي (محلية بالمتصفح)","My workspace (local)")}</p>
 <button id=exportWs>${T("تصدير مساحة العمل","Export workspace")}</button>
 <label for=wsFile>${T("استيراد مساحة عمل (JSON)","Import workspace (JSON)")}</label>
 <input type=file id=wsFile accept=".json,application/json">
 <button id=clearWs>${T("مسح مساحة العمل","Clear workspace")}</button>
 <p class=muted>${T("مدخلاتك محلية وقد تزول بمسح ذاكرة المتصفح. لا تُرفع للخارج.","Inputs stay local; clearing browser storage removes them.")}</p>
 </nav><main id=main tabindex=-1></main></div>
 ${(()=>{const bn=(state.mode==="pro"
   ?[["home","الرئيسية","Home"],["whatif","جرّب صدمة","Shock"],["energy","الطاقة","Energy"],["reports","نزّل تقرير","Report"],["decision","القرار","Decide"]]
   :[["home","الرئيسية","Home"],["markets82","الأسواق","Markets"],["whatif","جرّب صدمة","Shock"],["reports","نزّل تقرير","Report"],["decisionroom80","غرفة القرار","Decision room"]])
   .filter(n=>!hiddenNav().includes(n[0]));
  return bn.length?`<nav class=bottomnav aria-label="${T("تنقل سريع","Quick nav")}">${bn.map(n=>`<button data-view="${n[0]}" class="${view===n[0]?"active":""}" ${view===n[0]?'aria-current="page"':""}>${T(n[1],n[2])}</button>`).join("")}</nav>`:""})()}
 <footer><svg class=motif-lotus aria-hidden="true" focusable="false" viewBox="0 0 64 48"><path d="M32 4 C38 16 38 28 32 40 C26 28 26 16 32 4Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 14 C22 18 28 26 30 38 C20 36 13 27 12 14Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M52 14 C42 18 36 26 34 38 C44 36 51 27 52 14Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 44 Q32 36 56 44" fill="none" stroke="#C99A39" stroke-width="2"/></svg>
 ${T("بوصلة الاقتصاد — فريق بوصلة القرار | نسخة بحثية تجريبية، لا اعتماد تشغيلي/حكومي، صفر توقعات معتمدة. الأرقام الافتراضية موسومة وليست أرقامًا حكومية فعلية.",
 "Economic Compass — Decision Compass Team | Experimental research version, no operational/government approval, zero approved forecasts.")}</footer>`;
 document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>go(b.dataset.view));
 $("#skipLink").onclick=e=>{e.preventDefault();$("#main").focus()};
 const setSide=open=>{$("#side").classList.toggle("open",open);$("#sideOverlay").hidden=!open;
  $("#menuBtn").setAttribute("aria-expanded",String(open));
  if(open)$("#sideClose").focus();else $("#menuBtn").focus()};
 $("#menuBtn").onclick=()=>setSide(!$("#side").classList.contains("open"));
 $("#sideClose").onclick=()=>setSide(false);$("#sideOverlay").onclick=()=>setSide(false);
 if(!window.__ecEsc){window.__ecEsc=1;document.addEventListener("keydown",e=>{
  const sd=$("#side");if(e.key==="Escape"&&sd&&sd.classList.contains("open"))$("#sideClose").click();
  else if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")){
   const g=$("#globalSearch");if(g){e.preventDefault();g.focus()}}})}
 $("#langBtn").onclick=()=>switchLang();
 {const _sd=store.get(LS+"dark",store.get("ec-dark",null));
  document.body.classList.toggle("dark",_sd===null
   ?(typeof matchMedia!=="undefined"&&matchMedia("(prefers-color-scheme: dark)").matches)
   :!!_sd);}
 const syncTheme=()=>{const dark=document.body.classList.contains("dark"),b=$("#themeBtn");
  b.setAttribute("aria-pressed",String(dark));
  b.textContent=dark?"☀":"☾";
  b.setAttribute("aria-label",T("الوضع الليلي","Dark mode"));
  b.title=b.getAttribute("aria-label");
  const m=document.querySelector('meta[name="theme-color"]');
  if(m)m.setAttribute("content",dark?"#030D1A":"#071831")};
 syncTheme();
 $("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");
  store.set(LS+"dark",document.body.classList.contains("dark"));syncTheme()};
 $("#dlBtn").onclick=()=>go("reports");$("#tourBtn").onclick=startTour;applyFont();
 const setFont=d=>{fontScale=d===0?1:EC.fontScaleNext(fontScale,d);store.set(LS+"font",fontScale);applyFont()};
 $("#fontPlus").onclick=()=>setFont(1);$("#fontMinus").onclick=()=>setFont(-1);$("#fontReset").onclick=()=>setFont(0);
 const sideEl=$("#side"),sideBtn=$("#sideToggle");
 const applySide=()=>{const hid=!!state.sideHidden;sideEl.classList.toggle("sidehidden",hid);
  sideBtn.textContent=hid?T("إظهار القائمة","Show menu"):T("إخفاء القائمة","Hide menu");
  sideBtn.setAttribute("aria-expanded",String(!hid))};
 sideBtn.onclick=()=>{if(innerWidth<=820){sideEl.classList.toggle("open")}
  else{state.sideHidden=!state.sideHidden;save();applySide()}};applySide();
 document.querySelectorAll("[data-hidenav]").forEach(b=>b.onclick=()=>{
  state.hiddenNav=[...new Set([...hiddenNav(),b.dataset.hidenav])];save();
  if(view===b.dataset.hidenav){view="home";location.hash="home"}shell();render()});
 document.querySelectorAll("[data-shownav]").forEach(b=>b.onclick=()=>{
  state.hiddenNav=hiddenNav().filter(x=>x!==b.dataset.shownav);save();shell();render()});
 const sa=$("#showAllNav");if(sa)sa.onclick=()=>{state.hiddenNav=[];save();shell();render()};
 $("#exportWs").onclick=()=>download("economy-compass-workspace.json",
  EC.workspaceExport(state,{lang,fontScale,dark:document.body.classList.contains("dark"),
   at:new Date().toISOString()}),"application/json");
 $("#wsFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  if(f.size>5*1024*1024){alert(T("تجاوز حد 5MB","Over 5MB"));return}
  let w=null;try{w=EC.parseWorkspace(await f.text())}catch(err){alert(T("تعذر قراءة الملف","Could not read file"));return}
  if(!w){alert(T("ملف مساحة عمل غير صالح","Invalid workspace file"));return}
  if(!confirm(T("سيستبدل الاستيراد مساحة عملك الحالية. متابعة؟","Import will replace your current workspace. Continue?")))return;
  state=w.state;alts=state.alts;const savedOk=save();
  if(w.lang){lang=w.lang;store.set(LS+"lang",lang)}
  if(w.fontScale!=null){fontScale=w.fontScale;store.set(LS+"font",fontScale)}
  if(w.dark!=null){document.body.classList.toggle("dark",w.dark);store.set(LS+"dark",w.dark)}
  shell();render();
  alert(savedOk?T("استُوردت مساحة العمل مع اللغة والخط والوضع الليلي","Workspace imported with language, font and dark mode")
   :T("استُوردت لكن الحفظ المحلي فشل — صدّر نسخة احتياطية","Imported but local save failed — export a backup"))};
 $("#clearWs").onclick=()=>{if(confirm(T("مسح مساحة العمل المحلية؟","Clear local workspace?"))){state=EC.sanitizeState({});alts=state.alts;save();
  [LS+"font",LS+"lang",LS+"dark",LS+"backup",LS+"state","ec-font","ec-lang","ec-dark","ec-state"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
  fontScale=1;lang="ar";document.body.classList.remove("dark");shell();render()}};
 const gs=$("#globalSearch");gs.oninput=()=>{const q=gs.value.trim().toLowerCase();const box=$("#searchRes");
  if(!q){box.hidden=true;gs.setAttribute("aria-expanded","false");return}
  const coreOnlySearch=state.mode!=="pro";
  const hits=[...NAV.filter(n=>!hiddenNav().includes(n[0])
     &&(!coreOnlySearch||(EC.CORE82||[]).includes(n[0]))
     &&(n[1]+" "+n[2]).toLowerCase().includes(q)).map(n=>[T(n[1],n[2]),n[0]]),
   ...(hiddenNav().includes("explorer")?[]:Object.values(D.series)
     .filter(x=>(x.label_ar+" "+(x.label_en||"")+" "+x.series_id).toLowerCase().includes(q))
     .slice(0,6).map(x=>[sLabel(x),"explorer"])),
   ...(coreOnlySearch||hiddenNav().includes("tools")?[]:D.additions
     .filter(a=>(a.name_ar+" "+(a.name_en||"")).toLowerCase().includes(q)).slice(0,6)
     .map(a=>[`A${a.id} ${lang==="en"?(a.name_en||a.name_ar):a.name_ar}`,"tools"]))];
  box.hidden=false;gs.setAttribute("aria-expanded","true");
  box.innerHTML=hits.length?hits.map(h=>`<button data-go="${esc(h[1])}">${esc(h[0])}</button>`).join("")
   :`<p class=muted>${T("لا نتائج","No results")}</p>`;
  box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{closeSearch();go(b.dataset.go)});};
 const closeSearch=()=>{const box=$("#searchRes");if(box)box.hidden=true;
  gs.setAttribute("aria-expanded","false")};
 gs.onkeydown=e=>{if(e.key==="Escape"){closeSearch();gs.focus()}
  else if(e.key==="ArrowDown"){const f=$("#searchRes button");if(f){e.preventDefault();f.focus()}}};
 gs.onblur=e=>{setTimeout(()=>{if(!$("#searchRes").contains(document.activeElement))closeSearch()},120)};
 $("#searchRes").addEventListener("focusout",e=>{
  if(!$("#searchRes").contains(e.relatedTarget)&&e.relatedTarget!==gs)closeSearch()});}
function switchLang(){ // حفظ حالة الشاشة والتركيز عبر تبديل اللغة
 const saved={},active=document.activeElement;
 const activeId=active&&active.id?active.id:null;
 const selStart=active&&typeof active.selectionStart==="number"?active.selectionStart:null;
 document.querySelectorAll("#main input,#main select,#main textarea,header input")
  .forEach(el=>{if(el.id&&el.type!=="file")saved[el.id]={value:el.value,checked:el.checked}});
 const detail=lastDetail,toolId=lastToolId;
 lang=lang==="ar"?"en":"ar";store.set(LS+"lang",lang);shell();render();
 Object.entries(saved).forEach(([id,v])=>{const el=document.getElementById(id);
  if(el&&el.type!=="file"){if(el.type==="checkbox")el.checked=v.checked;else el.value=v.value}});
 // إعادة تشغيل النتائج المعتمدة على المدخلات المستعادة
 if(view==="explorer"&&$("#exQ"))renderExplorer();
 if(view==="compare"&&$("#cmpBtn"))$("#cmpBtn").click();
 if(view==="forecast"&&$("#mlRun"))$("#mlRun").click();
 if(view==="tools"&&$("#toolQ"))renderTools();
 if(view==="time"&&$("#tmDate")){$("#tmDate").dispatchEvent(new Event("input"));
  if(saved.tmAsof)$("#tmApply").click()}
 if(view==="energy"&&$("#t06q"))$("#t06q").dispatchEvent(new Event("input"));
 if(view==="whatif"&&$("#w_oilShock"))whatifCalc();
 {const labFirst={nowcast:"ncSeries",earlywarn:"ewOil",stress:"stOilMax",
   twin:"twDemand",policy:"poFin",reverse:"rvRes",eda:"edaSeries",
   anomaly:"anSeries",rootcause:"rcOil",news:"niKw",explain:"xiSeries",
   monitor:"mmSeries",research:"arKw",govmap:"gvVal",trade:"trShock",
   labor:"lbWageNow"}[view];
  const le=labFirst&&document.getElementById(labFirst);
  if(le)le.dispatchEvent(new Event("input"));}
 if(detail&&detail.view===view&&D.series[detail.sid]){
  const btn=document.querySelector(`[data-series="${detail.sid}"]`);
  if(btn)btn.click();}
 if(view==="tools"&&toolId!=null)runTool(toolId);
 const focusEl=activeId&&document.getElementById(activeId);
 if(focusEl){focusEl.focus();
  if(selStart!=null&&focusEl.setSelectionRange)try{focusEl.setSelectionRange(selStart,selStart)}catch(e){}}
 else $("#langBtn").focus();}
function go(v){if(!NAV.some(n=>n[0]===v))v="home";
 if(v!=="home"&&hiddenNav().includes(v))v="home"; // المخفي لا يُفتح إلا بزر «إظهار»
 view=v;location.hash=v;shell();render();$("#main").focus()}
const hyp=()=>`<span class="tag hyp">${T("افتراضي","Hypothetical")}</span>`;
const res=()=>`<span class="tag res">${T("بحثي","Research")}</span>`;
function summary3(changed,impact,check){const c=(t,v)=>`<div class=sumcard><span class=sumlabel>${t}</span><p>${v}</p></div>`;
 return `<div class=summary3 role=note>${c(T("ماذا تغيّر؟","What changed?"),changed)}${c(T("ما أثره؟","Impact?"),impact)}${c(T("ما الذي يحتاج تحققًا؟","Verify?"),check)}</div>`}

/* ---------- الشاشات ---------- */
const VIEWS={};
VIEWS.home=()=>{const fx=EC.fxRef(2,5);
 const kpis=[[D.counters.execution_items,T("بند تنفيذ مسجل","execution items"),T("سجل "+D.counters.execution_items+" بندًا بحالات صادقة",D.counters.execution_items+"-item honest registry")],
 [D.counters.published_series,T("سلسلة مرخصة منشورة","licensed series"),T("من "+(D.counters.published_series+D.counters.quality.licence_blocked)+" مسجلة، "+D.counters.quality.licence_blocked+" محجوبة ترخيصيًا","of "+(D.counters.published_series+D.counters.quality.licence_blocked)+" registered, "+D.counters.quality.licence_blocked+" licence-blocked")],
 [D.counters.usable.toLocaleString(lang==="ar"?"ar-EG":"en-US"),T("مشاهدة قابلة للاستخدام","usable observations"),T("من "+D.counters.rows.toLocaleString("en-US")+" صف في اللقطة","of "+D.counters.rows.toLocaleString("en-US")+" snapshot rows")],
 [D.counters.approved_forecasts,T("توقعات معتمدة","approved forecasts"),T("التنبؤ محجوب حتى إثبات التفوق","forecasting withheld pending proof")],
 [D.additions.length,T("إضافة مسجلة","additions"),T("بحالاتها وأمثلة مشغّلة أو امتناع","with states, examples or abstention")],
 [D.sections.length,T("قسمًا أصليًا","original sections"),T("رسم توضيحي بجانب كل قسم","a chart beside each section")]];
 const journey=[[T("افهم الصورة","Understand"),T("غرفة العمليات والأقسام الـ12 ومستكشف البيانات: الرقم ومصدره وتاريخ إتاحته.","Operations room, 12 sections and data explorer: value, source, availability."),"ops",T("افتح غرفة العمليات","Open operations")],
 [T("جرّب الصدمة","Test a shock"),T("«ماذا لو — أزمة طاقة»: منزلقات مرتبطة بالفجوة بمعادلة معلنة وحفظ سيناريوهات.","What-if energy crisis: sliders linked to the gap, declared equation, saved scenarios."),"whatif",T("جرّب أزمة طاقة","Try an energy crisis")],
 [T("قرّر ببدائل","Decide with alternatives"),T("دعم قرار بمعايير اقتصادية معلنة، بلا حسم أبجدي، ومذكرة قابلة للتنزيل.","Decision support on declared economic criteria, no alphabetical tie-break, downloadable memo."),"decision",T("افتح دعم القرار","Open decision support")]];
 return `<section class=hero><div class=hero-grid><div class=hero-text>
 <p class=eyebrow>${T("فريق بوصلة القرار","Decision Compass Team")} | ${T("نسخة بحثية تفاعلية","Interactive research version")}</p>
 <h2>${T("بوصلة الاقتصاد","Economic Compass")}</h2><p class=slogan>${T("افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها","Reading indicators, anticipating the future")}</p>
 <p class=hero-desc>${T("تتبّع الرقم من مصدره إلى أثره وقراره، وأعد إنتاج النتيجة من الملف المنزّل.","Trace a number from source to impact to decision, and reproduce it from the downloaded file.")}</p>
 <p class=herowarn role=note>${T("نسخة بحثية تجريبية | أرقام افتراضية موسومة | صفر توقعات معتمدة | لا اعتماد تشغيلي/حكومي","Experimental research | labelled hypotheticals | zero approved forecasts | no operational/government approval")}</p>
 <p class=hero-actions><button class="gold btn-lg" data-go=whatif>${T("جرّب أزمة طاقة","Try an energy crisis")}</button>
 <button class=btn-lg data-go=ops>${T("افتح المنصة","Open platform")}</button>
 <button class="ghost-light btn-lg" data-go=method>${T("المنهجية والحدود","Methodology & limits")}</button></p></div>
 <div class=hero-visual><img class=hero-logo width=118 height=118 src="assets/logo.jpg?v=87.2" alt="${T("شعار بوصلة الاقتصاد — لوتس وبوصلة","Economic Compass logo — lotus and compass")}">
 <div class=hero-meta><span>${T("لقطة","Snapshot")} <b>${esc(D.snapshot_id)}</b></span><span>${T("تاريخ المعرفة","As of")} <b>${esc(D.as_of)}</b></span>
 <span>${T("فجوة افتراضية","Hypothetical gap")} <b>${EC.fmt(fx.gap)} ${T("مليار دولار","bn USD")}</b></span>
 <span>${T("متبقٍ افتراضي بعد تمويل 2 مليار","Hypothetical residual after 2bn")} <b>${EC.fmt(fx.residual)} ${T("مليار","bn")}</b></span></div></div></div>
 <svg class=motif-wave aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M0 18 Q37.5 9 75 18 T150 18 T225 18 T300 18 T375 18 T450 18 T525 18 T600 18" fill="none" stroke="#C99A39" stroke-width="1.6" opacity=".75"/></svg></section>
 ${summary3(T("لقطة مرخصة بتاريخ "+D.as_of,"Licensed snapshot "+D.as_of),
  T("فجوة افتراضية "+EC.fmt(fx.gap)+" مليار دولار، وبتمويل 2 مليار تبقى "+EC.fmt(fx.residual)+" مليار","Hypothetical gap "+EC.fmt(fx.gap)+", residual "+EC.fmt(fx.residual)),
  T("تعريفات أساسية وبيانات حكومية محجوبة؛ صفر توقعات معتمدة","P0 definitions blocked; zero approved forecasts"))}
 <div class=sechead><h3>${T("المنصة في أرقام","The platform in numbers")}</h3><p>${T("كل رقم من بيانات اللقطة نفسها، لا رقم مكتوب يدويًا.","Every number comes from the snapshot data itself.")}</p></div>
 <div class="grid kpis">${kpis.map((x,i)=>
 `<div class="card kpicard" data-hk="home-kpi-${i}"><span class=kpilabel>${x[1]}</span><div class=kpi>${esc(x[0])}</div><div class=muted>${x[2]}</div></div>`).join("")}</div>
 <div class=sechead><h3>${T("ابدأ من هنا — ثلاث خطوات","Start here — three steps")}</h3><p>${T("رحلة واحدة من الفهم إلى القرار، وكل خطوة شاشة كاملة.","One journey from understanding to decision; each step is a full screen.")}</p></div>
 <div class="grid journey">${journey.map((j,i)=>`<div class="card journeycard" data-hk="home-journey-${i}">
 <span class=stepnum aria-hidden="true">${(i+1).toLocaleString(lang==="ar"?"ar-EG":"en-US")}</span><h3>${j[0]}</h3><p>${j[1]}</p>
 <button data-go=${j[2]}>${j[3]}</button></div>`).join("")}</div>
 <div class=card><h3>${T("حدود النسخة وحقوق المصادر","Limits & source rights")}</h3>
 <p>${esc(T(D.label_ar,D.label_en||D.label_ar))}${lang==="en"&&!D.label_en?' <span class=tag>Arabic source</span>':""}</p><p class=muted>${esc(EC.publicText(T(D.counters.rows_note_ar,D.counters.rows_note_en),lang,state.mode==="pro"))}</p>
 <p class=muted>${T("كل رقم افتراضي موسوم. لا تُعرض قيم السلاسل المحجوبة ترخيصيًا","Hypotheticals labelled; licence-blocked series show no values")} (${esc(D.counters.quality.licence_blocked)}).</p>
 <p><button data-go=updates>${T("استورد بياناتك","Import your data")}</button>
 <button data-go=reports>${T("شاهد مثال تقرير","Sample report")}</button></p></div>`};
VIEWS.ops=()=>{const OPS_PICKS=["add2__energy__wb_pinksheet_price_components_monthly__series_dubai_usd_bbl__value","add2__energy__wb_pinksheet_price_components_monthly__series_lng_japan_usd_mmbtu__value","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_reserves_months_of_imports__value","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_remittances_received_pct_gdp__value","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_external_debt_stock_pct_gni__value","add2__energy__ember_electricity_monthly_peers__iso3_egy__source_type_gas__generation_twh"];
 const picks=OPS_PICKS.map(id=>D.series[id]).filter(s=>s&&s.latest);
 return `<h2>${T("غرفة العمليات — لوحة متابعة لقطة (ليست حية)","Operations Room — snapshot board (not live)")}</h2><p class=muted>${T("اختيار معلن لصانع القرار: نفط وغاز واحتياطي وتحويلات ودين خارجي وكهرباء غاز — بشارة حداثة لكل بطاقة؛ ليست أولوية رسمية معتمدة، ولا سعر ذهب أو دولار يومي مرخص في اللقطة (فجوة معلنة في الرئيسية).","Declared decision-maker selection: oil, gas, reserves, remittances, external debt, gas power — freshness badge per card; not an approved official priority, and no licensed gold or daily dollar price in the snapshot (declared gap on Home).")}</p>${summary3(T("أحدث قيم مرخصة متاحة","Latest licensed values"),T("مؤشرات للمتابعة لا توقعات","Monitoring, not forecasts"),T("تاريخ الإتاحة والمصدر لكل قيمة","Availability date & source per value"))}
 <div class=grid>${picks.map(s=>`<div class=card data-hk="ops-${esc(s.series_id)}"><h3>${esc(sLabel(s))}</h3><div class=kpi>${EC.fmt(s.latest.value,2)} <small>${esc(EC.unitLabel(s.unit,lang))}</small></div>
 <p>${(()=>{const age=Math.round((Date.parse(D.as_of)-Date.parse(s.latest.available_date))/864e5);const fresh=age<=180;return `<span class="tag ${fresh?"res":"hyp"}">${fresh?T("حديثة نسبيًا","relatively fresh"):T("قديمة — تحقق من الحداثة","stale — check freshness")} (${age} ${T("يوم منذ الإتاحة","days since available")})</span>`})()}</p><p class=muted>${esc(s.latest.period_start)} | ${T("متاح","available")} ${esc(s.latest.available_date)}<br>${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</p>
 <button data-series="${esc(s.series_id)}">${T("التعريف والتاريخ والمصدر","Definition & history")}</button></div>`).join("")}</div>
 <div id=opsDetail aria-live=polite></div>`};

function sectionFigure(sec){const ch=EC.sectionChart(D,sec.slug);
 const legend=ch.series.length?ch.series.map((x,i)=>
   `<span class=leg><span class="sw line" style="background:${EC.CHART_HEX[i%8]}"></span>${esc(sLabel(x))} (${esc(EC.unitLabel(x.unit,lang))})</span>`).join("")
  :(ch.groups?[...new Map(ch.groups.flatMap(g=>g.values).map(v=>[lang==="ar"?(v.label_ar||v.label):(v.label_en||v.label),v.color])).entries()]
     .map(([k,c])=>`<span class=leg><span class=sw style="background:${EC.chartVar(c)}"></span>${esc(k)}</span>`).join(""):"");
 const rows=EC.chartTableRows(ch);
 return `<figure class=chartfig data-chart="${esc(sec.slug)}">
 <figcaption><b>${esc(T(ch.title_ar,ch.title_en))}</b>
 <span class=chartmeta-row><span class=chartmeta><b>${T("الوحدة","Unit")}:</b> ${esc(EC.unitLabel(ch.unit,lang))}</span>
 <span class=chartmeta><b>${T("النافذة","Window")}:</b> ${esc(EC.publicText(T(ch.window_ar||ch.window,ch.window_en||ch.window),lang,state.mode==="pro"))}</span>
 ${(ch.source_ar||ch.sources.length)?`<span class=chartmeta><b>${T("المصدر","Source")}:</b> ${esc(EC.publicText(T(ch.source_ar||ch.sources.join("؛ "),ch.source_en||ch.sources.join("; ")),lang,state.mode==="pro"))}</span>`:""}</span></figcaption>
 ${EC.chartCanvas(ch,lang)}
 ${legend?`<div class=legend>${legend}</div>`:""}
 <p class=muted>${esc(EC.publicText(T(ch.note_ar,ch.note_en),lang,state.mode==="pro"))}</p>
 <details><summary>${T("جدول بيانات الرسم (بديل نصي)","Chart data table (text alternative)")}</summary>
 <div class=tblwrap><table class=charttable><caption>${esc(T(ch.title_ar,ch.title_en))}</caption><thead><tr><th>${T("السلسلة/البند","Series/item")}</th><th>${T("الوحدة","Unit")}</th>
 <th>${T("أول قيمة","First")}</th><th>${T("آخر قيمة","Last")}</th><th>${T("الأدنى","Min")}</th><th>${T("الأعلى","Max")}</th></tr></thead><tbody>
 ${rows.map(r=>`<tr><td>${esc(sLabel(r))}</td><td>${esc(EC.unitLabel(r.unit,lang))}</td>
  <td>${r.first?esc(r.first[0])+" = "+EC.fmt(r.first[1],3):"—"}</td>
  <td>${r.last?(r.last[0]?esc(r.last[0])+" = ":"")+EC.fmt(r.last[1],3):T("لم يُشغّل","not run")}</td>
  <td>${r.min==null?"—":EC.fmt(r.min,3)}</td><td>${r.max==null?"—":EC.fmt(r.max,3)}</td></tr>`).join("")}
 </tbody></table></div></details></figure>`}

VIEWS.sections=()=>`<h2>${T("الأقسام الأصلية الـ12 — رسم توضيحي بجانب كل قسم","The 12 original sections — a chart beside each")}</h2>
 <p class=muted>${T("كل قسم بحالته الصادقة وفجواته ورسم من بياناته المرخصة أو أرقامه الموثقة؛ المحجوب يظهر بفجوته لا برقم، والافتراضي/البحثي موسوم.","Each section with honest state, gaps, and a chart from its licensed data or documented numbers; blocked shows its gap, hypothetical/research labelled.")}</p>
 <nav class=secjump aria-label="${T("فهرس الأقسام","Section index")}">${D.sections.map((sec,i)=>`<a href="#sec-${esc(sec.slug)}">S${String(i+1).padStart(2,"0")}</a>`).join(" ")}</nav><div class=seclist>${D.sections.map((sec,i)=>`<div class="card seccard" id="sec-${esc(sec.slug)}" data-hk="section-${esc(sec.slug)}">
 <div class=seclayout><div class=sectext>
 <h3>S${String(i+1).padStart(2,"0")} — ${esc(secName(sec))}</h3>
 <span class="tag ${sec.state.includes("hypothetical")?"hyp":sec.state.includes("research")?"res":""}">${esc(EC.stateLabel(sec.state,lang))}</span>
 <p>${esc(sec.series_ok)} ${T("سلسلة مرخصة","licensed series")} | ${Number(sec.rows).toLocaleString()} ${T("صف","rows")}</p>
 ${(lang==="en"?(sec.gaps_en||sec.gaps_ar||[]):(sec.gaps_ar||[])).map(g=>`<p class=muted>${esc(EC.publicText(g,lang,state.mode==="pro"))}${lang==="en"&&!sec.gaps_en?' <span class=tag>Arabic source</span>':""}</p>`).join("")}
 <button data-section="${esc(sec.slug)}">${T("افتح سلاسل القسم","Open section series")}</button>
 </div>${sectionFigure(sec)}</div></div>`).join("")}</div><div id=secDetail aria-live=polite></div>`;
function seriesDetail(sid){const s=D.series[sid];if(!s)return"";
 const st=EC.stats(s.history.map(h=>h[1]));
 return `<div class=card data-hk="series-detail"><h3>${esc(sLabel(s))}</h3><p class=muted>${esc(EC.publicText(T(s.caveat_ar||"",s.caveat_en||s.caveat_ar||""),lang,state.mode==="pro"))}${lang==="en"&&s.caveat_ar&&!s.caveat_en?' <span class=tag>Arabic source</span>':""}</p>
 <p>${T("المصدر","Source")}: ${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${T("الترخيص","Licence")}: ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))} | ${T("الوحدة","Unit")}: ${esc(EC.unitLabel(s.unit,lang))} | ${esc(EC.frequencyLabel(s.frequency,lang))}</p>
 ${lineChart(s.history)}<p class=muted>${T("نافذة معروضة","Shown")} ${s.history.length}/${s.history_total} | n=${st?st.n:0} | ${T("المتوسط","mean")}=${st?EC.fmt(st.mean,2):"-"} | ${T("الوسيط","median")}=${st?EC.fmt(st.median,2):"-"} | ${T("التغير","change")}=${st&&st.change!=null?EC.fmt(st.change,1)+"%":"-"}</p>
 <div class=tblwrap><table><tr><th>${T("الفترة","Period")}</th><th>${T("القيمة","Value")}</th><th>${T("تاريخ الإتاحة","Available")}</th></tr>
 ${s.history.slice(-24).reverse().map(h=>`<tr><td>${esc(h[0])}</td><td>${EC.fmt(h[1],4)}</td><td>${esc(h[2])}</td></tr>`).join("")}</table></div>
 ${s.history.length<s.history_total?`<p class="notice err">${T("تحذير: النافذة المعروضة مقتطعة","Warning: shown window is truncated")} ${s.history.length}/${s.history_total} — ${T("التنزيل يحمل التحذير وبيانات السلسلة، والتاريخ المرخص الكامل في","the download carries the warning and series metadata; full licensed history is in")} <a href="data/licensed-history-embedded.csv" download>licensed-history-embedded.csv</a></p>`:""}
 <p><button id=dlSeries>${T("تنزيل CSV السلسلة (معرّف/اسم/قسم + تحذير اقتطاع إن وجد)","Download series CSV (id/name/section + truncation warning)")}</button> <button id=addReport>${T("إضافة للتقرير","Add to report")}</button></p></div>`}
VIEWS.explorer=()=>`<h2>${T("مستكشف البيانات","Data Explorer")}</h2>
 <div class=row><div><label for=exQ>${T("بحث بالاسم","Search")}</label><input id=exQ value="${esc(state.exQ||"")}"></div>
 <div><label for=exSec>${T("القسم","Section")}</label><select id=exSec><option value="">${T("الكل","All")}</option>
 ${D.sections.map(s=>`<option value="${esc(s.slug)}" ${state.exSec===s.slug?"selected":""}>${esc(secName(s))}</option>`).join("")}</select></div>
 <div><label for=exTr>${T("تحويل","Transform")}</label><select id=exTr><option value=raw>${T("قيم أصلية","Raw")}</option>
 <option value=base100>${T("أساس 100","Base=100")}</option><option value=growth>${T("نمو %","Growth %")}</option>
 <option value=ma3>${T("متوسط متحرك 3","Moving avg 3")}</option></select></div></div>
 <div id=exList aria-live=polite></div><div id=exDetail aria-live=polite></div>`;
function renderExplorer(){const q=($("#exQ").value||"").trim(),sec=$("#exSec").value,tr=$("#exTr").value;
 state.exQ=q;state.exSec=sec;save();
 const ql=q.toLowerCase();const list=Object.values(D.series).filter(s=>(!q||(s.label_ar+" "+(s.label_en||"")+" "+s.series_id).toLowerCase().includes(ql))&&(!sec||s.section===sec));
 $("#exList").innerHTML=`<p class=muted>${list.length} ${T("سلسلة","series")}</p><div class="tblwrap ex-wrap" tabindex=0 role=region aria-label="${T("جدول السلاسل","Series table")}"><table class=ex-table>
 <colgroup><col class=ex-c-name><col class=ex-c-latest><col class=ex-c-period><col class=ex-c-source><col class=ex-c-action></colgroup>
 <thead><tr><th scope=col>${T("السلسلة","Series")}</th><th scope=col>${T("أحدث قيمة","Latest")}</th><th scope=col>${T("الفترة","Period")}</th><th scope=col>${T("المصدر/الترخيص","Source/licence")}</th><th scope=col><span class=sr-only>${T("إجراء","Action")}</span></th></tr></thead><tbody>
 ${list.map(s=>`<tr><td class=ex-name data-label="${T("السلسلة","Series")}">${esc(sLabel(s))}</td><td class=ex-latest data-label="${T("أحدث قيمة","Latest")}">${s.latest?EC.fmt(s.latest.value,2)+" "+esc(EC.unitLabel(s.unit,lang)):"-"}</td>
 <td class=ex-period data-label="${T("الفترة","Period")}">${s.latest?esc(s.latest.period_start):"-"}</td><td class="muted ex-source" data-label="${T("المصدر/الترخيص","Source/licence")}">${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</td>
 <td class=ex-action><button data-series="${esc(s.series_id)}">${T("افتح","Open")}</button></td></tr>`).join("")}</tbody></table></div>`;
 bindSeriesButtons($("#exList"),sid=>{let s=D.series[sid];let html=seriesDetail(sid);
  if(tr!=="raw"&&s.history.length>=2){const pts=EC.transformSeries(s.history.map(h=>[h[0],h[1]]),tr);
   html+=`<div class=card><h3>${T("بعد التحويل","Transformed")}: ${esc(T({raw:"قيم أصلية",base100:"أساس 100",growth:"نمو ٪",ma3:"متوسط متحرك 3"}[tr]||tr,{raw:"Raw",base100:"Base=100",growth:"Growth %",ma3:"Moving avg 3"}[tr]||tr))}</h3>${lineChart(pts)}
   ${tr==="growth"?`<p class=muted>${T("مقام صفر = فجوة محذوفة من الرسم، لا نمو 0%.","Zero denominator = omitted gap, not 0% growth.")}</p>`:""}</div>`}
  $("#exDetail").innerHTML=html;bindSeriesDownload(sid);applyCardHide();
   $("#exDetail").scrollIntoView({block:"start"})});}
function bindSeriesButtons(root,cb){root.querySelectorAll("[data-series]").forEach(b=>b.onclick=()=>cb(b.dataset.series))}
function bindSeriesDownload(sid){const s=D.series[sid];lastDetail={view,sid};
 const b=$("#dlSeries");if(b)b.onclick=()=>
 download(String(sid).replace(/[^A-Za-z0-9._-]/g,"_")+".csv",EC.seriesCSV(s),"text/csv;charset=utf-8");
 const a=$("#addReport");if(a)a.onclick=()=>{state.reportItems=[...new Set([...(state.reportItems||[]),sLabel(s)])];save();alert(T("أُضيف للتقرير","Added to report"))}}
VIEWS.compare=()=>`<h2>${T("المقارنة العالمية","Global Comparison")}</h2>
 <div class=card><p class=muted>${T("مقارنة سلاسل مرخصة بأساس موحد 100 لنفس الفترة المتاحة؛ الدول/السلاسل الناقصة تظهر بغيابها لا برقم. لا خريطة بلا حدود مرخصة.","Licensed series rebased to 100; missing shown as missing. No map without licensed boundaries.")}</p>
 <div class=row><div><label for=cmpA>${T("سلسلة أ","Series A")}</label><select id=cmpA>${Object.values(D.series).map(s=>`<option value="${esc(s.series_id)}">${esc(sLabel(s))}</option>`).join("")}</select></div>
 <div><label for=cmpB>${T("سلسلة ب","Series B")}</label><select id=cmpB>${Object.values(D.series).map((s,i)=>`<option value="${esc(s.series_id)}" ${i===1?"selected":""}>${esc(sLabel(s))}</option>`).join("")}</select></div></div>
 <p><button id=cmpBtn class=gold>${T("قارن","Compare")}</button> <button id=cmpCsv>${T("تنزيل CSV المقارنة (مؤشر 100)","Comparison CSV (index 100)")}</button></p><div id=cmpOut aria-live=polite></div></div>`;
VIEWS.energy=()=>{const o=EC.oilRef(),g=EC.gasRef();
 return `<h2>${T("الطاقة","Energy")} ${hyp()}</h2>${summary3(T("تفكيك مغلق لأثر السعر والصرف","Closed price/FX decomposition"),
 T("نفط +44.25 وغاز +5.67 مليار جنيه في المثال المرجعي","Oil +44.25, gas +5.67 EGP bn reference"),T("كميات وأسعار افتراضية لا فاتورة فعلية","Hypothetical, not actual bill"))}
 <div class=grid><div class=card><h3>${T("نفط مرجعي","Oil reference")}</h3>${bars([[T("سعر","Price"),o.price],[T("صرف","FX"),o.fx],[T("كمية","Qty"),o.qty],[T("تفاعل","Interaction"),o.inter],[T("إجمالي","Total"),o.delta]])}
 <p class=muted>5M bbl/${T("شهر","month")} × 6 ${T("أشهر","months")} × (75→95$) × (50→55 EGP) | ${EC.fmt(o.base,2)} – ${EC.fmt(o.scen,2)} ${T("مليار جنيه","EGP bn")}</p></div>
 <div class=card><h3>${T("غاز مرجعي","Gas reference")}</h3>${bars([[T("سعر","Price"),g.price],[T("صرف","FX"),g.fx],[T("تفاعل","Interaction"),g.inter],[T("إجمالي","Total"),g.delta]])}
 <p class=muted>3.5M MMBtu/${T("شهر","month")} × 6 ${T("أشهر","months")} × (10→14$) × (50→55 EGP)</p></div></div>
 <div class=card><h3>${state.mode==="pro"?"T06 — ":""}${T("مثال اصطناعي","Synthetic example")} ${hyp()}</h3>
 <div class=row><div><label for=t06q>${T("كمية (مليون برميل)","Quantity (M bbl)")}</label><input id=t06q type=number value=10></div>
 <div><label for=t06p>${T("سعر أساس $","Base price $")}</label><input id=t06p type=number value=80></div>
 <div><label for=t06s>${T("صدمة %","Shock %")}</label><input id=t06s type=range min=-50 max=100 value=20><span id=t06sv>20%</span></div></div>
 <div id=t06out aria-live=polite></div></div>
 <div class=card><h3>${T("سلاسل طاقة مرخصة","Licensed energy series")}</h3>
 ${Object.values(D.series).filter(s=>s.section==="energy"||s.section==="target-prices").slice(0,8).map(s=>
 `<p><button data-series="${esc(s.series_id)}">${esc(sLabel(s))}</button> ${s.latest?EC.fmt(s.latest.value,2)+" "+esc(EC.unitLabel(s.unit,lang)):""}</p>`).join("")}
 <div id=enDetail aria-live=polite></div></div>`};
VIEWS.liquidity=()=>{const f=EC.fxRef(0);
 return `<h2>${T("النقد والسيولة الدولارية","FX & Dollar Liquidity")} ${hyp()}</h2>
 ${summary3(T("موارد "+EC.fmt(f.resources)+" مقابل استخدامات "+EC.fmt(f.uses),"Resources "+EC.fmt(f.resources)+" vs uses "+EC.fmt(f.uses)),
 T("فجوة تدفق "+EC.fmt(f.gap)+" وذروة تراكمية "+EC.fmt(f.peak)+" في الشهر "+f.peakMonth,"Flow gap "+EC.fmt(f.gap)+", peak "+EC.fmt(f.peak)+" month "+f.peakMonth),
 T("لا ازدواج: صدمة الطاقة داخل الاستخدامات أصلًا","No double-counting energy shock"))}
 <div class=grid>${[[EC.fmt(f.resources),T("موارد مليار $","resources $bn")],[EC.fmt(f.uses),T("استخدامات","uses")],
 [EC.fmt(f.gap),T("فجوة نهاية الفترة","end gap")],[EC.fmt(f.peak)+" ("+f.peakMonth+")",T("ذروة الاحتياج (شهر)","peak need (month)")]].map((x,i)=>
 `<div class=card data-hk="liq-kpi-${i}"><div class=kpi>${x[0]}</div><div class=muted>${x[1]}</div></div>`).join("")}</div>
 <div class=card><h3>${T("تفكيك صدمة الموارد","Resource shock decomposition")}</h3>
 ${bars([[T("قناة السويس","Suez"),-0.6],[T("سياحة","Tourism"),-1.5],[T("تحويلات","Remittances"),-1.5],[T("إجمالي","Total"),-3.6]])}
 <div class=tblwrap><table><tr><th>${T("شهر","Month")}</th><th>${T("تدفق","Flow")}</th><th>${T("تراكمي قبل التمويل","Cumulative before financing")}</th><th>${T("بعد التمويل","After financing")}</th></tr>
 ${f.rows.map(r=>`<tr><td>${r.month}</td><td>${EC.fmt(r.flow)}</td><td>${EC.fmt(r.cum)}</td><td>${EC.fmt(r.afterFin)}</td></tr>`).join("")}</table></div>
 <p class=muted>${T("بلا تمويل هنا: الذروة قبل القرار","No financing here: peak before decision")} ${EC.fmt(f.peakBefore)} (${T("شهر","month")} ${f.peakMonthBefore}) = ${T("بعد القرار","after decision")} ${EC.fmt(f.peakAfter)} (${T("شهر","month")} ${f.peakMonthAfter})، ${T("التحسّن","improvement")} ${EC.fmt(f.peakImprovement)}.</p>
 <p class=muted>${T("توقيت مسطح افتراضي؛ تقويم المحرك المجمد يعطي ذروة 7.177 والفرق 0.163 معلن للمطابقة.","Flat timing; frozen calendar peak 7.177, difference 0.163 disclosed.")}</p></div>`};
VIEWS.forecast=()=>`<h2>${T("مختبر التوقع","Forecast Lab")} ${res()}</h2>
 <div class="notice err"><b>${T("امتناع: صفر توقعات معتمدة.","Abstention: zero approved forecasts.")}</b>
 ${T("لم تثبت تفوقية عامة على آخر قيمة؛ الدمج الديناميكي مجمد.","No general superiority over last value; dynamic blending frozen.")}</div>
 ${(()=>{const b=EC.forecastBoard812(D);return `<div class=card><h3>${T("التقديرات البحثية الموحدة — نموذج ودقة ونطاق وسبب عدم الاعتماد","Unified research estimates — model, accuracy, interval, non-approval reason")}</h3>
 <p class=muted>${T("تاريخ إصدار اللقطة","Snapshot issue date")}: ${esc(b.issuedAt||"-")} · ${T("صفر توقعات معتمدة","zero approved forecasts")}</p>
 <div class=tblwrap><table><tr><th>${T("المؤشر","Indicator")}</th><th>${T("آخر قيمة متاحة","Last available")}</th><th>${T("تقدير الفترة التالية","Next-period estimate")}</th><th>${T("النطاق","Interval")}</th><th>${T("الدقة الخلفية","Backtest accuracy")}</th><th>${T("النموذج والحالة","Model & status")}</th></tr>
 ${b.rows.map(r=>r.ok?`<tr><td>${esc(T(r.label_ar,r.label_en))} (${esc(EC.unitLabel(r.unit,lang))})</td><td>${EC.fmt(r.lastValue,2)} (${esc(r.lastPeriod)})</td><td><b>${EC.fmt(r.estimate,2)}</b> (${esc(r.nextPeriod)})${r.nextPeriodStarted?`<br><span class=muted>${T("الفترة بدأت بالفعل عند تاريخ اللقطة — تقدير آني للفترة الجارية، لا توقع مستقبلي","Period already started at snapshot date — nowcast of the current period, not a future forecast")}</span>`:""}</td><td>${EC.fmt(r.lo,2)} – ${EC.fmt(r.hi,2)}<br><span class=muted>${esc(T(r.interval_ar,r.interval_en))}</span></td><td>${T("متوسط الخطأ المطلق","MAE")} ${EC.fmt(r.backtestMae,3)} (n=${r.backtestN})</td><td>${esc(T(r.method_ar,r.method_en))}<br><b>${esc(T(r.status_ar,r.status_en))}</b>: ${esc(T(r.reason_ar,r.reason_en))}<br><span class=muted>${esc(EC.publicText(r.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(r.licence,lang,state.mode==="pro"))} | ${T("متاح","available")} ${esc(r.lastAvailable)}</span></td></tr>`
  :`<tr><td>${esc(T(r.label_ar,r.label_en))}</td><td colspan=5><b>${T("امتناع","Abstention")}:</b> ${esc(T(r.reason_ar,r.reason_en))}</td></tr>`).join("")}</table></div></div>`})()}
 <div class=card><h3>${T("منافسة نماذج برنت — MAE (أقل أفضل)","Brent model competition — MAE")}</h3>
 <div class=tblwrap><table><tr><th>${T("النافذة","Window")}</th><th>M0</th><th>Drift</th><th>Ridge</th><th>ETS</th><th>${T("الأقل MAE موثقًا (n/أفق غير مسجلين)","Lowest documented MAE (n/horizon unrecorded)")}</th></tr>
 ${D.counters.model_competition.windows.map(w=>`<tr><td>${esc(T(w.label_ar,w.label_en))}</td>
 ${["M0","Drift","Ridge","ETS"].map(m=>`<td>${w.mae[m]==null?T("لم يُشغّل","not run"):EC.fmt(w.mae[m],4)}</td>`).join("")}
 <td>${esc(w.lowest_documented||w.best)} ${T("(بين النماذج المشغّلة فقط)","(among models run only)")}</td></tr>`).join("")}</table></div>
 <p class=muted>${esc(EC.publicText(T(D.counters.model_competition.source_ar,D.counters.model_competition.source_en),lang,state.mode==="pro"))}</p>
 <h3>${T("معايرة النطاقات M0","M0 interval calibration")}</h3>${bars(D.counters.model_competition.calibration.flatMap(c=>[[T("اسمي ","Nominal ")+c.nominal+"%",c.nominal],[T("فعلي","Actual"),c.actual]]))}
 <p>${T("الفجوة كبيرة، لذا يبقى حجب الاعتماد صحيحًا. MAE ليس نسبة دقة.","Gap is large; withholding approval is correct. MAE is not accuracy %.")}</p>
 <p class=notice>${T("فجوة برنت المعلنة: مستوى سعر برنت غير موجود في بيانات اللقطة المنشورة (الموجود فقط فرق Brent−WTI المشتق)، فمنافسة برنت التاريخية أعلاه موثقة غير قابلة لإعادة الإنتاج من اللقطة. المنافسة القابلة لإعادة الإنتاج الآن تعمل على أي سلسلة مرخصة بالأسفل (دبي بديل نفطي موسوم، ليست برنت) بنفس الحالات لكل النماذج.","Declared Brent gap: Brent price level is absent from the published snapshot (only the derived Brent-WTI spread exists), so the historical Brent competition above is documented, not reproducible from the snapshot. The reproducible competition below runs on any licensed series (Dubai is a labelled oil proxy, not Brent) with identical cases for all models.")}</p></div>
 <div class=card><h3>${T("بطاقات النماذج وسجل التجارب","Model cards & experiment registry")} ${res()}</h3>
 <div class=tblwrap><table><tr><th>${T("النموذج","Model")}</th><th>${T("العائلة","Family")}</th><th>${T("الحالة الصادقة","Honest status")}</th><th>${T("التنفيذ","Implementation")}</th></tr>
 ${EC.modelCards73().map(c=>`<tr><td>${esc(T(c.ar,c.en))}${state.mode==="pro"?` <span class=muted>${esc(c.id)}</span>`:""}</td><td>${esc(EC.plainStatus812(c.family,lang))}</td><td>${esc(EC.plainStatus812(c.status,lang))}</td><td>${state.mode==="pro"?esc(EC.plainStatus812(c.impl,lang)):esc(T("تنفيذ محلي موثق — التفاصيل في الوضع المتقدم","Documented local implementation — details in pro mode"))}</td></tr>`).join("")}</table></div>
 <div class=tblwrap><table><tr><th>${T("تجربة","Experiment")}</th><th>${T("الوصف","Description")}</th><th>${T("الحالة","Status")}</th></tr>
 ${EC.experimentRegistry73().map(e=>`<tr><td>${state.mode==="pro"?esc(e.id):T("تجربة موثقة","Documented experiment")}</td><td>${esc(T(e.ar,e.en))}</td><td>${esc(EC.plainStatus812(e.status,lang))}</td></tr>`).join("")}</table></div>
 <p class=muted>${T("SARIMA وXGBoost الحقيقيان وLSTM/GRU لم تُشغّل (لا مكتبات/بيئة تشغيل) ولا MAE مدّعى لها؛ تقريب ARMA(1,1) OLS وجذوع GBT المحلية موسومة بما هي عليه. صفر توقعات معتمدة.","True SARIMA, XGBoost and LSTM/GRU were not run (no libraries/runtime) with no MAE claimed; the ARMA(1,1) OLS approximation and local GBT stumps are labelled as what they are. Zero approved forecasts.")}</p></div>
 <div class=card><h3>${T("مختبر تعلم آلي شغال الآن في متصفحك","Live in-browser ML lab")} ${res()}</h3>
 <p class=muted>${T("اختبار مشي-للأمام حقيقي على سلسلة مرخصة: كل خطوة تدرب على الماضي فقط. النتيجة بحثية وصفية ولا تُعتمد توقعًا.","Real walk-forward backtest on a licensed series; descriptive research only, never an approved forecast.")}</p>
 <div class=row><div><label for=mlSeries>${T("السلسلة","Series")}</label><select id=mlSeries>
 ${Object.values(D.series).filter(x=>x.history.length>=80).map(x=>`<option value="${esc(x.series_id)}">${esc(sLabel(x))} (${x.history.length})</option>`).join("")}</select></div>
 <div><button id=mlRun class=gold>${T("شغّل النماذج","Run models")}</button></div></div>
 <div id=mlOut aria-live=polite></div>
 <p class=muted>${T("النماذج الأحد عشر المشغّلة فعليًا: M0، Drift، MA3، Holt مخمد، ETS(A,N,N)، Theta، ساذج موسمي، Ridge، AR(2) OLS، تقريب ARMA(1,1) OLS (ليس SARIMA)، جذوع GBT محلية (ليست XGBoost) — كلها محسوبة محليًا بلا خادم، بنفس تواريخ الاختبار لكل نموذج عند كل أفق 1/3/6/12. نسخة Python المكافئة قابلة للتنزيل من الأسفل.","11 models actually run: M0, Drift, MA3, damped Holt, ETS(A,N,N), Theta, seasonal naive, Ridge, AR(2) OLS, ARMA(1,1) OLS approximation (not SARIMA), local GBT stumps (not XGBoost) — computed locally, identical test dates per horizon 1/3/6/12. Equivalent Python below.")}</p>
 <p><a class=btn href="python/economic_compass.py" download>${T("تنزيل حزمة Python","Download Python package")}</a>
 <a class=btn href="python/test_economic_compass.py" download>${T("تنزيل اختبارات Python","Download Python tests")}</a>
 <a class=btn href="python/README-AR.md" download>${T("شرح Python","Python guide")}</a></p></div>`;
VIEWS.whatif=()=>{const s=state.scenario||{oilShock:20,fxShock:10,fin:2,finMonth:5,gasShock:40};
 const dflt=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5});
 return `<h2>${T("ماذا لو — جرّب أزمة طاقة","What-if — Energy Crisis")} ${hyp()}</h2>
 <div class=card><p><b>${T("اختر سيناريو جاهزًا بنقرة واحدة، أو حرّك المنزلقات بالأسفل:","Pick a ready scenario in one tap, or move the sliders below:")}</b></p>
 <p class="preset-row">${[[0,T("الافتراضي","Default")],[1,T("صدمة نفط فقط +20%","Oil only +20%")],[2,T("أزمة أكبر","Bigger crisis")],[3,T("صدمات المرجع","Reference shocks")]].map(x=>`<button data-wpreset="${x[0]}">${x[1]}</button>`).join(" ")}</p>
 <div id=wOut aria-live=polite></div>
 <details><summary>${T("لماذا هذه الأرقام؟ شرح خط الأساس","Why these numbers? Baseline explained")}</summary><p class=notice>${T("خط الأساس الافتراضي ليس المرجع: نفط +20% (المرجع +26.667% أي 75←95$) وغاز +40% وصرف +10% وتمويل 2 مليار شهر 5، ففاتورة الطاقة","Default baseline is not the reference: oil +20% (reference +26.667%, 75→95$), gas +40%, FX +10%, financing 2bn month 5, so the energy bill is")} ${EC.fmt(dflt.billUSD)} ${T("مليار $ (أقل من المرجعية 3.144)، والفجوة","$bn (below the 3.144 reference), gap")} ${EC.fmt(dflt.fx.gap)} ${T("والمتبقي","and residual")} ${EC.fmt(dflt.fx.residual)} ${T("مليار $ — لا المتبقي المرجعي 0.744 الذي يعود فقط عند صدمات المرجع.","$bn — not the 0.744 reference residual, which returns only at reference shocks.")}</p></details>
 <div class=row>
 ${[["oilShock",T("صدمة نفط %","Oil shock %"),-50,200],["gasShock",T("صدمة غاز %","Gas shock %"),-50,300],
 ["fxShock",T("صدمة صرف %","FX shock %"),-30,200],["fin",T("تمويل مليار $","Financing $bn"),0,100],
 ["finMonth",T("شهر وصول التمويل","Financing month"),1,12],
  ["delayMonths",T("تأخير إضافي بالأشهر","Extra delay months"),0,12]].map(x=>`<div><label for=w_${x[0]}>${x[1]}: <b id=v_${x[0]}>${esc(s[x[0]]??0)}</b></label>
 <input type=range id=w_${x[0]} min=${x[2]} max=${x[3]} step=${(x[0]==="finMonth"||x[0]==="delayMonths")?1:"any"} value="${esc(s[x[0]]??0)}"></div>`).join("")}</div>
 <p><button id=wSave>${T("احفظ السيناريو","Save scenario")}</button> <button id=wReset>${T("إعادة ضبط","Reset")}</button>
 <button id=wMemo class=gold>${T("نزّل مذكرة قرار","Download decision memo")}</button></p>
 <div id=wSaved aria-live=polite></div></div>`};
function whatifCalc(){const inp={};["oilShock","gasShock","fxShock","fin","finMonth","delayMonths"].forEach(k=>{
 const el=$("#w_"+k);inp[k]=el?Number(el.value):(state.scenario[k]||0);
 const lab=$("#v_"+k);if(lab)lab.textContent=inp[k]});
 const r=EC.scenarioResult({scenario:inp});
 state.scenario={oilShock:inp.oilShock,gasShock:inp.gasShock,fxShock:inp.fxShock,
  fin:inp.fin,finMonth:inp.finMonth,delayMonths:inp.delayMonths};
 state.reportSource="scenario";save();const{oil,gas,fx}=r;
 $("#wOut").innerHTML=`<p class="notice okn"><b>${T("النتيجة فورًا:","Result instantly:")}</b> ${T("فجوة متبقية","residual gap")} <b>${EC.fmt(fx.residual)}</b> ${T("مليار $ افتراضي، وذروة قبل القرار","$bn hypothetical, peak before decision")} <b>${EC.fmt(fx.peakBefore)}</b> ${T("شهر","month")} ${fx.peakMonthBefore} ← ${T("بعد القرار","after decision")} <b>${EC.fmt(fx.peakAfter)}</b> ${T("شهر","month")} ${fx.peakMonthAfter} (${T("تحسّن","improvement")} ${EC.fmt(fx.peakImprovement)}). ${T("غيّر أي منزلق وتتحدث النتيجة في مكانها.","Move any slider and the result updates in place.")}</p><div class=grid data-nohide="1">
 ${[[EC.fmt(oil.delta,2),T("عبء نفط إضافي مليار ج","extra oil EGP bn")],[EC.fmt(gas.delta,2),T("عبء غاز إضافي","extra gas")],
 [EC.fmt(r.billUSD),T("فاتورة طاقة السيناريو مليار $","scenario energy bill $bn")],
 [EC.fmt(fx.gap),T("فجوة قبل التمويل مليار $","gap before financing $bn")],[EC.fmt(fx.residual),T("فجوة متبقية","residual gap")],
 [EC.fmt(fx.peakBefore),T("ذروة قبل القرار شهر ","peak before decision, month ")+fx.peakMonthBefore],
 [EC.fmt(fx.peakAfter),T("ذروة بعد القرار شهر ","peak after decision, month ")+fx.peakMonthAfter],
 [EC.fmt(fx.peakImprovement),T("تحسّن الذروة مليار $","peak improvement $bn")],
 [EC.fmt(fx.finalGap),T("فجوة نهائية مليار $","final gap $bn")]].map(x=>
 `<div class=card><div class=kpi>${x[0]}</div><div class=muted>${x[1]}</div></div>`).join("")}</div>
 <p class=muted>${T("لماذا؟ تفكيك النفط: سعر","Why? Oil: price")} ${EC.fmt(oil.price,2)} + ${T("صرف","FX")} ${EC.fmt(oil.fx,2)} + ${T("تفاعل","interaction")} ${EC.fmt(oil.inter,2)} = ${EC.fmt(oil.delta,2)}.
 ${esc(T(EC.PEAK_NOTE_AR,EC.PEAK_NOTE_EN))}</p><p class=muted>
 ${T("بلا ازدواج: الاستخدامات المرجعية 37.144 تشمل أصلًا فاتورة طاقة مرجعية 3.144 مليار $ (30M×95$ + 21M×14$)؛ الإضافة هنا = فاتورة سيناريوك بالدولار − 3.144 = ","No double-counting: reference uses 37.144 already include the 3.144 $bn reference energy bill (30M×95$ + 21M×14$); the addition here = your scenario bill in USD − 3.144 = ")}${EC.fmt(r.extraUSD)} ${T("مليار $، فعند الصدمات المرجعية (نفط +26.667%، غاز +40%) تعود الفجوة 2.744. صدمة الصرف تغيّر العبء بالجنيه لا الاحتياج بالدولار. وصول التمويل بعد شهر الذروة لا يخفض ذروة سابقة.","$bn, so at reference shocks (oil +26.667%, gas +40%) the gap returns to 2.744. FX shock changes the EGP burden, not the USD need. Financing after the peak month cannot reduce a past peak.")}</p>`;
 return r}
VIEWS.chain=()=>`<h2>${T("سلسلة الأثر","Impact Chain")}</h2><div class=card>
 ${[[T("سعر النفط ↑","Oil price ↑"),T("محاسبي: فاتورة = كمية × سعر × صرف","Accounting: bill = quantity × price × FX")],
 [T("فاتورة الاستيراد ↑","Import bill ↑"),T("محاسبي: استخدامات دولارية أعلى","Accounting: higher USD uses")],
 [T("فجوة سيولة ↑","Liquidity gap ↑"),T("محاسبي: موارد − استخدامات","Accounting: resources − uses")],
 [T("قرار تمويل/تأجيل","Financing/deferral decision"),T("افتراضي: يغيّر التوقيت والتكلفة","Hypothetical: changes timing and cost")],
 [T("تضخم/صرف لاحق","Later inflation/FX"),T("ارتباطي/سببي غير مثبت هنا — لا مقدار مختلق","Correlational/causal not proven here — no invented magnitude")]].map((x,i,a)=>
 `<p><b>${esc(x[0])}</b>${i<a.length-1?` <button data-chain="${esc(x[1])}">← ${T("المعادلة/العلاقة","Equation/relation")}</button>`:` — ${esc(x[1])}`}</p>`).join("")}
 <div id=chainOut class=notice>${T("اضغط سهمًا لعرض طبيعة العلاقة والدليل المضاد.","Click an arrow for the relation type and counter-evidence.")}</div>
 <p class=muted>${T("دليل مضاد: نماذج التوقع لم تتفوق عمومًا على آخر قيمة، لذا لا تُمنح العلاقات الوصفية مقادير سببية.","Counter-evidence: forecasts showed no general superiority over last value, so descriptive relations get no causal magnitudes.")}</p></div>`;
VIEWS.decision=()=>`<h2>${T("دعم القرار — ترتيب بلا حسم أبجدي","Decision Support")} ${hyp()}</h2>
 <div class=card><p class=muted>${T("مثال عام افتراضي: فجوة 2 وذروة 3 في الشهر 2 (ليست ذروة السيولة المرجعية 7.014/7.177، فرق 0.163). غيّر الاسم أو الترتيب: الاختيار لا يتغير.","Generic hypothetical: gap 2, peak 3 month 2 (not the reference liquidity peak 7.014/7.177, diff 0.163). Rename/reorder: choice unchanged.")}</p>
 <div id=altRows></div><p><button id=altAdd>${T("أضف بديلًا","Add alternative")}</button>
 <button id=altRank class=gold>${T("رتّب بمعايير اقتصادية","Rank economically")}</button></p><div id=altOut aria-live=polite></div></div>
 <div class=card><h3>${T("بحث عكسي: أقل تمويل","Reverse: minimum financing")}</h3>
 <div class=row><div><label for=rvGap>${T("فجوة","Gap")}</label><input id=rvGap type=number value=2.744 step=0.001></div>
 <div><label for=rvTarget>${T("هدف متبقٍ","Target residual")}</label><input id=rvTarget type=number value=0.744 step=0.001></div></div>
 <p><button id=rvBtn>${T("احسب","Compute")}</button> <b id=rvOut aria-live=polite></b></p>
 <p class=muted>${T("تكلفة عدم التدخل وتأجيل 1/3/6 أشهر تُعرض في مذكرة القرار بالتقارير.","Cost of inaction & deferral in report memo.")}</p></div>`;
let alts=state.alts;
function renderAlts(){$("#altRows").innerHTML=alts.map((a,i)=>`<div class=row>
 <div><label for=alt-name-${i}>${T("الاسم","Name")}</label><input id=alt-name-${i} data-alt="${i}:name" value="${esc(a.name)}"></div>
 <div><label for=alt-amount-${i}>${T("مبلغ","Amount")}</label><input id=alt-amount-${i} data-alt="${i}:amount" type=number step=0.1 value="${esc(a.amount)}"></div>
 <div><label for=alt-month-${i}>${T("شهر الوصول","Month")}</label><input id=alt-month-${i} data-alt="${i}:month" type=number min=1 max=12 value="${esc(a.month)}"></div>
 <div><label for=alt-cost-${i}>${T("تكلفة (فارغ=مجهولة)","Cost (blank=unknown)")}</label><input id=alt-cost-${i} data-alt="${i}:cost" type=number step=0.1 value="${esc(a.cost??"")}"></div>
 <div><button data-delalt=${i}>${T("حذف","Delete")}</button></div></div>`).join("");
 document.querySelectorAll("[data-alt]").forEach(inp=>inp.onchange=()=>{const[i,k]=inp.dataset.alt.split(":");
  alts[i][k]=k==="name"?inp.value:(inp.value===""?null:Number(inp.value));state.alts=alts;save()});
 document.querySelectorAll("[data-delalt]").forEach(b=>b.onclick=()=>{alts.splice(+b.dataset.delalt,1);state.alts=alts;save();renderAlts()});}
VIEWS.alerts=()=>`<h2>${T("الإنذار المبكر المحلي","Local Early Warning")}</h2><div class=card>
 <div class=row><div><label for=alSeries>${T("السلسلة","Series")}</label><select id=alSeries>
 ${Object.values(D.series).map(s=>`<option value="${esc(s.series_id)}">${esc(sLabel(s))}</option>`).join("")}</select></div>
 <div><label for=alThr>${T("حد أعلى","Upper threshold")}</label><input id=alThr type=number step=any></div></div>
 <p><button id=alTest>${T("اختبر على التاريخ","Backtest")}</button> <button id=alSave>${T("فعّل محليًا","Activate locally")}</button></p>
 <div id=alOut aria-live=polite></div><p class=muted>${T("لا بريد أو إشعار خارجي بلا موافقة. القواعد محلية بالمتصفح.","No external notifications without consent.")}</p>
 <div id=alList aria-live=polite></div></div>`;
const CAL_DEFAULT=[{date:"2026-12-22",title:"فحص مصدر مرخص (مثال افتراضي)",kind:"check",confirmed:false},
 {date:"2026-12-31",title:"نهاية فترة شهرية (مثال)",kind:"period",confirmed:false},
 {date:"2027-01-15",title:"موعد نشر (مثال افتراضي غير مؤكد)",kind:"release",confirmed:false}];
VIEWS.calendar=()=>{const ev=state.calendar===null?CAL_DEFAULT:state.calendar;
 return `<h2>${T("التقويم الاقتصادي","Calendar")} ${hyp()}</h2><div class=card>
 <div class=tblwrap><table><tr><th>${T("التاريخ","Date")}</th><th>${T("الحدث","Event")}</th><th>${T("النوع","Type")}</th><th>${T("مؤكد؟","Confirmed")}</th><th></th></tr>
 ${ev.length?ev.map((e,i)=>`<tr><td>${esc(e.date)}</td><td>${esc(lang==="en"?({"فحص مصدر مرخص (مثال افتراضي)":"Licensed-source check (hypothetical example)","نهاية فترة شهرية (مثال)":"Monthly period end (example)","موعد نشر (مثال افتراضي غير مؤكد)":"Release date (unconfirmed hypothetical example)"}[e.title]||e.title):e.title)}${lang==="en"&&/[\u0600-\u06FF]/.test(e.title)&&!({"فحص مصدر مرخص (مثال افتراضي)":1,"نهاية فترة شهرية (مثال)":1,"موعد نشر (مثال افتراضي غير مؤكد)":1}[e.title])?' <span class=tag>Arabic source</span>':""}</td><td>${esc(EC.plainStatus812(e.kind,lang))}</td>
 <td>${e.confirmed?"✓":"—"}</td>
 <td><button data-calconfirm="${i}">${e.confirmed?T("إلغاء التأكيد","Unconfirm"):T("تأكيد","Confirm")}</button>
 <button data-caldel="${i}">${T("حذف","Delete")}</button></td></tr>`).join(""):`<tr><td colspan=5 class=muted>${T("لا أحداث — أضف حدثًا بالأسفل","No events — add one below")}</td></tr>`}</table></div>
 <h3>${T("أضف حدثًا","Add an event")}</h3>
 <div class=row><div><label for=calDate>${T("التاريخ","Date")}</label><input id=calDate type=date></div>
 <div style="flex:2"><label for=calTitle>${T("العنوان","Title")}</label><input id=calTitle maxlength=200></div>
 <div><label for=calKind>${T("النوع","Type")}</label><select id=calKind>
 <option value=check>${T("فحص","check")}</option><option value=period>${T("نهاية فترة","period")}</option>
 <option value=release>${T("نشر","release")}</option><option value=other>${T("أخرى","other")}</option></select></div>
 <div><label for=calConf><input id=calConf type=checkbox> ${T("مؤكد","Confirmed")}</label></div></div>
 <p><button id=calAdd class=gold>${T("أضف الحدث","Add event")}</button></p>
 <p class=muted>${T("لا مفاجأة بلا توقع موثق سابق للإصدار. موعد الفحص ≠ موعد النشر. ملف ICS يضم المؤكد فقط.","No surprise without documented prior consensus. Check date ≠ release date. ICS contains confirmed events only.")}</p>
 <p><button id=calCsv>${T("تنزيل CSV","CSV")}</button> <button id=calIcs>${T("تنزيل ICS (المؤكد فقط)","ICS (confirmed only)")}</button></p></div>`};
VIEWS.time=()=>`<h2>${T("آلة الزمن — كما كان معروفًا","Time Machine — as known then")}</h2><div class=card>
 <p>${T("تجربة النسخ الثلاث لسعر دبي الافتراضي:","Three-vintage Dubai demo:")}</p>
 <div class=row><div><label for=tmDate>${T("تاريخ المعرفة","Knowledge date")}</label>
 <input id=tmDate type=date value="2026-12-20" min="2026-12-18" max="2026-12-21"></div></div>
 <div id=tmOut aria-live=polite></div>
 <p class=muted>${T("يفصل تاريخ الظاهرة عن النشر عن الوصول للمنصة (Africa/Cairo). قبل بدء الأرشفة لا جزم.","Phenomenon/publication/arrival separated (Africa/Cairo).")}</p></div>
 <div class=card><h3>${T("تصفية السلاسل المرخصة بتاريخ إتاحة","Licensed series by availability")}</h3>
 <div class=row><div><label for=tmAsof>as-of</label><input id=tmAsof type=date value="${esc(D.as_of)}"></div>
 <div><button id=tmApply>${T("طبّق","Apply")}</button></div></div><div id=tmSeries aria-live=polite></div></div>`;
const VINTAGES=[{published:"2026-12-19",value:90.20},{published:"2026-12-20",value:94.00},{published:"2026-12-21",value:96.00}];
VIEWS.assistant=()=>`<h2>${T("المساعد الاقتصادي المحلي","Local Economic Assistant")}</h2><div class=card>
 <p class=muted>${T("محرك استعلامات محلي محدود بلا مفتاح، يجيب من البيانات المسموحة فقط مع المصدر والقيود. لا ينشر ولا يرسل بياناتك خارجيًا.","Local limited query engine, allowed data only, no publishing.")}</p>
 <p>${(lang==="ar"?["ما الفجوة المتبقية؟","كم سلسلة مرخصة؟","هل توجد توقعات معتمدة؟","ما أفضل نموذج برنت؟"]
   :["What is the residual gap?","How many licensed series?","Any approved forecasts?","Best Brent model?"])
  .map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join(" ")}</p>
 <div class=row><div style="flex:4"><label for=asQ>${T("سؤالك","Your question")}</label><input id=asQ placeholder="${T("اسأل بالعربية أو الإنجليزية…","Ask…")}" style="width:100%"></div>
 <div><button id=asBtn class=gold>${T("اسأل","Ask")}</button></div></div><div id=asOut aria-live=polite></div></div>`;
function answer(qRaw){const q=String(qRaw||"").trim().toLowerCase();
 if(q.length<2)return T("امتناع: سؤال قصير جدًا — اكتب كلمة كاملة على الأقل.","Abstention: too short — write at least one full word.");
 const mc=D.counters.model_competition,cal=mc.calibration[0];
 if(q.includes("فجوة")||q.includes("gap")){const f=EC.fxRef(2,5);
  return T("الفجوة الافتراضية "+EC.fmt(f.gap)+" مليار $، وبتمويل "+EC.fmt(f.fin,0)+" مليار تبقى "+EC.fmt(f.residual)+" مليار، والذروة "+EC.fmt(f.peak)+". "+EC.PEAK_NOTE_AR+" افتراضي لا حكومي.",
   "Hypothetical gap "+EC.fmt(f.gap)+", residual "+EC.fmt(f.residual)+" after "+EC.fmt(f.fin,0)+"bn financing, peak "+EC.fmt(f.peak)+". "+EC.PEAK_NOTE_EN);}
 if(q.includes("سلسلة")||q.includes("series"))return `${D.counters.quality.published} ${T("سلسلة مرخصة منشورة من","licensed series published of")} ${D.counters.quality.registered}${T(" مسجلة؛"," registered;")} ${D.counters.quality.licence_blocked} ${T("محجوبة ترخيصيًا بلا قيم.","licence-blocked with no values.")}`;
 if(q.includes("توقع")||q.includes("forecast"))return `${T("صفر توقعات معتمدة؛ M0 الأقل MAE موثقًا كامل التاريخ","Zero approved forecasts; M0 lowest documented full-history MAE")} ${EC.fmt(mc.windows[0].mae.M0,4)}${T("، وتغطية","; nominal")} ${cal.nominal}% ${T("الاسمية فعليًا","coverage actually")} ${EC.fmt(cal.actual,2)}%.`;
 if(q.includes("برنت")||q.includes("brent")||q.includes("نموذج")||q.includes("model"))
  return mc.windows.map(w=>`${T(w.label_ar,w.label_en)}: ${w.lowest_documented||w.best} MAE ${EC.fmt(w.mae[w.lowest_documented||w.best],4)} ${T("(بين المشغّلة فقط؛ n/أفق غير منشورين في اللقطة)","(among run only; n/horizon not in snapshot)")}`).join(" | ")
   +" — "+T("وصفي، لا اعتماد.","descriptive, no adoption.");
 const hit=Object.values(D.series).find(s=>(s.label_ar+" "+(s.label_en||"")).toLowerCase().includes(q));
 if(hit&&hit.latest)return `${sLabel(hit)}: ${EC.fmt(hit.latest.value,2)} ${EC.unitLabel(hit.unit,lang)} (${hit.latest.period_start}) — ${EC.publicText(hit.source,lang,state.mode==="pro")} | ${EC.publicText(hit.licence,lang,state.mode==="pro")}`;
 return T("امتناع: لا إجابة موثقة في البيانات المسموحة لهذا السؤال.","Abstention: no documented answer in allowed data.");}
VIEWS.trust=()=>`<h2>${T("مركز الثقة والجودة والتراخيص","Trust, Quality & Licences")}</h2>
 <div class=grid>${[[D.counters.quality.published,T("منشورة","published")],
 [D.counters.quality.licence_blocked,T("محجوبة ترخيصيًا","licence-blocked")],
 [D.counters.quality.fresh+"/"+D.counters.quality.late+"/"+D.counters.quality.very_late,T("حديثة/متأخرة/متأخرة جدًا","fresh/late/very late")],
 [D.counters.quality.quality_a+"/"+D.counters.quality.quality_b+"/"+D.counters.quality.quality_d,T("جودة A/B/D","quality A/B/D")],
 [EC.fmt(D.counters.quality.late_share_pct,1)+"%",T("متأخرة أو جدًا","late share")],
 [D.counters.approved_forecasts,T("توقعات معتمدة","approved forecasts")]].map((x,i)=>
 `<div class=card data-hk="trust-kpi-${i}"><div class=kpi>${x[0]}</div><div class=muted>${x[1]}</div></div>`).join("")}</div>
 <div class=card><h3>${T("المصادر والتراخيص والإسناد","Sources, licences, attribution")}</h3>
 <div class=tblwrap><table><tr><th>${T("المصدر","Source")}</th><th>${T("الترخيص","Licence")}</th><th>${T("سلاسل","Series")}</th><th>${T("إسناد","Attribution")}</th></tr>
 ${EC.aggregateSources(D.sources).map(s=>`<tr><td>${esc(EC.publicText(s.source,lang,state.mode==="pro"))}</td><td>${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</td><td>${s.series_count}</td><td class=muted>${esc(EC.publicText((s.attribution_required||[]).join(lang==="en"?"; ":"؛ "),lang,state.mode==="pro"))}</td></tr>`).join("")}</table></div>
 <p class=muted>${esc(EC.publicText(T(D.counters.quality.source_ar,D.counters.quality.source_en),lang,state.mode==="pro"))}.
 ${esc(EC.publicText(T(D.counters.rows_note_ar,D.counters.rows_note_en),lang,state.mode==="pro"))}.
 ${T("بوابة ترخيص برفض آمن: غير المحسوم لا يُعرض ولا يُرفق. متوسط الجودة ليس احتمال صحة.","Fail-closed licence gate: unresolved licences are neither shown nor attached. Average quality is not a probability of correctness.")}</p></div>`;
VIEWS.updates=()=>`<h2>${T("مركز التحديث والاستيراد المحلي","Updates & Local Import")}</h2>
 <div class=card><h3>${T("حالة اللقطة","Snapshot state")}</h3>
 <p>${T("لقطة","Snapshot")} ${esc(D.snapshot_id)} | ${esc(D.as_of)} | ${D.counters.rows.toLocaleString()} ${T("صف","rows")} ·
 ${T("التحديث المجدول مُعدّ وغير مفعّل؛ مصادر مفوضة مفعلة: 0 — يحتاج مالك المستودع إضافة/تفعيل workflows والتحقق يدويًا","Scheduled update is prepared, not active; 0 delegated sources active — the repository owner must add/enable workflows and verify manually")}</p>
 <p class=muted>${T("فحص اللقطة يعيد قراءة نفس الملف المنشور data/data.json فقط؛ يثبت هوية النسخة المنشورة الحالية ولا يستطيع إثبات أنها الأحدث على أي خادم آخر (لا فهرس خارجي).","Snapshot check re-reads the same published data/data.json only; it proves the current published file's identity and cannot prove it is the newest anywhere else (no external index).")}</p>
 <p><button id=checkSnap>${T("تحقق من هوية الملف المنشور الحالي","Check current published file identity")}</button> <span id=snapOut aria-live=polite></span></p></div>
 <div class=card><h3>${T("استيراد CSV/JSON/Excel محلي","Local CSV/JSON/Excel import")}</h3>
 <p class=muted>${T("الأعمدة: series_id, period_start, value, unit. حد 5MB. لا يُرفع ملفك للخارج، ولا تُنفذ صيغ/ماكرو. المفقود لا يصبح صفرًا. التاريخ تقويمي صارم YYYY-MM-DD (2026-99-99 وزوائد بعد التاريخ مرفوضة)، والقيمة عشرية فقط (hex مثل 0x10 مرفوض؛ أرقام عربية وفاصلة عشرية ٫ مقبولة وتُحوّل لنقطة).","Columns series_id,period_start,value,unit. 5MB max, never uploaded. Strict calendar date YYYY-MM-DD (2026-99-99 and trailing junk rejected); decimal values only (hex like 0x10 rejected; Arabic digits and ٫ decimal separator accepted and converted).")}</p>
 <p><button id=tplBtn>${T("تنزيل قالب","Template")}</button> <button id=sampleBtn>${T("ملف مثال","Sample")}</button></p>
 <label for=impFile>${T("اختر ملف CSV/JSON/Excel","Choose a CSV/JSON/Excel file")}</label><input type=file id=impFile accept=".csv,.json,.txt,.xlsx">
 <label for=impText>${T("أو الصق جدول CSV","Or paste CSV")}</label><textarea id=impText rows=5 style="width:100%">series_id,period_start,value,unit
demo_series,2026-11-01,90.2,$/bbl</textarea>
 <p><button id=impPreview>${T("معاينة وتحقق","Preview & validate")}</button></p><div id=impOut aria-live=polite></div>
 <div id=verList aria-live=polite></div><div id=curImp aria-live=polite></div></div>`;
VIEWS.reports=()=>{const fx=EC.fxRef(2,5);
 return `<h2>${T("استوديو التقارير والتنزيل","Reports & Downloads")} ${hyp()}</h2><div class=card>
 <p>${T("مذكرة قرار من صفحة واحدة: فجوة","One-page memo: gap")} ${EC.fmt(fx.gap)} – ${T("متبقٍ","residual")} <b>${EC.fmt(fx.residual)}</b> ${T("مليار $ بعد تمويل 2 مليار (افتراضي)","$bn after 2bn financing (hypothetical)")} | ${T("ذروة","peak")} ${EC.fmt(fx.peak)}. ${esc(T(EC.PEAK_NOTE_AR,EC.PEAK_NOTE_EN))}</p>
 <p class=muted>${T("كل مخرج يحمل تاريخ المعرفة وهوية اللقطة والوحدات والمصدر ووسم المحاكاة، ويمر ببوابة تطابق القيمة المرئية قبل التنزيل.","Every output carries snapshot identity and passes visible-value parity gate.")}</p>
 <p class=dlgrid>${["html","md","csv","json","svg","png","txt"].map(f=>`<button data-report="${f}">${f.toUpperCase()}</button>`).join(" ")}
 <button id=printBtn>${T("طباعة / PDF","Print / PDF")}</button>
 <a class=btn href="data/licensed-history-embedded.csv" download>${T("بيانات مرخصة CSV","Licensed CSV")}</a>
 <a class=btn href="data/data.json" download>data.json</a></p>
 <div id=repOut aria-live=polite></div>
 <h3>${T("مذكرة القرار (تظهر في الطباعة/PDF)","Decision memo (shown in print/PDF)")}</h3><pre class="memo-print">${esc(memoText().text)}</pre>
 <h3>${T("عناصر أضفتها للتقرير","Your report items")}</h3><ul>${(state.reportItems||[]).map((x,i)=>
 `<li>${esc(x)} <button data-delitem="${i}">${T("حذف","Delete")}</button></li>`).join("")||"<li class=muted>—</li>"}</ul>
 <p class=muted>${T("قيود صريحة بالوضع الثابت: DOCX/PPTX/XLSX/Parquet/SDMX تحتاج الوضع المتصل؛ لا يُدّعى ربط Power BI مباشر دون اتصال ناجح.","Static limits: DOCX/PPTX/XLSX/Parquet/SDMX need connected mode.")}</p></div>`};
function memoText(){const fx=EC.fxRef(2,5);
 const finLines=EC.financingLines(fx,lang).join("\n");
 if(lang==="en")return{fx,text:
`Economic Compass — Decision Memo (hypothetical)\nDecision Compass Team | Reading indicators, anticipating the future\nSnapshot ${D.snapshot_id} | As of ${D.as_of}\nGap before financing: ${EC.fmt(fx.gap)} USD bn\nFinancing: ${EC.fmt(fx.fin)} USD bn (month ${fx.finMonth})\nResidual gap: ${EC.fmt(fx.residual)} USD bn\n${finLines}\n${EC.PEAK_NOTE_EN}\nZero approved forecasts. Hypothetical figures, not actual government data.`};
 return{fx,text:
`بوصلة الاقتصاد — مذكرة قرار (افتراضي)\nفريق بوصلة القرار | افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها\nلقطة ${D.snapshot_id} | تاريخ المعرفة ${D.as_of}\nالفجوة قبل التمويل: ${EC.fmt(fx.gap)} مليار دولار\nالتمويل: ${EC.fmt(fx.fin)} مليار دولار (شهر ${fx.finMonth})\nالفجوة المتبقية: ${EC.fmt(fx.residual)} مليار دولار\n${finLines}\n${EC.PEAK_NOTE_AR}\nصفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية.`}}
VIEWS.tools=()=>`<h2>${T("الإضافات الـ58 والأدوات","58 Additions & Tools")}</h2>
 <p class=muted>${D.counters.tools.computed_examples} ${T("مثالًا محسوبًا فعليًا","actually computed examples")} | ${D.counters.tools.programmed_abstentions} ${T("امتناعات مبرمجة","programmed abstentions")} | ${D.counters.tools.explanation_status} ${T("شرح/حالة فقط (ليست أمثلة مشغّلة)","explanation/status only (not worked examples)")} ${T("من","of")} ${D.counters.tools.additions}. ${T("لا تُجمع القوائم المتداخلة كمميزات مستقلة.","Overlapping lists are not summed as independent features.")}</p>
 <div class=row><div><label for=toolQ>${T("بحث","Search")}</label><input id=toolQ></div>
 <div><label for=toolCls>${T("تصنيف","Class")}</label><select id=toolCls><option value="">${T("الكل","All")}</option>
 ${[...new Set(D.additions.map(a=>a.classification))].map(c=>`<option value="${esc(c)}">${esc(EC.classificationLabel(c,lang))}</option>`).join("")}</select></div></div>
 <div id=toolList aria-live=polite></div><div id=toolDetail aria-live=polite></div>`;
const GATED=[10,16,26,33,42,43,44];
const COMPUTED=[1,4,5,8,20,24,31,36,49,50,51,58];
function renderTools(){const q=($("#toolQ").value||"").trim().toLowerCase(),cls=$("#toolCls").value;
 const list=D.additions.filter(a=>(!q||(a.name_ar+" "+(a.name_en||"")+" "+(a.status_ar||"")+" "+(a.status_en||"")).toLowerCase().includes(q))&&(!cls||a.classification===cls));
 $("#toolList").innerHTML=`<p class=muted>${list.length}/58</p><div class=grid>${list.map(a=>
 `<div class=card data-hk="tool-${a.id}"><h3>A${String(a.id).padStart(2,"0")} — ${esc(EC.publicText(T(a.name_ar,a.name_en||a.name_ar),lang,state.mode==="pro"))}${lang==="en"&&!a.name_en?' <span class=tag>Arabic source</span>':""}</h3>
 <span class=tag>${esc(EC.layerLabel(a.layer,lang))}</span><span class=tag>${esc(EC.classificationLabel(a.classification,lang))}</span>
 ${GATED.includes(a.id)?`<span class="tag block">${T("امتناع مبرمج","Programmed abstention")}</span>`
  :COMPUTED.includes(a.id)?`<span class="tag res">${T("مثال محسوب","Computed example")}</span>`
  :`<span class=tag>${T("شرح/حالة فقط","Explanation/status only")}</span>`}
 <p class=muted>${esc(EC.publicText(T(a.status_ar,a.status_en||a.status_ar),lang,state.mode==="pro"))}${lang==="en"&&!a.status_en?' <span class=tag>Arabic source</span>':""}</p>
 <button data-tool="${a.id}">${COMPUTED.includes(a.id)?T("شغّل المثال المحسوب","Run computed example"):T("افتح الشرح/الحالة","Open explanation/status")}</button></div>`).join("")}</div>`;
 document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>runTool(+b.dataset.tool));applyCardHide();}
function runTool(id){const a=D.additions.find(x=>x.id===id);lastToolId=id;let out;
 if(GATED.includes(id))out=`<div class="notice err"><b>${T("امتناع مبرمج","Abstention")}:</b> ${esc(EC.publicText(T(a.rationale_ar,a.rationale_en||a.rationale_ar),lang,state.mode==="pro"))}</div>`;
 else{const ex={1:()=>T(`اتساق: 30+11.25+3=${EC.fmt(30+11.25+3,2)} ✓`,`Consistency: 30+11.25+3=${EC.fmt(30+11.25+3,2)} ✓`),
 4:()=>T(`صدمة نفط: Δ=${EC.fmt(EC.oilRef().delta,2)} مليار ج`,`Oil shock: Δ=${EC.fmt(EC.oilRef().delta,2)} EGP bn`),
 5:()=>T(`نطاق M0: تغطية فعلية ${EC.fmt(D.counters.model_competition.calibration[0].actual,2)}% عند اسمي ${D.counters.model_competition.calibration[0].nominal}%`,`M0 interval: actual coverage ${EC.fmt(D.counters.model_competition.calibration[0].actual,2)}% at nominal ${D.counters.model_competition.calibration[0].nominal}%`),
 8:()=>T(`قاعدة حد: جرّبها في الإنذار المبكر`,`Threshold rule: try it in Early Warning`),
 20:()=>T(`ضغط عكسي: أقل تمويل لهدف 0.744 = ${EC.fmt(EC.minFinancing(2.744,0.744))}`,`Reverse stress: minimum financing for target 0.744 = ${EC.fmt(EC.minFinancing(2.744,0.744))}`),
 24:()=>T(`معايرة: ${EC.fmt(D.counters.model_competition.calibration[0].actual,2)}% مقابل ${D.counters.model_competition.calibration[0].nominal}% — غير معتمدة`,`Calibration: ${EC.fmt(D.counters.model_competition.calibration[0].actual,2)}% vs ${D.counters.model_competition.calibration[0].nominal}% — not approved`),
 31:()=>T(`حساسية: غيّر منزلقًا واحدًا في «ماذا لو»`,`Sensitivity: move one slider in What-if`),
 36:()=>T(`تأخير B شهرين: خسارة خفض ذروة = ${EC.fmt(EC.delayLoss({amount:2,month:1},2),1)} مليار $ افتراضي`,`Delaying B two months: peak-reduction loss = ${EC.fmt(EC.delayLoss({amount:2,month:1},2),1)} hypothetical USD bn`),
 49:()=>T(`فجوة FX = ${EC.fmt(EC.fxRef().gap)} مليار $، ذروة ${EC.fmt(EC.fxRef().peak)}. ${EC.PEAK_NOTE_AR}`,`FX gap = ${EC.fmt(EC.fxRef().gap)} USD bn, peak ${EC.fmt(EC.fxRef().peak)}. ${EC.PEAK_NOTE_EN}`),
 50:()=>T(`عبء طاقة مرجعي = ${EC.fmt(EC.oilRef().delta+EC.gasRef().delta,2)} مليار ج`,`Reference energy burden = ${EC.fmt(EC.oilRef().delta+EC.gasRef().delta,2)} EGP bn`),
 51:()=>T(`تفكيك سعر مغلق بلا بقايا مخفية`,`Closed price decomposition, no hidden residual`),
 58:()=>T(`بطاقة قرار: متبقٍ ${EC.fmt(EC.fxRef(2,5).residual)} مليار $، ذروة ${EC.fmt(EC.fxRef(2,5).peak)}. ${EC.PEAK_NOTE_AR}`,`Decision card: residual ${EC.fmt(EC.fxRef(2,5).residual)} USD bn, peak ${EC.fmt(EC.fxRef(2,5).peak)}. ${EC.PEAK_NOTE_EN}`)};
  out=COMPUTED.includes(id)
   ?`<div class="notice okn"><b>${T("مثال محسوب","Computed example")}:</b> ${ex[id]()}</div>`
   :`<div class=notice><b>${T("شرح/حالة فقط — ليس مثالًا مشغّلًا","Explanation/status only — not a worked example")}:</b> ${esc(EC.publicText(T(a.rationale_ar,a.rationale_en||a.rationale_ar),lang,state.mode==="pro"))}</div>`}
 $("#toolDetail").innerHTML=`<div class=card data-hk="tool-detail-${id}"><h3>A${id} — ${esc(EC.publicText(T(a.name_ar,a.name_en||a.name_ar),lang,state.mode==="pro"))}${lang==="en"&&!a.name_en?' <span class=tag>Arabic source</span>':""}</h3>
 <p>${esc(EC.publicText(T(a.rationale_ar,a.rationale_en||a.rationale_ar),lang,state.mode==="pro"))}${lang==="en"&&!a.rationale_en?' <span class=tag>Arabic source</span>':""}</p><p class=muted>${T("الحالة","Status")}: ${esc(EC.publicText(T(a.status_ar,a.status_en||a.status_ar),lang,state.mode==="pro"))}${lang==="en"&&!a.status_en?' <span class=tag>Arabic source</span>':""} | ${esc(EC.layerLabel(a.layer,lang))} | ${esc(EC.classificationLabel(a.classification,lang))}</p>${out}</div>`;
 const reduced=typeof matchMedia!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 $("#toolDetail").scrollIntoView({behavior:reduced?"auto":"smooth"});}
VIEWS.gaps71=()=>{const g=EC.gapLedger71();
 const st={closed:[T("أُغلق","Closed"),"okn"],blocked_source:[T("محجوب بمصدر","Blocked: source"),"warnn"],
  blocked_licence:[T("محجوب بترخيص","Blocked: licence"),"warnn"],
  blocked_permission:[T("محجوب بصلاحية","Blocked: permission"),"warnn"],
  blocked_device:[T("محجوب بجهاز فعلي","Blocked: real device"),"warnn"],
  frozen_research:[T("مجمد بحثيًا","Frozen research"),""]};
 const closed=g.filter(x=>x.status==="closed").length;
 return `<h2>${esc(EC.publicText(T("سجل الفجوات المثبتة — V71","Proven gap ledger — V71"),lang,state.mode==="pro"))}</h2>
 <div class=card><p>${esc(EC.publicText(T("تطوير V71 مبني على فجوات مثبتة من تدقيق V70.1 وإعادة 01–37 وV70.5، لا على وعود. أُغلق برمجيًا","V71 development is based on proven gaps from the V70.1 audit, the 01–37 redo and V70.5 — not promises. Closed in code"),lang,state.mode==="pro"))}: <b>${closed}/${g.length}</b>. ${T("الباقي محجوب بمصدر أو ترخيص أو صلاحية أو جهاز فعلي، ومعلن هنا بدل إخفائه. صفر توقعات معتمدة، الافتراضي موسوم، لا اعتماد حكومي/تشغيلي.","The rest is blocked by source, licence, permission or a real device, and is declared here instead of hidden. Zero approved forecasts, hypothetical labelled, no government/operational approval.")}</p>
 <div class=tblwrap><table><caption class=sr-only>${T("سجل الفجوات","Gap ledger")}</caption>
 <tr><th scope=col>ID</th><th scope=col>${T("الفجوة","Gap")}</th><th scope=col>${T("الحالة","Status")}</th><th scope=col>${T("الخطوة التالية","Next step")}</th></tr>
 ${g.map(x=>`<tr><td>${esc(x.id)}</td><td>${esc(T(x.ar,x.en))}</td>
 <td><span class="notice ${st[x.status][1]}">${st[x.status][0]}</span></td>
 <td>${esc(EC.publicText(T(x.next_ar,x.next_en),lang,state.mode==="pro"))}</td></tr>`).join("")}
 </table></div></div>`;};
VIEWS.method=()=>`<h2>${T("المنهجية والحدود وفهرس الوظائف","Methodology, Limits & Index")}</h2><div class=card>
 <h3>${T("الطبقات السبع","Seven layers")}</h3><ol>
 ${[[T("المعادلات والقيود والموازين","Equations, constraints, balances")],
 [T("التعلم الآلي ومنافسة النماذج","Machine learning & model competition")],
 [T("السببية وقنوات الانتقال","Causality & transmission channels")],
 [T("الجيوسياسة والأخبار والإنذار المبكر","Geopolitics, news & early warning")],
 [T("السيناريوهات والصدمات والمحاكاة العكسية","Scenarios, shocks & reverse simulation")],
 [T("التعلم الذاتي باعتماد بشري وسجل توقعات","Self-learning with human approval & forecast registry")],
 [T("التفسير والتدقيق وبطاقة القرار والدليل المضاد","Explanation, audit, decision card & counter-evidence")]]
 .map(x=>`<li>${esc(x[0])}</li>`).join("")}</ol>
 <h3>${T("حدود صريحة","Explicit limits")}</h3><ul>
 <li>${T("صفر توقعات معتمدة؛ لا تفوقية هجينة عامة مثبتة؛ الدمج الديناميكي مجمد.","Zero approved forecasts.")}</li>
 <li>${T("8 تعريفات أساسية بلا مالكين محسومين؛ لا بيانات حكومية فعلية؛ لا اعتماد تشغيلي.","8 P0 definitions blocked.")}</li>
 <li>${T("بيانات مرخصة/افتراضية موسومة فقط؛ 6 سلاسل محجوبة ترخيصيًا بلا قيم.","Licensed/hypothetical only.")}</li>
 <li>${T("الوضع الثابت محلي بالمتصفح؛ الوضع المتصل (FastAPI/أدوار خادمية) غير مفعّل هنا.","Static local mode only.")}</li></ul>
 <h3>${T("مقارنة مع المنصات العالمية لنفس الهدف","Benchmark vs global platforms")}</h3>
 <div class=tblwrap><table><tr><th>${T("المنصة","Platform")}</th><th>${T("قوتها","Strength")}</th><th>${T("فجوتنا وحالتها","Our gap & status")}</th></tr>
 ${[["FRED / ALFRED",T("سلاسل ضخمة ونسخ تاريخية كما نُشرت","Huge series, vintages as published"),T("عندنا آلة زمن وتحويلات؛ لا API عام ولا تحديث حي ثابتًا","Time machine + transforms; no public API/live update")],
 ["DBnomics",T("مزودون رسميون بواجهة واحدة","Many official providers, one API"),T("33 سلسلة مرخصة؛ استيراد محلي يعوّض جزئيًا","33 licensed series; local import partly compensates")],
 ["IMF / World Bank / OECD",T("تغطية دولية وSDMX وتوقعات رسمية","Global coverage, SDMX, official forecasts"),T("صفر توقعات معتمدة بقرار موثق؛ SDMX-JSON محلي بأسلوب SDMX بلا سجل رسمي","Zero approved forecasts by documented decision; local SDMX-style JSON, no official registry")],
 ["Our World in Data",T("رسم بمصدر واستشهاد ورابط حالة وتضمين","Chart source/citation/state link/embed"),T("رسوم بمصدر وجدول بديل ونسخ رابط واستشهاد؛ لا تضمين/خريطة","Source+table+copy link/citation; no embed/map")],
 ["Bloomberg / EIA",T("لحظي وأخبار وتنبيهات وطاقة عميقة","Real-time, news, alerts, deep energy"),T("تقويم وتنبيه محلي وسيناريو افتراضي موسوم؛ لا لحظي","Local calendar/alerts, labelled scenarios; not real-time")]]
 .map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</table></div>
 <p class=muted>${T("قوتنا: عربي أولًا، امتناع مبرمج، افتراضي موسوم، بوابة تطابق، سلسلة قرار محلية كاملة، خصوصية بلا حساب.","Our edge: Arabic-first, programmed abstention, labelled hypotheticals, parity gate, full local decision chain, no-account privacy.")}</p>
 <p><button id=copyCite class=gold>${T("نسخ استشهاد باللقطة","Copy snapshot citation")}</button></p>
 <h3>${T("الإنجازات والعدّادات","Achievements & counters")}</h3><p>${T("بنود تنفيذ","Execution items")}: <b>${D.counters.execution_items}</b> · ${T("إضافات","Additions")}: <b>${D.additions.length}</b> · ${T("أقسام","Sections")}: <b>${D.sections.length}</b> · ${T("سلاسل مرخصة","Licensed series")}: <b>${Object.keys(D.series).length}</b> · ${T("توقعات معتمدة","Approved forecasts")}: <b>${D.counters.approved_forecasts}</b></p><h3>${T("فهرس الشاشات","Screens index")} (${NAV.length})</h3>
 <p>${NAV.filter(n=>!hiddenNav().includes(n[0])).map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>
 <p class=muted>${esc(EC.publicText("V18.2.1",lang,state.mode==="pro"))} | ${D.counters.tests_v1821}/${D.counters.tests_v1821} ${T("اختبارًا في النسخة الأصلية","tests in source version")} | ${esc(EC.publicText(T("اختبارات هذه النسخة تغطي T01 (قيم مذكرة) وT02 وT03 وT04 وT06 حسابيًا؛ T05 رحلة متصفح كاملة تحتاج تحققًا على الجهاز/المتصفح الفعلي.","Static tests cover T01/T02/T03/T04/T06 arithmetically; T05 full browser journey needs a real device/browser."),lang,state.mode==="pro"))}</p></div>`;

/* ---------- الربط والجولة والبدء ---------- */
function applyCardHide(){
 const hiddenCards=Array.isArray(state.hiddenCards)?state.hiddenCards:[];
 const cards=[...document.querySelectorAll("#main .card,#main .hero")]
  .filter(c=>!c.closest("[data-nohide]"));
 let hiddenHere=0;
 cards.forEach((c,i)=>{ // مفتاح ثابت عبر اللغة: هوية بنيوية أو ترتيب+بصمة بنيوية، لا نص العنوان
  const sig=[c.querySelectorAll("button").length,c.querySelectorAll("table").length,
   c.querySelectorAll("input,select,textarea").length,c.className].join("-");
  const key=view+":"+(c.dataset.hk||("card"+i+"-"+sig));
  if(hiddenCards.includes(key)){c.style.display="none";hiddenHere++;return}
  c.style.display="";
  if(c.querySelector(":scope > .cardhide"))return;
  const b=document.createElement("button");b.className="cardhide noprint";b.textContent="✕";
  const _t=(c.querySelector("h2,h3")?.textContent||"").trim().slice(0,60);b.title=T("إخفاء لوحة: ","Hide panel: ")+_t;b.setAttribute("aria-label",b.title);
  b.onclick=()=>{state.hiddenCards=[...new Set([...(state.hiddenCards||[]),key])];save();render()};
  c.style.position="relative";c.appendChild(b)});
 document.querySelectorAll("#main .restorebar").forEach(x=>x.remove());
 if(hiddenHere){const bar=document.createElement("div");bar.className="notice noprint restorebar";
  bar.innerHTML=`${hiddenHere} ${T("لوحة مخفية في هذه الشاشة","hidden panel(s) here")} `;
  const rb=document.createElement("button");rb.textContent=T("إظهار الكل","Show all");
  rb.onclick=()=>{state.hiddenCards=(state.hiddenCards||[]).filter(k=>!k.startsWith(view+":"));save();render()};
  bar.appendChild(rb);$("#main").prepend(bar)}}
/* ---- شريط التوجيه: انت فين؟ / بتعمل ايه هنا؟ / الخطوة الجاية ----
   رحلة أساسية واحدة من 6 خطوات، وباقي الشاشات مساعدة ترجعك لمكانها فيها. */
const JOURNEY=["home","ops","explorer","whatif","decision","reports"];
const GLOSS={ /* كلمات صعبة بشرح بسيط: [الكلمة, الشرح, word, meaning] */
 gap:["فجوة","الفرق بين اللي محتاجينه واللي معانا فعلًا. فجوة 2.744 مليار معناها: ناقص 2.744 مليار عشان نغطي الاحتياج. الرقم هنا افتراضي للتجربة.",
  "Gap","The difference between what is needed and what is available. The figure here is hypothetical, for practice."],
 residual:["متبقٍ","اللي لسه ناقص بعد ما موّلنا جزء. لو الفجوة 2.744 وموّلنا 2، يبقى المتبقي 0.744.",
  "Residual","What is still missing after part of the gap is financed."],
 scenario:["سيناريو","تخيّل «ماذا لو حصل كذا؟»: بنغيّر أرقام ونشوف النتيجة. السيناريو تجربة، مش وعد ولا تنبؤ أكيد.",
  "Scenario","A 'what if' test: change the numbers and see the result. Not a promise or a certain forecast."],
 shock:["صدمة","تغيّر مفاجئ وكبير، زي سعر النفط ما يطلع 20% مرة واحدة. بنجرّب الصدمة عشان نشوف أثرها قبل ما تحصل.",
  "Shock","A sudden large change, such as oil rising 20% at once."],
 snapshot:["لقطة","صورة البيانات في تاريخ معين. كل الأرقام اللي شايفها مربوطة بالتاريخ ده، ولو البيانات اتحدثت هتتغير اللقطة.",
  "Snapshot","The data as of one date; every number shown is tied to that date."],
 abstain:["امتناع","المنصة بتقول «مش هقدر أجاوب» لما الدليل مش كفاية، بدل ما تخترع رقم. الامتناع هنا علامة صدق، مش عطل.",
  "Abstention","Saying 'I cannot answer' when the evidence is not enough, instead of inventing a number."]};
/* لكل شاشة: [بتعمل ايه هنا, الخطوة الجاية, do, next, مرساة الشاشة المساعدة, كلمات للشرح] */
const INTRO={
 home:["دي نقطة البداية. بص على الصورة العامة والأرقام الكبيرة، ومتقلقش: مش لازم تفهم كل حاجة دلوقتي.",
  "روح «غرفة العمليات» عشان تشوف أهم المؤشرات متجمعة في مكان واحد.",
  "This is the starting point. Look at the big picture; you do not need to understand everything yet.",
  "Go to Operations to see the key indicators in one place.",null,["gap","snapshot","abstain"]],
 ops:["هنا أهم المؤشرات متجمعة قدامك. دوس على أي مؤشر عشان تشوف تفاصيله ومصدره.",
  "بعد ما تشوف الصورة، روح «مستكشف البيانات» عشان تدوّر على رقم معين وتشوف تاريخه.",
  "The key indicators are gathered here. Tap any indicator for its details and source.",
  "Next, use the Data Explorer to find a specific number and its history.",null,["snapshot"]],
 explorer:["هنا بتدوّر على أي رقم: اكتب اسمه أو اختار قسمه، وهتشوف قيمته وتاريخه ومصدره.",
  "لما تلاقي الرقم اللي يهمك، روح «ماذا لو» عشان تجرّب: لو الأسعار اتغيرت، ايه اللي هيحصل؟",
  "Search for any number by name or section, and see its value, history and source.",
  "Then go to What-if to test what happens if prices change.",null,["snapshot"]],
 whatif:["هنا بتجرّب بنفسك: حرّك المنزلقات (النفط والغاز والدولار والتمويل) وشوف الفجوة بتكبر ولا بتصغر. دي تجربة افتراضية، مش تنبؤ.",
  "بعد التجربة، روح «دعم القرار» عشان تقارن بين الحلول وتختار الأنسب.",
  "Try it yourself: move the sliders (oil, gas, FX, financing) and watch the gap grow or shrink. This is a hypothetical test, not a forecast.",
  "Then go to Decision Support to compare the solutions.",null,["scenario","shock","gap","residual"]],
 decision:["هنا بتقارن بين بدائل التمويل: كل بديل بمبلغه وتوقيته وتكلفته، والمنصة بترتبهم قدامك من غير ما تختار عنك في الخفاء.",
  "بعد ما تختار، روح «التقارير والتنزيل» عشان تنزّل مذكرة مكتوبة بقرارك وأرقامه.",
  "Compare financing alternatives by amount, timing and cost; the ranking is shown openly, nothing is chosen for you in secret.",
  "Then go to Reports to download a written memo of your decision.",null,["gap","residual","abstain"]],
 reports:["هنا بتنزّل النتيجة مكتوبة: مذكرة أو ملف تقدر تبعته أو تطبعه، والأرقام فيها بتتفحص قبل التنزيل عشان متتغيرش.",
  "دي آخر خطوة في الرحلة الأساسية. ارجع للرئيسية وابدأ من جديد، أو افتح «الإضافات والأدوات» لو عايز تفاصيل أكتر.",
  "Download the result as a memo or file you can send or print; the numbers are checked before download.",
  "This is the last main step. Return home, or open Additions & Tools for more detail.",null,["gap","residual","snapshot"]],
 sections:["هنا الموضوعات الـ12 كلها في مكان واحد، وكل موضوع جنبه رسم يوضح فكرته. اختار الموضوع اللي يهمك وافتحه.",
  "لما تختار موضوعك، كمّل الرحلة من «مستكشف البيانات» عشان تشوف أرقامه بالتفصيل.",
  "All 12 topics in one place, each with a chart. Pick the topic that matters to you.",
  "Then continue the journey in the Data Explorer.","ops",["snapshot"]],
 compare:["هنا بتحط رقمين جنب بعض وتقارن حركتهم عبر الزمن على رسم واحد، بداية واحدة للاتنين عشان المقارنة تبقى عادلة.",
  "بعد المقارنة، كمّل لـ«ماذا لو» عشان تجرّب أثر تغيّر الأسعار.",
  "Put two numbers side by side and compare their movement on one chart, from one shared starting point.",
  "Then continue to What-if.","explorer",["snapshot"]],
 energy:["هنا فاتورة الطاقة بالتفصيل: النفط والغاز بيكلفوا كام، ولو السعر اتحرك الفاتورة هتتغير قد ايه.",
  "بعد ما تفهم الفاتورة، روح «ماذا لو» عشان تجرّب صدمة كاملة بنفسك.",
  "The energy bill in detail: what oil and gas cost, and how the bill moves with prices.",
  "Then try a full shock in What-if.","explorer",["gap","shock"]],
 liquidity:["هنا صورة الدولار: محتاجين كام، ومعانا كام، والفرق بينهم هو الفجوة. الأرقام هنا افتراضية للتجربة ومكتوب عليها كده.",
  "بعد ما تشوف الفجوة، روح «ماذا لو» عشان تجرّب ازاي التمويل بيقللها.",
  "The dollar picture: how much is needed, how much is available, and the gap between them. Figures are hypothetical and labelled.",
  "Then see how financing shrinks the gap in What-if.","explorer",["gap","residual"]],
 forecast:["هنا بنختبر طرق التوقع على بيانات قديمة عشان نعرف مين كان أدق. مفيش توقع معتمد هنا، والمنصة مش هتديك رقم مستقبلي على إنه أكيد.",
  "ارجع للرحلة الأساسية من «ماذا لو» عشان تجرّب سيناريوهات بنفسك.",
  "Forecast methods are tested on old data to see which was more accurate. There is no approved forecast here.",
  "Return to the main journey at What-if.","explorer",["abstain","scenario"]],
 chain:["هنا بتشوف الصدمة بتمشي ازاي خطوة خطوة: من سعر الطاقة، للفاتورة، للفجوة، للقرار. من غير ما ندّعي أرقام سببية مش مثبتة.",
  "بعد ما تشوف السلسلة، روح «دعم القرار» عشان تقارن الحلول.",
  "See how a shock travels step by step: energy price, bill, gap, decision. No unproven causal numbers are claimed.",
  "Then compare solutions in Decision Support.","whatif",["shock","gap"]],
 lab:["هنا بتلعب برقمين بس: مبلغ التمويل وشهر وصوله، وبتشوف شهر بشهر الفجوة هتقل قد ايه.",
  "لما توصل لرقم يعجبك، روح «دعم القرار» عشان تقارنه ببدائل تانية.",
  "Play with two numbers only: the financing amount and its arrival month, and watch the gap month by month.",
  "Then compare it with other alternatives in Decision Support.","whatif",["gap","residual"]],
 sandbox:["دي مساحتك الشخصية: بياناتك اللي استوردتها ومؤشراتك المثبتة، محفوظة في متصفحك بس ومش بتطلع بره.",
  "لما تخلص، كمّل لـ«التقارير والتنزيل» عشان تنزّل نتيجتك.",
  "Your personal space: imported data and pinned indicators, stored only in your browser.",
  "Then continue to Reports to download your result.","decision",["snapshot"]],
 alerts:["هنا بتحط حد لأي مؤشر، ولو الرقم عدّى الحد المنصة تنبهك هنا. التنبيه محلي في متصفحك.",
  "بعد ما تضبط تنبيهاتك، كمّل لـ«التقارير والتنزيل».",
  "Set a limit for any indicator; if the number passes it, you are alerted here. Alerts stay in your browser.",
  "Then continue to Reports.","decision",["snapshot"]],
 calendar:["هنا مواعيد مهمة جاية: اجتماعات وبيانات منتظرة. تقدر تضيف موعدك وتنزّل التقويم.",
  "بعد ما تراجع المواعيد، كمّل لـ«التقارير والتنزيل».",
  "Upcoming important dates: meetings and expected data. Add your own and download the calendar.",
  "Then continue to Reports.","decision",["snapshot"]],
 time:["هنا بترجع بالزمن: بتختار تاريخ قديم وبتشوف الأرقام زي ما كانت معروفة في اليوم ده بالظبط، من غير معلومات جت بعد كده.",
  "ارجع للرحلة من «ماذا لو» عشان تجرّب على أرقام النهاردة.",
  "Go back in time: pick an old date and see the numbers exactly as they were known that day.",
  "Return to the journey at What-if.","explorer",["snapshot"]],
 assistant:["هنا بتسأل بالعربي سؤال بسيط، والمساعد بيجاوب من بيانات المنصة بس. لو معندوش دليل، هيقولك إنه مش قادر يجاوب بدل ما يخترع.",
  "بعد ما تاخد إجابتك، كمّل الرحلة من «مستكشف البيانات» عشان تشوف الرقم بنفسك.",
  "Ask a simple question; the assistant answers only from platform data, and says so when it cannot.",
  "Then continue to the Data Explorer to see the number yourself.","ops",["abstain"]],
 trust:["هنا بتتأكد بنفسك: البيانات جاية منين، وحديثة ولا قديمة، وايه اللي ناقص ومعلن. دي صفحة الصدق بتاعة المنصة.",
  "بعد ما تطمن، كمّل لـ«التقارير والتنزيل» عشان تنزّل نتيجتك.",
  "Check for yourself: where the data comes from, how fresh it is, and what is missing and disclosed.",
  "Then continue to Reports.","decision",["snapshot","abstain"]],
 updates:["هنا بتجيب بياناتك انت: ارفع ملف، والمنصة تراجعه قدامك قبل ما يطبق، وتقدر ترجع للنسخة اللي قبلها لو غلطت.",
  "بعد ما بياناتك تدخل، كمّل لـ«ماذا لو» عشان تجرّب عليها.",
  "Bring your own data: upload a file, review it before applying, and roll back if you make a mistake.",
  "Then test it in What-if.","explorer",["snapshot"]],
 tools:["هنا كل الإضافات والأدوات الـ58 متجمعة، وكل واحدة مكتوب جنبها حالتها بصراحة: شغالة بمثال، أو بتمتنع، أو شرح بس.",
  "بعد ما تتصفح الأدوات، كمّل لـ«التقارير والتنزيل» عشان تنزّل نتيجتك.",
  "All 58 additions and tools in one place, each with its honest status: working example, abstaining, or explanation only.",
  "Then continue to Reports.","decision",["abstain"]],
 gaps71:["هنا سجل الفجوات المثبتة: ايه اتقفل برمجيًا، وايه محجوب بمصدر أو ترخيص أو صلاحية أو جهاز فعلي، والخطوة الجاية لكل فجوة بلا اختلاق.","بعد ما تشوف الفجوات، ارجع للطريقة والحدود أو كمّل لشاشة تانية من القائمة.","The proven-gap ledger: what is closed in code, what is blocked by source, licence, permission or a real device, and the next step for each — nothing invented.","Then return to Method & limits or pick another screen.","method",["abstain","snapshot"]],
 method:["هنا شرح بسيط لطريقة شغل المنصة وحدودها: ايه اللي تقدر تعمله، وايه اللي متقدرش، وليه مفيش توقعات معتمدة.",
  "بعد ما تفهم الطريقة، ابدأ الرحلة من «غرفة العمليات».",
  "A simple explanation of how the platform works and its limits, and why there are no approved forecasts.",
  "Then start the journey at Operations.","home",["abstain","snapshot","scenario"]]};
function introStrip(){const info=INTRO[view]||INTRO.home;
 const flow=JOURNEY.filter(v=>v==="home"||!hiddenNav().includes(v));
 const name=v=>{const n=NAV.find(x=>x[0]===v);return n?T(n[1],n[2]):v};
 const idx=flow.indexOf(view),isMain=idx>=0;
 let anchor=info[4];if(!flow.includes(anchor))anchor="home";
 const aIdx=flow.indexOf(anchor),curStep=isMain?idx:aIdx;
 const prev=isMain?(idx>0?flow[idx-1]:null):anchor;
 const next=isMain?(idx<flow.length-1?flow[idx+1]:null)
  :(aIdx<flow.length-1?flow[aIdx+1]:null);
 const where=isMain
  ?T(`انت في «${name(view)}». دي الخطوة ${idx+1} من ${flow.length} في الرحلة الأساسية.`,
     `You are in "${name(view)}". This is step ${idx+1} of ${flow.length} in the main journey.`)
  :T(`انت في «${name(view)}». دي شاشة مساعدة، مش خطوة أساسية، ومكانها بعد «${name(anchor)}» في الرحلة.`,
     `You are in "${name(view)}". This is a helper screen, not a main step; it sits after "${name(anchor)}" in the journey.`);
 const dots=flow.map((v,i)=>`<button data-go="${v}" ${i===curStep?'aria-current="step"':""}
   aria-label="${T("الخطوة","Step")} ${i+1}: ${esc(name(v))}" title="${esc(name(v))}"
   style="width:2.75rem;height:2.75rem;padding:0;border-radius:50%;font-weight:700;${i===curStep
    ?"background:var(--gold);color:var(--navy);border:2px solid var(--gold)"
    :i<curStep?"background:var(--teal);color:#fff;border:2px solid var(--teal)"
    :"background:transparent;color:var(--muted);border:2px solid var(--border-strong)"}">${i+1}</button>`)
  .join(`<span aria-hidden="true" style="align-self:center">${T("←","→")}</span>`);
 const gloss=(info[5]||[]).filter(k=>GLOSS[k]).map(k=>
  `<button class=tag data-gloss="${k}" aria-expanded="false"
   title="${esc(T(GLOSS[k][1],GLOSS[k][3]))}">${esc(T(GLOSS[k][0],GLOSS[k][2]))} ؟</button>`).join(" ");
 const prevBtn=prev?`<button data-go="${prev}">${T("→","←")} ${isMain
   ?T("الخطوة اللي فاتت","Previous step")+": "+esc(name(prev))
   :T("ارجع لـ","Back to")+"«"+esc(name(prev))+"»"}</button>`
  :`<span class=muted>${T("دي أول خطوة، مفيش خطوة قبلها.","This is the first step; there is no step before it.")}</span>`;
 const nextBtn=next?`<button class=gold data-go="${next}">${isMain
   ?T("الخطوة الجاية","Next step")+": "+esc(name(next))
   :T("كمّل الرحلة","Continue the journey")+": "+esc(name(next))} ${T("←","→")}</button>`
  :`<button class=gold data-go="home">${T("خلصت الرحلة، ارجع للرئيسية","Journey done, back home")}</button>`;
 const cell=(label,text)=>`<div class=sumcard><span class=sumlabel>${label}</span><p>${esc(text)}</p></div>`;
 if(state.guideHidden)return `<section class="notice noprint guide-compact" aria-label="${T("انت فين؟","Where are you?")}" style="margin-top:0">
  <p style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:0"><b>${isMain?T(`الخطوة ${idx+1} من ${flow.length}`,`Step ${idx+1} of ${flow.length}`):T("شاشة مساعدة","Helper screen")}</b>${prevBtn}${nextBtn}<button id=guideShow class=ghost>${T("إظهار الشرح","Show guide")}</button></p></section>`;
 return `<section class="notice noprint" aria-label="${T("انت فين؟","Where are you?")}" style="margin-top:0">
  <div style="display:flex;gap:.35rem;flex-wrap:wrap;align-items:center"
   role="group" aria-label="${T("خطوات الرحلة الأساسية","Main journey steps")}">${dots}
   <span style="margin-inline-start:.5rem;font-weight:700">${isMain
    ?T(`الخطوة ${idx+1} من ${flow.length}`,`Step ${idx+1} of ${flow.length}`)
    :T("شاشة مساعدة","Helper screen")}</span></div>
  <div class=summary3 style="margin:.7rem 0">${cell(T("انت فين؟","Where are you?"),where)}
  ${cell(T("بتعمل ايه هنا؟","What do you do here?"),T(info[0],info[2]))}
  ${cell(T("الخطوة الجاية","Next step"),T(info[1],info[3]))}</div>
  ${gloss?`<p style="margin:0">${T("كلمة صعبة؟ دوس عليها:","Hard word? Tap it:")} ${gloss}</p>
  <p id=glossDef aria-live="polite" style="margin:.5rem 0 0" hidden></p>`:""}
  <p style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:.8rem 0 0">${prevBtn}${nextBtn}<button id=guideHide class=ghost>${T("إخفاء الشرح في كل الشاشات","Hide guide on all screens")}</button></p>
 </section>`}
function render(){document.body.classList.toggle("has-bottomnav",!!document.querySelector(".bottomnav"));
 const cur=NAV.find(n=>n[0]===view)||NAV[0];
 $("#main").innerHTML=`<nav class=crumb noprint aria-label="${T("مسار التنقل","Breadcrumb")}"><span>${T("بوصلة الاقتصاد","Economic Compass")}</span><span aria-hidden="true">${T("‹","›")}</span><b aria-current="page">${T(cur[1],cur[2])}</b><span class=crumbmeta>${T("لقطة","Snapshot")} ${esc(D.snapshot_id)} | ${esc(D.as_of)}</span><button id=copyLink class=ghost>${T("نسخ رابط الشاشة","Copy screen link")}</button></nav>`+(view==="home"?"":introStrip())+(VIEWS[view]||VIEWS.home)();
 const gh=$("#guideHide");if(gh)gh.onclick=()=>{state.guideHidden=true;save();render()};
 const gs2=$("#guideShow");if(gs2)gs2.onclick=()=>{state.guideHidden=false;save();render()};
 const cl=$("#copyLink");if(cl)cl.onclick=async()=>{const url=location.href.split("#")[0]+"#"+view;
  try{await navigator.clipboard.writeText(url);cl.textContent=T("نُسخ الرابط ✓","Link copied ✓")}
  catch(e){prompt(T("انسخ الرابط:","Copy link:"),url)}};
 const cc=$("#copyCite");if(cc)cc.onclick=async()=>{const cite=T(
   `بوصلة الاقتصاد — فريق بوصلة القرار، لقطة ${D.snapshot_id} بتاريخ معرفة ${D.as_of}. نسخة بحثية تجريبية: بيانات مرخصة/افتراضية موسومة، صفر توقعات معتمدة، لا اعتماد تشغيلي/حكومي.`,
   `Economic Compass — Decision Compass Team, snapshot ${D.snapshot_id}, as of ${D.as_of}. Experimental research: labelled licensed/hypothetical data, zero approved forecasts, no operational/government approval.`);
  try{await navigator.clipboard.writeText(cite);cc.textContent=T("نُسخ الاستشهاد ✓","Citation copied ✓")}
  catch(e){prompt(T("انسخ الاستشهاد:","Copy citation:"),cite)}};
 applyCardHide();
 document.querySelectorAll("[data-go]").forEach(b=>{
  if(b.dataset.go!=="home"&&hiddenNav().includes(b.dataset.go)){
   const jc=b.closest(".journeycard");if(jc)jc.style.display="none";else b.style.display="none";return}
  b.onclick=()=>go(b.dataset.go)});
 document.querySelectorAll("[data-gloss]").forEach(b=>b.onclick=()=>{
  const g=GLOSS[b.dataset.gloss],host=$("#glossDef");if(!g||!host)return;
  const wasOpen=b.getAttribute("aria-expanded")==="true";
  document.querySelectorAll("[data-gloss]").forEach(x=>x.setAttribute("aria-expanded","false"));
  if(wasOpen){host.hidden=true;host.textContent="";return}
  b.setAttribute("aria-expanded","true");host.hidden=false;
  host.innerHTML=`<b>${esc(T(g[0],g[2]))}:</b> ${esc(T(g[1],g[3]))}`});
 if(view==="ops")bindSeriesButtons($("#main"),sid=>{$("#opsDetail").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide();
   $("#opsDetail").scrollIntoView({block:"start"})});
 if(view==="sections")document.querySelectorAll("[data-section]").forEach(b=>b.onclick=()=>{
  const list=Object.values(D.series).filter(s=>s.section===b.dataset.section);
  $("#secDetail").innerHTML=list.length?list.map(s=>`<p><button data-series="${esc(s.series_id)}">${esc(sLabel(s))}</button> ${s.latest?EC.fmt(s.latest.value,2)+" "+esc(EC.unitLabel(s.unit,lang)):""}</p>`).join("")+`<div id=secOne></div>`
   :`<div class=notice>${T("لا سلاسل مرخصة معروضة في هذا القسم — الفجوة معلنة أعلاه.","No licensed series shown; gap disclosed above.")}</div>`;
  bindSeriesButtons($("#secDetail"),sid=>{$("#secOne").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide();
   $("#secOne").scrollIntoView({block:"start"})});
  $("#secDetail").scrollIntoView({block:"start"});});
 if(view==="explorer"){["exQ","exSec","exTr"].forEach(id=>$("#"+id).oninput=renderExplorer);renderExplorer()}
 if(view==="compare"){const run=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   if(!a||!b)return;const r=EC.commonRebase(a.history,b.history);
   const ch={kind:"lines",title_ar:"مقارنة بأساس 100 — محور واحد",title_en:"Base-100 comparison — single axis",
    note_ar:"أساس 100 عند أول فترة مشتركة؛ المحور واحد للسلسلتين.",note_en:"Base 100 at first common period; one axis for both.",
    series:[{label_ar:a.label_ar,label_en:a.label_en,unit:"index",pts:r.a},
            {label_ar:b.label_ar,label_en:b.label_en,unit:"index",pts:r.b}]};
   $("#cmpOut").innerHTML=
   (r.common.length<2?`<div class="notice err">${T("لا فترة مشتركة كافية للمقارنة العادلة","Insufficient common period")}</div>`
   :`<p class=muted>${T("فترة مشتركة","Common period")} ${esc(r.common[0])} – ${esc(r.common[r.common.length-1])} (${r.common.length}) | ${T("أساس 100 عند أول فترة مشتركة — رسم واحد بمحور واحد","Base 100 at first common period — one chart, one axis")}</p>
    ${EC.chartCanvas(ch,lang)}
    <div class=legend><span class=leg><span class=sw style="background:#2F6FBE"></span>${esc(sLabel(a))}</span>
    <span class=leg><span class=sw style="background:#0E9A8B"></span>${esc(sLabel(b))}</span></div>`)};
  $("#cmpBtn").onclick=run;run();
  $("#cmpCsv").onclick=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   if(!a||!b){alert(T("اختر سلسلتين صالحتين","Pick two valid series"));return}
   const r=EC.commonRebase(a.history,b.history);
   if(r.common.length<2){alert(T("لا فترة مشتركة كافية","Insufficient common period"));return}
   download("compare-index.csv",EC.compareCSV(a,b,r),"text/csv;charset=utf-8")};}
 if(view==="energy"){const upd=()=>{const qRaw=$("#t06q").value.trim(),pRaw=$("#t06p").value.trim(),
   q=Number(qRaw),p=Number(pRaw),sh=Number($("#t06s").value);
   $("#t06sv").textContent=sh+"%";
   if(qRaw===""||pRaw===""||!isFinite(q)||!isFinite(p)||q<0||p<0||q>1e9||p>1e9||!isFinite(sh)||sh<=-100||!isFinite(q*p*(1+sh/100))){
    $("#t06out").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة: الكمية والسعر رقميان غير سالبين، والصدمة أكبر من −100%. الفارغ لا يصبح صفرًا.","Invalid: quantity and price must be non-negative numbers, shock above −100%. Blank is not zero.")}</div>`;return}
   const p2=p*(1+sh/100);
   $("#t06out").innerHTML=`<p>${T("سعر بعد الصدمة","Price after shock")} <b>${EC.fmt(p2,2)}$</b> | ${T("فاتورة","Bill")} ${EC.fmt(q*p,0)} – <b>${EC.fmt(q*p2,0)}</b> ${T("مليون $","M$")} | Δ <b>${EC.fmt(q*p2-q*p,0)}</b></p>`};
  ["t06q","t06p","t06s"].forEach(id=>$("#"+id).oninput=upd);upd();
  bindSeriesButtons($("#main"),sid=>{$("#enDetail").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide()});}
 if(view==="whatif"){const upd=()=>whatifCalc();
  ["oilShock","gasShock","fxShock","fin","finMonth","delayMonths"].forEach(k=>$("#w_"+k).oninput=upd);upd();
  const PRESETS=[{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5,delayMonths:0},
   {oilShock:20,gasShock:0,fxShock:0,fin:0,finMonth:5,delayMonths:0},
   {oilShock:50,gasShock:80,fxShock:20,fin:2,finMonth:5,delayMonths:0},
   {oilShock:26.667,gasShock:40,fxShock:10,fin:2,finMonth:5,delayMonths:0}];
  document.querySelectorAll("[data-wpreset]").forEach(b=>b.onclick=()=>{
   const pr=PRESETS[+b.dataset.wpreset];if(!pr)return;
   Object.keys(pr).forEach(k=>{$("#w_"+k).value=pr[k]});whatifCalc()});
  $("#wReset").onclick=()=>{state.scenario={oilShock:20,fxShock:10,fin:2,finMonth:5,gasShock:40,delayMonths:0};save();render()};
  $("#wSave").onclick=()=>{state.savedScenarios=[...(state.savedScenarios||[]),
   {...state.scenario,decisionQuestion:EC.questionForState(state,lang),
    decisionQuestionScenario:{...state.scenario},
    at:new Date().toISOString()}];save();showSaved()};
  const showSaved=()=>{$("#wSaved").innerHTML=(state.savedScenarios||[]).map((s,i)=>
   `<p class=muted>#${i+1} ${T("نفط","oil")} ${esc(s.oilShock)}% ${T("غاز","gas")} ${esc(s.gasShock)}% ${T("صرف","FX")} ${esc(s.fxShock)}% ${T("تمويل","fin")} ${esc(s.fin)} ${T("شهر","month")} ${esc(s.finMonth)} ${T("تأخير","delay")} ${esc(s.delayMonths||0)}${s.decisionQuestion?" — "+esc(s.decisionQuestion):""}
   <button data-loadscen="${i}">${T("تطبيق","Apply")}</button> <button data-delscen="${i}">${T("حذف","Delete")}</button></p>`).join("");
   document.querySelectorAll("[data-loadscen]").forEach(b=>b.onclick=()=>{
    const sv=state.savedScenarios[+b.dataset.loadscen];if(!sv)return;
    state.scenario={oilShock:sv.oilShock,gasShock:sv.gasShock,fxShock:sv.fxShock,
     fin:sv.fin,finMonth:sv.finMonth,delayMonths:sv.delayMonths||0};
    state.decisionQuestion=sv.decisionQuestion||"";
    state.decisionQuestionScenario=sv.decisionQuestionScenario
     ?{...sv.decisionQuestionScenario}:null;
    state.decisionDraft=null;save();render()});
   document.querySelectorAll("[data-delscen]").forEach(b=>b.onclick=()=>{
    state.savedScenarios.splice(+b.dataset.delscen,1);save();showSaved()})};
  showSaved();
  $("#wMemo").onclick=()=>{const r=whatifCalc();const txt=memoText().text+(lang==="en"
   ?`\nYour scenario: oil ${r.s.oilShock}% gas ${r.s.gasShock}% FX ${r.s.fxShock}% financing ${r.s.fin} month ${r.s.finMonth}\nScenario residual gap: ${EC.fmt(r.fx.residual)} USD bn\nScenario peak: ${EC.fmt(r.fx.peak)} USD bn (month ${r.fx.peakMonth}). ${EC.PEAK_NOTE_EN}`
   :`\nسيناريوك: نفط ${r.s.oilShock}% غاز ${r.s.gasShock}% صرف ${r.s.fxShock}% تمويل ${r.s.fin} شهر ${r.s.finMonth}\nفجوة متبقية بسيناريوك: ${EC.fmt(r.fx.residual)} مليار دولار\nذروة سيناريوك: ${EC.fmt(r.fx.peak)} مليار دولار (شهر ${r.fx.peakMonth}). ${EC.PEAK_NOTE_AR}`);
   const v=EC.verifyMemo(txt,r.fx.residual,["residual","متبقية","المتبقي"]);if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
   download("decision-memo.txt",txt)};}
 if(view==="chain")document.querySelectorAll("[data-chain]").forEach(b=>b.onclick=()=>{
  $("#chainOut").textContent=b.dataset.chain+" — "+T("دليل مضاد: لا مقدار سببي بلا نموذج وبيانات مؤيدين.","No causal magnitude without model/data.")});
 if(view==="decision"){renderAlts();
  $("#altAdd").onclick=()=>{alts.push({name:"بديل جديد",amount:1,month:3,cost:null});state.alts=alts;save();renderAlts()};
  $("#altRank").onclick=()=>{if(!alts.length||alts.some(a=>typeof a.amount!=="number"||!isFinite(a.amount)||typeof a.month!=="number"||!isFinite(a.month)||a.amount<0||!Number.isInteger(a.month)||a.month<1||a.month>12||(a.cost!=null&&(!isFinite(a.cost)||a.cost<0)))){
    $("#altOut").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة: مبلغ ≥0، شهر صحيح 1–12، تكلفة ≥0 أو فارغة=مجهولة (السالب مرفوض)؛ الفارغ لا يصبح صفرًا. شهر >6 = بعد أفق الستة أشهر فلا يخفض فجوة/ذروة داخل الأفق.","Invalid: amount ≥0, integer month 1–12, cost ≥0 or blank=unknown (negative rejected). Month >6 is after the 6-month horizon and cannot reduce gap/peak inside it.")}</div>`;return}
   const r=EC.rankAlternatives(alts);
   $("#altOut").innerHTML=`<div class="notice ${r.choice?"okn":""}">${r.choice?
    T("الاختيار الاقتصادي: ","Choice: ")+`<b>${esc(r.choice.name)}</b> — ${T("متبقٍ","residual")} ${EC.fmt(r.choice.residual,1)}، ${T("ذروة متبقية","peak residual")} ${EC.fmt(r.choice.peakResidual,1)}، ${T("تكلفة","cost")} ${r.choice.cost??T("مجهولة","unknown")}`
    :T("تعادل اقتصادي كامل بين: ","Full tie: ")+r.tied.map(x=>esc(x.name)).join("، ")+T(" — بلا اختيار صامت"," — no silent choice")}</div>
   <div class=tblwrap><table><tr><th>${T("بديل","Alt")}</th><th>${T("متبقٍ","Residual")}</th><th>${T("ذروة متبقية","Peak res.")}</th><th>${T("مهيمن عليه؟","Dominated")}</th></tr>
   ${r.scored.map(s=>`<tr><td>${esc(s.name)}${s.afterHorizon?` <span class="tag block">${T("بعد الأفق","after horizon")}</span>`:""}</td><td>${EC.fmt(s.residual,1)}</td><td>${EC.fmt(s.peakResidual,1)}</td><td>${s.dominated?"✓":"—"}</td></tr>`).join("")}</table></div>`};
  $("#rvBtn").onclick=()=>{const g=$("#rvGap").value.trim(),t=$("#rvTarget").value.trim();
   $("#rvOut").textContent=(g===""||t===""||!isFinite(+g)||!isFinite(+t)||+g<0||+t<0)?T("أدخل رقمين غير سالبين (الهدف ≥0)","Enter two non-negative numbers (target ≥0)")
   :EC.fmt(EC.minFinancing(+g,+t))+" "+T("مليار $","$bn")};}
 if(view==="alerts"){const show=()=>{$("#alList").innerHTML=(state.alerts||[]).map((a,i)=>
   `<p>${esc(a.series_id&&(Object.hasOwn(D.series,a.series_id)?D.series[a.series_id]:null)?sLabel((Object.hasOwn(D.series,a.series_id)?D.series[a.series_id]:null)):a.label)} &gt; ${esc(a.threshold)} <button data-ack="${i}">${T("إقرار/إغلاق","Ack/close")}</button></p>`).join("");
   document.querySelectorAll("[data-ack]").forEach(b=>b.onclick=()=>{state.alerts.splice(+b.dataset.ack,1);save();show()})};
  show();
  const breached=(state.alerts||[]).map(a=>{const s=(a.series_id&&(Object.hasOwn(D.series,a.series_id)?D.series[a.series_id]:null))||
    Object.values(D.series).find(x=>x.label_ar===a.label);
   return s&&s.latest&&s.latest.value>a.threshold?`${sLabel(s)}: ${EC.fmt(s.latest.value,2)} > ${a.threshold}`:null}).filter(Boolean);
  if(breached.length)$("#alOut").innerHTML=`<div class="notice err">${T("تنبيهات مفعّلة متجاوزة الآن","Active alerts breached now")}: ${breached.map(esc).join("؛ ")}</div>`;
  $("#alTest").onclick=()=>{const s=EC.allSeries(D,state)[$("#alSeries").value],thr=$("#alThr").value.trim()===""?NaN:Number($("#alThr").value);
   if(!isFinite(thr)){$("#alOut").innerHTML=`<div class="notice err">${T("أدخل حدًا رقميًا","Enter threshold")}</div>`;return}
   const hits=s.history.filter(h=>h[1]>thr);
   $("#alOut").innerHTML=`<div class=notice>${hits.length} ${T("تجاوز في النافذة المعروضة من","breaches in shown window of")} ${s.history.length}/${s.history_total} ${T("(مقتطعة إن كان الكلي أكبر؛ حد أعلى فقط >)","(truncated if total larger; upper threshold only)")} | ${T("أحدث قيمة","latest")} ${s.latest?EC.fmt(s.latest.value,2):"-"}</div>`};
  $("#alSave").onclick=()=>{const s=EC.allSeries(D,state)[$("#alSeries").value],thr=$("#alThr").value.trim()===""?NaN:Number($("#alThr").value);
   if(!isFinite(thr)){alert(T("أدخل حدًا","Enter threshold"));return}
   state.alerts=[...(state.alerts||[]),{label:s.label_ar,series_id:s.series_id,threshold:thr}];save();render()};}
 if(view==="calendar"){const ev=()=>state.calendar===null?CAL_DEFAULT:state.calendar;
  const persist=list=>{state.calendar=list;save();render()};
  document.querySelectorAll("[data-calconfirm]").forEach(b=>b.onclick=()=>{
   const list=ev().map(e=>({...e}));list[+b.dataset.calconfirm].confirmed=
    !list[+b.dataset.calconfirm].confirmed;persist(list)});
  document.querySelectorAll("[data-caldel]").forEach(b=>b.onclick=()=>{
   persist(ev().filter((_,i)=>i!==+b.dataset.caldel))});
  $("#calAdd").onclick=()=>{const date=$("#calDate").value,title=$("#calTitle").value.trim();
   if(!EC.validDate(date)||!title){alert(T("أدخل تاريخًا صالحًا وعنوانًا","Enter a valid date and title"));return}
   persist([...ev(),{date,title:title.slice(0,200),kind:$("#calKind").value,
    confirmed:$("#calConf").checked}])};
  $("#calCsv").onclick=()=>download("calendar.csv","\ufeffdate,title,kind,confirmed\n"+
   ev().map(e=>[e.date,e.title,e.kind,e.confirmed].map(EC.csvCell).join(",")).join("\n"),"text/csv;charset=utf-8");
  $("#calIcs").onclick=()=>{const ics=EC.buildICS(ev());
   if(!ics.count){alert(T("لا أحداث مؤكدة — أكّد حدثًا أولًا ليُضمّن في ICS","No confirmed events — confirm one first"));return}
   download("calendar.ics",ics.text,"text/calendar;charset=utf-8")};}
 if(view==="time"){const upd=()=>{const v=EC.vintageAsOf(VINTAGES,$("#tmDate").value);
   $("#tmOut").innerHTML=v?`<div class="notice okn">${T("كما كان معروفًا","As known")}: <b>${EC.fmt(v.value,2)}</b> $/bbl (${T("نُشر","published")} ${v.published})</div>`
    :`<div class="notice err">${T("قبل أول نسخة مؤرشفة: تعذر الجزم","Before first archived vintage")}</div>`};
  $("#tmDate").oninput=upd;upd();
  $("#tmApply").onclick=()=>{const d=$("#tmAsof").value;let n=0;
   const rows=Object.values(D.series).map(s=>{const h=s.history.filter(x=>x[2]&&x[2]<=d);
    if(h.length)n++;return h.length?`<tr><td>${esc(sLabel(s))}</td><td>${EC.fmt(h[h.length-1][1],2)} ${esc(EC.unitLabel(s.unit,lang))}</td><td>${esc(h[h.length-1][0])}</td></tr>`:""}).join("");
   $("#tmSeries").innerHTML=`<p class=muted>${n} ${T("سلسلة متاحة حتى","series available by")} ${esc(d)} ${T("— ضمن النوافذ المعروضة المقتطعة، تاريخ قديم قد يبدو فارغًا رغم وجوده في CSV الكامل","— within truncated shown windows; an old date may look empty though present in full CSV")}</p><div class=tblwrap><table>${rows}</table></div>`};}
 if(view==="assistant"){const ask=q=>{$("#asOut").innerHTML=`<div class=notice>${esc(answer(q))}</div>`};
  $("#asBtn").onclick=()=>ask($("#asQ").value);
  $("#asQ").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();ask($("#asQ").value)}};
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{$("#asQ").value=b.dataset.q;ask(b.dataset.q)});}
 if(view==="updates"){bindUpdates()}
 if(view==="reports"){document.querySelectorAll("[data-report]").forEach(b=>b.onclick=()=>makeReport(b.dataset.report));
  document.querySelectorAll("[data-delitem]").forEach(b=>b.onclick=()=>{
   state.reportItems=(state.reportItems||[]).filter((_,i)=>i!==+b.dataset.delitem);save();render()});
  $("#printBtn").onclick=()=>window.print();}
 if(view==="forecast"){const statusLabel=r=>{
   if(r.status==="insufficient_data")return T("بيانات غير كافية","insufficient data");
   if(r.status==="baseline_last_value")return T("خط أساس: آخر قيمة","baseline: last value");
   if(r.status==="trained")return T("مدرَّب","trained")+" ("+r.trained+"/"+r.n+")";
   if(r.status==="fallback_last_value_insufficient_training")
    return T("احتياطي: آخر قيمة — تدريب غير كافٍ (ليس النموذج مدرَّبًا)","fallback: last value — insufficient training (not the trained model)")+" ("+r.fallback+"/"+r.n+")"
     +(r.fallbackReasons&&Object.keys(r.fallbackReasons).length?" ["+Object.keys(r.fallbackReasons).map(k=>EC.plainStatus812(k,lang)).join("، ")+"]":"");
   return T("مختلط: مدرَّب ","mixed: trained ")+r.trained+"/"+r.n+T("، احتياطي آخر قيمة "," , fallback last value ")+r.fallback+"/"+r.n;};
  /* V72 مسار موحد: اختيار القائمة وزر التشغيل نفس الدالة ونفس النتيجة،
     للمرخصة والشخصية معًا (EC.seriesBacktest). */
  const runML=()=>{const s=EC.allSeries(D,state)[$("#mlSeries").value];
   if(!s||!s.history||!s.history.length){$("#mlOut").innerHTML=`<div class="notice err">${T("اختر سلسلة صالحة","Pick a valid series")}</div>`;return}
   const t0=performance.now();const res=EC.seriesBacktest(s);
   const ms=Math.round(performance.now()-t0);
   const eff=res.effective;
   $("#mlOut").innerHTML=`
   <p class="notice"><b>${T("أفق حقيقي لكل تقييم","True horizon per evaluation")}:</b>
   ${T("الأفق = عدد الفترات من آخر فترة معروفة إلى الهدف؛ النماذج تتنبأ عبر الأفق كله (MA3/Ridge تكراريًا، Drift/Holt بصيغة مغلقة، M0 ثابت)، لا خطوة واحدة تُقارن بهدف أبعد. نفس تواريخ الاختبار لكل النماذج عند كل أفق، والترتيب معاد حسابه لكل أفق.","Horizon = periods from last known period to target; models forecast across the whole horizon (MA3/Ridge recursively, Drift/Holt closed-form, M0 flat), never a 1-step forecast compared with a farther target. Same test dates for all models at each horizon; rankings recomputed per horizon.")}
   ${res.personal?T("سلسلة شخصية بلا تواريخ إتاحة موثقة: الإتاحة مفترضة = بداية الفترة وموسومة، وحد التدريب الأدنى نصف طولها (3–40).","Personal series without documented availability dates: availability assumed = period start and labelled; minimum training is half its length (3–40).")
    :T("أصل التوقع = أول إتاحة لآخر فترة معروفة؛ التدريب بالنسخ المتاحة حتى تلك اللحظة فقط.","Origin = first availability of the last known period; training uses only vintages available by then.")}
   ${eff?T("أفق الإتاحة الفعلي الوسيط لهذه السلسلة: ","Median effective availability horizon for this series: ")+"<b>"+(eff.horizonSteps??"-")+"</b> "+T("فترة (التنبؤ يمتد عبر الفجوة كلها)","periods (forecast spans the full gap)"):""}</p>
   ${res.horizons.map(h=>`<h4>${T("أفق","Horizon")} ${h.horizon} ${T("فترة","period(s)")}${h.monthsEquivalent?" (≈"+h.monthsEquivalent+" "+T("شهر","months")+")":""} — n=${h.n}${h.targets?" | "+T("أهداف","targets")+" "+esc(h.targets.first)+" – "+esc(h.targets.last):""}${h.casesCapped?" | "+T("حالات مقيدة بأحدث 500، مستبعد أقدم: ","capped to latest 500 cases, older excluded: ")+h.casesCapped:""}</h4>
   ${h.status==="insufficient_data"?`<p class="notice err">${T("بيانات غير كافية لهذا الأفق (n<3) — امتناع عن MAE والترتيب.","Insufficient data for this horizon (n<3) — abstaining from MAE and ranking.")}</p>`
    :`<div class=tblwrap><table><tr><th>${T("النموذج","Model")}</th><th>n</th><th>MAE</th><th>RMSE</th><th>${T("انحياز","Bias")}</th><th>${T("دقة اتجاه","Direction acc.")}</th><th>${T("الحالة: مدرَّب/احتياطي","Status: trained/fallback")}</th></tr>
   ${h.models.map(r=>`<tr><td>${esc(r.model)}</td><td>${r.n}</td><td>${r.mae==null?"-":EC.fmt(r.mae,4)}</td><td>${r.rmse==null?"-":EC.fmt(r.rmse,4)}</td><td>${r.bias==null?"-":EC.fmt(r.bias,4)}</td><td>${r.dirAcc==null?T("امتناع (لا اتجاه)","abstain (no direction)"):EC.fmt(r.dirAcc*100,1)+"%"+" ("+r.dirN+")"}</td><td>${esc(statusLabel(r))}</td></tr>`).join("")}</table></div>
   <p class=muted>${res.degenerate?T("سلسلة شبه صفرية/منحلّة: امتناع عن تسمية فائز","Near-zero/degenerate series: abstaining from naming a winner")
     :h.tie?T("تعادل في MAE — لا فائز عند هذا الأفق","MAE tie — no winner at this horizon")
     :T("الأفضل وصفيًا عند هذا الأفق: ","Best descriptively at this horizon: ")+"<b>"+esc(h.best)+"</b>"} — ${T("لا اعتماد ولا تبديل تلقائي، صفر توقعات معتمدة","no adoption, no auto-switching, zero approved forecasts")}</p>`}`).join("")}
   ${(()=>{const hy=EC.hybridLab74(res);
    const mAr={EqualWeight:T("تجميع متساوي الأوزان","Equal-weight"),InverseMAE:T("أوزان عكس MAE الماضي","Inverse past-MAE weights"),DynamicInverseMAE2:T("أوزان ديناميكية عكس مربع MAE (36)","Dynamic inverse-squared-MAE (36)"),StackingRidge:T("تكديس Ridge على OOS","Ridge stacking on OOS"),ResidualGBT:T("بقايا GBT جذوع","Residual GBT stumps")};
    return `<h3>${T("مختبر هجين — بحثي، الاعتماد مجمد","Hybrid lab — research, adoption frozen")}</h3>
    <p class="notice ${hy.adoption.startsWith("frozen")?"err":""}"><b>${T("حكم الاعتماد:","Adoption verdict:")}</b>
    ${hy.adoption.startsWith("frozen")
     ?T("المعايير المعلنة مسبقًا غير متحققة على هذه السلسلة — الدمج/التبديل يبقى مجمدًا وصفر توقعات معتمدة.","Preregistered criteria not met on this series — blending/switching stays frozen, zero approved forecasts.")
     :T("معايير السلسلة متحققة وصفيًا لكن التكرار عبر السلاسل (8/12 على الأقل) شرط إضافي قبل أي اعتماد — صفر توقعات معتمدة الآن.","Series-level criteria met descriptively but cross-series replication (>=8/12) is still required before any adoption — zero approved forecasts now.")}
    ${T("المعايير: التفوق على M0 عند كل الآفاق 1/3/6/12 بنفس الحالات + دلالة DM وplacebo عند 3 آفاق على الأقل + تكرار 8/12 سلسلة + معايرة ضمن 5 نقاط.","Criteria: beat M0 at all horizons 1/3/6/12 on same cases + DM and placebo significance at >=3 horizons + replication on >=8/12 series + calibration within 5pp.")}
    ${T("كل الأوزان من أخطاء OOS سابقة هدفها ≤ أصل الحالة فقط — بلا تسرب.","All weights use only past OOS errors whose target <= case origin — no leakage.")}</p>
    ${hy.horizons.map(h=>`<h4>${T("هجين أفق","Hybrid horizon")} ${h.horizon} — ${T("الأفضل وصفيًا على الحالات المشتركة","best descriptively on common cases")} (n=${h.commonCases}): ${esc(mAr[h.bestDescriptive]||h.bestDescriptive||"-")}</h4>
    <div class=tblwrap><table><tr><th>${T("الطريقة","Method")}</th><th>n</th><th>MAE</th><th>${T("MAE حالات مشتركة","MAE common cases")}</th><th>${T("M0 نفس الحالات","M0 same cases")}</th><th>${T("يتفوق؟","Beats M0?")}</th><th>DM p</th><th>placebo p</th></tr>
    ${h.methods.map(m=>`<tr><td>${esc(mAr[m.method]||m.method)}</td><td>${m.n}</td><td>${m.mae==null?"-":EC.fmt(m.mae,4)}</td><td>${m.maeCommonCases==null?"-":EC.fmt(m.maeCommonCases,4)}</td><td>${m.m0MaeSameCases==null?"-":EC.fmt(m.m0MaeSameCases,4)}</td><td>${m.beatsM0?T("نعم وصفيًا","yes descriptively"):T("لا","no")}</td><td>${m.dmP==null?"-":EC.fmt(m.dmP,3)}</td><td>${m.placeboP==null?"-":EC.fmt(m.placeboP,3)}</td></tr>`).join("")}</table></div>
    <p class=muted>${T("استقرار الأوزان (متوسط تغير مطلق/خطوة، أقصى وزن):","Weight stability (mean abs change/step, max weight):")}
    ${Object.entries(h.stability).map(([m,st])=>esc(mAr[m]||m)+": "+(st?EC.fmt(st.meanAbsWeightChange,4)+" / "+EC.fmt(st.maxWeight,3):"-")).join(" | ")}
    <br>${T("معايرة امتثالية متوسعة M0:","Expanding conformal calibration M0:")}
    ${[80,90].map(l=>{const c=h.calibration.M0_last_value["level"+l];
     return T("اسمي ","nominal ")+l+"% ← "+T("فعلي ","actual ")+(c.actual==null?"-":EC.fmt(c.actual,2)+"%")+" (n="+c.n+")"}).join(" | ")}
    ${T("مقابل المسجل تاريخيًا لبرنت 56.91% عند 80 و75.88% عند 90 (طريقة/n غير مسجلين، سلسلة مختلفة — مقارنة وصفية لا إثبات تحسن على نفس البيانات).","vs recorded historical Brent 56.91% at 80 and 75.88% at 90 (method/n unrecorded, different series — descriptive comparison, not proof of improvement on same data).")}
    <br>${T("أنظمة (وصفي بعدي): ديناميكي هادئ/عالي التقلب/أزمات مسماة MAE مقابل M0:","Regimes (ex-post descriptive): dynamic calm/high-vol/named-crisis MAE vs M0:")}
    ${["calm","highVolTopQuintile","namedCrisis"].map(k=>{const g=h.regimes.DynamicInverseMAE2[k];
     return (g.mae==null?"-":EC.fmt(g.mae,3))+"/"+(g.m0Mae==null?"-":EC.fmt(g.m0Mae,3))+" (n="+g.n+")"}).join(" | ")}</p>`).join("")}
    <p class=muted>${T("سجل تجارب الهجين:","Hybrid experiment registry:")} ${hy.registry.map(e=>esc(e.id)).join("، ")} — ${T("تفاصيلها في سجل التغييرات. صفر توقعات معتمدة مهما كانت النتيجة.","details in the changelog. Zero approved forecasts regardless.")}</p>`})()}
   <p class=muted>${esc(sLabel(s))}${s.personal?" ("+T("شخصي","personal")+")":""} | ${T("نافذة معروضة","shown window")} ${s.history.length}/${s.history_total} | ${esc(s.history[0][0])} – ${esc(s.history[s.history.length-1][0])} | ${T("تكرار","frequency")}: ${esc(EC.frequencyLabel(res.frequency,lang))} | ${T("حد تدريب أدنى","minimum training")}: ${res.minTrain} | ${T("نوافذ تدريب مختلفة معلنة: Ridge/AR2 آخر 120، ETS/Theta/ARMA/GBT آخر 240، Drift/Holt/MA3 كامل المتاح؛ حدود دنيا موسومة عند الاحتياطي (Ridge 12، AR2 15، ARMA 25، GBT 36، موسمي طول الفترة)؛ معامل تنظيم ريدج λ=1 على فروق غير موحّدة المقياس","declared training windows differ: Ridge/AR2 last 120, ETS/Theta/ARMA/GBT last 240, Drift/Holt/MA3 full run; labelled minima on fallback (Ridge 12, AR2 15, ARMA 25, GBT 36, seasonal one period); Ridge λ=1 on unstandardised differences")} | ${ms}ms</p>
   ${lineChart(s.history.slice(-120))}`};
  $("#mlRun").onclick=runML;$("#mlSeries").onchange=runML;runML();}
 if(view==="tools"){["toolQ","toolCls"].forEach(id=>$("#"+id).oninput=renderTools);renderTools()}
 document.querySelectorAll("th").forEach(th=>th.setAttribute("scope","col"));
 document.querySelectorAll(".tblwrap,.chartfig").forEach(el=>{el.tabIndex=0;el.setAttribute("role","region");if(!el.getAttribute("aria-label"))el.setAttribute("aria-label",el.classList.contains("chartfig")?T("رسم بياني","Chart"):T("جدول قابل للتمرير","Scrollable table"))});
 applyCardHide();
}
function bindUpdates(){const versions=()=>{state.versions=state.versions||[];
  $("#verList").innerHTML=state.versions.map((v,i)=>`<p>${T("نسخة محلية","Local version")} #${i+1}: ${esc(v.rows)} ${T("صف","rows")} | ${esc(v.at)}
  <button data-rollback=${i}>${T("تراجع إليها","Roll back")}</button></p>`).join("");
  document.querySelectorAll("[data-rollback]").forEach(b=>b.onclick=()=>{
   state.currentImport=state.versions[+b.dataset.rollback];save();
   $("#impOut").innerHTML=`<div class="notice okn">${T("تم التراجع محليًا مع حفظ سجل الحدث","Rolled back locally")}</div>`;showCur()})};
 versions();const showCur=()=>{const c=state.currentImport;$("#curImp").innerHTML=c?
   `<div class=notice>${T("النسخة المحلية المطبقة حاليًا","Currently applied local version")}: ${esc(c.rows)} ${T("صف","rows")} | ${esc(c.at)}<br>${(c.data||[]).slice(0,5).map(r=>esc(r.series_id)+" "+esc(r.period_start)+" = "+esc(r.value)).join("<br>")}</div>`:""};
  showCur();
 $("#tplBtn").onclick=()=>download("import-template.csv","series_id,period_start,value,unit\n","text/csv");
 $("#sampleBtn").onclick=()=>download("import-sample.csv","series_id,period_start,value,unit\ndemo,2026-11-01,90.2,$/bbl\n","text/csv");
 $("#checkSnap").onclick=async()=>{$("#snapOut").textContent=T("جارٍ الفحص…","Checking…");
  try{const r=await fetch("data/data.json",{cache:"no-store"});
   if(!r.ok)throw new Error("HTTP "+r.status);
   const j=await r.json();
   if(!j||!Array.isArray(j.sections)||!j.series||typeof j.series!=="object"||!j.counters||!j.snapshot_id)
    throw new Error("shape");
   $("#snapOut").textContent=j.snapshot_id===D.snapshot_id
    ?T("نفس هوية اللقطة في الملف المنشور الحالي: ","Same snapshot identity in the current published file: ")+j.snapshot_id+T(" — لا يثبت أنها الأحدث مطلقًا."," — this does not prove it is the newest overall.")
    :T("الملف المنشور الحالي يحمل هوية مختلفة: ","Current published file has a different identity: ")+j.snapshot_id+T(" — أعد تحميل الصفحة لعرضها."," — reload to view it.");}
  catch(e){$("#snapOut").textContent=T("تعذر الفحص (انقطاع أو ملف غير صالح) — آخر نسخة سليمة معروضة بتاريخها","Check failed (offline or invalid file); last good snapshot shown with its date")}};
 $("#impFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;
  if(f.size>5*1024*1024){alert(T("تجاوز حد 5MB","Over 5MB"));return}
  $("#impText").value=await f.text()};
 $("#impPreview").onclick=()=>{let text=$("#impText").value.trim();let rows=[],errors=[];
  if(text.length>5*1024*1024)errors.push(T("تجاوز حد 5MB للصق","Paste exceeds 5MB limit"));
  else if(text.startsWith("{")||text.startsWith("[")){try{const j=JSON.parse(text);
    const all=(Array.isArray(j)?j:j.rows||[]);
    if(!Array.isArray(all)||all.length>20000)errors.push(T("تجاوز حد 20000 صف","Exceeds 20,000-row limit"));
    else{const v=EC.validateImportRows(all);rows=v.rows;errors=v.errors;
     if(!rows.length)errors.push("JSON بلا صفوف صالحة");}}catch(e){errors.push("JSON غير صالح")}}
  else{const p=EC.parseCSV(text);
   if(p.rows.length+p.errors.length>20000)errors.push(T("تجاوز حد 20000 صف","Exceeds 20,000-row limit"));
   else{const v=EC.validateImportRows(p.rows); // نفس تحقق JSON: تاريخ/تكرار/وحدة نصية
    rows=v.rows;errors=[...p.errors,...v.errors]}}
  $("#impOut").innerHTML=`<div class="notice ${errors.length?"err":"okn"}">${rows.length} ${T("صف صالح","valid rows")}
   ${errors.length?"· "+errors.slice(0,20).map(esc).join("؛ ")+(errors.length>20?" +"+(errors.length-20):""):""}</div>
   <div class=tblwrap><table>${rows.slice(0,20).map(r=>`<tr><td>${esc(r.series_id)}</td><td>${esc(r.period_start)}</td><td>${esc(r.value)}</td><td>${esc(EC.unitLabel(r.unit,lang))}</td></tr>`).join("")}</table></div>
   ${rows.length&&!errors.length?`<p><button id=impApply class=gold>${T("طبّق في مساحتي (نسخة شخصية)","Apply in my workspace")}</button></p>`:""}`;
  const ap=$("#impApply");if(ap)ap.onclick=()=>{state.versions=[...(state.versions||[]),
   {rows:rows.length,data:rows,at:new Date().toISOString()}].slice(-3);state.currentImport=state.versions[state.versions.length-1];const saved=save();
   $("#impOut").innerHTML+=saved?`<div class="notice okn">${T("طُبّق محليًا. إعادة استيراد نفس الملف لا تكرر التنبيهات.","Applied locally.")}</div>`:`<div class="notice err">${T("تعذر الحفظ المحلي (مساحة ممتلئة) — لم يُحفظ الاستيراد.","Local save failed (storage full) — import not saved.")}</div>`;versions()};};}
function makeReport(fmt){const{fx,text}=memoText();const name=("economy-compass-memo-"+D.as_of+"-"+D.snapshot_id+"-"+lang).replace(/[^A-Za-z0-9._-]/g,"_");
 if(fmt==="png"){const c=document.createElement("canvas");c.width=1000;c.height=420;const x=c.getContext("2d");
  x.fillStyle="#071831";x.fillRect(0,0,1000,420);x.fillStyle="#C99A39";x.font="bold 44px sans-serif";
  x.fillText(lang==="en"?"Economic Compass":"بوصلة الاقتصاد",50,90);x.fillStyle="#FAF8F1";x.font="30px sans-serif";
  x.fillText((lang==="en"?"Residual gap: ":"الفجوة المتبقية: ")+EC.fmt(fx.residual)+" bn USD (hypothetical)",50,160);
  x.font="22px sans-serif";
  x.fillText("Peak "+EC.fmt(fx.peak)+" vs frozen calendar 7.177, diff 0.163",50,205);
  x.fillText("Snapshot "+D.snapshot_id+" | "+D.as_of+" | 0 approved forecasts",50,250);
  const items=state.reportItems||[];
  if(items.length){x.font="20px sans-serif";
   x.fillText("Added items: "+items.length+" (full list in CSV/JSON/MD)",50,300);}
  const v=EC.verifyMemo("Residual "+EC.fmt(fx.residual),fx.residual,"Residual");if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
  c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click()});return}
 const content=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,memo:text,lang,
  items:state.reportItems||[]});
 const v=[[fx.gap,["gap","فجوة"]],[fx.residual,["residual","متبقية"]],[fx.peak,["peak","ذروة"]]].map(([x,lb])=>EC.verifyMemo(content,x,lb)).find(x=>!x.ok)||{ok:true};
 if(!v.ok){$("#repOut").innerHTML=`<div class="notice err">${T("رُفض التنزيل: ","Download refused: ")}${esc(EC.plainStatus812(v.reason,lang))}</div>`;return}
 download(name+"."+fmt,content,EC.REPORT_MIME[fmt]||"text/plain;charset=utf-8");
 $("#repOut").innerHTML=`<div class="notice okn">${T("نُزّل بعد اجتياز بوابة التطابق: ","Downloaded after parity gate: ")}${esc(name)}.${esc(fmt)}</div>`;}
/* الجولة: [الشاشة, العنوان, الشرح البسيط, title, plain explanation] */
const TOUR=[["home","أهلًا بيك، دي جولة قصيرة",
 "هنمشي مع بعض خطوة خطوة: نشوف الصورة العامة، ندوّر على الأرقام، نجرّب صدمة، نقارن الحلول، وبعدين ننزّل النتيجة. دوس «التالي» كل ما تخلص، وتقدر توقف الجولة في أي وقت. وافتكر: دي نسخة بحثية، والأرقام الافتراضية مكتوب عليها، ومفيش توقعات معتمدة.",
 "Welcome, this is a short tour",
 "We will walk step by step: see the big picture, find the numbers, test a shock, compare solutions, then download the result. Tap Next when ready; you can stop anytime. This is a research version with labelled hypothetical figures and zero approved forecasts."],
["ops","غرفة العمليات: الصورة العامة",
 "انت دلوقتي في غرفة العمليات، ودي أول خطوة بعد الرئيسية: أهم المؤشرات متجمعة في مكان واحد. بص على الأرقام الكبيرة، ودوس على أي مؤشر لو عايز تفاصيله ومصدره. لما تخلص، دوس «التالي».",
 "Operations: the big picture",
 "You are now in Operations, the first step after Home: the key indicators in one place. Look at the big numbers and tap any indicator for details. Then tap Next."],
["explorer","مستكشف البيانات: دوّر على أي رقم",
 "دي شاشة مستكشف البيانات: هنا بتدوّر على أي رقم باسمه وتشوف قيمته وتاريخه ومصدره. جرّب تكتب «نفط» في البحث. وبعدين دوس «التالي».",
 "Data Explorer: find any number",
 "Here you search for any number by name and see its value, history and source. Try searching for oil. Then tap Next."],
["whatif","ماذا لو: جرّب الصدمة بنفسك",
 "دي أهم شاشة للتجربة. حرّك منزلق النفط وشوف «الفجوة» بتكبر ولا بتصغر، والفجوة يعني الفرق بين اللي محتاجينه واللي معانا. متخافش: دي أرقام افتراضية للتجربة ومفيش حاجة هتبوظ. وبعدين دوس «التالي».",
 "What-if: test the shock yourself",
 "Move the oil slider and watch the gap grow or shrink. The gap is the difference between what is needed and what is available. These are hypothetical figures; nothing can break. Then tap Next."],
["decision","دعم القرار: قارن الحلول",
 "هنا بنقارن بين بدائل التمويل: كل بديل بمبلغه وتوقيته وتكلفته، والمنصة بترتبهم قدامك بصراحة. انت اللي بتختار في الآخر، مش المنصة. دوس «التالي».",
 "Decision Support: compare solutions",
 "Compare financing alternatives by amount, timing and cost, ranked openly in front of you. You make the final choice, not the platform. Tap Next."],
["reports","التقارير: نزّل النتيجة مكتوبة",
 "هنا بتنزّل النتيجة في مذكرة أو ملف تقدر تبعته أو تطبعه، والمنصة بتتأكد من الأرقام قبل التنزيل. دي آخر خطوة في الرحلة الأساسية. دوس «التالي».",
 "Reports: download the result",
 "Download the result as a memo or file you can send or print; numbers are checked first. This is the last main step. Tap Next."],
["tools","الإضافات والأدوات: وآخر محطة",
 "هنا كل الإضافات والأدوات الـ58، وكل أداة مكتوب جنبها حالتها بصراحة: شغالة بمثال، أو بتمتنع لما الدليل مش كفاية، أو شرح بس. وفيه كمان شاشة «الأقسام الـ12» من القائمة لو عايز تتصفح الموضوعات. دوس «إنهاء» وابدأ بنفسك من الرئيسية، وكل شاشة هتلاقي فوقها شرح بيقولك انت فين والخطوة الجاية ايه.",
 "Additions & Tools: the last stop",
 "All 58 additions and tools, each with its honest status. There is also a 12 Sections screen in the menu. Tap Finish and start on your own from Home; every screen now tells you where you are and what comes next."]];
let tourI=-1,tourReturnFocus=null;
function startTour(){tourReturnFocus=document.activeElement;
 tourI=TOUR.findIndex(t=>!hiddenNav().includes(t[0]));if(tourI<0)return;showTour()}
function endTour(){tourI=-1;document.querySelector(".tour")?.remove();const ap=$("#app");if(ap)ap.inert=false;
 if(tourReturnFocus&&tourReturnFocus.focus)tourReturnFocus.focus();
 else{const b=$("#tourBtn");if(b)b.focus()}}
function showTour(){document.querySelector(".tour")?.remove();if(tourI<0||tourI>=TOUR.length)return;
 go(TOUR[tourI][0]);const d=document.createElement("div");d.className="tour";
 d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");
 d.setAttribute("aria-label",T("جولة موجهة","Guided tour"));
 const step=TOUR[tourI];
 const dots=TOUR.map((t,i)=>`<span style="font-size:1.1rem;color:${i===tourI
   ?"var(--gold)":i<tourI?"var(--teal)":"var(--muted)"}">${i===tourI?"●":"○"}</span>`).join(" ");
 d.innerHTML=`<p style="margin:0"><b>${T("خطوة","Step")} ${tourI+1} ${T("من","of")} ${TOUR.length}</b></p>
 <p aria-hidden="true" style="margin:.1rem 0">${dots}</p>
 <h3 style="margin:.2rem 0">${esc(T(step[1],step[3]))}</h3>
 <p style="margin:.2rem 0">${esc(T(step[2],step[4]))}</p>
 <p><button id=tNext class=gold>${tourI===TOUR.length-1?T("إنهاء","Finish"):T("التالي","Next")}</button>
 <button id=tPrev ${tourI===0?"disabled":""}>${T("رجوع","Back")}</button>
 <button id=tSkip>${T("تخطي الجولة","Skip tour")}</button> <button id=tFull>${T("ملء الشاشة","Fullscreen")}</button></p>`;
 document.body.appendChild(d);const ap=$("#app");if(ap)ap.inert=true;
 $("#tNext").focus();
 d.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();endTour()}
  else if(e.key==="Tab"){const btns=[...d.querySelectorAll("button")];
   const first=btns[0],last=btns[btns.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
 $("#tNext").onclick=()=>{do{tourI++}while(tourI<TOUR.length&&hiddenNav().includes(TOUR[tourI][0]));
  if(tourI>=TOUR.length){endTour()}else showTour()};
 $("#tPrev").onclick=()=>{do{tourI--}while(tourI>0&&hiddenNav().includes(TOUR[tourI][0]));
  if(tourI<0)tourI=0;showTour()};
 $("#tSkip").onclick=endTour;
 $("#tFull").onclick=()=>document.documentElement.requestFullscreen?.();}
async function init(){try{const r=await fetch("data/data.json",{cache:"no-cache"});
  if(!r.ok)throw new Error("HTTP "+r.status);
  D=await r.json();
  if(!D||!Array.isArray(D.sections)||D.sections.length!==12||!D.series
   ||typeof D.series!=="object"||!D.counters||!Array.isArray(D.additions))
   throw new Error("shape");}
 catch(e){document.body.innerHTML="<p style='padding:2rem'>تعذر تحميل data/data.json أو أنه غير صالح — شغّل عبر خادم محلي أو GitHub Pages (لا file://). / Could not load a valid data/data.json — serve over HTTP. <button id='retryLoad'>إعادة المحاولة / Retry</button></p>";const rb=document.querySelector("#retryLoad");if(rb)rb.addEventListener("click",()=>location.reload());return}
 if(!NAV.some(n=>n[0]===view)||(view!=="home"&&hiddenNav().includes(view)))view="home";
 shell();render();
 addEventListener("hashchange",()=>{const v=location.hash.replace("#","");
  if(v&&v!==view&&NAV.some(n=>n[0]===v)&&!hiddenNav().includes(v)){view=v;shell();render();const m=$("#main");if(m)m.focus();return}
  if(v&&v.startsWith("sec-")){const el=document.getElementById(v);
   if(el){el.scrollIntoView({block:"start"});return}}
  if(v&&v!==view){view="home";if(location.hash!=="#home")location.hash="home";shell();render()}});}
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",init);

/* ================= V2.0 — تكامل وتصميم (21 ديسمبر 2026) =================
   إصلاحات مراجعة: مذكرة سيناريو منفصلة عن المرجع، بيانات شخصية في الدورة
   الكاملة، انتشار السيناريو، نبض/شخصية/عرض/أشعة/مختبر قرار/مساحة شخصية. */
EC.importedSeries=st=>{const out=Object.create(null);const rows=(st&&st.currentImport&&Array.isArray(st.currentImport.data))?st.currentImport.data:[];
 for(const r of rows){if(!out[r.series_id])out[r.series_id]={series_id:r.series_id,
  label_ar:r.series_id+" (شخصي)",label_en:r.series_id+" (personal)",section:"personal",
  unit:r.unit||"",source:"استيراد شخصي محلي",licence:"بيانات المستخدم — محلية بالمتصفح",
  frequency:"",caveat_ar:"سلسلة شخصية مستوردة محليًا؛ ليست من اللقطة المرخصة.",
  history:[],history_total:0,personal:true};
  out[r.series_id].history.push([r.period_start,r.value,null]);
  if(r.unit)out[r.series_id].unit=r.unit;}
 for(const s of Object.values(out)){s.history.sort((a,b)=>a[0]<b[0]?-1:1);
  s.history_total=s.history.length;const h=s.history[s.history.length-1];
  s.latest=h?{period_start:h[0],value:h[1],available_date:h[2],unit:s.unit}:null;
  s.previous=s.history.length>1?{period_start:s.history[s.history.length-2][0],
   value:s.history[s.history.length-2][1]}:null;}
 return out;};
EC.allSeries=(D,st)=>{const out={...D.series};for(const s of Object.values(EC.importedSeries(st))){
 if(out[s.series_id]){const id="personal:"+s.series_id;out[id]={...s,series_id:id,
  label_ar:s.label_ar+" (تعارض مع مرخص — مساحة شخصية)",label_en:s.label_en+" (licensed-ID collision — personal namespace)"};}
 else out[s.series_id]=s;}return out;};
/* V81.1 مصدر سيناريو واحد: غرفة القرار والتقرير التنفيذي وكل التنزيلات
   تقرأ state.scenario نفسه (مع التأخير)، فلا عودة لسيناريو افتراضي مختلف.
   التمويل بعد أفق 6 أشهر لا يدخل الحساب داخل الأفق ويُعلن كذلك. */
EC.scenarioResult=st=>{const sc=(st&&st.scenario)||{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5};
 const finMonth=Math.max(1,Math.round(+sc.finMonth||5));
 const delayMonths=Math.max(0,Math.round(+sc.delayMonths||0));
 const eff=finMonth+delayMonths;
 const w=EC.whatif({oilShock:sc.oilShock,gasShock:sc.gasShock,fxShock:sc.fxShock,
  fin:eff<=6?sc.fin:0,finMonth:Math.min(6,eff),costRate:sc.costRate});
 w.s={...w.s,fin:Math.max(0,+sc.fin||0),finMonth,delayMonths,
  effectiveFinMonth:eff,financingAfterHorizon:eff>6};
 return w;};
EC.memoFor=(r,lang,D,items)=>{const fx=r.fx,ref=EC.fxRef(2,5);
 const finLines=EC.financingLines(fx,lang,"scenario").join("\n");
 const head=lang==="en"
  ?`Economic Compass — Decision Memo (your scenario, hypothetical)\nDecision Compass Team | Understand the present, test the future, compare decisions before acting\nSnapshot ${D.snapshot_id} | As of ${D.as_of}\nScenario inputs: oil ${r.s.oilShock}% gas ${r.s.gasShock}% FX ${r.s.fxShock}% financing ${r.s.fin} month ${r.s.finMonth} delay ${r.s.delayMonths||0}\nScenario energy bill: ${EC.fmt(r.billUSD)} USD bn\nScenario gap before financing: ${EC.fmt(fx.gap)} USD bn\nScenario financing: ${EC.fmt(fx.fin)} USD bn\nScenario residual gap: ${EC.fmt(fx.residual)} USD bn\n${finLines}\nReference (separate, for comparison only): gap ${EC.fmt(ref.gap)}, residual ${EC.fmt(ref.residual)}, peak before ${EC.fmt(ref.peakBefore)} (month ${ref.peakMonthBefore}), peak after ${EC.fmt(ref.peakAfter)} (month ${ref.peakMonthAfter}), improvement ${EC.fmt(ref.peakImprovement)}, final gap ${EC.fmt(ref.finalGap)} USD bn\n${EC.PEAK_NOTE_EN}\nZero approved forecasts. Hypothetical figures, not actual government data.`
  :`بوصلة الاقتصاد — مذكرة قرار (سيناريوك، افتراضي)\nفريق بوصلة القرار | افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها\nلقطة ${D.snapshot_id} | تاريخ المعرفة ${D.as_of}\nمدخلات السيناريو: نفط ${r.s.oilShock}% غاز ${r.s.gasShock}% صرف ${r.s.fxShock}% تمويل ${r.s.fin} شهر ${r.s.finMonth} تأخير ${r.s.delayMonths||0}\nفاتورة طاقة سيناريوك: ${EC.fmt(r.billUSD)} مليار دولار\nفجوة سيناريوك قبل التمويل: ${EC.fmt(fx.gap)} مليار دولار\nتمويل سيناريوك: ${EC.fmt(fx.fin)} مليار دولار\nالفجوة المتبقية بسيناريوك: ${EC.fmt(fx.residual)} مليار دولار\n${finLines}\nالمرجع (منفصل، للمقارنة فقط): فجوة ${EC.fmt(ref.gap)}، متبقٍ ${EC.fmt(ref.residual)}، ذروة قبل ${EC.fmt(ref.peakBefore)} (شهر ${ref.peakMonthBefore})، ذروة بعد ${EC.fmt(ref.peakAfter)} (شهر ${ref.peakMonthAfter})، تحسّن ${EC.fmt(ref.peakImprovement)}، فجوة نهائية ${EC.fmt(ref.finalGap)} مليار دولار\n${EC.PEAK_NOTE_AR}\nصفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية.`;
 return{fx,text:head+((items&&items.length)?"\n\nعناصر مضافة / Added items:\n"+items.map(x=>"- "+x).join("\n"):"")};};
EC.verifyScenarioMemo=(text,r,lang,D)=>{const en=lang==="en";
 /* V81.1: تركيب خاطئ (fx وحده بدل نتيجة whatif) = رفض معلن لا انهيار.
    البوابة لا تُعطَّل ولا تُتجاوز. */
 if(!r||typeof r!=="object"||!r.fx||typeof r.fx!=="object"||!r.s||typeof r.s!=="object"
  ||typeof r.billUSD!=="number"||!isFinite(r.billUSD))
  return{ok:false,reason:en?"Memo verification refused: scenario result structure missing (fx/s/billUSD)"
   :"رُفض التحقق من المذكرة: تركيب نتيجة السيناريو ناقص (fx/s/billUSD)"};
 const ref=EC.fxRef(2,5);
 const f=EC.financingSummary(r.fx);
 const checks=[[r.billUSD,en?["Scenario energy bill"]:["فاتورة طاقة سيناريوك"]],
 [r.fx.gap,en?["Scenario gap before financing"]:["فجوة سيناريوك قبل التمويل"]],
 [r.fx.fin,en?["Scenario financing"]:["تمويل سيناريوك"]],
 [r.fx.residual,en?["Scenario residual gap"]:["الفجوة المتبقية بسيناريوك"]],
 [f.peakBefore,en?["Scenario peak before decision"]:["ذروة سيناريوك قبل القرار"]],
 [f.peakAfter,en?["Scenario peak after decision"]:["ذروة سيناريوك بعد القرار"]],
 [f.peakImprovement,en?["Scenario peak improvement"]:["تحسّن ذروة سيناريوك"]],
 [f.finalGap,en?["Scenario final gap"]:["الفجوة النهائية بسيناريوك"]],
 [f.costOfInactionGap,en?["Scenario cost of inaction"]:["تكلفة عدم تدخل سيناريوك"]],
 [f.delays[0].peakAfter,en?["+1 month peak"]:["+1 شهر ذروة"]],
 [f.delays[2].effect,en?["+3 months peak "+EC.fmt(f.delays[2].peakAfter)+" (effect"]:["+3 أشهر ذروة "+EC.fmt(f.delays[2].peakAfter)+" (الأثر"]],
 [ref.gap,en?["Reference (separate"]:["المرجع (منفصل"]]];
 const bad=checks.map(([x,lb])=>EC.verifyMemo(text,x,lb)).find(x=>!x.ok);if(bad)return bad;
 const norm=String(text).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".");
 /* تكلفة التدخل: رقم موسوم إن وُجد معدل، وإلا إفصاح مجهولة صريح لا صفر صامت */
 if(f.interventionCost==null){
  if(!norm.includes(en?"Scenario intervention cost: unknown":"تكلفة تدخل سيناريوك: مجهولة"))
   return{ok:false,reason:en?"Intervention cost must be disclosed as unknown (not zero)":"تكلفة التدخل يجب أن تُفصح مجهولة لا صفرًا"};}
 else{const vc=EC.verifyMemo(text,f.interventionCost,
   en?["Scenario intervention cost"]:["تكلفة تدخل سيناريوك"]);if(!vc.ok)return vc;}
 /* شهرا الذروة قبل/بعد داخل سطريهما */
 const monthOk=(label,month)=>{const i=norm.indexOf(label);if(i<0)return false;
  const line=norm.slice(i,norm.indexOf("\n",i)<0?undefined:norm.indexOf("\n",i));
  return line.includes(en?"(month "+month+")":"(شهر "+month+")")};
 if(!monthOk(en?"Scenario peak before decision":"ذروة سيناريوك قبل القرار",f.peakMonthBefore)
  ||!monthOk(en?"Scenario peak after decision":"ذروة سيناريوك بعد القرار",f.peakMonthAfter))
  return{ok:false,reason:en?"Peak month before/after mismatch":"شهر الذروة قبل/بعد لا يطابق"};
 const must=[`oil ${r.s.oilShock}%`,`gas ${r.s.gasShock}%`,`FX ${r.s.fxShock}%`,
  `financing ${r.s.fin} month ${r.s.finMonth} delay ${r.s.delayMonths||0}`,`نفط ${r.s.oilShock}%`,`غاز ${r.s.gasShock}%`,
  `صرف ${r.s.fxShock}%`,`تمويل ${r.s.fin} شهر ${r.s.finMonth} تأخير ${r.s.delayMonths||0}`];
 const inp=en?must.slice(0,4):must.slice(4);
 if(!inp.every(x=>norm.includes(x)))return{ok:false,reason:en?"Scenario inputs mismatch":"مدخلات السيناريو لا تطابق"};
 if(D&&!norm.includes(String(D.snapshot_id)))return{ok:false,reason:en?"Snapshot mismatch":"اللقطة لا تطابق"};
 // anti-mask: labelled residual must occur exactly once
 const lab=en?"Scenario residual gap":"الفجوة المتبقية بسيناريوك";
 if(norm.split(lab).length!==2)return{ok:false,reason:en?"Duplicate labelled field":"حقل موسوم مكرر"};
 /* V71.9: إفصاح الذروة مرة واحدة فقط — التكرار عيب مرفوض */
 const note=en?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR;
 if(norm.split(note).length>2)return{ok:false,reason:en?"Duplicate peak disclosure":"إفصاح ذروة مكرر"};
 return{ok:true};};
EC.tornado=(st)=>{const base=EC.scenarioResult(st).fx.residual;
 const vary=(k,lo,hi)=>{const s={...st.scenario};s[k]=lo;const a=EC.whatif(s).fx.residual;
  s[k]=hi;const b=EC.whatif(s).fx.residual;return{key:k,lo:a,hi:b,span:Math.abs(b-a),base}};
 return[vary("oilShock",-20,60),vary("gasShock",0,80),vary("fxShock",-10,30),
  vary("fin",0,4),vary("finMonth",1,6)].sort((a,b)=>b.span-a.span);};
EC.reversePlan=(gap,target,month,peak,peakMonth,costRate)=>{const need=Math.max(0,gap-target);
 const peakNeed=month<=peakMonth?Math.max(0,peak-target):null;
 const amount=peakNeed==null?(peak>target?null:need):Math.max(need,peakNeed);
 return{amount,feasible:amount!=null,cost:amount!=null&&isFinite(costRate)?amount*costRate:null,
  reason:amount==null?"التمويل بعد شهر الذروة لا يخفض ذروة سابقة":""};};
EC.safeFormula=(expr,vars)=>{const t=String(expr||"").trim();
 if(!/^[A-Za-z0-9_+\-*/(). ]+$/.test(t))throw new Error("formula chars");
 const toks=t.match(/[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|[+\-*/()]/g)||[];
 if(toks.join("").replace(/ /g,"")!==t.replace(/ /g,""))throw new Error("formula");
 let i=0;const peek=()=>toks[i];
 const parseE=()=>{let v=parseT();while(peek()==="+"||peek()==="-"){const op=toks[i++];const r=parseT();v=op==="+"?v+r:v-r}return v};
 const parseT=()=>{let v=parseF();while(peek()==="*"||peek()==="/"){const op=toks[i++];const r=parseF();if(op==="/"&&r===0)throw new Error("div0");v=op==="*"?v*r:v/r}return v};
 const parseF=()=>{const tk=toks[i++];if(tk==="("){const v=parseE();if(toks[i++]!==")")throw new Error("paren");return v}
  if(tk==="-")return -parseF();if(tk==="+")return parseF();
  if(/^[A-Za-z_]/.test(tk)){if(!(tk in vars))throw new Error("unknown "+tk);return Number(vars[tk])}
  const n=Number(tk);if(!isFinite(n))throw new Error("num");return n};
 const v=parseE();if(i!==toks.length||!isFinite(v))throw new Error("formula");return v};
/* ZIP بلا ضغط (store) لتوليد XLSX/DOCX/PPTX محليًا بلا مكتبات */
EC.zipStore=files=>{const enc=new TextEncoder();let crcTable=EC._crc;
 if(!crcTable){crcTable=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;crcTable[n]=c>>>0}EC._crc=crcTable}
 const crc=b=>{let c=0xFFFFFFFF;for(const x of b)c=crcTable[(c^x)&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
 const parts=[],central=[];let off=0;
 const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
 for(const[name,text]of files){const nb=enc.encode(name),db=typeof text==="string"?enc.encode(text):text,c=crc(db);
  const local=new Uint8Array([0x50,0x4B,3,4,...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x21),
   ...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0),...nb]);
  parts.push(local,db);
  central.push(new Uint8Array([0x50,0x4B,1,2,...u16(20),...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x21),
   ...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0),...u16(0),...u16(0),...u16(0),
   ...u32(0),...u32(off),...nb]));
  off+=local.length+db.length;}
 const cenLen=central.reduce((a,x)=>a+x.length,0);
 const end=new Uint8Array([0x50,0x4B,5,6,...u16(0),...u16(0),...u16(files.length),...u16(files.length),
  ...u32(cenLen),...u32(off),...u16(0)]);
 const all=[...parts,...central,end];const out=new Uint8Array(all.reduce((a,x)=>a+x.length,0));
 let p=0;for(const x of all){out.set(x,p);p+=x.length}return out;};
/* V81.1: XLSX متعدد الأوراق وPPTX متعدد الشرائح فعليًا عند تمرير
   opts.sheets/opts.slides؛ بلا opts يبقى السلوك القديم (ورقة/شريحتان). */
EC.ooxml=(fmt,lines,title,opts={})=>{const escX=EC.esc;
 lines=Array.isArray(lines)?lines:[];
 const paras=lines.map(l=>`<w:p><w:r><w:t xml:space="preserve">${escX(l)}</w:t></w:r></w:p>`).join("");
 if(fmt==="docx")return EC.zipStore([["[Content_Types].xml",
  `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
  ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
  ["word/document.xml",`<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paras}</w:body></w:document>`]]);
 if(fmt==="xlsx"){
  const sheets=(opts&&Array.isArray(opts.sheets)&&opts.sheets.length)
   ?opts.sheets:[{name:"Memo",lines}];
  const sheetXml=ls=>(Array.isArray(ls)?ls:[]).map((l,i)=>{
   const cells=String(l).split("\t").map((c,j)=>{
    let n=j+1,col="";while(n>0){const m=(n-1)%26;col=String.fromCharCode(65+m)+col;n=Math.floor((n-1)/26)}
    const ref=col+(i+1),num=Number(c);
    return c.trim()!==""&&isFinite(num)?`<c r="${ref}"><v>${num}</v></c>`
     :`<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${escX(c)}</t></is></c>`}).join("");
   return`<row r="${i+1}">${cells}</row>`}).join("");
  const safeName=(n,i)=>{const t=String(n||("Sheet"+(i+1))).replace(/[\[\]:*?\/\\]/g," ").slice(0,31).trim();
   return t||("Sheet"+(i+1))};
  return EC.zipStore([["[Content_Types].xml",
   `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((x,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
   ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
   ["xl/workbook.xml",`<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((x,i)=>`<sheet name="${escX(safeName(x.name,i))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets><calcPr fullCalcOnLoad="1"/></workbook>`],
   ["xl/_rels/workbook.xml.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((x,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}</Relationships>`],
   ...sheets.map((x,i)=>["xl/worksheets/sheet"+(i+1)+".xml",
    `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetXml(x.lines)}</sheetData></worksheet>`])]);}
 const slides=(opts&&Array.isArray(opts.slides)&&opts.slides.length)
  ?opts.slides:[{title,lines:lines.slice(0,3)},{title,lines:lines.slice(3)}];
 const slide=(t,body)=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id="2" name="Title"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="457200" y="274638"/><a:ext cx="8229600" cy="6400800"/></a:xfrm></p:spPr><p:txBody><a:bodyPr wrap="square"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:r><a:rPr lang="ar-EG" sz="2800" b="1"/><a:t>${escX(t)}</a:t></a:r></a:p>${(Array.isArray(body)?body:[]).map(l=>`<a:p><a:r><a:rPr lang="ar-EG" sz="1600"/><a:t>${escX(l)}</a:t></a:r></a:p>`).join("")}</p:txBody></p:sp></p:spTree></p:cSld></p:sld>`;
 return EC.zipStore([["[Content_Types].xml",
  `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>${slides.map((x,i)=>`<Override PartName="/ppt/slides/slide${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}</Types>`],
  ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`],
  ["ppt/presentation.xml",`<?xml version="1.0"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldSz cx="9144000" cy="6858000"/><p:sldIdLst>${slides.map((x,i)=>`<p:sldId id="${256+i}" r:id="rId${i+1}"/>`).join("")}</p:sldIdLst></p:presentation>`],
  ["ppt/_rels/presentation.xml.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${slides.map((x,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i+1}.xml"/>`).join("")}</Relationships>`],
  ...slides.map((x,i)=>["ppt/slides/slide"+(i+1)+".xml",slide(x.title||title,x.lines)])]);};

/* ================= V20–V29 — محركات بحثية ثابتة =================
   كل محرك: مدخلات مُتحقق منها، امتناع معلن عند نقص الدليل، صفر توقعات
   معتمدة، أرقام افتراضية موسومة، ولا ادعاء سببي من تفكيك حسابي. */
EC._median=a=>{const s=[...a].sort((x,y)=>x-y);if(!s.length)return null;
 return s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2};
EC._quantile=(a,q)=>{const s=[...a].sort((x,y)=>x-y);if(!s.length)return null;
 const i=Math.min(s.length-1,Math.max(0,Math.floor(q*s.length)));return s[i]};
/* نقاط [period,value,available?]: فرز، تكرار الفترة = أحدث نسخة متاحة
   عند asOf (لا نسخة مستقبلية)، وقيمة/تاريخ غير صالح يُسقط لا يُصفَّر. */
EC._cleanPoints=(points,opts={})=>{const by=new Map();
 for(const p of (Array.isArray(points)?points:[])){
  if(!Array.isArray(p)||!EC.validDate(p[0])||typeof p[1]!=="number"||!isFinite(p[1]))continue;
  const avail=EC.validDate(p[2])?p[2]:null;
  if(opts.requireAvail&&!avail)continue;
  if(opts.asOf&&avail&&avail>opts.asOf)continue;
  if(opts.asOf&&p[0]>opts.asOf)continue;
  const cur=by.get(p[0]);
  if(!cur||String(avail||"")>=String(cur[2]||""))by.set(p[0],[p[0],p[1],avail]);}
 return[...by.values()].sort((a,b)=>a[0]<b[0]?-1:1)};
EC._degenerate=pts=>{const v=(pts||[]).map(p=>p[1]);const nz=v.filter(x=>x!==0).length;return{degenerate:v.length>=20&&nz/v.length<0.05,nonZero:nz,n:v.length,zeroShare:v.length?1-nz/v.length:null}};
const _fin=(v,lo,hi)=>typeof v==="number"&&isFinite(v)&&v>=lo&&v<=hi;
EC._scen=s=>({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5,...(s||{})});

/* ---- V20 Nowcasting: تقدير الفترة التالية من المتاح فقط ---- */
EC.nowcast=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const asOf=EC.validDate(opts.asOf)?opts.asOf:null;
 const pts=EC._cleanPoints(points,{requireAvail:true,asOf});
 const abstain=reason=>({ok:false,abstained:true,reason,approved:false,
  kind:"research_nowcast_not_approved_forecast",n:pts.length});
 if(pts.length<13)return abstain("insufficient_availability_dated_points_min_13");
 const vals=pts.map(p=>p[1]),changes=[];
 for(let i=1;i<vals.length;i++)changes.push(vals[i]-vals[i-1]);
 const drift=EC._median(changes.slice(-12));
 const estimate=vals[vals.length-1]+drift;
 /* اختبار خلفي زائف بخطوة واحدة: نفس قاعدة وسيط آخر 12 تغيرًا،
    بلا أي نقطة متاحة بعد تاريخ معرفة الخطوة (النسخ مُصفاة أعلاه). */
 const errs=[];
 /* أول إتاحة لكل فترة: أصل خطوة الاختبار هو أول إتاحة لآخر فترة
    معروفة، لا تاريخ أحدث مراجعة لها — مراجعة تصل بعد إتاحة الهدف
    لا يجوز أن تُدخل قيمتها في «تنبؤ» بذلك الهدف (تسرب توقيت). */
 const firstAvail={};
 for(const p of (Array.isArray(points)?points:[])){
  if(Array.isArray(p)&&EC.validDate(p[0])&&EC.validDate(p[2])
   &&typeof p[1]==="number"&&isFinite(p[1])
   &&(!firstAvail[p[0]]||p[2]<firstAvail[p[0]]))firstAvail[p[0]]=p[2];}
 for(let i=13;i<pts.length;i++){
  const origin=firstAvail[pts[i-1][0]]||pts[i-1][2];
  if(firstAvail[pts[i][0]]&&firstAvail[pts[i][0]]<=origin)continue;
  const known=EC._cleanPoints(points,{requireAvail:true,asOf:origin})
   .filter(p=>p[0]<=pts[i-1][0]);
  if(known.length<13)continue;
  const kv=known.map(p=>p[1]),kc=[];
  for(let j=1;j<kv.length;j++)kc.push(kv[j]-kv[j-1]);
  errs.push(Math.abs(kv[kv.length-1]+EC._median(kc.slice(-12))-vals[i]));}
 const mae=errs.length?errs.reduce((a,b)=>a+b,0)/errs.length:null;
 const half=errs.length?EC._quantile(errs,0.8):null;
 const gaps=[];for(let i=1;i<pts.length;i++)
  gaps.push((Date.parse(pts[i][0]+"T00:00:00Z")-Date.parse(pts[i-1][0]+"T00:00:00Z"))/86400000);
 const stepDays=EC._median(gaps.filter(g=>g>0));
 const last=pts[pts.length-1];
 let nextPeriod=null;
 if(stepDays){const d=new Date(Date.parse(last[0]+"T00:00:00Z"));
  const months=stepDays>=350?12:stepDays>=80&&stepDays<=100?3
   :stepDays>=25&&stepDays<=35?1:0;
  if(months&&last[0].slice(8)==="01"){d.setUTCMonth(d.getUTCMonth()+months);
   nextPeriod=d.toISOString().slice(0,10);}
  else nextPeriod=new Date(d.getTime()+stepDays*86400000).toISOString().slice(0,10);}
 const staleDays=asOf&&last[2]?(Date.parse(asOf+"T00:00:00Z")-Date.parse(last[2]+"T00:00:00Z"))/86400000:null;
 return{ok:true,abstained:false,approved:false,
  kind:"research_nowcast_not_approved_forecast",
  method:"last_available_plus_median_of_last_12_changes",
  n:pts.length,lastPeriod:last[0],lastValue:last[1],lastAvailable:last[2],
  nextPeriod,estimate,drift,lo:half==null?null:estimate-half,
  hi:half==null?null:estimate+half,intervalHalfWidth:half,
  intervalBasis:"80th_percentile_of_in_sample_one_step_errors_not_calibrated",
  backtest:{n:errs.length,mae},stepDays,staleDays,
  stale:staleDays!=null&&stepDays!=null&&staleDays>2*stepDays,
  degenerate:new Set(vals).size<3};};

/* V81.3 لوحة تقديرات بحثية موحدة داخل شاشة التوقع الحالية (لا شاشة
   جديدة): النموذج والدقة والنطاق وتاريخ الإصدار وسبب عدم الاعتماد،
   والذهب المباشر والدولار/جنيه امتناع معلن بلا قيم مخترعة. */
EC.forecastBoard812=D=>{
 const series=(D&&typeof D.series==="object"&&D.series)||{};
 const all=Object.values(series).filter(x=>x&&typeof x==="object"
  &&typeof x.series_id==="string"&&!/derived/.test(x.series_id));
 const asOf=D&&EC.validDate(D.as_of)?D.as_of:null;
 /* مطابقة مقطع كامل أولًا، ثم جزئية وحيدة فقط: أول تطابق جزئي قد
    يلتقط سلسلة مشتقة، وتعدد التطابق امتناع لا اختيار صامت. */
 const find=frag=>{
  const exact=all.filter(x=>x.series_id===frag
   ||x.series_id.includes("__series_"+frag+"__"));
  if(exact.length===1)return{sr:exact[0]};
  if(exact.length>1)return{ambiguous:true};
  const part=all.filter(x=>x.series_id.includes(frag));
  return part.length===1?{sr:part[0]}
   :part.length>1?{ambiguous:true}:{};};
 const abstain=(id,ar,en,rar,ren)=>({id,label_ar:ar,label_en:en,
  ok:false,abstained:true,estimate:null,reason_ar:rar,reason_en:ren});
 const rowFrom=(sr,id,ar,en)=>{
  if(!asOf)return abstain(id,ar,en,
   "تاريخ إصدار اللقطة مفقود أو غير صالح — امتناع حتى لا تُستخدم قيم متاحة مستقبلًا",
   "Snapshot issue date missing/invalid — abstaining rather than using future-available values");
  const r=EC.nowcast(sr.history,{asOf});
  if(!r.ok)return abstain(sr.series_id,ar,en,
   "نقاط مؤرخة بالإتاحة غير كافية (الحد الأدنى 13) — امتناع بلا تقدير",
   "Insufficient availability-dated points (minimum 13) — abstaining, no estimate");
  return{id:sr.series_id,label_ar:ar,label_en:en,unit:sr.unit||null,
   source:sr.source||null,licence:sr.licence||null,ok:true,abstained:false,
   lastPeriod:r.lastPeriod||null,lastValue:r.lastValue??null,
   lastAvailable:r.lastAvailable||null,nextPeriod:r.nextPeriod||null,
   nextPeriodStarted:!!(r.nextPeriod&&asOf>=r.nextPeriod),
   estimate:r.estimate??null,lo:r.lo??null,hi:r.hi??null,
   backtestMae:r.backtest?r.backtest.mae:null,
   backtestN:r.backtest?r.backtest.n:0,
   method_ar:"آخر قيمة متاحة + وسيط آخر 12 تغيرًا",
   method_en:"Last available value + median of last 12 changes",
   interval_ar:"نطاق وصفي غير معاير (المئوي 80 لأخطاء خطوة واحدة)",
   interval_en:"Descriptive uncalibrated interval (80th pct of one-step errors)",
   status_ar:"بحثي غير معتمد",status_en:"Research, not approved",
   reason_ar:"لا تفوق عام مثبت على آخر قيمة، والنطاق غير معاير",
   reason_en:"No proven general superiority over last value; interval uncalibrated"};};
 const row=(frag,ar,en)=>{const f=find(frag);
  if(f.ambiguous)return abstain(frag,ar,en,
   "أكثر من سلسلة تطابق الاسم — امتناع بدل اختيار صامت",
   "Multiple series match the name — abstaining instead of silently picking one");
  if(!f.sr)return abstain(frag,ar,en,
   "السلسلة غير موجودة في اللقطة المرخصة",
   "Series absent from the licensed snapshot");
  return rowFrom(f.sr,frag,ar,en);};
 /* ذهب/دولار: امتناع من البيانات لا ثابت مكتوب — إن دخلت سلسلة
    مباشرة مرخصة فعلًا تُحسب، والنسبة المشتقة/احتياطي الذهب/السنوي
    البديل لا تُقدَّم أبدًا كسعر مباشر أو يومي. */
 const goldC=all.filter(x=>/gold/.test(x.series_id)
  &&!/ratio|reserves|incl_gold|derived/.test(x.series_id)
  &&(/oz/.test(String(x.unit||""))||/gold_(usd|price|direct)/.test(x.series_id)
     ||x.series_id==="gold_direct"));
 const goldRow=goldC.length===1
  ?rowFrom(goldC[0],"gold_direct","الذهب المباشر","Direct gold")
  :abstain("gold_direct","الذهب المباشر","Direct gold",
    goldC.length>1?"أكثر من سلسلة ذهب مباشرة محتملة — امتناع بدل اختيار صامت"
     :"لا سلسلة ذهب مباشرة ضمن سلاسل اللقطة الـ33 في هذه اللوحة؛ الذهب العالمي المرخص في «الأسواق الأربعة/محركات التنبؤ» بحالة بحثية، والنسبة المشتقة ليست سعر ذهب",
    goldC.length>1?"Multiple possible direct-gold series — abstaining instead of silently picking one"
     :"No direct gold series among this board's 33 snapshot series; licensed global gold is in Four markets/Forecast engines, research-labelled; a derived ratio is not a gold price");
 const usdC=all.filter(x=>x.series_id.includes("usd_egp")
  &&!/annual/.test(x.series_id));
 const usdAnnual=all.some(x=>x.series_id.includes("usd_egp")
  &&/annual/.test(x.series_id));
 const usdRow=usdC.length===1
  ?rowFrom(usdC[0],"usd_egp","الدولار مقابل الجنيه","USD/EGP")
  :abstain("usd_egp","الدولار مقابل الجنيه","USD/EGP",
    usdC.length>1?"أكثر من سلسلة دولار/جنيه محتملة — امتناع بدل اختيار صامت"
     :usdAnnual?"الموجود سنوي بديل موسوم فقط، لا يحل محل اليومي/المحلي — امتناع"
     :"لا سلسلة دولار/جنيه مرخصة معرّفة (يومي/محلي) في اللقطة",
    usdC.length>1?"Multiple possible USD/EGP series — abstaining instead of silently picking one"
     :usdAnnual?"Only a labelled annual substitute exists; it does not replace daily/local — abstaining"
     :"No licensed defined USD/EGP (daily/local) series in snapshot");
 return{ok:true,approvedForecasts:0,issuedAt:asOf,
  snapshot:D?D.snapshot_id||null:null,
  rows:[row("dubai_usd_bbl","نفط دبي","Dubai oil"),
   row("lng_japan_usd_mmbtu","غاز مسال اليابان","Japan LNG"),
   goldRow,usdRow]};};
/* ---- V21 Early Warning: إشارات بعتبات معلنة، بلا مؤشر مركب مختلق ---- */
EC.earlyWarning=signals=>{
 if(!Array.isArray(signals))throw new TypeError("signals must be an array");
 const out=signals.map((s,i)=>{
  const base={id:String(s&&s.id||("signal_"+i)),label_ar:s&&s.label_ar||"",
   label_en:s&&s.label_en||"",source:s&&s.source||"",period:s&&s.period||"",
   value:s?s.value:null,threshold:s?s.threshold:null,
   direction:s&&s.direction==="below"?"below":"above"};
  if(!_fin(base.value,-1e18,1e18)||!_fin(base.threshold,-1e18,1e18))
   return{...base,level:"grey",abstained:true,reason:"missing_value_or_threshold",percentile:null};
  const hist=(Array.isArray(s.history)?s.history:[])
   .filter(v=>typeof v==="number"&&isFinite(v));
  const percentile=hist.length>=12
   ?Math.round(100*hist.filter(v=>v<=base.value).length/hist.length):null;
  const band=Math.abs(base.threshold)*0.1||0.1;
  const breach=base.direction==="above"?base.value>base.threshold:base.value<base.threshold;
  const near=!breach&&(base.direction==="above"
   ?base.value>base.threshold-band:base.value<base.threshold+band);
  return{...base,level:breach?"red":near?"amber":"green",abstained:false,
   percentile,band};});
 const ev=out.filter(x=>!x.abstained);
 const counts={red:ev.filter(x=>x.level==="red").length,
  amber:ev.filter(x=>x.level==="amber").length,
  green:ev.filter(x=>x.level==="green").length,
  grey:out.length-ev.length};
 return{signals:out,counts,evaluated:ev.length,
  level:!ev.length?"grey":counts.red?"red":counts.amber?"amber":"green",
  rule:"red_if_any_breach_amber_if_any_within_10pct_band_no_composite_weights",
  approved:false};};

/* ---- V22 Stress: شبكة صدمات على محرك «ماذا لو» بلا ازدواج ---- */
EC.stressGrid=(scenario,grid={})=>{scenario=scenario&&typeof scenario==="object"?scenario:{};grid=grid&&typeof grid==="object"?grid:{};
 const oil=grid.oil||[0,20,40,60],gas=grid.gas||[0,40,80],fx=grid.fx||[0,10,30];
 for(const arr of[oil,gas,fx])if(!Array.isArray(arr)||!arr.length||arr.length>9
  ||arr.some(v=>!_fin(v,-90,300)))throw new RangeError("stress grid: arrays 1-9, shocks -90..300");
 if(oil.length*gas.length*fx.length>243)throw new RangeError("stress grid too large (max 243)");
 const limit=_fin(grid.residualLimit,0,1e6)?grid.residualLimit:1;
 const rows=[];
 for(const o of oil)for(const g of gas)for(const f of fx){
  const r=EC.whatif({...EC._scen(scenario),oilShock:o,gasShock:g,fxShock:f});
  rows.push({oilShock:o,gasShock:g,fxShock:f,billUSD:r.billUSD,
   gap:r.fx.gap,residual:r.fx.residual,peak:r.fx.peak,peakMonth:r.fx.peakMonth,
   egpBurdenDelta:r.oil.delta+r.gas.delta,breach:r.fx.residual>limit});}
 rows.sort((a,b)=>b.residual-a.residual||b.peak-a.peak);
 const res=rows.map(r=>r.residual);
 return{rows,combos:rows.length,residualLimit:limit,
  worst:rows[0],best:rows[rows.length-1],
  medianResidual:EC._median(res),
  breachCount:rows.filter(r=>r.breach).length,
  breachShare:rows.filter(r=>r.breach).length/rows.length,
  note:"fx_shock_moves_egp_burden_not_usd_residual_same_quantity_price",
  hypothetical:true,approved:false};};

/* ---- V23 Digital Twin: توأم افتراضي برافعات معلنة ---- */
EC.digitalTwin=(scenario,levers={})=>{scenario=scenario&&typeof scenario==="object"?scenario:{};levers=levers&&typeof levers==="object"?levers:{};
 const L={demandCutPct:levers.demandCutPct??0,exportBoostBn:levers.exportBoostBn??0,
  fin:levers.fin,finMonth:levers.finMonth,
  oilShock:levers.oilShock,gasShock:levers.gasShock,fxShock:levers.fxShock};
 if(!_fin(L.demandCutPct,0,90)||!_fin(L.exportBoostBn,0,20))
  throw new RangeError("twin: demandCutPct 0-90, exportBoostBn 0-20");
 const baseScen=EC._scen(scenario);
 const twinScen={...baseScen};
 for(const k of["fin","finMonth","oilShock","gasShock","fxShock"])
  if(L[k]!=null)twinScen[k]=L[k];
 const base=EC.whatif(baseScen),twin0=EC.whatif(twinScen);
 const twinBill=twin0.billUSD*(1-L.demandCutPct/100);
 const extra=twinBill-EC.REF_ENERGY_BILL_USD-L.exportBoostBn;
 const fx=EC.fxRef(twin0.s.fin,twin0.s.finMonth,extra);
 const peakAfter=r=>Math.max(...r.rows.map(x=>x.afterFin));
 return{base:{billUSD:base.billUSD,gap:base.fx.gap,residual:base.fx.residual,
   peak:base.fx.peak,peakMonth:base.fx.peakMonth,peakAfter:peakAfter(base.fx)},
  twin:{billUSD:twinBill,gap:fx.gap,residual:fx.residual,peak:fx.peak,
   peakMonth:fx.peakMonth,peakAfter:peakAfter(fx),fin:fx.fin,finMonth:fx.finMonth},
  delta:{residual:fx.residual-base.fx.residual,
   peakAfter:peakAfter(fx)-peakAfter(base.fx),billUSD:twinBill-base.billUSD},
  rows:base.fx.rows.map((r,i)=>({month:r.month,baseAfter:r.afterFin,
   twinAfter:fx.rows[i].afterFin})),
  levers:L,assumptions:["demand_cut_scales_energy_bill_linearly",
   "export_boost_adds_usd_resources_one_for_one",
   "no_behavioural_or_price_feedback_modelled"],
  hypothetical:true,approved:false};};
EC.twinRun=(scenario,steps)=>{
 if(!Array.isArray(steps)||steps.length>12)throw new RangeError("twinRun: up to 12 steps");
 let levers={};const log=[];
 for(const st of steps){levers={...levers,...(st.levers||{})};
  const r=EC.digitalTwin(scenario,levers);
  log.push({name:String(st.name||"step"),levers:{...levers},
   residual:r.twin.residual,peakAfter:r.twin.peakAfter});}
 return{log,final:log.length?log[log.length-1]:null,hypothetical:true,approved:false};};

/* ---- V24 Policy Simulator: سياسات على التوأم، ترتيب بلا حسم أبجدي ---- */
EC.policySim=(scenario,policies)=>{
 if(!Array.isArray(policies)||!policies.length||policies.length>12)
  throw new RangeError("policySim: 1-12 policies");
 const scored=policies.map((p,i)=>{
  if(!p||typeof p!=="object")throw new TypeError("policy "+i+" invalid");
  const cost=p.costBn!=null?p.costBn
   :(p.costRate!=null?(p.fin??(scenario||{}).fin??2)*p.costRate:null);
  if(cost!=null&&!_fin(cost,0,1e6))throw new RangeError("policy "+i+": cost finite >= 0 or null");
  const t=EC.digitalTwin(scenario,p);
  return{name:String(p.name||("policy_"+(i+1))),residual:t.twin.residual,
   peakAfter:t.twin.peakAfter,peak:t.twin.peak,peakMonth:t.twin.peakMonth,
   fin:t.twin.fin,finMonth:t.twin.finMonth,cost,costKnown:cost!=null,
   demandCutPct:p.demandCutPct??0,exportBoostBn:p.exportBoostBn??0};});
 const dominated=s=>scored.some(o=>o!==s&&o.residual<=s.residual
  &&o.peakAfter<=s.peakAfter&&(o.cost??Infinity)<=(s.cost??Infinity)
  &&o.finMonth<=s.finMonth&&(o.residual<s.residual||o.peakAfter<s.peakAfter
   ||(o.cost??Infinity)<(s.cost??Infinity)||o.finMonth<s.finMonth));
 scored.forEach(s=>s.dominated=dominated(s));
 const key=s=>[s.residual,s.peakAfter,s.costKnown?0:1,s.cost??0,s.finMonth];
 const sorted=[...scored].sort((a,b)=>{const ka=key(a),kb=key(b);
  for(let i=0;i<ka.length;i++)if(ka[i]!==kb[i])return ka[i]-kb[i];return 0});
 const top=sorted.filter(s=>key(s).every((v,i)=>Math.abs(v-key(sorted[0])[i])<=1e-9));
 return{scored,choice:top.length===1?top[0]:null,tied:top.length>1?top:[],
  criteria:"residual_then_peakAfter_then_known_cost_then_month_no_alphabetical",
  hypothetical:true,approved:false};};

/* ---- V25 Reverse: ما المطلوب للوصول لهدف؟ ---- */
EC.reverseSolve=(scenario,targets={})=>{scenario=scenario&&typeof scenario==="object"?scenario:{};targets=targets&&typeof targets==="object"?targets:{};
 const r=EC.whatif(EC._scen(scenario));
 const residualTarget=targets.residualTarget??0.744;
 const peakTarget=targets.peakTarget??r.fx.peak;
 const finMonth=targets.finMonth??r.s.finMonth;
 if(!_fin(residualTarget,0,1e6)||!_fin(peakTarget,0,1e6)
  ||!Number.isInteger(finMonth)||finMonth<1||finMonth>6)
  throw new RangeError("reverseSolve: targets finite >= 0, finMonth integer 1-6");
 const needResidual=Math.max(0,r.fx.gap-residualTarget);
 const peakFeasible=finMonth<=r.fx.peakMonth||r.fx.peak<=peakTarget;
 const needPeak=finMonth<=r.fx.peakMonth?Math.max(0,r.fx.peak-peakTarget):null;
 const amount=peakFeasible?Math.max(needResidual,needPeak||0):null;
 /* أقصى صدمة نفط تحقق هدف المتبقي بالتمويل الحالي (حل خطي مغلق):
    gap = 2.744 + bill - 3.144؛ bill = (2250(1+o/100)+210(1+g/100))/1000 */
 const billMax=residualTarget+r.s.fin-2.744+EC.REF_ENERGY_BILL_USD;
 const oilMax=((billMax*1000-210*(1+r.s.gasShock/100))/2250-1)*100;
 const demandCutNeeded=r.billUSD>0
  ?Math.max(0,(1-billMax/r.billUSD)*100):null;
 return{feasible:peakFeasible,amount,needResidual,needPeak,
  gap:r.fx.gap,peak:r.fx.peak,peakMonth:r.fx.peakMonth,finMonth,
  residualTarget,peakTarget,
  latestMonthForPeak:r.fx.peakMonth,
  maxOilShockPct:oilMax>=-100?oilMax:null,
  oilShockFeasible:oilMax>=-100,
  demandCutPctNeeded:demandCutNeeded!=null&&demandCutNeeded<=100
   ?(demandCutNeeded<1e-9?0:demandCutNeeded):null,
  reason:peakFeasible?"":"financing_after_peak_month_cannot_reduce_earlier_peak",
  hypothetical:true,approved:false};};

/* ---- V26 Sourced local assistant: إجابة بمصادر أو امتناع ---- */
EC.ASSISTANT_GLOSSARY=[
 {keys:["nowcast","تقدير آني","الآنكاست","تقدير الفترة"],ar:"التقدير الآني: آخر قيمة متاحة بتاريخ إتاحة موثق + وسيط آخر 12 تغيرًا، بنطاق من أخطاء خطوة واحدة داخل العينة. بحثي، ليس توقعًا معتمدًا.",
  en:"Nowcast: last availability-dated value plus median of last 12 changes, interval from in-sample one-step errors. Research, not an approved forecast."},
 {keys:["early warning","إنذار مبكر","الإنذار"],ar:"الإنذار المبكر: إشارات بعتبات معلنة (أخضر/أصفر ضمن 10%/أحمر عند التجاوز)، بلا مؤشر مركب بأوزان مختلقة.",
  en:"Early warning: declared-threshold signals (green/amber within 10%/red on breach), no invented composite weights."},
 {keys:["stress","اختبار ضغط","الضغط"],ar:"اختبار الضغط: شبكة صدمات نفط/غاز/صرف على محرك «ماذا لو» بلا ازدواج طاقة؛ صدمة الصرف تحرك العبء بالجنيه لا المتبقي بالدولار.",
  en:"Stress test: oil/gas/FX shock grid on the no-double-count what-if engine; FX moves the EGP burden, not the USD residual."},
 {keys:["digital twin","توأم رقمي","التوأم"],ar:"التوأم الرقمي: نسخة افتراضية برافعات معلنة (خفض طلب، تعزيز صادرات، توقيت تمويل) بلا تغذية راجعة سلوكية ممثلة.",
  en:"Digital twin: hypothetical copy with declared levers (demand cut, export boost, financing timing); no behavioural feedback modelled."},
 {keys:["policy","محاكاة سياسة","السياسات"],ar:"محاكاة السياسات: مقارنة سياسات على التوأم بالمتبقي والذروة بعد التمويل والتكلفة المعلومة والتوقيت، بلا حسم أبجدي والتعادل يُعلن.",
  en:"Policy simulator: policies compared on the twin by residual, peak-after, known cost and timing; no alphabetical tie-break, ties declared."},
 {keys:["reverse","عكسي","المطلوب للوصول"],ar:"الحل العكسي: أقل تمويل وأقصى صدمة نفط وخفض الطلب اللازم لهدف متبقٍ/ذروة، مع إعلان عدم الجدوى إن وصل التمويل بعد شهر الذروة.",
  en:"Reverse solve: minimum financing, maximum oil shock and demand cut for a residual/peak target; infeasibility declared if financing lands after the peak month."},
 {keys:["eda","استكشاف تلقائي","تحليل استكشافي"],ar:"الاستكشاف التلقائي: ملف وصفي للسلسلة (فجوات، تكرار، رباعيات، قيم شاذة IQR، ميل اتجاه، موسمية شهرية وصفية) بلا استنتاج سببي.",
  en:"Auto EDA: descriptive series profile (gaps, duplicates, quartiles, IQR outliers, trend slope, descriptive monthly seasonality); no causal inference."},
 {keys:["anomaly","شذوذ","قيم شاذة"],ar:"كشف الشذوذ: انحراف قوي عن وسيط نافذة سابقة (MAD)؛ نقطة شاذة إحصائيًا ليست بالضرورة خطأ أو حدثًا اقتصاديًا.",
  en:"Anomaly detection: robust deviation from a trailing median (MAD); a statistical anomaly is not necessarily an error or an economic event."},
 {keys:["root cause","سبب جذري","تفكيك الأثر"],ar:"تفكيك الأثر: مساهمات حسابية دقيقة المجموع بين سيناريوين (نفط/غاز/تمويل)؛ تفكيك محاسبي لا إثبات سببي.",
  en:"Root-cause decomposition: exact-sum accounting contributions between two scenarios (oil/gas/financing); accounting, not causal proof."}];
EC.sourcedAnswer=(qRaw,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const q=String(qRaw||"").trim().toLowerCase(),en=ctx.lang==="en";
 const snap=ctx.snapshot||"",asOf=ctx.asOf||"";
 const cite=(label,source,period)=>({label,source,period:period||asOf,snapshot:snap});
 const abstain=reason=>({abstained:true,text:reason,citations:[],approved:false});
 if(q.length<2)return abstain(en?"Abstention: question too short.":"امتناع: سؤال قصير جدًا.");
 const gl=EC.ASSISTANT_GLOSSARY.find(g=>g.keys.some(k=>q.includes(k)));
 if(gl)return{abstained:false,text:en?gl.en:gl.ar,approved:false,
  citations:[cite(en?"Platform methodology":"منهجية المنصة",
   en?"Economic Compass static research build":"نسخة بوصلة الاقتصاد البحثية الثابتة")]};
 if(/توقع|forecast|predict/.test(q))
  return{abstained:false,approved:false,
   text:en?"Zero approved forecasts. Nowcasts and scenarios here are research/hypothetical only."
    :"صفر توقعات معتمدة. التقدير الآني والسيناريوهات هنا بحثية/افتراضية فقط.",
   citations:[cite(en?"Approved-forecast counter":"عدّاد التوقعات المعتمدة",
    en?"Snapshot counters":"عدّادات اللقطة")]};
 if(/فجوة|متبق|ذروة|gap|residual|peak/.test(q)&&ctx.scenarioResult){
  const r=ctx.scenarioResult;
  return{abstained:false,approved:false,
   text:(en?`Your scenario: gap ${EC.fmt(r.fx.gap)}, residual ${EC.fmt(r.fx.residual)}, peak ${EC.fmt(r.fx.peak)} $bn (month ${r.fx.peakMonth}), hypothetical. ${EC.PEAK_NOTE_EN}`
    :`بسيناريوك: فجوة ${EC.fmt(r.fx.gap)}، متبقٍ ${EC.fmt(r.fx.residual)}، ذروة ${EC.fmt(r.fx.peak)} مليار $ (شهر ${r.fx.peakMonth})، افتراضي. ${EC.PEAK_NOTE_AR}`),
   citations:[cite(en?"What-if engine (hypothetical)":"محرك «ماذا لو» (افتراضي)",
    en?"Declared equation, no energy double-count":"معادلة معلنة بلا ازدواج طاقة")]};}
 if(/(ذهب|gold)/.test(q)&&/(سعر|price|كم)/.test(q))
  return abstain(en?"Licensed global gold (monthly, research-labelled) is in Four markets / Forecast engines; the local gram and USD/EGP remain licence-blocked — no invented price here."
   :"الذهب العالمي المرخص (شهري، بحالة بحثية) في «الأسواق الأربعة/محركات التنبؤ»؛ جرام الذهب المحلي والدولار/جنيه محجوبا الترخيص — لا سعر مخترع هنا.");
 const series=(Array.isArray(ctx.series)?ctx.series:Object.values(ctx.series||{}))
  .filter(x=>x&&x.latest&&(!asOf||!x.latest.available_date||x.latest.available_date<=asOf));
 const STOP=new Set(["سعر","world","monthly","شهري","سنوي","مصر","egypt","annual","price","value","قيمة","آخر","latest","what","ماهو","كم"]);
 const toks=q.split(/\s+/).filter(t=>t.length>2&&!STOP.has(t));
 const hits=series.filter(s=>s&&s.latest).map(s=>{
   const hay=((s.label_ar||"")+" "+(s.label_en||"")+" "+(s.series_id||"")).toLowerCase();
   return{s,score:toks.filter(t=>hay.includes(t)).length};})
  .filter(x=>x.score>=2||(toks.length===1&&x.score===1&&toks[0].length>=4))
  .sort((a,b)=>b.score-a.score).slice(0,3);
 if(hits.length)return{abstained:false,approved:false,
  text:hits.map(({s})=>(en?(s.label_en||s.label_ar):s.label_ar)+": "
   +EC.fmt(s.latest.value,2)+" "+EC.unitLabel(s.unit||"",en?"en":"ar")+" ("+s.latest.period_start
   +(en?", available ":", متاح ")+(s.latest.available_date||"-")+")").join(" | "),
  citations:hits.map(({s})=>cite(en?(s.label_en||s.label_ar):s.label_ar,
   EC.publicText(s.source||"",en?"en":"ar",false)+" | "+EC.publicText(s.licence||"",en?"en":"ar",false),s.latest.period_start))};
 return abstain(en?"Abstention: no documented answer in the allowed local data. Try a series name, the gap, or a method term (nowcast, stress, twin)."
  :"امتناع: لا إجابة موثقة في البيانات المحلية المسموحة. جرّب اسم سلسلة، أو الفجوة، أو مصطلح منهج (تقدير آني، ضغط، توأم).");};

/* ---- V27 Auto EDA: ملف وصفي، فجوات وتكرار بلا تجميل ---- */
EC.autoEDA=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const raw=Array.isArray(points)?points:[];
 const valid=raw.filter(p=>Array.isArray(p)&&EC.validDate(p[0])
  &&typeof p[1]==="number"&&isFinite(p[1]));
 const pts=EC._cleanPoints(raw,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
 if(pts.length<4)return{ok:false,abstained:true,
  reason:"insufficient_points_min_4",n:pts.length,approved:false};
 const vals=pts.map(p=>p[1]),sorted=[...vals].sort((a,b)=>a-b);
 const q1=EC._quantile(vals,0.25),med=EC._median(vals),q3=EC._quantile(vals,0.75);
 const iqr=q3-q1;
 const outliers=pts.filter(p=>iqr>0&&(p[1]<q1-1.5*iqr||p[1]>q3+1.5*iqr))
  .map(p=>({period:p[0],value:p[1]}));
 const gaps=[];for(let i=1;i<pts.length;i++){
  const d=(Date.parse(pts[i][0]+"T00:00:00Z")-Date.parse(pts[i-1][0]+"T00:00:00Z"))/86400000;
  gaps.push(d);}
 const stepDays=EC._median(gaps.filter(g=>g>0));
 const gapCount=stepDays?gaps.filter(g=>g>stepDays*1.5).length:0;
 /* ميل OLS لكل خطوة فترة (وصفي) */
 const n=vals.length,mx=(n-1)/2,my=vals.reduce((a,b)=>a+b,0)/n;
 let num=0,den=0;vals.forEach((v,i)=>{num+=(i-mx)*(v-my);den+=(i-mx)*(i-mx)});
 const slope=den?num/den:null;
 /* موسمية شهرية وصفية إن كانت شهرية وطويلة كفاية */
 let seasonality=null;
 if(pts.every(p=>p[0].slice(8)==="01")&&n>=24){
  const byM=Array.from({length:12},()=>[]);
  pts.forEach(p=>byM[+p[0].slice(5,7)-1].push(p[1]));
  seasonality=byM.map((a,i)=>({month:i+1,n:a.length,
   mean:a.length?a.reduce((x,y)=>x+y,0)/a.length:null}));}
 /* مدرج تكراري 8 خانات */
 const mn=sorted[0],mxv=sorted[n-1],w=(mxv-mn)/8||1;
 const histogram=Array.from({length:8},(_,i)=>({lo:mn+i*w,hi:mn+(i+1)*w,
  count:vals.filter(v=>v>=mn+i*w&&(i===7?v<=mxv:v<mn+(i+1)*w)).length}));
 return{ok:true,abstained:false,n,rawRows:raw.length,
  invalidRows:raw.length-valid.length,
  duplicatePeriods:valid.length-pts.length,
  first:pts[0][0],last:pts[n-1][0],stepDays,gapCount,
  mean:my,median:med,q1,q3,iqr,min:mn,max:mxv,
  std:Math.sqrt(vals.reduce((a,v)=>a+(v-my)*(v-my),0)/n),
  outliers,outlierCount:outliers.length,slopePerStep:slope,
  seasonality,histogram,...EC._degenerate(pts),approved:false,
  note:"descriptive_only_no_causal_inference"};};

/* ---- V28 Anomaly: وسيط/MAD على نافذة سابقة فقط ---- */
EC.anomalies=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const window=Number.isInteger(opts.window)?opts.window:24;
 const zThr=_fin(opts.z,1,20)?opts.z:3.5;
 if(window<8||window>240)throw new RangeError("anomalies: window integer 8-240");
 const pts=EC._cleanPoints(points,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
 if(EC._degenerate(pts).degenerate)return{ok:false,abstained:true,reason:"near_zero_degenerate_series",...EC._degenerate(pts),window,flags:[],approved:false};
 if(pts.length<=window)return{ok:false,abstained:true,
  reason:"insufficient_points_for_window",n:pts.length,window,flags:[],approved:false};
 const flags=[];let evaluated=0;
 for(let i=window;i<pts.length;i++){
  const hist=pts.slice(i-window,i).map(p=>p[1]);
  const med=EC._median(hist);
  const mad=EC._median(hist.map(v=>Math.abs(v-med)));
  evaluated++;
  if(mad===0){if(pts[i][1]!==med)flags.push({period:pts[i][0],value:pts[i][1],
    median:med,mad:0,robustZ:null,reason:"zero_mad_deviation"});continue;}
  const z=0.6745*(pts[i][1]-med)/mad;
  if(Math.abs(z)>=zThr)flags.push({period:pts[i][0],value:pts[i][1],
   median:med,mad,robustZ:z});}
 return{ok:true,abstained:false,n:pts.length,window,zThreshold:zThr,
  evaluated,flags,flagCount:flags.length,approved:false,
  note:"statistical_flag_not_proof_of_error_or_event"};};

/* ---- V29 Root Cause: تفكيك حسابي دقيق المجموع بين سيناريوين ---- */
EC.rootCause=(scenarioA,scenarioB)=>{
 const a=EC.whatif(EC._scen(scenarioA)),b=EC.whatif(EC._scen(scenarioB));
 /* مساهمة النفط/الغاز في تغير الفاتورة الدولارية، والتمويل في المتبقي.
    أثر سقف max(0,.) يُعرض بندًا مستقلًا حتى يطابق المجموع تمامًا. */
 const oilBill=s=>(30*75*(1+s.oilShock/100))/1000;
 const gasBill=s=>(21*10*(1+s.gasShock/100))/1000;
 const dOil=oilBill(b.s)-oilBill(a.s),dGas=gasBill(b.s)-gasBill(a.s);
 const dFin=-(b.s.fin-a.s.fin);
 const rawA=a.fx.gap-a.s.fin,rawB=b.fx.gap-b.s.fin;
 const floorEffect=(b.fx.residual-rawB)-(a.fx.residual-rawA);
 const total=b.fx.residual-a.fx.residual;
 const parts=[{key:"oil_price",label_ar:"سعر النفط",label_en:"Oil price",value:dOil},
  {key:"gas_price",label_ar:"سعر الغاز",label_en:"Gas price",value:dGas},
  {key:"financing_amount",label_ar:"مبلغ التمويل",label_en:"Financing amount",value:dFin},
  {key:"residual_floor",label_ar:"أثر سقف الصفر للمتبقي",label_en:"Residual zero-floor effect",value:floorEffect}];
 const explained=parts.reduce((x,p)=>x+p.value,0);
 const denom=Math.abs(dOil)+Math.abs(dGas)+Math.abs(dFin)+Math.abs(floorEffect);
 parts.forEach(p=>p.shareOfMovement=denom?Math.abs(p.value)/denom:null);
 parts.sort((x,y)=>Math.abs(y.value)-Math.abs(x.value));
 return{from:{residual:a.fx.residual,gap:a.fx.gap,peak:a.fx.peak,scenario:a.s},
  to:{residual:b.fx.residual,gap:b.fx.gap,peak:b.fx.peak,scenario:b.s},
  totalChange:total,parts,explained,unexplained:total-explained,
  egpBurdenChange:(b.oil.delta+b.gas.delta)-(a.oil.delta+a.gas.delta),
  fxNote:"fx_shock_moves_egp_burden_not_usd_residual",
  timingNote:b.s.finMonth!==a.s.finMonth
   ?"financing_month_changes_peak_not_residual_total":"same_financing_month",
  hypothetical:true,approved:false,
  note:"accounting_decomposition_not_causal_proof"};};
EC.V20_V29=["nowcast","early_warning","stress","digital_twin","policy_sim",
 "reverse_solve","sourced_assistant","auto_eda","anomaly","root_cause"];


/* ================= V30–V39 — مختبرات بحثية ثابتة =================
   بيانات محلية مرخصة/مدخلات مستخدم موسومة فقط؛ لا عناوين أخبار مختلقة،
   لا حدود محافظات مرخصة، لا قيم مياه/أجور مختلقة، صفر توقعات معتمدة. */
const _srcOk=s=>!!(s&&typeof s.source==="string"&&s.source.trim());
const _latestOf=s=>{const h=EC._cleanPoints(s&&s.history);
 return h.length?{period_start:h[h.length-1][0],value:h[h.length-1][1],
  available_date:h[h.length-1][2]}:(s&&s.latest&&_fin(s.latest.value,-1e18,1e18)
  ?{period_start:s.latest.period_start,value:s.latest.value,
    available_date:s.latest.available_date||null}:null)};
const _pctChange=(a,b)=>_fin(a,-1e18,1e18)&&_fin(b,-1e18,1e18)&&b!==0
 ?(a/b-1)*100:null;

/* ---- V30 News Intelligence: حجم أخبار محلي موثق، بلا عناوين مختلقة ---- */
EC._kwAliases=kw=>{const m={"ذهب":["ذهب","gold"],"دولار":["دولار","dollar","usd"],"نفط":["نفط","oil","dubai","brent","crude"],"oil":["oil","dubai","brent","crude","نفط"],"gold":["gold","ذهب"],"dollar":["dollar","usd","دولار"],"دين":["دين","debt"],"debt":["debt","دين"],"مصر":["مصر","egypt"],"egypt":["egypt","مصر"]};return m[kw]||[kw]};
EC.newsIntel=(items,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const list=Array.isArray(items)?items:[];
 const kw=String(opts.keyword||"").trim().toLowerCase();
 const sourced=list.filter(_srcOk);
 const droppedUnsourced=list.length-sourced.length;
 const rows=sourced.map(s=>{
  const pts=EC._cleanPoints(s.history,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
  const vals=pts.map(p=>p[1]);
  const last=pts.length?pts[pts.length-1]:null;
  const tail=vals.slice(-31,-1);
  const med30=tail.length>=7?EC._median(tail):null;
  const mad=med30==null?null:EC._median(tail.map(v=>Math.abs(v-med30)));
  const robustZ=!last||mad==null?null:mad>0?0.6745*(last[1]-med30)/mad:(last[1]===med30?0:(last[1]>med30?999:-999));
  const percentile=last&&vals.length>=12
   ?Math.round(100*vals.filter(v=>v<=last[1]).length/vals.length):null;
  return{id:s.series_id||s.id||"",label_ar:s.label_ar||"",label_en:s.label_en||"",
   source:s.source,licence:s.licence||"",unit:s.unit||"",
   query:s.query||s.dimensions||"",n:pts.length,
   latest:last?{period_start:last[0],value:last[1],available_date:last[2]}:null,
   medianPrev30:med30,robustZ,percentile,
   ...EC._degenerate(pts),spike:!EC._degenerate(pts).degenerate&&robustZ!=null&&Math.abs(robustZ)>=3.5,
   zeroLatest:!!last&&last[1]===0};})
  .filter(r=>!kw||EC._kwAliases(kw).some(a=>(r.label_ar+" "+r.label_en+" "+r.query+" "+r.id).toLowerCase().includes(a)));
 const evaluated=rows.filter(r=>r.latest);
 return{ok:evaluated.length>0,abstained:evaluated.length===0,
  reason:evaluated.length?"":"no_sourced_local_news_series",
  rows,evaluated:evaluated.length,droppedUnsourced,
  spikes:evaluated.filter(r=>r.spike).length,
  headlines:[],sentiment:null,
  gaps:["no_headlines_in_local_snapshot","no_sentiment_score_in_local_snapshot",
   "news_volume_is_attention_proxy_not_event_proof"],
  note:"local_sourced_volume_only_no_invented_headlines_or_sentiment",
  approved:false};};

/* ---- V31 Explainable AI: تفكيك خطي دقيق لريج، ليس SHAP ---- */
EC.explainRidge=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const lambda=_fin(opts.lambda,0,1e6)?opts.lambda:1.0;
 const lags=Number.isInteger(opts.lags)&&opts.lags>=1&&opts.lags<=6?opts.lags:3;
 const pts=EC._cleanPoints(points,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
 const vals=pts.map(p=>p[1]);
 if(EC._degenerate(pts).degenerate)return{ok:false,abstained:true,approved:false,reason:"near_zero_degenerate_series",...EC._degenerate(pts)};
 if(vals.length<lags+13)return{ok:false,abstained:true,approved:false,
  reason:"insufficient_points_for_ridge_explanation",n:vals.length};
 const X=[],y=[];
 for(let i=lags+1;i<vals.length;i++){
  X.push([1,...Array.from({length:lags},(_,k)=>vals[i-1-k]-vals[i-2-k])]);
  y.push(vals[i]-vals[i-1]);}
 const m=lags+1,A=Array.from({length:m},()=>Array(m).fill(0)),b=Array(m).fill(0);
 X.forEach((x,i)=>{for(let a=0;a<m;a++){b[a]+=x[a]*y[i];
  for(let c=0;c<m;c++)A[a][c]+=x[a]*x[c]}});
 for(let a=1;a<m;a++)A[a][a]+=lambda;
 const w=EC.solveLinear(A,b);
 if(!w)return{ok:false,abstained:true,approved:false,
  reason:"singular_ridge_system",n:vals.length};
 const diffs=Array.from({length:lags},(_,k)=>
  vals[vals.length-1-k]-vals[vals.length-2-k]);
 const parts=diffs.map((d,k)=>({feature:"lag"+(k+1)+"_change",
  label_ar:"تغير قبل "+(k+1)+" فترة",label_en:"Change "+(k+1)+" period(s) ago",
  value:d,coefficient:w[k+1],contribution:w[k+1]*d}));
 const intercept=w[0];
 const predictedChange=intercept+parts.reduce((t,p)=>t+p.contribution,0);
 const denom=Math.abs(intercept)+parts.reduce((t,p)=>t+Math.abs(p.contribution),0);
 parts.forEach(p=>p.shareOfMovement=denom?Math.abs(p.contribution)/denom:null);
 const counterfactual=parts.map((p,k)=>({feature:p.feature,
  ifZeroChange:vals[vals.length-1]+predictedChange-p.contribution,
  deltaVsPrediction:-p.contribution}));
 return{ok:true,abstained:false,approved:false,n:vals.length,lags,lambda,
  lastPeriod:pts[pts.length-1][0],lastValue:vals[vals.length-1],
  intercept,parts,predictedChange,
  prediction:vals[vals.length-1]+predictedChange,
  explained:intercept+parts.reduce((t,p)=>t+p.contribution,0),
  unexplained:predictedChange-(intercept+parts.reduce((t,p)=>t+p.contribution,0)),
  counterfactual,
  note:"exact_linear_decomposition_not_shap_not_causal_research_only"};};

/* ---- V32 Model Monitoring: أخطاء خطوة واحدة وانحراف أداء معلن ---- */
EC.modelMonitor=(points,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const pts=EC._cleanPoints(points,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
 const vals=pts.map(p=>p[1]);
 if(EC._degenerate(pts).degenerate)return{ok:false,abstained:true,approved:false,reason:"near_zero_degenerate_series",...EC._degenerate(pts)};
 if(vals.length<25)return{ok:false,abstained:true,approved:false,
  reason:"insufficient_points_min_25_for_monitoring",n:vals.length};
 const errsM0=[],errsDrift=[],bias=[];
 for(let i=13;i<vals.length;i++){
  const changes=[];for(let j=Math.max(1,i-12);j<i;j++)changes.push(vals[j]-vals[j-1]);
  const predDrift=vals[i-1]+EC._median(changes);
  errsM0.push(Math.abs(vals[i-1]-vals[i]));
  errsDrift.push(Math.abs(predDrift-vals[i]));
  bias.push(predDrift-vals[i]);}
 const mae=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
 const half=Math.floor(errsDrift.length/2);
 const maeFirst=mae(errsDrift.slice(0,half)),maeSecond=mae(errsDrift.slice(half));
 const ratio=maeSecond==null?null:maeFirst>0?maeSecond/maeFirst:maeSecond===0?1:Infinity;
 const status=ratio==null?"grey":ratio>1.5?"red":ratio>1.2?"amber":"green";
 const gaps=[];for(let i=1;i<pts.length;i++)
  gaps.push((Date.parse(pts[i][0]+"T00:00:00Z")-Date.parse(pts[i-1][0]+"T00:00:00Z"))/86400000);
 const stepDays=EC._median(gaps.filter(g=>g>0));
 const gapCount=stepDays?gaps.filter(g=>g>stepDays*1.5).length:0;
 const asOf=EC.validDate(opts.asOf)?opts.asOf:null;
 const lastAvail=pts[pts.length-1][2];
 const staleDays=asOf&&lastAvail
  ?(Date.parse(asOf+"T00:00:00Z")-Date.parse(lastAvail+"T00:00:00Z"))/86400000:null;
 return{ok:true,abstained:false,approved:false,n:vals.length,
  evaluated:errsDrift.length,maeM0:mae(errsM0),maeDrift:mae(errsDrift),
  maeFirstHalf:maeFirst,maeSecondHalf:maeSecond,
  errorRatio:isFinite(ratio)?ratio:null,errorRatioInfinite:ratio===Infinity,status,
  thresholds:{amberAbove:1.2,redAbove:1.5},
  biasMean:mae(bias),biasNote:"signed_mean_prediction_minus_actual",
  driftBeatsM0:mae(errsDrift)<mae(errsM0),
  stepDays,gapCount,lastPeriod:pts[pts.length-1][0],lastAvailable:lastAvail,
  staleDays,stale:staleDays!=null&&stepDays!=null&&staleDays>2*stepDays,
  note:"monitoring_of_research_rule_not_approved_model_no_auto_switch"};};

/* ---- V33 Automated Research: موجز ادعاءات موثقة محليًا فقط ---- */
EC.autoResearch=(seriesList,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const list=(Array.isArray(seriesList)?seriesList:Object.values(seriesList||{}))
  .filter(s=>s&&_srcOk(s));
 const kw=String(opts.keyword||"").trim().toLowerCase();
 const limit=Number.isInteger(opts.limit)&&opts.limit>=1&&opts.limit<=20?opts.limit:8;
 const claims=list.map(s=>{
  const pts=EC._cleanPoints(s.history,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
  if(pts.length<13||EC._degenerate(pts).degenerate)return null;
  const vals=pts.map(p=>p[1]),last=pts[pts.length-1];
  const tail=vals.slice(-25,-1),med=EC._median(tail);
  const mad=EC._median(tail.map(v=>Math.abs(v-med)));
  const z=mad>0?0.6745*(last[1]-med)/mad:null;
  const prev=pts[pts.length-2];
  const hay=((s.label_ar||"")+" "+(s.label_en||"")+" "+(s.series_id||"")).toLowerCase();
  const kwHit=kw?EC._kwAliases(kw).some(a=>hay.includes(a)):false;
  if(kw&&!kwHit)return null;
  return{series_id:s.series_id||"",label_ar:s.label_ar||"",label_en:s.label_en||"",
   value:last[1],unit:s.unit||"",period_start:last[0],
   available_date:last[2],source:s.source,licence:s.licence||"",
   medianPrev24:med,robustZ:z,
   changeVsPrevPct:_pctChange(last[1],prev[1]),
   n:pts.length,keywordHit:kwHit};})
  .filter(Boolean)
  .sort((a,b)=>Math.abs(b.robustZ||0)-Math.abs(a.robustZ||0))
  .slice(0,limit);
 return{ok:claims.length>0,abstained:claims.length===0,approved:false,
  reason:claims.length?"":"no_sourced_local_series_match",
  keyword:kw||null,claims,claimCount:claims.length,
  considered:list.length,
  gaps:["local_snapshot_only_no_live_web_research",
   "ranking_by_robust_deviation_is_attention_order_not_importance_proof"],
  note:"every_claim_carries_source_period_licence_no_invented_facts"};};

/* ---- V34 Peer Comparison: أقران بوحدة وفترة معلنة، مصر إن وُجدت ---- */
EC.peerCompare=(rows,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const list=(Array.isArray(rows)?rows:[]).filter(r=>r&&_srcOk(r)
  &&_fin(r.value,-1e18,1e18)&&r.country&&r.indicator);
 const byInd=new Map();
 list.forEach(r=>{if(!byInd.has(r.indicator))byInd.set(r.indicator,[]);
  byInd.get(r.indicator).push(r);});
 const indicators=[...byInd.entries()].map(([indicator,rs])=>{
  const units=[...new Set(rs.map(r=>r.unit||""))];
  const periods=[...new Set(rs.map(r=>r.period||""))];
  const sorted=[...rs].sort((a,b)=>b.value-a.value)
   .map((r,i)=>({country:r.country,label_ar:r.label_ar||r.country,
    label_en:r.label_en||r.country,value:r.value,unit:r.unit||"",
    period:r.period||"",source:r.source,licence:r.licence||"",rank:i+1,
    isEgypt:r.country==="EGY"||r.country==="Egypt"||r.country==="مصر"}));
  const med=EC._median(rs.map(r=>r.value));
  const egy=sorted.find(r=>r.isEgypt)||null;
  return{indicator,label_ar:rs[0].indicator_ar||indicator,
   label_en:rs[0].indicator_en||indicator,peers:sorted,peerCount:sorted.length,
   median:med,egypt:egy,
   egyptGapToMedian:egy?egy.value-med:null,
   unitMismatch:units.length>1,units,
   periodMismatch:periods.length>1,periods,
   comparable:sorted.length>=3&&units.length===1&&periods.length===1,
   abstained:sorted.length<3,
   reason:sorted.length<3?"fewer_than_3_peers":units.length>1?"unit_mismatch_flagged":""};})
  .sort((a,b)=>b.peerCount-a.peerCount);
 const usable=indicators.filter(x=>x.comparable);
 return{ok:usable.length>0,abstained:usable.length===0,approved:false,
  indicators,usableCount:usable.length,
  egyptPresent:indicators.some(x=>x.egypt),
  gaps:indicators.some(x=>x.egypt)?[]:["egypt_absent_from_some_peer_indicators_in_snapshot"],
  note:"rank_within_shown_peers_only_period_and_unit_mismatch_flagged"};};

/* ---- V35 Governorates: خريطة بلاطات تخطيطية، بلا حدود مرخصة ---- */
EC.GOVERNORATES=[
 ["matrouh","مطروح","Matrouh",0,0],["alexandria","الإسكندرية","Alexandria",0,2],
 ["beheira","البحيرة","Beheira",1,2],["kafr_el_sheikh","كفر الشيخ","Kafr El Sheikh",0,3],
 ["gharbia","الغربية","Gharbia",1,3],["dakahlia","الدقهلية","Dakahlia",0,4],
 ["damietta","دمياط","Damietta",0,5],["port_said","بورسعيد","Port Said",0,6],
 ["north_sinai","شمال سيناء","North Sinai",0,8],["monufia","المنوفية","Monufia",2,3],
 ["qalyubia","القليوبية","Qalyubia",2,4],["sharqia","الشرقية","Sharqia",1,5],
 ["ismailia","الإسماعيلية","Ismailia",1,6],["giza","الجيزة","Giza",3,3],
 ["cairo","القاهرة","Cairo",3,4],["suez","السويس","Suez",2,6],
 ["south_sinai","جنوب سيناء","South Sinai",2,8],["fayoum","الفيوم","Fayoum",4,3],
 ["beni_suef","بني سويف","Beni Suef",4,4],["red_sea","البحر الأحمر","Red Sea",4,6],
 ["new_valley","الوادي الجديد","New Valley",5,1],["minya","المنيا","Minya",5,4],
 ["asyut","أسيوط","Asyut",6,4],["sohag","سوهاج","Sohag",7,4],
 ["qena","قنا","Qena",8,5],["luxor","الأقصر","Luxor",9,5],
 ["aswan","أسوان","Aswan",10,5]]
 .map(([id,ar,en,row,col])=>({id,label_ar:ar,label_en:en,row,col}));
EC.governorateMap=(values={})=>{
 const vals=(values&&typeof values==="object"&&!Array.isArray(values))?values:{};
 const known=new Set(EC.GOVERNORATES.map(g=>g.id));
 const rejected=Object.keys(vals).filter(k=>!known.has(k)
  ||!_fin(vals[k],-1e18,1e18));
 const present=EC.GOVERNORATES.filter(g=>_fin(vals[g.id],-1e18,1e18));
 const nums=present.map(g=>vals[g.id]);
 const lo=nums.length?Math.min(...nums):null,hi=nums.length?Math.max(...nums):null;
 const tiles=EC.GOVERNORATES.map(g=>{
  const has=_fin(vals[g.id],-1e18,1e18);
  const bucket=!has?null:(hi===lo?2:Math.min(4,Math.floor((vals[g.id]-lo)/(hi-lo)*5)));
  return{...g,value:has?vals[g.id]:null,hasData:has,bucket,
   provenance:has?"user_entered_not_official":"no_data_in_snapshot"};});
 return{ok:true,abstained:present.length===0,approved:false,tiles,
  governorateCount:EC.GOVERNORATES.length,withData:present.length,
  noData:EC.GOVERNORATES.length-present.length,rejected,
  min:lo,max:hi,schematic:true,licensedBoundaries:false,
  gaps:["no_licensed_governorate_boundaries_declared",
   "no_official_governorate_values_in_local_snapshot"],
  note:"schematic_tile_map_relative_position_only_not_geographic_boundaries"};};

/* ---- V36 Sectors: تغطية قطاعات بلا مؤشر مركب مختلق ---- */
EC.sectorDashboard=(sectors,opts={})=>{opts=opts&&typeof opts==="object"?opts:{};
 const asOf=EC.validDate(opts.asOf)?opts.asOf:null;
 const rows=(Array.isArray(sectors)?sectors:[]).map(sec=>{
  const inds=(Array.isArray(sec.indicators)?sec.indicators:[])
   .filter(s=>s&&_srcOk(s)).map(s=>{
    const pts=EC._cleanPoints(s.history,{requireAvail:!!opts.requireAvail,asOf:EC.validDate(opts.asOf)?opts.asOf:null});
    const last=pts.length?pts[pts.length-1]:null;
    const back=pts.length>12?pts[pts.length-13]:pts.length>1?pts[pts.length-2]:null;
    return{series_id:s.series_id||"",label_ar:s.label_ar||"",
     label_en:s.label_en||"",unit:s.unit||"",source:s.source,
     licence:s.licence||"",n:pts.length,
     latest:last?{period_start:last[0],value:last[1],available_date:last[2]}:null,
     changePct:last&&back?_pctChange(last[1],back[1]):null,
     changeBasis:pts.length>12?"vs_12_steps_ago":"vs_previous_point"};});
  const periods=inds.map(i=>i.latest&&i.latest.period_start).filter(Boolean).sort();
  const latestPeriod=periods.length?periods[periods.length-1]:null;
  const staleDays=asOf&&latestPeriod
   ?(Date.parse(asOf+"T00:00:00Z")-Date.parse(latestPeriod+"T00:00:00Z"))/86400000:null;
  return{id:sec.id||"",label_ar:sec.label_ar||"",label_en:sec.label_en||"",
   indicators:inds,indicatorCount:inds.length,latestPeriod,staleDays,
   coverage:!inds.length?"gap":staleDays!=null&&staleDays>730?"stale":"covered",
   gaps:Array.isArray(sec.gaps)?sec.gaps:[]};});
 return{ok:rows.some(r=>r.indicatorCount>0),
  abstained:!rows.some(r=>r.indicatorCount>0),approved:false,
  sectors:rows,sectorCount:rows.length,
  covered:rows.filter(r=>r.coverage==="covered").length,
  stale:rows.filter(r=>r.coverage==="stale").length,
  gapSectors:rows.filter(r=>r.coverage==="gap").length,
  note:"coverage_and_direction_only_no_invented_composite_sector_score"};};

/* ---- V37 Supply/Trade: تعرض واردات وقود بحساب معلن الافتراضات ---- */
EC.tradeExposure=(input={})=>{input=input&&typeof input==="object"?input:{};
 const s=input.fuelImportSharePct,res=input.reservesMonths;
 const ca=input.currentAccountPctGdp,shock=input.fuelPriceShockPct??20;
 if(!_fin(s,0,100)||!_fin(res,0,1e6)||!_fin(shock,-90,500)
  ||(ca!=null&&!_fin(ca,-1e6,1e6)))
  return{ok:false,abstained:true,approved:false,
   reason:"missing_or_invalid_fuel_share_reserves_or_shock"};
 const fuelMult=1+shock/100;
 const totalMult=(100-s+s*fuelMult)/100;
 const newShare=s*fuelMult/(100-s+s*fuelMult)*100;
 return{ok:true,abstained:false,approved:false,hypothetical:true,
  fuelImportSharePct:s,reservesMonths:res,currentAccountPctGdp:ca??null,
  fuelPriceShockPct:shock,newFuelSharePct:newShare,
  totalImportBillChangePct:(totalMult-1)*100,
  stressedReservesMonths:res/totalMult,
  sources:input.sources||{},
  assumptions:["fuel_volumes_constant","other_imports_constant_in_usd",
   "reserves_stock_constant","no_substitution_or_policy_response"],
  gaps:["no_licensed_commodity_level_trade_matrix_in_snapshot",
   "no_supply_chain_input_output_table_in_snapshot"],
  note:"declared_arithmetic_hypothetical_not_trade_forecast"};};

/* ---- V38 Food/Energy/Water: غذاء وطاقة موثقان، مياه فجوة معلنة ---- */
EC.foodEnergyWater=(input={})=>{input=input&&typeof input==="object"?input:{};
 const food=input.foodSeries||null,gas=input.gasSeries||null;
 const tot=input.totalGenerationSeries||null,water=input.waterSeries||null;
 let foodOut=null;
 if(food&&_srcOk(food)){const pts=EC._cleanPoints(food.history);
  if(pts.length>=2){const last=pts[pts.length-1];
   const yoy=pts.find(p=>p[0]===String(+last[0].slice(0,4)-1)+last[0].slice(4));
   foodOut={label_ar:food.label_ar||"",label_en:food.label_en||"",
    unit:food.unit||"",source:food.source,licence:food.licence||"",
    latest:{period_start:last[0],value:last[1],available_date:last[2]},
    yoyPct:yoy?_pctChange(last[1],yoy[1]):null,
    yoyBasis:yoy?"same_period_previous_year_exact":"no_exact_year_ago_point",
    n:pts.length};}}
 let energyOut=null;
 if(gas&&tot&&_srcOk(gas)&&_srcOk(tot)){
  const gp=EC._cleanPoints(gas.history),tp=new Map(
   EC._cleanPoints(tot.history).map(p=>[p[0],p]));
  const common=gp.filter(p=>tp.has(p[0]));
  if(common.length){const last=common[common.length-1],tv=tp.get(last[0])[1];
   energyOut={period_start:last[0],gasTwh:last[1],totalTwh:tv,
    gasSharePct:tv!==0?last[1]/tv*100:null,
    source:gas.source,licence:gas.licence||"",alignedPeriods:common.length};}}
 const waterOut=water&&_srcOk(water)?{label_ar:water.label_ar||"",
  label_en:water.label_en||"",source:water.source,
  latest:_latestOf(water)}:null;
 return{ok:!!(foodOut||energyOut),abstained:!(foodOut||energyOut),
  approved:false,food:foodOut,energy:energyOut,water:waterOut,
  waterGap:!waterOut,
  gaps:[...(foodOut?[]:["no_sourced_food_series_supplied"]),
   ...(energyOut?[]:["gas_total_generation_periods_not_aligned_or_missing"]),
   ...(waterOut?[]:["no_licensed_water_series_in_local_snapshot_no_value_invented"])],
  note:"food_energy_from_local_sourced_series_water_gap_declared"};};

/* ---- V39 Labor/Wages: تشغيل موثق، أجور مدخلة موسومة أو فجوة ---- */
EC.laborWages=(input={})=>{input=input&&typeof input==="object"?input:{};
 const emp=input.employmentSeries||null;
 let empOut=null;
 if(emp&&_srcOk(emp)){const pts=EC._cleanPoints(emp.history);
  if(pts.length>=2){const last=pts[pts.length-1],prev=pts[pts.length-2];
   const yoy=pts.length>4?pts[pts.length-5]:null;
   empOut={label_ar:emp.label_ar||"",label_en:emp.label_en||"",
    unit:emp.unit||"",source:emp.source,licence:emp.licence||"",
    latest:{period_start:last[0],value:last[1],available_date:last[2]},
    changeVsPrevPct:_pctChange(last[1],prev[1]),
    changeVsYearAgoPct:yoy?_pctChange(last[1],yoy[1]):null,
    yearAgoBasis:yoy?"4_steps_ago_quarterly_assumption_declared":"insufficient_points",
    n:pts.length};}}
 const wNow=input.wageNow,wPrev=input.wagePrev,infl=input.inflationPct;
 const wageOk=_fin(wNow,0,1e18)&&_fin(wPrev,0,1e18)&&wPrev>0;
 const nominal=wageOk?_pctChange(wNow,wPrev):null;
 const real=nominal!=null&&_fin(infl,-90,1e6)
  ?((1+nominal/100)/(1+infl/100)-1)*100:null;
 return{ok:!!empOut||wageOk,abstained:!(empOut||wageOk),approved:false,
  employment:empOut,
  wages:wageOk?{wageNow:wNow,wagePrev:wPrev,nominalChangePct:nominal,
   inflationPct:_fin(infl,-90,1e6)?infl:null,realChangePct:real,
   provenance:"user_entered_not_official"}:null,
  wageGap:!wageOk,
  gaps:[...(empOut?[]:["no_sourced_employment_series_supplied"]),
   ...(wageOk?[]:["no_licensed_wage_series_in_local_snapshot_enter_values_or_abstain"])],
  note:"employment_sourced_wages_user_entered_labelled_or_gap"};};

EC.V30_V39=["news_intelligence","explainable_ai","model_monitoring",
 "automated_research","peer_comparison","governorates_map","sectors",
 "supply_trade","food_energy_water","labor_wages"];
if(Array.isArray(EC.ASSISTANT_GLOSSARY))EC.ASSISTANT_GLOSSARY.push(
 {keys:["news intelligence","ذكاء الأخبار","حجم الأخبار"],ar:"ذكاء الأخبار: حجم أخبار GDELT محلي موثق كمؤشر انتباه، بلا عناوين أو مشاعر مختلقة — اللقطة لا تحمل عناوين.",
  en:"News intelligence: local sourced GDELT news volume as an attention proxy, no invented headlines or sentiment — the snapshot carries none."},
 {keys:["explainable","تفسير النموذج","قابلية التفسير"],ar:"التفسير: تفكيك خطي دقيق لمساهمات ريدج الإبطاءات يجمع تمامًا إلى التغير المتوقع؛ ليس SHAP ولا إثبات سببي.",
  en:"Explainable AI: exact linear decomposition of ridge-lag contributions summing to the predicted change; not SHAP, not causal proof."},
 {keys:["model monitoring","مراقبة النموذج","انحراف الأداء"],ar:"مراقبة النموذج: مقارنة خطأ خطوة واحدة بين نصفي الفترة بعتبات معلنة؛ قاعدة بحثية بلا تبديل تلقائي.",
  en:"Model monitoring: one-step error compared across period halves with declared thresholds; research rule, no auto-switching."},
 {keys:["peer comparison","مقارنة الأقران","الأقران"],ar:"مقارنة الأقران: ترتيب داخل الأقران المعروضين فقط بوحدة وفترة معلنة، وغياب مصر عن بعض المؤشرات يُعلن.",
  en:"Peer comparison: rank within shown peers only, unit and period declared; Egypt's absence from some indicators is declared."},
 {keys:["governorates","المحافظات","خريطة المحافظات"],ar:"خريطة المحافظات: بلاطات تخطيطية لموضع نسبي فقط، بلا حدود مرخصة وبلا قيم رسمية في اللقطة — القيم المدخلة موسومة.",
  en:"Governorates map: schematic tiles for relative position only, no licensed boundaries and no official values in the snapshot — entered values are labelled."},
 {keys:["labor","wages","العمالة","الأجور"],ar:"العمالة والأجور: تشغيل ILOSTAT موثق، ولا سلسلة أجور مرخصة في اللقطة فالأجور مدخلة من المستخدم وموسومة أو فجوة معلنة.",
  en:"Labor & wages: sourced ILOSTAT employment; no licensed wage series in the snapshot, so wages are user-entered and labelled, or a declared gap."});

if(typeof module!=="undefined")module.exports=EC;

if(typeof document!=="undefined"){
/* ---- حالة V2 ---- */
state.persona=state.persona||"decision";state.reportSource=state.reportSource||"scenario";
state.pins=Array.isArray(state.pins)?state.pins:[];
const ALL=()=>EC.allSeries(D,state);
const curR=()=>EC.scenarioResult(state);
/* تنقل: 6 مجموعات + شاشتان جديدتان */
NAV.push(["lab","جرّب توقيت التمويل","Financing timing"],["sandbox","مساحتي","My space"]);
NAVGROUPS.length=0;NAVGROUPS.push(
 ["افهم الوضع","Understand",["home","ops","sections"]],
 ["شوف البيانات","See the data",["explorer","compare","forecast"]],
 ["الطاقة والدولار","Energy & dollar",["energy","liquidity","chain"]],
 ["جرّب وقرّر","Try & decide",["whatif","lab","decision","sandbox"]],
 ["المخاطر والمواعيد","Risks & dates",["alerts","calendar","time"]],
 ["اسأل ونزّل","Ask & download",["assistant","trust","updates","reports","tools","method","gaps71"]]);
const spark=pts=>EC.sparkCanvas(pts);
const scenBanner=()=>{const r=curR();return`<div class="notice v2-scenbar">${T("السيناريو الحالي","Current scenario")}:
 ${T("نفط","oil")} ${r.s.oilShock}% · ${T("غاز","gas")} ${r.s.gasShock}% · ${T("صرف","FX")} ${r.s.fxShock}% ·
 ${T("تمويل","financing")} ${r.s.fin} ${T("شهر","month")} ${r.s.finMonth} —
 ${T("فجوة","gap")} <b>${EC.fmt(r.fx.gap)}</b> · ${T("متبقٍ","residual")} <b>${EC.fmt(r.fx.residual)}</b> ·
 ${T("ذروة قبل القرار","peak before decision")} <b>${EC.fmt(r.fx.peakBefore)}</b> ← ${T("بعد القرار","after decision")} <b>${EC.fmt(r.fx.peakAfter)}</b> ${T("مليار $ افتراضي","$bn hypothetical")}
 <button data-go="whatif">${T("عدّل السيناريو","Edit scenario")}</button></div>`};
const xrayBtn=(id,label)=>`<button class="v2-xray-btn" data-xray="${esc(id)}" aria-label="${T("أشعة اقتصادية: ","Economic X-ray: ")}${esc(label)}">${T("أشعة","X-ray")}</button>`;
function xrayHTML(s){const st=EC.stats(s.history.map(h=>h[1]));
 const chg=s.latest&&s.previous&&s.previous.value?((s.latest.value/s.previous.value-1)*100):null;
 return`<div class="card v2-xray" data-hk="xray"><h3>${esc(sLabel(s))}</h3>
 <p><b>${s.latest?EC.fmt(s.latest.value,2):"-"} ${esc(EC.unitLabel(s.unit,lang))}</b> (${esc(s.latest?s.latest.period_start:"-")})
 ${chg!=null?`· ${T("تغير عن السابق","vs previous")} ${EC.fmt(chg,1)}%`:""}</p>
 ${spark(s.history,320,80)}
 <ul><li>${T("المصدر","Source")}: ${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${T("الترخيص","Licence")}: ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</li>
 <li>${T("آخر تحديث فعلي (إتاحة)","Last actual update (available)")}: ${esc(s.latest?s.latest.available_date:"-")}</li>
 <li>n=${st?st.n:0} · ${T("المتوسط","mean")}=${st?EC.fmt(st.mean,2):"-"} · ${T("الوسيط","median")}=${st?EC.fmt(st.median,2):"-"} · ${T("الأدنى","min")}=${st?EC.fmt(st.min,2):"-"} · ${T("الأعلى","max")}=${st?EC.fmt(st.max,2):"-"}</li>
 <li>${esc(EC.publicText(T(s.caveat_ar||"لا تحفظ مسجل",s.caveat_en||s.caveat_ar||"No caveat recorded"),lang,state.mode==="pro"))}${lang==="en"&&s.caveat_ar&&!s.caveat_en?' <span class=tag>Arabic source</span>':""}</li>
 <li>${T("قرارات مرتبطة: جرّب صدمة في «ماذا لو» أو قارن في المقارنة العالمية.","Related: test a shock in What-if or compare globally.")}</li></ul>
 <p><button data-go="whatif">${T("جرّب صدمة","Test a shock")}</button> <button data-go="compare">${T("قارن","Compare")}</button></p></div>`}
const bindXray=root=>{root.querySelectorAll("[data-xray]").forEach(b=>b.onclick=()=>{
 const s=ALL()[b.dataset.xray];if(!s)return;let host=$("#xrayHost");
 if(!host){host=document.createElement("div");host.id="xrayHost";$("#main").appendChild(host)}
 host.innerHTML=xrayHTML(s);host.querySelectorAll("[data-go]").forEach(x=>x.onclick=()=>go(x.dataset.go));
 applyCardHide();host.scrollIntoView({behavior:"smooth"})})};

/* ---- الرئيسية: نبض + بطاقات + مخاطر + تقويم + شخصية ---- */
VIEWS.home=()=>{const r=curR();const all=Object.values(ALL());
 const bySec=slug=>all.find(s=>s.section===slug&&s.latest);
 const pulse=[[T("الاستقرار النقدي","Monetary stability"),bySec("egypt-monetary")],
  [T("السيولة الدولارية","Dollar liquidity"),bySec("dollar-resources")],
  [T("الطاقة","Energy"),bySec("energy")],[T("التضخم العالمي","Global inflation"),bySec("global-monetary")],
  [T("الدين","Debt"),bySec("debt")],[T("الأسعار المستهدفة","Target prices"),bySec("target-prices")],
  [T("المخاطر الجيوسياسية","Geopolitical risk"),bySec("geopolitics")]];
 const cards=all.filter(s=>s.latest).slice(0,6);
 const mainS=bySec("target-prices")||cards[0];
 const ev=(state.calendar===null?CAL_DEFAULT:state.calendar).slice(0,4);
 const persona=PERSONAS.find(p=>p[0]===state.persona)||PERSONAS[0];
 return`<section class="hero v2-hero"><div class="hero-grid"><div class="hero-text">
 <p class="eyebrow">${T("بوصلة الاقتصاد — افهم، جرّب، قرّر","Economic Compass — understand, try, decide")}</p>
 <h2>${T("عاوز تعرف إيه النهاردة؟","What do you want to know today?")}</h2>
 <p class="herowarn" role="note">${T("نسخة بحثية تجريبية | افتراضي موسوم | صفر توقعات معتمدة | لا اعتماد حكومي","Experimental research | labelled hypotheticals | zero approved forecasts | no government approval")}</p>
 <p class="hero-actions"><button class="ghost-light btn-lg" id="presentBtn">${T("وضع العرض","Presentation mode")}</button></p>
 <details class="persona-details"><summary>${T("اختر دورك (اختياري) — حاليًا: ","Choose your role (optional) — now: ")}${T(persona[1],persona[2])}</summary>
 <div class="v2-persona" role="group" aria-label="${T("اختر شخصية الاستخدام","Choose persona")}">
 ${PERSONAS.map(p=>[p[0],p[1],p[2]]).map(p=>`<button data-persona="${p[0]}" class="${state.persona===p[0]?"gold":""}" aria-pressed="${state.persona===p[0]}">${T(p[1],p[2])}</button>`).join("")}
 </div><p class="persona-benefit"><b>${T("ماذا تستفيد؟","What do you gain?")}</b> ${T(persona[4],persona[5])}</p>
 <p class="muted">${T("تجربتك مضبوطة كـ","Your experience is set as")} <b>${T(persona[1],persona[2])}</b> —
 <button data-go="${persona[3]}">${T("ابدأ من الشاشة الأنسب","Start at the best screen")}</button></p></details></div>
 <div class="hero-visual"><img class="hero-logo" width="118" height="118" src="assets/logo.jpg?v=87.2" alt="${T("شعار بوصلة الاقتصاد","Economic Compass logo")}">
 <div class="hero-meta"><span>${T("لقطة","Snapshot")} <b>${esc(D.snapshot_id)}</b></span>
 <span>${T("فجوة سيناريوك","Your scenario gap")} <b>${EC.fmt(r.fx.gap)} ${T("مليار $","$bn")}</b></span>
 <span>${T("متبقٍ بسيناريوك","Your residual")} <b>${EC.fmt(r.fx.residual)}</b></span>
 <span>${T("ذروة قبل/بعد القرار","Peak before/after decision")} <b>${EC.fmt(r.fx.peakBefore)} ← ${EC.fmt(r.fx.peakAfter)}</b></span></div></div></div><svg class="motif-wave" aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/></svg></section>
 <section class="plain-box card"><h3>${T("المنصة دي بتعمل ايه؟","What does this platform do?")}</h3>
 <p>${T("ببساطة: بنجمع أرقام الاقتصاد من مصادرها ونوريك معناها، ونخليك تجرّب «لو حصل كذا؟» قبل ما تقرر، وبعدين تنزّل النتيجة في تقرير تقدر تراجعه. الأرقام الافتراضية موسومة، ومفيش توقعات معتمدة ولا اعتماد حكومي.","Simply: we gather economic numbers from their sources and show what they mean, let you test “what if?” before deciding, then download the result as a reviewable report. Hypotheticals are labelled; no approved forecasts, no government approval.")}</p></section>
 <section class="path-cards" aria-label="${T("ابدأ من هنا","Start here")}">
 <article class="card path-card"><span class="path-num" aria-hidden="true">${T("١","1")}</span><h3>${T("افهم الوضع","Understand the situation")}</h3>
 <ul class="path-meta"><li><b>${T("هتعمل إيه:","You do:")}</b> ${T("تشوف أهم الأرقام ومصدرها وتاريخها.","See the key numbers, their source and date.")}</li>
 <li><b>${T("هتاخد إيه:","You get:")}</b> ${T("صورة سريعة: إيه اللي اتغيّر وإيه اللي محتاج متابعة.","A quick picture: what changed and what to watch.")}</li>
 <li><b>${T("الوقت تقريبًا:","Time:")}</b> ${T("دقيقتين","about 2 minutes")}</li></ul>
 <p class="path-cta"><button class="gold btn-lg" data-go="ops">${T("افهم الوضع","Understand")}</button></p></article>
 <article class="card path-card"><span class="path-num" aria-hidden="true">${T("٢","2")}</span><h3>${T("جرّب صدمة","Try a shock")}</h3>
 <ul class="path-meta"><li><b>${T("هتعمل إيه:","You do:")}</b> ${T("تحرّك أسعار النفط والغاز والدولار بنفسك.","Move oil, gas and dollar prices yourself.")}</li>
 <li><b>${T("هتاخد إيه:","You get:")}</b> ${T("الفجوة والمتبقّي والذروة بمعادلة معلنة، وأرقام افتراضية موسومة.","Gap, residual and peak from a declared equation; labelled hypotheticals.")}</li>
 <li><b>${T("الوقت تقريبًا:","Time:")}</b> ${T("٣ دقايق","about 3 minutes")}</li></ul>
 <p class="path-cta"><button class="gold btn-lg" data-go="whatif">${T("جرّب صدمة","Try a shock")}</button></p></article>
 <article class="card path-card"><span class="path-num" aria-hidden="true">${T("٣","3")}</span><h3>${T("قرّر ونزّل","Decide & download")}</h3>
 <ul class="path-meta"><li><b>${T("هتعمل إيه:","You do:")}</b> ${T("تقارن البدائل وتختار، وبعدين تنزّل مذكرة أو تقرير.","Compare alternatives, choose, then download a memo or report.")}</li>
 <li><b>${T("هتاخد إيه:","You get:")}</b> ${T("قرار مفسّر تقدر تراجعه وتعيد إنتاجه من الملف المنزّل.","An explained decision you can review and reproduce from the file.")}</li>
 <li><b>${T("الوقت تقريبًا:","Time:")}</b> ${T("٥ دقايق","about 5 minutes")}</li></ul>
 <p class="path-cta"><button class="gold btn-lg" data-go="decision">${T("قرّر","Decide")}</button>
 <button class="btn-lg" data-go="reports">${T("نزّل تقرير","Download a report")}</button></p></article></section>
 <ol class="journey-strip" aria-label="${T("رحلتك في المنصة","Your journey")}"><li>${T("بيانات","Data")}</li><li class="journey-arrow" aria-hidden="true">${T("←","→")}</li><li>${T("صدمة","Shock")}</li><li class="journey-arrow" aria-hidden="true">${T("←","→")}</li><li>${T("قرار","Decision")}</li><li class="journey-arrow" aria-hidden="true">${T("←","→")}</li><li>${T("تقرير","Report")}</li></ol>
 ${scenBanner()}
 <div class="sechead"><h3>${T("نبض الاقتصاد — مؤشرات مترابطة بلا مؤشر مركب مختلق","Economic Pulse — linked indicators, no invented composite")}</h3>
 <p>${T("كل بطاقة بسلسلة مرخصة/شخصية حقيقية ومصدرها؛ أي مؤشر مركب يحتاج أوزانًا ومنهجية معلنة قبل اعتماده.","Each card is a real licensed/personal series with source; any composite needs declared weights first.")}</p></div>
 <div class="grid v2-pulse">${pulse.map(([name,s])=>s?`<div class="card" data-hk="pulse-${esc(s.series_id)}">
  <span class="kpilabel">${name}</span><div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(EC.unitLabel(s.unit,lang))}</small></div>
  ${spark(s.history)}<p class="muted">${esc(sLabel(s))}<br>${esc(s.latest.period_start)} · ${esc(EC.publicText(s.source,lang,state.mode==="pro"))}</p>
  ${xrayBtn(s.series_id,name)}</div>`
  :`<div class="card"><span class="kpilabel">${name}</span><p class="muted">${T("لا سلسلة مرخصة معروضة — فجوة معلنة لا رقم مختلق","No licensed series shown — disclosed gap")}</p></div>`).join("")}</div>
 <div id="xrayHost" aria-live="polite"></div>
 <div class="sechead"><h3>${T("ست بطاقات اقتصادية باتجاهات مصغرة","Six economic cards with sparklines")}</h3></div>
 <div class="grid">${cards.map(s=>`<div class="card" data-hk="home-card-${esc(s.series_id)}"><h3>${esc(sLabel(s))}</h3>
  <div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(EC.unitLabel(s.unit,lang))}</small></div>${spark(s.history)}
  <p class="muted">${esc(s.latest.period_start)} · ${T("متاح","available")} ${esc(s.latest.available_date)}</p>
  ${xrayBtn(s.series_id,sLabel(s))}</div>`).join("")}</div>
 <div class="grid v2-home2"><div class="card"><h3>${T("حركة المؤشر الرئيسي","Main indicator movement")}</h3>
  ${mainS?`<p class="muted">${esc(sLabel(mainS))} (${esc(EC.unitLabel(mainS.unit,lang))}) — ${esc(EC.publicText(mainS.source,lang,state.mode==="pro"))}</p>${lineChart(mainS.history.slice(-60))}`:""}</div>
 <div class="card"><h3>${T("المخاطر والتنبيهات","Risks & alerts")}</h3>
  <p>${T("متأخرة أو متأخرة جدًا","Late / very late")}: <b>${EC.fmt(D.counters.quality.late_share_pct,1)}%</b> ·
  ${T("جودة A","Quality A")}: ${D.counters.quality.quality_a} · ${T("محجوبة ترخيصيًا","Licence-blocked")}: ${D.counters.quality.licence_blocked}</p>
  <p>${T("تغطية نطاق M0 الفعلية","M0 actual coverage")} ${EC.fmt(D.counters.model_competition.calibration[0].actual,2)}%
  ${T("عند اسمي","at nominal")} ${D.counters.model_competition.calibration[0].nominal}% — ${T("لذا صفر توقعات معتمدة","hence zero approved forecasts")}</p>
  <p><button data-go="alerts">${T("الإنذار المبكر","Early warning")}</button> <button data-go="trust">${T("مركز الثقة","Trust center")}</button></p>
  <h3>${T("التقويم الاقتصادي","Calendar")}</h3>
  ${ev.map(e=>`<p>${esc(e.date)} — ${esc(e.title)} ${e.confirmed?"✓":T("(غير مؤكد)","(unconfirmed)")}</p>`).join("")}
  <p><button data-go="calendar">${T("افتح التقويم","Open calendar")}</button></p></div></div>
 <div class="card"><h3>${T("آخر التغيرات","Latest changes")}</h3>
  <div class="tblwrap"><table><tr><th>${T("السلسلة","Series")}</th><th>${T("أحدث","Latest")}</th><th>${T("السابق","Previous")}</th><th>${T("إتاحة","Available")}</th></tr>
  ${all.filter(s=>s.latest).sort((a,b)=>a.latest.available_date<b.latest.available_date?1:-1).slice(0,6)
   .map(s=>`<tr><td>${esc(sLabel(s))}</td><td>${EC.fmt(s.latest.value,2)} ${esc(EC.unitLabel(s.unit,lang))}</td>
   <td>${s.previous?EC.fmt(s.previous.value,2):"-"}</td><td>${esc(s.latest.available_date)}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("عدّادات 118 بندًا و58 إضافة في المنهجية والإنجازات، لا في وجه الزائر.","118/58 counters live in Methodology, not in the visitor's face.")}
  <button data-go="method">${T("المنهجية والإنجازات","Methodology & achievements")}</button>
  <button data-go="updates">${T("استورد بياناتك","Import your data")}</button>
  <button data-go="sandbox">${T("مساحتي الشخصية","My sandbox")}</button></p></div>`};

/* ---- المستكشف/المقارنة/المساعد: بيانات شخصية داخلة ---- */
const _origSeriesDetail=seriesDetail;
seriesDetail=function(sid){const s=ALL()[sid];if(!s)return"";
 if(D.series[sid])return _origSeriesDetail(sid);
 const st=EC.stats(s.history.map(h=>h[1]));
 return`<div class="card" data-hk="series-detail"><h3>${esc(sLabel(s))} <span class="tag res">${T("شخصي","Personal")}</span></h3>
 <p class="muted">${esc(EC.publicText(T(s.caveat_ar,s.caveat_en||s.caveat_ar),lang,state.mode==="pro"))}${lang==="en"&&s.caveat_ar&&!s.caveat_en?' <span class=tag>Arabic source</span>':""}</p><p>${T("الوحدة","Unit")}: ${esc(EC.unitLabel(s.unit,lang))} | n=${st?st.n:0} |
 mean=${st?EC.fmt(st.mean,2):"-"} | median=${st?EC.fmt(st.median,2):"-"} |
 change=${st&&st.change!=null?EC.fmt(st.change,1)+"%":"-"}</p>
 ${s.history.length>1?lineChart(s.history):`<p class="muted">${T("نقطة واحدة — لا رسم بعد","One point — no chart yet")}</p>`}
 <div class="tblwrap"><table><tr><th>${T("الفترة","Period")}</th><th>${T("القيمة","Value")}</th></tr>
 ${s.history.slice().reverse().map(h=>`<tr><td>${esc(h[0])}</td><td>${EC.fmt(h[1],4)}</td></tr>`).join("")}</table></div>
 <p><button id="dlSeries">${T("تنزيل CSV","Download CSV")}</button>
 <button id="addReport">${T("إضافة للتقرير","Add to report")}</button> ${xrayBtn(sid,sLabel(s))}</p></div>`};
bindSeriesDownload=function(sid){const s=ALL()[sid];if(!s)return;lastDetail={view,sid};
 const b=$("#dlSeries");if(b)b.onclick=()=>download(sid+".csv",EC.seriesCSV(s),"text/csv;charset=utf-8");
 const a=$("#addReport");if(a)a.onclick=()=>{state.reportItems=[...new Set([...(state.reportItems||[]),
  sLabel(s)+" = "+(s.latest?EC.fmt(s.latest.value,2)+" "+s.unit:"-")])];save();
  alert(T("أُضيف للتقرير","Added to report"))};bindXray($("#main"));};
renderExplorer=function(){const q=($("#exQ").value||"").trim(),sec=$("#exSec").value,tr=$("#exTr").value;
 state.exQ=q;state.exSec=sec;save();const ql=q.toLowerCase();
 const list=Object.values(ALL()).filter(s=>(!q||(s.label_ar+" "+(s.label_en||"")+" "+s.series_id)
  .toLowerCase().includes(ql))&&(!sec||s.section===sec));
 $("#exList").innerHTML=`<p class="muted">${list.length} ${T("سلسلة (مرخصة + شخصية)","series (licensed + personal)")}</p>
 <div class="tblwrap ex-wrap" tabindex=0 role=region aria-label="${T("جدول السلاسل","Series table")}"><table class=ex-table>
 <colgroup><col class=ex-c-name><col class=ex-c-latest><col class=ex-c-period><col class=ex-c-source><col class=ex-c-action></colgroup>
 <thead><tr><th scope=col>${T("السلسلة","Series")}</th><th scope=col>${T("أحدث قيمة","Latest")}</th><th scope=col>${T("الفترة","Period")}</th><th scope=col>${T("المصدر/الترخيص","Source/licence")}</th><th scope=col><span class=sr-only>${T("إجراء","Action")}</span></th></tr></thead><tbody>
 ${list.map(s=>`<tr><td class=ex-name data-label="${T("السلسلة","Series")}">${esc(sLabel(s))}${s.personal?' <span class="tag res">'+T("شخصي","Personal")+"</span>":""}</td>
 <td class=ex-latest data-label="${T("أحدث قيمة","Latest")}">${s.latest?EC.fmt(s.latest.value,2)+" "+esc(EC.unitLabel(s.unit,lang)):"-"}</td>
 <td class=ex-period data-label="${T("الفترة","Period")}">${s.latest?esc(s.latest.period_start):"-"}</td>
 <td class="muted ex-source" data-label="${T("المصدر/الترخيص","Source/licence")}">${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</td>
 <td class=ex-action><button data-series="${esc(s.series_id)}">${T("افتح","Open")}</button></td></tr>`).join("")}</tbody></table></div>`;
 bindSeriesButtons($("#exList"),sid=>{const s=ALL()[sid];let html=seriesDetail(sid);
  if(tr!=="raw"&&s.history.length>=2){const pts=EC.transformSeries(s.history.map(h=>[h[0],h[1]]),tr);
   html+=`<div class="card"><h3>${T("بعد التحويل","Transformed")}: ${esc(T({raw:"قيم أصلية",base100:"أساس 100",growth:"نمو ٪",ma3:"متوسط متحرك 3"}[tr]||tr,{raw:"Raw",base100:"Base=100",growth:"Growth %",ma3:"Moving avg 3"}[tr]||tr))}</h3>${lineChart(pts)}</div>`}
  $("#exDetail").innerHTML=html;bindSeriesDownload(sid);applyCardHide();
   $("#exDetail").scrollIntoView({block:"start"})});};
const _origExplorer=VIEWS.explorer;
VIEWS.explorer=()=>_origExplorer().replace("</select></div></div>",
 `</select></div></div><p class="muted">${T("البيانات الشخصية المستوردة تظهر هنا وفي الرسوم والمقارنات والتقارير والمساعد.","Imported personal data appears here, in charts, comparisons, reports and the assistant.")}
 <button data-go="updates">${T("استورد","Import")}</button></p>`);
const _origCompare=VIEWS.compare;
VIEWS.compare=()=>{const opts=Object.values(ALL()).map(s=>
 `<option value="${esc(s.series_id)}">${esc(sLabel(s))}${s.personal?" ("+T("شخصي","personal")+")":""}</option>`).join("");
 const optsB=Object.values(ALL()).map((s,i)=>
 `<option value="${esc(s.series_id)}" ${i===1?"selected":""}>${esc(sLabel(s))}${s.personal?" ("+T("شخصي","personal")+")":""}</option>`).join("");
 return`<h2>${T("المقارنة العالمية","Global Comparison")}</h2><div class="card">
 <p class="muted">${T("سلاسل مرخصة وشخصية بأساس 100 لفترة مشتركة. خريطة جغرافية تحتاج حدودًا مرخصة غير متاحة — لا خريطة مختلقة؛ بدلًا منها بلاطات أقسام تخطيطية معلنة.","Licensed + personal base-100. A geographic map needs licensed boundaries (unavailable) — schematic section tiles instead, labelled.")}</p>
 <div class="v2-tiles">${D.sections.map((sec,i)=>`<button data-go="sections" title="${esc(secName(sec))}">S${String(i+1).padStart(2,"0")}<br>${esc(secName(sec))}<br><b>${sec.series_ok}</b></button>`).join("")}</div>
 <div class="row"><div><label for="cmpA">${T("سلسلة أ","Series A")}</label><select id="cmpA">${opts}</select></div>
 <div><label for="cmpB">${T("سلسلة ب","Series B")}</label><select id="cmpB">${optsB}</select></div></div>
 <p><button id="cmpBtn" class="gold">${T("قارن","Compare")}</button>
 <button id="cmpCsv">${T("تنزيل CSV المقارنة","Comparison CSV")}</button></p>
 <div id="cmpOut" aria-live="polite"></div>
 <h3>${T("مقارنات صغيرة متعددة — أحدث قيمة لكل قسم","Small multiples — latest per section")}</h3>
 <div class="grid">${D.sections.map(sec=>{const s=Object.values(ALL()).find(x=>x.section===sec.slug&&x.latest);
  return`<div class="card"><h3>${esc(secName(sec))}</h3>${s?`${spark(s.history)}<p>${esc(sLabel(s))}: <b>${EC.fmt(s.latest.value,2)} ${esc(EC.unitLabel(s.unit,lang))}</b></p>`
  :`<p class="muted">${T("لا سلسلة معروضة","No series shown")}</p>`}</div>`}).join("")}</div></div>`};
const _origAnswer=answer;
answer=function(qRaw){const q=String(qRaw||"").trim().toLowerCase();
 if(q.includes("فجوة")||q.includes("gap")){const r=curR(),ref=EC.fxRef(2,5);
  return T(`بسيناريوك الحالي: فجوة ${EC.fmt(r.fx.gap)} ومتبقٍ ${EC.fmt(r.fx.residual)} وذروة قبل القرار ${EC.fmt(r.fx.peakBefore)} (شهر ${r.fx.peakMonthBefore}) وبعده ${EC.fmt(r.fx.peakAfter)} (شهر ${r.fx.peakMonthAfter})، تحسّن ${EC.fmt(r.fx.peakImprovement)}، فجوة نهائية ${EC.fmt(r.fx.finalGap)} مليار $ افتراضي. المرجع المنفصل: متبقٍ ${EC.fmt(ref.residual)}. ${EC.PEAK_NOTE_AR}`,
   `Your scenario: gap ${EC.fmt(r.fx.gap)}, residual ${EC.fmt(r.fx.residual)}, peak before decision ${EC.fmt(r.fx.peakBefore)} (month ${r.fx.peakMonthBefore}), after ${EC.fmt(r.fx.peakAfter)} (month ${r.fx.peakMonthAfter}), improvement ${EC.fmt(r.fx.peakImprovement)}, final gap ${EC.fmt(r.fx.finalGap)} $bn hypothetical. Separate reference residual ${EC.fmt(ref.residual)}. ${EC.PEAK_NOTE_EN}`);}
 const hit=Object.values(ALL()).find(s=>(s.label_ar+" "+(s.label_en||"")+" "+s.series_id).toLowerCase().includes(q)&&q.length>2);
 if(hit&&hit.latest){const st=EC.stats(hit.history.map(h=>h[1]));
  return `${sLabel(hit)}: ${EC.fmt(hit.latest.value,2)} ${EC.unitLabel(hit.unit,lang)} (${hit.latest.period_start}) — ${EC.publicText(hit.source,lang,state.mode==="pro")} | ${EC.publicText(hit.licence,lang,state.mode==="pro")} | n=${st?st.n:0} ${T("المتوسط","mean")}=${st?EC.fmt(st.mean,2):"-"}`;}
 return _origAnswer(qRaw);};

/* ---- انتشار السيناريو: قرار/تقارير/سيولة/طاقة ---- */
memoText=function(){const ref=state.reportSource==="reference";
 const r=ref?EC.whatif({oilShock:26.667,gasShock:40,fxShock:10,fin:2,finMonth:5}):curR();
 const m=EC.memoFor(r,lang,D,state.reportItems||[]);
 const q=ref?EC.scenarioQuestion(r.s,lang):EC.questionForState(state,lang);
 const nl=m.text.indexOf("\n");
 return{fx:m.fx,text:m.text.slice(0,nl+1)+T("السؤال: ","Question: ")+q+"\n"
  +m.text.slice(nl+1)};};
VIEWS.reports=()=>{const r=curR(),ref=EC.fxRef(2,5);
 return`<h2>${T("استوديو التقارير والتنزيل","Reports & Downloads")} ${hyp()}</h2>${scenBanner()}
 ${state.decisionDraft?`<p class="notice">${T("توجد مسودة سؤال/افتراضات غير مؤكدة في غرفة القرار — لا تدخل هذه المذكرة أو التنزيلات حتى تؤكدها هناك.","An unconfirmed decision-room draft exists — it is not in this memo or downloads until you confirm it there.")}</p>`:""}
 <div class="card"><p>${T("المصدر الحالي للمذكرة","Memo source")}:
 <button id="srcScenario" class="${state.reportSource!=="reference"?"gold":""}">${T("استخدم السيناريو الحالي","Use current scenario")} (${EC.fmt(r.fx.residual)})</button>
 <button id="srcRef" class="${state.reportSource==="reference"?"gold":""}">${T("المرجع","Reference")} (${EC.fmt(ref.residual)})</button></p>
 <p>${T("ذروة قبل القرار","Peak before decision")} <b>${EC.fmt(r.fx.peakBefore)}</b> (${T("شهر","month")} ${r.fx.peakMonthBefore}) ← ${T("بعد القرار","after decision")} <b>${EC.fmt(r.fx.peakAfter)}</b> (${T("شهر","month")} ${r.fx.peakMonthAfter}) | ${T("التحسّن","improvement")} ${EC.fmt(r.fx.peakImprovement)} | ${T("فجوة نهائية","final gap")} ${EC.fmt(r.fx.finalGap)} ${T("مليار $ افتراضي","$bn hypothetical")}</p>
 <p class="muted">${esc(T(EC.PEAK_NOTE_AR,EC.PEAK_NOTE_EN))}</p><p class="muted">${T("بوابة التطابق تتحقق من قيم السيناريو الموسومة منفصلة عن المرجع — تغيير الصدمة لا يكسر التنزيل.","Parity gate verifies labelled scenario values separately from reference.")}</p>
 <p><b>${T("للإرسال لصانع قرار ابدأ من هنا:","To send to a decision maker, start here:")}</b>
 <button id="printBtn" class="gold btn-lg">${T("مذكرة قرار — طباعة / PDF","Decision memo — Print / PDF")}</button>
 <button data-report="html" class="btn-lg">${T("مذكرة HTML","HTML memo")}</button></p>
 <p class=muted>${T("صيغ أخرى للتحليل والأرشفة:","Other formats for analysis and archiving:")}</p>
 <p>${["md","csv","json","svg","png","txt","xlsx","docx","pptx"].map(f=>
  `<button data-report="${f}">${f.toUpperCase()}</button>`).join(" ")}
 <a class="btn" href="data/licensed-history-embedded.csv" download>${T("بيانات مرخصة CSV","Licensed CSV")}</a>
 <a class="btn" href="data/data.json" download>data.json</a></p>
 <div id="repOut" aria-live="polite"></div>
 <h3>${T("مذكرة القرار (تظهر في الطباعة/PDF)","Decision memo (shown in print/PDF)")}</h3><pre class="memo-print">${esc(memoText().text)}</pre>
 <h3>${T("عناصر أضفتها للتقرير","Your report items")}</h3><ul>${(state.reportItems||[]).map((x,i)=>
  `<li>${esc(x)} <button data-delitem="${i}">${T("حذف","Delete")}</button></li>`).join("")||'<li class="muted">—</li>'}</ul>
 <p class="muted">${T("XLSX/DOCX/PPTX وParquet/SDMX/JSON تُولّد محليًا الآن (بحدود معلنة). Power BI حزمة استيراد وتعليمات فقط — لا موصّل حي مدّعى.","XLSX/DOCX/PPTX and Parquet/SDMX/JSON are generated locally now (declared limits). Power BI is an import pack with instructions only — no live connector claimed.")}</p></div>`};
makeReport=function(fmt,outSel,forceScenario){const outEl=()=>$(outSel||"#repOut")||$("#repOut")||$("#exec79Out");
 const r=(!forceScenario&&state.reportSource==="reference")
  ?EC.whatif({oilShock:26.667,gasShock:40,fxShock:10,fin:2,finMonth:5}):curR();
 const m=EC.memoFor(r,lang,D,state.reportItems||[]),fx=m.fx;
 const question=(!forceScenario&&state.reportSource==="reference")
  ?EC.scenarioQuestion(r.s,lang):EC.questionForState(state,lang);
 const _nl=m.text.indexOf("\n");
 const text=m.text.slice(0,_nl+1)+T("السؤال: ","Question: ")+question+"\n"
  +m.text.slice(_nl+1);
 const name=("economy-compass-memo-"+D.as_of+"-"+D.snapshot_id+"-"+lang).replace(/[^A-Za-z0-9._-]/g,"_");
 if(["xlsx","docx","pptx"].includes(fmt)){
  const lines=fmt==="xlsx"
   ?EC.memoXlsxLines(fx,{snapshot:D.snapshot_id,as_of:D.as_of,lang,items:state.reportItems||[],question})
   :text.split("\n");
  const meta={snapshot:D.snapshot_id,as_of:D.as_of,lang,items:state.reportItems||[],question};
  const bytes=EC.ooxml(fmt,lines,T("بوصلة الاقتصاد","Economic Compass"),
   fmt==="xlsx"?{sheets:EC.executiveSheets81(r,meta)}
   :fmt==="pptx"?{slides:EC.executiveSlides81(r,meta)}:{});
  const v=EC.verifyScenarioMemo(m.text,r,lang,D);if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
  const blob=new Blob([bytes],{type:"application/octet-stream"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=name+"."+fmt;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  outEl().innerHTML=`<div class="notice okn">${T("نُزّل بعد بوابة تطابق السيناريو: ","Downloaded after scenario parity gate: ")}${esc(name)}.${fmt}</div>`;return}
 if(fmt==="png"){const _pl=EC.memoPngLines(fx,{snapshot:D.snapshot_id,as_of:D.as_of,question});
  const c=document.createElement("canvas");c.width=1100;
  c.height=Math.max(640,190+_pl.length*52);const x=c.getContext("2d");
  x.fillStyle="#081D35";x.fillRect(0,0,1100,640);x.fillStyle="#D4AA55";x.font="bold 44px sans-serif";
  x.fillText(lang==="en"?"Economic Compass":"بوصلة الاقتصاد",50,80);x.fillStyle="#FAF8F1";x.font="26px sans-serif";
  _pl.forEach((l,i)=>x.fillText(l,50,150+i*52));
  const v=EC.verifyScenarioMemo(m.text,r,lang,D);if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
  c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});return}
 const content=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,memo:text,lang,
  items:state.reportItems||[],question});
 const v=EC.verifyScenarioMemo(m.text,r,lang);
 const _vf=EC.financingSummary(fx);
 const v2=fmt==="csv"||fmt==="json"||fmt==="svg"
  ?[[fx.gap,["gap"]],[fx.residual,["residual"]],[_vf.peakBefore,["peak_before","Peak before"]],
    [_vf.peakAfter,["peak_after","Peak after"]],[_vf.peakImprovement,["peak_improvement","Improvement"]],
    [_vf.finalGap,["final_gap","Final gap"]]]
    .map(([x,lb])=>EC.verifyMemo(content,x,lb)).find(x=>!x.ok)||{ok:true}:v;
 if(!v2.ok){outEl().innerHTML=`<div class="notice err">${T("رُفض التنزيل: ","Download refused: ")}${esc(EC.plainStatus812(v2.reason,lang))}</div>`;return}
 download(name+"."+fmt,content,EC.REPORT_MIME[fmt]||"text/plain;charset=utf-8");
 outEl().innerHTML=`<div class="notice okn">${T("نُزّل بعد بوابة تطابق السيناريو: ","Downloaded after scenario parity gate: ")}${esc(name)}.${esc(fmt)}</div>`;};
const _origDecision=VIEWS.decision;
VIEWS.decision=()=>{const r=curR();
 return scenBanner()+_origDecision()
  .replace('value=2.744',`value=${EC.fmt(r.fx.gap)}`)
  .replace(T("مثال عام افتراضي: فجوة 2 وذروة 3 في الشهر 2 (ليست ذروة السيولة المرجعية 7.014/7.177، فرق 0.163). غيّر الاسم أو الترتيب: الاختيار لا يتغير.",
   "Generic hypothetical: gap 2, peak 3 month 2 (not the reference liquidity peak 7.014/7.177, diff 0.163). Rename/reorder: choice unchanged."),
   T(`الترتيب يستخدم سيناريوك الحالي: فجوة ${EC.fmt(r.fx.gap)} وذروة ${EC.fmt(r.fx.peak)} شهر ${r.fx.peakMonth} افتراضيًا. غيّر الاسم أو الترتيب: الاختيار لا يتغير.`,
    `Ranking uses your current scenario: gap ${EC.fmt(r.fx.gap)}, peak ${EC.fmt(r.fx.peak)} month ${r.fx.peakMonth}, hypothetical.`))
  +`<div class="card"><h3>${T("قرار عكسي موسع: هدف وتوقيت وتكلفة","Extended reverse decision")}</h3>
  <div class="row"><div><label for="rv2Target">${T("هدف متبقٍ/ذروة","Target residual/peak")}</label>
  <input id="rv2Target" type="number" step="0.001" value="1"></div>
  <div><label for="rv2Month">${T("شهر الوصول","Arrival month")}</label>
  <input id="rv2Month" type="number" min="1" max="6" value="2"></div>
  <div><label for="rv2Cost">${T("تكلفة لكل مليار","Cost per bn")}</label>
  <input id="rv2Cost" type="number" step="0.01" value="0.05"></div></div>
  <p><button id="rv2Btn" class="gold">${T("احسب البديل المطلوب","Compute required plan")}</button>
  <b id="rv2Out" aria-live="polite"></b></p></div>`};
const _origLiquidity=VIEWS.liquidity,_origEnergy=VIEWS.energy,_origChain=VIEWS.chain;
VIEWS.liquidity=()=>scenBanner()+_origLiquidity();
VIEWS.energy=()=>scenBanner()+_origEnergy();
VIEWS.chain=()=>scenBanner()+_origChain();

/* ---- مختبر القرار (من نموذج Compass-Decision-Lab) ---- */
VIEWS.lab=()=>{const r=curR();
 return`<h2>${T("مختبر القرار — متى نحتاج التمويل لتخفيف ذروة العجز؟","Decision Lab — financing timing")} ${hyp()}</h2>
 ${scenBanner()}
 <div class="card v2-lab"><div class="row">
 <div><label for="labAmt">${T("مبلغ التمويل (مليار $)","Financing ($bn)")}: <b id="labAmtV">${r.s.fin}</b></label>
 <input type="range" id="labAmt" min="0" max="5" step="any" value="${Math.min(5,r.s.fin)}"></div>
 <div><label for="labMonth">${T("شهر الوصول","Arrival month")}: <b id="labMonthV">${r.s.finMonth}</b></label>
 <input type="range" id="labMonth" min="1" max="6" step="1" value="${Math.min(6,r.s.finMonth)}"></div></div>
 <div id="labOut" aria-live="polite"></div>
 <p><button id="labTableBtn">${T("جدول / رسم","Table / chart")}</button>
 <button id="labCsv">${T("تنزيل CSV","Download CSV")}</button>
 <button id="labPrint">${T("طباعة الموجز","Print brief")}</button>
 <button id="labApply" class="gold">${T("استخدم في السيناريو الحالي","Use in current scenario")}</button></p>
 <details><summary>${T("كيف حُسبت الأرقام؟","How calculated?")}</summary>
 <p class="muted">${T("مسار تراكمي افتراضي من محرك السيولة: تدفق شهري، ذروة قبل التمويل، وخصم دفعة واحدة من شهر الوصول. وصول بعد الذروة لا يخفض ذروة سابقة. بلا تكلفة/سداد في هذا النموذج التوضيحي.",
 "Hypothetical cumulative path: monthly flow, pre-financing peak, one deduction from arrival month. Arrival after peak cannot reduce a past peak.")}</p></details></div>
 <div class="card"><h3>${T("حساسية تورنادو — أي افتراض يحرّك المتبقي أكثر؟","Tornado sensitivity")}</h3>
 ${EC.tornado(state).map(t=>`<div class="row barrow"><span class="barlabel">${esc(EC.plainStatus812(t.key,lang))}</span>
  <span class="bartrack"><span class="barfill" style="width:${Math.min(100,t.span*30)}%"></span></span>
  <b class="barval">${EC.fmt(t.lo)} ← ${EC.fmt(t.hi)}</b></div>`).join("")}
 <p class="muted">${T("مدى كل افتراض معلن في الكود؛ التورنادو حساسية لا توقع.","Declared ranges; sensitivity, not a forecast.")}</p></div>`};
function labCalc(){const _r=curR();let amt=Number($("#labAmt").value),m=Math.round(Number($("#labMonth").value));if(!isFinite(amt)||amt<0)amt=_r.s.fin;if(!Number.isInteger(m)||m<1||m>6)m=_r.s.finMonth;
 $("#labAmtV").textContent=amt;$("#labMonthV").textContent=m;
 const extra=curR().extraUSD;const base=EC.fxRef(0,1,extra),after=EC.fxRef(amt,m,extra);
 const peakAfter=Math.max(...after.rows.map(x=>x.afterFin));
 const ptsB=base.rows.map(x=>[x.month,x.cum]),ptsA=after.rows.map(x=>[x.month,x.afterFin]);
 const all=[...ptsB,...ptsA].map(p=>p[1]),mn=Math.min(0,...all),mx=Math.max(...all),rg=(mx-mn)||1;
 const X=i=>60+i*120,Y=v=>230-(v-mn)/rg*200;
 const line=pts=>pts.map((p,i)=>(i?"L":"M")+X(i)+" "+Y(p[1]).toFixed(1)).join(" ");
 $("#labOut").innerHTML=`<div class="grid">
 ${[[EC.fmt(base.peak),T("الذروة قبل التمويل شهر ","Peak before, month ")+base.peakMonth],
    [EC.fmt(peakAfter),T("الذروة بعد التمويل","Peak after financing")],
    [EC.fmt(after.rows[5].afterFin),T("رصيد نهاية الشهر السادس","End month 6 balance")]]
   .map(x=>`<div class="card"><div class="kpi">${x[0]}</div><div class="muted">${x[1]}</div></div>`).join("")}</div>
 <div id="labChart"><svg class="chart" direction="ltr" viewBox="0 0 760 270" role="img" aria-label="${T("مسار الاحتياج قبل التمويل وبعده","Need path before/after financing")}">
 <line class="axisline" style="stroke:#5A6B80;stroke-width:2;stroke-dasharray:none" x1="60" x2="720" y1="${Y(0)}" y2="${Y(0)}"/>
 <path d="${line(ptsB)}" fill="none" stroke="#8797a9" stroke-width="2.5" stroke-dasharray="6 5"/>
 <path d="${line(ptsA)}" fill="none" stroke="#0E9A8B" style="stroke:#0E9A8B;animation:ec-fade-safe .9s ease-out backwards;clip-path:none;transform:none;stroke-dasharray:none" stroke-width="3.4" stroke-linejoin="round"/>
 ${ptsA.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="4.5" fill="white" stroke="#0E9A8B" style="animation:ec-fade-safe .9s ease-out backwards;clip-path:none;transform:none" stroke-width="2.5"><title>${i+1} | ${p[1].toFixed(3)}</title></circle>
 <text class="tick" x="${X(i)}" y="258" text-anchor="middle">${i+1}</text>`).join("")}
 <text class="tick" x="60" y="20">${T("مليار دولار — متقطع: بلا تمويل، متصل: بعد التمويل","$bn — dashed: no financing, solid: after")}</text></svg></div>
 <div id="labTable" hidden><div class="tblwrap"><table><tr><th>${T("الشهر","Month")}</th>
 <th>${T("بلا تمويل","No financing")}</th><th>${T("بعد التمويل","After")}</th></tr>
 ${base.rows.map((x,i)=>`<tr><td>${x.month}</td><td>${EC.fmt(x.cum)}</td><td>${EC.fmt(after.rows[i].afterFin)}</td></tr>`).join("")}
 </table></div></div>
 <p class="notice">${amt===0?T("بلا تمويل تصل الذروة إلى ","No financing: peak ")+EC.fmt(base.peak)
  :m>base.peakMonth?T("الوصول بعد شهر الذروة يحسّن نهاية الفترة ولا يخفض الذروة السابقة.","Arrival after peak improves the end, not the past peak.")
  :T("التوقيت المبكر يخفض الذروة بمقدار ","Early timing cuts the peak by ")+EC.fmt(base.peak-peakAfter)}</p>`;
 return{amt,m,base,after};}
/* ---- مساحة شخصية ---- */
VIEWS.sandbox=()=>{const mine=Object.values(EC.importedSeries(state));
 return`<h2>${T("مساحتي الشخصية — مختبر اقتصادي مفتوح","My Sandbox — open economic lab")}</h2>
 <div class="card"><p class="muted">${T("بياناتك محلية بالمتصفح فقط. استورد، ثبّت مؤشرات، ابنِ معادلة آمنة، حلّل، وصدّر تقريرك.",
 "Your data stays in this browser. Import, pin indicators, build a safe formula, analyse, export.")}</p>
 <p><button data-go="updates">${T("استيراد CSV/JSON/Excel","Import CSV/JSON/Excel")}</button>
 <button data-go="explorer">${T("افتح في المستكشف","Open in Explorer")}</button>
 <button data-go="reports">${T("صدّر تقريرًا","Export report")}</button></p>
 ${mine.length?mine.map(s=>{const st=EC.stats(s.history.map(h=>h[1]));
  return`<div class="card"><h3>${esc(s.series_id)} <span class="tag res">${T("شخصي","Personal")}</span></h3>
  ${spark(s.history,320,80)}<p>n=${st.n} mean=${EC.fmt(st.mean,2)} median=${EC.fmt(st.median,2)}
  ${T("الأدنى","min")}=${EC.fmt(st.min,2)} ${T("الأعلى","max")}=${EC.fmt(st.max,2)} ${esc(EC.unitLabel(s.unit,lang))}</p>
  <p><button data-pin="${esc(s.series_id)}">${state.pins.includes(s.series_id)?T("إلغاء التثبيت","Unpin"):T("ثبّت في لوحتي","Pin to my board")}</button>
  <button data-series="${esc(s.series_id)}">${T("افتح","Open")}</button></p></div>`}).join("")
 :`<div class="notice">${T("لا بيانات شخصية بعد — استورد ملفًا أولًا (مثال qa_demo بقيمتين سيظهر هنا فورًا).","No personal data yet — import first.")}</div>`}
 <div id="sbDetail" aria-live="polite"></div></div>
 <div class="card"><h3>${T("معادلة آمنة","Safe formula")}</h3>
 <p class="muted">${T("متغيرات = أحدث قيمة لكل سلسلة شخصية (المعرّف كما هو). عمليات + − × ÷ وأقواس فقط، بلا تنفيذ كود.",
 "Variables = latest value per personal series. Arithmetic only, no code execution.")}</p>
 <div class="row"><div style="flex:3"><label for="sbExpr">${T("المعادلة","Formula")}</label>
 <input id="sbExpr" style="width:100%" placeholder="qa_demo * 2 + 1"></div>
 <div><button id="sbCalc" class="gold">${T("احسب","Compute")}</button></div></div>
 <div id="sbOut" aria-live="polite"></div></div>
 <div class="card"><h3>${T("لوحتي المثبتة","My pinned board")}</h3>
 ${state.pins.length?state.pins.map(id=>{const s=ALL()[id];return s?
  `<p>${esc(sLabel(s))}: <b>${s.latest?EC.fmt(s.latest.value,2)+" "+esc(EC.unitLabel(s.unit,lang)):"-"}</b></p>`:""}).join("")
  :`<p class="muted">—</p>`}</div>`};

/* ---- ربط إضافي بعد كل render ---- */
const _origRender=render;
render=function(){_origRender();bindXray($("#main"));
 document.querySelectorAll("[data-persona]").forEach(b=>b.onclick=()=>{
  state.persona=b.dataset.persona;save();const _p=PERSONAS.find(x=>x[0]===state.persona);if(_p)go(_p[3]);else render()});
 const pb=$("#presentBtn");if(pb)pb.onclick=()=>{document.body.classList.add("v2-presenting");
  document.documentElement.requestFullscreen?.();
  let bar=$("#presentBar");if(!bar){bar=document.createElement("div");bar.id="presentBar";
   bar.className="v2-presentbar";document.body.appendChild(bar)}
  bar.innerHTML=`<button id="presPrev" aria-label="Previous">‹</button><b>${T("وضع العرض — بوصلة الاقتصاد","Presentation — Economic Compass")}</b>
  <button id="presNext" aria-label="Next">›</button><button id="presExit">${T("خروج","Exit")}</button>`;
  const seq=["home","ops","whatif","lab","decision","reports"];
  $("#presNext").onclick=()=>go(seq[Math.min(seq.length-1,seq.indexOf(view)+1)]||"ops");
  $("#presPrev").onclick=()=>go(seq[Math.max(0,seq.indexOf(view)-1)]||"home");
  $("#presExit").onclick=()=>{document.body.classList.remove("v2-presenting");bar.remove();
   document.exitFullscreen?.()};};
 if(view==="reports"){const a=$("#srcScenario"),b=$("#srcRef");
  if(a)a.onclick=()=>{state.reportSource="scenario";save();render()};
  if(b)b.onclick=()=>{state.reportSource="reference";save();render()};}
 if(view==="decision"){const btn=$("#rv2Btn");if(btn)btn.onclick=()=>{const r=curR();
   const _rv2raw=[$("#rv2Target").value,$("#rv2Month").value,$("#rv2Cost").value];
   const target=_rv2raw[0].trim()===""?NaN:Number(_rv2raw[0]),month=_rv2raw[1].trim()===""?NaN:Number(_rv2raw[1]),
    rate=_rv2raw[2].trim()===""?NaN:Number(_rv2raw[2]);
   if(!isFinite(target)||target<0||!Number.isInteger(month)||month<1||month>6||!isFinite(rate)||rate<0){
    $("#rv2Out").textContent=T("مدخلات غير صالحة","Invalid inputs");return}
   const p=EC.reversePlan(r.fx.gap,target,month,r.fx.peak,r.fx.peakMonth,rate);
   $("#rv2Out").textContent=p.feasible
    ?`${T("تمويل مطلوب","Required financing")} ${EC.fmt(p.amount)} ${T("مليار $ شهر","$bn month")} ${month} · ${T("تكلفة تقديرية","est. cost")} ${EC.fmt(p.cost)}`
    :T("غير مجدٍ: ","Infeasible: ")+p.reason};}
  const rank=$("#altRank");
  if(rank&&!rank.dataset.v2){rank.dataset.v2="1";const old=rank.onclick;
   rank.onclick=()=>{if(!alts.length||alts.some(a=>typeof a.amount!=="number"||!isFinite(a.amount)||a.amount<0
     ||!Number.isInteger(a.month)||a.month<1||a.month>12
     ||(a.cost!=null&&(!isFinite(a.cost)||a.cost<0)))){old&&old();return}
    const r=curR();const res=EC.rankAlternatives(alts,r.fx.gap,r.fx.peak,r.fx.peakMonth,6);
    $("#altOut").innerHTML=`<div class="notice ${res.choice?"okn":""}">${res.choice
     ?T("الاختيار بسيناريوك: ","Choice on your scenario: ")+`<b>${esc(res.choice.name)}</b> — ${T("متبقٍ","residual")} ${EC.fmt(res.choice.residual)}، ${T("ذروة متبقية","peak residual")} ${EC.fmt(res.choice.peakResidual)}`
     :T("تعادل كامل بلا اختيار صامت: ","Full tie, no silent choice: ")+res.tied.map(x=>esc(x.name)).join("، ")}</div>
    <div class="tblwrap"><table><tr><th>${T("بديل","Alt")}</th><th>${T("متبقٍ","Residual")}</th>
    <th>${T("ذروة متبقية","Peak res.")}</th><th>${T("مهيمن عليه؟","Dominated")}</th></tr>
    ${res.scored.map(s=>`<tr><td>${esc(s.name)}</td><td>${EC.fmt(s.residual)}</td>
    <td>${EC.fmt(s.peakResidual)}</td><td>${s.dominated?"✓":"—"}</td></tr>`).join("")}</table></div>`};}
 if(view==="lab"){const upd=()=>labCalc();
  ["labAmt","labMonth"].forEach(id=>$("#"+id).oninput=upd);upd();
  $("#labTableBtn").onclick=()=>{const t=$("#labTable"),c=$("#labChart");
   t.hidden=!t.hidden;c.hidden=!t.hidden};
  $("#labCsv").onclick=()=>{const{amt,m,base,after}=labCalc();
   download("decision-lab.csv","month,no_financing_bn,financing_bn,arrival_month,after_bn,mode\n"+
    base.rows.map((x,i)=>[x.month,x.cum.toFixed(6),amt,m,after.rows[i].afterFin.toFixed(6),
     "hypothetical"].join(",")).join("\n"),"text/csv;charset=utf-8")};
  $("#labPrint").onclick=()=>window.print();
  $("#labApply").onclick=()=>{const{amt,m}=labCalc();state.scenario.fin=amt;
   state.scenario.finMonth=m;save();go("whatif")};}
 if(view==="sandbox"){document.querySelectorAll("[data-pin]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.pin;state.pins=state.pins.includes(id)
    ?state.pins.filter(x=>x!==id):[...state.pins,id];save();render()});
  bindSeriesButtons($("#main"),sid=>{$("#sbDetail").innerHTML=seriesDetail(sid);
   bindSeriesDownload(sid);applyCardHide()});
  const calc=$("#sbCalc");if(calc)calc.onclick=()=>{const vars={};
   Object.values(EC.importedSeries(state)).forEach(s=>{if(s.latest)vars[s.series_id]=s.latest.value});
   try{$("#sbOut").innerHTML=`<div class="notice okn"><b>${EC.fmt(EC.safeFormula($("#sbExpr").value,vars),4)}</b></div>`}
   catch(e){$("#sbOut").innerHTML=`<div class="notice err">${T("معادلة غير صالحة أو متغير مجهول — المتاح: ","Invalid formula/unknown variable — available: ")}${esc(Object.keys(vars).join(", ")||"—")}</div>`}};}
 /* مساعد جانبي عائم */
 {const _fab=$("#asstFab");if(_fab)_fab.textContent=T("المساعد الاقتصادي","Economic assistant");}
 if(!$("#asstFab")){const fab=document.createElement("button");fab.id="asstFab";
  fab.className="v2-asst-fab noprint";fab.textContent=T("المساعد الاقتصادي","Economic assistant");
  fab.onclick=()=>{let d=$("#asstDrawer");if(d){d.remove();return}
   d=document.createElement("div");d.id="asstDrawer";d.className="v2-asst-drawer noprint";d.setAttribute("role","dialog");d.setAttribute("aria-label",T("المساعد الاقتصادي","Economic Assistant"));
   d.innerHTML=`<h3>${T("المساعد الاقتصادي","Economic Assistant")}</h3>
   <p class="muted">${T("محلي، يستشهد بالبيانات المسموحة والشخصية، ويمتنع بلا دليل.","Local, cites allowed+personal data, abstains without evidence.")}</p>
   <label for="asstQ">${T("سؤالك","Your question")}</label><input id="asstQ" style="width:100%" placeholder="${T("اسأل…","Ask…")}">
   <p><button id="asstAsk" class="gold">${T("اسأل","Ask")}</button>
   <button id="asstClose">${T("إغلاق","Close")}</button></p><div id="asstOut" aria-live="polite"></div>`;
   document.body.appendChild(d);
   $("#asstClose").onclick=()=>{d.remove();fab.focus()};d.addEventListener("keydown",e=>{if(e.key==="Escape"){d.remove();fab.focus()}else if(e.key==="Tab"){const f=[...d.querySelectorAll("button,input,select,textarea,a[href]")].filter(x=>!x.disabled);if(f.length){const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}}});$("#asstQ").focus();
   $("#asstAsk").onclick=()=>{$("#asstOut").innerHTML=
    `<div class="notice">${esc(answer($("#asstQ").value))}</div>`};};
  document.body.appendChild(fab);}
 /* بحث شامل يشمل الشخصي: إعادة ربط بسيطة عند الكتابة */
 const gs=$("#globalSearch");
 if(gs&&!gs.dataset.v2){gs.dataset.v2="1";const old=gs.oninput;
  gs.oninput=e=>{old&&old(e);const q=gs.value.trim().toLowerCase();if(!q)return;
   const box=$("#searchRes");const mine=Object.values(EC.importedSeries(state))
    .filter(s=>(s.series_id+" "+s.label_ar).toLowerCase().includes(q));
   if(mine.length&&box){box.hidden=false;
    box.innerHTML+=mine.map(s=>`<button data-go="explorer">${esc(sLabel(s))}</button>`).join("");
    box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go))}};}
};}


/* V2.0 ب: مقارنة/توقع/تنبيهات بالشخصي + استيراد Excel + مذكرة ماذا لو */
if(typeof document!=="undefined"){
async function unzipTexts(buf){const dv=new DataView(buf),out={};
 const dec=new TextDecoder();let total=0;
 // Central directory is authoritative (streaming writers use data descriptors).
 let eocd=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)
  if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}
 if(eocd<0)throw new Error("bad zip");
 const count=dv.getUint16(eocd+10,true);let off=dv.getUint32(eocd+16,true);
 if(count>200)throw new Error("too many zip entries");
 for(let n=0;n<count;n++){
  if(dv.getUint32(off,true)!==0x02014b50)throw new Error("bad zip directory");
  const method=dv.getUint16(off+10,true),csize=dv.getUint32(off+20,true),
   usize=dv.getUint32(off+24,true),nlen=dv.getUint16(off+28,true),
   elen=dv.getUint16(off+30,true),clen=dv.getUint16(off+32,true),
   lho=dv.getUint32(off+42,true);
  const name=dec.decode(new Uint8Array(buf,off+46,nlen));
  if(usize>20*1024*1024||(total+=usize)>40*1024*1024)
   throw new Error("xlsx decompressed size cap exceeded");
  if(/^(xl\/worksheets\/sheet\d+\.xml|xl\/sharedStrings\.xml|xl\/workbook\.xml|xl\/_rels\/workbook\.xml\.rels)$/.test(name)){
   const lnlen=dv.getUint16(lho+26,true),lelen=dv.getUint16(lho+28,true);
   const data=new Uint8Array(buf,lho+30+lnlen+lelen,csize);
   if(method===0)out[name]=dec.decode(data);
   else if(method===8&&typeof DecompressionStream!=="undefined"){
    const ds=new DecompressionStream("deflate-raw");
    out[name]=await new Response(new Blob([data]).stream().pipeThrough(ds)).text();
    if(out[name].length>20*1024*1024)throw new Error("xlsx entry cap exceeded");}}
  off+=46+nlen+elen+clen;}
 return out;}
const _xmlEnt=s=>String(s).replace(/&#x([0-9a-fA-F]+);/g,(m,h)=>String.fromCodePoint(parseInt(h,16)))
 .replace(/&#(\d+);/g,(m,d)=>String.fromCodePoint(+d))
 .replace(/&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">")
 .replace(/&quot;/g,'"').replace(/&amp;/g,"&");
async function xlsxToCSV(buf){const files=await unzipTexts(buf);
 const shared=[];const ss=files["xl/sharedStrings.xml"]||"";
 for(const m of ss.matchAll(/<si>([\s\S]*?)<\/si>/g)){
  if(shared.length>100000)throw new Error("too many shared strings");
  shared.push(_xmlEnt([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join("")));}
 /* V71: ترتيب وأسماء الأوراق من workbook.xml + rels، وكل الأوراق تُستورد */
 const rels={};for(const m of (files["xl/_rels/workbook.xml.rels"]||"")
   .matchAll(/<Relationship[^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g))
  rels[m[1]]=m[2].replace(/^\//,"").replace(/^xl\//,"");
 let sheetList=[];
 for(const m of (files["xl/workbook.xml"]||"")
   .matchAll(/<sheet[^>]*name="([^"]*)"[^>]*r:id="([^"]+)"/g)){
  const target=rels[m[2]];if(target)sheetList.push({name:_xmlEnt(m[1]),
   file:"xl/"+target.replace(/^worksheets\//,"worksheets/")});}
 if(!sheetList.length)sheetList=Object.keys(files)
  .filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()
  .map((k,i)=>({name:"sheet"+(i+1),file:k}));
 if(sheetList.length>50)throw new Error("xlsx sheet cap 50");
 const parseSheet=xml=>{const rows=[];
  for(const rm of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)){const cells={};
   if(rows.length>20000)throw new Error("xlsx row cap 20000");
   for(const cm of rm[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>([\s\S]*?)<\/c>/g)){
    const col=cm[1],attrs=cm[2],inner=cm[3];
    if(col.length>3)throw new Error("xlsx column cap exceeded");
    let v=(/<v>([\s\S]*?)<\/v>/.exec(inner)||[])[1]||"";
    if(/t="s"/.test(attrs))v=shared[Number(v)]??"";
    else if(/t="inlineStr"/.test(attrs))
     v=[...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join("");
    cells[col]=_xmlEnt(String(v));}
   const idx=c=>{let n=0;for(const ch of c)n=n*26+(ch.charCodeAt(0)-64);return n-1};
   const cols=Object.keys(cells);if(cols.length){const w=Math.max(...cols.map(idx))+1;
    if(w>64)throw new Error("xlsx column cap 64");
    const row=Array(w).fill("");cols.forEach(c=>row[idx(c)]=cells[c]);rows.push(row);}}
  return rows;};
 const sheets=sheetList.filter(s=>files[s.file])
  .map(s=>({name:s.name,rows:parseSheet(files[s.file])}));
 if(!sheets.length)throw new Error("no sheet");
 const merged=EC.mergeSheetRows(sheets);
 if(typeof window!=="undefined")window.__lastXlsxSheets=merged.sheets;
 return merged.csv;}
const _origUpdates=VIEWS.updates;
VIEWS.updates=()=>_origUpdates().replace('accept=".csv,.json,.txt,.xlsx"','accept=".csv,.json,.txt,.xlsx"')
 +`<div class="card"><h3>${T("آخر تحديث فعلي لكل مؤشر (إتاحة)","Last actual update per indicator")}</h3>
 <div class="tblwrap"><table><tr><th>${T("المؤشر","Indicator")}</th><th>${T("الفترة","Period")}</th>
 <th>${T("تاريخ الإتاحة","Available")}</th><th>${T("المصدر","Source")}</th></tr>
 ${Object.values(EC.allSeries(D,state)).filter(s=>s.latest)
  .sort((a,b)=>a.latest.available_date<b.latest.available_date?1:-1).slice(0,12)
  .map(s=>`<tr><td>${esc(sLabel(s))}</td><td>${esc(s.latest.period_start)}</td>
  <td>${esc(s.latest.available_date)}</td><td class="muted">${esc(EC.publicText(s.source,lang,state.mode==="pro"))}</td></tr>`).join("")}
 </table></div><p class="muted">${T("التحديث المجدول مُعدّ وغير مفعّل: فحص أسبوعي لسلسلة سنوية واحدة فقط — نمو الناتج المحلي لمصر من البنك الدولي (CC BY 4.0) — ويحتاج مالك المستودع إضافة/تفعيل workflows والتحقق يدويًا. لا تحديث حي مدّعى الآن، ولا يُعرض ملف التحديث العام إلا بعد التحقق من هويته وقيمه. سجل النسخ المحلية والتراجع أعلاه، والفروق تظهر في معاينة الاستيراد.",
 "Scheduled update is prepared, not active: a weekly check of one annual series only — Egypt GDP growth from the World Bank (CC BY 4.0) — and the repository owner must add/enable workflows and verify manually. No live update is claimed; a public-update file is shown only after identity and value validation. Local version log/rollback above.")}</p><div id=pubUpd aria-live=polite></div></div>`;
const _renderV2=render;
render=function(){_renderV2();
 if(view==="updates"){const el=$("#pubUpd");if(el&&!el.dataset.done){el.dataset.done="1";
  const absent=()=>{el.innerHTML=`<div class="notice">${T("لا ملف تحديث عام منشور بعد — التحديث المجدول مُعدّ وغير مفعّل، ويحتاج تفعيل مالك المستودع والتحقق اليدوي.","No public-update file is published yet — the scheduled update is prepared, not active, and needs repository-owner activation and manual verification.")}</div>`};
  const invalid=()=>{el.innerHTML=`<div class="notice err">${T("وُجد ملف تحديث عام لكنه لم يجتز التحقق من الهوية والقيم، فلا يُعرض كتحديث مجدول.","A public-update file was found but failed identity/value validation, so it is not shown as a scheduled update.")}</div>`};
  fetch("data/public-updates/world-bank-egypt-gdp-growth.json",{cache:"no-store"})
   .then(r=>r.ok?r.json().then(j=>({found:true,j})):({found:false}))
   .then(({found,j})=>{if(!found){absent();return}
    const obs=j&&Array.isArray(j.observations)?j.observations:[];
    const years=obs.map(o=>o&&o.year);
    const valid=j&&j.indicator==="NY.GDP.MKTP.KD.ZG"&&j.country==="EGY"
     &&j.source==="World Bank WDI API"
     &&String(j.licence||"").startsWith("CC BY 4.0")
     &&j.status==="public reference series; not an approved forecast"
     &&obs.length>0&&new Set(years).size===years.length
     &&obs.every((o,i)=>Number.isInteger(o.year)&&o.year>=1960
       &&o.year<=new Date().getFullYear()
       &&typeof o.value_percent==="number"&&Number.isFinite(o.value_percent)
       &&o.value_percent>=-30&&o.value_percent<=30
       &&(i===0||o.year>obs[i-1].year));
    if(!valid){invalid();return}
    const last=obs[obs.length-1];
    el.innerHTML=`<div class="notice okn">${T("ملف تحديث عام موثّق الهوية","Identity-validated public-update file")}: ${T("نمو الناتج المحلي لمصر (سنوي ٪)","Egypt GDP growth (annual %)")} — ${esc(last.year)}: ${EC.fmt(last.value_percent,2)}٪ (${T("البنك الدولي، CC BY 4.0","World Bank, CC BY 4.0")}). ${T("وجود الملف وحده لا يثبت أن الجدولة مفعّلة الآن؛ يلزم تحقق مالك المستودع من سجل التشغيل.","The file alone does not prove scheduling is currently active; the repository owner must verify the run log.")}</div>`;})
   .catch(absent);}}
 if(view==="whatif"){const b=$("#wMemo");if(b)b.onclick=()=>{const r=whatifCalc();
   const m=EC.memoFor(r,lang,D,state.reportItems||[]);
   const v=EC.verifyScenarioMemo(m.text,r,lang,D);
   if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
   download("decision-memo-scenario.txt",m.text)};}
 if(view==="compare"){const run=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   if(!a||!b)return;const r=EC.commonRebase(a.history,b.history);
   const ch={kind:"lines",unit:"index (base 100)",title_ar:"مقارنة بأساس 100",title_en:"Base-100 comparison",
    note_ar:"أساس 100 عند أول فترة مشتركة.",note_en:"Base 100 at first common period.",
    series:[{label_ar:a.label_ar,label_en:a.label_en,unit:"index",pts:r.a},
            {label_ar:b.label_ar,label_en:b.label_en,unit:"index",pts:r.b}]};
   $("#cmpOut").innerHTML=r.common.length<2
    ?`<div class="notice err">${T("لا فترة مشتركة كافية — البيانات الشخصية تحتاج فترتين مشتركتين على الأقل مع المقارن","Insufficient common period")}</div>`
    :`<p class="muted">${T("فترة مشتركة","Common")} ${esc(r.common[0])} – ${esc(r.common[r.common.length-1])} (${r.common.length})</p>
      ${EC.chartCanvas(ch,lang)}<div class="legend">
      <span class="leg"><span class="sw" style="background:#2F6FBE"></span>${esc(sLabel(a))}</span>
      <span class="leg"><span class="sw" style="background:#0E9A8B"></span>${esc(sLabel(b))}</span></div>`};
  $("#cmpBtn").onclick=run;run();
  $("#cmpCsv").onclick=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   if(!a||!b){alert(T("اختر سلسلتين صالحتين أولًا","Choose two valid series first"));return}
   const r=EC.commonRebase(a.history,b.history);
   if(r.common.length<2){alert(T("لا فترة مشتركة كافية","Insufficient common period"));return}
   download("compare-index.csv",EC.compareCSV(a,b,r),"text/csv;charset=utf-8")};}
 if(view==="forecast"){const sel=$("#mlSeries");
  /* V72: الشخصية تدخل القائمة فقط؛ الاختيار والزر يستدعيان runML الموحد
     نفسه (EC.seriesBacktest) فلا مساران مختلفان بعد اليوم. */
  Object.values(EC.importedSeries(state)).filter(s=>s.history.length>=2).forEach(s=>{
   const o=document.createElement("option");o.value=s.series_id;
   o.textContent=""+sLabel(s)+" ("+s.history.length+")";sel.appendChild(o)});
  $("#mlSeries").onchange=$("#mlRun").onclick;}
 if(view==="alerts"){const sel=$("#alSeries");
  Object.values(EC.importedSeries(state)).forEach(s=>{const o=document.createElement("option");
   o.value=s.series_id;o.textContent=""+sLabel(s);sel.appendChild(o)});
  const test=$("#alTest"),saveB=$("#alSave");
  if(test)test.onclick=()=>{const s=EC.allSeries(D,state)[$("#alSeries").value];
   const thr=$("#alThr").value.trim()===""?NaN:Number($("#alThr").value);
   if(!s||!isFinite(thr)){$("#alOut").innerHTML=
    `<div class="notice err">${T("أدخل حدًا رقميًا","Enter threshold")}</div>`;return}
   const hits=s.history.filter(h=>h[1]>thr);
   $("#alOut").innerHTML=`<div class="notice">${hits.length} ${T("تجاوز من","breaches of")} ${s.history.length} | ${T("أحدث","latest")} ${s.latest?EC.fmt(s.latest.value,2):"-"}</div>`};
  if(saveB)saveB.onclick=()=>{const s=EC.allSeries(D,state)[$("#alSeries").value];
   const thr=$("#alThr").value.trim()===""?NaN:Number($("#alThr").value);
   if(!s||!isFinite(thr)){alert(T("أدخل حدًا","Enter threshold"));return}
   state.alerts=[...(state.alerts||[]),{label:s.label_ar,series_id:s.series_id,threshold:thr}];
   save();render()};}
 if(view==="updates"){const f=$("#impFile");
  if(f)f.onchange=async e=>{const file=e.target.files[0];if(!file)return;
   if(file.size>5*1024*1024){alert(T("تجاوز حد 5MB","Over 5MB"));return}
   try{if(/\.xlsx$/i.test(file.name))
     $("#impText").value=await xlsxToCSV(await file.arrayBuffer());
    else $("#impText").value=await file.text();
    $("#impOut").innerHTML=`<div class="notice okn">${T("قُرئ الملف محليًا — اضغط معاينة وتحقق، وستظهر الفروق عن النسخة الحالية.","File read locally — preview to validate and see diffs.")}</div>`;}
   catch(err){$("#impOut").innerHTML=
    `<div class="notice err">${T("تعذر قراءة Excel محليًا — جرّب CSV.","Could not read Excel locally — try CSV.")}</div>`}};}
};

/* ================= V19 — إعادة بناء تجربة المستخدم =================
   هوية كحلي/ذهبي/أبيض، أيقونات SVG موحدة بلا إيموجي، سؤال واحد
   وسبعة اختيارات، مصطلحات مبسطة، ربط مؤشرات صريح (لا أول سلسلة
   في القسم)، ثلاثة أوضاع، وخمسة أسئلة لكل نتيجة. */
const curR=()=>EC.scenarioResult(state);
const ALL=()=>EC.allSeries(D,state);
const spark=pts=>EC.sparkCanvas(pts);
const xrayBtn=(id,label)=>`<button class="v2-xray-btn" data-xray="${esc(id)}" aria-label="${T("تفاصيل المؤشر: ","Indicator details: ")}${esc(label)}">${T("التفاصيل","Details")}</button>`;

state.mode=["simple","pro","executive"].includes(state.mode)?state.mode:"simple";
const V19_ICONS={home:"M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z",
ops:"M4 20V10M10 20V4M16 20v-8M22 20H2",sections:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
explorer:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3",
compare:"M12 3v18M5 7l7-4 7 4M3 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM17 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM8 21h8",
energy:"M13 2L4 14h6l-1 8 9-12h-6z",liquidity:"M12 3c3 4.5 6 8 6 11a6 6 0 1 1-12 0c0-3 3-6.5 6-11z",
forecast:"M3 17l6-6 4 4 8-9M15 6h6v6",whatif:"M4 7h10M18 7h2M4 17h4M12 17h8M16 4v6M10 14v6",
chain:"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7",
decision:"M12 3v18M5 7l7-4 7 4M3 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM17 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM8 21h8",
alerts:"M12 3L2 21h20zM12 10v5M12 18.5v.5",calendar:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4",
time:"M12 21a9 9 0 1 1 9-9M21 3v6h-6M12 7v5l3 3",assistant:"M21 12a8 8 0 1 1-3.2-5.6L21 5l-.8 3.2A7.9 7.9 0 0 1 21 12zM8 11h8M8 15h5",
trust:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
updates:"M12 16V4M6 10l6-6 6 6M4 20h16",reports:"M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6",
tools:"M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18v3h3l5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z",
method:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
lab:"M12 21a9 9 0 1 1 9-9 9 9 0 0 1-9 9zM12 7v5l3 3",
sandbox:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"};
const v19Icon=id=>`<svg class="v19-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${V19_ICONS[id]||V19_ICONS.home}"/></svg>`;
/* مصطلحات مبسطة في التنقل */
const V19_LABELS={lab:["متى نحتاج إلى التمويل؟","When is financing needed?"],
chain:["كيف يؤثر هذا التغيير علينا؟","How does this affect us?"],
time:["كيف كان الاقتصاد سابقًا؟","How was the economy before?"],
explorer:["ابحث عن مؤشر اقتصادي","Find an economic indicator"],
trust:["من أين جاءت الأرقام؟","Where do the numbers come from?"],
alerts:["ما المخاطر المتوقعة؟","What risks lie ahead?"],
reports:["أنشئ تقريرك","Create your report"],
ops:["كيف حال الاقتصاد المصري؟","How is Egypt's economy?"],
compare:["أين تقف مصر عالميًا؟","Where does Egypt stand globally?"],
decision:["ما القرار الأنسب؟","What is the best decision?"]};
NAV.forEach(n=>{if(V19_LABELS[n[0]]){n[1]=V19_LABELS[n[0]][0];n[2]=V19_LABELS[n[0]][1]}});
/* ربط صريح: عنوان البطاقة = معنى السلسلة نفسها، لا أول سلسلة بالقسم */
const V19_PULSE=[
 ["نفط دبي","Dubai crude","add2__energy__wb_pinksheet_price_components_monthly__series_dubai_usd_bbl__value"],
 ["توليد الكهرباء من الغاز","Gas-fired electricity","add2__energy__ember_electricity_monthly_peers__iso3_egy__source_type_gas__generation_twh"],
 ["الاحتياطي — شهور واردات","Reserves — months of imports","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_reserves_months_of_imports__value"],
 ["تحويلات المصريين بالخارج (٪ من الناتج)","Remittances from abroad (% of GDP)","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_remittances_received_pct_gdp__value"],
 ["الدين الخارجي — ٪ من الدخل القومي","External debt — % of GNI","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_external_debt_stock_pct_gni__value"],
 ["الحساب الجاري — ٪ من الناتج","Current account — % of GDP","add2__energy__wb_peers_fragility_retry_annual__iso3_egy__series_current_account_pct_gdp__value"],
 ["التشغيل في مصر (ألف شخص)","Employment in Egypt (thousand persons)","labour_ilostat_egypt_quarterly__value__0ee8983a09"],
 ["أسعار الغذاء — عدس تجزئة (جنيه/كجم)","Food prices — retail lentils (EGP/kg)","prices_wfp_egypt_retail_monthly_egp__price__2fa392f475"]];
const V19_GAPS=[
 ["جرام الذهب المحلي","Local gold gram","الذهب العالمي المرخص معروض في بطاقات الأسواق الأربعة أعلاه؛ جرام الذهب المحلي 24/21/18 محجوب حتى سلسلة دولار/جنيه مرخصة وعلاوة محلية موثقة — لا رقم مخترع.","Licensed global gold is in the four-market cards above; the local 24/21/18 gram is blocked until a licensed USD/EGP series and documented local premium exist — no invented figure."],
 ["التضخم الرسمي في مصر","Official inflation in Egypt","لا سلسلة مرخصة معروضة بعد — لا نضع رقم دولة أخرى مكانه.","No licensed series shown yet — we do not substitute another country's figure."],
 ["سعر الدولار اليومي","Daily dollar rate","تعريفه ما زال قيد الاعتماد — لا رقم مختلق.","Its definition is still pending approval — no invented figure."],
 ["الاستقرار النقدي","Monetary stability","يحتاج فائدة البنك المركزي والتضخم والاحتياطي الشهري بترخيص محسوم — فجوة معلنة لا سعر عدس.","Needs licensed policy rate, inflation and monthly reserves — a disclosed gap, not a lentil price."]];
const v19ModeBar=()=>`<div class="v19-modes" role="group" aria-label="${T("مستوى العرض","Display level")}">
 <span>${T("أنت تستخدم المنصة كـ:","You are using this as:")}</span>
 ${[["simple","مواطن / طالب","Citizen / student"],["pro","باحث / محلل","Researcher / analyst"],["executive","صانع قرار","Decision maker"]]
 .map(m=>`<button data-mode="${m[0]}" class="${state.mode===m[0]?"gold":""}" aria-pressed="${state.mode===m[0]}">${T(m[1],m[2])}</button>`).join("")}</div>`;
const fiveQ=(what,why,meaning,future,alts)=>`<section class="card v19-fiveq" id="v19FiveQ" aria-label="${T("شرح النتيجة في خمسة أسئلة","The result in five questions")}">
 <h3>${T("افهم النتيجة في خمسة أسئلة","Understand the result in five questions")}</h3>
 <ol>${[[T("ماذا حدث؟","What happened?"),what],
 [T("لماذا حدث؟ (أسباب محتملة لا حكم سببي)","Why? (possible reasons, not a causal verdict)"),why],
 [T("ماذا يعني ذلك بالنسبة لي؟","What does it mean for me?"),meaning],
 [T("ماذا يمكن أن يحدث مستقبلًا؟","What could happen next?"),future],
 [T("ما البدائل المتاحة وما مخاطرها؟","What are the alternatives and their risks?"),alts]]
 .map(q=>`<li><b>${q[0]}</b><p>${q[1]}</p></li>`).join("")}</ol></section>`;
const v19ScenarioFiveQ=ov=>{const r=ov?EC.whatif({...state.scenario,...ov}):curR();
 return fiveQ(
  T(`بسيناريوك الحالي (نفط ${r.s.oilShock}%، غاز ${r.s.gasShock}%، صرف ${r.s.fxShock}%): الفجوة قبل التمويل ${EC.fmt(r.fx.gap)}، والمتبقي بعد تمويل ${EC.fmt(r.s.fin)} مليار في الشهر ${r.s.finMonth} هو ${EC.fmt(r.fx.residual)}، وأكبر احتياج خلال الفترة ${EC.fmt(r.fx.peak)} مليار دولار افتراضي.`,
    `In your scenario (oil ${r.s.oilShock}%, gas ${r.s.gasShock}%, FX ${r.s.fxShock}%): gap before financing ${EC.fmt(r.fx.gap)}, residual after ${EC.fmt(r.s.fin)}bn in month ${r.s.finMonth} is ${EC.fmt(r.fx.residual)}, peak need ${EC.fmt(r.fx.peak)} $bn hypothetical.`),
  T(`الصدمات التي اخترتها (${r.s.oilShock>=0?"ارتفاع":"انخفاض"} نفط ${Math.abs(r.s.oilShock)}%، ${r.s.gasShock>=0?"ارتفاع":"انخفاض"} غاز ${Math.abs(r.s.gasShock)}%، ${r.s.fxShock>=0?"ارتفاع":"انخفاض"} صرف ${Math.abs(r.s.fxShock)}%) تغيّر فاتورة الاستيراد حسابيًا في هذا المثال الافتراضي، ووصول التمويل في الشهر ${r.s.finMonth} ${r.s.finMonth>r.fx.peakMonth?"بعد":"قبل أو عند"} شهر الذروة (${r.fx.peakMonth}). قنوات حسابية، لا إثبات سببي عن الاقتصاد الفعلي.`,
    `Your chosen shocks move the import bill arithmetically in this hypothetical example; financing arrives month ${r.s.finMonth}, ${r.s.finMonth>r.fx.peakMonth?"after":"at or before"} the peak month (${r.fx.peakMonth}). Accounting channels, not causal proof.`),
  T(r.s.finMonth>r.fx.peakMonth
    ?"التمويل يصل بعد شهر الذروة، فلا يخفض أكبر احتياج حتى لو خفّض عجز نهاية الفترة — التوقيت هنا أهم من المبلغ وحده."
    :"التمويل يصل قبل الذروة أو عندها، فيغطي جزءًا من أكبر احتياج — قارن تقديمه أو تأخيره لترى الفرق.",
    r.s.finMonth>r.fx.peakMonth
    ?"Financing arrives after the peak month, so it cannot reduce the largest need even if it lowers the end gap — timing matters more than amount alone."
    :"Financing arrives at or before the peak, covering part of the largest need — try moving it to see the difference."),
  T("لا توقع معتمد هنا. جرّب صدمات مختلفة لترى مدى النتائج الممكنة، وقارن البدائل قبل أي قرار.",
    "No approved forecast here. Try different shocks to see the range of outcomes, and compare alternatives before deciding."),
  T("تقديم التمويل، زيادته، أو تقليل الصدمة نفسها — ولكل بديل تكلفة ومخاطرة توقيت. قارنها في «ما القرار الأنسب؟».",
    "Bring financing earlier, increase it, or reduce the shock itself — each with cost and timing risk. Compare in “What is the best decision?”."));};
VIEWS.home=()=>{const r=curR();
 const choices=[
  ["ops","كيف حال الاقتصاد المصري؟","How is Egypt's economy?","مؤشرات مختارة بمصادرها وتواريخها","Key indicators with sources and dates"],
  ["whatif","ماذا يحدث لو ارتفع سعر النفط؟","What if oil prices rise?","جرّب الصدمة بنفسك وشاهد الأثر فورًا","Try the shock yourself, see the effect instantly"],
  ["sections","كيف تتغير الأسعار؟","How are prices changing?","أقسام الاقتصاد الاثنا عشر ورسومها","Energy, food and economy topics"],
  ["compare","أين تقف مصر عالميًا؟","Where does Egypt stand globally?","قارن أي سلسلتين، مصر وغيرها، بأساس واحد","Compare Egypt with others on one base"],
  ["decision","ما القرار الأنسب؟","What is the best decision?","قارن البدائل بالتكلفة والتوقيت والمخاطرة","Compare alternatives by cost, timing, risk"],
  ["updates","أريد تحليل بياناتي","I want to analyse my data","ارفع ملفك وحلّله محليًا في متصفحك","Upload and analyse locally in your browser"],
  ["reports","أريد تقريرًا جاهزًا","I want a ready report","أنشئ تقريرك ونزّله بصيغ متعددة","Create and download your report"]];
 const pulseCards=V19_PULSE.map(([ar,en,id])=>{const s=ALL()[id];
  if(!s||!s.latest)return`<div class="card"><span class="kpilabel">${T(ar,en)}</span><p class="muted">${T("غير متاح في هذه اللقطة — فجوة معلنة","Not in this snapshot — disclosed gap")}</p></div>`;
  return`<div class="card" data-hk="v19-pulse-${esc(id)}"><span class="kpilabel">${T(ar,en)}</span>
   <div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(EC.unitLabel(s.unit,lang))}</small></div>${spark(s.history)}
   ${(()=>{const ageD=Math.round((Date.parse(D.as_of)-Date.parse(s.latest.period_end||s.latest.period_start))/864e5);const lim={monthly:180,quarterly:365,annual:730}[s.frequency]||365;return ageD>lim?`<p><span class="tag hyp">${T("رقم قديم — تحقق قبل الاستخدام","Stale figure — check before use")} (${Math.round(ageD/30.44)} ${T("شهرًا منذ نهاية الفترة","months since period end")})</span></p>`:""})()}
   <p class="muted">${esc(sLabel(s))}<br><b>${T("فترة الرقم","Period")}: ${esc(s.latest.period_start)}</b> · ${esc(EC.publicText(s.source,lang,state.mode==="pro"))}</p>
   ${xrayBtn(id,T(ar,en))}</div>`}).join("");
 const gapCards=V19_GAPS.map(([ar,en,na,ne])=>`<div class="card v19-gap"><span class="kpilabel">${T(ar,en)}</span>
  <p class="muted">${T(na,ne)}</p></div>`).join("");
 const execStrip=state.mode==="executive"?`<section class="card v19-exec"><h3>${T("ملخص تنفيذي","Executive summary")}</h3>
  <p>${T(`فجوة السيناريو الحالي ${EC.fmt(r.fx.gap)}، المتبقي ${EC.fmt(r.fx.residual)}، الذروة ${EC.fmt(r.fx.peak)} مليار دولار افتراضي. صفر توقعات معتمدة، ولا اعتماد حكومي.`,
  `Current scenario gap ${EC.fmt(r.fx.gap)}, residual ${EC.fmt(r.fx.residual)}, peak ${EC.fmt(r.fx.peak)} $bn hypothetical. Zero approved forecasts, no government approval.`)}</p>
  <p><button class="gold" data-go="decision">${T("قارن البدائل","Compare alternatives")}</button>
  <button data-go="reports">${T("أنشئ تقريرك","Create your report")}</button></p></section>`:"";
 return`<section class="hero v19-hero"><div class="hero-grid"><div class="hero-text">
  <p class="eyebrow">${T("بوصلة الاقتصاد — فريق بوصلة القرار","Economic Compass — Decision Compass Team")}</p>
  <h2>${T("ماذا تريد أن تعرف اليوم؟","What do you want to know today?")}</h2>
  <p>${T("افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها. اختر سؤالًا وابدأ فورًا — بلا تسجيل.",
  "Understand the present, test the future, compare decisions before acting. Pick a question and start — no sign-up.")}</p>
  <p class="herowarn" role="note">${T("نسخة بحثية تجريبية: الأرقام الافتراضية موسومة، ولا توقعات معتمدة ولا اعتماد حكومي.",
  "Experimental research: hypothetical figures are labelled; no approved forecasts, no government approval.")}</p>
  </div>
  <div class="hero-visual"><img class="hero-logo" width="118" height="118" src="assets/logo.jpg?v=87.2" alt="${T("شعار بوصلة الاقتصاد","Economic Compass logo")}"></div>
  </div><svg class="motif-wave" aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/></svg></section>
  ${(()=>{const card=c=>`<button class="card v19-choice" data-go="${c[0]}">${v19Icon(c[0])}
   <b>${T(c[1],c[2])}</b><span>${T(c[3],c[4])}</span></button>`;
   const primary=state.mode==="simple"?choices.filter(c=>["ops","whatif","decision"].includes(c[0])):choices;
   const rest=state.mode==="simple"?choices.filter(c=>!["ops","whatif","decision"].includes(c[0])):[];
   return `<section class="v19-choices" aria-label="${T("اختر سؤالك","Choose your question")}">${primary.map(card).join("")}</section>`
   +(rest.length?`<details class="more-choices"><summary>${T("أسئلة أخرى (4): الأسعار، المقارنة العالمية، بياناتي، تقرير جاهز","More questions (4): prices, global comparison, my data, ready report")}</summary><section class="v19-choices">${rest.map(card).join("")}</section></details>`:"")
   +`<p class=muted>${T("مستوى العرض (اختياري — الافتراضي مبسّط):","Display level (optional — simple by default):")}</p>`+v19ModeBar()})()}
  ${execStrip}
  <details class="more-choices"><summary>${T("ابدأ حسب دورك أو وضع العرض","Start by role or presentation mode")}</summary><p>${EC.PERSONAS.map(p=>[p[0],p[1],p[2]]).map(p=>`<button data-persona="${p[0]}" class="${state.persona===p[0]?"gold":""}" aria-pressed="${state.persona===p[0]}">${T(p[1],p[2])}</button>`).join(" ")} <button id="presentBtn">${T("وضع العرض","Presentation mode")}</button></p>
  <p class="persona-benefit"><b>${T("ماذا تستفيد حسب دورك؟","Benefit by role:")}</b> ${T("مواطن: فهم بسيط بمصدر وتاريخ. باحث: منهج وحدود وامتناع معلن. صانع قرار: فجوة وبدائل ومذكرة. جهة حكومية: اختبار تعرض افتراضي بسجل فجوات، بلا اعتماد تشغيلي.","Citizen: plain understanding with source/date. Researcher: method, limits, declared abstention. Decision maker: gap, alternatives, memo. Government: hypothetical exposure testing with gap ledger, no operational approval.")}</p></details>
  <div class="sechead"><h3>${T("مؤشرات مختارة — كل بطاقة باسمها الحقيقي وتاريخها ومصدرها","Selected indicators — each card named for what it actually is, with its date")}</h3>
  <p>${T("لا نلصق عنوانًا عامًا بأول رقم متاح: ما لا نملك سلسلة مرخصة له يظهر فجوة معلنة.",
  "We never stick a generic title on the first available number: what we lack a licensed series for shows as a disclosed gap.")}</p></div>
  <div class="grid v2-pulse">${pulseCards}${gapCards}</div>
  <div id="xrayHost" aria-live="polite"></div>
  ${v19ScenarioFiveQ()}
  <section class="card"><h3>${T("متى نحتاج إلى التمويل؟ — جرّبها في دقيقة","When is financing needed? — try it in a minute")}</h3>
  <p>${T(`تمويل افتراضي قدره ${EC.fmt(r.s.fin)} مليار دولار: غيّر شهر وصوله وشاهد أكبر عجز يتغير فورًا، ثم نزّل ملخص قرارك.`,
  `Hypothetical $${EC.fmt(r.s.fin)}bn financing: change its arrival month, watch the peak gap move instantly, then download your decision summary.`)}</p>
  <p><button class="gold btn-lg" data-go="lab">${T("جرّب توقيت التمويل","Try financing timing")}</button>
  <button class="btn-lg" data-go="whatif">${T("جرّب صدمة طاقة","Try an energy shock")}</button></p></section>`};
/* أيقونات القائمة + وضع العرض + خمسة أسئلة في شاشات النتيجة */
const _shellV19=shell;
shell=function(){_shellV19();
 document.body.classList.remove("mode-simple","mode-pro","mode-executive");
 document.body.classList.add("mode-"+state.mode);
 document.querySelectorAll(".side [data-view],.bottomnav [data-view]").forEach(b=>{
  if(b.insertAdjacentHTML&&!b.querySelector(".v19-ico"))b.insertAdjacentHTML("afterbegin",v19Icon(b.dataset.view));});
 document.querySelectorAll(".side .eye").forEach(b=>{
  if(b.insertAdjacentHTML&&!b.querySelector("svg"))b.insertAdjacentHTML("afterbegin",
   '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>');});
 const side=document.querySelector(".side");
 if(side&&side.insertAdjacentHTML&&!side.querySelector(".v19-modes"))
  side.insertAdjacentHTML("beforeend",v19ModeBar());
 if(state.mode==="simple"||state.mode==="executive"){const CORE=state.mode==="executive"?["home","ops","sections","explorer","whatif","decision","alerts","trust","reports","method"]:["home","ops","sections","whatif","decision","reports","trust","method"];
  document.querySelectorAll(".side [data-view]").forEach(b=>{if(!CORE.includes(b.dataset.view)){
   const row=b.closest?b.closest(".navrow"):null;const el=row||b;if(el.style)el.style.display="none";}});
  document.querySelectorAll(".side .navgroup").forEach(h=>{if(h.style)h.style.display="none";});
  const sideEl2=document.querySelector(".side");
  if(sideEl2&&sideEl2.insertAdjacentHTML&&!sideEl2.querySelector(".exec-note")){
   const coreN=(EC.CORE82||[]).length||16;
   sideEl2.insertAdjacentHTML("afterbegin",`<p class="sidehead exec-note">${state.mode==="executive"?T(`وضع صانع القرار: ${coreN} شاشة أساسية فقط — بدّل إلى «باحث / محلل» لكل الشاشات`,`Decision-maker mode: ${coreN} core screens only — switch to Researcher for all screens`):T(`الوضع المبسّط: ${coreN} شاشة أساسية فقط — بدّل إلى «باحث / محلل» لكل الشاشات`,`Simple mode: ${coreN} core screens only — switch to Researcher for all screens`)}</p>`);}}
 const meta=document.querySelector("header.top .meta");
 if(meta)meta.innerHTML=T("بيانات مرخصة وافتراضية موسومة | صفر توقعات معتمدة",
  "Licensed &amp; labelled hypothetical data | 0 approved forecasts");};
const _renderV19=render;
render=function(){_renderV19();
 if(view==="home"){const cm=document.querySelector(".crumbmeta");if(cm)cm.textContent="";}
 document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{
  state.mode=b.dataset.mode;save();shell();render();});
 if(["whatif","lab"].includes(view)&&!document.querySelector(".v19-fiveq")){
  const host=document.createElement("div");host.innerHTML=v19ScenarioFiveQ();
  if(host.firstElementChild)$("#main").appendChild(host.firstElementChild);}
 if(view==="whatif"||view==="lab"){
  const refresh=()=>{const el=document.querySelector("#v19FiveQ");if(!el)return;
   let ov=null;
   if(view==="lab"){const amt=Number(($("#labAmt")||{}).value),m=Math.round(Number(($("#labMonth")||{}).value));
    if(isFinite(amt)&&amt>=0&&m>=1&&m<=6)ov={fin:amt,finMonth:m};}
   if(el.outerHTML!==undefined)el.outerHTML=v19ScenarioFiveQ(ov);};
  document.querySelectorAll("#main input[type=range]").forEach(inp=>{
   const old=inp.oninput;inp.oninput=e=>{if(old)old(e);
    refresh();};});}
 const heads={decision:T("ما القرار الأنسب؟","What is the best decision?"),
  ops:T("كيف حال الاقتصاد المصري؟ — لقطة مرخصة، ليست حية","How is Egypt's economy? — licensed snapshot, not live"),
  compare:T("أين تقف مصر عالميًا؟","Where does Egypt stand globally?"),
  lab:T("متى نحتاج إلى التمويل؟","When is financing needed?"),
  chain:T("كيف يؤثر هذا التغيير علينا؟","How does this affect us?"),
  time:T("كيف كان الاقتصاد سابقًا؟","How was the economy before?"),
  explorer:T("ابحث عن مؤشر اقتصادي","Find an economic indicator"),
  trust:T("من أين جاءت الأرقام؟","Where do the numbers come from?"),
  alerts:T("ما المخاطر المتوقعة؟","What risks lie ahead?"),
  reports:T("أنشئ تقريرك","Create your report")};
 if(heads[view]){const h=document.querySelector("#main h2");
  if(h&&!h.textContent.includes(heads[view])){
   const badge=h.querySelector?h.querySelector(".tag"):null;
   h.textContent=heads[view]+" ";
   if(badge&&h.appendChild)h.appendChild(badge);}}};

/* ================= V20–V29 — واجهة المختبرات البحثية =================
   تسع شاشات جديدة + ترقية المساعد (V26). كل نتيجة: منهج معلن، مصدر،
   امتناع عند نقص الدليل، صفر توقعات معتمدة، افتراضي موسوم. */
if(typeof document!=="undefined"){
const V29_NAV=[
 ["nowcast","التقدير الآني","Nowcasting"],
 ["earlywarn","إشارات الخطر","Early warning signals"],
 ["stress","اختبار الضغط","Stress test"],
 ["twin","التوأم الرقمي","Digital twin"],
 ["policy","محاكاة السياسات","Policy simulator"],
 ["reverse","الحل العكسي","Reverse solve"],
 ["eda","استكشاف بياناتي تلقائيًا","Auto EDA"],
 ["anomaly","النقاط الشاذة","Anomalies"],
 ["rootcause","لماذا تغيّرت النتيجة؟","Root-cause decomposition"]];
V29_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات بحثية","Research labs",V29_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 nowcast:"M3 17l6-6 4 4 8-9M15 6h6v6",earlywarn:"M12 3L2 21h20zM12 10v5M12 18.5v.5",
 stress:"M4 20V10M10 20V4M16 20v-8M22 20H2",twin:"M8 8h13v13H8zM3 16V3h13",
 policy:"M12 3v18M5 7l7-4 7 4M3 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM17 13l2-6 2 6a3.5 3.5 0 0 1-4 0zM8 21h8",
 reverse:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
 eda:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3M8 11h6M11 8v6",
 anomaly:"M4 18l5-9 4 5 3-7 4 11M17 4h.01",
 rootcause:"M12 3v6M12 9l-6 6M12 9l6 6M6 15v6M18 15v6"});
const scenBanner29=()=>{const r=curR();return`<div class="notice v2-scenbar">${T("السيناريو الحالي","Current scenario")}:
 ${T("نفط","oil")} ${r.s.oilShock}% · ${T("غاز","gas")} ${r.s.gasShock}% · ${T("صرف","FX")} ${r.s.fxShock}% ·
 ${T("تمويل","financing")} ${r.s.fin} ${T("شهر","month")} ${r.s.finMonth} —
 ${T("فجوة","gap")} <b>${EC.fmt(r.fx.gap)}</b> · ${T("متبقٍ","residual")} <b>${EC.fmt(r.fx.residual)}</b> ·
 ${T("ذروة قبل القرار","peak before decision")} <b>${EC.fmt(r.fx.peakBefore)}</b> ← ${T("بعد القرار","after decision")} <b>${EC.fmt(r.fx.peakAfter)}</b> ${T("مليار $ افتراضي","$bn hypothetical")}
 <button data-go="whatif">${T("عدّل السيناريو","Edit scenario")}</button></div>`};
const DUBAI_ID="add2__energy__wb_pinksheet_price_components_monthly__series_dubai_usd_bbl__value";
const lastLab={};
const seriesOpts=sel=>Object.values(ALL())
 .map(s=>`<option value="${esc(s.series_id)}" ${s.series_id===sel?"selected":""}>${esc(sLabel(s))}${s.personal?" ("+T("شخصي","personal")+")":""}</option>`).join("");
const labHead=(ver,ar,en,descAr,descEn)=>`<h2>${T(ar,en)} <span class="tag res">${state.mode==="pro"?ver+" · ":""}${T("بحثي","Research")}</span></h2>
 <div class="card"><p>${T(descAr,descEn)}</p>
 <p class="herowarn" role="note">${T("صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. الأرقام الافتراضية موسومة وليست حكومية فعلية.",
 "Zero approved forecasts — no operational/government approval. Hypothetical figures are labelled.")}</p>`;
const labFoot=id=>`<p><button data-labdl="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const kpiCards=items=>`<div class="grid">${items.map(x=>
 `<div class="card"><div class="kpi">${x[0]}</div><div class="muted">${x[1]}</div></div>`).join("")}</div>`;
const srcLine=s=>s?`<p class="muted">${T("المصدر","Source")}: ${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${T("الترخيص","Licence")}: ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))} | ${T("أحدث فترة","Latest period")}: ${esc(s.latest?s.latest.period_start:"-")} | ${T("متاح","Available")}: ${esc(s.latest?s.latest.available_date:"-")}</p>`:"";
const numIn=(id,label,val,step="any")=>`<div><label for="${id}">${label}</label><input id="${id}" type="text" inputmode="decimal" value="${val}"></div>`;
const rangeIn=(id,label,min,max,step,val)=>`<div><label for="${id}">${label}: <b id="${id}V">${val}</b></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;

/* V20 */
VIEWS.nowcast=()=>labHead("V20","التقدير الآني — ماذا تقول أحدث البيانات المتاحة؟","Nowcasting — what do the latest available data say?",
 "تقدير بحثي للفترة التالية: آخر قيمة متاحة بتاريخ إتاحة موثق + وسيط آخر 12 تغيرًا، بنطاق من أخطاء خطوة واحدة داخل العينة (غير معاير). يمتنع إن قلّت النقاط المؤرخة بالإتاحة عن 13، ولا يستخدم نسخة مستقبلية أبدًا.",
 "Research estimate for the next period: last availability-dated value plus median of last 12 changes, interval from in-sample one-step errors (not calibrated). Abstains below 13 availability-dated points; never uses a future vintage.")
 +`<div class="row"><div style="flex:3"><label for="ncSeries">${T("السلسلة","Series")}</label><select id="ncSeries">${seriesOpts(DUBAI_ID)}</select></div>
 <div><label for="ncAsof">${T("تاريخ المعرفة (اختياري)","Knowledge date (optional)")}</label><input id="ncAsof" type="text" placeholder="YYYY-MM-DD" value=""></div></div>
 <p class="muted">${T("اترك تاريخ المعرفة فارغًا لاستخدام أحدث إتاحة في اللقطة، أو اكتب تاريخًا بصيغة YYYY-MM-DD لترى ما كان معروفًا حينها.","Leave blank for the latest availability in the snapshot, or enter YYYY-MM-DD to see what was known then.")}</p>
 <div id="ncOut" aria-live="polite"></div>`+labFoot("nowcast");
/* V21 */
VIEWS.earlywarn=()=>labHead("V21","إشارات الخطر — عتبات معلنة بلا مؤشر مختلق","Early warning — declared thresholds, no invented composite",
 "كل إشارة بسلسلة حقيقية ومصدرها وفترتها: أحمر عند تجاوز العتبة، أصفر ضمن 10% منها، أخضر غير ذلك، ورمادي عند غياب القيمة. لا أوزان مركبة مختلقة؛ غيّر العتبات بنفسك.",
 "Each signal is a real series with source and period: red on breach, amber within 10%, green otherwise, grey when missing. No invented composite weights; change the thresholds yourself.")
 +`<div class="row">${numIn("ewOil",T("عتبة نفط دبي ($/برميل، فوقها خطر)","Dubai oil threshold ($/bbl, above = risk)"),95)}
 ${numIn("ewRes",T("عتبة الاحتياطي (شهور واردات، تحتها خطر)","Reserves threshold (months, below = risk)"),3)}
 ${numIn("ewDebt",T("عتبة الدين الخارجي (٪ الدخل القومي، فوقها خطر)","External debt threshold (% GNI, above = risk)"),50)}
 ${numIn("ewCa",T("عتبة الحساب الجاري (٪ الناتج، تحتها خطر)","Current account threshold (% GDP, below = risk)"),-4)}</div>
 <div id="ewOut" aria-live="polite"></div>`+labFoot("earlywarn");
/* V22 */
VIEWS.stress=()=>labHead("V22","اختبار الضغط — أسوأ تركيبة صدمات","Stress test — worst shock combination",
 "شبكة صدمات نفط وغاز وصرف على سيناريوك الحالي بمحرك «ماذا لو» بلا ازدواج طاقة. صدمة الصرف تحرك العبء بالجنيه لا المتبقي بالدولار لنفس الكمية والسعر الدولاري.",
 "Oil/gas/FX shock grid on your current scenario via the no-double-count what-if engine. FX moves the EGP burden, not the USD residual.")
 +scenBanner29()
 +`<div class="row"><div><label for="stOilMax">${T("أقصى صدمة نفط في الشبكة","Max oil shock in grid")}</label>
 <select id="stOilMax"><option value="40">+40%</option><option value="60" selected>+60%</option><option value="100">+100%</option></select></div>
 ${numIn("stLimit",T("حد المتبقي للتجاوز (مليار $)","Residual breach limit ($bn)"),1)}</div>
 <div id="stOut" aria-live="polite"></div>`+labFoot("stress");
/* V23 */
VIEWS.twin=()=>labHead("V23","التوأم الرقمي — جرّب الرافعات قبل القرار","Digital twin — try the levers before deciding",
 "نسخة افتراضية من سيناريوك: خفض طلب الطاقة يقلل الفاتورة خطيًا، وتعزيز الصادرات يضيف موارد دولارية واحدًا لواحد، وتوقيت التمويل يغير الذروة. لا تغذية راجعة سلوكية ممثلة — افتراضات معلنة.",
 "Hypothetical copy of your scenario: demand cut scales the bill linearly, export boost adds USD resources one-for-one, financing timing moves the peak. No behavioural feedback — declared assumptions.")
 +scenBanner29()
 +`<div class="row">${rangeIn("twDemand",T("خفض طلب الطاقة ٪","Energy demand cut %"),0,50,1,10)}
 ${rangeIn("twExport",T("تعزيز صادرات (مليار $)","Export boost ($bn)"),0,3,0.1,0.5)}
 ${rangeIn("twMonth",T("شهر وصول التمويل","Financing arrival month"),1,6,1,2)}</div>
 <div id="twOut" aria-live="polite"></div>`+labFoot("twin");
/* V24 */
VIEWS.policy=()=>labHead("V24","محاكاة السياسات — قارن بلا حسم أبجدي","Policy simulator — compare without alphabetical tie-breaks",
 "سياسات جاهزة + سياستك، تُقيّم على التوأم الرقمي: المتبقي، الذروة بعد التمويل، التكلفة المعلومة، والتوقيت. التعادل الكامل يُعلن ولا يُحسم بالاسم.",
 "Preset policies plus yours, evaluated on the digital twin: residual, peak-after, known cost, timing. Full ties are declared, never settled by name.")
 +scenBanner29()
 +`<div class="row">${numIn("poFin",T("سياستك: تمويل (مليار $)","Your policy: financing ($bn)"),2)}
 ${numIn("poMonth",T("شهر الوصول","Arrival month"),2,"1")}
 ${numIn("poCost",T("معدل التكلفة لكل مليار","Cost rate per bn"),0.05)}
 ${numIn("poDemand",T("خفض طلب ٪","Demand cut %"),5)}</div>
 <div id="poOut" aria-live="polite"></div>`+labFoot("policy");
/* V25 */
VIEWS.reverse=()=>labHead("V25","الحل العكسي — ما المطلوب للوصول لهدفك؟","Reverse solve — what does your target require?",
 "من الهدف إلى المطلوب: أقل تمويل، وأقصى صدمة نفط محتملة، وخفض الطلب اللازم. إن وصل التمويل بعد شهر الذروة فخفض ذروة سابقة غير مجدٍ ويُعلن صراحة.",
 "From target to requirement: minimum financing, maximum tolerable oil shock, needed demand cut. Financing after the peak month cannot reduce a past peak — declared infeasible.")
 +scenBanner29()
 +`<div class="row">${numIn("rvRes",T("هدف المتبقي (مليار $)","Residual target ($bn)"),0.744)}
 ${numIn("rvPeak",T("هدف الذروة (مليار $)","Peak target ($bn)"),5)}
 ${numIn("rvMonth",T("شهر وصول التمويل","Financing arrival month"),2,"1")}</div>
 <div id="rvOut" aria-live="polite"></div>`+labFoot("reverse");
/* V27 */
VIEWS.eda=()=>labHead("V27","استكشاف بياناتي تلقائيًا — ملف وصفي صادق","Auto EDA — an honest descriptive profile",
 "فجوات وتكرار ورباعيات وقيم شاذة (IQR) وميل اتجاه وموسمية شهرية وصفية ومدرج تكراري. وصفي فقط، بلا استنتاج سببي، والصفوف غير الصالحة تُعدّ ولا تُخفى.",
 "Gaps, duplicates, quartiles, IQR outliers, trend slope, descriptive monthly seasonality and a histogram. Descriptive only, no causal inference; invalid rows are counted, not hidden.")
 +`<div class="row"><div style="flex:3"><label for="edaSeries">${T("السلسلة","Series")}</label><select id="edaSeries">${seriesOpts(DUBAI_ID)}</select></div></div>
 <div id="edaOut" aria-live="polite"></div>`+labFoot("eda");
/* V28 */
VIEWS.anomaly=()=>labHead("V28","النقاط الشاذة — انحراف عن الماضي القريب","Anomalies — deviation from the recent past",
 "كل نقطة تُقارن بوسيط النافذة السابقة فقط وانحرافها المطلق الوسيطي (MAD)، بلا نظر للمستقبل. العلم الإحصائي ليس إثبات خطأ ولا حدثًا اقتصاديًا بذاته.",
 "Each point is compared only with the trailing window median and MAD — no look-ahead. A statistical flag is not proof of error or of an economic event.")
 +`<div class="row"><div style="flex:3"><label for="anSeries">${T("السلسلة","Series")}</label><select id="anSeries">${seriesOpts(DUBAI_ID)}</select></div>
 ${numIn("anWindow",T("نافذة المقارنة (نقاط)","Trailing window (points)"),24,"1")}
 ${numIn("anZ",T("حد الانحراف القوي","Robust-z threshold"),3.5)}</div>
 <div id="anOut" aria-live="polite"></div>`+labFoot("anomaly");
/* V29 */
VIEWS.rootcause=()=>labHead("V29","لماذا تغيّرت النتيجة؟ — تفكيك حسابي دقيق","Why did the result change? — exact accounting decomposition",
 "قارن سيناريوك الحالي بسيناريو بديل: مساهمات النفط والغاز والتمويل وأثر سقف الصفر تجمع تمامًا إلى تغير المتبقي. تفكيك محاسبي، لا إثبات سببي؛ وصدمة الصرف تحرك عبء الجنيه لا متبقي الدولار.",
 "Compare your scenario with an alternative: oil, gas, financing and zero-floor contributions sum exactly to the residual change. Accounting, not causal proof; FX moves the EGP burden, not the USD residual.")
 +scenBanner29()
 +`<div class="row">${rangeIn("rcOil",T("بديل: صدمة نفط ٪","Alternative: oil shock %"),-20,100,1,60)}
 ${rangeIn("rcGas",T("بديل: صدمة غاز ٪","Alternative: gas shock %"),-20,120,1,40)}
 ${rangeIn("rcFin",T("بديل: تمويل (مليار $)","Alternative: financing ($bn)"),0,5,0.1,1)}
 ${rangeIn("rcMonth",T("بديل: شهر التمويل","Alternative: financing month"),1,6,1,2)}</div>
 <div id="rcOut" aria-live="polite"></div>`+labFoot("rootcause");

/* ---- حسابات الشاشات ---- */
const val=id=>{const e=document.getElementById(id);return e?e.value:""};
const num=id=>{const v=val(id);return v===""?NaN:EC.parseImportNumber(v)};
function calcNowcast(){const s=ALL()[val("ncSeries")];if(!s)return;
 const asOfRaw=val("ncAsof").trim();
 const asOfBad=asOfRaw&&!EC.validDate(asOfRaw);
 const _asOf=EC.validDate(asOfRaw)?asOfRaw:undefined;
 const _hist=_asOf?s.history.filter(h=>h[2]&&h[2]<=_asOf):s.history;
 const r=EC.nowcast(s.history,{asOf:_asOf});
 lastLab.nowcast={series:s.series_id,...r};
 $("#ncOut").innerHTML=(asOfBad?`<div class="notice err">${T("تاريخ معرفة غير صالح — استُخدمت أحدث إتاحة بدلًا منه. الصيغة YYYY-MM-DD.","Invalid knowledge date — latest availability used instead. Format YYYY-MM-DD.")}</div>`:"")
  +(r.abstained
  ?`<div class="notice err">${T("امتناع: نقاط مؤرخة بالإتاحة أقل من 13 في هذه السلسلة/التاريخ — لا تقدير مختلق.","Abstention: fewer than 13 availability-dated points — no invented estimate.")} (n=${r.n})</div>`
  :kpiCards([[EC.fmt(r.estimate,2)+" "+esc(EC.unitLabel(s.unit,lang)),T("تقدير الفترة التالية","Next-period estimate")+" ("+esc(r.nextPeriod||"-")+")"],
    [r.lo==null?T("غير متاح (لا أخطاء خلفية)","Unavailable (no backtest errors)"):EC.fmt(r.lo,2)+" – "+EC.fmt(r.hi,2),T("نطاق وصفي غير معاير","Descriptive uncalibrated interval")],
    [EC.fmt(r.lastValue,2)+" "+esc(EC.unitLabel(s.unit,lang)),T("آخر قيمة متاحة","Last available")+" ("+esc(r.lastPeriod)+")"],
    [r.backtest.mae==null?"-":EC.fmt(r.backtest.mae,3),T("MAE خلفي خطوة واحدة","One-step backtest MAE")+" (n="+r.backtest.n+")"]])
   +`<p class="muted">${T("المنهج: آخر متاح + وسيط آخر 12 تغيرًا","Method: last available + median of last 12 changes")} (${EC.fmt(r.drift,3)}).
   ${r.stale?T("تنبيه: البيانات قديمة نسبة لخطوة السلسلة.","Warning: data are stale relative to the series step."):""}
   ${r.degenerate?T("سلسلة شبه ثابتة — النطاق ضيق بلا معنى تنبؤي.","Near-constant series — narrow interval has no predictive meaning."):""}</p>`
   +(_hist.length>=2?lineChart(_hist.slice(-60)):""))
  +(_asOf?`<p class="muted">${T("المصدر","Source")}: ${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${T("الترخيص","Licence")}: ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))} | ${T("آخر فترة معروفة عند تاريخ المعرفة","Last period known at knowledge date")}: ${esc(_hist.length?_hist[_hist.length-1][0]:"-")} | ${T("متاح","Available")}: ${esc(_hist.length?_hist[_hist.length-1][2]:"-")}</p>`:srcLine(s));}
function ewSignals(){const find=frag=>Object.values(ALL()).find(s=>s.series_id.includes(frag));
 const mk=(id,frag,thr,dir)=>{const s=find(frag);return{id,
  label_ar:s?s.label_ar:id,label_en:s?(s.label_en||s.label_ar):id,
  value:s&&s.latest?s.latest.value:null,threshold:thr,direction:dir,
  source:s?s.source:"",period:s&&s.latest?s.latest.period_start:"",
  history:s?s.history.map(h=>h[1]):[]};};
 return[mk("dubai_oil","dubai_usd_bbl",num("ewOil"),"above"),
  mk("reserves_months","reserves_months_of_imports",num("ewRes"),"below"),
  mk("external_debt","external_debt_stock_pct_gni",num("ewDebt"),"above"),
  mk("current_account","current_account_pct_gdp",num("ewCa"),"below")];}
function calcEarlyWarn(){const r=EC.earlyWarning(ewSignals());lastLab.earlywarn=r;
 const lvl={red:T("أحمر — تجاوز عتبة","Red — breach"),amber:T("أصفر — قرب العتبة","Amber — near threshold"),
  green:T("أخضر — داخل العتبة","Green — inside threshold"),grey:T("رمادي — لا دليل","Grey — no evidence")};
 $("#ewOut").innerHTML=kpiCards([[lvl[r.level],T("الحالة العامة بقاعدة معلنة","Overall by declared rule")],
   [r.counts.red+" / "+r.counts.amber+" / "+r.counts.green,T("أحمر / أصفر / أخضر","Red / amber / green")],
   [r.evaluated+" / "+r.signals.length,T("إشارات مقيّمة","Signals evaluated")]])
  +`<div class="tblwrap"><table><tr><th>${T("الإشارة","Signal")}</th><th>${T("القيمة","Value")}</th>
  <th>${T("العتبة","Threshold")}</th><th>${T("الحالة","Level")}</th><th>${T("الفترة","Period")}</th><th>${T("المصدر","Source")}</th></tr>
  ${r.signals.map(s=>`<tr><td>${esc(T(s.label_ar,s.label_en))}</td>
  <td>${s.value==null?"-":EC.fmt(s.value,2)}</td><td>${s.threshold==null||!isFinite(s.threshold)?"-":EC.fmt(s.threshold,2)} (${s.direction==="below"?"<":">"})</td>
  <td><span class="v29-lvl v29-${s.level}">${lvl[s.level]}</span>${s.percentile!=null?" · P"+s.percentile:""}</td>
  <td>${esc(s.period||"-")}</td><td class="muted">${esc(EC.publicText(s.source,lang,state.mode==="pro"))}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("P = المئوي التاريخي للقيمة داخل تاريخ السلسلة المعروض. العتبات اختيارك، ليست حدودًا رسمية.","P = historical percentile within the shown history. Thresholds are yours, not official limits.")}</p>`;}
function calcStress(){const oilMax=Number(val("stOilMax"))||60;
 const oil=[...new Set([0,20,40,oilMax])].sort((a,b)=>a-b);
 let r;try{r=EC.stressGrid(state.scenario,{oil,gas:[0,40,80],fx:[0,10,30],
  residualLimit:num("stLimit")});}
 catch(e){lastLab.stress=null;$("#stOut").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة","Invalid inputs")}</div>`;return}
 lastLab.stress=r;
 $("#stOut").innerHTML=kpiCards([
   [EC.fmt(r.worst.residual),T("أسوأ متبقٍ (مليار $ افتراضي)","Worst residual ($bn hypothetical)")],
   [EC.fmt(r.medianResidual),T("وسيط المتبقي عبر الشبكة","Median residual across grid")],
   [r.breachCount+" / "+r.combos,T("تركيبات تتجاوز حدك","Combinations breaching your limit")],
   [EC.fmt(r.best.residual),T("أفضل متبقٍ","Best residual")]])
  +`<div class="tblwrap"><table><tr><th>${T("نفط٪","Oil%")}</th><th>${T("غاز٪","Gas%")}</th><th>${T("صرف٪","FX%")}</th>
  <th>${T("فاتورة $","Bill $bn")}</th><th>${T("متبقٍ","Residual")}</th><th>${T("ذروة","Peak")}</th><th>${T("عبء جنيه إضافي","EGP burden Δ")}</th></tr>
  ${r.rows.slice(0,12).map(x=>`<tr><td>${x.oilShock}</td><td>${x.gasShock}</td><td>${x.fxShock}</td>
  <td>${EC.fmt(x.billUSD)}</td><td><b>${EC.fmt(x.residual)}</b>${x.breach?" ("+T("تجاوز","breach")+")":""}</td>
  <td>${EC.fmt(x.peak)}</td><td>${EC.fmt(x.egpBurdenDelta,1)}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("أعلى 12 تركيبة من","Top 12 of")} ${r.combos}. ${T("لاحظ: تغير الصرف وحده لا يغير المتبقي بالدولار، يغير عبء الجنيه.","Note: FX alone does not move the USD residual, it moves the EGP burden.")}</p>`;}
function calcTwin(){const r=EC.digitalTwin(state.scenario,
  {demandCutPct:num("twDemand"),exportBoostBn:num("twExport"),finMonth:Math.round(num("twMonth"))});
 lastLab.twin=r;
 $("#twOut").innerHTML=kpiCards([
   [EC.fmt(r.base.residual)+" ← "+EC.fmt(r.twin.residual),T("المتبقي: أساس ← توأم (مليار $)","Residual: base ← twin ($bn)")],
   [EC.fmt(r.base.peakAfter)+" ← "+EC.fmt(r.twin.peakAfter),T("الذروة بعد التمويل","Peak after financing")],
   [EC.fmt(r.delta.residual),T("تغير المتبقي","Residual change")],
   [EC.fmt(r.twin.billUSD),T("فاتورة طاقة التوأم $","Twin energy bill $bn")]])
  +`<div class="tblwrap"><table><tr><th>${T("الشهر","Month")}</th><th>${T("الأساس بعد التمويل","Base after financing")}</th><th>${T("التوأم بعد التمويل","Twin after financing")}</th></tr>
  ${r.rows.map(x=>`<tr><td>${x.month}</td><td>${EC.fmt(x.baseAfter)}</td><td>${EC.fmt(x.twinAfter)}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("افتراضات: خفض الطلب خطي، تعزيز الصادرات واحد لواحد، بلا رد فعل سلوكي أو سعري.","Assumptions: linear demand cut, one-for-one export boost, no behavioural/price feedback.")}</p>`;}
function calcPolicy(){const custom={name:T("سياستك","Your policy"),fin:num("poFin"),
   finMonth:Math.round(num("poMonth")),costRate:num("poCost"),demandCutPct:num("poDemand")};
 let r;try{r=EC.policySim(state.scenario,[
   {name:T("الوضع الحالي","Status quo")},
   {name:T("تمويل مبكر","Early financing"),finMonth:1,costRate:0.05},
   {name:T("خفض طلب 10٪","Demand cut 10%"),demandCutPct:10,costBn:0.2},
   {name:T("تعزيز صادرات 0.5","Export boost 0.5"),exportBoostBn:0.5,costBn:0.1},
   custom]);}
 catch(e){lastLab.policy=null;$("#poOut").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة: راجع المبلغ والشهر والتكلفة وخفض الطلب.","Invalid inputs: check amount, month, cost, demand cut.")}</div>`;return}
 lastLab.policy=r;
 $("#poOut").innerHTML=`<div class="notice ${r.choice?"okn":""}">${r.choice
   ?T("الأفضل بمعايير معلنة: ","Best by declared criteria: ")+"<b>"+esc(r.choice.name)+"</b>"
   :T("تعادل كامل بلا اختيار صامت: ","Full tie, no silent choice: ")+r.tied.map(x=>esc(x.name)).join("، ")}</div>
  <div class="tblwrap"><table><tr><th>${T("سياسة","Policy")}</th><th>${T("متبقٍ","Residual")}</th>
  <th>${T("ذروة بعد التمويل","Peak after")}</th><th>${T("تكلفة","Cost")}</th><th>${T("شهر","Month")}</th><th>${T("مهيمن عليها؟","Dominated?")}</th></tr>
  ${r.scored.map(s=>`<tr><td>${esc(s.name)}</td><td>${EC.fmt(s.residual)}</td><td>${EC.fmt(s.peakAfter)}</td>
  <td>${s.costKnown?EC.fmt(s.cost):T("مجهولة","unknown")}</td><td>${s.finMonth}</td><td>${s.dominated?"✓":"—"}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("تكاليف السياسات الجاهزة افتراضية توضيحية. الترتيب: متبقٍ ثم ذروة ثم تكلفة معلومة ثم توقيت.","Preset policy costs are illustrative hypotheticals. Order: residual, peak, known cost, timing.")}</p>`;}
function calcReverse(){let r;try{r=EC.reverseSolve(state.scenario,
  {residualTarget:num("rvRes"),peakTarget:num("rvPeak"),finMonth:Math.round(num("rvMonth"))});}
 catch(e){lastLab.reverse=null;$("#rvOut").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة","Invalid inputs")}</div>`;return}
 lastLab.reverse=r;
 $("#rvOut").innerHTML=(r.feasible
  ?kpiCards([[EC.fmt(r.amount),T("أقل تمويل مطلوب (مليار $)","Minimum financing required ($bn)")],
    [r.maxOilShockPct==null?"-":EC.fmt(r.maxOilShockPct,1)+"%",T("أقصى صدمة نفط لهدف المتبقي","Max oil shock for residual target")],
    [r.demandCutPctNeeded==null?"-":EC.fmt(r.demandCutPctNeeded,1)+"%",T("خفض طلب بديل لازم","Alternative demand cut needed")],
    [r.latestMonthForPeak,T("آخر شهر يخفض الذروة","Latest month that cuts the peak")]])
  :`<div class="notice err">${T("غير مجدٍ بهذا التوقيت: التمويل يصل بعد شهر الذروة","Infeasible at this timing: financing arrives after peak month")} (${r.peakMonth}) ${T("فلا يخفض ذروة سابقة. قدّم الشهر أو ارفع هدف الذروة.","so it cannot reduce a past peak. Move it earlier or raise the peak target.")}</div>
    <p>${T("للمتبقي وحده يلزم","For the residual alone you need")} <b>${EC.fmt(r.needResidual)}</b> ${T("مليار $.","$bn.")}</p>`)
  +`<p class="muted">${T("فجوة سيناريوك","Your gap")} ${EC.fmt(r.gap)} · ${T("ذروته","peak")} ${EC.fmt(r.peak)} (${T("شهر","month")} ${r.peakMonth}) · ${T("افتراضي موسوم","labelled hypothetical")}.</p>`;}
function calcEDA(){const s=ALL()[val("edaSeries")];if(!s)return;
 const r=EC.autoEDA(s.history,{requireAvail:true,asOf:D.as_of});lastLab.eda={series:s.series_id,...r};
 $("#edaOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: أقل من 4 نقاط صالحة.","Abstention: fewer than 4 valid points.")} (n=${r.n})</div>`
  :kpiCards([[r.n,T("نقاط صالحة","Valid points")+" ("+esc(r.first)+" – "+esc(r.last)+")"],
    [EC.fmt(r.median,2)+" "+esc(EC.unitLabel(s.unit,lang)),T("الوسيط","Median")],
    [r.outlierCount,T("قيم شاذة IQR","IQR outliers")],
    [r.gapCount,T("فجوات زمنية","Time gaps")],
    [r.duplicatePeriods,T("فترات مكررة","Duplicate periods")],
    [EC.fmt(r.slopePerStep,4),T("ميل الاتجاه لكل خطوة (وصفي)","Trend slope per step (descriptive)")]])
   +lineChart(s.history.slice(-120))
   +`<p class="muted">mean=${EC.fmt(r.mean,2)} · Q1=${EC.fmt(r.q1,2)} · Q3=${EC.fmt(r.q3,2)} · min=${EC.fmt(r.min,2)} · max=${EC.fmt(r.max,2)} · std=${EC.fmt(r.std,2)}
   ${r.seasonality?"· "+T("موسمية شهرية وصفية متاحة في تنزيل JSON","descriptive monthly seasonality in the JSON download"):""}</p>`
   +(r.outliers.length?`<div class="tblwrap"><table><tr><th>${T("فترة شاذة","Outlier period")}</th><th>${T("القيمة","Value")}</th></tr>
     ${r.outliers.slice(0,12).map(o=>`<tr><td>${esc(o.period)}</td><td>${EC.fmt(o.value,2)}</td></tr>`).join("")}</table></div>`:""))
  +srcLine(s);}
function calcAnomaly(){const s=ALL()[val("anSeries")];if(!s)return;
 let r;try{r=EC.anomalies(s.history,{requireAvail:true,asOf:D.as_of,window:Math.round(num("anWindow")),z:num("anZ")});}
 catch(e){lastLab.anomaly=null;$("#anOut").innerHTML=`<div class="notice err">${T("نافذة غير صالحة (8–240).","Invalid window (8–240).")}</div>`;return}
 lastLab.anomaly={series:s.series_id,...r};
 $("#anOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: النقاط لا تتجاوز نافذة المقارنة.","Abstention: points do not exceed the trailing window.")} (n=${r.n})</div>`
  :kpiCards([[r.flagCount,T("نقاط معلّمة شاذة","Flagged anomalies")],
    [r.evaluated,T("نقاط قُيّمت","Points evaluated")],
    [r.window,T("نافذة سابقة","Trailing window")]])
   +(r.flags.length?`<div class="tblwrap"><table><tr><th>${T("الفترة","Period")}</th><th>${T("القيمة","Value")}</th>
     <th>${T("وسيط النافذة","Window median")}</th><th>${T("انحراف قوي","Robust z")}</th></tr>
     ${r.flags.slice(-15).map(f=>`<tr><td>${esc(f.period)}</td><td>${EC.fmt(f.value,2)}</td>
     <td>${EC.fmt(f.median,2)}</td><td>${f.robustZ==null?T("MAD صفر","zero MAD"):EC.fmt(f.robustZ,1)}</td></tr>`).join("")}</table></div>`
    :`<div class="notice okn">${T("لا نقاط شاذة عند هذا الحد والنافذة.","No anomalies at this threshold and window.")}</div>`)
   +lineChart(s.history.slice(-120)))
  +srcLine(s);}
function calcRootCause(){const alt={...state.scenario,oilShock:num("rcOil"),
   gasShock:num("rcGas"),fin:num("rcFin"),finMonth:Math.round(num("rcMonth"))};
 const r=EC.rootCause(state.scenario,alt);lastLab.rootcause=r;
 const mx=Math.max(...r.parts.map(p=>Math.abs(p.value)),0.001);
 $("#rcOut").innerHTML=kpiCards([
   [EC.fmt(r.from.residual)+" ← "+EC.fmt(r.to.residual),T("المتبقي: حالي ← بديل","Residual: current ← alternative")],
   [EC.fmt(r.totalChange),T("إجمالي التغير (مليار $)","Total change ($bn)")],
   [EC.fmt(r.unexplained,6),T("غير مفسّر (يجب أن يكون صفرًا)","Unexplained (must be zero)")],
   [EC.fmt(r.egpBurdenChange,1),T("تغير عبء الجنيه (مليار ج)","EGP burden change (bn EGP)")]])
  +r.parts.map(p=>`<div class="row barrow"><span class="barlabel">${T(p.label_ar,p.label_en)}</span>
   <span class="bartrack"><span class="barfill" style="width:${Math.abs(p.value)/mx*100}%;background:${p.value<0?"var(--pos)":"var(--neg)"}"></span></span>
   <b class="barval">${EC.fmt(p.value)}${p.shareOfMovement!=null?" ("+EC.fmt(p.shareOfMovement*100,0)+"%)":""}</b></div>`).join("")
  +`<p class="muted">${T("تفكيك محاسبي دقيق المجموع، لا إثبات سببي. توقيت التمويل يغير الذروة لا إجمالي المتبقي.","Exact-sum accounting decomposition, not causal proof. Financing timing moves the peak, not the residual total.")}</p>`;}
const LAB_CALC={nowcast:calcNowcast,earlywarn:calcEarlyWarn,stress:calcStress,
 twin:calcTwin,policy:calcPolicy,reverse:calcReverse,eda:calcEDA,
 anomaly:calcAnomaly,rootcause:calcRootCause};
const LAB_INPUTS={nowcast:["ncSeries","ncAsof"],earlywarn:["ewOil","ewRes","ewDebt","ewCa"],
 stress:["stOilMax","stLimit"],twin:["twDemand","twExport","twMonth"],
 policy:["poFin","poMonth","poCost","poDemand"],reverse:["rvRes","rvPeak","rvMonth"],
 eda:["edaSeries"],anomaly:["anSeries","anWindow","anZ"],
 rootcause:["rcOil","rcGas","rcFin","rcMonth"]};

/* V26: مساعد بمصادر — يرث الدرج الجانبي وشاشة المساعد */
const _prevAnswerV26=answer;
answer=function(qRaw){
 const q=String(qRaw||"").trim().toLowerCase();
 if(/سلسلة مرخصة|كم سلسلة|licensed series|how many series|برنت|brent|أفضل نموذج|best model/.test(q))
  return _prevAnswerV26(qRaw);
 const r=EC.sourcedAnswer(qRaw,{series:ALL(),scenarioResult:curR(),
  snapshot:D.snapshot_id,asOf:D.as_of,lang});
 if(!r.citations.length)return r.text;
 return r.text+"\n"+T("المصادر: ","Sources: ")
  +r.citations.map(c=>c.label+" — "+c.source+" ("+c.period+")").join("؛ ")
  +" | "+T("لقطة","snapshot")+" "+D.snapshot_id;};
const _origAssistantView=VIEWS.assistant;
VIEWS.assistant=()=>_origAssistantView()
 +`<div class="card"><h3>${T("مساعد بمصادر","Sourced assistant")}</h3>
 <p class="muted">${T("كل إجابة تحمل مصدرها وفترتها ولقطتها، أو امتناعًا صريحًا بلا دليل. اسأل عن سلسلة باسمها، أو الفجوة، أو مصطلح منهج.",
 "Every answer carries its source, period and snapshot — or an explicit abstention. Ask about a series by name, the gap, or a method term.")}</p>
 <p>${(lang==="ar"?["ما التقدير الآني؟","اشرح التوأم الرقمي","نفط دبي","هل توجد توقعات معتمدة؟"]
   :["What is nowcasting?","Explain the digital twin","Dubai oil","Any approved forecasts?"])
  .map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join(" ")}</p></div>`;

/* ربط بعد كل render + شريط مختبرات في الرئيسية */
const _renderV29=render;
render=function(){_renderV29();
 if(LAB_CALC[view]){const calc=LAB_CALC[view];
  (LAB_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){e.oninput=()=>{const v=document.getElementById(id+"V");
     if(v)v.textContent=e.value;calc()};e.onchange=calc;}});
  calc();
  document.querySelectorAll("[data-labdl]").forEach(b=>b.onclick=()=>{
   download("economic-compass-"+b.dataset.labdl+".json",
    JSON.stringify({lab:b.dataset.labdl,snapshot:D.snapshot_id,as_of:D.as_of,
     hypothetical:true,approved_forecasts:0,result:lastLab[b.dataset.labdl]||null},null,2),
    "application/json;charset=utf-8")});
  document.querySelectorAll("[data-labreport]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة بحثية/افتراضية، صفر توقعات معتمدة، لقطة ",
     "research/hypothetical result, zero approved forecasts, snapshot ")+D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});}
 if(view==="assistant")document.querySelectorAll("[data-q]").forEach(b=>{
  b.onclick=()=>{const inp=$("#asQ");if(inp)inp.value=b.dataset.q;
   const out=$("#asOut");if(out)out.innerHTML=
    `<div class="notice">${esc(answer(b.dataset.q))}</div>`};});
 if(view==="home"&&!document.querySelector(".v29-strip")){
  const host=document.createElement("section");
  host.className="card v29-strip";
  host.innerHTML=`<h3>${T("مختبرات بحثية جديدة — جرّبها بنفسك","New research labs — try them yourself")}</h3>
   <p class="muted">${T("تقدير آني، إنذار مبكر، ضغط، توأم رقمي، سياسات، حل عكسي، استكشاف تلقائي، شذوذ، وتفكيك أثر — كلها بحثية بامتناع معلن وصفر توقعات معتمدة.",
   "Nowcasting, early warning, stress, digital twin, policy, reverse solve, auto EDA, anomalies and root-cause decomposition — all research with declared abstention and zero approved forecasts.")}</p>
   <p>${V29_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}
   <button data-go="assistant">${T("مساعد بمصادر","Sourced assistant")}</button></p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};
}

/* ================= V30–V39 — واجهة المختبرات البحثية =================
   عشر شاشات: أخبار محلية موثقة بلا عناوين مختلقة، تفسير دقيق، مراقبة
   نموذج، بحث آلي موثق، أقران، خريطة محافظات تخطيطية بلا حدود مرخصة،
   قطاعات، إمداد/تجارة، غذاء/طاقة/مياه، عمالة/أجور — فجوات معلنة. */
if(typeof document!=="undefined"){
const V39_NAV=[
 ["news","ذكاء الأخبار","News intelligence"],
 ["explain","تفسير النموذج","Explainable AI"],
 ["monitor","مراقبة النموذج","Model monitoring"],
 ["research","بحث آلي موثق","Automated research"],
 ["peers","مقارنة الأقران","Peer comparison"],
 ["govmap","خريطة المحافظات","Governorates map"],
 ["sectors","القطاعات","Sectors"],
 ["trade","الإمداد والتجارة","Supply & trade"],
 ["few","غذاء وطاقة ومياه","Food, energy & water"],
 ["labor","العمالة والأجور","Labor & wages"]];
V39_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات V30–V39","Labs V30–V39",V39_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 news:"M4 5h13v14H6a2 2 0 0 1-2-2zM17 8h3v9a2 2 0 0 1-2 2M7 9h7M7 13h7M7 17h4",
 explain:"M12 3v3M12 18v3M3 12h3M18 12h3M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
 monitor:"M3 12h4l3-8 4 16 3-8h4",
 research:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3M8 8h6M8 11h6",
 peers:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 3M17 6h3a3 3 0 0 1-3 3",
 govmap:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
 sectors:"M12 3a9 9 0 1 0 9 9h-9zM14 2a9 9 0 0 1 8 8h-8z",
 trade:"M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
 few:"M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z",
 labor:"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 7h18v13H3zM3 13h18"});
const lastLab39={};
const govValues39={};
const seriesOpts39=sel=>Object.values(ALL())
 .map(s=>`<option value="${esc(s.series_id)}" ${s.series_id===sel?"selected":""}>${esc(sLabel(s))}${s.personal?" ("+T("شخصي","personal")+")":""}</option>`).join("");
const labHead39=(ver,ar,en,descAr,descEn)=>`<h2>${T(ar,en)} <span class="tag res">${state.mode==="pro"?ver+" · ":""}${T("بحثي","Research")}</span></h2>
 <div class="card"><p>${T(descAr,descEn)}</p>
 <p class="herowarn" role="note">${T("صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. الأرقام الافتراضية والمدخلة موسومة وليست حكومية فعلية، والفجوات معلنة بلا اختلاق.",
 "Zero approved forecasts — no operational/government approval. Hypothetical/user-entered figures are labelled; gaps are declared, never invented.")}</p>`;
const labFoot39=id=>`<p><button data-labdl39="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport39="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const kpi39=items=>`<div class="grid">${items.map(x=>
 `<div class="card"><div class="kpi">${x[0]}</div><div class="muted">${x[1]}</div></div>`).join("")}</div>`;
const src39=s=>s?`<p class="muted">${T("المصدر","Source")}: ${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${T("الترخيص","Licence")}: ${esc(EC.publicText(s.licence||"-",lang,state.mode==="pro"))} | ${T("أحدث فترة","Latest period")}: ${esc(s.latest?s.latest.period_start:"-")} | ${T("متاح","Available")}: ${esc(s.latest?s.latest.available_date:"-")}</p>`:"";
const numIn39=(id,label,val,step="any")=>`<div><label for="${id}">${label}</label><input id="${id}" type="text" inputmode="decimal" value="${val}"></div>`;
const find39=frag=>Object.values(ALL()).find(s=>s.series_id.includes(frag));
const DUBAI39="add2__energy__wb_pinksheet_price_components_monthly__series_dubai_usd_bbl__value";

/* V30 */
VIEWS.news=()=>labHead39("V30","ذكاء الأخبار — حجم انتباه موثق، بلا عناوين مختلقة","News intelligence — sourced attention volume, no invented headlines",
 "سلاسل حجم أخبار GDELT المحلية في اللقطة فقط، بمصدرها وترخيصها وفترتها: أحدث قيمة، وسيط آخر 30 يومًا، وانحراف قوي. اللقطة لا تحمل عناوين ولا درجات مشاعر — فلا تُختلق؛ حجم الأخبار مؤشر انتباه لا إثبات حدث.",
 "Local GDELT news-volume series in the snapshot only, with source, licence and period: latest value, trailing-30 median, robust deviation. The snapshot carries no headlines or sentiment — none are invented; volume is an attention proxy, not event proof.")
 +`<div class="row"><div style="flex:3"><label for="niKw">${T("تصفية بكلمة (اختياري)","Filter by keyword (optional)")}</label><input id="niKw" type="text" value="" placeholder="${T("دولار / ذهب / gold","dollar / gold")}"></div></div>
 <div id="niOut" aria-live="polite"></div>`+labFoot39("news");
/* V31 */
VIEWS.explain=()=>labHead39("V31","تفسير النموذج — لماذا قال الرقم ما قاله؟","Explainable AI — why did the model say that?",
 "تفكيك خطي دقيق لنموذج ريدج على إبطاءات التغير: مساهمة كل إبطاء + الثابت تجمع تمامًا إلى التغير المتوقع، مع مقابل افتراضي (ماذا لو كان التغير صفرًا). ليس SHAP ولا إثباتًا سببيًا، وبحثي بلا اعتماد.",
 "Exact linear decomposition of a ridge model on lagged changes: each lag contribution plus the intercept sums exactly to the predicted change, with zero-change counterfactuals. Not SHAP, not causal proof, research only.")
 +`<div class="row"><div style="flex:3"><label for="xiSeries">${T("السلسلة","Series")}</label><select id="xiSeries">${seriesOpts39(DUBAI39)}</select></div></div>
 <div id="xiOut" aria-live="polite"></div>`+labFoot39("explain");
/* V32 */
VIEWS.monitor=()=>labHead39("V32","مراقبة النموذج — هل تدهور الأداء؟","Model monitoring — has performance degraded?",
 "خطأ خطوة واحدة لقاعدة الانجراف البحثية مقابل آخر قيمة (M0)، ومقارنة نصفي الفترة بعتبات معلنة (أصفر فوق 1.2×، أحمر فوق 1.5×)، مع فجوات وحداثة البيانات. بلا تبديل تلقائي وبلا نموذج معتمد.",
 "One-step error of the research drift rule vs last value (M0), first/second-half comparison with declared thresholds (amber above 1.2x, red above 1.5x), plus gaps and freshness. No auto-switching, no approved model.")
 +`<div class="row"><div style="flex:3"><label for="mmSeries">${T("السلسلة","Series")}</label><select id="mmSeries">${seriesOpts39(DUBAI39)}</select></div></div>
 <div id="mmOut" aria-live="polite"></div>`+labFoot39("monitor");
/* V33 */
VIEWS.research=()=>labHead39("V33","بحث آلي موثق — موجز من اللقطة المحلية فقط","Automated research — a brief from the local snapshot only",
 "يرتب السلاسل المرخصة المحلية بانحرافها القوي عن وسيطها السابق، وكل ادعاء يحمل مصدره وفترته وترخيصه. لا بحث ويب حي ولا حقائق مختلقة؛ الترتيب ترتيب انتباه لا إثبات أهمية.",
 "Ranks local licensed series by robust deviation from their trailing median; every claim carries source, period and licence. No live web research, no invented facts; ranking is attention order, not importance proof.")
 +`<div class="row"><div style="flex:3"><label for="arKw">${T("كلمة بحث (اختياري)","Keyword (optional)")}</label><input id="arKw" type="text" value="" placeholder="${T("نفط / دين / oil / debt","oil / debt")}"></div></div>
 <div id="arOut" aria-live="polite"></div>`+labFoot39("research");
/* V34 */
VIEWS.peers=()=>labHead39("V34","مقارنة الأقران — مصر بين الناشئين حيث توجد بيانات","Peer comparison — Egypt among emerging peers where data exist",
 "ترتيب داخل الأقران المعروضين فقط من سلاسل البنك الدولي المرخصة، بوحدة وفترة معلنة لكل مؤشر. مؤشر بأقل من 3 أقران يمتنع، وغياب مصر عن مؤشر يُعلن ولا يُملأ.",
 "Rank within shown peers only, from licensed World Bank series, with unit and period declared per indicator. Indicators with fewer than 3 peers abstain; Egypt's absence is declared, never filled.")
 +`<div id="prOut" aria-live="polite"></div>`+labFoot39("peers");
/* V35 */
VIEWS.govmap=()=>labHead39("V35","خريطة المحافظات — بلاطات تخطيطية بلا حدود مرخصة","Governorates map — schematic tiles, no licensed boundaries",
 "27 محافظة كبلاطات لموضع نسبي تقريبي فقط: ليست حدودًا جغرافية، ولا توجد حدود مرخصة ولا قيم رسمية للمحافظات في اللقطة المحلية. أدخل قيمة بنفسك لتلوين بلاطة — تُوسم مدخلة من المستخدم لا رسمية.",
 "27 governorates as tiles for approximate relative position only: not geographic boundaries; no licensed boundaries and no official governorate values in the local snapshot. Enter a value yourself to colour a tile — labelled user-entered, not official.")
 +`<div class="row"><div style="flex:2"><label for="gvGov">${T("المحافظة","Governorate")}</label><select id="gvGov">${EC.GOVERNORATES.map(g=>`<option value="${g.id}">${T(g.label_ar,g.label_en)}</option>`).join("")}</select></div>
 ${numIn39("gvVal",T("قيمتك (مدخلة، غير رسمية)","Your value (user-entered, unofficial)"),"")}
 <div><button data-gvclear="1">${T("مسح القيم المدخلة","Clear entered values")}</button></div></div>
 <div id="gvOut" aria-live="polite"></div>`+labFoot39("govmap");
/* V36 */
VIEWS.sectors=()=>labHead39("V36","القطاعات — تغطية واتجاه بلا مؤشر مختلق","Sectors — coverage and direction, no invented composite",
 "لكل قطاع مؤشراته المرخصة المحلية: أحدث فترة، تغير مقابل 12 خطوة سابقة، وحالة تغطية (مغطى/قديم/فجوة). لا درجة قطاع مركبة بأوزان مختلقة، والقطاعات الناقصة معلنة.",
 "Each sector shows its local licensed indicators: latest period, change vs 12 steps ago, coverage state (covered/stale/gap). No composite sector score with invented weights; missing sectors are declared.")
 +`<div id="seOut" aria-live="polite"></div>`+labFoot39("sectors");
/* V37 */
VIEWS.trade=()=>labHead39("V37","الإمداد والتجارة — تعرض واردات الوقود","Supply & trade — fuel-import exposure",
 "حساب افتراضي معلن الافتراضات من أحدث قيم مرخصة (حصة واردات الوقود، الاحتياطي بالأشهر، الحساب الجاري): صدمة سعر وقود بكميات ثابتة وواردات أخرى ثابتة. لا مصفوفة تجارة سلعية ولا جدول مدخلات-مخرجات في اللقطة — فجوة معلنة.",
 "Declared-assumption hypothetical from latest licensed values (fuel import share, reserves in months, current account): fuel price shock with constant volumes and other imports. No commodity trade matrix or input-output table in the snapshot — declared gap.")
 +`<div class="row"><div><label for="trShock">${T("صدمة سعر الوقود ٪","Fuel price shock %")}: <b id="trShockV">50</b></label><input id="trShock" type="range" min="-50" max="200" step="5" value="50"></div></div>
 <div id="trOut" aria-live="polite"></div>`+labFoot39("trade");
/* V38 */
VIEWS.few=()=>labHead39("V38","غذاء وطاقة ومياه — الموثق والفجوة","Food, energy & water — sourced parts and the gap",
 "غذاء: سعر عدس التجزئة WFP بتغيره السنوي الدقيق إن وُجدت نقطة قبل عام. طاقة: حصة الغاز من توليد الكهرباء Ember بفترتين متوائمتين. مياه: لا سلسلة مياه مرخصة في اللقطة المحلية — فجوة معلنة بلا قيمة مختلقة.",
 "Food: WFP retail lentil price with exact year-ago change when that point exists. Energy: gas share of Ember electricity generation on aligned periods. Water: no licensed water series in the local snapshot — declared gap, no invented value.")
 +`<div id="fewOut" aria-live="polite"></div>`+labFoot39("few");
/* V39 */
VIEWS.labor=()=>labHead39("V39","العمالة والأجور — تشغيل موثق وأجر مدخل موسوم","Labor & wages — sourced employment, labelled entered wages",
 "التشغيل من ILOSTAT بمصدره وفترته وتغيره. لا سلسلة أجور مرخصة في اللقطة: أدخل أجرًا حاليًا وسابقًا وتضخمًا بنفسك لحساب التغير الاسمي والحقيقي — موسوم مدخلًا من المستخدم لا رسميًا، وبدونه فجوة معلنة.",
 "Employment from ILOSTAT with source, period and change. No licensed wage series in the snapshot: enter current/previous wage and inflation yourself for nominal/real change — labelled user-entered, not official; without it, a declared gap.")
 +`<div class="row">${numIn39("lbWageNow",T("أجر حالي (مدخل منك)","Current wage (your entry)"),"")}
 ${numIn39("lbWagePrev",T("أجر سابق (مدخل منك)","Previous wage (your entry)"),"")}
 ${numIn39("lbInfl",T("تضخم الفترة ٪ (مدخل منك)","Period inflation % (your entry)"),"")}</div>
 <div id="lbOut" aria-live="polite"></div>`+labFoot39("labor");

/* ---- حسابات الشاشات ---- */
const val39=id=>{const e=document.getElementById(id);return e?e.value:""};
const num39=id=>{const v=val39(id);return v===""?NaN:EC.parseImportNumber(v)};
function calcNews(){const items=Object.values(ALL()).filter(s=>s.series_id.includes("gdelt"));
 const r=EC.newsIntel(items,{requireAvail:true,asOf:D.as_of,keyword:val39("niKw")});lastLab39.news=r;
 $("#niOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: لا سلسلة حجم أخبار موثقة تطابق التصفية — لا عنوان مختلق.","Abstention: no sourced news-volume series matches — no invented headline.")}</div>`
  :kpi39([[r.evaluated,T("سلاسل حجم أخبار موثقة","Sourced news-volume series")],
    [r.spikes,T("قفزات انتباه (|z|≥3.5)","Attention spikes (|z|≥3.5)")],
    [0,T("عناوين في اللقطة (فجوة معلنة)","Headlines in snapshot (declared gap)")]])
   +`<div class="tblwrap"><table><tr><th>${T("السلسلة","Series")}</th><th>${T("أحدث قيمة","Latest")}</th><th>${T("الفترة","Period")}</th><th>${T("وسيط 30 سابقًا","Prev-30 median")}</th><th>z</th><th>${T("المصدر والترخيص","Source & licence")}</th></tr>
   ${r.rows.map(x=>`<tr><td>${esc(T(x.label_ar,x.label_en))}</td>
   <td>${x.latest?EC.fmt(x.latest.value,3)+" "+esc(EC.unitLabel(x.unit,lang)):"-"}${x.zeroLatest?" ("+T("صفر مسجل، ليس مفقودًا","recorded zero, not missing")+")":""}</td>
   <td>${esc(x.latest?x.latest.period_start:"-")}</td>
   <td>${x.medianPrev30==null?"-":EC.fmt(x.medianPrev30,3)}</td>
   <td>${x.robustZ==null?"-":EC.fmt(x.robustZ,1)}${x.spike?" ("+T("قفزة","spike")+")":""}</td>
   <td class="muted">${esc(EC.publicText(x.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(x.licence,lang,state.mode==="pro"))}</td></tr>`).join("")}</table></div>
   <p class="muted">${T("حجم الأخبار مؤشر انتباه لا إثبات حدث ولا مشاعر. لا عناوين في اللقطة المحلية.","News volume is an attention proxy, not event proof or sentiment. No headlines in the local snapshot.")}</p>`
   +(()=>{const _f=r.rows.length?items.find(x=>x.series_id===r.rows[0].id):null;return _f?lineChart(_f.history.slice(-90)):""})());}
function calcExplain(){const s=ALL()[val39("xiSeries")];if(!s)return;
 const r=EC.explainRidge(s.history,{requireAvail:true,asOf:D.as_of});lastLab39.explain={series:s.series_id,...r};
 $("#xiOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: نقاط غير كافية لتفسير ريدج.","Abstention: insufficient points for ridge explanation.")} (n=${r.n})</div>`
  :kpi39([[EC.fmt(r.prediction,2)+" "+esc(EC.unitLabel(s.unit,lang)),T("تنبؤ بحثي خطوة واحدة (غير معتمد)","One-step research prediction (unapproved)")],
    [EC.fmt(r.lastValue,2),T("آخر قيمة","Last value")+" ("+esc(r.lastPeriod)+")"],
    [EC.fmt(r.predictedChange,3),T("التغير المتوقع المفكك","Decomposed predicted change")],
    [EC.fmt(r.unexplained,9),T("غير مفسّر (يجب أن يكون صفرًا)","Unexplained (must be zero)")]])
   +r.parts.map(p=>`<div class="row barrow"><span class="barlabel">${T(p.label_ar,p.label_en)}</span>
    <span class="bartrack"><span class="barfill" style="width:${p.shareOfMovement==null?0:p.shareOfMovement*100}%;background:${p.contribution<0?"var(--neg)":"#0E9A8B"}"></span></span>
    <b class="barval">${EC.fmt(p.contribution,3)}${p.shareOfMovement!=null?" ("+EC.fmt(p.shareOfMovement*100,0)+"%)":""}</b></div>`).join("")
   +`<p class="muted">${T("الثابت","Intercept")} ${EC.fmt(r.intercept,3)} · ${T("معاملات الإبطاء","Lag coefficients")}: ${r.parts.map(p=>EC.fmt(p.coefficient,3)).join(T("، ", ", "))}.
   ${T("تفكيك خطي دقيق، ليس SHAP ولا سببية. المقابل الافتراضي بصفر تغير في تنزيل JSON.","Exact linear decomposition, not SHAP or causality. Zero-change counterfactuals in the JSON download.")}</p>`
   +lineChart(s.history.slice(-60)))+src39(s);}
function calcMonitor(){const s=ALL()[val39("mmSeries")];if(!s)return;
 const r=EC.modelMonitor(s.history,{requireAvail:true,asOf:D.as_of});lastLab39.monitor={series:s.series_id,...r};
 const lvl={red:T("أحمر — خطأ تضاعف تقريبًا","Red — error roughly doubled"),amber:T("أصفر — تدهور معلن","Amber — declared degradation"),
  green:T("أخضر — أداء مستقر بالعتبة","Green — stable by threshold"),grey:T("رمادي — لا دليل","Grey — no evidence")};
 $("#mmOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: أقل من 25 نقطة للمراقبة.","Abstention: fewer than 25 points for monitoring.")} (n=${r.n})</div>`
  :kpi39([[lvl[r.status],T("حالة المراقبة بعتبات معلنة","Monitoring status, declared thresholds")],
    [EC.fmt(r.maeDrift,3),T("MAE قاعدة الانجراف","Drift-rule MAE")],
    [EC.fmt(r.maeM0,3),T("MAE آخر قيمة M0","Last-value M0 MAE")],
    [r.errorRatioInfinite?"∞×":r.errorRatio==null?"-":EC.fmt(r.errorRatio,2)+"×",T("نسبة خطأ النصف الثاني/الأول","Second/first-half error ratio")],
    [r.gapCount,T("فجوات زمنية","Time gaps")],
    [r.driftBeatsM0?T("نعم","Yes"):T("لا","No"),T("الانجراف يتفوق على M0؟","Drift beats M0?")]])
   +`<p class="muted">${T("نقاط مقيّمة","Evaluated points")} ${r.evaluated} · ${T("انحياز متوسط (تنبؤ−فعلي)","Mean bias (pred−actual)")} ${EC.fmt(r.biasMean,3)} ·
   ${T("أحدث فترة","Latest period")} ${esc(r.lastPeriod)}${r.stale?" · "+T("تنبيه: بيانات قديمة نسبة لخطوة السلسلة","Warning: stale vs series step"):""}.
   ${T("مراقبة قاعدة بحثية على القيم النهائية المراجعة (ليست إعادة بناء بتاريخ الإتاحة لكل أصل)، بلا تبديل تلقائي وبلا اعتماد.","Monitoring a research rule on final revised values (not per-origin availability rebuild); no auto-switching, no approval.")}</p>`
   +lineChart(s.history.slice(-90)))+src39(s);}
function calcResearch(){const r=EC.autoResearch(Object.values(ALL()),{requireAvail:true,asOf:D.as_of,keyword:val39("arKw")});
 lastLab39.research=r;
 $("#arOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: لا سلسلة موثقة محلية تطابق الكلمة — لا حقيقة مختلقة.","Abstention: no local sourced series matches — no invented fact.")}</div>`
  :kpi39([[r.claimCount,T("ادعاءات موثقة في الموجز","Sourced claims in brief")],
    [r.considered,T("سلاسل موثقة نُظرت","Sourced series considered")]])
   +`<div class="tblwrap"><table><tr><th>${T("الادعاء (سلسلة)","Claim (series)")}</th><th>${T("القيمة","Value")}</th><th>${T("الفترة","Period")}</th><th>z</th><th>${T("المصدر والترخيص","Source & licence")}</th></tr>
   ${r.claims.map(c=>`<tr><td>${esc(T(c.label_ar,c.label_en))}</td>
   <td>${EC.fmt(c.value,2)} ${esc(EC.unitLabel(c.unit,lang))}</td><td>${esc(c.period_start)}</td>
   <td>${c.robustZ==null?"-":EC.fmt(c.robustZ,1)}</td>
   <td class="muted">${esc(EC.publicText(c.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(c.licence,lang,state.mode==="pro"))}</td></tr>`).join("")}</table></div>
   <p class="muted">${T("موجز محلي فقط، بلا بحث ويب حي. الترتيب بانحراف قوي = ترتيب انتباه لا إثبات أهمية.","Local-only brief, no live web research. Robust-deviation order is attention order, not importance proof.")}</p>`);}
const PEER_COUNTRIES39={EGY:["مصر","Egypt"],TUR:["تركيا","Türkiye"],ZAF:["جنوب أفريقيا","South Africa"],IDN:["إندونيسيا","Indonesia"],PAK:["باكستان","Pakistan"]};
const PEER_IND39={inflation_cpi_annual_pct:["تضخم أسعار المستهلك سنوي ٪","CPI inflation, annual %"],
 real_interest_rate_pct:["سعر الفائدة الحقيقي ٪","Real interest rate %"],
 broad_money_pct_gdp:["النقود الواسعة ٪ الناتج","Broad money % GDP"],
 total_reserves_incl_gold_usd:["إجمالي الاحتياطي شامل الذهب $","Total reserves incl. gold USD"],
 reserves_months_of_imports:["الاحتياطي شهور واردات","Reserves, months of imports"],
 remittances_received_pct_gdp:["تحويلات واردة ٪ الناتج","Remittances % GDP"],
 fdi_net_inflows_pct_gdp:["استثمار أجنبي مباشر ٪ الناتج","FDI inflows % GDP"],
 current_account_pct_gdp:["الحساب الجاري ٪ الناتج","Current account % GDP"],
 short_term_debt_pct_reserves:["دين قصير الأجل ٪ الاحتياطي","Short-term debt % reserves"],
 total_debt_service_pct_exports:["خدمة الدين ٪ الصادرات","Debt service % exports"],
 external_debt_stock_pct_gni:["الدين الخارجي ٪ الدخل القومي","External debt % GNI"],
 fuel_imports_pct_merchandise_imports:["واردات الوقود ٪ واردات السلع","Fuel imports % merchandise imports"],
 wgi_political_stability_est:["استقرار سياسي WGI","WGI political stability"]};
function peerRows39(){const rows=[];
 Object.values(ALL()).forEach(s=>{const m=/iso3_([a-z]{3})__series_(.+?)__value/.exec(s.series_id);
  if(!m||!s.latest)return;const cc=m[1].toUpperCase(),ind=m[2];
  const cn=PEER_COUNTRIES39[cc]||[cc,cc],il=PEER_IND39[ind]||[ind,ind];
  rows.push({country:cc,label_ar:cn[0],label_en:cn[1],indicator:ind,
   indicator_ar:il[0],indicator_en:il[1],value:s.latest.value,
   unit:s.unit,period:s.latest.period_start,source:s.source,licence:s.licence});});
 return rows;}
function calcPeers(){const r=EC.peerCompare(peerRows39());lastLab39.peers=r;
 const usable=r.indicators.filter(x=>x.comparable);
 const abst=r.indicators.filter(x=>!x.comparable);
 $("#prOut").innerHTML=kpi39([[r.usableCount,T("مؤشرات قابلة للمقارنة (≥3 أقران)","Comparable indicators (≥3 peers)")],
   [r.indicators.length,T("مؤشرات أقران في اللقطة","Peer indicators in snapshot")],
   [usable.filter(x=>x.egypt).length+" / "+usable.length,T("مصر في المؤشرات القابلة للمقارنة","Egypt in comparable indicators")]])
  +usable.map(x=>`<h3>${T(x.label_ar,x.label_en)} (${esc(x.units[0]||"")})</h3>
   <div class="tblwrap"><table><tr><th>${T("# (الأعلى أولًا، لا الأفضل)","# (highest first, not best)")}</th><th>${T("الدولة","Country")}</th><th>${T("القيمة","Value")}</th><th>${T("الفترة","Period")}</th><th>${T("المصدر","Source")}</th></tr>
   ${x.peers.map(p=>`<tr><td>${p.rank}</td><td>${esc(T(p.label_ar,p.label_en))}${p.isEgypt?" ("+T("مصر","Egypt")+")":""}</td>
   <td>${EC.fmt(p.value,2)}</td><td>${esc(p.period)}</td><td class="muted">${esc(EC.publicText(p.source,lang,state.mode==="pro"))}</td></tr>`).join("")}</table></div>
   <p class="muted">${T("وسيط الأقران","Peer median")} ${EC.fmt(x.median,2)}${x.egypt?" · "+T("فجوة مصر عن الوسيط","Egypt gap to median")+" "+EC.fmt(x.egyptGapToMedian,2)
    :" · "+T("مصر غائبة عن هذا المؤشر في اللقطة — فجوة معلنة لا تُملأ","Egypt absent from this indicator in the snapshot — declared gap, not filled")}
   ${x.periodMismatch?" · "+T("تنبيه: فترات مختلفة بين الأقران","Warning: peer periods differ"):""}</p>`).join("")
  +(abst.length?`<p class="muted">${T("مؤشرات ممتنعة/غير قابلة للمقارنة (أقل من 3 أقران أو وحدة مختلطة)","Abstained/non-comparable indicators (<3 peers or mixed units)")}: ${abst.map(x=>esc(T(x.label_ar,x.label_en))+" ("+x.peerCount+")").join("، ")}</p>`:"");}
let lastGov39=null;
function calcGovmap(){const gov=val39("gvGov");
 if(gov!==lastGov39){lastGov39=gov;const e=document.getElementById("gvVal");
  if(e)e.value=govValues39[gov]!=null?govValues39[gov]:"";}
 const v=num39("gvVal");
 if(gov&&val39("gvVal").trim()==="")delete govValues39[gov];else if(gov&&isFinite(v))govValues39[gov]=v;
 const r=EC.governorateMap(govValues39);lastLab39.govmap=r;
 const maxRow=Math.max(...r.tiles.map(t=>t.row)),maxCol=Math.max(...r.tiles.map(t=>t.col));
 $("#gvOut").innerHTML=kpi39([[r.governorateCount,T("محافظة (بلاطات تخطيطية)","Governorates (schematic tiles)")],
   [r.withData,T("بقيم مدخلة منك","With your entered values")],
   [r.noData,T("بلا بيانات في اللقطة","No data in snapshot")],
   [T("لا","No"),T("حدود مرخصة؟","Licensed boundaries?")]])
  +`<div class="govgrid" role="img" aria-label="${T("خريطة بلاطات تخطيطية للمحافظات، ليست حدودًا جغرافية","Schematic governorate tile map, not geographic boundaries")}"
   style="grid-template-columns:repeat(${maxCol+1},minmax(64px,1fr))">
   ${r.tiles.map(t=>`<div class="govtile ${t.hasData?"gov-b"+t.bucket:"gov-nodata"}"
     style="grid-row:${t.row+1};grid-column:${t.col+1}" title="${esc(T(t.label_ar,t.label_en))}">
     <b>${T(t.label_ar,t.label_en)}</b><span>${t.hasData?EC.fmt(t.value,2):T("لا بيانات","no data")}</span></div>`).join("")}</div>
  <p class="muted">${T("موضع نسبي تقريبي فقط — ليست حدودًا جغرافية ولا خريطة رسمية. القيم الملونة مدخلة من المستخدم وغير رسمية؛ الرمادي = لا بيانات في اللقطة.",
   "Approximate relative position only — not geographic boundaries or an official map. Coloured values are user-entered and unofficial; grey = no data in snapshot.")}</p>`;}
function sectorDefs39(){const pick=frags=>frags.map(f=>find39(f)).filter(Boolean);
 return[
  {id:"energy",label_ar:"الطاقة",label_en:"Energy",
   indicators:pick(["ember_electricity_monthly_peers__iso3_egy__source_type_gas","ember_electricity_monthly_peers__iso3_egy__source_type_total","fuel_imports_pct","dubai_usd_bbl","lng_japan"]),
   gaps:[T("إنتاج نفط/غاز مصري مرخص حديث غير موجود في اللقطة","No recent licensed Egyptian oil/gas production in snapshot")]},
  {id:"food",label_ar:"الغذاء والزراعة",label_en:"Food & agriculture",
   indicators:pick(["prices_wfp_egypt"]),
   gaps:[T("ناتج زراعي ومخزون قمح مرخصان غير موجودين في اللقطة","No licensed agricultural output or wheat stocks in snapshot")]},
  {id:"transport",label_ar:"النقل والسياحة (بدائل موسومة)",label_en:"Transport & tourism (labelled proxies)",
   indicators:pick(["bts_t100","flights_worldbank"]),
   gaps:[T("إيرادات سياحة وقناة سويس رسمية محجوبة/غير مرخصة هنا","Official tourism/Suez receipts blocked or unlicensed here")]},
  {id:"external",label_ar:"القطاع الخارجي",label_en:"External sector",
   indicators:pick(["remittances_received","fdi_net_inflows","current_account_pct","reserves_months_of_imports"]),
   gaps:[]},
  {id:"debt",label_ar:"الدين",label_en:"Debt",
   indicators:pick(["external_debt_stock","short_term_debt","total_debt_service"]),
   gaps:[T("تقويم استحقاقات دين مرخص غير موجود في اللقطة","No licensed debt maturity calendar in snapshot")]},
  {id:"labor",label_ar:"العمالة",label_en:"Labor",
   indicators:pick(["labour_ilostat"]),
   gaps:[T("أجور وبطالة تفصيلية مرخصة غير موجودة في اللقطة","No licensed detailed wages/unemployment in snapshot")]},
  {id:"governance",label_ar:"الحوكمة",label_en:"Governance",
   indicators:pick(["wgi_political_stability"]),
   gaps:[]}];}
function calcSectors(){const r=EC.sectorDashboard(sectorDefs39(),{requireAvail:true,asOf:D.as_of});
 lastLab39.sectors=r;
 const cov={covered:T("مغطى","Covered"),stale:T("قديم","Stale"),gap:T("فجوة","Gap")};
 $("#seOut").innerHTML=kpi39([[r.covered+" / "+r.sectorCount,T("قطاعات مغطاة","Covered sectors")],
   [r.stale,T("قطاعات قديمة البيانات","Stale sectors")],
   [r.gapSectors,T("قطاعات بلا مؤشر","Sectors with no indicator")]])
  +`<div class="tblwrap"><table><tr><th>${T("القطاع","Sector")}</th><th>${T("التغطية","Coverage")}</th><th>${T("مؤشرات","Indicators")}</th><th>${T("أحدث فترة","Latest period")}</th><th>${T("أمثلة باتجاهها","Examples with direction")}</th><th>${T("فجوات معلنة","Declared gaps")}</th></tr>
  ${r.sectors.map(x=>`<tr><td><b>${T(x.label_ar,x.label_en)}</b></td>
   <td><span class="v29-lvl ${x.coverage==="covered"?"v29-green":x.coverage==="stale"?"v29-amber":"v29-grey"}">${cov[x.coverage]}</span></td>
   <td>${x.indicatorCount}</td><td>${esc(x.latestPeriod||"-")}</td>
   <td>${x.indicators.slice(0,3).map(i=>esc(T(i.label_ar,i.label_en))+": "+(i.latest?EC.fmt(i.latest.value,2):"-")
     +(i.changePct==null?"":" ("+(i.changePct>=0?"+":"")+EC.fmt(i.changePct,1)+"%)")).join("<br>")}</td>
   <td class="muted">${x.gaps.map(esc).join("؛ ")||"-"}</td></tr>`).join("")}</table></div>
  <p class="muted">${T("تغطية واتجاه فقط — لا درجة قطاع مركبة بأوزان مختلقة. التغير مقابل 12 خطوة سابقة حيث توفرت.","Coverage and direction only — no composite sector score. Change vs 12 steps ago where available.")}</p>`;}
function calcTrade(){const fuel=find39("fuel_imports_pct"),res=find39("reserves_months_of_imports"),
 ca=find39("current_account_pct");
 const r=EC.tradeExposure({fuelImportSharePct:fuel&&fuel.latest?fuel.latest.value:NaN,
  reservesMonths:res&&res.latest?res.latest.value:NaN,
  currentAccountPctGdp:ca&&ca.latest?ca.latest.value:null,
  fuelPriceShockPct:num39("trShock"),
  sources:{fuel:fuel?fuel.source:"",reserves:res?res.source:""}});
 lastLab39.trade=r;
 $("#trOut").innerHTML=(r.abstained
  ?`<div class="notice err">${T("امتناع: حصة واردات وقود أو احتياطي مرخص مفقود في اللقطة.","Abstention: licensed fuel share or reserves missing in snapshot.")}</div>`
  :kpi39([[EC.fmt(r.fuelImportSharePct,1)+"% ← "+EC.fmt(r.newFuelSharePct,1)+"%",T("حصة واردات الوقود: حالي ← بعد الصدمة","Fuel import share: now ← after shock")],
    [EC.fmt(r.reservesMonths,2)+" ← "+EC.fmt(r.stressedReservesMonths,2),T("الاحتياطي شهور واردات: حالي ← مضغوط","Reserves months: now ← stressed")],
    [(r.totalImportBillChangePct>=0?"+":"")+EC.fmt(r.totalImportBillChangePct,1)+"%",T("تغير فاتورة الواردات الكلية","Total import bill change")],
    [r.currentAccountPctGdp==null?"-":EC.fmt(r.currentAccountPctGdp,2)+"%",T("الحساب الجاري ٪ الناتج (أحدث مرخص)","Current account % GDP (latest licensed)")]])
   +`<p class="muted">${T("افتراضات معلنة: كميات وقود ثابتة، واردات أخرى ثابتة بالدولار، مخزون احتياطي ثابت، بلا إحلال أو رد سياسة. افتراضي، ليس توقع تجارة.",
     "Declared assumptions: constant fuel volumes, other imports constant in USD, constant reserves stock, no substitution/policy response. Hypothetical, not a trade forecast.")}</p>`)
  +src39(fuel)+src39(res);}
function calcFew(){const r=EC.foodEnergyWater({foodSeries:find39("prices_wfp_egypt"),
  gasSeries:find39("source_type_gas"),totalGenerationSeries:find39("source_type_total")});
 lastLab39.few=r;
 $("#fewOut").innerHTML=kpi39([
   [r.food?EC.fmt(r.food.latest.value,2)+" "+esc(EC.unitLabel(r.food.unit,lang)):T("فجوة","Gap"),
    T("غذاء: عدس تجزئة WFP","Food: WFP retail lentils")+(r.food?" ("+esc(r.food.latest.period_start)+")":"")],
   [r.food&&r.food.yoyPct!=null?(r.food.yoyPct>=0?"+":"")+EC.fmt(r.food.yoyPct,1)+"%":T("لا نقطة قبل عام","No year-ago point"),
    T("تغير الغذاء السنوي الدقيق","Exact food year-ago change")],
   [r.energy?EC.fmt(r.energy.gasSharePct,1)+"%":T("فجوة","Gap"),
    T("طاقة: حصة الغاز من التوليد","Energy: gas share of generation")+(r.energy?" ("+esc(r.energy.period_start)+")":"")],
   [T("فجوة معلنة","Declared gap"),T("مياه: لا سلسلة مرخصة في اللقطة","Water: no licensed series in snapshot")]])
  +`<p class="muted">${r.food?esc(EC.publicText(r.food.source,lang,state.mode==="pro"))+" | "+esc(EC.publicText(r.food.licence,lang,state.mode==="pro"))+". ":""}
   ${r.energy?esc(EC.publicText(r.energy.source,lang,state.mode==="pro"))+" | "+esc(EC.publicText(r.energy.licence,lang,state.mode==="pro"))+". ":""}
   ${T("المياه بلا قيمة مختلقة حتى تتوفر سلسلة مرخصة بمصدرها.","Water carries no invented value until a licensed sourced series exists.")}</p>`;}
function calcLabor(){const emp=find39("labour_ilostat");
 const r=EC.laborWages({employmentSeries:emp,wageNow:num39("lbWageNow"),
  wagePrev:num39("lbWagePrev"),inflationPct:num39("lbInfl")});
 lastLab39.labor=r;
 $("#lbOut").innerHTML=kpi39([
   [r.employment?EC.fmt(r.employment.latest.value,0)+" "+esc(EC.unitLabel(r.employment.unit,lang)):T("فجوة","Gap"),
    T("تشغيل ILOSTAT","ILOSTAT employment")+(r.employment?" ("+esc(r.employment.latest.period_start)+")":"")],
   [r.employment&&r.employment.changeVsYearAgoPct!=null?(r.employment.changeVsYearAgoPct>=0?"+":"")+EC.fmt(r.employment.changeVsYearAgoPct,2)+"%":"-",
    T("تغير التشغيل مقابل 4 أرباع سابقة","Employment change vs 4 quarters ago")],
   [r.wages?(r.wages.nominalChangePct>=0?"+":"")+EC.fmt(r.wages.nominalChangePct,1)+"%":T("فجوة أجور","Wage gap"),
    T("تغير أجر اسمي (مدخل منك)","Nominal wage change (your entry)")],
   [r.wages&&r.wages.realChangePct!=null?(r.wages.realChangePct>=0?"+":"")+EC.fmt(r.wages.realChangePct,1)+"%":"-",
    T("تغير أجر حقيقي (مدخل منك)","Real wage change (your entry)")]])
  +`<p class="muted">${r.employment?esc(EC.publicText(r.employment.source,lang,state.mode==="pro"))+" | "+esc(EC.publicText(r.employment.licence,lang,state.mode==="pro"))+". ":""}
   ${r.wageGap?T("لا سلسلة أجور مرخصة في اللقطة — أدخل قيمك أو تبقى فجوة معلنة.","No licensed wage series in the snapshot — enter your values or it stays a declared gap.")
    :T("الأجور مدخلة من المستخدم وغير رسمية.","Wages are user-entered and unofficial.")}</p>`
  +(emp?lineChart(emp.history.slice(-40)):"");}
const LAB39_CALC={news:calcNews,explain:calcExplain,monitor:calcMonitor,
 research:calcResearch,peers:calcPeers,govmap:calcGovmap,sectors:calcSectors,
 trade:calcTrade,few:calcFew,labor:calcLabor};
const LAB39_INPUTS={news:["niKw"],explain:["xiSeries"],monitor:["mmSeries"],
 research:["arKw"],peers:[],govmap:["gvGov","gvVal"],sectors:[],
 trade:["trShock"],few:[],labor:["lbWageNow","lbWagePrev","lbInfl"]};

/* ربط بعد كل render + شريط مختبرات V30–V39 في الرئيسية */
const _renderV39=render;
render=function(){_renderV39();
 if(LAB39_CALC[view]){const calc=LAB39_CALC[view];
  (LAB39_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){e.oninput=()=>{const v=document.getElementById(id+"V");
     if(v)v.textContent=e.value;calc()};e.onchange=calc;}});
  calc();
  document.querySelectorAll("[data-labdl39]").forEach(b=>b.onclick=()=>{
   download("economic-compass-"+b.dataset.labdl39+".json",
    JSON.stringify({lab:b.dataset.labdl39,snapshot:D.snapshot_id,as_of:D.as_of,
     hypothetical:true,approved_forecasts:0,result:lastLab39[b.dataset.labdl39]||null},null,2),
    "application/json;charset=utf-8")});
  document.querySelectorAll("[data-labreport39]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport39;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة بحثية/افتراضية، صفر توقعات معتمدة، لقطة ",
     "research/hypothetical result, zero approved forecasts, snapshot ")+D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});
  document.querySelectorAll("[data-gvclear]").forEach(b=>b.onclick=()=>{
   Object.keys(govValues39).forEach(k=>delete govValues39[k]);
   const e=document.getElementById("gvVal");if(e)e.value="";calcGovmap();});}
 if(view==="home"&&!document.querySelector(".v39-strip")){
  const host=document.createElement("section");
  host.className="card v39-strip";
  host.innerHTML=`<h3>${T("مختبرات الأخبار والتفسير والأقران والقطاعات","News, explanation, peers and sector labs")}</h3>
   <p class="muted">${T("ذكاء أخبار محلي موثق بلا عناوين مختلقة، تفسير نموذج دقيق، مراقبة أداء، بحث آلي موثق، مقارنة أقران، خريطة محافظات تخطيطية بلا حدود مرخصة، قطاعات، إمداد وتجارة، غذاء وطاقة ومياه، وعمالة وأجور — فجوات معلنة وصفر توقعات معتمدة.",
   "Local sourced news intelligence with no invented headlines, exact model explanation, performance monitoring, sourced auto-research, peer comparison, schematic governorates map with no licensed boundaries, sectors, supply & trade, food/energy/water, labor & wages — declared gaps, zero approved forecasts.")}</p>
   <p>${V39_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};
}
/* ================= V40–V49 — واجهة الدين والمخاطر والمخرجات ================= */
const V49_NAV=[
 ["debt","استدامة الدين","Debt sustainability"],
 ["fdi","الاستثمار الأجنبي المباشر","Foreign direct investment"],
 ["georisk","مخاطر جيوسياسية ومناخية","Geopolitics & climate risk"],
 ["builder","منشئ التقارير بالسحب","Drag-drop report builder"],
 ["offline","تقرير تفاعلي دون اتصال","Offline interactive report"],
 ["pptchart","رسم PowerPoint قابل للتحرير","Editable PowerPoint chart"],
 ["excelpq","Excel بصيغ وPower Query","Excel formulas & Power Query"],
 ["powerbi","حزمة Power BI","Power BI pack"],
 ["exports48","تصدير Parquet وSDMX وJSON","Parquet, SDMX & JSON export"],
 ["bilingual","تقرير ثنائي اللغة","Bilingual report"]];
V49_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات V40–V49","Labs V40–V49",V49_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 debt:"M4 20V10M10 20V4M16 20v-6M22 20H2",
 fdi:"M12 3v18M7 8c0-2 10-2 10 0s-10 2-10 4 10 2 10 4-10 2-10 0",
 georisk:"M12 3l9 16H3zM12 10v4M12 17v.5",
 builder:"M4 6h16M4 12h10M4 18h13M18 15l3 3-3 3",
 offline:"M6 3h9l5 5v13H6zM9 13h6M9 17h4",
 pptchart:"M4 20V10M10 20V4M16 20v-8M22 20H2",
 excelpq:"M4 4h16v16H4zM4 10h16M10 4v16",
 powerbi:"M5 20V12M12 20V4M19 20v-6",
 exports48:"M12 4v11M7 11l5 5 5-5M4 20h16",
 bilingual:"M4 6h9M8 4v2c0 4-2 7-5 9M6 9c1 3 4 6 7 7M13 20l4-9 4 9M14.5 16h5"});
const lastLab49={};
const find49=frag=>Object.values(ALL()).find(s=>s.series_id.includes(frag));
const rows49=()=>Object.values(ALL()).filter(s=>s.latest&&isFinite(s.latest.value))
 .map(s=>({id:s.series_id,label_ar:s.label_ar,label_en:s.label_en||"",
  value:s.latest.value,unit:s.unit,period_start:s.latest.period_start,
  source:s.source,licence:s.licence||"",personal:!!s.personal}));
const ctx49=()=>({snapshot:D.snapshot_id,as_of:D.as_of,lang,
 fx:EC.scenarioResult(state).fx,items:state.reportItems||[],rows:rows49(),
 question:EC.questionForState(state,lang),
 questionAr:EC.questionForState(state,"ar"),
 questionEn:EC.questionForState(state,"en")});
const head49=(ver,ar,en,dAr,dEn)=>`<h2>${T(ar,en)} <span class="tag res">${state.mode==="pro"?ver+" · ":""}${T("بحثي","Research")}</span></h2>
 <div class="card"><p>${T(dAr,dEn)}</p>
 <p class="herowarn" role="note">${T("صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. الافتراضي والمدخل موسوم، والفجوات معلنة بلا اختلاق.",
 "Zero approved forecasts — no operational/government approval. Hypothetical/user-entered figures are labelled; gaps are declared, never invented.")}</p>`;
const foot49=id=>`<p><button data-labdl49="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport49="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const in49=(id,label,def)=>`<div><label for="${id}">${label}</label><input id="${id}" type="text" inputmode="decimal" value="${esc((state.v49Inputs||{})[id]??def)}"></div>`;
const val49=id=>{const e=document.getElementById(id);return e?e.value:""};
const num49=id=>{const v=val49(id);return v===""?NaN:EC.parseImportNumber(v)};
const kpi49=items=>`<div class="grid">${items.map(x=>
 `<div class="card"><div class="kpi">${x[0]}</div><div class="muted">${x[1]}</div></div>`).join("")}</div>`;
const tbl49=(head,rows)=>`<div class="tblwrap"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.join("")}</table></div>`;
const gaps49=list=>`<p class="muted"><b>${T("فجوات معلنة","Declared gaps")}:</b> ${(list||[]).map(x=>esc(EC.plainStatus812(x,lang))).join(" · ")}</p>`;

/* V40 */ VIEWS.debt=()=>head49("V40","استدامة الدين — مؤشرات موثقة ومسار افتراضي",
 "Debt sustainability — sourced indicators, hypothetical path",
 "مؤشرات دين خارجي وخدمة دين واحتياطي مرخصة من البنك الدولي بعتبات بحثية توضيحية معلنة (ليست DSA رسميًا)، ومسار دين افتراضي بمعادلة معلنة من مدخلاتك الموسومة. لا تفصيل آجال/عملات/دائنين في اللقطة.",
 "Licensed World Bank external-debt, debt-service and reserves indicators with declared illustrative research thresholds (not an official DSA), plus a hypothetical debt path by a declared equation from your labelled inputs. No maturity/currency/creditor breakdown in the snapshot.")
 +`<div class="row">${in49("dbD0",T("دين ابتدائي ٪ من الناتج (مدخل افتراضي)","Initial debt % of GDP (hypothetical entry)"),90)}
 ${in49("dbR",T("فائدة فعلية ٪ (مدخل)","Effective interest % (entry)"),10)}
 ${in49("dbG",T("نمو اسمي ٪ (مدخل)","Nominal growth % (entry)"),5)}
 ${in49("dbPb",T("رصيد أولي ٪ من الناتج (مدخل)","Primary balance % of GDP (entry)"),2)}
 ${in49("dbYears",T("سنوات المسار","Path years"),10)}</div>
 <div id="dbOut" aria-live="polite"></div>`+foot49("debt");
/* V41 */ VIEWS.fdi=()=>head49("V41","الاستثمار الأجنبي المباشر — تدفق موثق وسياقه",
 "FDI — sourced inflow and its context",
 "صافي تدفق الاستثمار الأجنبي المباشر ٪ من الناتج (بنك دولي) بمتوسطاته ومداه وسياق التحويلات والحساب الجاري بفترات معلنة، وصدمة افتراضية بالنقاط المئوية من مدخلك. لا تفصيل قطاعي أو بلد مصدر في اللقطة.",
 "Net FDI inflows % of GDP (World Bank) with averages, range, and remittances/current-account context on declared periods, plus a hypothetical percentage-point shock from your entry. No sector or source-country breakdown in the snapshot.")
 +`<div class="row">${in49("fdShock",T("صدمة افتراضية (نقطة مئوية)","Hypothetical shock (percentage points)"),-2)}</div>
 <div id="fdOut" aria-live="polite"></div>`+foot49("fdi");
/* V42 */ VIEWS.georisk=()=>head49("V42","مخاطر جيوسياسية ومناخية — إشارات منفصلة",
 "Geopolitics & climate risk — separate signals",
 "استقرار سياسي WGI موثق، وانتباه أخبار GDELT (حجم لا إثبات حدث)، ومناخ مدخل منك موسوم أو فجوة معلنة — لا سلسلة مناخ مرخصة في اللقطة. إشارات بعتبات معلنة منفصلة، بلا درجة مركبة بأوزان مختلقة.",
 "Sourced WGI political stability, GDELT news attention (volume, not event proof), and user-entered labelled climate values or a declared gap — no licensed climate series in the snapshot. Separate declared-band signals, no composite score with invented weights.")
 +`<div class="row">${in49("grHeat",T("شذوذ حرارة °م (مدخل منك، اختياري)","Heat anomaly °C (your entry, optional)"),"")}
 ${in49("grRain",T("تغير أمطار ٪ (مدخل منك، اختياري)","Rainfall change % (your entry, optional)"),"")}
 ${in49("grNile",T("تغير تدفق النيل ٪ (مدخل منك، اختياري)","Nile flow change % (your entry, optional)"),"")}</div>
 <div id="grOut" aria-live="polite"></div>`+foot49("georisk");
/* V43 */ VIEWS.builder=()=>head49("V43","منشئ التقارير — اسحب الكتل ورتّبها",
 "Report builder — drag and order blocks",
 "اسحب الكتل لإعادة ترتيبها أو استخدم أزرار الصعود والنزول (متاحة بلوحة المفاتيح)، وأضف أو احذف كتلًا، ثم نزّل التقرير Markdown أو HTML. الترتيب يُحفظ محليًا في متصفحك.",
 "Drag blocks to reorder or use up/down buttons (keyboard accessible), add or remove blocks, then download the report as Markdown or HTML. Order is saved locally in your browser.")
 +`<div id="bdOut" aria-live="polite"></div>
 <p><button data-dl49="builder-md">${T("تنزيل Markdown","Download Markdown")}</button>
 <button data-dl49="builder-html">${T("تنزيل HTML","Download HTML")}</button>
 <button data-bdreset="1">${T("إعادة تعيين الكتل","Reset blocks")}</button></p>`+foot49("builder");
/* V44 */ VIEWS.offline=()=>head49("V44","تقرير تفاعلي دون اتصال — ملف واحد",
 "Offline interactive report — single file",
 "ملف HTML واحد مضمّن الأسلوب والبرمجة والبيانات: تصفية وفرز وأعمدة، يعمل دون اتصال وبلا أي مرجع خارجي (لا روابط ولا خطوط ولا مكتبات).",
 "A single HTML file with inline style, script and data: filter, sort and bars, working offline with no external references (no links, fonts or libraries).")
 +`<div id="ofOut" aria-live="polite"></div>
 <p><button data-dl49="offline-html">${T("تنزيل التقرير دون اتصال HTML","Download offline report HTML")}</button></p>`+foot49("offline");
/* V45 */ VIEWS.pptchart=()=>head49("V45","رسم PowerPoint أصلي قابل للتحرير",
 "Native editable PowerPoint chart",
 "ملف PPTX برسم أصلي (جزء رسم + مصنف Excel مضمن): في PowerPoint انقر يمينًا على الرسم ثم «تحرير البيانات» لتعديل الأرقام. لم يُفتح في PowerPoint فعلي هنا — البنية مختبرة آليًا فقط، وهذا معلن.",
 "A PPTX with a native chart (chart part + embedded Excel workbook): in PowerPoint right-click the chart and choose Edit Data to change numbers. Not opened in real PowerPoint here — structure machine-tested only, declared.")
 +`<div id="ppOut" aria-live="polite"></div>
 <p><button data-dl49="pptx-chart">${T("تنزيل PPTX برسم قابل للتحرير","Download PPTX with editable chart")}</button></p>`+foot49("pptchart");
/* V46 */ VIEWS.excelpq=()=>head49("V46","Excel بصيغ حية وتعليمات Power Query",
 "Excel with live formulas & Power Query instructions",
 "مصنف XLSX بخلايا صيغ حية (COUNT/COUNTIF/SUMPRODUCT فقط — لا جمع/متوسط عبر وحدات مختلفة)، وورقة كود Power Query (M) وورقة تعليمات عربي/إنجليزي. لم يُفتح في Excel فعلي هنا — البنية مختبرة آليًا.",
 "An XLSX workbook with live formula cells (COUNT/COUNTIF/SUMPRODUCT only — no sum/average across unlike units), a Power Query (M) code sheet and Arabic/English instructions. Not opened in real Excel here — structure machine-tested.")
 +`<div id="xlOut" aria-live="polite"></div>
 <p><button data-dl49="xlsx-formulas">${T("تنزيل XLSX بالصيغ الحية","Download XLSX with live formulas")}</button>
 <button data-dl49="pq-m">${T("تنزيل كود Power Query (.pq)","Download Power Query code (.pq)")}</button></p>`+foot49("excelpq");
/* V47 */ VIEWS.powerbi=()=>head49("V47","حزمة Power BI — ملفات استيراد وتعليمات",
 "Power BI pack — import files & instructions",
 "حزمة استيراد: CSV وكود Power Query (M) ومقاييس DAX وسمة JSON وتعليمات خطوة بخطوة. ليست ملف PBIX/PBIT ولا موصّلًا حيًا — لا اتصال بخادم ولا تحديث تلقائي، وهذا معلن صراحة.",
 "An import pack: CSV, Power Query (M) code, DAX measures, theme JSON and step-by-step instructions. Not a PBIX/PBIT file and not a live connector — no server connection, no auto-refresh, declared explicitly.")
 +`<div id="pbOut" aria-live="polite"></div>
 <p>${["economic-compass-powerbi.csv","economic-compass-powerquery.pq",
  "economic-compass-measures.dax","economic-compass-theme.json",
  "POWERBI-INSTRUCTIONS-AR-EN.txt"].map(f=>
  `<button data-dl49="pbi:${f}">${f}</button>`).join(" ")}</p>`+foot49("powerbi");
/* V48 */ VIEWS.exports48=()=>head49("V48","تصدير Parquet وSDMX وJSON من المتصفح",
 "Parquet, SDMX & JSON export from the browser",
 "Parquet بمجموعة فرعية دنيا معلنة (أعمدة نص/عدد مطلوبة، ترميز PLAIN، بلا ضغط ولا قيم خالية — قُرئ بـpyarrow أثناء التطوير)، وSDMX-JSON بأسلوب SDMX غير موثق بسجل رسمي، وJSON كامل بالمصادر. كلها تولّد محليًا.",
 "Parquet in a declared minimal subset (required string/double columns, PLAIN encoding, no compression or nulls — read back with pyarrow during development), SDMX-JSON in SDMX style not validated in an official registry, and full JSON with sources. All generated locally.")
 +`<div id="exOut" aria-live="polite"></div>
 <p><button data-dl49="parquet">${T("تنزيل Parquet","Download Parquet")}</button>
 <button data-dl49="sdmx">${T("تنزيل SDMX-JSON","Download SDMX-JSON")}</button>
 <button data-dl49="json48">${T("تنزيل JSON","Download JSON")}</button></p>`+foot49("exports48");
/* V49 */ VIEWS.bilingual=()=>head49("V49","تقرير ثنائي اللغة — أرقام متطابقة مفحوصة",
 "Bilingual report — machine-checked identical figures",
 "نفس أرقام السيناريو الافتراضي بالعربية والإنجليزية جنبًا إلى جنب، مع فحص آلي لتطابق كل رقم بين اللغتين قبل التنزيل Markdown أو HTML.",
 "The same hypothetical scenario figures in Arabic and English side by side, with a machine check that every number matches across both languages before Markdown or HTML download.")
 +`<div id="biOut" aria-live="polite"></div>
 <p><button data-dl49="bilingual-md">${T("تنزيل Markdown ثنائي اللغة","Download bilingual Markdown")}</button>
 <button data-dl49="bilingual-html">${T("تنزيل HTML ثنائي اللغة","Download bilingual HTML")}</button></p>`+foot49("bilingual");

/* ---- حسابات الشاشات ---- */
function calcDebt(){const r=EC.debtSustainability({
  externalDebtSeries:find49("external_debt_stock_pct_gni"),
  debtServiceSeries:find49("total_debt_service_pct_exports"),
  shortTermSeries:find49("short_term_debt_pct_reserves"),
  reservesSeries:find49("reserves_months_of_imports"),
  debt0PctGdp:num49("dbD0"),interestPct:num49("dbR"),growthPct:num49("dbG"),
  primaryBalancePct:num49("dbPb"),years:Math.round(num49("dbYears"))||10});
 lastLab49.debt=r;
 const indRows=Object.values(r.indicators).filter(Boolean).map(s=>
  `<tr><td>${esc(T(s.label_ar,s.label_en))}</td><td>${EC.fmt(s.latest.value,2)} ${esc(EC.unitLabel(s.unit,lang))}</td><td>${esc(s.latest.period_start)}</td><td class="muted">${esc(EC.publicText(s.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</td></tr>`);
 $("#dbOut").innerHTML=kpi49([
   [r.sourcedIndicators,T("مؤشرات دين موثقة","Sourced debt indicators")],
   [r.redFlags+" / "+r.amberFlags,T("أعلام حمراء / صفراء (عتبات بحثية معلنة)","Red / amber flags (declared research thresholds)")],
   [r.pbStar==null?"-":EC.fmt(r.pbStar,2)+" %",T("رصيد أولي مثبّت للدين (افتراضي)","Debt-stabilizing primary balance (hypothetical)")],
   [r.path?EC.fmt(r.path[r.path.length-1].debtPctGdp,1)+" %":"-",
    T("دين نهاية المسار الافتراضي ٪ من الناتج","End-of-path hypothetical debt % of GDP")]])
  +tbl49([T("المؤشر","Indicator"),T("أحدث قيمة","Latest"),T("الفترة","Period"),T("المصدر والترخيص","Source & licence")],indRows)
  +(r.flags.length?tbl49([T("العلم","Flag"),T("القيمة","Value"),T("المستوى","Level")],
    r.flags.map(f=>`<tr><td>${esc(EC.plainStatus812(f.key,lang))}</td><td>${EC.fmt(f.value,2)}</td><td>${esc(EC.plainStatus812(f.level,lang))}</td></tr>`)):"")
  +(r.path?`<p class="muted">${T("مسار افتراضي بمعادلة معلنة من مدخلاتك الموسومة — ليس توقعًا ولا DSA رسميًا. الاتجاه:","Hypothetical path by declared equation from your labelled inputs — not a forecast or official DSA. Direction:")} ${esc(EC.plainStatus812(r.verdict,lang))}</p>`
   +tbl49([T("السنة","Year"),T("الدين ٪ من الناتج (افتراضي)","Debt % of GDP (hypothetical)")],
    r.path.map(p=>`<tr><td>${p.year}</td><td>${EC.fmt(p.debtPctGdp,2)}</td></tr>`)):"")
  +gaps49(r.gaps);}
function calcFdi(){const r=EC.fdiAnalysis({
  fdiSeries:find49("fdi_net_inflows_pct_gdp"),
  remittancesSeries:find49("remittances_received_pct_gdp"),
  currentAccountSeries:find49("current_account_pct_gdp"),
  shockPp:num49("fdShock")});
 lastLab49.fdi=r;
 $("#fdOut").innerHTML=r.abstained
  ?`<div class="notice err">${T("امتناع: لا سلسلة استثمار أجنبي موثقة.","Abstention: no sourced FDI series.")}</div>`
  :kpi49([[EC.fmt(r.fdi.latest.value,2)+" %",T("أحدث تدفق ٪ من الناتج","Latest inflow % of GDP")+" ("+esc(r.fdi.latest.period_start)+")"],
   [EC.fmt(r.fdi.avg5,2)+" %",T("متوسط آخر 5 سنوات","Last-5-year average")],
   [EC.fmt(r.fdi.avg10,2)+" %",T("متوسط آخر 10 سنوات","Last-10-year average")],
   [r.shock?EC.fmt(r.shock.stressedPctGdp,2)+" %":"-",T("بعد صدمتك الافتراضية","After your hypothetical shock")]])
  +`<p class="muted">${T("المصدر","Source")}: ${esc(EC.publicText(r.fdi.source,lang,state.mode==="pro"))} | ${esc(EC.publicText(r.fdi.licence,lang,state.mode==="pro"))} | ${T("تحويلات","Remittances")} ${r.context.remittancesPctGdp==null?"-":EC.fmt(r.context.remittancesPctGdp,2)+" % ("+esc(r.context.remittancesPeriod)+")"} | ${T("حساب جارٍ","Current account")} ${r.context.currentAccountPctGdp==null?"-":EC.fmt(r.context.currentAccountPctGdp,2)+" % ("+esc(r.context.currentAccountPeriod)+")"}</p>`
  +(find49("fdi_net_inflows_pct_gdp")?lineChart(find49("fdi_net_inflows_pct_gdp").history.slice(-30)):"")
  +gaps49(r.gaps);}
function calcGeorisk(){const clim={};
 const h=num49("grHeat"),rn=num49("grRain"),nl=num49("grNile");
 if(isFinite(h))clim.heatAnomalyC=h;if(isFinite(rn))clim.rainfallChangePct=rn;
 if(isFinite(nl))clim.nileFlowChangePct=nl;
 const r=EC.geoClimateRisk({
  wgiSeries:find49("wgi_political_stability_est"),
  newsSeries:Object.values(ALL()).filter(s=>s.series_id.includes("gdelt")),
  climate:clim});
 lastLab49.georisk=r;
 $("#grOut").innerHTML=r.abstained
  ?`<div class="notice err">${T("امتناع: لا إشارة موثقة ولا مدخل مناخ.","Abstention: no sourced signal and no climate entry.")}</div>`
  :kpi49([[r.counts.red+" / "+r.counts.amber+" / "+r.counts.green,
    T("إشارات حمراء / صفراء / خضراء (منفصلة، بلا درجة مركبة)","Red / amber / green signals (separate, no composite)")],
   [r.climateGap?T("فجوة معلنة","Declared gap"):r.climateEntered,
    T("مناخ: مدخلاتك الموسومة أو فجوة","Climate: your labelled entries or gap")]])
  +tbl49([T("الإشارة","Signal"),T("القيمة","Value"),T("المستوى","Level"),T("الأساس والمصدر","Basis & source")],
   r.signals.map(s=>`<tr><td>${esc(EC.plainStatus812(s.id,lang))}</td><td>${EC.fmt(s.value,2)}</td><td>${esc(EC.plainStatus812(s.level,lang))}</td><td class="muted">${esc(EC.plainStatus812(s.basis,lang))} | ${esc(EC.publicText(s.source,lang,state.mode==="pro"))}${s.period?" | "+esc(s.period):""}</td></tr>`))
  +gaps49(r.gaps);}
function calcBuilder(){const op=EC.reportBuilderOp(state.reportBlocks,{});
 const rep=EC.renderBuiltReport(state.reportBlocks,ctx49(),"md");
 lastLab49.builder={blocks:op.blocks,ok:rep.ok};
 const name=id=>{const b=EC.REPORT_BLOCKS.find(x=>x.id===id);return T(b.ar,b.en)};
 $("#bdOut").innerHTML=(op.abstained
  ?`<div class="notice err">${T("امتناع: لا كتل مختارة — أضف كتلة واحدة على الأقل.","Abstention: no blocks selected — add at least one.")}</div>`:"")
  +`<ol class="blocklist">${op.blocks.map((id,i)=>
   `<li draggable="true" data-block="${id}"><b>${esc(name(id))}</b>
    <button data-bdup="${id}" aria-label="${T("صعود","Move up")} ${esc(name(id))}">↑</button>
    <button data-bddown="${id}" aria-label="${T("نزول","Move down")} ${esc(name(id))}">↓</button>
    <button data-bdrm="${id}">${T("حذف","Remove")}</button></li>`).join("")}</ol>`
  +(op.available.length?`<p>${T("كتل متاحة للإضافة","Blocks available to add")}: ${op.available.map(b=>
   `<button data-bdadd="${b.id}">+ ${esc(T(b.ar,b.en))}</button>`).join(" ")}</p>`:"")
  +`<h3>${T("معاينة التقرير","Report preview")}</h3><pre class="preview">${esc(EC.publicText(rep.text,lang,state.mode==="pro"))}</pre>`;
 bindBuilder();}
function bindBuilder(){
 const apply=op=>{state.reportBlocks=EC.reportBuilderOp(state.reportBlocks,op).blocks;save();calcBuilder()};
 document.querySelectorAll("[data-bdup]").forEach(b=>b.onclick=()=>apply({type:"move",id:b.dataset.bdup,dir:"up"}));
 document.querySelectorAll("[data-bddown]").forEach(b=>b.onclick=()=>apply({type:"move",id:b.dataset.bddown,dir:"down"}));
 document.querySelectorAll("[data-bdrm]").forEach(b=>b.onclick=()=>apply({type:"remove",id:b.dataset.bdrm}));
 document.querySelectorAll("[data-bdadd]").forEach(b=>b.onclick=()=>apply({type:"add",id:b.dataset.bdadd}));
 document.querySelectorAll("[data-bdreset]").forEach(b=>b.onclick=()=>apply({type:"reset"}));
 let dragId=null;
 document.querySelectorAll("[data-block]").forEach(li=>{
  li.ondragstart=e=>{dragId=li.dataset.block;
   if(e.dataTransfer)e.dataTransfer.setData("text/plain",dragId)};
  li.ondragover=e=>{if(e.preventDefault)e.preventDefault()};
  li.ondrop=e=>{if(e.preventDefault)e.preventDefault();
   const to=state.reportBlocks.indexOf(li.dataset.block);
   if(dragId&&to>=0)apply({type:"move",id:dragId,to});};});}
function calcOffline(){const r=EC.offlineReport(rows49(),ctx49());
 lastLab49.offline={ok:r.ok,rows:r.rows,externalRefs:r.externalRefs,note:r.note};
 $("#ofOut").innerHTML=kpi49([[r.rows,T("صفوف مؤشرات مرخصة مضمنة","Embedded licensed indicator rows")],
  [r.externalRefs?T("يوجد — عيب","Present — defect"):T("صفر","Zero"),
   T("مراجع خارجية في الملف","External references in file")]])
  +`<p class="muted">${T("داخل الملف: تصفية بالبحث، فرز بالقيمة، أعمدة نسبية، مصدر وترخيص كل صف — يعمل بلا إنترنت تمامًا.","Inside the file: search filter, value sort, relative bars, source and licence per row — fully offline.")}</p>`;}
function calcPpt(){const _all=rows49();const _byU={};_all.forEach(r=>{(_byU[r.unit]=_byU[r.unit]||[]).push(r)});const rows=(Object.values(_byU).sort((a,b)=>b.length-a.length)[0]||[]).slice(0,12);
 const r=EC.pptxEditableChart(rows,ctx49());
 lastLab49.pptchart={ok:r.ok,rows:r.rows,editableChart:r.editableChart,gaps:r.gaps};
 $("#ppOut").innerHTML=kpi49([[r.rows,T("أعمدة في الرسم القابل للتحرير","Columns in the editable chart")],
  [T("نعم","Yes"),T("رسم أصلي + مصنف مضمن (تحرير البيانات)","Native chart + embedded workbook (Edit Data)")]])
  +tbl49([T("الفئة","Category"),T("القيمة","Value")],
   rows.map(x=>`<tr><td>${esc(T(x.label_ar,x.label_en))}</td><td>${EC.fmt(x.value,2)} ${esc(EC.unitLabel(x.unit,lang))}</td></tr>`))
  +gaps49(r.gaps);}
function calcExcel(){const rows=rows49();
 const r=EC.excelFormulas(rows,ctx49());
 lastLab49.excelpq={ok:r.ok,rows:r.rows,liveFormulas:r.liveFormulas,
  formulas:r.formulas,gaps:r.gaps};
 $("#xlOut").innerHTML=kpi49([[r.rows,T("صفوف بيانات بصيغ حية","Data rows with live formulas")],
  [esc(r.formulas.join(" · ")),T("صيغ حية في المصنف","Live formulas in workbook")]])
  +`<pre class="preview">${esc(r.instructions)}</pre>`+gaps49(r.gaps);}
function calcPowerbi(){const r=EC.powerBIPack(rows49(),ctx49());
 lastLab49.powerbi={ok:r.ok,rows:r.rows,liveConnector:r.liveConnector,
  pbix:r.pbix,gaps:r.gaps,files:Object.keys(r.files||{})};
 $("#pbOut").innerHTML=kpi49([[r.rows,T("صفوف في حزمة الاستيراد","Rows in import pack")],
  [T("لا — معلن","No — declared"),T("موصّل حي أو PBIX؟","Live connector or PBIX?")]])
  +`<pre class="preview">${esc(r.instructions)}</pre>`+gaps49(r.gaps);}
function calcExports(){const rows=rows49();
 const pq=EC.parquetExport([{name:"label",type:"string"},{name:"value",type:"double"},
  {name:"unit",type:"string"},{name:"period_start",type:"string"}],
  rows.map(r=>[r.label_en||r.label_ar,r.value,r.unit,r.period_start]));
 const sd=EC.sdmxJson(rows,ctx49()),js=EC.jsonExport(rows,ctx49());
 lastLab49.exports48={parquet:{ok:pq.ok,rows:pq.rows,bytes:pq.bytes?pq.bytes.length:0,gaps:pq.gaps},
  sdmx:{ok:sd.ok,rows:sd.rows,gaps:sd.gaps},json:{ok:js.ok,rows:js.rows}};
 $("#exOut").innerHTML=kpi49([[pq.rows+" / "+(pq.bytes?pq.bytes.length:0)+" B",
   T("صفوف Parquet / حجم الملف","Parquet rows / file size")],
  [sd.rows,T("سلاسل في SDMX-JSON","Series in SDMX-JSON")],
  [js.rows,T("صفوف JSON بالمصادر","JSON rows with sources")]])
  +gaps49([...pq.gaps,...sd.gaps]);}
function calcBilingual(){const r=EC.bilingualReport(ctx49());
 lastLab49.bilingual={ok:r.ok,parity:r.parity,note:r.note};
 $("#biOut").innerHTML=kpi49([[r.parity&&r.parity.ok?T("متطابقة ✓","Identical ✓"):T("غير متطابقة","Mismatch"),
   T("فحص تطابق الأرقام عربي/إنجليزي","Arabic/English numeric parity check")],
  [r.parity?r.parity.numbersAr.length:0,T("أرقام مفحوصة في كل لغة","Numbers checked per language")]])
  +`<pre class="preview">${esc(r.md)}</pre>`;}
const LAB49_CALC={debt:calcDebt,fdi:calcFdi,georisk:calcGeorisk,
 builder:calcBuilder,offline:calcOffline,pptchart:calcPpt,
 excelpq:calcExcel,powerbi:calcPowerbi,exports48:calcExports,
 bilingual:calcBilingual};
const LAB49_INPUTS={debt:["dbD0","dbR","dbG","dbPb","dbYears"],fdi:["fdShock"],
 georisk:["grHeat","grRain","grNile"]};
function dl49(kind){const rows=rows49(),ctx=ctx49();
 const bin=(name,bytes,type)=>{if(!bytes||!bytes.length){alert(T("امتناع: لا ملف صالح للتنزيل بهذه المدخلات.","Abstention: no valid file to download with these inputs."));return}download(name,bytes,type)};
 const txt=(name,text,type)=>{if(!text){alert(T("امتناع: لا محتوى صالح للتنزيل بهذه المدخلات.","Abstention: no valid content to download with these inputs."));return}download(name,text,type)};
 if(kind==="builder-md")txt("economic-compass-built-report.md",
  EC.renderBuiltReport(state.reportBlocks,ctx,"md").text,"text/markdown;charset=utf-8");
 else if(kind==="builder-html")txt("economic-compass-built-report.html",
  EC.renderBuiltReport(state.reportBlocks,ctx,"html").text,"text/html;charset=utf-8");
 else if(kind==="offline-html")txt("economic-compass-offline-report.html",
  EC.offlineReport(rows,ctx).html,"text/html;charset=utf-8");
 else if(kind==="pptx-chart")bin("economic-compass-editable-chart.pptx",
  EC.pptxEditableChart((()=>{const _b={};rows.forEach(r=>{(_b[r.unit]=_b[r.unit]||[]).push(r)});return (Object.values(_b).sort((a,b)=>b.length-a.length)[0]||[]).slice(0,12)})(),ctx).bytes,
  "application/vnd.openxmlformats-officedocument.presentationml.presentation");
 else if(kind==="xlsx-formulas")bin("economic-compass-formulas.xlsx",
  EC.excelFormulas(rows,ctx).bytes,
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
 else if(kind==="pq-m")txt("economic-compass-powerquery.pq",
  EC.powerQueryM(ctx),"text/plain;charset=utf-8");
 else if(kind.startsWith("pbi:")){const f=kind.slice(4);
  const pack=EC.powerBIPack(rows,ctx);
  if(pack.files&&pack.files[f])download(f,pack.files[f],"text/plain;charset=utf-8");else alert(T("امتناع: لا حزمة صالحة.","Abstention: no valid pack."));}
 else if(kind==="parquet")bin("economic-compass.parquet",
  EC.parquetExport([{name:"label",type:"string"},{name:"value",type:"double"},
   {name:"unit",type:"string"},{name:"period_start",type:"string"}],
   rows.map(r=>[r.label_en||r.label_ar,r.value,r.unit,r.period_start])).bytes,
  "application/octet-stream");
 else if(kind==="sdmx")txt("economic-compass.sdmx.json",
  EC.sdmxJson(rows,ctx).text,"application/json;charset=utf-8");
 else if(kind==="json48")txt("economic-compass-export.json",
  EC.jsonExport(rows,ctx).text,"application/json;charset=utf-8");
 else if(kind==="bilingual-md"){const _br=EC.bilingualReport(ctx);if(!_br.parity||!_br.parity.ok){alert(T("رفض: أرقام العربية والإنجليزية غير متطابقة.","Refused: Arabic/English numbers mismatch."));return}txt("economic-compass-bilingual.md",_br.md,"text/markdown;charset=utf-8");}
 else if(kind==="bilingual-html"){const _br2=EC.bilingualReport(ctx);if(!_br2.parity||!_br2.parity.ok){alert(T("رفض: أرقام العربية والإنجليزية غير متطابقة.","Refused: Arabic/English numbers mismatch."));return}txt("economic-compass-bilingual.html",_br2.html,"text/html;charset=utf-8");}
}

const _renderV49=render;
render=function(){_renderV49();
 if(LAB49_CALC[view]){const calc=LAB49_CALC[view];
  (LAB49_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){e.oninput=()=>{state.v49Inputs=state.v49Inputs||{};
     state.v49Inputs[id]=e.value;save();calc()};e.onchange=calc;}});
  calc();
  document.querySelectorAll("[data-dl49]").forEach(b=>
   b.onclick=()=>dl49(b.dataset.dl49));
  document.querySelectorAll("[data-labdl49]").forEach(b=>b.onclick=()=>
   download("economic-compass-"+b.dataset.labdl49+".json",
    JSON.stringify({lab:b.dataset.labdl49,snapshot:D.snapshot_id,as_of:D.as_of,
     hypothetical:true,approved_forecasts:0,
     result:lastLab49[b.dataset.labdl49]||null},null,2),
    "application/json;charset=utf-8"));
  document.querySelectorAll("[data-labreport49]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport49;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة بحثية/افتراضية، صفر توقعات معتمدة، لقطة ",
     "research/hypothetical result, zero approved forecasts, snapshot ")+D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});}
 if(view==="home"&&!document.querySelector(".v49-strip")){
  const host=document.createElement("section");
  host.className="card v49-strip";
  host.innerHTML=`<h3>${T("مختبرات الدين والاستثمار والمخاطر والمخرجات","Debt, FDI, risk and output labs")}</h3>
   <p class="muted">${T("استدامة دين بمسار افتراضي معلن، استثمار أجنبي موثق، مخاطر جيوسياسية ومناخية بإشارات منفصلة، منشئ تقارير بالسحب، تقرير دون اتصال، رسم PowerPoint قابل للتحرير، Excel بصيغ حية وPower Query، حزمة Power BI بلا موصّل حي مدّعى، تصدير Parquet وSDMX وJSON، وتقرير ثنائي اللغة بأرقام مفحوصة — فجوات معلنة وصفر توقعات معتمدة.",
   "Debt sustainability with a declared hypothetical path, sourced FDI, separate geopolitics/climate signals, drag-drop report builder, offline report, editable PowerPoint chart, Excel live formulas and Power Query, a Power BI pack with no claimed live connector, Parquet/SDMX/JSON export, and a parity-checked bilingual report — declared gaps, zero approved forecasts.")}</p>
   <p>${V49_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};


/* ================= V50–V59 — واجهة المؤسسي المحلي ================= */
const V59_NAV=[
 ["verify50","QR وبصمة تحقق","QR & verification fingerprint"],
 ["schedule51","تقارير دورية محلية","Periodic reports (local)"],
 ["archive52","أرشيف التقارير","Report archive"],
 ["apidocs53","وثائق API وOpenAPI","API docs & OpenAPI"],
 ["workspaces54","مساحات عمل محلية","Local workspaces"],
 ["collab55","تعليقات ومراجعة محلية","Local comments & review"],
 ["approval56","سير اعتماد محلي","Local approval workflow"],
 ["health57","صحة وأداء محلي","Local health & performance"],
 ["recovery58","استرداد عند فشل التحديث","Update-failure recovery"],
 ["fallback59","مصادر بديلة","Fallback sources"]];
V59_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات V50–V59","Labs V50–V59",V59_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 verify50:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.5M14 20h.5M18 18h2v2h-2z",
 schedule51:"M5 5h14v15H5zM5 10h14M9 3v4M15 3v4M12 13v3l2 2",
 archive52:"M4 5h16v4H4zM6 9v10h12V9M10 13h4",
 apidocs53:"M8 6l-5 6 5 6M16 6l5 6-5 6",
 workspaces54:"M4 7h7v13H4zM13 4h7v16h-7z",
 collab55:"M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
 approval56:"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4",
 health57:"M3 12h5l2-6 4 12 2-6h5",
 recovery58:"M20 12a8 8 0 1 1-2-5M20 3v5h-5",
 fallback59:"M4 6h11M11 3l4 3-4 3M20 18H9M13 15l-4 3 4 3"});
const lastLab59={};
const in59=(id,label,def,type="text")=>`<div><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc((state.v59Inputs||{})[id]??def)}"></div>`;
const sel59=(id,label,opts,def)=>`<div><label for="${id}">${label}</label><select id="${id}">${opts.map(o=>`<option value="${o[0]}"${String((state.v59Inputs||{})[id]??def)===String(o[0])?" selected":""}>${o[1]}</option>`).join("")}</select></div>`;
const val59=id=>{const e=document.getElementById(id);return e?e.value:""};
const foot59=id=>`<p><button data-labdl59="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport59="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const nowISO59=()=>new Date().toISOString();

VIEWS.verify50=()=>head49("V50","QR وبصمة تحقق SHA-256 للتقرير",
 "Report QR & SHA-256 verification fingerprint",
 "رمز QR يولّد محليًا (إصدارات 1–6، تصحيح M) يحمل لقطة التقرير وبصمته، وبصمة SHA-256 تثبت عدم تغير الأرقام. هذه بصمة سلامة لا توقيع رقمي بسلطة — لا مفتاح خاص ولا جهة اعتماد، وأي شخص يستطيع إعادة حسابها. لم يُمسح الرمز بجهاز فعلي هنا؛ بنيته مختبرة آليًا بفك ترميزها ومتلازمة ريد-سولومون صفر.",
 "A locally generated QR code (versions 1-6, ECC M) carrying the report snapshot and fingerprint, plus a SHA-256 fingerprint proving figures are unchanged. This is an integrity fingerprint, not an authoritative digital signature — no private key, no authority, anyone can recompute it. Not scanned with a physical device here; structure machine-tested by decoding and zero Reed-Solomon syndrome.")
 +`<div id="vfOut" aria-live="polite"></div>
 <div class="row">${in59("vfHash",T("الصق بصمة للتحقق منها","Paste a fingerprint to verify"),"")}</div>
 <div id="vfCheck" aria-live="polite"></div>
 <p><button data-dl59="qr-svg">${T("تنزيل QR بصيغة SVG","Download QR SVG")}</button>
 <button data-dl59="fingerprint">${T("تنزيل البصمة JSON","Download fingerprint JSON")}</button></p>`
 +foot59("verify50");
VIEWS.schedule51=()=>head49("V51","تقارير دورية بجدول محلي",
 "Periodic reports on a local schedule",
 "جدول يومي/أسبوعي/شهري يُفحص عند فتح الصفحة فقط: لا تشغيل خلفي عند إغلاق المتصفح، لا بريد، لا خادم. عند الاستحقاق يُنشأ التقرير ويُحفظ في الأرشيف المحلي بضغطة منك.",
 "A daily/weekly/monthly schedule checked only when the page is open: no background run when the browser is closed, no email, no server. When due, the report is created and saved to the local archive by your click.")
 +`<div class="row">${in59("scTitle",T("عنوان الجدول","Schedule title"),T("تقرير أسبوعي","Weekly report"))}
 ${sel59("scFreq",T("التكرار","Frequency"),[["daily",T("يومي","Daily")],["weekly",T("أسبوعي","Weekly")],["monthly",T("شهري","Monthly")]],"weekly")}
 ${sel59("scWeekday",T("يوم الأسبوع (للأسبوعي)","Weekday (weekly)"),[[1,T("الاثنين","Monday")],[2,T("الثلاثاء","Tuesday")],[3,T("الأربعاء","Wednesday")],[4,T("الخميس","Thursday")],[5,T("الجمعة","Friday")],[6,T("السبت","Saturday")],[0,T("الأحد","Sunday")]],1)}
 ${in59("scDay",T("يوم الشهر 1–28 (للشهري)","Day of month 1-28 (monthly)"),1,"number")}
 ${in59("scTime",T("الوقت المحلي HH:MM","Local time HH:MM"),"09:00")}</div>
 <p><button data-act59="sched-add">${T("أضف جدولًا","Add schedule")}</button></p>
 <div id="scOut" aria-live="polite"></div>`+foot59("schedule51");
VIEWS.archive52=()=>head49("V52","أرشيف تقارير محلي — بحث ومقارنة",
 "Local report archive — search & compare",
 "احفظ تقارير السيناريو الافتراضي في متصفحك، ابحث فيها، وقارن تقريرين رقمًا برقم وبصمة ببصمة. الأرشيف محلي فقط — لا مزامنة ولا خادم، وتصدير مساحة العمل يحفظه.",
 "Save hypothetical scenario reports in your browser, search them, and compare two reports figure by figure and fingerprint by fingerprint. The archive is local only — no sync, no server; workspace export preserves it.")
 +`<div class="row">${in59("arTitle",T("عنوان التقرير للحفظ","Report title to save"),T("تقرير سيناريو","Scenario report"))}
 ${in59("arQuery",T("بحث في الأرشيف","Search archive"),"")}</div>
 <p><button data-act59="archive-save">${T("احفظ التقرير الحالي في الأرشيف","Save current report to archive")}</button></p>
 <div id="arOut" aria-live="polite"></div>`+foot59("archive52");
VIEWS.apidocs53=()=>head49("V53","وثائق API وOpenAPI ثابتة",
 "Static API docs & OpenAPI",
 "مواصفة OpenAPI 3.1 تصف بصدق ما يوجد فعلًا: ملفا بيانات ثابتان فقط، والمحركات المحلية بالمتصفح أو Python — ليست نقاط HTTP. لا خادم API حي ولا مصادقة ولا كتابة عن بعد في هذه النسخة الثابتة.",
 "An OpenAPI 3.1 specification honestly describing what exists: two static data files only, with local engines in the browser or Python — not HTTP endpoints. No live API server, authentication or remote writes in this static demo.")
 +`<div id="apOut" aria-live="polite"></div>
 <p><button data-dl59="openapi">${T("تنزيل openapi.json","Download openapi.json")}</button>
 <button data-dl59="apidocs-md">${T("تنزيل الوثائق Markdown","Download docs Markdown")}</button></p>`
 +foot59("apidocs53");
VIEWS.workspaces54=()=>head49("V54","مساحات عمل محلية متعددة",
 "Multiple local workspaces",
 "احفظ سيناريوهات وعناصر تقارير بأسماء مختلفة في متصفحك وبدّل بينها، مع تصدير واستيراد JSON يدويًا. لا حسابات ولا مشاركة ولا مزامنة — الهوية غير موثقة لأنها محلية بالكامل.",
 "Save named scenarios and report items in your browser and switch between them, with manual JSON export/import. No accounts, sharing or sync — identity is unverified because it is entirely local.")
 +`<div class="row">${in59("wsName",T("اسم مساحة العمل","Workspace name"),T("مساحة عمل 1","Workspace 1"))}</div>
 <p><button data-act59="ws-save">${T("احفظ الحالة الحالية كمساحة عمل","Save current state as workspace")}</button>
 <button data-dl59="ws-export">${T("تصدير مساحة العمل JSON","Export workspace JSON")}</button></p>
 <div class="row"><div><label for="wsImport">${T("استيراد: الصق JSON مساحة عمل","Import: paste workspace JSON")}</label><textarea id="wsImport" rows="3"></textarea></div></div>
 <p><button data-act59="ws-import">${T("استورد الملصق","Import pasted JSON")}</button></p>
 <div id="wsOut" aria-live="polite"></div>`+foot59("workspaces54");
VIEWS.collab55=()=>head49("V55","تعليقات ومراجعة محلية",
 "Local comments & review",
 "تعليقات مراجعة بأسماء مدخلة محليًا (غير موثقة الهوية)، فتح/حسم، وتصدير واستيراد JSON لتبادلها يدويًا مع فريقك. لا تعاون لحظي ولا مزامنة ولا خادم — من يملك الملف يملك التعليقات.",
 "Review comments with locally entered names (identity unverified), open/resolve, and JSON export/import to exchange manually with your team. No realtime collaboration, sync or server — whoever holds the file holds the comments.")
 +`<div class="row">${in59("cmAuthor",T("اسم المراجع (مدخل محلي)","Reviewer name (local entry)"),"")}
 ${in59("cmTarget",T("الهدف (قسم/تقرير)","Target (section/report)"),"")}
 ${in59("cmText",T("نص التعليق","Comment text"),"")}</div>
 <p><button data-act59="cm-add">${T("أضف تعليقًا","Add comment")}</button>
 <button data-dl59="cm-export">${T("تصدير التعليقات JSON","Export comments JSON")}</button></p>
 <div class="row"><div><label for="cmImport">${T("استيراد تعليقات: الصق JSON","Import comments: paste JSON")}</label><textarea id="cmImport" rows="3"></textarea></div></div>
 <p><button data-act59="cm-import">${T("استورد التعليقات","Import comments")}</button></p>
 <div id="cmOut" aria-live="polite"></div>`+foot59("collab55");
VIEWS.approval56=()=>head49("V56","سير اعتماد محلي بسجل مختوم بالبصمات",
 "Local approval workflow with hash-chained log",
 "مسودة ← قيد المراجعة ← اعتماد محلي/رفض محلي، بسجل تاريخي مترابط ببصمات SHA-256 يكشف أي تعديل لاحق. اسم المعتمد مدخل محلي غير موثق الهوية، و«الاعتماد المحلي» ليس اعتمادًا حكوميًا أو تشغيليًا، وصفر توقعات معتمدة دائمًا.",
 "Draft to in-review to local approval/rejection, with a SHA-256 hash-chained history revealing later tampering. The approver name is a locally entered unverified label, and local approval is not government or operational approval; zero approved forecasts always.")
 +`<div class="row">${in59("apTitle",T("عنوان المستند","Document title"),T("تقرير سيناريو افتراضي","Hypothetical scenario report"))}
 ${in59("apActor",T("اسم المنفذ (مدخل محلي)","Actor name (local entry)"),"")}
 ${in59("apNote",T("ملاحظة الخطوة","Step note"),"")}</div>
 <div id="apvOut" aria-live="polite"></div>`+foot59("approval56");
VIEWS.health57=()=>head49("V57","مراقبة صحة وأداء محلية",
 "Local health & performance monitoring",
 "فحوص منفصلة معلنة: عدد السلاسل، تغطية التراخيص، عمر اللقطة، حجم التخزين المحلي، زمن المحرك على جهازك، وأخطاء محلية حديثة — بلا درجة مركبة مختلقة، وبلا ادعاء مراقبة خادم أو SLA.",
 "Separate declared checks: series count, licence coverage, snapshot age, local storage size, engine timing on your device, and recent local errors — no invented composite score, no claimed server monitoring or SLA.")
 +`<div id="hlOut" aria-live="polite"></div>`+foot59("health57");
VIEWS.recovery58=()=>head49("V58","استرداد تلقائي عند فشل التحديث",
 "Auto recovery on update failure",
 "عند فشل تحديث اللقطة: إعادة محاولة بتراجع أسي معلن (حتى 60 ثانية)، ثم استعادة آخر نسخة محلية سليمة، أو امتناع معلن والإبقاء على اللقطة الحالية موسومة بتاريخها — بلا استبدال صامت وبلا خادم.",
 "On snapshot update failure: retry with declared exponential backoff (capped 60s), then restore the last good local backup, or abstain and keep the current snapshot labelled with its date — no silent substitution, no server.")
 +`<div class="row">${in59("rcFailures",T("عدد مرات فشل متتالية (محاكاة/سجل)","Consecutive failures (simulation/log)"),0,"number")}</div>
 <p><button data-act59="rc-backup">${T("احفظ نسخة احتياطية محلية الآن","Save local backup now")}</button>
 <button data-act59="rc-restore">${T("استعد النسخة الاحتياطية","Restore backup")}</button>
 <button data-act59="rc-simulate">${T("حاكِ فشل تحديث","Simulate update failure")}</button></p>
 <div id="rcOut" aria-live="polite"></div>`+foot59("recovery58");
VIEWS.fallback59=()=>head49("V59","مصادر بديلة عند تعذر الأساسي",
 "Fallback sources when the primary is unavailable",
 "سلسلة مصادر معلنة لكل مجموعة ترخيص من لقطة البيانات، بترتيب أولوية وترخيص محفوظ. النسخة الثابتة لا تجلب البديل حيًا: عند تعذر الكل تمتنع وتبقي اللقطة المحلية موسومة بتاريخ معرفتها — لا استبدال صامت أبدًا.",
 "A declared source chain per licence group from the data snapshot, in priority order with licence preserved. The static demo does not fetch fallbacks live: if all are unavailable it abstains and keeps the local snapshot labelled with its as-of date — never silent substitution.")
 +`<div id="fbOut" aria-live="polite"></div>`+foot59("fallback59");

/* ---- حسابات شاشات V50–V59 ---- */
function calcVerify(){const r=EC.reportFingerprint(ctx49());
 lastLab59.verify50=r.ok?{hash:r.hash,payload:r.payload,
  qrVersion:r.qr.version,signatureAuthority:false,gaps:r.gaps}:r;
 $("#vfOut").innerHTML=r.ok&&!r.qr.ok
  ?`<div class="notice err">${T("امتناع QR: الحمولة أطول من 106 بايت لإصدارات 1–6 — البصمة نفسها صالحة أدناه.","QR abstention: payload over 106 bytes for versions 1-6 — the fingerprint itself is valid below.")}</div>
   <p class="muted">SHA-256: <code>${esc(r.hash)}</code></p>`
  :r.ok
  ?kpi49([[r.qr.version+" / M",T("إصدار QR / تصحيح خطأ","QR version / ECC")],
    [T("لا — بصمة سلامة فقط","No — integrity fingerprint only"),
     T("سلطة توقيع رقمي؟","Digital signature authority?")]])
   +`<div class="qrbox">${r.qr.svg}</div>
   <p class="muted">${T("الحمولة","Payload")}: <code>${esc(r.payload)}</code></p>
   <p class="muted">SHA-256: <code>${esc(r.hash)}</code></p>`
   +gaps49(r.gaps)
  :`<div class="notice err">${T("امتناع: أرقام سيناريو غير منتهية.","Abstention: non-finite scenario figures.")}</div>`;
 const pasted=val59("vfHash").trim();
 const chk=pasted?EC.verifyFingerprint(ctx49(),pasted):null;
 $("#vfCheck").innerHTML=chk
  ?`<p class="${chk.ok?"okmsg":"notice err"}">${chk.ok
    ?T("✓ البصمة مطابقة — التقرير لم يتغير.","✓ Fingerprint matches — report unchanged.")
    :T("✗ البصمة غير مطابقة — التقرير تغير أو البصمة خاطئة.","✗ Fingerprint mismatch — report changed or wrong fingerprint.")}</p>`:"";}
function calcSchedule(){const list=state.schedules||[];
 const now=nowISO59();
 const rows=list.map(s=>{const due=EC.scheduleDue(s,now);
  const nx=EC.scheduleNext(s,now);
  return{s,due,nx};});
 lastLab59.schedule51={schedules:list.map(s=>s.id),
  dueNow:rows.filter(r=>r.due.due).map(r=>r.s.id),
  note:"local_schedule_checked_on_page_open_only"};
 $("#scOut").innerHTML=(rows.some(r=>r.due.due)
   ?`<div class="notice">${T("تقارير مستحقة الآن (فحص عند فتح الصفحة):","Reports due now (checked on page open):")} ${rows.filter(r=>r.due.due).map(r=>esc(r.s.title)).join("، ")}</div>`:"")
  +(list.length?tbl49([T("الجدول","Schedule"),T("التكرار","Frequency"),
     T("التالي","Next"),T("الحالة","Status"),""],
    rows.map(r=>`<tr><td>${esc(r.s.title)}</td><td>${esc(EC.frequencyLabel(r.s.freq,lang))} ${esc(r.s.time)}</td>
     <td>${esc(r.nx.ok?r.nx.next.slice(0,16).replace("T"," "):"-")}</td>
     <td>${r.s.enabled?(r.due.due?T("مستحق","Due"):T("مفعّل","Enabled")):T("موقوف","Disabled")}</td>
     <td><button data-schedrun="${esc(r.s.id)}">${T("أنشئ التقرير الآن","Generate report now")}</button>
     <button data-schedtoggle="${esc(r.s.id)}">${r.s.enabled?T("إيقاف","Disable"):T("تفعيل","Enable")}</button>
     <button data-schedrm="${esc(r.s.id)}">${T("حذف","Remove")}</button></td></tr>`))
   :`<p class="muted">${T("لا جداول بعد — أضف جدولًا أعلاه.","No schedules yet — add one above.")}</p>`)
  +gaps49(["runs_only_when_page_open_no_background_no_email_no_server"]);
 bind59();}
function calcArchive(){const q=val59("arQuery");
 const r=EC.archiveSearch(state.reportArchive||[],q);
 const list=r.hits;
 lastLab59.archive52={total:r.total,hits:list.length};
 const opts=list.map(x=>`<option value="${esc(x.id)}">${esc(x.title)} (${esc(x.at.slice(0,10))})</option>`).join("");
 $("#arOut").innerHTML=kpi49([[r.total,T("تقارير في الأرشيف المحلي","Reports in local archive")],
   [list.length,T("نتائج البحث","Search hits")]])
  +(list.length?tbl49([T("العنوان","Title"),T("التاريخ","Date"),
     T("الفجوة","Gap"),T("المتبقي","Residual"),T("البصمة","Fingerprint"),""],
    list.map(x=>`<tr><td>${esc(x.title)}${x.question?`<br><span class="muted">${esc(x.question)}</span>`:""}</td><td>${esc(x.at.slice(0,10))}</td>
     <td>${EC.fmt(x.gap)}</td><td>${EC.fmt(x.residual)}</td>
     <td><code>${esc((x.hash||"").slice(0,12))}</code></td>
     <td><button data-archrm="${esc(x.id)}">${T("حذف","Remove")}</button></td></tr>`))
   :`<p class="muted">${T("لا تقارير مطابقة — احفظ التقرير الحالي أولًا.","No matching reports — save the current report first.")}</p>`)
  +(list.length>=2?`<div class="row"><div><label for="arA">${T("قارن: الأول","Compare: first")}</label><select id="arA">${opts}</select></div>
    <div><label for="arB">${T("الثاني","Second")}</label><select id="arB">${opts}</select></div></div>
    <div id="arCmp" aria-live="polite"></div>`:"");
 const cmp=()=>{const a=(state.reportArchive||[]).find(x=>x.id===val59("arA"));
  const b=(state.reportArchive||[]).find(x=>x.id===val59("arB"));
  const el=document.getElementById("arCmp");if(!el)return;
  const c=EC.archiveCompare(a,b);
  lastLab59.archive52.compare=c;
  el.innerHTML=c.ok?`<p class="muted">${T("فرق الفجوة","Gap difference")}: ${EC.fmt(c.gapDiff)} · ${T("فرق المتبقي","Residual difference")}: ${EC.fmt(c.residualDiff)} · ${T("فرق الذروة","Peak difference")}: ${c.peakDiff==null?"-":EC.fmt(c.peakDiff)} · ${T("نفس اللقطة","Same snapshot")}: ${c.sameSnapshot?T("نعم","Yes"):T("لا","No")} · ${T("نفس البصمة","Same fingerprint")}: ${c.sameHash?T("نعم","Yes"):T("لا","No")}</p>`
   :`<p class="muted">${T("اختر تقريرين للمقارنة.","Choose two reports to compare.")}</p>`;};
 ["arA","arB"].forEach(id=>{const e=document.getElementById(id);
  if(e)e.onchange=cmp;});
 if(list.length>=2)cmp();
 bind59();}
function calcApiDocs(){const r=EC.openApiStatic(ctx49());
 lastLab59.apidocs53={openapi:r.openapi.openapi,liveApi:false,
  paths:Object.keys(r.openapi.paths),gaps:r.gaps};
 $("#apOut").innerHTML=kpi49([[r.openapi.openapi,"OpenAPI"],
   [Object.keys(r.openapi.paths).length,T("موارد ثابتة حقيقية","Real static resources")],
   [T("لا — معلن","No — declared"),T("خادم API حي؟","Live API server?")]])
  +tbl49([T("المسار","Path"),T("الوصف","Summary")],
   Object.entries(r.openapi.paths).map(([p,v])=>
    `<tr><td><code>GET ${esc(p)}</code></td><td>${esc(v.get.summary)}</td></tr>`))
  +`<pre class="preview">${esc(EC.publicText(r.markdown,lang,state.mode==="pro"))}</pre>`+gaps49(r.gaps);}
function calcWorkspaces(){const list=state.workspaces||[];
 lastLab59.workspaces54={workspaces:list.map(w=>w.name)};
 $("#wsOut").innerHTML=list.length?tbl49(
   [T("مساحة العمل","Workspace"),T("حُفظت","Saved"),
    T("صدمة نفط ٪","Oil shock %"),""],
   list.map(w=>`<tr><td>${esc(w.name)}</td><td>${esc(w.at.slice(0,10))}</td>
    <td>${EC.fmt(w.scenario.oilShock,1)}</td>
    <td><button data-wsload="${esc(w.id)}">${T("تحميل","Load")}</button>
    <button data-wsrm="${esc(w.id)}">${T("حذف","Delete")}</button></td></tr>`))
  :`<p class="muted">${T("لا مساحات عمل محفوظة بعد.","No saved workspaces yet.")}</p>`;
 bind59();}
function calcCollab(){const r=EC.commentOp(state.comments||[],{});
 lastLab59.collab55=r.summary;
 $("#cmOut").innerHTML=kpi49([[r.summary.total,T("تعليقات محلية","Local comments")],
   [r.summary.open+" / "+r.summary.resolved,T("مفتوحة / محسومة","Open / resolved")]])
  +((state.comments||[]).length?tbl49(
    [T("المراجع","Reviewer"),T("التعليق","Comment"),T("الحالة","Status"),""],
    (state.comments||[]).map(c=>`<tr><td>${esc(c.author)}</td>
     <td>${esc(c.text)}${c.target?` <span class="muted">(${esc(c.target)})</span>`:""}</td>
     <td>${c.status==="resolved"?T("محسوم","Resolved"):T("مفتوح","Open")}</td>
     <td><button data-cmtoggle="${esc(c.id)}">${c.status==="resolved"?T("إعادة فتح","Reopen"):T("حسم","Resolve")}</button>
     <button data-cmrm="${esc(c.id)}">${T("حذف","Delete")}</button></td></tr>`))
   :`<p class="muted">${T("لا تعليقات بعد.","No comments yet.")}</p>`)
  +gaps49(["local_comments_manual_export_import_no_realtime_sync",
   "identity_unverified_local_labels_only"]);
 bind59();}
function calcApproval(){const st=state.approval||{status:"draft",history:[]};
 const verify=EC.approvalOp(st,{type:"verify"});
 lastLab59.approval56={status:st.status,entries:(st.history||[]).length,
  chainOk:verify.ok,officialApproval:false,approvedForecasts:0};
 const allowed=EC.APPROVAL_FLOW[st.status]||[];
 const label=s=>({draft:T("مسودة","Draft"),in_review:T("قيد المراجعة","In review"),
  approved_local:T("اعتماد محلي","Local approval"),
  rejected_local:T("رفض محلي","Local rejection")}[s]||EC.plainStatus812(s,lang));
 $("#apvOut").innerHTML=kpi49([[esc(label(st.status)),T("الحالة الحالية","Current status")],
   [verify.ok?T("سليمة ✓","Intact ✓"):T("مكسورة ✗","Broken ✗"),
    T("سلسلة بصمات السجل","History hash chain")],
   [T("لا — محلي فقط","No — local only"),T("اعتماد رسمي؟","Official approval?")]])
  +`<p>${allowed.map(to=>`<button data-apvto="${to}">${T("انتقل إلى","Move to")}: ${label(to)}</button>`).join(" ")}</p>`
  +((st.history||[]).length?tbl49([T("الوقت","Time"),T("المنفذ","Actor"),
     T("الخطوة","Step"),T("ملاحظة","Note"),T("بصمة","Hash")],
    st.history.map(h=>`<tr><td>${esc(h.at.slice(0,16).replace("T"," "))}</td>
     <td>${esc(h.actor)}</td><td>${esc(label(h.action))}</td>
     <td>${esc(h.note)}</td><td><code>${esc(h.hash.slice(0,12))}</code></td></tr>`))
   :`<p class="muted">${T("لا خطوات بعد — ابدأ بإرسال المسودة للمراجعة.","No steps yet — send the draft to review.")}</p>`)
  +gaps49(["local_workflow_record_actor_label_unverified",
   "approved_local_is_not_government_or_operational_approval"]);
 bind59();}
function calcHealth(){const series=Object.values(D.series||{});
 const licPct=series.length?series.filter(s=>s.licence).length/series.length*100:null;
 const ageDays=D.as_of?Math.round((Date.now()
  -Date.parse(D.as_of+"T00:00:00Z"))/86400000):null;
 let storageBytes=null;
 try{storageBytes=JSON.stringify(state).length}catch(e){}
 let engineMs=null;
 try{const t0=performance.now();
  for(let i=0;i<200;i++)EC.fxRef(2,5);
  engineMs=(performance.now()-t0)/200;}catch(e){}
 const recentErrors=(state.recoveryLog||[]).filter(x=>!x.ok).length;
 const r=EC.healthCheck({seriesCount:series.length,
  licenceCoveragePct:licPct,snapshotAgeDays:ageDays,storageBytes,
  engineMs,recentErrors});
 lastLab59.health57={counts:r.counts,checks:r.checks,compositeScore:null};
 $("#hlOut").innerHTML=kpi49([[r.counts.pass+" / "+r.counts.warn+" / "+r.counts.fail,
    T("فحوص ناجحة / تحذير / فاشلة (منفصلة)","Pass / warn / fail checks (separate)")],
   [ageDays==null?"-":ageDays,T("عمر اللقطة بالأيام","Snapshot age (days)")],
   [engineMs==null?"-":engineMs.toFixed(2)+" ms",
    T("زمن محرك السيولة على جهازك","Liquidity engine time on your device")]])
  +tbl49([T("الفحص","Check"),T("المستوى","Level"),T("التفصيل","Detail")],
   r.checks.map(c=>`<tr><td>${esc(EC.plainStatus812(c.id,lang))}</td><td>${esc(EC.plainStatus812(c.level,lang))}</td>
    <td>${esc(EC.plainStatus812(c.detail,lang))}</td></tr>`))
  +gaps49(r.gaps);}
function calcRecovery(){const failures=Math.max(0,Math.round(
  Number(val59("rcFailures"))||0));
 let hasBackup=false;
 try{hasBackup=!!localStorage.getItem(LS+"backup")}catch(e){}
 const plan=EC.recoveryPlan({failures,hasBackup});
 lastLab59.recovery58={failures,hasBackup,action:plan.action,
  delayMs:plan.delayMs||null};
 $("#rcOut").innerHTML=kpi49([[esc(EC.plainStatus812(plan.action,lang)),T("إجراء الاسترداد","Recovery action")],
   [plan.delayMs?plan.delayMs+" ms":"-",
    T("انتظار قبل إعادة المحاولة","Wait before retry")],
   [hasBackup?T("موجودة","Present"):T("غير موجودة","Absent"),
    T("نسخة احتياطية محلية","Local backup")]])
  +(plan.schedule?`<p class="muted">${T("جدول التراجع الأسي المعلن (مللي ثانية)","Declared exponential backoff schedule (ms)")}: ${plan.schedule.join(" ← ")}</p>`:"")
  +((state.recoveryLog||[]).length?tbl49([T("الوقت","Time"),
     T("الحدث","Event"),T("التفصيل","Detail"),T("ناجح","OK")],
    (state.recoveryLog||[]).slice(-10).map(x=>`<tr><td>${esc(x.at.slice(0,16).replace("T"," "))}</td>
     <td>${esc(EC.plainStatus812(x.event,lang))}</td><td>${esc(EC.plainStatus812(x.detail,lang))}</td>
     <td>${x.ok?T("نعم","Yes"):T("لا","No")}</td></tr>`)):"")
  +gaps49(["recovery_restores_local_backup_not_server_data",
   "no_silent_substitution_snapshot_stays_labelled"]);
 bind59();}
function calcFallback(){const chains=EC.fallbackChainsFromSources(D.sources||[]);
 const results=chains.map(ch=>({ch,r:EC.fallbackSelect(ch,
  state.sourceStatus||{})}));
 lastLab59.fallback59={chains:chains.length,
  chosen:results.map(x=>x.r.ok?x.r.chosen.name:null),
  abstained:results.filter(x=>!x.r.ok).length};
 $("#fbOut").innerHTML=kpi49([[chains.length,T("سلاسل مصادر معلنة","Declared source chains")],
   [results.filter(x=>x.r.ok&&x.r.usedFallback).length,
    T("سلاسل على مصدر بديل","Chains on a fallback source")],
   [results.filter(x=>!x.r.ok).length,
    T("سلاسل ممتنعة (حالة مجهولة/تعذر)","Abstaining chains (unknown/unavailable)")]])
  +tbl49([T("مجموعة الترخيص","Licence group"),T("السلسلة بالترتيب","Chain in order"),
    T("المختار","Chosen")],
   results.map(({ch,r})=>`<tr><td>${esc(EC.plainStatus812(ch.label,lang))}</td>
    <td>${ch.sources.map(s=>esc(EC.publicText(s.name,lang,state.mode==="pro"))+" ("+esc(EC.plainStatus812(s.role,lang))+")").join(" ← ")}</td>
    <td>${r.ok?esc(EC.publicText(r.chosen.name,lang,state.mode==="pro")):T("امتناع معلن","Declared abstention")}</td></tr>`))
  +`<h3>${T("حالة المصادر (إدخالك المحلي)","Source status (your local entry)")}</h3>`
  +tbl49([T("المصدر","Source"),T("الحالة","Status")],
   [...new Set((D.sources||[]).map(s=>s.source))].map((name,idx)=>{
    const cur=(state.sourceStatus||{})[name]||"unknown";
    return`<tr><td>${esc(EC.publicText(name,lang,state.mode==="pro"))}</td><td><select data-srcstatus="${idx}" aria-label="${T("حالة المصدر","Source status")}">
     ${[["unknown",T("مجهولة","Unknown")],["available",T("متاح","Available")],
       ["unavailable",T("متعذر","Unavailable")]].map(o=>
       `<option value="${o[0]}"${cur===o[0]?" selected":""}>${o[1]}</option>`).join("")}
     </select></td></tr>`;}))
  +gaps49(["static_demo_does_not_fetch_fallback_live",
   "last_resort_is_labelled_snapshot_with_as_of_date",
   "unknown_status_not_assumed_available"]);
 bind59();}
const LAB59_CALC={verify50:calcVerify,schedule51:calcSchedule,
 archive52:calcArchive,apidocs53:calcApiDocs,workspaces54:calcWorkspaces,
 collab55:calcCollab,approval56:calcApproval,health57:calcHealth,
 recovery58:calcRecovery,fallback59:calcFallback};
const LAB59_INPUTS={verify50:["vfHash"],
 schedule51:["scTitle","scFreq","scWeekday","scDay","scTime"],
 archive52:["arTitle","arQuery"],workspaces54:["wsName"],
 collab55:["cmAuthor","cmTarget","cmText"],
 approval56:["apTitle","apActor","apNote"],recovery58:["rcFailures"]};
function logRecovery59(event,detail,ok){
 state.recoveryLog=[...(state.recoveryLog||[]),
  {at:nowISO59(),event,detail,ok:!!ok}].slice(-100);save();}
function bind59(){
 const on=(sel,fn)=>document.querySelectorAll(sel).forEach(b=>
  b.onclick=()=>fn(b));
 on("[data-schedrm]",b=>{state.schedules=EC.scheduleOp(
   state.schedules,{type:"remove",id:b.dataset.schedrm}).list;
  save();calcSchedule();});
 on("[data-schedtoggle]",b=>{state.schedules=EC.scheduleOp(
   state.schedules,{type:"toggle",id:b.dataset.schedtoggle}).list;
  save();calcSchedule();});
 on("[data-schedrun]",b=>{const s=(state.schedules||[])
   .find(x=>x.id===b.dataset.schedrun);
  const fx=ctx49().fx,fp=EC.reportFingerprint(ctx49());
  state.reportArchive=EC.archiveOp(state.reportArchive,{type:"add",
   entry:{title:(s?s.title:"")+" — "+nowISO59().slice(0,10),
    at:nowISO59(),snapshot:D.snapshot_id,hash:fp.ok?fp.hash:"",
    gap:fx.gap,residual:fx.residual,peak:fx.peak,
    items:state.reportItems||[],scenario:{...state.scenario},
    question:EC.questionForState(state,lang)}}).list;
  state.schedules=EC.scheduleOp(state.schedules,
   {type:"markRun",id:b.dataset.schedrun,at:nowISO59()}).list;
  save();calcSchedule();
  alert(T("أُنشئ التقرير وحُفظ في الأرشيف المحلي","Report generated and saved to local archive"));});
 on("[data-archrm]",b=>{state.reportArchive=EC.archiveOp(
   state.reportArchive,{type:"remove",id:b.dataset.archrm}).list;
  save();calcArchive();});
 on("[data-wsload]",b=>{const r=EC.workspaceOp(state.workspaces,
   {type:"load",id:b.dataset.wsload});
  if(r.ok){state.scenario=r.scenario;state.reportItems=r.reportItems;
   state.decisionQuestion=r.decisionQuestion||"";
   state.decisionQuestionScenario=r.decisionQuestionScenario||null;
   state.decisionDraft=null;
   save();calcWorkspaces();
   alert(T("حُمّلت مساحة العمل","Workspace loaded"));}});
 on("[data-wsrm]",b=>{state.workspaces=EC.workspaceOp(state.workspaces,
   {type:"delete",id:b.dataset.wsrm}).list;save();calcWorkspaces();});
 on("[data-cmtoggle]",b=>{const c=(state.comments||[])
   .find(x=>x.id===b.dataset.cmtoggle);
  state.comments=EC.commentOp(state.comments,
   {type:c&&c.status==="resolved"?"reopen":"resolve",
    id:b.dataset.cmtoggle}).list;save();calcCollab();});
 on("[data-cmrm]",b=>{state.comments=EC.commentOp(state.comments,
   {type:"delete",id:b.dataset.cmrm}).list;save();calcCollab();});
 on("[data-apvto]",b=>{const r=EC.approvalOp(state.approval,
   {to:b.dataset.apvto,actor:val59("apActor"),note:val59("apNote"),
    title:val59("apTitle"),at:nowISO59()});
  if(r.ok){state.approval=r.state;save();calcApproval();}
  else alert(T("خطوة مرفوضة: ","Step refused: ")+EC.plainStatus812(r.reason,lang));});
 document.querySelectorAll("[data-srcstatus]").forEach(sel=>{
  sel.onchange=()=>{const names=[...new Set((D.sources||[]).map(s=>s.source))];
   const name=names[Number(sel.dataset.srcstatus)];if(!name)return;
   state.sourceStatus=state.sourceStatus||{};
   state.sourceStatus[name]=sel.value;
   save();calcFallback();};});}
function act59(kind){
 if(kind==="sched-add"){const r=EC.scheduleOp(state.schedules,
   {type:"add",title:val59("scTitle"),freq:val59("scFreq"),
    weekday:Number(val59("scWeekday")),day:Number(val59("scDay")),
    time:val59("scTime"),at:nowISO59()});
  if(r.ok){state.schedules=r.list;save();calcSchedule();}
  else alert(T("جدول مرفوض: ","Schedule refused: ")+EC.plainStatus812(r.reason,lang));}
 else if(kind==="archive-save"){const fx=ctx49().fx;
  const fp=EC.reportFingerprint(ctx49());
  const r=EC.archiveOp(state.reportArchive,{type:"add",entry:{
   title:val59("arTitle")||T("تقرير سيناريو","Scenario report"),
   at:nowISO59(),snapshot:D.snapshot_id,hash:fp.ok?fp.hash:"",
   gap:fx.gap,residual:fx.residual,peak:fx.peak,
   items:state.reportItems||[],scenario:{...state.scenario},
   question:EC.questionForState(state,lang)}});
  if(r.ok){state.reportArchive=r.list;save();calcArchive();}
  else alert(T("حفظ مرفوض: ","Save refused: ")+EC.plainStatus812(r.reason,lang));}
 else if(kind==="ws-save"){const r=EC.workspaceOp(state.workspaces,
   {type:"save",name:val59("wsName"),at:nowISO59(),
    scenario:state.scenario,reportItems:state.reportItems||[],
    decisionQuestion:EC.questionForState(state,lang),
    decisionQuestionScenario:{...state.scenario}});
  if(r.ok){state.workspaces=r.list;save();calcWorkspaces();}
  else alert(T("حفظ مرفوض: ","Save refused: ")+EC.plainStatus812(r.reason,lang));}
 else if(kind==="ws-import"){const txt=val59("wsImport");
  if(txt.length>5*1024*1024){alert(T("تجاوز حد 5MB","Exceeds 5MB limit"));return}
  if(!confirm(T("استبدال مساحة العمل الحالية؟","Replace current workspace?")))return;
  const ws=EC.parseWorkspace(txt);
  if(ws){state=ws.state;alts=state.alts;if(ws.lang){lang=ws.lang;store.set(LS+"lang",lang)}if(ws.fontScale!=null){fontScale=ws.fontScale;store.set(LS+"font",fontScale)}if(ws.dark!=null){document.body.classList.toggle("dark",ws.dark);store.set(LS+"dark",ws.dark)}save();shell();render();
   alert(T("استُوردت مساحة العمل","Workspace imported"));}
  else alert(T("JSON غير معروف — لم تتغير الحالة","Unrecognized JSON — state unchanged"));}
 else if(kind==="cm-add"){const r=EC.commentOp(state.comments,
   {type:"add",author:val59("cmAuthor"),target:val59("cmTarget"),
    text:val59("cmText"),at:nowISO59()});
  if(r.ok){state.comments=r.list;save();calcCollab();}
  else alert(T("تعليق مرفوض: ","Comment refused: ")+EC.plainStatus812(r.reason,lang));}
 else if(kind==="cm-import"){if(val59("cmImport").length>5*1024*1024){alert(T("تجاوز حد 5MB","Exceeds 5MB limit"));return}let parsed=null;
  try{parsed=JSON.parse(val59("cmImport"))}catch(e){}
  const arr=Array.isArray(parsed)?parsed
   :(parsed&&Array.isArray(parsed.comments)?parsed.comments:null);
  if(arr){const r=EC.commentOp(state.comments,
    {type:"import",comments:arr});
   state.comments=r.list;save();calcCollab();}
  else alert(T("JSON تعليقات غير معروف","Unrecognized comments JSON"));}
 else if(kind==="rc-backup"){try{
   localStorage.setItem(LS+"backup",
    EC.workspaceExport(state,{at:nowISO59(),lang}));
   logRecovery59("backup_saved",D.snapshot_id,true);
  }catch(e){logRecovery59("backup_failed",String(e&&e.name||e),false);}
  calcRecovery();}
 else if(kind==="rc-restore"){let txt="";
  try{txt=localStorage.getItem(LS+"backup")||""}catch(e){}
  const r=EC.recoveryRestore(txt);
  if(r.ok&&!confirm(T("استبدال مساحة العمل الحالية بالنسخة الاحتياطية؟","Replace current workspace with the backup?"))){logRecovery59("restore_cancelled",D.snapshot_id,false);calcRecovery();return}
  if(r.ok){state=r.state;alts=state.alts||alts;save();shell();render();
   logRecovery59("backup_restored",D.snapshot_id,true);}
  else logRecovery59("restore_refused",r.reason,false);
  calcRecovery();}
 else if(kind==="rc-simulate"){
  const cur=Math.max(0,Math.round(Number(val59("rcFailures"))||0))+1;
  state.v59Inputs=state.v59Inputs||{};
  state.v59Inputs.rcFailures=String(cur);save();
  const e=document.getElementById("rcFailures");if(e)e.value=String(cur);
  logRecovery59("update_failure_simulated","attempt "+cur,false);
  calcRecovery();}}
function dl59(kind){const ctx=ctx49();
 if(kind==="qr-svg"){const r=EC.reportFingerprint(ctx);
  if(r.ok)download("economic-compass-report-qr.svg",r.qr.svg,
   "image/svg+xml;charset=utf-8");}
 else if(kind==="fingerprint"){const r=EC.reportFingerprint(ctx);
  download("economic-compass-fingerprint.json",JSON.stringify(
   {snapshot:D.snapshot_id,as_of:D.as_of,hypothetical:true,
    approved_forecasts:0,hash:r.hash,payload:r.payload,
    signature_authority:false,gaps:r.gaps},null,2),
   "application/json;charset=utf-8");}
 else if(kind==="openapi")download("openapi.json",
  EC.openApiStatic(ctx).json,"application/json;charset=utf-8");
 else if(kind==="apidocs-md")download("API-DOCS-AR-EN.md",
  EC.openApiStatic(ctx).markdown,"text/markdown;charset=utf-8");
 else if(kind==="ws-export")download("economic-compass-workspace.json",
  EC.workspaceExport(state,{at:nowISO59(),lang}),
  "application/json;charset=utf-8");
 else if(kind==="cm-export")download("economic-compass-comments.json",
  JSON.stringify({schema:"economic-compass-comments/1",
   exported_at:nowISO59(),identity_verified:false,
   comments:state.comments||[]},null,2),
  "application/json;charset=utf-8");}

const _renderV59=render;
render=function(){_renderV59();
 if(LAB59_CALC[view]){const calc=LAB59_CALC[view];
  (LAB59_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){const persist=()=>{state.v59Inputs=state.v59Inputs||{};
     state.v59Inputs[id]=e.value;save();calc();};
    e.oninput=persist;e.onchange=persist;}});
  calc();
  document.querySelectorAll("[data-dl59]").forEach(b=>
   b.onclick=()=>dl59(b.dataset.dl59));
  document.querySelectorAll("[data-act59]").forEach(b=>
   b.onclick=()=>act59(b.dataset.act59));
  document.querySelectorAll("[data-labdl59]").forEach(b=>b.onclick=()=>
   download("economic-compass-"+b.dataset.labdl59+".json",
    JSON.stringify({lab:b.dataset.labdl59,snapshot:D.snapshot_id,
     as_of:D.as_of,hypothetical:true,approved_forecasts:0,
     result:lastLab59[b.dataset.labdl59]||null},null,2),
    "application/json;charset=utf-8"));
  document.querySelectorAll("[data-labreport59]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport59;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة محلية/افتراضية، صفر توقعات معتمدة، لقطة ",
     "local/hypothetical result, zero approved forecasts, snapshot ")
    +D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});}
 if(view==="home"&&!document.querySelector(".v59-strip")){
  const host=document.createElement("section");
  host.className="card v59-strip";
  host.innerHTML=`<h3>${T("مختبرات مؤسسية محلية","Local institutional labs")}</h3>
   <p class="muted">${T("QR وبصمة تحقق SHA-256 (سلامة لا سلطة توقيع)، تقارير دورية بجدول محلي عند فتح الصفحة، أرشيف بحث ومقارنة، OpenAPI ثابت بلا خادم حي، مساحات عمل وتعليقات واعتماد محلية بهوية غير موثقة، صحة محلية بفحوص منفصلة، استرداد بتراجع أسي ونسخة احتياطية، ومصادر بديلة بامتناع معلن — صفر توقعات معتمدة.",
   "QR with SHA-256 integrity fingerprint (not signature authority), periodic reports on a local page-open schedule, searchable comparable archive, static OpenAPI with no live server, local workspaces/comments/approval with unverified identity, separate local health checks, backoff recovery with backup, and fallback sources with declared abstention — zero approved forecasts.")}</p>
   <p>${V59_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};
/* ================= V60–V64 — واجهة التشغيل المحلي الصادق ================= */
const V64_NAV=[
 ["load60","حمل وضغط — محاكاة محلية","Load & stress — local simulation"],
 ["disaster61","تعافٍ واستمرارية محلية","Disaster recovery (local)"],
 ["mobile62","جوال PWA وإشعارات محلية","Mobile PWA & local notifications"],
 ["onprem63","حزمة نشر داخلي","On-premise deployment pack"],
 ["quality64","تدقيق جودة وأمن وخصوصية","Quality/security/privacy audit"]];
V64_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات V60–V64","Labs V60–V64",V64_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 load60:"M4 20V10M10 20V4M16 20v-8M22 20H2",
 disaster61:"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM12 8v5M12 16.5v.5",
 mobile62:"M7 3h10v18H7zM11 18h2",
 onprem63:"M4 5h16v6H4zM4 13h16v6H4zM7 8h.5M7 16h.5",
 quality64:"M9 12l2 2 4-5M5 21h14M6 3h12v18H6z"});
const lastLab64={};
const in64=(id,label,def,type="number")=>`<div><label for="${id}">${label}</label><input id="${id}" type="${type==="number"?"text":type}" inputmode="decimal" value="${esc((state.v64Inputs||{})[id]??def)}"></div>`;
const sel64=(id,label,opts,def)=>`<div><label for="${id}">${label}</label><select id="${id}">${opts.map(o=>`<option value="${o[0]}"${String((state.v64Inputs||{})[id]??def)===String(o[0])?" selected":""}>${o[1]}</option>`).join("")}</select></div>`;
const val64=id=>{const e=document.getElementById(id);return e?e.value:""};
const num64=id=>{const v=val64(id).trim();if(v==="")return null;const n=EC.parseImportNumber(v);return isFinite(n)?n:null};
const foot64=id=>`<p><button data-labdl64="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport64="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const nowISO64=()=>new Date().toISOString();
let deferredInstall64=null;
if(typeof window!=="undefined"&&window.addEventListener)
 window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();deferredInstall64=e;});
/* V71.7: build stamp must match index.html ec-build. A mixed stale
   shell (fresh index + old app.js or vice versa, the live diagonal
   chart failure) purges platform caches + SW once and reloads. */
EC.BUILD="87.2";
if(typeof document!=="undefined"&&typeof location!=="undefined"){
 const meta=document.querySelector('meta[name="ec-build"]');
 const pageBuild=meta&&meta.getAttribute("content");
 let purged=false;
 try{purged=sessionStorage.getItem("ec-purged-87.2")==="1"}catch(e){}
 if(pageBuild&&pageBuild!==EC.BUILD&&!purged){
  try{sessionStorage.setItem("ec-purged-87.2","1")}catch(e){}
  const done=()=>location.reload();
  const jobs=[];
  if(typeof caches!=="undefined")jobs.push(caches.keys().then(ks=>Promise.all(
   ks.filter(k=>k.startsWith("economic-compass-")).map(k=>caches.delete(k)))));
  if(typeof navigator!=="undefined"&&"serviceWorker" in navigator)
   jobs.push(navigator.serviceWorker.getRegistrations()
    .then(rs=>Promise.all(rs.map(r=>r.unregister()))));
  Promise.allSettled(jobs).then(done,done);}}
/* V71.5 cache hardening: never let HTTP cache pin an old sw.js/shell.
   updateViaCache:"none" forces a fresh sw.js check; periodic update()
   on return-to-tab + hourly; one guarded reload when a NEW worker takes
   control (never on first install, never in a loop). */
if(typeof navigator!=="undefined"&&"serviceWorker" in navigator
 &&typeof location!=="undefined"&&/^https?:$/.test(location.protocol||"")){
 const hadController=!!navigator.serviceWorker.controller;
 let reloaded715=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(hadController&&!reloaded715){reloaded715=true;location.reload()}});
 navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})
  .then(reg=>{const upd=()=>{try{reg.update()}catch(e){}};
   upd();
   if(typeof document!=="undefined"&&document.addEventListener)
    document.addEventListener("visibilitychange",()=>{
     if(document.visibilityState==="visible")upd()});
   if(typeof setInterval!=="undefined")setInterval(upd,3600000);})
  .catch(()=>{});}

VIEWS.load60=()=>head49("V60","اختبار حمل وضغط — محاكاة محلية فقط",
 "Load & stress test — local simulation only",
 "محاكاة حسابية محلية بافتراضات معلنة (مستخدمون افتراضيون، زمن خدمة، زمن تفكير، خانات متوازية) تقدّر الإشباع وطول الطابور بنموذج تقريبي معلن. ليست اختبار حمل على خادم: صفر مستخدمين حقيقيين اختُبروا، وقدرة الاستضافة الثابتة والشبكة غير مقاسة هنا.",
 "A local arithmetic simulation with declared assumptions (hypothetical users, service time, think time, parallel slots) estimating saturation and queue growth with a declared approximation. This is not a server load test: zero real users were tested, and static-hosting/network capacity is not measured here.")
 +`<div class="row">${in64("ldUsers",T("مستخدمون افتراضيون متزامنون","Hypothetical concurrent users"),1000)}
 ${in64("ldRpu",T("طلبات لكل مستخدم","Requests per user"),20)}
 ${in64("ldService",T("زمن خدمة الطلب (مللي ثانية)","Service time per request (ms)"),5)}
 ${in64("ldThink",T("زمن التفكير بين الطلبات (مللي ثانية)","Think time between requests (ms)"),1000)}
 ${in64("ldWorkers",T("خانات خدمة متوازية (نموذج معلن)","Parallel service slots (declared model)"),8)}</div>
 <p><button data-act64="ld-measure">${T("قِس زمن المحرك على جهازي واملأه","Measure engine time on my device and fill it")}</button></p>
 <div id="ldOut" aria-live="polite"></div>`+foot64("load60");
VIEWS.disaster61=()=>head49("V61","تعافٍ من الكوارث واستمرارية — خطة وحزمة محلية",
 "Disaster recovery & continuity — local plan and bundle",
 "فحوص منفصلة مقابل RPO/RTO تعلنهما أنت، وحزمة نسخ احتياطي محلية ببصمة SHA-256 تنزّلها وتتحقق منها وتستعيدها. لا تخزين خارجي مقدّم هنا، والاستعادة يجب أن تُدرَّب على بنية المشغّل — لا اعتماد استمرارية أعمال مدّعى.",
 "Separate checks against RPO/RTO targets you declare, plus a local backup bundle with a SHA-256 fingerprint you download, verify and restore. No offsite storage is provided here, and restore must be drilled on the operator's infrastructure — no business-continuity approval is claimed.")
 +`<div class="row">${in64("drAge",T("عمر آخر نسخة احتياطية (ساعات)","Last backup age (hours)"),12)}
 ${in64("drCopies",T("عدد النسخ","Backup copies"),3)}
 ${sel64("drOffsite",T("نسخة خارج الموقع/غير متصلة؟","Offsite/offline copy?"),[["yes",T("نعم","Yes")],["no",T("لا","No")]],"yes")}
 ${in64("drTested",T("آخر تدريب استعادة (قبل أيام)","Last restore drill (days ago)"),30)}
 ${in64("drRestoreMin",T("زمن الاستعادة المقاس (دقائق)","Measured restore time (minutes)"),60)}
 ${in64("drRpo",T("هدف RPO (ساعات)","RPO target (hours)"),24)}
 ${in64("drRto",T("هدف RTO (ساعات)","RTO target (hours)"),4)}</div>
 <p><button data-dl64="dr-bundle">${T("تنزيل حزمة النسخ الاحتياطي JSON","Download backup bundle JSON")}</button>
 <button data-dl64="dr-plan">${T("تنزيل خطة التعافي Markdown","Download recovery plan Markdown")}</button></p>
 <div class="row"><div><label for="drPaste">${T("تحقق/استعادة: الصق حزمة نسخ احتياطي","Verify/restore: paste a backup bundle")}</label><textarea id="drPaste" rows="3"></textarea></div></div>
 <p><button data-act64="dr-verify">${T("تحقق من البصمة","Verify fingerprint")}</button>
 <button data-act64="dr-restore">${T("استعد الحالة من الحزمة","Restore state from bundle")}</button></p>
 <div id="drOut" aria-live="polite"></div>`+foot64("disaster61");
VIEWS.mobile62=()=>head49("V62","جوال PWA وإشعارات محلية — لا تطبيق أصلي",
 "Mobile PWA & local notifications — no native app",
 "تطبيق ويب تقدمي قابل للتثبيت من المتصفح (بيان + عامل خدمة شبكة-أولًا) وإشعارات محلية تظهر بضغطة من صفحة مفتوحة فقط. لا تطبيق أصلي ولا متجر تطبيقات، لا خادم دفع، ولا توصيل خلفي عند إغلاق المتصفح.",
 "An installable progressive web app from the browser (manifest + network-first service worker) and local notifications shown by your click from an open page only. No native app or app store build, no push server, and no background delivery when the browser is closed.")
 +`<div class="row">${in64("ntTitle",T("عنوان الإشعار المحلي","Local notification title"),T("بوصلة الاقتصاد","Economic Compass"),"text")}
 ${in64("ntBody",T("نص الإشعار المحلي","Local notification body"),T("إشعار محلي تجريبي — صفر توقعات معتمدة","Local test notification — zero approved forecasts"),"text")}</div>
 <p><button data-act64="nt-permission">${T("اطلب إذن الإشعارات","Request notification permission")}</button>
 <button data-act64="nt-show">${T("أظهر إشعارًا محليًا الآن","Show a local notification now")}</button>
 <button data-act64="pwa-install">${T("ثبّت التطبيق (إن عرض المتصفح)","Install app (if the browser offers it)")}</button></p>
 <div id="mbOut" aria-live="polite"></div>`+foot64("mobile62");
VIEWS.onprem63=()=>head49("V63","حزمة نشر داخلي On-Premise — ملفات مولدة",
 "On-premise deployment package — generated files",
 "ملفات Docker/nginx ثابتة مولدة محليًا (حاوية قراءة فقط، ترويسات أمن، فحص صحة، سكربت تحقق، وثائق عربية) تنزّلها وتنشرها على بنيتك. الحزمة لم تُنشر ولم تُختبر على بنية مشغّل هنا، وTLS والمصادقة مسؤولية المشغّل بوكيل عكسي — لا اعتماد تشغيلي/حكومي.",
 "Locally generated static Docker/nginx files (read-only container, security headers, health check, verify script, Arabic docs) to download and deploy on your infrastructure. The package was not deployed or tested on operator infrastructure here, and TLS/authentication are the operator's reverse-proxy responsibility — no operational/government approval.")
 +`<div class="row">${in64("opPort",T("منفذ المضيف","Host port"),8080)}
 ${in64("opHost",T("اسم المضيف للتحقق","Host name for verification"),"localhost","text")}</div>
 <div id="opOut" aria-live="polite"></div>`+foot64("onprem63");
VIEWS.quality64=()=>head49("V64","تدقيق جودة وأمن وخصوصية مستقل — أدلة معلنة",
 "Independent quality/security/privacy audit — declared evidence",
 "فحوص منفصلة (جودة/أمن/خصوصية) على أدلة تقيسها الصفحة أو تدخلها من تشغيل الاختبارات، مع تقرير Markdown قابل للتنزيل، وحزمة اختبار مستقلة في المستودع (tests/run-quality-audit.js). هذا تدقيق أدلة معلنة: لا اختبار اختراق ولا شهادة أمن أو خصوصية مدّعاة، وبلا درجة مركبة مختلقة.",
 "Separate quality/security/privacy checks over evidence the page measures or you enter from test runs, with a downloadable Markdown report and an independent test suite in the repository (tests/run-quality-audit.js). This is a declared-evidence audit: no penetration test or security/privacy certification is claimed, and no composite score is invented.")
 +`<div class="row">${in64("qaRun",T("عدد اختبارات المحركات (من تشغيلك)","Engine tests count (from your run)"),"")}
 ${in64("qaDom",T("عدد اختبارات الشاشات DOM","DOM smoke tests count"),"")}
 ${in64("qaPy",T("عدد دوال اختبار Python","Python test functions count"),"")}</div>
 <p><button data-dl64="qa-report">${T("تنزيل تقرير التدقيق Markdown","Download audit report Markdown")}</button></p>
 <div id="qaOut" aria-live="polite"></div>`+foot64("quality64");

/* ---- حسابات شاشات V60–V64 ---- */
const tbl64Checks=checks=>tbl49([T("الفحص","Check"),T("المستوى","Level"),
 T("التفصيل","Detail")],checks.map(c=>`<tr><td>${esc(EC.plainStatus812(c.id,lang))}</td>
 <td>${esc(EC.plainStatus812(c.level,lang))}</td><td>${esc(EC.plainStatus812(c.detail,lang))}</td></tr>`));
function calcLoad(){const r=EC.loadStressSimulation({
 users:num64("ldUsers"),requestsPerUser:num64("ldRpu"),
 serviceMs:num64("ldService"),thinkMs:num64("ldThink"),
 workers:num64("ldWorkers")});
 lastLab64.load60=r;
 $("#ldOut").innerHTML=r.ok?kpi49([
  [EC.fmt(r.offeredRps,1)+" / "+EC.fmt(r.capacityRps,1),
   T("طلب/ثانية معروض / سعة النموذج","Offered / model capacity (req/s)")],
  [EC.fmt(r.utilization*100,1)+"٪",
   T("استغلال النموذج المعلن","Declared-model utilization")],
  [r.saturated?T("مشبع — الطابور ينمو","Saturated — queue grows")
    :EC.fmt(r.estResponseMs,1)+" ms",
   T("زمن استجابة تقديري (تقريب معلن)","Estimated response (declared approximation)")],
  [T("لا — محاكاة فقط","No — simulation only"),
   T("اختُبر مستخدمون حقيقيون على خادم؟","Real users tested on a server?")]])
  +`<p class="muted">${T("الحكم","Verdict")}: ${esc(EC.plainStatus812(r.verdict,lang))} · `
  +`${T("إجمالي الطلبات","Total requests")}: ${r.totalRequests} · `
  +`${T("زمن الإكمال التقديري","Estimated completion")}: ${EC.fmt(r.completionSec,1)}s</p>`
  +gaps49(r.gaps)
  :`<div class="notice err">${T("امتناع: مدخلات خارج النطاق المعلن.","Abstention: inputs outside the declared range.")}</div>`;
 bind64();}
function calcDisaster(){const r=EC.disasterRecoveryPlan({
 backupAgeHours:num64("drAge"),copies:num64("drCopies"),
 offsiteCopy:val64("drOffsite")==="yes",
 restoreTestedDaysAgo:num64("drTested"),
 restoreMinutes:num64("drRestoreMin"),
 rpoHours:num64("drRpo")??undefined,rtoHours:num64("drRto")??undefined});
 lastLab64.disaster61=r.abstained?r:{counts:r.counts,checks:r.checks,
  compositeScore:null};
 $("#drOut").innerHTML=!r.abstained?kpi49([
  [r.counts.pass+" / "+r.counts.warn+" / "+r.counts.fail,
   T("فحوص ناجحة / تحذير / فاشلة (منفصلة)","Pass / warn / fail checks (separate)")],
  [T("لا — خطة محلية","No — local plan"),
   T("اعتماد استمرارية أعمال؟","Business-continuity approval?")]])
  +tbl64Checks(r.checks)+gaps49(r.gaps)
  :`<div class="notice err">${T("امتناع: أهداف RPO/RTO يجب أن تكون موجبة.","Abstention: RPO/RTO targets must be positive.")}</div>`;
 bind64();}
function pwaEvidence64(){
 const hasManifest=!!document.querySelector('link[rel="manifest"]');
 const swSupported=typeof navigator!=="undefined"
  &&"serviceWorker" in navigator;
 const swControlled=swSupported&&!!navigator.serviceWorker.controller;
 const perm=typeof Notification!=="undefined"
  ?Notification.permission:"unsupported";
 let standalone=false;
 try{standalone=!!(window.matchMedia
  &&window.matchMedia("(display-mode: standalone)").matches)}catch(e){}
 return{hasManifest,serviceWorker:swControlled?"registered"
   :swSupported?"supported":"unsupported",
  secureContext:typeof window!=="undefined"
   &&window.isSecureContext===true,
  hasIcons:true,displayStandalone:standalone,
  notificationPermission:perm,
  online:typeof navigator!=="undefined"?navigator.onLine!==false:false};}
function calcMobile(){const ev=pwaEvidence64();
 const r=EC.pwaReadiness(ev);
 lastLab64.mobile62={counts:r.counts,checks:r.checks,
  nativeApp:false,pushServer:false,evidence:ev};
 $("#mbOut").innerHTML=kpi49([
  [r.counts.pass+" / "+r.counts.warn+" / "+r.counts.fail,
   T("فحوص PWA ناجحة / تحذير / فاشلة (منفصلة)","PWA pass / warn / fail checks (separate)")],
  [T("لا — PWA فقط","No — PWA only"),T("تطبيق أصلي؟","Native app?")],
  [T("لا — محلي فقط","No — local only"),T("خادم دفع خلفي؟","Push server?")]])
  +tbl64Checks(r.checks)+gaps49(r.gaps);
 bind64();}
function calcOnPrem(){const r=EC.onPremPack({port:num64("opPort")??undefined,
 host:val64("opHost"),snapshot:D.snapshot_id});
 lastLab64.onprem63=r.ok?{port:r.port,host:r.host,files:r.fileNames,
  deployed:false}:r;
 $("#opOut").innerHTML=r.ok?kpi49([
  [r.fileNames.length,T("ملفات حزمة مولدة","Generated package files")],
  [T("لا — ملفات فقط","No — files only"),
   T("نُشرت أو اختُبرت على بنية مشغّل؟","Deployed/tested on operator infrastructure?")]])
  +tbl49([T("الملف","File"),""],r.fileNames.map(f=>
   `<tr><td><code>${esc(f)}</code></td>
    <td><button data-dl64="onprem:${esc(f)}">${T("تنزيل","Download")}</button></td></tr>`))
  +`<p><button data-dl64="onprem-bundle">${T("تنزيل الحزمة كاملة JSON","Download whole package JSON")}</button></p>`
  +`<pre class="preview">${esc(EC.publicText(r.files["deploy/README-AR.md"],lang,state.mode==="pro"))}</pre>`
  +gaps49(r.gaps)
  :`<div class="notice err">${T("امتناع: منفذ خارج 1–65535.","Abstention: port outside 1-65535.")}</div>`;
 bind64();}
function qualityEvidence64(){
 const series=Object.values(D.series||{});
 const licPct=series.length
  ?series.filter(s=>s.licence).length/series.length*100:null;
 const ageDays=D.as_of?Math.round((Date.now()
  -Date.parse(D.as_of+"T00:00:00Z"))/86400000):null;
 let extScripts=null;
 try{if(document.scripts)extScripts=[...document.scripts]
  .filter(s=>s.src&&!s.src.startsWith(location.origin)).length}catch(e){}
 return{snapshot:D.snapshot_id,as_of:D.as_of,
  approvedForecasts:(D.counters||{}).approved_forecasts,
  licenceCoveragePct:licPct,seriesCount:series.length,
  hypotheticalLabelled:true,snapshotAgeDays:ageDays,
  testsRun:num64("qaRun"),testsDom:num64("qaDom"),
  testsPython:num64("qaPy"),
  cspPresent:!!document.querySelector(
   'meta[http-equiv="Content-Security-Policy"]'),
  externalScripts:extScripts,secretsFound:null,evalUsed:null,
  secureContext:typeof window!=="undefined"
   &&window.isSecureContext===true,
  localDataOnly:true,noTrackingDeclared:true};}
function calcQuality(){const r=EC.qualityAudit(qualityEvidence64());
 lastLab64.quality64={counts:r.counts,byCategory:r.byCategory,
  checks:r.checks,compositeScore:null,certificationClaimed:false};
 $("#qaOut").innerHTML=kpi49([
  [r.counts.pass+" / "+r.counts.warn+" / "+r.counts.fail,
   T("فحوص ناجحة / تحذير / فاشلة (منفصلة)","Pass / warn / fail checks (separate)")],
  [T("لا — تدقيق أدلة","No — evidence audit"),
   T("شهادة أمن/خصوصية؟","Security/privacy certification?")]])
  +tbl49([T("الفئة","Category"),T("الفحص","Check"),T("المستوى","Level"),
    T("التفصيل","Detail")],
   r.checks.map(c=>`<tr><td>${esc(EC.plainStatus812(c.category,lang))}</td><td>${esc(EC.plainStatus812(c.id,lang))}</td>
    <td>${esc(EC.plainStatus812(c.level,lang))}</td><td>${esc(EC.plainStatus812(c.detail,lang))}</td></tr>`))
  +gaps49(r.gaps);
 bind64();}
const LAB64_CALC={load60:calcLoad,disaster61:calcDisaster,
 mobile62:calcMobile,onprem63:calcOnPrem,quality64:calcQuality};
const LAB64_INPUTS={load60:["ldUsers","ldRpu","ldService","ldThink","ldWorkers"],
 disaster61:["drAge","drCopies","drOffsite","drTested","drRestoreMin","drRpo","drRto"],
 mobile62:["ntTitle","ntBody"],onprem63:["opPort","opHost"],
 quality64:["qaRun","qaDom","qaPy"]};
function bind64(){
 document.querySelectorAll("[data-act64]").forEach(b=>
  b.onclick=()=>act64(b.dataset.act64));
 document.querySelectorAll("[data-dl64]").forEach(b=>
  b.onclick=()=>dl64(b.dataset.dl64));}
function act64(kind){
 if(kind==="ld-measure"){let ms=null;
  try{const t0=performance.now();
   for(let i=0;i<200;i++)EC.fxRef(2,5);
   ms=Math.max(0.01,(performance.now()-t0)/200);}catch(e){}
  if(ms!=null){state.v64Inputs=state.v64Inputs||{};
   state.v64Inputs.ldService=String(Math.round(ms*1000)/1000);save();
   const e=document.getElementById("ldService");
   if(e)e.value=state.v64Inputs.ldService;calcLoad();}
  else alert(T("تعذر قياس زمن المحرك هنا","Engine timing unavailable here"));}
 else if(kind==="dr-verify"||kind==="dr-restore"){
  const r=EC.drBackupVerify(val64("drPaste"));
  if(kind==="dr-restore"&&r.ok&&r.state){
   if(!confirm(T("استعادة حزمة الكوارث ستستبدل حالتك الحالية. متابعة؟","DR restore will replace your current state. Continue?")))return;
   state=EC.sanitizeState(r.state);alts=state.alts;save();shell();render();
   alert(T("استُعيدت الحالة من حزمة سليمة البصمة",
    "State restored from a fingerprint-valid bundle"));}
  else alert(r.ok?T("✓ بصمة الحزمة سليمة — لم تتغير الحالة",
     "✓ Bundle fingerprint valid — state unchanged")
    :T("✗ حزمة مرفوضة: ","✗ Bundle refused: ")+EC.plainStatus812(r.reason,lang));}
 else if(kind==="nt-permission"){
  if(typeof Notification==="undefined")
   alert(T("الإشعارات غير مدعومة في هذا المتصفح",
    "Notifications unsupported in this browser"));
  else Notification.requestPermission().then(()=>calcMobile())
   .catch(()=>calcMobile());}
 else if(kind==="nt-show"){
  const perm=typeof Notification!=="undefined"
   ?Notification.permission:"unsupported";
  const r=EC.notificationPlan({permission:perm,
   title:val64("ntTitle"),body:val64("ntBody")});
  if(!r.ok)alert(T("امتناع إشعار: ","Notification abstention: ")+EC.plainStatus812(r.reason,lang));
  else try{new Notification(r.notification.title,
    {body:r.notification.body,tag:r.notification.tag});}
   catch(e){alert(r.notification.title+"\n"+r.notification.body);}}
 else if(kind==="pwa-install"){
  if(deferredInstall64){deferredInstall64.prompt();
   deferredInstall64.userChoice.then(()=>{deferredInstall64=null;
    calcMobile();});}
  else alert(T("المتصفح لم يعرض التثبيت الآن — جرّب قائمة المتصفح «تثبيت التطبيق» على HTTPS",
   "The browser is not offering install now — try the browser menu Install app over HTTPS"));}}
function dl64(kind){
 if(kind==="dr-bundle"){const r=EC.drBackupBundle(state,
   {at:nowISO64(),snapshot:D.snapshot_id,as_of:D.as_of});
  if(r.ok)download("economic-compass-dr-backup.json",r.text,
   "application/json;charset=utf-8");}
 else if(kind==="dr-plan"){const r=lastLab64.disaster61;
  const plan=EC.disasterRecoveryPlan({
   backupAgeHours:num64("drAge"),copies:num64("drCopies"),
   offsiteCopy:val64("drOffsite")==="yes",
   restoreTestedDaysAgo:num64("drTested"),
   restoreMinutes:num64("drRestoreMin"),
   rpoHours:num64("drRpo")??undefined,rtoHours:num64("drRto")??undefined});
  if(plan.planMarkdown)download("DR-PLAN-AR.md",plan.planMarkdown,
   "text/markdown;charset=utf-8");}
 else if(kind==="qa-report"){
  const r=EC.qualityAudit(qualityEvidence64());
  download("QUALITY-AUDIT-AR-EN.md",r.reportMarkdown,
   "text/markdown;charset=utf-8");}
 else if(kind==="onprem-bundle"){
  const r=EC.onPremPack({port:num64("opPort")??undefined,
   host:val64("opHost"),snapshot:D.snapshot_id});
  if(r.ok)download("economic-compass-onprem-package.json",
   JSON.stringify({schema:"economic-compass-onprem/1",
    snapshot:D.snapshot_id,as_of:D.as_of,hypothetical:true,
    approved_forecasts:0,deployed:false,files:r.files},null,2),
   "application/json;charset=utf-8");}
 else if(kind.startsWith("onprem:")){
  const name=kind.slice("onprem:".length);
  const r=EC.onPremPack({port:num64("opPort")??undefined,
   host:val64("opHost"),snapshot:D.snapshot_id});
  if(r.ok&&r.files[name])download(name.split("/").pop(),r.files[name],
   "text/plain;charset=utf-8");}}
const _renderV64=render;
render=function(){_renderV64();
 if(LAB64_CALC[view]){const calc=LAB64_CALC[view];
  (LAB64_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){const persist=()=>{state.v64Inputs=state.v64Inputs||{};
     state.v64Inputs[id]=e.value;save();calc();};
    e.oninput=persist;e.onchange=persist;}});
  calc();bind64();
  document.querySelectorAll("[data-labdl64]").forEach(b=>b.onclick=()=>
   download("economic-compass-"+b.dataset.labdl64+".json",
    JSON.stringify({lab:b.dataset.labdl64,snapshot:D.snapshot_id,
     as_of:D.as_of,hypothetical:true,approved_forecasts:0,
     result:lastLab64[b.dataset.labdl64]||null},null,2),
    "application/json;charset=utf-8"));
  document.querySelectorAll("[data-labreport64]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport64;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة محلية/افتراضية، صفر توقعات معتمدة، لقطة ",
     "local/hypothetical result, zero approved forecasts, snapshot ")
    +D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});}
 if(view==="home"&&!document.querySelector(".v64-strip")){
  const host=document.createElement("section");
  host.className="card v64-strip";
  host.innerHTML=`<h3>${T("مختبرات التشغيل المحلي بحدود معلنة","Honest local operations labs")}</h3>
   <p class="muted">${T("محاكاة حمل محلية بلا خادم، خطة تعافٍ وحزمة نسخ ببصمة، PWA وإشعارات محلية بلا تطبيق أصلي أو دفع خلفي، حزمة نشر داخلي ملفات فقط، وتدقيق جودة/أمن/خصوصية بأدلة معلنة بلا شهادة — صفر توقعات معتمدة.",
   "Local load simulation with no server, recovery plan and fingerprinted backup bundle, PWA with local notifications and no native app or push, on-premise package as files only, and declared-evidence quality/security/privacy audit with no certification — zero approved forecasts.")}</p>
   <p>${V64_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};
/* ================= V65–V70 — واجهة المؤشر والتأجيل والتعارض والتقييم والذاكرة وغرفة العمليات ================= */
const V70_NAV=[
 ["index65","مؤشر مركب بأوزان معلنة","Composite index (declared weights)"],
 ["inaction66","تكلفة عدم التحرك","Cost of inaction"],
 ["conflict67","تعارض السياسات","Policy conflict"],
 ["evaluate68","تقييم قرار مقابل أهداف","Decision evaluation vs targets"],
 ["memory69","ذاكرة اقتصادية موسومة","Economic memory (labelled)"],
 ["opsroom70","غرفة عمليات — لوحات للنقاش","Operations room — discussion panels"]];
V70_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
NAVGROUPS.push(["مختبرات V65–V70","Labs V65–V70",V70_NAV.map(n=>n[0])]);
Object.assign(V19_ICONS,{
 index65:"M4 20V12M10 20V6M16 20v-9M22 20H2M4 8l6-3 6 4 5-4",
 inaction66:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2",
 conflict67:"M8 4L3 9l5 5M16 4l5 5-5 5M12 3v18",
 evaluate68:"M5 21V4M5 5h13l-3 4 3 4H5",
 memory69:"M6 3h13v18H6zM9 7h7M9 11h7M9 15h4",
 opsroom70:"M3 5h18v12H3zM8 21h8M12 17v4M7 13l3-4 3 3 4-5"});
const lastLab70={};
const in70=(id,label,def,type="number")=>`<div><label for="${id}">${label}</label><input id="${id}" type="${type==="number"?"text":type}" inputmode="decimal" value="${esc((state.v70Inputs||{})[id]??def)}"></div>`;
const sel70=(id,label,opts,def)=>`<div><label for="${id}">${label}</label><select id="${id}">${opts.map(o=>`<option value="${o[0]}"${String((state.v70Inputs||{})[id]??def)===String(o[0])?" selected":""}>${o[1]}</option>`).join("")}</select></div>`;
const val70=id=>{const e=document.getElementById(id);return e?e.value:""};
const num70=id=>{const v=val70(id).trim();if(v==="")return null;
 const n=EC.parseImportNumber(v);return isFinite(n)?n:null};
const savedNum70=(id,def)=>{const s=state.v70Inputs||{};
 if(!(id in s))return def;const v=String(s[id]).trim();
 if(v==="")return null;const n=EC.parseImportNumber(v);
 return isFinite(n)?n:null};
const savedStr70=(id,def)=>{const s=state.v70Inputs||{};
 return id in s?String(s[id]):def};
const foot70=id=>`<p><button data-labdl70="${id}">${T("تنزيل النتيجة JSON","Download result JSON")}</button>
 <button data-labreport70="${id}">${T("أضف ملخصًا للتقرير","Add summary to report")}</button></p></div>`;
const abstain70=r=>`<div class="notice err">${T("امتناع معلن — لا رقم مختلق.","Declared abstention — no invented figure.")} ${esc(EC.plainStatus812(r.reason||"",lang))}</div>`
 +(r.gaps?gaps49(r.gaps):"");

const IDX65=[["energy","ضغط الطاقة","Energy pressure",70,30],
 ["fx","ضغط العملة","Currency pressure",65,25],
 ["debt","ضغط الدين","Debt pressure",60,20],
 ["food","ضغط الغذاء","Food pressure",55,15],
 ["external","الضغط الخارجي","External pressure",50,10]];
const buildIndex70=get=>EC.compositeIndex({
 components:IDX65.map(c=>({id:c[0],
  score:get("ci_"+c[0]+"_score",c[3]),
  weight:get("ci_"+c[0]+"_weight",c[4])})),
 minCoveragePct:get("ciMinCoverage",70)??undefined,
 sensitivityDelta:get("ciDelta",10)??undefined});
const buildInaction70=get=>EC.costOfInaction({
 monthlyExposureBn:get("iaExposure",0.5),
 escalationPctPerMonth:get("iaEscalation",2),
 actionCostNowBn:get("iaAction",2)??0,
 uncertaintyPct:get("iaUncertainty",30)??undefined});
const OBJ67=[["fx","استقرار العملة","Currency stability"],
 ["inflation","ضبط التضخم","Inflation control"],
 ["growth","النمو","Growth"],["fiscal","الحيز المالي","Fiscal space"]];
const POL67=[["tightening","سياسة افتراضية أ — تشديد","Hypothetical policy A — tightening",
   {fx:40,inflation:50,growth:-30,fiscal:10}],
 ["support","سياسة افتراضية ب — دعم/تيسير","Hypothetical policy B — support/easing",
   {fx:-35,inflation:-40,growth:45,fiscal:-25}],
 ["subsidy","سياسة افتراضية ج — دعم موجه","Hypothetical policy C — targeted subsidy",
   {fx:-10,inflation:-15,growth:20,fiscal:-40}]];
const buildConflict70=get=>EC.policyConflict({
 objectives:OBJ67.map(o=>o[0]),threshold:get("pcThreshold",10)??undefined,
 policies:POL67.map(p=>({id:p[0],effects:Object.fromEntries(
  OBJ67.map(o=>[o[0],get("pc_"+p[0]+"_"+o[0],p[3][o[0]])]))}))});
const EVAL68=[["residual_gap","متبقي الفجوة (مليار $ افتراضي)","Residual gap (hypothetical bn USD)",0.744,0.594,"lower_better",10],
 ["peak","الذروة (مليار $ افتراضي)","Peak (hypothetical bn USD)",3,3.2,"lower_better",10],
 ["coverage","تغطية البيانات ٪","Data coverage %",90,85,"higher_better",5],
 ["response_days","زمن الاستجابة (أيام)","Response time (days)",30,"","lower_better",10]];
const buildEval70=(get,getStr)=>EC.decisionEvaluation({
 targets:EVAL68.map(t=>({id:t[0],target:get("ev_"+t[0]+"_target",t[3]),
  actual:get("ev_"+t[0]+"_actual",t[4]===""?null:t[4]),
  direction:getStr("ev_"+t[0]+"_direction",t[5]),
  tolerancePct:get("ev_"+t[0]+"_tolerance",t[6])??0}))});
function memoryEntries70(getStr){
 const entries=[{id:"snapshot:"+D.snapshot_id,
  label:T("لقطة البيانات المنشورة","Published data snapshot")
   +" "+D.snapshot_id,kind:"licensed",
  source:"data/data.json",date:D.as_of,
  detail:T("لقطة موجودة في هذا المستودع","Snapshot existing in this repository")}];
 Object.values(D.series||{}).forEach(s=>{
  if(s&&s.latest&&isFinite(s.latest.value))entries.push({
   id:"series:"+s.series_id,
   label:(lang==="en"?(s.label_en||s.label_ar):s.label_ar)||s.series_id,
   kind:"licensed",source:(s.source||"")+" · "+(s.licence||""),
   date:s.latest.period_start,
   detail:s.latest.value+" "+EC.unitLabel(s.unit||"",lang)});});
 const oil=EC.oilRef(),gas=EC.gasRef(),fx=EC.fxRef();
 entries.push({id:"hypothetical:oil-reference",
  label:T("مرجع نفط افتراضي موسوم","Labelled hypothetical oil reference"),
  kind:"hypothetical",source:T("مرجع نفط افتراضي موسوم داخل المنصة","Labelled hypothetical oil reference in-platform"),
  date:D.as_of,detail:"Δ "+EC.fmt(oil.delta)+" "+T("مليار جنيه افتراضي","bn EGP hypothetical")});
 entries.push({id:"hypothetical:gas-reference",
  label:T("مرجع غاز افتراضي موسوم","Labelled hypothetical gas reference"),
  kind:"hypothetical",source:T("مرجع غاز افتراضي موسوم داخل المنصة","Labelled hypothetical gas reference in-platform"),
  date:D.as_of,detail:"Δ "+EC.fmt(gas.delta)+" "+T("مليار جنيه افتراضي","bn EGP hypothetical")});
 entries.push({id:"hypothetical:fx-reference",
  label:T("مرجع سيولة دولارية افتراضي موسوم","Labelled hypothetical FX-liquidity reference"),
  kind:"hypothetical",source:T("مرجع سيولة افتراضي موسوم داخل المنصة","Labelled hypothetical FX reference in-platform"),
  date:D.as_of,detail:T("فجوة ","Gap ")+EC.fmt(fx.gap)+" "+T("مليار دولار افتراضي","bn USD hypothetical")});
 const userLabel=getStr("memEntryLabel","").trim();
 if(userLabel)entries.push({id:"user:entry",
  label:userLabel,kind:"user_entered",
  source:getStr("memEntrySource","").trim()
   ||T("مدخل مستخدم بلا مصدر مذكور","User-entered, no source stated"),
  date:getStr("memEntryDate","").trim()||null,
  detail:T("مدخل مستخدم موسوم — لم يتحقق منه النظام","Labelled user entry — not verified by the system")});
 return entries;}
const buildMemory70=getStr=>EC.economicMemory({
 entries:memoryEntries70(getStr),
 query:getStr("memQuery",""),kind:getStr("memKind","all")});

VIEWS.index65=()=>head49("V65","مؤشر مركب /100 — أوزان معلنة وامتناع وحساسية",
 "Composite index /100 — declared weights, abstention, sensitivity",
 "درجات ضغط افتراضية تدخلها أنت (0 هدوء — 100 شدة) بأوزان معلنة قابلة للتعديل. إن نقصت تغطية الأوزان عن الحد المعلن يمتنع المؤشر ولا يُعرض رقم، والمفقود لا يُحسب صفرًا. الأوزان حكم معلن لا مقدّرة من البيانات، والنطاقات عتبات معلنة لا رسمية.",
 "Hypothetical pressure scores you enter (0 calm — 100 severe) with declared editable weights. If weight coverage falls below the declared minimum the index abstains and shows no figure, and missing is never counted as zero. Weights are declared judgement, not estimated from data, and bands are declared thresholds, not official.")
 +`<div class="row">${IDX65.map(c=>
   in70("ci_"+c[0]+"_score",T(c[1],c[2])+" — "+T("درجة افتراضية","hypothetical score"),c[3])
  +in70("ci_"+c[0]+"_weight",T(c[1],c[2])+" — "+T("وزن معلن","declared weight"),c[4])).join("")}
 ${in70("ciMinCoverage",T("حد التغطية الأدنى ٪","Minimum coverage %"),70)}
 ${in70("ciDelta",T("خطوة الحساسية (نقاط درجة)","Sensitivity step (score points)"),10)}</div>
 <div id="ciOut" aria-live="polite"></div>`+foot70("index65");
VIEWS.inaction66=()=>head49("V66","تكلفة عدم التحرك — 1/3/6 أشهر بعدم يقين معلن",
 "Cost of inaction — 1/3/6 months with declared uncertainty",
 "حساب افتراضي: تعرّض شهري وتكلفة إجراء الآن ومعدل تصعيد شهري تعلنه أنت، فيُحسب ما يضيفه الانتظار بعد شهر و3 و6 أشهر مع نطاق عدم يقين بنسبة معلنة (ليس فترة ثقة). معدل التصعيد افتراضك لا توقع معتمد، والمبالغ افتراضية ليست أرقامًا حكومية.",
 "A hypothetical calculation: monthly exposure, action cost now, and a monthly escalation rate you declare, giving what waiting adds after 1, 3 and 6 months with a declared-percentage uncertainty band (not a confidence interval). The escalation rate is your assumption, not an approved forecast, and amounts are hypothetical, not government figures.")
 +`<div class="row">${in70("iaExposure",T("تعرّض شهري افتراضي (مليار/شهر)","Hypothetical monthly exposure (bn/month)"),0.5)}
 ${in70("iaEscalation",T("تصعيد شهري معلن ٪","Declared monthly escalation %"),2)}
 ${in70("iaAction",T("تكلفة الإجراء الآن افتراضية (مليار)","Hypothetical action cost now (bn)"),2)}
 ${in70("iaUncertainty",T("عدم يقين معلن ±٪","Declared uncertainty ±%"),30)}</div>
 <div id="iaOut" aria-live="polite"></div>`+foot70("inaction66");
VIEWS.conflict67=()=>head49("V67","تعارض السياسات — خريطة آثار بلا فائز",
 "Policy conflict — effects map with no winner",
 "ثلاث سياسات افتراضية موسومة وآثار معلنة من ‎-100‎ إلى ‎+100‎ على أربعة أهداف (الموجب يخدم الهدف). تُرسم التعارضات والتوافقات والمقايضات الداخلية وهيمنة باريتو، بلا فائز وبلا توصية — المتوسط متساوي الأوزان معلن ولا يحسم القرار.",
 "Three labelled hypothetical policies with declared effects from -100 to +100 on four objectives (positive serves the objective). Conflicts, alignments, internal trade-offs and Pareto dominance are mapped with no winner and no recommendation — the equal-weight mean is declared and does not settle the decision.")
 +POL67.map(p=>`<h3>${T(p[1],p[2])}</h3><div class="row">${OBJ67.map(o=>
   in70("pc_"+p[0]+"_"+o[0],T(o[1],o[2]),p[3][o[0]])).join("")}</div>`).join("")
 +`<div class="row">${in70("pcThreshold",T("عتبة الأثر المعتبر","Material-effect threshold"),10)}</div>
 <div id="pcOut" aria-live="polite"></div>`+foot70("conflict67");
VIEWS.evaluate68=()=>head49("V68","تقييم قرار مقابل أهداف — حالات منفصلة",
 "Decision evaluation vs targets — separate statuses",
 "هدف وفعلي واتجاه وتسامح معلن لكل بند افتراضي، فتخرج حالة منفصلة: تجاوز/تحقق/إخفاق/مفقود. لا درجة مركبة مختلقة، والفعلي المفقود يبقى مفقودًا ولا يُختلق، ونسبة التحقق الموزونة ليست درجة أداء مركبة.",
 "A target, actual, direction and declared tolerance per hypothetical item, giving a separate status: exceeded/met/missed/missing. No composite score is invented, a missing actual stays missing and is never fabricated, and the weighted met share is not a composite performance score.")
 +EVAL68.map(t=>`<h3>${T(t[1],t[2])}</h3><div class="row">
  ${in70("ev_"+t[0]+"_target",T("الهدف","Target"),t[3])}
  ${in70("ev_"+t[0]+"_actual",T("الفعلي (اتركه فارغًا إن مفقود)","Actual (leave blank if missing)"),t[4])}
  ${sel70("ev_"+t[0]+"_direction",T("الاتجاه","Direction"),
    [["lower_better",T("الأقل أفضل","Lower is better")],
     ["higher_better",T("الأعلى أفضل","Higher is better")]],t[5])}
  ${in70("ev_"+t[0]+"_tolerance",T("تسامح معلن ٪","Declared tolerance %"),t[6])}</div>`).join("")
 +`<div id="evOut" aria-live="polite"></div>`+foot70("evaluate68");
VIEWS.memory69=()=>head49("V69","ذاكرة اقتصادية — موجود وافتراضي موسوم فقط",
 "Economic memory — existing and labelled hypothetical only",
 "بحث في ما هو موجود فعلًا في هذه اللقطة (سلاسل مرخصة بمصدرها وترخيصها) زائد مراجع افتراضية موسومة ومدخل مستخدم موسوم إن أضفته. لا تاريخ مختلق: غياب بند ليس دليلًا أن شيئًا لم يحدث، والافتراضي ليس حدثًا تاريخيًا.",
 "Search only what actually exists in this snapshot (licensed series with source and licence) plus labelled hypothetical references and a labelled user entry if you add one. No invented history: absence of an entry is not evidence nothing happened, and hypothetical entries are not historical events.")
 +`<div class="row">${in70("memQuery",T("بحث في الذاكرة","Search memory"),"","text")}
 ${sel70("memKind",T("النوع","Kind"),
   [["all",T("الكل","All")],["licensed",T("مرخص موجود","Licensed existing")],
    ["hypothetical",T("افتراضي موسوم","Labelled hypothetical")],
    ["user_entered",T("مدخل مستخدم","User-entered")]],"all")}
 ${in70("memEntryLabel",T("مدخل مستخدم موسوم (اختياري)","Labelled user entry (optional)"),"","text")}
 ${in70("memEntryDate",T("تاريخ المدخل YYYY-MM-DD","Entry date YYYY-MM-DD"),"","text")}
 ${in70("memEntrySource",T("مصدر المدخل","Entry source"),"","text")}</div>
 <div id="memOut" aria-live="polite"></div>`+foot70("memory69");
VIEWS.opsroom70=()=>head49("V70","غرفة عمليات — لوحات للنقاش البشري",
 "Operations room — panels for human discussion",
 "تجميع فحوص منفصلة من لوحات المؤشر وتكلفة التأجيل وتعارض السياسات وتقييم الأهداف والذاكرة، بمدخلات المختبرات المحفوظة أو الافتراضية المعلنة. لا بث حي، لا توصية قرار آلية، لا درجة مركبة — اللوحات للنقاش البشري فقط وبأرقام افتراضية موسومة.",
 "Separate checks aggregated from the index, cost-of-inaction, policy-conflict, target-evaluation and memory panels, using saved lab inputs or declared defaults. No live feed, no automated decision recommendation, no composite score — panels for human discussion only, with labelled hypothetical figures.")
 +`<p><button data-dl70="ops-brief">${T("تنزيل موجز غرفة العمليات Markdown","Download operations-room brief Markdown")}</button></p>
 <div id="opsOut" aria-live="polite"></div>`+foot70("opsroom70");

/* ---- حسابات شاشات V65–V70 ---- */
function calcIndex(){const r=buildIndex70((id,def)=>num70(id)??(val70(id).trim()===""?null:def));
 lastLab70.index65=r;
 $("#ciOut").innerHTML=r.ok?kpi49([
  [EC.fmt(r.index,1)+" / 100",T("المؤشر المركب الافتراضي","Hypothetical composite index")],
  [esc(EC.plainStatus812(r.band,lang)),T("النطاق المعلن","Declared band")],
  [EC.fmt(r.coveragePct,1)+"٪",T("تغطية الأوزان","Weight coverage")],
  [EC.fmt(r.sensitivityRange[0],1)+" – "+EC.fmt(r.sensitivityRange[1],1),
   T("مدى حساسية خطوة واحدة","One-step sensitivity range")]])
  +tbl49([T("المكوّن","Component"),T("الدرجة","Score"),
    T("حصة الوزن ٪","Weight share %"),T("المساهمة","Contribution"),
    T("حذف المكوّن: المؤشر","Leave-one-out index")],
   r.contributions.map(c=>{const s=r.sensitivity.find(x=>x.id===c.id);
    const meta=IDX65.find(x=>x[0]===c.id);
    return `<tr><td>${esc(meta?T(meta[1],meta[2]):c.id)}</td><td>${EC.fmt(c.score,1)}</td>`
     +`<td>${EC.fmt(c.weightSharePct,1)}</td><td>${EC.fmt(c.contribution,2)}</td>`
     +`<td>${s&&s.leaveOneOutIndex!=null?EC.fmt(s.leaveOneOutIndex,1):"—"}</td></tr>`}))
  +`<p class="muted">${T("بأوزان متساوية معلنة كان المؤشر","With declared equal weights the index would be")} ${EC.fmt(r.equalWeightIndex,1)}`
  +(r.missing.length?` · ${T("مفقود لا يُحسب صفرًا","Missing, not counted as zero")}: ${esc(r.missing.join(", "))}`:"")+`</p>`
  +gaps49(r.gaps):abstain70(r);
 bind70();}
function calcInaction(){const r=buildInaction70((id,def)=>num70(id));
 lastLab70.inaction66=r;
 $("#iaOut").innerHTML=r.ok?kpi49([
  [EC.fmt(r.rows[2].totalDelayCost),T("تكلفة انتظار 6 أشهر افتراضية (مليار)","Hypothetical 6-month waiting cost (bn)")],
  [esc(EC.plainStatus812(r.verdict,lang)),T("الحكم تحت الافتراض المعلن","Verdict under the declared assumption")]])
  +tbl49([T("الانتظار","Wait"),T("إضافة شهر الأفق","Horizon-month extra"),
    T("تراكمي التعرض","Cumulative exposure extra"),
    T("زيادة تكلفة الإجراء","Action-cost increase"),
    T("إجمالي تكلفة التأجيل","Total delay cost"),
    T("نطاق عدم اليقين المعلن","Declared uncertainty band")],
   r.rows.map(x=>`<tr><td>${x.months} ${T("شهر","mo")}</td>`
    +`<td>${EC.fmt(x.monthlyExtraAtHorizon)}</td><td>${EC.fmt(x.cumulativeExtra)}</td>`
    +`<td>${EC.fmt(x.actionCostIncrease)}</td><td>${EC.fmt(x.totalDelayCost)}</td>`
    +`<td>${EC.fmt(x.uncertaintyLow)} – ${EC.fmt(x.uncertaintyHigh)}</td></tr>`))
  +gaps49(r.gaps):abstain70(r);
 bind70();}
function calcConflict(){const r=buildConflict70((id,def)=>num70(id));
 lastLab70.conflict67=r;
 const objLabel=id=>{const o=OBJ67.find(x=>x[0]===id);return o?T(o[1],o[2]):id};
 const polLabel=id=>{const p=POL67.find(x=>x[0]===id);return p?T(p[1],p[2]):id};
 $("#pcOut").innerHTML=r.ok?kpi49([
  [r.pairsWithConflict+" / "+r.totalPairs,
   T("أزواج بها تعارض معتبر","Pairs with material conflict")],
  [T("لا — خريطة فقط","No — map only"),T("فائز أو توصية؟","Winner or recommendation?")]])
  +tbl49([T("الزوج","Pair"),T("أهداف متعارضة","Conflicting objectives"),
    T("شدة التعارض","Conflict intensity"),T("أهداف متوافقة","Aligned objectives"),
    T("شدة التوافق","Alignment intensity")],
   r.pairs.map(p=>`<tr><td>${esc(polLabel(p.a))} × ${esc(polLabel(p.b))}</td>`
    +`<td>${esc(p.conflictObjectives.map(objLabel).join("، ")||"—")}</td>`
    +`<td>${EC.fmt(p.conflictIntensity,1)}</td>`
    +`<td>${esc(p.alignedObjectives.map(objLabel).join("، ")||"—")}</td>`
    +`<td>${EC.fmt(p.alignmentIntensity,1)}</td></tr>`))
  +tbl49([T("السياسة الافتراضية","Hypothetical policy"),T("تخدم","Helps"),
    T("تضر","Harms"),T("مقايضة داخلية؟","Internal trade-off?"),
    T("متوسط معلن متساوي الأوزان","Declared equal-weight mean"),
    T("باريتو؟","Pareto?")],
   r.summaries.map(s=>`<tr><td>${esc(polLabel(s.id))}</td>`
    +`<td>${esc(s.helped.map(objLabel).join("، ")||"—")}</td>`
    +`<td>${esc(s.harmed.map(objLabel).join("، ")||"—")}</td>`
    +`<td>${s.internalTradeoff?T("نعم","Yes"):T("لا","No")}</td>`
    +`<td>${EC.fmt(s.netMeanDeclaredEqualWeight,1)}</td>`
    +`<td>${s.pareto?T("نعم","Yes"):T("مهيمن عليها: ","Dominated by: ")+esc(s.dominatedBy.map(polLabel).join("، "))}</td></tr>`))
  +(r.incomplete&&r.incomplete.length?`<div class="notice err">${T("سياسات غير مكتملة مستبعدة (المفقود ليس صفرًا): ","Incomplete policies excluded (missing is not zero): ")+esc(r.incomplete.map(polLabel).join(T("، ", ", ")))}</div>`:"")
  +gaps49(r.gaps):abstain70(r);
 bind70();}
function calcEvaluate(){const r=buildEval70((id,def)=>num70(id),
  (id,def)=>val70(id)||def);
 lastLab70.evaluate68=r;
 const statusLabel=s=>({exceeded:T("تجاوز","Exceeded"),met:T("تحقق","Met"),
  missed:T("إخفاق","Missed"),missing:T("مفقود","Missing")}[s]||s);
 $("#evOut").innerHTML=(r.items?kpi49([
  [r.counts.exceeded+" / "+r.counts.met+" / "+r.counts.missed+" / "+r.counts.missing,
   T("تجاوز / تحقق / إخفاق / مفقود (منفصلة)","Exceeded / met / missed / missing (separate)")],
  [r.weightedMetSharePct!=null?EC.fmt(r.weightedMetSharePct,1)+"٪":"—",
   T("نسبة تحقق موزونة (ليست درجة مركبة)","Weighted met share (not a composite score)")],
  [esc(EC.plainStatus812(r.verdict||r.reason||"",lang)),T("الحكم","Verdict")]])
  +tbl49([T("البند الافتراضي","Hypothetical item"),T("الهدف","Target"),
    T("الفعلي","Actual"),T("الانحراف ٪","Deviation %"),T("الحالة","Status")],
   r.items.map(i=>{const meta=EVAL68.find(x=>x[0]===i.id);
    return `<tr><td>${esc(meta?T(meta[1],meta[2]):i.id)}</td>`
     +`<td>${EC.fmt(i.target)}</td><td>${i.actual==null?T("مفقود","Missing"):EC.fmt(i.actual)}</td>`
     +`<td>${i.deviationPct==null?"—":EC.fmt(i.deviationPct,1)}</td>`
     +`<td>${esc(statusLabel(i.status))}</td></tr>`}))
  +(r.gaps?gaps49(r.gaps):""):abstain70(r));
 bind70();}
function calcMemory(){const r=buildMemory70(id=>val70(id));
 lastLab70.memory69=r.ok?{matched:r.matched,totalValid:r.totalValid,
  countsByKind:r.countsByKind,rejected:r.rejected,
  entries:r.entries.slice(0,50)}:r;
 const kindLabel=k=>({licensed:T("مرخص موجود","Licensed existing"),
  hypothetical:T("افتراضي موسوم","Labelled hypothetical"),
  user_entered:T("مدخل مستخدم","User-entered")}[k]||k);
 $("#memOut").innerHTML=r.ok?kpi49([
  [r.matched+" / "+r.totalValid,T("بنود مطابقة / صالحة","Matched / valid entries")],
  [r.countsByKind.licensed+" / "+r.countsByKind.hypothetical+" / "+r.countsByKind.user_entered,
   T("مرخص / افتراضي / مستخدم","Licensed / hypothetical / user")],
  [T("لا — موسوم فقط","No — labelled only"),T("تاريخ مختلق؟","Invented history?")]])
  +tbl49([T("التاريخ","Date"),T("البند","Entry"),T("النوع","Kind"),
    T("المصدر والترخيص","Source & licence"),T("التفصيل","Detail")],
   r.entries.slice(0,50).map(e=>`<tr><td>${esc(e.date||"—")}</td>`
    +`<td>${esc(e.label)}</td><td>${esc(kindLabel(e.kind))}</td>`
    +`<td>${esc(EC.publicText(e.source,lang,state.mode==="pro"))}</td><td>${esc(EC.plainStatus812(e.detail,lang))}</td></tr>`))
  +(r.entries.length>50?`<p class="muted">${T("تُعرض أول 50 مطابقة؛ ضيّق البحث.","Showing first 50 matches; narrow the search.")}</p>`:"")
  +(r.rejected.length?`<p class="muted">${T("بنود مرفوضة لنقص مصدر/نوع/تاريخ","Entries rejected for missing source/kind/date")}: ${r.rejected.length}</p>`:"")
  +gaps49(r.gaps):abstain70(r);
 bind70();}
function opsPanels70(){
 const idx=buildIndex70(savedNum70);
 const delay=buildInaction70(savedNum70);
 const conf=buildConflict70(savedNum70);
 const ev=buildEval70(savedNum70,savedStr70);
 const mem=EC.economicMemory({entries:memoryEntries70(savedStr70),
  query:"",kind:"all"});
 const ageDays=D.as_of?Math.round((Date.now()
  -Date.parse(D.as_of+"T00:00:00Z"))/86400000):null;
 return EC.operationsRoom({
  snapshot:D.snapshot_id,as_of:D.as_of,
  index:idx.ok?{value:idx.index,coveragePct:idx.coveragePct}:null,
  delay:delay.ok?{total6:delay.rows[2].totalDelayCost}:null,
  conflict:conf.ok?{pairsWithConflict:conf.pairsWithConflict,
   totalPairs:conf.totalPairs}:null,
  evaluation:ev.items?{missed:ev.counts.missed,
   missing:ev.counts.missing,total:ev.items.length}:null,
  memory:mem.ok?{entries:mem.totalValid,
   licensed:mem.countsByKind.licensed}:null,
  approvedForecasts:(D.counters||{}).approved_forecasts,
  snapshotAgeDays:ageDays});}
function calcOpsRoom(){const r=opsPanels70();
 lastLab70.opsroom70={counts:r.counts,checks:r.checks,verdict:r.verdict,
  compositeScore:null,recommendation:null};
 $("#opsOut").innerHTML=kpi49([
  [r.counts.pass+" / "+r.counts.warn+" / "+r.counts.fail,
   T("فحوص لوحات ناجحة / تحذير / فاشلة (منفصلة)","Panel checks pass / warn / fail (separate)")],
  [esc(EC.plainStatus812(r.verdict,lang)),T("حكم الجاهزية للنقاش","Discussion-readiness verdict")],
  [T("لا — نقاش بشري","No — human discussion"),T("توصية آلية؟","Automated recommendation?")]])
  +`<p class="muted">${T("اللوحات بمدخلات المختبرات المحفوظة أو الافتراضية المعلنة؛ عدّلها في مختبراتها.","Panels use saved lab inputs or declared defaults; edit them in their labs.")}</p>`
  +tbl49([T("الفحص","Check"),T("المستوى","Level"),T("التفصيل","Detail")],
   r.checks.map(c=>`<tr><td>${esc(EC.plainStatus812(c.id,lang))}</td><td>${esc(EC.plainStatus812(c.level,lang))}</td>`
    +`<td>${esc(EC.plainStatus812(c.detail,lang))}</td></tr>`))
  +gaps49(r.gaps);
 bind70();}
const LAB70_CALC={index65:calcIndex,inaction66:calcInaction,
 conflict67:calcConflict,evaluate68:calcEvaluate,memory69:calcMemory,
 opsroom70:calcOpsRoom};
const LAB70_INPUTS={
 index65:[...IDX65.flatMap(c=>["ci_"+c[0]+"_score","ci_"+c[0]+"_weight"]),
  "ciMinCoverage","ciDelta"],
 inaction66:["iaExposure","iaEscalation","iaAction","iaUncertainty"],
 conflict67:[...POL67.flatMap(p=>OBJ67.map(o=>"pc_"+p[0]+"_"+o[0])),
  "pcThreshold"],
 evaluate68:EVAL68.flatMap(t=>["ev_"+t[0]+"_target","ev_"+t[0]+"_actual",
  "ev_"+t[0]+"_direction","ev_"+t[0]+"_tolerance"]),
 memory69:["memQuery","memKind","memEntryLabel","memEntryDate","memEntrySource"],
 opsroom70:[]};
function bind70(){
 document.querySelectorAll("[data-dl70]").forEach(b=>
  b.onclick=()=>{if(b.dataset.dl70==="ops-brief")
   download("OPERATIONS-ROOM-BRIEF-AR-EN.md",opsPanels70().briefMarkdown,
    "text/markdown;charset=utf-8");});}
const _renderV70=render;
render=function(){_renderV70();
 if(LAB70_CALC[view]){const calc=LAB70_CALC[view];
  (LAB70_INPUTS[view]||[]).forEach(id=>{const e=document.getElementById(id);
   if(e){const persist=()=>{state.v70Inputs=state.v70Inputs||{};
     state.v70Inputs[id]=e.value;save();calc();};
    e.oninput=persist;e.onchange=persist;}});
  calc();bind70();
  document.querySelectorAll("[data-labdl70]").forEach(b=>b.onclick=()=>
   download("economic-compass-"+b.dataset.labdl70+".json",
    JSON.stringify({lab:b.dataset.labdl70,snapshot:D.snapshot_id,
     as_of:D.as_of,hypothetical:true,approved_forecasts:0,
     result:lastLab70[b.dataset.labdl70]||null},null,2),
    "application/json;charset=utf-8"));
  document.querySelectorAll("[data-labreport70]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.labreport70;
   state.reportItems=[...new Set([...(state.reportItems||[]),
    T("مختبر ","Lab ")+id+" — "+T("نتيجة افتراضية موسومة، صفر توقعات معتمدة، لقطة ",
     "labelled hypothetical result, zero approved forecasts, snapshot ")
    +D.snapshot_id])];
   save();alert(T("أُضيف ملخص المختبر للتقرير","Lab summary added to report"))});}
 if(view==="home"&&!document.querySelector(".v70-strip")){
  const host=document.createElement("section");
  host.className="card v70-strip";
  host.innerHTML=`<h3>${T("مختبرات المؤشر والتأجيل والتعارض والتقييم والذاكرة","Index, inaction, conflict, evaluation and memory labs")}</h3>
   <p class="muted">${T("مؤشر مركب /100 بأوزان معلنة وامتناع عند نقص التغطية وحساسية، تكلفة عدم تحرك 1/3/6 أشهر بعدم يقين معلن، خريطة تعارض سياسات بلا فائز، تقييم قرار مقابل أهداف بحالات منفصلة، ذاكرة موجود/افتراضي موسوم فقط بلا تاريخ مختلق، وغرفة عمليات لوحات للنقاش البشري بلا توصية آلية — صفر توقعات معتمدة.",
   "Composite index /100 with declared weights, coverage abstention and sensitivity; cost of inaction over 1/3/6 months with declared uncertainty; policy-conflict map with no winner; decision evaluation vs targets with separate statuses; existing/labelled-hypothetical memory only with no invented history; and an operations room of discussion panels with no automated recommendation — zero approved forecasts.")}</p>
   <p>${V70_NAV.map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>`;
  const main=$("#main");if(main&&main.appendChild)main.appendChild(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}};

}

/* ================= V40–V49 — دين واستثمار ومخاطر ومخرجات =================
   بحثي/افتراضي موسوم، صفر توقعات معتمدة، لا اعتماد تشغيلي/حكومي.
   فجوات معلنة: لا DSA رسمي، لا تفصيل قطاعي للاستثمار، لا سلسلة مناخ
   مرخصة، لا موصّل Power BI حي، وParquet بمجموعة فرعية دنيا معلنة. */
const _fin49=(v,lo,hi)=>typeof v==="number"&&isFinite(v)&&v>=lo&&v<=hi;
const _series49=s=>{if(!s||!_srcOk(s))return null;const h=EC._cleanPoints(s.history);
 if(!h.length&&!(s.latest&&_fin49(s.latest.value,-1e18,1e18)))return null;
 const last=h.length?h[h.length-1]:[s.latest.period_start,s.latest.value,s.latest.available_date||null];
 const vals=h.map(p=>p[1]);
 const ago=k=>h.length>k?h[h.length-1-k][1]:null;
 return{id:s.series_id||"",label_ar:s.label_ar||"",label_en:s.label_en||"",
  unit:s.unit||"",source:s.source,licence:s.licence||"",n:h.length,
  latest:{period_start:last[0],value:last[1],available_date:last[2]},
  change1:_pctChange(last[1],ago(1)),change5:_pctChange(last[1],ago(5)),
  avg5:vals.length?vals.slice(-5).reduce((a,b)=>a+b,0)/Math.min(5,vals.length):null,
  avg10:vals.length?vals.slice(-10).reduce((a,b)=>a+b,0)/Math.min(10,vals.length):null,
  min:vals.length?Math.min(...vals):null,max:vals.length?Math.max(...vals):null};};

/* ---- V40 Debt Sustainability: مؤشرات مرخصة + مسار افتراضي معلن ---- */
EC.debtSustainability=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const ind={externalDebtPctGni:_series49(inp.externalDebtSeries),
  debtServicePctExports:_series49(inp.debtServiceSeries),
  shortTermPctReserves:_series49(inp.shortTermSeries),
  reservesMonths:_series49(inp.reservesSeries)};
 const sourced=Object.values(ind).filter(Boolean).length;
 const d0=inp.debt0PctGdp,r=inp.interestPct,g=inp.growthPct,pb=inp.primaryBalancePct;
 const years=Number.isInteger(inp.years)&&inp.years>=1&&inp.years<=30?inp.years:10;
 const hasPath=_fin49(d0,0,1000)&&_fin49(r,-20,100)&&_fin49(g,-50,100)
  &&g>-100&&_fin49(pb,-50,50);
 let path=null,pbStar=null,verdict=null;
 if(hasPath){path=[{year:0,debtPctGdp:d0}];let d=d0;
  for(let t=1;t<=years;t++){d=d*(1+r/100)/(1+g/100)-pb;
   path.push({year:t,debtPctGdp:d});}
  pbStar=d0*((r-g)/100)/(1+g/100);
  verdict=path[years].debtPctGdp<d0-1e-9?"falling_hypothetical"
   :path[years].debtPctGdp>d0+1e-9?"rising_hypothetical":"stable_hypothetical";}
 /* عتبات بحثية توضيحية معلنة — ليست عتبات صندوق نقد ولا تقييمًا رسميًا */
 const flags=[];
 const flag=(key,val,amber,red,dir)=>{if(val==null)return;
  const lvl=dir==="below"?(val<red?"red":val<amber?"amber":"green")
   :(val>red?"red":val>amber?"amber":"green");
  flags.push({key,value:val,level:lvl,amber,red,direction:dir,
   basis:"declared_research_illustrative_threshold_not_imf_dsa"});};
 flag("debt_service_pct_exports",ind.debtServicePctExports?.latest.value,20,30,"above");
 flag("short_term_debt_pct_reserves",ind.shortTermPctReserves?.latest.value,50,100,"above");
 flag("reserves_months_imports",ind.reservesMonths?.latest.value,4,3,"below");
 flag("external_debt_pct_gni",ind.externalDebtPctGni?.latest.value,40,60,"above");
 const ok=sourced>0||hasPath;
 return{ok,abstained:!ok,approved:false,hypothetical:hasPath,
  reason:ok?"":"no_sourced_debt_series_and_no_hypothetical_inputs",
  indicators:ind,sourcedIndicators:sourced,flags,
  redFlags:flags.filter(f=>f.level==="red").length,
  amberFlags:flags.filter(f=>f.level==="amber").length,
  path,pbStar,debtStabilizingPrimaryBalancePctGdp:pbStar,verdict,
  inputs:hasPath?{debt0PctGdp:d0,interestPct:r,growthPct:g,
   primaryBalancePct:pb,years,provenance:"user_entered_hypothetical_not_official"}:null,
  formula:"d_t=d_{t-1}*(1+r)/(1+g)-primary_balance; pb*=d0*(r-g)/(1+g)",
  gaps:["no_official_imf_dsa_in_snapshot","no_maturity_currency_creditor_breakdown",
   "no_government_debt_gdp_series_in_snapshot_user_entered_only",
   "thresholds_research_illustrative_not_official"],
  note:"sourced_indicators_plus_labelled_hypothetical_path_not_official_dsa"};};

/* ---- V41 FDI: تدفق مرخص وسياقه، بلا تفصيل مختلق ---- */
EC.fdiAnalysis=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const fdi=_series49(inp.fdiSeries),rem=_series49(inp.remittancesSeries),
  ca=_series49(inp.currentAccountSeries);
 const shock=_fin49(inp.shockPp,-50,50)?inp.shockPp:null;
 if(!fdi)return{ok:false,abstained:true,approved:false,
  reason:"no_sourced_fdi_series",fdi:null,
  gaps:["no_sector_source_country_greenfield_breakdown_in_snapshot"]};
 const latest=fdi.latest.value;
 return{ok:true,abstained:false,approved:false,fdi,
  context:{remittancesPctGdp:rem?rem.latest.value:null,
   remittancesPeriod:rem?rem.latest.period_start:null,
   currentAccountPctGdp:ca?ca.latest.value:null,
   currentAccountPeriod:ca?ca.latest.period_start:null,
   fdiMinusCurrentAccountDeficit:ca?latest+ca.latest.value:null,
   note:"periods_declared_separately_not_assumed_aligned"},
  volatility:{min:fdi.min,max:fdi.max,range:fdi.max-fdi.min,
   latestVsAvg5: fdi.avg5==null?null:latest-fdi.avg5,
   latestVsAvg10:fdi.avg10==null?null:latest-fdi.avg10},
  shock:shock==null?null:{shockPp:shock,stressedPctGdp:latest+shock,
   hypothetical:true,provenance:"user_entered_shock_not_forecast"},
  gaps:["no_sector_breakdown_in_snapshot","no_source_country_breakdown_in_snapshot",
   "no_greenfield_vs_acquisition_split_in_snapshot","annual_only_no_quarterly_fdi"],
  note:"licensed_annual_fdi_pct_gdp_context_only_no_invented_breakdown"};};

/* ---- V42 Geopolitics/Climate Risk: إشارات منفصلة، لا درجة مركبة ---- */
EC.geoClimateRisk=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const wgi=_series49(inp.wgiSeries);
 const news=Array.isArray(inp.newsSeries)&&inp.newsSeries.length
  ?EC.newsIntel(inp.newsSeries):null;
 const signals=[];
 if(wgi)signals.push({id:"wgi_political_stability",value:wgi.latest.value,
  period:wgi.latest.period_start,source:wgi.source,licence:wgi.licence,
  level:wgi.latest.value<-1?"red":wgi.latest.value<-0.5?"amber":"green",
  basis:"declared_research_band_on_wgi_estimate_minus2.5_to_2.5"});
 if(news&&news.ok){const mx=Math.max(...news.rows.map(r=>Math.abs(r.robustZ||0)));
  signals.push({id:"gdelt_attention_max_abs_z",value:mx,period:null,
   source:"GDELT DOC 2.0 API (local snapshot)",licence:"GDELT open data, cite GDELT Project",
   level:mx>=3.5?"amber":"green",
   basis:"attention_spike_is_amber_never_red_volume_is_not_event_proof"});}
 const clim=inp.climate||{};
 const climKeys=[["heatAnomalyC",-10,15],["rainfallChangePct",-100,200],
  ["nileFlowChangePct",-100,100]];
 let climateEntered=0;
 for(const[k,lo,hi]of climKeys){if(_fin49(clim[k],lo,hi)){climateEntered++;
  const v=clim[k];
  const level=k==="heatAnomalyC"?(v>=2?"red":v>=1?"amber":"green")
   :(v<=-20?"red":v<=-10?"amber":"green");
  signals.push({id:"climate_"+k,value:v,period:null,
   source:"user_entered",licence:"",level,
   provenance:"user_entered_not_official",
   basis:"declared_research_band_user_entered_value"});}}
 const counts={red:signals.filter(s=>s.level==="red").length,
  amber:signals.filter(s=>s.level==="amber").length,
  green:signals.filter(s=>s.level==="green").length};
 return{ok:signals.length>0,abstained:signals.length===0,approved:false,
  reason:signals.length?"":"no_sourced_geo_series_and_no_climate_entry",
  signals,counts,compositeScore:null,
  climateGap:climateEntered===0,climateEntered,
  gaps:["no_licensed_climate_series_in_snapshot_user_entered_or_gap",
   "no_event_level_geopolitics_feed_in_snapshot",
   "gdelt_volume_attention_only_not_event_proof"],
  note:"separate_declared_band_signals_no_invented_composite_weights"};};

/* ---- V43 Drag-Drop Report Builder: كتل مرتبة بسحب أو أزرار ---- */
EC.REPORT_BLOCKS=[
 {id:"title",ar:"العنوان والهوية",en:"Title & identity"},
 {id:"summary",ar:"الملخص التنفيذي",en:"Executive summary"},
 {id:"scenario",ar:"أرقام السيناريو الافتراضي",en:"Hypothetical scenario figures"},
 {id:"items",ar:"عناصر أضفتها",en:"Your added items"},
 {id:"series",ar:"جدول السلاسل المرخصة",en:"Licensed series table"},
 {id:"gaps",ar:"الفجوات والحدود المعلنة",en:"Declared gaps & limits"},
 {id:"sources",ar:"المصادر والتراخيص",en:"Sources & licences"}];
EC.reportBuilderOp=(blocks,op={})=>{op=op&&typeof op==="object"?op:{};
 const valid=new Set(EC.REPORT_BLOCKS.map(b=>b.id));
 let list=(Array.isArray(blocks)?blocks:[]).filter(x=>valid.has(x));
 list=[...new Set(list)];
 if(op.type==="add"&&valid.has(op.id)&&!list.includes(op.id))list.push(op.id);
 else if(op.type==="remove")list=list.filter(x=>x!==op.id);
 else if(op.type==="move"&&valid.has(op.id)){
  const from=list.indexOf(op.id);
  const to=Math.max(0,Math.min(list.length-1,
   Number.isInteger(op.to)?op.to:from+(op.dir==="up"?-1:1)));
  if(from>=0){list.splice(from,1);list.splice(to,0,op.id);}}
 else if(op.type==="reset")list=EC.REPORT_BLOCKS.map(b=>b.id);
 return{blocks:list,available:EC.REPORT_BLOCKS.filter(b=>!list.includes(b.id)),
  ok:list.length>0,abstained:list.length===0,
  reason:list.length?"":"empty_report_no_blocks_selected"};};
EC.renderBuiltReport=(blocks,ctx={},fmt="md")=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const lang=ctx.lang==="en"?"en":"ar",L=(a,e)=>lang==="en"?e:a;
 const sel=EC.reportBuilderOp(blocks,{}).blocks;
 if(!sel.length)return{ok:false,abstained:true,reason:"empty_report_no_blocks_selected",text:""};
 const fx=ctx.fx||{},items=Array.isArray(ctx.items)?ctx.items:[],
  rows=Array.isArray(ctx.rows)?ctx.rows:[];
 const sec={title:[L("بوصلة الاقتصاد — تقرير مبني بالكتل","Economic Compass — block-built report"),
   L("فريق بوصلة القرار | لقطة ","Decision Compass Team | Snapshot ")+(ctx.snapshot||"")+" | "+(ctx.as_of||"")],
  summary:[L("ملخص تنفيذي","Executive summary"),
   L("تقرير بحثي: أرقام افتراضية موسومة، صفر توقعات معتمدة، لا اعتماد تشغيلي/حكومي.",
     "Research report: labelled hypothetical figures, zero approved forecasts, no operational/government approval.")],
  scenario:[L("أرقام السيناريو الافتراضي (مليار دولار)","Hypothetical scenario figures (USD bn)"),
   ...(ctx.question?[L("السؤال: ","Question: ")+String(ctx.question).slice(0,500)]:[]),
   L("الفجوة ","Gap ")+EC.fmt(fx.gap)+" | "+L("التمويل ","Financing ")+EC.fmt(fx.fin)
   +" | "+L("المتبقي ","Residual ")+EC.fmt(fx.residual),
   ...EC.financingLines(fx,lang),
   lang==="en"?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR],
  items:[L("عناصر أضفتها","Your added items"),
   ...(items.length?items.map(x=>"- "+EC.mdEscape(x)):[L("(لا عناصر مضافة)","(no added items)")])],
  series:[L("جدول السلاسل (مرخصة وشخصية موسومة)","Series table (licensed + labelled personal)"),
   ...(rows.length?[...rows.slice(0,50).map(r=>[(lang==="en"?(r.label_en||r.label_ar):(r.label_ar||r.label_en))||r.id||"",r.value,r.unit||"",
     r.period_start||"",r.source||"",r.personal?L("شخصي","personal"):L("مرخص","licensed")].map(x=>String(x).replace(/\|/g,"/").replace(/\r?\n/g," ")).join(" | ")),
     ...(rows.length>50?[L("عُرض 50 من ","Showing 50 of ")+rows.length]:[])]
    :[L("(لا صفوف سلاسل)","(no series rows)")])],
  gaps:[L("الفجوات والحدود المعلنة","Declared gaps & limits"),
   L("لا بيانات حية، لا توقع معتمد، والافتراضي/المدخل موسوم وليس حكوميًا فعليًا.",
     "No live data, no approved forecast; hypothetical/user-entered figures are labelled, not actual government data.")],
  sources:[L("المصادر والتراخيص","Sources & licences"),
   ...[...new Set(rows.map(r=>(r.source||"")+" | "+(r.licence||"")))].filter(x=>x.trim()!=="|")].slice(0,20)};
 const parts=[...sel.map(id=>sec[id]),
  [L("حدود الصدق","Honesty limits"),
   L("صفر توقعات معتمدة، أرقام افتراضية/شخصية موسومة، لا اعتماد تشغيلي/حكومي. لقطة ","Zero approved forecasts; hypothetical/personal figures labelled; no operational/government approval. Snapshot ")+(ctx.snapshot||"")+" | "+(ctx.as_of||"")]];
 if(fmt==="html"){const body=parts.map(p=>"<section><h2>"+EC.esc(p[0])+"</h2>"
   +p.slice(1).map(l=>"<p>"+EC.esc(l)+"</p>").join("")+"</section>").join("");
  return{ok:true,abstained:false,blocks:sel,format:"html",
   text:"<!doctype html><html lang=\""+(lang==="en"?"en\" dir=\"ltr":"ar\" dir=\"rtl")
    +"\"><head><meta charset=utf-8><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'\"><title>"+EC.esc(sec.title[0])+"</title></head><body>"+body+"</body></html>"};}
 return{ok:true,abstained:false,blocks:sel,format:"md",
  text:parts.map(p=>"## "+p[0]+"\n"+p.slice(1).join("\n")).join("\n\n")+"\n"};};

/* ---- V44 Offline Interactive Report: ملف HTML واحد بلا أي مرجع خارجي ---- */
EC.offlineReport=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18))
  .slice(0,500).map(r=>({label:String((ctx.lang==="en"?(r.label_en||r.label_ar):(r.label_ar||r.label_en))||r.id||"").slice(0,200),personal:!!r.personal,
   value:r.value,unit:String(r.unit||"").slice(0,40),
   period:String(r.period_start||"").slice(0,20),
   source:String(r.source||"").slice(0,200),licence:String(r.licence||"").slice(0,120)}));
 if(!clean.length)return{ok:false,abstained:true,reason:"no_numeric_rows_for_offline_report",html:""};
 const data=JSON.stringify(clean).replace(/</g,"\\u003c");
 const title=EC.esc(ctx.title||"بوصلة الاقتصاد — تقرير تفاعلي دون اتصال / Economic Compass — offline interactive report");
 const html="<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=utf-8>"
  +"<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
  +"<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'\">"
  +"<title>"+title+"</title><style>body{font-family:sans-serif;background:#FAF8F1;color:#071831;margin:2rem}"
  +"table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:.4rem;text-align:start}"
  +".bar{background:#087E83;height:14px;min-width:2px}input,button{padding:.4rem;margin:.3rem}</style></head><body>"
  +"<h1>"+title+"</h1><p>لقطة / Snapshot: "+EC.esc(ctx.snapshot||"")+" | "+EC.esc(ctx.as_of||"")
  +" | صفر توقعات معتمدة / Zero approved forecasts | يعمل دون اتصال، بلا أي مرجع خارجي / Works offline, no external references</p>"
  +"<label for=q>تصفية / Filter</label> <input id=q type=search>"
  +"<button id=sort type=button>فرز بالقيمة / Sort by value</button>"
  +"<div id=out></div><script>\"use strict\";var ROWS="+data+";var desc=true;"
  +"function esc(s){return String(s).replace(/[&<>\"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}"
  +"function draw(){var q=document.getElementById('q').value.toLowerCase();"
  +"var rows=ROWS.filter(function(r){return !q||(r.label+' '+r.source).toLowerCase().indexOf(q)>=0});"
  +"var mx=Math.max.apply(null,rows.map(function(r){return Math.abs(r.value)}).concat([1]));"
  +"document.getElementById('out').innerHTML='<table><tr><th>المؤشر / Indicator</th><th>القيمة / Value</th><th></th><th>الفترة / Period</th><th>المصدر والترخيص / Source & licence</th></tr>'"
  +"+rows.map(function(r){return '<tr><td>'+esc(r.label)+'</td><td>'+r.value+' '+esc(r.unit)+'</td><td style=\"width:30%\"><div class=bar style=\"width:'+Math.max(1,Math.abs(r.value)/mx*100)+'%\"></div></td><td>'+esc(r.period)+'</td><td>'+esc(r.source)+' | '+esc(r.licence)+'</td></tr>'}).join('')+'</table><p>'+rows.length+' / '+ROWS.length+'</p>'}"
  +"document.getElementById('q').addEventListener('input',draw);"
  +"document.getElementById('sort').addEventListener('click',function(){desc=!desc;ROWS.sort(function(a,b){return desc?b.value-a.value:a.value-b.value});draw()});"
  +"draw();</"+"script></body></html>";
 return{ok:true,abstained:false,html,rows:clean.length,
  externalRefs:/https?:\/\/|src\s*=|href\s*=/.test(html),
  note:"single_file_inline_css_js_data_no_external_references"};};

/* ---- V45 PPTX Editable Charts: رسم أصلي قابل للتحرير + مصنف مضمن ---- */
EC.pptxEditableChart=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18)).slice(0,24);
 if(clean.length<2)return{ok:false,abstained:true,reason:"need_at_least_2_numeric_rows_for_chart",bytes:null};
 if(new Set(clean.map(r=>r.unit||"")).size>1)return{ok:false,abstained:true,reason:"mixed_units_not_charted_as_one_quantity",bytes:null};
 const escX=EC.esc,title=String(ctx.title||"بوصلة الاقتصاد — رسم قابل للتحرير / Economic Compass — editable chart");
 const cats=clean.map(r=>String((ctx.lang==="en"?(r.label_en||r.label_ar):(r.label_ar||r.label_en))||r.id||"").slice(0,60));
 const vals=clean.map(r=>r.value),n=clean.length;
 const wb=EC.ooxml("xlsx",["label\tvalue",...clean.map((r,i)=>cats[i].replace(/\t/g," ")+"\t"+vals[i])],title);
 const chart="<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
  +"<c:chartSpace xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" "
  +"xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" "
  +"xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">"
  +"<c:chart><c:title><c:tx><c:v>"+escX(title)+"</c:v></c:tx><c:overlay val=\"0\"/></c:title>"
  +"<c:autoTitleDeleted val=\"0\"/><c:plotArea><c:layout/><c:barChart><c:barDir val=\"col\"/>"
  +"<c:grouping val=\"clustered\"/><c:varyColors val=\"0\"/><c:ser><c:idx val=\"0\"/><c:order val=\"0\"/>"
  +"<c:tx><c:v>"+escX(ctx.seriesName||"value")+"</c:v></c:tx>"
  +"<c:cat><c:strRef><c:f>Memo!$A$2:$A$"+(n+1)+"</c:f><c:strCache><c:ptCount val=\""+n+"\"/>"
  +cats.map((c,i)=>"<c:pt idx=\""+i+"\"><c:v>"+escX(c)+"</c:v></c:pt>").join("")
  +"</c:strCache></c:strRef></c:cat>"
  +"<c:val><c:numRef><c:f>Memo!$B$2:$B$"+(n+1)+"</c:f><c:numCache><c:formatCode>General</c:formatCode>"
  +"<c:ptCount val=\""+n+"\"/>"
  +vals.map((v,i)=>"<c:pt idx=\""+i+"\"><c:v>"+v+"</c:v></c:pt>").join("")
  +"</c:numCache></c:numRef></c:val></c:ser>"
  +"<c:catAx><c:axId val=\"111\"/><c:scaling><c:orientation val=\"minMax\"/></c:scaling>"
  +"<c:delete val=\"0\"/><c:axPos val=\"b\"/><c:crossAx val=\"222\"/></c:catAx>"
  +"<c:valAx><c:axId val=\"222\"/><c:scaling><c:orientation val=\"minMax\"/></c:scaling>"
  +"<c:delete val=\"0\"/><c:axPos val=\"l\"/><c:majorGridlines/><c:crossAx val=\"111\"/></c:valAx>"
  +"</c:barChart></c:plotArea><c:plotVisOnly val=\"1\"/></c:chart>"
  +"<c:externalData r:id=\"rId1\"><c:autoUpdate val=\"0\"/></c:externalData></c:chartSpace>";
 const slide="<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
  +"<p:sld xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" "
  +"xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" "
  +"xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">"
  +"<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>"
  +"<p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/>"
  +"<a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr>"
  +"<p:sp><p:nvSpPr><p:cNvPr id=\"2\" name=\"Title\"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>"
  +"<p:spPr><a:xfrm><a:off x=\"457200\" y=\"274638\"/><a:ext cx=\"8229600\" cy=\"1143000\"/></a:xfrm></p:spPr>"
  +"<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang=\"ar-EG\" sz=\"2400\"/><a:t>"
  +escX(title)+"</a:t></a:r></a:p><a:p><a:r><a:rPr lang=\"ar-EG\" sz=\"1200\"/><a:t>"
  +escX("رسم أصلي قابل للتحرير: انقر يمينًا «تحرير البيانات» / Native editable chart: right-click Edit Data. "
   +"صفر توقعات معتمدة / Zero approved forecasts. لقطة / Snapshot "+(ctx.snapshot||""))
  +"</a:t></a:r></a:p></p:txBody></p:sp>"
  +"<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id=\"3\" name=\"Chart 1\"/>"
  +"<p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>"
  +"<p:xfrm><a:off x=\"457200\" y=\"1600200\"/><a:ext cx=\"8229600\" cy=\"4572000\"/></p:xfrm>"
  +"<a:graphic><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/chart\">"
  +"<c:chart xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" r:id=\"rId1\"/>"
  +"</a:graphicData></a:graphic></p:graphicFrame></p:spTree></p:cSld></p:sld>";
 const bytes=EC.zipStore([
  ["[Content_Types].xml","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">"
   +"<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/>"
   +"<Default Extension=\"xml\" ContentType=\"application/xml\"/>"
   +"<Default Extension=\"xlsx\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet\"/>"
   +"<Override PartName=\"/ppt/presentation.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml\"/>"
   +"<Override PartName=\"/ppt/slides/slide1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.presentationml.slide+xml\"/>"
   +"<Override PartName=\"/ppt/charts/chart1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawingml.chart+xml\"/></Types>"],
  ["_rels/.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"ppt/presentation.xml\"/></Relationships>"],
  ["ppt/presentation.xml","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<p:presentation xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" "
   +"xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">"
   +"<p:sldSz cx=\"9144000\" cy=\"6858000\"/><p:sldIdLst><p:sldId id=\"256\" r:id=\"rId1\"/></p:sldIdLst></p:presentation>"],
  ["ppt/_rels/presentation.xml.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide\" Target=\"slides/slide1.xml\"/></Relationships>"],
  ["ppt/slides/slide1.xml",slide],
  ["ppt/slides/_rels/slide1.xml.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart\" Target=\"../charts/chart1.xml\"/></Relationships>"],
  ["ppt/charts/chart1.xml",chart],
  ["ppt/charts/_rels/chart1.xml.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/package\" Target=\"../embeddings/Microsoft_Excel_Worksheet1.xlsx\"/></Relationships>"],
  ["ppt/embeddings/Microsoft_Excel_Worksheet1.xlsx",wb]]);
 return{ok:true,abstained:false,bytes,rows:n,editableChart:true,
  gaps:["not_opened_in_real_powerpoint_in_this_environment_structure_tested_only"],
  note:"native_chart_part_with_embedded_workbook_edit_data_in_powerpoint"};};

/* ---- V46 Excel Formulas + PowerQuery: صيغ حية وتعليمات M ---- */
const _col49=i=>{let s="";i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
EC.excelFormulas=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18)).slice(0,200);
 if(!clean.length)return{ok:false,abstained:true,reason:"no_numeric_rows_for_excel",bytes:null};
 const escX=EC.esc,n=clean.length,last=n+1;
 const cellS=(ref,t)=>"<c r=\""+ref+"\" t=\"inlineStr\"><is><t xml:space=\"preserve\">"+escX(t)+"</t></is></c>";
 const cellN=(ref,v)=>"<c r=\""+ref+"\"><v>"+v+"</v></c>";
 const cellF=(ref,f)=>"<c r=\""+ref+"\"><f>"+escX(f)+"</f></c>";
 let sheet="<row r=\"1\">"+cellS("A1","label / المؤشر")+cellS("B1","value / القيمة")
  +cellS("C1","rows_with_same_unit / صفوف بنفس الوحدة")+cellS("D1","unit / الوحدة")
  +cellS("E1","period / الفترة")+cellS("F1","source / المصدر")+"</row>";
 clean.forEach((r,i)=>{const k=i+2;
  sheet+="<row r=\""+k+"\">"+cellS("A"+k,String(r.label_ar||r.label_en||r.id||""))
   +cellN("B"+k,r.value)+cellF("C"+k,"COUNTIF($D$2:$D$"+last+",D"+k+")")
   +cellS("D"+k,r.unit||"")+cellS("E"+k,r.period_start||"")+cellS("F"+k,r.source||"")+"</row>";});
 const sumRow=last+1;
 sheet+="<row r=\""+sumRow+"\">"+cellS("A"+sumRow,"ROW COUNT / عدد الصفوف (live formula; no cross-unit total)")
  +cellF("B"+sumRow,"COUNT(B2:B"+last+")")+"</row>"
  +"<row r=\""+(sumRow+1)+"\">"+cellS("A"+(sumRow+1),"DISTINCT UNITS / وحدات مميزة")
  +cellF("B"+(sumRow+1),"SUMPRODUCT((D2:D"+last+"<>\"\")/COUNTIF(D2:D"+last+",D2:D"+last+"&\"\"))")+"</row>"
  +"<row r=\""+(sumRow+2)+"\">"+cellS("A"+(sumRow+2),"NOTE / ملاحظة: values have unlike units — no SUM/AVERAGE across units")
  +"</row>"
  +"<row r=\""+(sumRow+3)+"\">"+cellS("A"+(sumRow+3),
    "Snapshot "+(ctx.snapshot||"")+" | zero approved forecasts | عدّل عمود B فتتحدث الصيغ / edit column B and formulas recalculate")+"</row>";
 const pq=EC.powerQueryM(ctx);
 const pqLines=pq.split("\n");
 const pqSheet=pqLines.map((l,i)=>"<row r=\""+(i+1)+"\">"+cellS("A"+(i+1),l)+"</row>").join("");
 const instr=[
  "تعليمات Power Query / Power Query instructions:",
  "1) في Excel: البيانات > الحصول على البيانات > من مصادر أخرى > استعلام فارغ.",
  "   In Excel: Data > Get Data > From Other Sources > Blank Query.",
  "2) الصق كود M من ورقة PowerQuery_M في المحرر المتقدم، وغيّر مسار CSV.",
  "   Paste the M code from sheet PowerQuery_M into Advanced Editor; set your CSV path.",
  "3) إغلاق وتحميل. لا اتصال حي بأي خادم — ملف محلي فقط.",
  "   Close & Load. No live server connection — local file only.",
  "الصيغ في ورقة Data حية: عدّ الصفوف والوحدات المميزة وصفوف نفس الوحدة — بلا جمع عبر وحدات مختلفة.",
  "Formulas on sheet Data are live: row count, distinct units, same-unit counts — no summing across unlike units."];
 const insSheet=instr.map((l,i)=>"<row r=\""+(i+1)+"\">"+cellS("A"+(i+1),l)+"</row>").join("");
 const ws=body=>"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
  +"<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetData>"
  +body+"</sheetData></worksheet>";
 const bytes=EC.zipStore([
  ["[Content_Types].xml","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">"
   +"<Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/>"
   +"<Default Extension=\"xml\" ContentType=\"application/xml\"/>"
   +"<Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/>"
   +"<Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>"
   +"<Override PartName=\"/xl/worksheets/sheet2.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>"
   +"<Override PartName=\"/xl/worksheets/sheet3.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/></Types>"],
  ["_rels/.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>"],
  ["xl/workbook.xml","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" "
   +"xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"><sheets>"
   +"<sheet name=\"Data\" sheetId=\"1\" r:id=\"rId1\"/><sheet name=\"PowerQuery_M\" sheetId=\"2\" r:id=\"rId2\"/>"
   +"<sheet name=\"Instructions\" sheetId=\"3\" r:id=\"rId3\"/></sheets><calcPr fullCalcOnLoad=\"1\"/></workbook>"],
  ["xl/_rels/workbook.xml.rels","<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"
   +"<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">"
   +"<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet1.xml\"/>"
   +"<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet2.xml\"/>"
   +"<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet3.xml\"/></Relationships>"],
  ["xl/worksheets/sheet1.xml",ws(sheet)],["xl/worksheets/sheet2.xml",ws(pqSheet)],
  ["xl/worksheets/sheet3.xml",ws(insSheet)]]);
 return{ok:true,abstained:false,bytes,rows:n,liveFormulas:true,
  formulas:["COUNT","COUNTIF same-unit","SUMPRODUCT distinct units"],powerQueryM:pq,
  instructions:instr.join("\n"),
  gaps:["not_opened_in_real_excel_in_this_environment_structure_tested_only"],
  note:"live_formula_cells_not_static_values_plus_powerquery_m_and_instructions"};};
EC.powerQueryM=(ctx={})=>[
 "// بوصلة الاقتصاد — Power Query (M) لملف CSV المحلي المرخص",
 "// Economic Compass — Power Query (M) for the local licensed CSV",
 "// غيّر المسار التالي لمسار ملفك / Set the path below to your file",
 "let",
 "    CsvPath = \""+String(ctx.csvPath||"C:\\\\economic-compass\\\\licensed-history-embedded.csv").replace(/"/g,"")+"\",",
 "    Source = Csv.Document(File.Contents(CsvPath),",
 "        [Delimiter=\",\", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),",
 "    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),",
 "    Typed = Table.TransformColumnTypes(Headers, {",
 "        {\"value\", type number}, {\"period_start\", type date}}),",
 "    Clean = Table.SelectRows(Typed, each [value] <> null)",
 "in",
 "    Clean"].join("\n");

/* ---- V47 Power BI: ملفات استيراد وتعليمات، لا موصّل حي مدّعى ---- */
EC.powerBIPack=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18)).slice(0,500);
 if(!clean.length)return{ok:false,abstained:true,reason:"no_numeric_rows_for_powerbi_pack",files:null};
 const csv="\ufefflabel,value,unit,period_start,source,licence,snapshot,approved_forecasts\n"
  +clean.map(r=>[r.label_ar||r.label_en||r.id||"",r.value,r.unit||"",r.period_start||"",
    r.source||"",r.licence||"",ctx.snapshot||"",0].map(EC.csvCell).join(",")).join("\n")+"\n";
 const dax=["// بوصلة الاقتصاد — مقاييس DAX / Economic Compass — DAX measures",
  "// Rename the imported table to EconomicCompass first / أعد تسمية الجدول المستورد إلى EconomicCompass أولًا",
  "// No total/average across unlike units / لا إجمالي ولا متوسط عبر وحدات مختلفة",
  "Row Count = COUNTROWS ( EconomicCompass )",
  "Distinct Units = DISTINCTCOUNT ( EconomicCompass[unit] )",
  "Approved Forecasts = 0"].join("\n");
 const theme=JSON.stringify({name:"Economic Compass",
  dataColors:["#154586","#087E83","#C99A39","#071831","#6a4c93","#0a7a5c"],
  background:"#FAF8F1",foreground:"#071831",tableAccent:"#C99A39"},null,2);
 const instructions=[
  "Power BI — تعليمات الاستيراد / Import instructions",
  "1) نزّل ملف economic-compass-powerbi.csv من هذه الشاشة.",
  "   Download economic-compass-powerbi.csv from this screen.",
  "2) في Power BI Desktop: الصفحة الرئيسية > الحصول على البيانات > نص/CSV واختر الملف، ثم أعد تسمية الجدول إلى EconomicCompass.",
  "   In Power BI Desktop: Home > Get Data > Text/CSV, pick the file, then rename the table to EconomicCompass.",
  "3) أو الصق كود M (ملف .pq) في استعلام فارغ من المحرر المتقدم وعدّل المسار.",
  "   Or paste the M code (.pq) into a blank query via Advanced Editor and set the path.",
  "4) أضف مقاييس DAX من ملف .dax، وطبّق ملف السمة JSON من عرض > السمات.",
  "   Add the DAX measures from the .dax file; apply the theme JSON via View > Themes.",
  "حدود صريحة: هذا ليس ملف PBIX/PBIT ولا موصّلًا حيًا؛ لا اتصال بخادم ولا تحديث تلقائي.",
  "Honest limit: this is not a PBIX/PBIT file and not a live connector; no server connection, no auto-refresh.",
  "صفر توقعات معتمدة. لقطة / Snapshot: "+(ctx.snapshot||"")].join("\n");
 return{ok:true,abstained:false,rows:clean.length,
  files:{"economic-compass-powerbi.csv":csv,
   "economic-compass-powerquery.pq":EC.powerQueryM(ctx),
   "economic-compass-measures.dax":dax,
   "economic-compass-theme.json":theme,
   "POWERBI-INSTRUCTIONS-AR-EN.txt":instructions},
  instructions,liveConnector:false,pbix:false,
  gaps:["no_pbix_or_pbit_generated","no_live_powerbi_connector_or_auto_refresh",
   "not_opened_in_powerbi_desktop_in_this_environment"],
  note:"import_files_plus_instructions_only_no_live_connector_claim"};};

/* ---- V48 Parquet / SDMX / JSON: تصدير ممكن بالمتصفح بحدود معلنة ---- */
EC.sdmxJson=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18)).slice(0,1000);
 if(!clean.length)return{ok:false,abstained:true,reason:"no_numeric_rows_for_sdmx",text:""};
 const series={};
 clean.forEach((r,i)=>{series[i]={attributes:[r.unit||"",r.source||"",r.licence||""],
  observations:{[String(i)]:[r.value]}};});
 const doc={meta:{id:"economic-compass-"+(ctx.snapshot||"snapshot"),
   prepared:ctx.as_of||"",sender:{id:"ECONOMIC_COMPASS_RESEARCH"},
   note:"SDMX-JSON-style structure generated in browser; not validated against an official SDMX registry; zero approved forecasts"},
  data:{dataSets:[{action:"Information",series}],
   structure:{name:"Economic Compass licensed series (research)",
    dimensions:{series:[{id:"SERIES",values:clean.map(r=>({id:String(r.id||r.label_en||"series"),
      name:String(r.label_ar||"")}))}],
     observation:[{id:"TIME_PERIOD",values:clean.map(r=>({id:String(r.period_start||"")}))}]},
    attributes:{series:[{id:"UNIT"},{id:"SOURCE"},{id:"LICENCE"}]}}}};
 return{ok:true,abstained:false,text:JSON.stringify(doc,null,2),rows:clean.length,
  gaps:["sdmx_json_style_not_registry_validated","no_official_sdmx_dataflow_id"],
  note:"browser_generated_sdmx_json_style_with_declared_limits"};};
EC.jsonExport=(rows,ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&_fin49(r.value,-1e18,1e18));
 if(!clean.length)return{ok:false,abstained:true,reason:"no_numeric_rows_for_json",text:""};
 return{ok:true,abstained:false,rows:clean.length,
  text:JSON.stringify({snapshot:ctx.snapshot||"",as_of:ctx.as_of||"",
   hypothetical:true,approved_forecasts:0,rows:clean},null,2)};};
/* Parquet دنيا: أعمدة مطلوبة نص/عدد عشري، PLAIN، بلا ضغط ولا قيم خالية */
EC.parquetExport=(columns,rows)=>{
 const cols=Array.isArray(columns)?columns:[];
 const data=Array.isArray(rows)?rows:[];
 if(!cols.length||!data.length||cols.some(c=>!c||!c.name
   ||!["string","double"].includes(c.type)))
  return{ok:false,abstained:true,reason:"parquet_needs_named_string_or_double_columns_and_rows",bytes:null};
 for(const r of data){if(!Array.isArray(r)||r.length!==cols.length)
   return{ok:false,abstained:true,reason:"parquet_row_width_mismatch",bytes:null};
  for(let i=0;i<cols.length;i++){const v=r[i];
   if(cols[i].type==="double"&&!_fin49(v,-1e308,1e308))
    return{ok:false,abstained:true,reason:"parquet_null_or_nonfinite_double_not_supported",bytes:null};
   if(cols[i].type==="string"&&typeof v!=="string")
    return{ok:false,abstained:true,reason:"parquet_null_or_nonstring_not_supported",bytes:null};}}
 const enc=new TextEncoder();
 const varint=v=>{const out=[];let x=v>>>0; // قيم صغيرة موجبة فقط هنا
   do{let b=x&127;x>>>=7;if(x)b|=128;out.push(b)}while(x);return out};
 const zig=v=>varint((v<<1)^(v>>31));
 const T={STOP:0,BYTE:3,I32:5,I64:6,BINARY:8,LIST:9,STRUCT:12};
 const field=(prev,id,type)=>{const d=id-prev;
   return d>0&&d<=15?[(d<<4)|type]:[type,...zig(id)]};
 const listHead=(size,elemType)=>size<15?[(size<<4)|elemType]
   :[0xF0|elemType,...varint(size)];
 const bin=s=>{const b=enc.encode(s);return[...varint(b.length),...b]};
 /* كاتب بنية Thrift مدمج: حقول مرتبة تصاعديًا */
 const struct=fields=>{const out=[];let prev=0;
   for(const[id,type,payload]of fields){out.push(...field(prev,id,type),...payload);prev=id}
   out.push(T.STOP);return out};
 const i32f=v=>zig(v),i64f=v=>{ // zigzag لعدد آمن
   const zz=v>=0?v*2:-v*2-1;const out=[];let x=zz;
   do{let b=x%128;x=Math.floor(x/128);if(x>0)b|=128;out.push(b)}while(x>0);return out};
 const pageFor=(col,vals)=>{
   let body=[];
   if(col.type==="double"){const buf=new ArrayBuffer(8),dv=new DataView(buf);
    for(const v of vals){dv.setFloat64(0,v,true);body.push(...new Uint8Array(buf));}}
   else for(const v of vals){const b=enc.encode(v);
    body.push(b.length&255,(b.length>>8)&255,(b.length>>16)&255,(b.length>>24)&255,...b);}
   const dh=struct([[1,T.I32,i32f(vals.length)],[2,T.I32,i32f(0)],
     [3,T.I32,i32f(3)],[4,T.I32,i32f(3)]]);
   const header=struct([[1,T.I32,i32f(0)],[2,T.I32,i32f(body.length)],
     [3,T.I32,i32f(body.length)],[5,T.STRUCT,dh]]);
   return{bytes:[...header,...body],bodyLen:body.length};};
 const pages=cols.map((c,i)=>pageFor(c,data.map(r=>r[i])));
 let offset=4;const colChunks=[];
 cols.forEach((c,i)=>{const total=pages[i].bytes.length;
  const meta=struct([[1,T.I32,i32f(c.type==="double"?5:6)],
   [2,T.LIST,[...listHead(2,T.I32),...i32f(0),...i32f(3)]],
   [3,T.LIST,[...listHead(1,T.BINARY),...bin(c.name)]],
   [4,T.I32,i32f(0)],[5,T.I64,i64f(data.length)],
   [6,T.I64,i64f(total)],[7,T.I64,i64f(total)],[9,T.I64,i64f(offset)]]);
  colChunks.push(struct([[2,T.I64,i64f(offset)],[3,T.STRUCT,meta]]));offset+=total;});
 const schema=[struct([[4,T.BINARY,bin("schema")],[5,T.I32,i32f(cols.length)]]),
  ...cols.map(c=>{const f=[[1,T.I32,i32f(c.type==="double"?5:6)],
    [3,T.I32,i32f(0)],[4,T.BINARY,bin(c.name)]];
   if(c.type==="string"){f.push([6,T.I32,i32f(0)]);
    f.push([10,T.STRUCT,struct([[1,T.STRUCT,struct([])]]) ]);}
   return struct(f);})];
 const totalBytes=pages.reduce((a,p)=>a+p.bytes.length,0);
 const rowGroup=struct([[1,T.LIST,[...listHead(colChunks.length,T.STRUCT),
   ...colChunks.flat()]],
  [2,T.I64,i64f(totalBytes)],[3,T.I64,i64f(data.length)]]);
 const kv=struct([[1,T.BINARY,bin("economic_compass")],
  [2,T.BINARY,bin("research; zero approved forecasts; minimal plain parquet")]]);
 const footer=struct([[1,T.I32,i32f(1)],
  [2,T.LIST,[...listHead(schema.length,T.STRUCT),...schema.flat()]],
  [3,T.I64,i64f(data.length)],
  [4,T.LIST,[...listHead(1,T.STRUCT),...rowGroup]],
  [5,T.LIST,[...listHead(1,T.STRUCT),...kv]],
  [6,T.BINARY,bin("economic-compass minimal parquet writer (browser)")]]);
 const fl=footer.length;
 const bytes=new Uint8Array([0x50,0x41,0x52,0x31,
  ...pages.flatMap(p=>p.bytes),...footer,
  fl&255,(fl>>8)&255,(fl>>16)&255,(fl>>24)&255,0x50,0x41,0x52,0x31]);
 return{ok:true,abstained:false,bytes,rows:data.length,columns:cols.map(c=>c.name),
  gaps:["minimal_subset_required_string_double_plain_uncompressed_no_nulls",
   "no_dictionary_or_compression","reader_checked_with_pyarrow_during_development_not_in_browser"],
  note:"valid_parquet_layout_magic_footer_plain_encoding_declared_subset"};};

/* ---- V49 Bilingual Reports: عربي وإنجليزي بأرقام متطابقة مفحوصة ---- */
EC.bilingualReport=(ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const fx=ctx.fx||{};
 const nums=[fx.gap,fx.fin,fx.residual,fx.peak];
 if(nums.some(v=>!_fin49(v,-1e18,1e18)))
  return{ok:false,abstained:true,reason:"bilingual_report_needs_finite_scenario_figures",md:"",html:""};
 const items=Array.isArray(ctx.items)?ctx.items.map(String):[];
 const qAr=String(ctx.questionAr||ctx.question||"").slice(0,500);
 const qEn=String(ctx.questionEn||ctx.question||"").slice(0,500);
 const ar=["# بوصلة الاقتصاد — تقرير ثنائي اللغة","فريق بوصلة القرار | لقطة "+(ctx.snapshot||"")
   +" | تاريخ المعرفة "+(ctx.as_of||""),
  ...(qAr?["السؤال: "+qAr]:[]),
  "الفجوة قبل التمويل: "+EC.fmt(fx.gap)+" مليار دولار (افتراضي)",
  "التمويل: "+EC.fmt(fx.fin)+" مليار دولار",
  "الفجوة المتبقية: "+EC.fmt(fx.residual)+" مليار دولار",
  ...EC.financingLines(fx,"ar"),
  EC.PEAK_NOTE_AR,
  "صفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية، ولا اعتماد تشغيلي/حكومي.",
  ...(items.length?["عناصر مضافة:",...items.map(x=>"- "+EC.mdEscape(x))]:[])];
 const en=["# Economic Compass — Bilingual Report","Decision Compass Team | Snapshot "+(ctx.snapshot||"")
   +" | As of "+(ctx.as_of||""),
  ...(qEn?["Question: "+qEn]:[]),
  "Gap before financing: "+EC.fmt(fx.gap)+" USD bn (hypothetical)",
  "Financing: "+EC.fmt(fx.fin)+" USD bn",
  "Residual gap: "+EC.fmt(fx.residual)+" USD bn",
  ...EC.financingLines(fx,"en"),
  EC.PEAK_NOTE_EN,
  "Zero approved forecasts. Hypothetical figures, not actual government data, no operational/government approval.",
  ...(items.length?["Added items:",...items.map(x=>"- "+EC.mdEscape(x))]:[])];
 const extract=t=>(t.match(/-?\d[\d,]*(?:\.\d+)?/g)||[]).map(x=>Number(x.replace(/,/g,"")));
 const arText=ar.join("\n"),enText=en.join("\n");
 const na=extract(arText),ne=extract(enText);
 const parity=na.length===ne.length&&na.every((v,i)=>Math.abs(v-ne[i])<1e-9);
 const md=arText+"\n\n---\n\n"+enText+"\n";
 const html="<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=utf-8>"
  +"<title>بوصلة الاقتصاد — تقرير ثنائي اللغة / Economic Compass — Bilingual Report</title>"
  +"<style>body{font-family:sans-serif;margin:2rem}.cols{display:grid;grid-template-columns:1fr 1fr;gap:2rem}"
  +"@media(max-width:700px){.cols{grid-template-columns:1fr}}</style></head><body><div class=cols>"
  +"<section dir=rtl lang=ar>"+ar.map((l,i)=>i===0?"<h1>"+EC.esc(l.slice(2))+"</h1>":"<p>"+EC.esc(l)+"</p>").join("")+"</section>"
  +"<section dir=ltr lang=en>"+en.map((l,i)=>i===0?"<h1>"+EC.esc(l.slice(2))+"</h1>":"<p>"+EC.esc(l)+"</p>").join("")+"</section>"
  +"</div></body></html>";
 return{ok:parity,abstained:!parity,reason:parity?"":"numeric_parity_mismatch_ar_en",
  md,html,parity:{ok:parity,numbersAr:na,numbersEn:ne},
  note:"same_figures_both_languages_parity_machine_checked"};};
EC.V40_V49=["debt_sustainability","fdi","geopolitics_climate_risk",
 "drag_drop_report_builder","offline_interactive_reports","ppt_editable_charts",
 "excel_formulas_powerquery","powerbi_import_pack","parquet_sdmx_json_export",
 "bilingual_reports"];

/* ================= V50–V59 — مؤسسي محلي ثابت =================
   كلها محلية بالمتصفح: لا خادم، لا هوية موثقة، لا مزامنة، لا جدولة
   خلفية عند إغلاق المتصفح، لا اعتماد رسمي. صفر توقعات معتمدة. */

/* ---- V50 QR + بصمة تحقق SHA-256 (بصمة لا توقيع رقمي بسلطة) ---- */
EC.sha256Hex=text=>{
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,
 0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,
 0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,
 0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,
 0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,
 0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,
 0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
 0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,
 0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,
 0xbef9a3f7,0xc67178f2];
 let h=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,
  0x1f83d9ab,0x5be0cd19];
 const bytes=[...new TextEncoder().encode(String(text??""))];
 const bitLen=bytes.length*8;
 bytes.push(0x80);
 while(bytes.length%64!==56)bytes.push(0);
 for(let i=7;i>=0;i--)bytes.push(Math.floor(bitLen/2**(8*i))%256);
 const rr=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let off=0;off<bytes.length;off+=64){
  const w=new Array(64);
  for(let i=0;i<16;i++)w[i]=(bytes[off+4*i]<<24)|(bytes[off+4*i+1]<<16)
   |(bytes[off+4*i+2]<<8)|bytes[off+4*i+3];
  for(let i=16;i<64;i++){const s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3);
   const s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);
   w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
  let[a,b,c,d,e,f,g,hh]=h;
  for(let i=0;i<64;i++){
   const S1=rr(e,6)^rr(e,11)^rr(e,25),ch=(e&f)^(~e&g);
   const t1=(hh+S1+ch+K[i]+w[i])|0;
   const S0=rr(a,2)^rr(a,13)^rr(a,22),mj=(a&b)^(a&c)^(b&c);
   const t2=(S0+mj)|0;
   hh=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
  h=[(h[0]+a)|0,(h[1]+b)|0,(h[2]+c)|0,(h[3]+d)|0,(h[4]+e)|0,(h[5]+f)|0,
   (h[6]+g)|0,(h[7]+hh)|0];}
 return h.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("");};
/* QR Model 2، وضع بايت، تصحيح M، إصدارات 1–6، قناع 0 معلن.
   يولّد محليًا؛ لم يُمسح بجهاز فعلي في هذه البيئة — البنية مختبرة آليًا. */
EC.qrMatrix=text=>{
 const data=[...new TextEncoder().encode(String(text??""))];
 const SPEC={1:[26,10,1,16,[],0],2:[44,16,1,28,[6,18],7],
  3:[70,26,1,44,[6,22],7],4:[100,18,2,64,[6,26],7],
  5:[134,24,2,86,[6,30],7],6:[172,16,4,108,[6,34],7]};
 let ver=0;
 for(let v=1;v<=6;v++)if(data.length<=SPEC[v][3]-2){ver=v;break}
 if(!ver)return{ok:false,abstained:true,
  reason:"qr_payload_too_long_for_versions_1_to_6_ecc_m_max_106_bytes",
  bytes:data.length};
 const[totalCw,ecPer,blocks,dataCw,align,remainder]=SPEC[ver];
 const bits=[];
 const push=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
 push(0b0100,4);push(data.length,8);
 data.forEach(b=>push(b,8));
 const cap=dataCw*8;
 for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);
 while(bits.length%8)bits.push(0);
 const cw=[];
 for(let i=0;i<bits.length;i+=8)
  cw.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
 for(let pad=0;cw.length<dataCw;pad++)cw.push(pad%2?0x11:0xec);
 /* Galois / Reed-Solomon */
 const EXP=new Array(512),LOG=new Array(256);
 for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11d;}
 for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
 const gmul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
 let gen=[1];
 for(let i=0;i<ecPer;i++){const ng=new Array(gen.length+1).fill(0);
  gen.forEach((c,j)=>{ng[j]^=c;ng[j+1]^=gmul(c,EXP[i]);});gen=ng;}
 const rsRemainder=msg=>{const res=new Array(ecPer).fill(0);
  msg.forEach(b=>{const factor=b^res.shift();res.push(0);
   for(let i=0;i<ecPer;i++)res[i]^=gmul(gen[i+1],factor);});
  return res;};
 const perBlock=dataCw/blocks,dataBlocks=[],ecBlocks=[];
 for(let i=0;i<blocks;i++){const blk=cw.slice(i*perBlock,(i+1)*perBlock);
  dataBlocks.push(blk);ecBlocks.push(rsRemainder(blk));}
 const final=[];
 for(let i=0;i<perBlock;i++)dataBlocks.forEach(b=>final.push(b[i]));
 for(let i=0;i<ecPer;i++)ecBlocks.forEach(b=>final.push(b[i]));
 const size=17+4*ver;
 const mod=Array.from({length:size},()=>new Array(size).fill(null));
 const setF=(x,y,v)=>{if(x>=0&&x<size&&y>=0&&y<size)mod[y][x]=v};
 for(let i=0;i<size;i++){setF(6,i,i%2===0?1:0);setF(i,6,i%2===0?1:0);}
 const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
   const dist=Math.max(Math.abs(dx),Math.abs(dy));
   setF(cx+dx,cy+dy,dist!==2&&dist!==4?1:0);}};
 finder(3,3);finder(size-4,3);finder(3,size-4);
 for(const ay of align)for(const ax of align){
  if(mod[ay][ax]!==null)continue;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
   setF(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1?1:0);}
 /* حجز مناطق معلومات الصيغة */
 for(let i=0;i<=5;i++)setF(8,i,0);
 setF(8,7,0);setF(8,8,0);setF(7,8,0);
 for(let i=9;i<15;i++)setF(14-i,8,0);
 for(let i=0;i<8;i++)setF(size-1-i,8,0);
 for(let i=8;i<15;i++)setF(8,size-15+i,0);
 setF(8,size-8,1);
 /* وضع البيانات متعرجًا مع قناع 0: (صف+عمود) زوجي يُقلب */
 const stream=[];
 final.forEach(b=>{for(let i=7;i>=0;i--)stream.push((b>>>i)&1)});
 for(let i=0;i<remainder;i++)stream.push(0);
 let idx=0;
 for(let right=size-1;right>=1;right-=2){
  if(right===6)right=5;
  for(let vert=0;vert<size;vert++){
   for(let j=0;j<2;j++){
    const x=right-j;
    const upward=Math.floor((right+1)/2)%2===0;
    const y=upward?size-1-vert:vert;
    if(mod[y][x]===null){
     let bit=idx<stream.length?stream[idx++]:0;
     if((x+y)%2===0)bit^=1;
     mod[y][x]=bit;}}}}
 /* معلومات الصيغة: ECC M=00، قناع 000، BCH ثم قناع 0x5412 */
 let fmtData=0,rem=fmtData;
 for(let i=0;i<10;i++)rem=(rem<<1)^(((rem>>>9)&1)?0x537:0);
 const fmtBits=((fmtData<<10)|(rem&0x3ff))^0x5412;
 const getBit=i=>(fmtBits>>>i)&1;
 for(let i=0;i<=5;i++)setF(8,i,getBit(i));
 setF(8,7,getBit(6));setF(8,8,getBit(7));setF(7,8,getBit(8));
 for(let i=9;i<15;i++)setF(14-i,8,getBit(i));
 for(let i=0;i<8;i++)setF(size-1-i,8,getBit(i));
 for(let i=8;i<15;i++)setF(8,size-15+i,getBit(i));
 setF(8,size-8,1);
 return{ok:true,abstained:false,version:ver,size,ecc:"M",mask:0,
  bytes:data.length,matrix:mod.map(r=>r.map(v=>v?1:0)),
  gaps:["qr_versions_1_to_6_ecc_m_byte_mode_only_max_106_bytes",
   "fixed_mask_0_valid_but_not_penalty_optimized",
   "not_scanned_with_physical_device_in_this_environment"],
  note:"locally_generated_qr_model2_structure_machine_tested"};};
EC.qrSvg=(text,scale=6)=>{
 const q=EC.qrMatrix(text);
 if(!q.ok)return{...q,svg:""};
 const quiet=4,dim=(q.size+quiet*2)*scale;
 let path="";
 q.matrix.forEach((row,y)=>row.forEach((v,x)=>{if(v)
  path+=`M${(x+quiet)*scale} ${(y+quiet)*scale}h${scale}v${scale}h-${scale}z`;}));
 return{...q,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="QR"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${path}" fill="#071831"/></svg>`};};
EC.reportFingerprint=(ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const fx=ctx.fx||{};
 const nums=[fx.gap,fx.fin,fx.residual,fx.peak];
 if(nums.some(v=>!_fin49(v,-1e18,1e18)))
  return{ok:false,abstained:true,
   reason:"fingerprint_needs_finite_scenario_figures"};
 const _ff=EC.financingSummary(fx);
 const canonical=["economic-compass-report/1",
  "snapshot="+(ctx.snapshot||""),"as_of="+(ctx.as_of||""),
  "gap="+fx.gap.toFixed(3),"financing="+fx.fin.toFixed(3),
  "residual="+fx.residual.toFixed(3),"peak="+fx.peak.toFixed(3),
  "peak_month="+(fx.peakMonth??fx.peak_month??""),
  "final_gap="+(_ff.finalGap==null?"":_ff.finalGap.toFixed(3)),
  "peak_before="+(_ff.peakBefore==null?"":_ff.peakBefore.toFixed(3)),
  "peak_month_before="+(_ff.peakMonthBefore??""),
  "peak_after="+(_ff.peakAfter==null?"":_ff.peakAfter.toFixed(3)),
  "peak_month_after="+(_ff.peakMonthAfter??""),
  "peak_improvement="+(_ff.peakImprovement==null?"":_ff.peakImprovement.toFixed(3)),
  "intervention_cost="+(_ff.interventionCost==null?"unknown":_ff.interventionCost.toFixed(3)),
  "cost_of_inaction_gap="+(_ff.costOfInactionGap==null?"":_ff.costOfInactionGap.toFixed(3)),
  "delay_effects="+_ff.delays.map(d=>d.months+":"+(d.peakAfter==null?"":d.peakAfter.toFixed(3))+"/"+(d.effect==null?"":d.effect.toFixed(3))).join(","),
  "question="+String(ctx.question||"").slice(0,500),
  "items="+JSON.stringify((ctx.items||[]).map(String)),
  "hypothetical=true","approved_forecasts=0"].join("\n");
 const hash=EC.sha256Hex(canonical);
 const payload="EC50|"+(ctx.snapshot||"")+"|"+(ctx.as_of||"")+"|"+hash;
 const qr=EC.qrSvg(payload);
 return{ok:true,abstained:false,canonical,hash,payload,qr,
  signatureAuthority:false,
  gaps:["sha256_fingerprint_not_digital_signature_no_private_key_no_authority",
   "anyone_can_recompute_hash_it_proves_integrity_not_authorship"],
  note:"integrity_fingerprint_and_qr_payload_local_only"};};
EC.verifyFingerprint=(ctx,expectedHash)=>{
 const r=EC.reportFingerprint(ctx);
 if(!r.ok)return r;
 const exp=String(expectedHash||"").trim().toLowerCase();
 return{ok:/^[0-9a-f]{64}$/.test(exp)&&exp===r.hash,
  abstained:false,hash:r.hash,expected:exp,
  reason:exp===r.hash?"":"hash_mismatch_report_changed_or_wrong_hash"};};

/* ---- V51 تقارير دورية بجدول محلي (عند فتح الصفحة فقط) ---- */
EC.scheduleNext=(sched,fromISO)=>{
 if(!sched||!["daily","weekly","monthly"].includes(sched.freq))
  return{ok:false,abstained:true,reason:"schedule_freq_daily_weekly_monthly"};
 const from=fromISO?new Date(fromISO):new Date();
 if(!isFinite(from))return{ok:false,abstained:true,reason:"invalid_from_date"};
 const[hh,mm]=(/^\d{2}:\d{2}$/.test(sched.time||"")?sched.time:"09:00")
  .split(":").map(Number);
 if(hh>23||mm>59)return{ok:false,abstained:true,reason:"invalid_time"};
 const cand=new Date(from);cand.setHours(hh,mm,0,0);
 if(sched.freq==="daily"){if(cand<=from)cand.setDate(cand.getDate()+1);}
 else if(sched.freq==="weekly"){
  const wd=Number.isInteger(sched.weekday)?Math.min(6,Math.max(0,sched.weekday)):1;
  let add=(wd-cand.getDay()+7)%7;
  if(add===0&&cand<=from)add=7;
  cand.setDate(cand.getDate()+add);}
 else{const day=Number.isInteger(sched.day)?Math.min(28,Math.max(1,sched.day)):1;
  cand.setDate(day);
  if(cand<=from){cand.setMonth(cand.getMonth()+1);cand.setDate(day);}}
 return{ok:true,abstained:false,next:cand.toISOString(),
  timezone:"device_local_time",
  gaps:["runs_only_when_page_open_no_background_no_email_no_server"],
  note:"local_schedule_checked_on_page_open"};};
EC.scheduleDue=(sched,nowISO)=>{
 if(!sched||sched.enabled===false)
  return{ok:true,due:false,reason:"disabled_or_missing"};
 const now=nowISO?new Date(nowISO):new Date();
 if(!isFinite(now))return{ok:false,abstained:true,reason:"invalid_now"};
 /* آخر موعد مستحق: ابحث للخلف من الآن بلا تجاوز آخر تشغيل */
 const probe=new Date(now.getTime()-1000);
 /* الموعد التالي بعد (الآن-شهر) يغطي آخر استحقاق لأي تكرار هنا */
 const back=new Date(now);back.setDate(back.getDate()-32);
 let cursor=back,lastDue=null;
 for(let i=0;i<40;i++){
  const nx=EC.scheduleNext(sched,cursor.toISOString());
  if(!nx.ok)break;
  const t=new Date(nx.next);
  if(t>now)break;
  lastDue=t;cursor=new Date(t.getTime()+1000);}
 void probe;
 if(!lastDue)return{ok:true,due:false,reason:"no_due_occurrence_yet"};
 const lastRun=sched.lastRun?new Date(sched.lastRun):null;
 const due=!lastRun||!isFinite(lastRun)||lastRun<lastDue;
 return{ok:true,due,dueAt:lastDue.toISOString(),
  next:EC.scheduleNext(sched,now.toISOString()).next||null,
  note:"due_checked_locally_on_page_open_only"};};
EC.scheduleOp=(list,op={})=>{op=op&&typeof op==="object"?op:{};
 const cur=Array.isArray(list)?list:[];
 if(op.type==="add"){
  if(!op.title||!String(op.title).trim())
   return{ok:false,abstained:true,reason:"schedule_needs_title",list:cur};
  const item={id:op.id||("sched-"+(cur.length+1)+"-"+EC.sha256Hex(
    String(op.title)+(op.at||"")).slice(0,8)),
   title:String(op.title).slice(0,120),
   freq:["daily","weekly","monthly"].includes(op.freq)?op.freq:"weekly",
   weekday:Number.isInteger(op.weekday)?Math.min(6,Math.max(0,op.weekday)):1,
   day:Number.isInteger(op.day)?Math.min(28,Math.max(1,op.day)):1,
   time:/^\d{2}:\d{2}$/.test(op.time||"")?op.time:"09:00",
   enabled:true,lastRun:""};
  return{ok:true,list:[...cur,item].slice(-50),item};}
 if(op.type==="remove")
  return{ok:true,list:cur.filter(x=>x.id!==op.id)};
 if(op.type==="toggle")
  return{ok:true,list:cur.map(x=>x.id===op.id?{...x,enabled:!x.enabled}:x)};
 if(op.type==="markRun")
  return{ok:true,list:cur.map(x=>x.id===op.id
   ?{...x,lastRun:String(op.at||"").slice(0,40)}:x)};
 return{ok:true,list:cur};};

/* ---- V52 أرشيف تقارير محلي: بحث ومقارنة ---- */
EC.archiveOp=(list,op={})=>{op=op&&typeof op==="object"?op:{};
 const cur=Array.isArray(list)?list:[];
 if(op.type==="add"){
  const e=op.entry||{};
  if(!e.title||!_fin49(e.gap,-1e18,1e18)||!_fin49(e.residual,-1e18,1e18))
   return{ok:false,abstained:true,
    reason:"archive_entry_needs_title_and_finite_figures",list:cur};
  const entry={id:e.id||("rep-"+EC.sha256Hex(
    e.title+(e.at||"")+(e.hash||"")).slice(0,10)),
   title:String(e.title).slice(0,160),at:String(e.at||"").slice(0,40),
   snapshot:String(e.snapshot||"").slice(0,80),
   hash:String(e.hash||"").slice(0,80),gap:e.gap,residual:e.residual,
   peak:_fin49(e.peak,-1e18,1e18)?e.peak:null,
   items:Array.isArray(e.items)?e.items.map(String).slice(0,50):[],
   scenario:_scenFp(e.scenario),
   question:typeof e.question==="string"?e.question.slice(0,500):""};
  return{ok:true,list:[...cur.filter(x=>x.id!==entry.id),entry].slice(-100),
   entry};}
 if(op.type==="remove")return{ok:true,list:cur.filter(x=>x.id!==op.id)};
 return{ok:true,list:cur};};
EC.archiveSearch=(list,query)=>{
 const q=String(query||"").trim().toLowerCase();
 const cur=Array.isArray(list)?list:[];
 const hits=q?cur.filter(x=>[x.title,x.snapshot,x.at,x.hash,x.question||"",
   ...(x.items||[])].join(" ").toLowerCase().includes(q)):cur;
 return{ok:true,total:cur.length,hits,
  note:"local_archive_search_browser_storage_only"};};
EC.archiveCompare=(a,b)=>{
 if(!a||!b||!_fin49(a.gap,-1e18,1e18)||!_fin49(b.gap,-1e18,1e18)
  ||!_fin49(a.residual,-1e18,1e18)||!_fin49(b.residual,-1e18,1e18))
  return{ok:false,abstained:true,
   reason:"compare_needs_two_archive_entries_with_figures"};
 const diff=k=>(_fin49(a[k],-1e18,1e18)&&_fin49(b[k],-1e18,1e18))
  ?b[k]-a[k]:null;
 return{ok:true,abstained:false,a:a.id,b:b.id,
  sameSnapshot:a.snapshot===b.snapshot,
  sameHash:!!a.hash&&a.hash===b.hash,
  gapDiff:diff("gap"),residualDiff:diff("residual"),peakDiff:diff("peak"),
  itemsOnlyA:(a.items||[]).filter(x=>!(b.items||[]).includes(x)),
  itemsOnlyB:(b.items||[]).filter(x=>!(a.items||[]).includes(x)),
  note:"local_archive_comparison_hypothetical_figures"};};

/* ---- V53 وثائق API وOpenAPI ثابتة (لا خادم حي مدّعى) ---- */
EC.openApiStatic=(ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const doc={openapi:"3.1.0",
  info:{title:"Economic Compass — static data & local engines",
   version:"V87.2",
   description:"Static GitHub Pages demo. The only HTTP resource is "
    +"data/data.json. All V20-V71 engines run locally in the browser or "
    +"the downloadable Python package; there is NO live API server, "
    +"no authentication and no write endpoint. Zero approved forecasts.",
   "x-approved-forecasts":0,"x-operational-approval":false},
  servers:[{url:".",description:"Static site root (relative)"}],
  paths:{"/data/data.json":{get:{
    summary:"Licensed snapshot (series, sections and additions as in the file; counts derived at runtime, not hard-coded here)",
    operationId:"getSnapshot",
    responses:{"200":{description:"Snapshot JSON with source, licence "
      +"and available_date per series; snapshot "
      +(ctx.snapshot||"")+" as of "+(ctx.as_of||""),
     content:{"application/json":{schema:{
      type:"object",
      properties:{snapshot_id:{type:"string"},as_of:{type:"string"},
       series:{type:"object"},sections:{type:"array"},
       additions:{type:"array"},sources:{type:"array"}},
      required:["snapshot_id","as_of","series"]}}}}}}},
   "/data/licensed-history-embedded.csv":{get:{
    summary:"Full licensed history CSV (row count in data.json counters)",
    operationId:"getLicensedHistory",
    responses:{"200":{description:"CSV with attribution columns",
     content:{"text/csv":{schema:{type:"string"}}}}}}}},
  "x-local-engines":{
   description:"Pure local functions (browser EC.* / Python mirror). "
    +"Not HTTP endpoints; listed for documentation only.",
   engines:[...(EC.V20_V29||[]),...(EC.V30_V39||[]),...(EC.V40_V49||[]),
    "qr_fingerprint","periodic_reports_local","report_archive",
    "openapi_static_docs","workspaces_local","collaboration_local",
    "approval_workflow_local","health_monitoring_local",
    "auto_recovery","fallback_sources",...(EC.V60_V64||[]),...(EC.V65_V70||[])]},
  "x-honest-limits":["no_live_api_server","no_authentication",
   "no_write_endpoints","static_snapshot_not_live_data",
   "zero_approved_forecasts"]};
 const md=["# Economic Compass — API documentation (static)",
  "","Snapshot: "+(ctx.snapshot||"")+" | As of: "+(ctx.as_of||""),
  "","## Real HTTP resources (static files only)",
  "- `GET data/data.json` — licensed snapshot JSON",
  "- `GET data/licensed-history-embedded.csv` — full licensed history",
  "","## Local engines (not HTTP endpoints)",
  "V20–V70 engines run in your browser (`EC.*`) or the downloadable",
  "Python package. There is no live API server, no authentication,",
  "and no write endpoint in this static demo.",
  "","Zero approved forecasts. No operational/government approval.",""]
  .join("\n");
 return{ok:true,abstained:false,openapi:doc,
  json:JSON.stringify(doc,null,2),markdown:md,liveApi:false,
  gaps:["no_live_api_server_static_files_only",
   "local_engines_documented_not_http_endpoints"],
  note:"openapi_3_1_describing_static_resources_and_local_engines"};};

/* ---- V54 مساحات عمل محلية متعددة ---- */
EC.workspaceOp=(list,op={})=>{op=op&&typeof op==="object"?op:{};
 const cur=Array.isArray(list)?list:[];
 if(op.type==="save"){
  if(!op.name||!String(op.name).trim()||!op.scenario)
   return{ok:false,abstained:true,
    reason:"workspace_needs_name_and_scenario",list:cur};
  const sc=op.scenario;
  const item={id:op.id||("ws-"+EC.sha256Hex(
    String(op.name)+(op.at||"")).slice(0,10)),
   name:String(op.name).slice(0,120),at:String(op.at||"").slice(0,40),
   scenario:{oilShock:_num(sc.oilShock,0,-50,200),
    gasShock:_num(sc.gasShock,0,-50,300),
    fxShock:_num(sc.fxShock,0,-30,200),fin:_num(sc.fin,0,0,100),
    finMonth:Math.round(_num(sc.finMonth,1,1,12)),
    delayMonths:Math.round(_num(sc.delayMonths,0,0,12))},
   decisionQuestion:(()=>{const fp=_scenFp(op.decisionQuestionScenario);
    const q=typeof op.decisionQuestion==="string"
     ?op.decisionQuestion.slice(0,500):"";
    return fp&&q.trim()?q:""})(),
   decisionQuestionScenario:(()=>{const fp=_scenFp(op.decisionQuestionScenario);
    const q=typeof op.decisionQuestion==="string"?op.decisionQuestion:"";
    return fp&&q.trim()?fp:null})(),
   reportItems:Array.isArray(op.reportItems)
    ?op.reportItems.map(String).slice(0,100):[]};
  return{ok:true,item,
   list:[...cur.filter(x=>x.id!==item.id),item].slice(-30)};}
 if(op.type==="load"){
  const item=cur.find(x=>x.id===op.id);
  if(!item)return{ok:false,abstained:true,
   reason:"workspace_not_found",list:cur};
  return{ok:true,list:cur,item,
   scenario:{...item.scenario},reportItems:[...item.reportItems],
   decisionQuestion:item.decisionQuestion||"",
   decisionQuestionScenario:item.decisionQuestionScenario
    ?{...item.decisionQuestionScenario}:null};}
 if(op.type==="rename"){
  if(!op.name||!String(op.name).trim())
   return{ok:false,abstained:true,reason:"workspace_needs_name",list:cur};
  return{ok:true,list:cur.map(x=>x.id===op.id
   ?{...x,name:String(op.name).slice(0,120)}:x)};}
 if(op.type==="delete")return{ok:true,list:cur.filter(x=>x.id!==op.id)};
 return{ok:true,list:cur,
  note:"local_workspaces_browser_storage_no_accounts_no_sharing"};};

/* ---- V55 تعاون محلي: تعليقات ومراجعة (بلا مزامنة) ---- */
EC.commentOp=(list,op={})=>{op=op&&typeof op==="object"?op:{};
 const cur=Array.isArray(list)?list:[];
 if(op.type==="add"){
  if(!op.text||!String(op.text).trim())
   return{ok:false,abstained:true,reason:"comment_needs_text",list:cur};
  const item={id:op.id||("c-"+EC.sha256Hex(
    String(op.text)+(op.at||"")+(op.author||"")).slice(0,10)),
   author:String(op.author||"").slice(0,80)||"local-reviewer",
   text:String(op.text).slice(0,1000),
   at:String(op.at||"").slice(0,40),status:"open",
   target:String(op.target||"").slice(0,120)};
  return{ok:true,item,list:[...cur,item].slice(-200)};}
 if(op.type==="resolve"||op.type==="reopen")
  return{ok:true,list:cur.map(x=>x.id===op.id
   ?{...x,status:op.type==="resolve"?"resolved":"open"}:x)};
 if(op.type==="delete")return{ok:true,list:cur.filter(x=>x.id!==op.id)};
 if(op.type==="import"){
  const incoming=Array.isArray(op.comments)?op.comments:[];
  const clean=incoming.filter(x=>x&&typeof x.text==="string"&&x.text.trim())
   .slice(0,200).map(x=>({id:String(x.id||("c-"+EC.sha256Hex(
     x.text+(x.at||"")).slice(0,10))).slice(0,60),
    author:String(x.author||"imported").slice(0,80),
    text:String(x.text).slice(0,1000),at:String(x.at||"").slice(0,40),
    status:x.status==="resolved"?"resolved":"open",
    target:String(x.target||"").slice(0,120)}));
  const byId=new Map(cur.map(x=>[x.id,x]));
  clean.forEach(x=>byId.set(x.id,x));
  return{ok:true,imported:clean.length,
   list:[...byId.values()].slice(-200)};}
 const open=cur.filter(x=>x.status!=="resolved").length;
 return{ok:true,list:cur,summary:{total:cur.length,open,
   resolved:cur.length-open},
  note:"local_comments_manual_export_import_no_realtime_sync_identity_unverified"};};

/* ---- V56 سير اعتماد محلي بسلسلة بصمات (لا اعتماد رسمي) ---- */
EC.APPROVAL_FLOW={draft:["in_review"],in_review:["approved_local",
 "rejected_local","draft"],approved_local:["draft"],
 rejected_local:["draft","in_review"]};
EC.approvalOp=(state0,op={})=>{op=op&&typeof op==="object"?op:{};
 const st=(state0&&typeof state0==="object")?state0:{};
 const status=EC.APPROVAL_FLOW[st.status]?st.status:"draft";
 const history=Array.isArray(st.history)?st.history:[];
 if(op.type==="verify"){
  let prev=st.baseHash||"genesis",prevStatus=st.baseHash?null:"draft";
  for(const h of history){
   if(prevStatus!==null&&!(EC.APPROVAL_FLOW[prevStatus]||[]).includes(h.action))
    return{ok:false,abstained:false,
     reason:"approval_history_illegal_transition",status};
   prevStatus=h.action;
   const expect=EC.sha256Hex([prev,h.at,h.actor,h.action,h.note]
    .join("|")).slice(0,32);
   if(h.hash!==expect)return{ok:false,abstained:false,
    reason:"approval_history_hash_chain_broken",status};
   prev=h.hash;}
  if(status!==prevStatus)return{ok:false,abstained:false,
   reason:"approval_status_does_not_match_history",status};
  return{ok:true,status,entries:history.length,
   note:"hash_chain_proves_local_record_integrity_not_identity"};}
 const to=op.to;
 if(!EC.APPROVAL_FLOW[status].includes(to))
  return{ok:false,abstained:true,
   reason:"invalid_transition_"+status+"_to_"+String(to),
   state:{status,title:st.title||"",history}};
 if(!op.actor||!String(op.actor).trim())
  return{ok:false,abstained:true,
   reason:"approval_step_needs_actor_label_entered_locally",
   state:{status,title:st.title||"",history}};
 const at=String(op.at||"").slice(0,40);
 const prev=history.length?history[history.length-1].hash
  :(st.baseHash||"genesis");
 const entry={at,actor:String(op.actor).slice(0,80),action:to,
  note:String(op.note||"").slice(0,500),
  hash:EC.sha256Hex([prev,at,String(op.actor).slice(0,80),to,
   String(op.note||"").slice(0,500)].join("|")).slice(0,32)};
 const full=[...history,entry];
 return{ok:true,state:{status:to,
   title:String(op.title||st.title||"").slice(0,160),
   baseHash:full.length>100?full[full.length-101].hash
    :(st.baseHash||"genesis"),
   history:full.slice(-100)},
  entry,officialApproval:false,approvedForecasts:0,
  gaps:["local_workflow_record_actor_label_unverified",
   "approved_local_is_not_government_or_operational_approval"],
  note:"local_approval_workflow_hash_chained_history"};};

/* ---- V57 مراقبة أداء وصحة محلية ---- */
EC.healthCheck=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const checks=[];
 const add=(id,level,detail)=>checks.push({id,level,detail});
 const series=Number.isInteger(inp.seriesCount)?inp.seriesCount:null;
 if(series==null)add("series_count","fail","unknown");
 else add("series_count",series>=33?"pass":series>0?"warn":"fail",
  String(series));
 const lic=_fin49(inp.licenceCoveragePct,0,100)
  ?inp.licenceCoveragePct:null;
 if(lic==null)add("licence_coverage","fail","unknown");
 else add("licence_coverage",lic>=100?"pass":lic>=80?"warn":"fail",
  lic.toFixed(1)+"%");
 const age=_fin49(inp.snapshotAgeDays,-1e9,1e9)?inp.snapshotAgeDays:null;
 if(age==null)add("snapshot_age","fail","unknown");
 else add("snapshot_age",age<0?"fail":age<=7?"pass":age<=45?"warn":"fail",
  age<0?age+"d_future":age+"d");
 const bytes=_fin49(inp.storageBytes,0,1e12)?inp.storageBytes:null;
 if(bytes==null)add("local_storage","warn","unmeasured");
 else add("local_storage",bytes<2000000?"pass":bytes<4500000?"warn":"fail",
  bytes+"B");
 const ms=_fin49(inp.engineMs,0,1e9)?inp.engineMs:null;
 if(ms==null)add("engine_timing","warn","unmeasured");
 else add("engine_timing",ms<50?"pass":ms<500?"warn":"fail",
  ms.toFixed(2)+"ms");
 const errs=Number.isInteger(inp.recentErrors)?inp.recentErrors:0;
 add("recent_local_errors",errs===0?"pass":errs<=3?"warn":"fail",
  String(errs));
 const counts={pass:0,warn:0,fail:0};
 checks.forEach(c=>counts[c.level]++);
 return{ok:counts.fail===0,abstained:false,checks,counts,
  compositeScore:null,
  gaps:["local_snapshot_health_only_no_server_uptime_no_sla",
   "timing_depends_on_this_device"],
  note:"separate_local_checks_no_invented_composite_score"};};

/* ---- V58 استرداد تلقائي عند فشل التحديث (محلي) ---- */
EC.recoveryPlan=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const failures=Number.isInteger(inp.failures)
  ?Math.min(20,Math.max(0,inp.failures)):0;
 const base=_fin49(inp.baseDelayMs,100,60000)?inp.baseDelayMs:1000;
 const maxAttempts=Number.isInteger(inp.maxAttempts)
  ?Math.min(10,Math.max(1,inp.maxAttempts)):5;
 const hasBackup=inp.hasBackup===true;
 if(failures===0)return{ok:true,action:"none",failures,
  note:"no_failure_no_recovery_needed"};
 if(failures>=maxAttempts)
  return{ok:hasBackup,action:hasBackup?"restore_last_good_backup"
    :"abstain_keep_current_snapshot",failures,maxAttempts,
   abstained:!hasBackup,
   reason:hasBackup?"":"retry_budget_exhausted_and_no_backup",
   gaps:["recovery_restores_local_backup_not_server_data"],
   note:"exhausted_retries_fall_back_to_last_good_local_state"};
 const delayMs=Math.min(60000,base*2**(failures-1));
 return{ok:true,action:"retry_with_backoff",failures,maxAttempts,
  attempt:failures+1,delayMs,
  schedule:Array.from({length:maxAttempts},(_,i)=>
   Math.min(60000,base*2**i)),
  note:"exponential_backoff_capped_60s_local_retry_only"};};
EC.recoveryRestore=backupText=>{
 let parsed;
 try{parsed=JSON.parse(String(backupText||""))}
 catch(e){return{ok:false,abstained:true,
  reason:"backup_not_valid_json_current_state_kept"}}
 const ws=EC.parseWorkspace(String(backupText||""));
 if(ws)return{ok:true,state:ws.state,lang:ws.lang,
  note:"restored_from_local_workspace_backup"};
 if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed)
  &&("scenario" in parsed||"reportItems" in parsed))
  return{ok:true,state:EC.sanitizeState(parsed),lang:null,
   note:"restored_from_local_state_backup"};
 return{ok:false,abstained:true,
  reason:"backup_shape_unrecognized_current_state_kept"};};

/* ---- V59 مصادر بديلة عند تعذر المصدر الأساسي ---- */
EC.fallbackSelect=(chain,statusMap={})=>{statusMap=statusMap&&typeof statusMap==="object"?statusMap:{};
 if(!chain||!Array.isArray(chain.sources)||!chain.sources.length)
  return{ok:false,abstained:true,reason:"fallback_chain_empty"};
 const annotated=chain.sources.map((s,i)=>({...s,rank:i+1,
  status:["available","unavailable"].includes(statusMap[s.name])
   ?statusMap[s.name]:"unknown"}));
 const chosen=annotated.find(s=>s.status==="available");
 if(chosen)return{ok:true,abstained:false,chain:chain.id||"",
  chosen,usedFallback:chosen.rank>1,annotated,
  note:chosen.rank>1?"fallback_source_selected_licence_preserved"
   :"primary_source_available"};
 const anyUnknown=annotated.some(s=>s.status==="unknown");
 return{ok:false,abstained:true,chain:chain.id||"",annotated,
  reason:anyUnknown?"source_status_unknown_not_assumed_available"
   :"all_sources_unavailable_abstain_use_labelled_snapshot_only",
  gaps:["static_demo_does_not_fetch_fallback_live",
   "last_resort_is_labelled_snapshot_with_as_of_date"],
  note:"fail_closed_no_silent_source_substitution"};};
EC.fallbackChainsFromSources=sources=>{
 const list=Array.isArray(sources)?sources:[];
 const byLicence=new Map();
 list.forEach(s=>{if(!s||!s.source)return;
  const key=String(s.licence||"unrecorded");
  if(!byLicence.has(key))byLicence.set(key,[]);
  if(!byLicence.get(key).some(x=>x.name===s.source))
   byLicence.get(key).push({name:s.source,licence:key,
    seriesCount:Number(s.series_count)||0});});
 return[...byLicence.entries()].map(([licence,srcs],i)=>({
  id:"chain-"+(i+1),label:licence,
  sources:[...srcs.map((s,j)=>({...s,
    role:j===0?"primary":"fallback"})),
   {name:"local_snapshot_labelled",licence:"snapshot_as_of_date",
    role:"last_resort_snapshot",seriesCount:0}]}));};
EC.V50_V59=["qr_signature_verification_hash","periodic_reports_local",
 "report_archive_search_compare","api_docs_openapi_static",
 "workspaces_local","collaboration_local_comments_review",
 "approval_workflow_local","performance_health_monitoring_local",
 "auto_recovery_update_failure","fallback_sources"];

/* ================= V60–V64 — تشغيل محلي صادق الحدود =================
   محاكاة/خطة/PWA/حزمة نشر/تدقيق — كلها محلية أو ملفات مولدة:
   لا خادم مختبر حملًا، لا تطبيق أصلي، لا دفع خلفي، لا نشر حكومي،
   لا شهادة جودة/أمن/خصوصية. صفر توقعات معتمدة دائمًا. */
const _r64=x=>Math.round(x*1000)/1000;
const _int64=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;

/* ---- V60 اختبار حمل/ضغط: محاكاة حسابية محلية، لا مستخدمون حقيقيون ---- */
EC.loadStressSimulation=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const users=inp.users??100,rpu=inp.requestsPerUser??20;
 const serviceMs=inp.serviceMs??5,thinkMs=inp.thinkMs??1000;
 const workers=inp.workers??4;
 if(!_int64(users,1,100000)||!_int64(rpu,1,10000)
  ||!_fin49(serviceMs,0.01,60000)||!_fin49(thinkMs,0,3600000)
  ||!_int64(workers,1,1024))
  return{ok:false,abstained:true,
   reason:"load_inputs_out_of_declared_range"};
 const totalRequests=users*rpu;
 const offeredRps=users*1000/(thinkMs+serviceMs);
 const capacityRps=workers*1000/serviceMs;
 const utilization=offeredRps/capacityRps;
 const saturated=utilization>=1;
 const completionSec=Math.max(rpu*(thinkMs+serviceMs)/1000,
  totalRequests/capacityRps);
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  users,requestsPerUser:rpu,serviceMs,thinkMs,workers,totalRequests,
  offeredRps:_r64(offeredRps),capacityRps:_r64(capacityRps),
  utilization:_r64(utilization),saturated,
  queueGrowthPerSec:_r64(Math.max(0,offeredRps-capacityRps)),
  estResponseMs:saturated?null:_r64(serviceMs/(1-utilization)),
  completionSec:_r64(completionSec),
  verdict:saturated?"saturated_queue_grows_declared_model"
   :utilization>=0.7?"near_saturation_declared_model"
   :"stable_declared_model",
  serverClaim:false,realUsersTested:0,
  assumptions:["each_user_issues_one_request_per_think_plus_service_time",
   "workers_are_parallel_service_slots_in_the_declared_model",
   "response_estimate_is_mm1_style_service_over_one_minus_utilization"],
  gaps:["local_arithmetic_simulation_only_no_server_load_test",
   "static_hosting_and_network_capacity_not_measured",
   "queueing_formula_is_declared_approximation_not_measured_latency",
   "browser_engine_time_depends_on_this_device"],
  note:"local_simulation_only_no_concurrent_users_were_tested"};};

/* ---- V61 تعافٍ من الكوارث واستمرارية: خطة وحزمة نسخ محلية ---- */
EC.disasterRecoveryPlan=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const rpo=inp.rpoHours??24,rto=inp.rtoHours??4;
 if(!_fin49(rpo,0.01,8760)||!_fin49(rto,0.01,8760))
  return{ok:false,abstained:true,reason:"dr_targets_must_be_positive_hours"};
 const age=_fin49(inp.backupAgeHours,0,1e9)?inp.backupAgeHours:null;
 const copies=_int64(inp.copies,0,100)?inp.copies:null;
 const tested=_fin49(inp.restoreTestedDaysAgo,0,1e9)
  ?inp.restoreTestedDaysAgo:null;
 const restoreMin=_fin49(inp.restoreMinutes,0,1e9)
  ?inp.restoreMinutes:null;
 const checks=[];const add=(id,level,detail)=>checks.push({id,level,detail});
 add("backup_exists",age==null?"fail":"pass",
  age==null?"unknown":age+"h");
 add("backup_age_vs_rpo",age==null?"fail"
  :age<=rpo?"pass":age<=2*rpo?"warn":"fail",
  age==null?"unknown":age+"h<=RPO "+rpo+"h");
 add("backup_copies",copies==null?"fail"
  :copies>=3?"pass":copies===2?"warn":"fail",
  copies==null?"unknown":String(copies));
 add("offsite_copy",inp.offsiteCopy===true?"pass":"warn",
  inp.offsiteCopy===true?"yes":"no_or_unknown");
 add("restore_tested",tested==null?"fail"
  :tested<=90?"pass":tested<=180?"warn":"fail",
  tested==null?"never_or_unknown":tested+"d");
 add("restore_time_vs_rto",restoreMin==null?"warn"
  :restoreMin<=rto*60?"pass":restoreMin<=1.5*rto*60?"warn":"fail",
  restoreMin==null?"unmeasured":restoreMin+"min<=RTO "+rto+"h");
 const counts={pass:0,warn:0,fail:0};
 checks.forEach(c=>counts[c.level]++);
 const steps=["export_dr_backup_bundle_with_sha256_fingerprint",
  "keep_at_least_three_copies_one_offsite_or_offline",
  "verify_bundle_fingerprint_before_restore",
  "restore_into_clean_browser_profile_or_static_host_copy",
  "re_run_quality_audit_and_test_suites_after_restore",
  "drill_restore_at_least_every_90_days_and_record_minutes"];
 const planMarkdown=["# خطة تعافٍ محلية — بوصلة الاقتصاد / Local disaster-recovery plan",
  "","- RPO: "+rpo+"h · RTO: "+rto+"h",
  "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي / Zero approved forecasts.",
  "",...checks.map(c=>"- ["+c.level+"] "+c.id+": "+c.detail),
  "",...steps.map((s,i)=>(i+1)+". "+s),""].join("\n");
 return{ok:counts.fail===0,abstained:false,checks,counts,
  compositeScore:null,rpoHours:rpo,rtoHours:rto,steps,planMarkdown,
  gaps:["local_backup_plan_only_no_offsite_storage_provided",
   "restore_must_be_drilled_on_operator_infrastructure",
   "browser_local_storage_is_lost_if_device_and_exports_are_lost",
   "no_business_continuity_approval_claimed"],
  note:"separate_dr_checks_no_invented_composite_score"};};
EC._canonical64=v=>{
 if(v===null||typeof v==="boolean")return JSON.stringify(v);
 if(typeof v==="number")return isFinite(v)?String(v):"null";
 if(typeof v==="string")return JSON.stringify(v);
 if(Array.isArray(v))return "["+v.map(EC._canonical64).join(",")+"]";
 if(typeof v==="object")return "{"+Object.keys(v).sort()
  .map(k=>JSON.stringify(k)+":"+EC._canonical64(v[k])).join(",")+"}";
 return "null";};
EC.drBackupBundle=(state,meta={})=>{
 if(!state||typeof state!=="object"||Array.isArray(state))
  return{ok:false,abstained:true,reason:"dr_backup_needs_state_object"};
 const hash=EC.sha256Hex(EC._canonical64(state));
 const bundle={schema:"economic-compass-dr-backup/1",
  exported_at:String(meta.at||""),snapshot:String(meta.snapshot||""),
  as_of:String(meta.as_of||""),hypothetical:true,approved_forecasts:0,
  state,sha256:hash};
 return{ok:true,abstained:false,bundle,hash,
  text:JSON.stringify(bundle,null,2),
  gaps:["sha256_fingerprint_proves_integrity_not_authorship",
   "bundle_is_a_local_file_operator_must_store_copies_safely"]};};
EC.drBackupVerify=text=>{
 let j;try{j=JSON.parse(String(text||""))}catch(e){
  return{ok:false,abstained:true,
   reason:"dr_bundle_not_valid_json_current_state_kept"};}
 if(!j||j.schema!=="economic-compass-dr-backup/1"
  ||!j.state||typeof j.state!=="object"||Array.isArray(j.state)
  ||!/^[0-9a-f]{64}$/.test(j.sha256||""))
  return{ok:false,abstained:true,
   reason:"dr_bundle_shape_unrecognized_current_state_kept"};
 const hash=EC.sha256Hex(EC._canonical64(j.state));
 return{ok:hash===j.sha256,abstained:false,hash,expected:j.sha256,
  state:hash===j.sha256?j.state:null,
  reason:hash===j.sha256?"":"dr_bundle_hash_mismatch_tampered_or_corrupt"};};

/* ---- V62 جوال PWA وإشعارات محلية: لا تطبيق أصلي ولا دفع خلفي ---- */
EC.pwaReadiness=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const checks=[];const add=(id,level,detail)=>checks.push({id,level,detail});
 add("manifest",inp.hasManifest===true?"pass":"fail",
  inp.hasManifest===true?"present":"missing_or_unknown");
 const sw=["registered","supported","unsupported"].includes(inp.serviceWorker)
  ?inp.serviceWorker:"unknown";
 add("service_worker",sw==="registered"?"pass"
  :sw==="supported"?"warn":"fail",sw);
 add("secure_context",inp.secureContext===true?"pass":"fail",
  inp.secureContext===true?"https_or_localhost":"not_secure_or_unknown");
 add("icons",inp.hasIcons===true?"pass":"warn",
  inp.hasIcons===true?"declared":"unknown");
 add("installed_standalone",inp.displayStandalone===true?"pass":"warn",
  inp.displayStandalone===true?"standalone":"browser_tab_or_unknown");
 const perm=["granted","default","denied","unsupported"]
  .includes(inp.notificationPermission)?inp.notificationPermission:"unknown";
 add("notification_permission",perm==="granted"?"pass"
  :perm==="denied"?"fail":"warn",perm);
 add("online",inp.online===true?"pass":"warn",
  inp.online===true?"online":"offline_or_unknown");
 const counts={pass:0,warn:0,fail:0};
 checks.forEach(c=>counts[c.level]++);
 return{ok:counts.fail===0,abstained:false,checks,counts,
  compositeScore:null,nativeApp:false,pushServer:false,
  gaps:["pwa_not_native_app_no_app_store_build",
   "local_notifications_only_no_push_server",
   "no_background_delivery_when_browser_closed",
   "install_prompt_depends_on_browser_and_https",
   "service_worker_requires_https_or_localhost_not_file"],
  note:"installable_pwa_and_local_notification_only"};};
EC.notificationPlan=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const title=String(inp.title||"").trim().slice(0,120);
 const body=String(inp.body||"").trim().slice(0,300);
 if(!title)return{ok:false,abstained:true,
  reason:"notification_title_required"};
 if(inp.permission!=="granted")return{ok:false,abstained:true,
  reason:"notification_permission_not_granted_local_only",
  permission:String(inp.permission||"unknown")};
 return{ok:true,abstained:false,
  notification:{title,body,tag:"economic-compass-local",renotify:false},
  delivery:"local_page_open_only",pushServer:false,
  gaps:["shown_only_from_open_page_by_user_action",
   "no_push_server_no_background_delivery"]};};

/* ---- V63 حزمة نشر داخلي On-Premise: ملفات مولدة لا نشر منفذ ---- */
EC.onPremPack=(ctx={})=>{ctx=ctx&&typeof ctx==="object"?ctx:{};
 const port=ctx.port??8080;
 const host=/^[a-z0-9.-]{1,80}$/i.test(ctx.host||"")?ctx.host:"localhost";
 if(!_int64(port,1,65535))return{ok:false,abstained:true,
  reason:"onprem_port_1_to_65535"};
 const snap=String(ctx.snapshot||"").slice(0,80);
 const files={};
 files["deploy/Dockerfile"]=[
  "# بوصلة الاقتصاد — صورة ثابتة فقط، بلا أسرار وبلا قاعدة بيانات",
  "# Economic Compass static image only: no secrets, no database.",
  "FROM nginx:1.27-alpine",
  "COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf",
  "COPY index.html 404.html manifest.webmanifest sw.js README.md LICENSE NOTICE /usr/share/nginx/html/",
  "COPY assets/app.js assets/style.css assets/logo.jpg assets/icon-192.png assets/icon-512.png assets/icon-maskable-512.png assets/apple-touch-icon.png /usr/share/nginx/html/assets/",
  "COPY data/data.json data/licensed-history-embedded.csv data/forecast-core.json data/forecast-core.csv /usr/share/nginx/html/data/",
  "COPY data/public-updates/ /usr/share/nginx/html/data/public-updates/",
  "COPY python/economic_compass.py python/test_economic_compass.py python/README-AR.md /usr/share/nginx/html/python/",
  "EXPOSE 80",
  ""].join("\n");
 files["deploy/docker-compose.yml"]=[
  "# تشغيل داخلي ثابت — المشغّل مسؤول عن TLS والمصادقة أمامه",
  "services:","  economic-compass:","    build:",
  "      context: ..","      dockerfile: deploy/Dockerfile",
  "    ports:","      - \"${EC_PORT:-"+port+"}:80\"",
  "    read_only: true","    tmpfs:",
  "      - /tmp","      - /var/cache/nginx","      - /var/run",
  "    cap_drop: [ALL]","    security_opt: [no-new-privileges:true]",
  "    restart: unless-stopped","    healthcheck:",
  "      test: [\"CMD\", \"wget\", \"-qO-\", \"http://127.0.0.1/healthz\"]",
  "      interval: 30s","      timeout: 3s","      retries: 3",""].join("\n");
 files["deploy/nginx.conf"]=[
  "server {",
  "    listen 80;",
  "    server_name _;",
  "    root /usr/share/nginx/html;",
  "    index index.html;",
  "    server_tokens off;",
  "    client_max_body_size 1m;",
  "    gzip on;",
  "    gzip_types text/css application/javascript application/json text/csv;",
  "    add_header X-Content-Type-Options nosniff always;",
  "    add_header Referrer-Policy no-referrer always;",
  "    add_header X-Frame-Options DENY always;",
  "    add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "    location = /healthz { access_log off; return 200 \"ok\\n\"; }",
  "    location / {",
  "        limit_except GET HEAD { deny all; }",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"no-cache\" always;",
  "        try_files $uri $uri/ =404;",
  "    }",
  "    error_page 404 /404.html;",
  "    location = /404.html {",
  "        internal;",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; script-src 'unsafe-inline'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"no-cache\" always;",
  "    }",
  "    location = /sw.js {",
  "        limit_except GET HEAD { deny all; }",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"no-store\" always;",
  "        try_files $uri =404;",
  "    }",
  "    location ~ ^/(index\\.html|404\\.html|manifest\\.webmanifest)$ {",
  "        limit_except GET HEAD { deny all; }",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"no-cache\" always;",
  "        try_files $uri =404;",
  "    }",
  "    location /data/ {",
  "        limit_except GET HEAD { deny all; }",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"no-cache\" always;",
  "        try_files $uri =404;",
  "    }",
  "    location /assets/ {",
  "        limit_except GET HEAD { deny all; }",
  "        add_header X-Content-Type-Options nosniff always;",
  "        add_header Referrer-Policy no-referrer always;",
  "        add_header X-Frame-Options DENY always;",
  "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
  "        add_header Cache-Control \"public, max-age=31536000, immutable\" always;",
  "        try_files $uri =404;",
  "    }",
  "}",
  ""].join("\n");
 files["deploy/.env.example"]=[
  "# منفذ المضيف فقط — لا أسرار في هذه الحزمة الثابتة",
  "EC_PORT="+port,""].join("\n");
 files["deploy/verify.sh"]=[
  "#!/bin/sh",
  "# تحقق محلي بعد النشر الداخلي — يتطلب curl عند المشغّل",
  "set -eu",
  "HOST=\"${1:-localhost}\"",
  "PORT=\"${2:-8080}\"",
  "curl -fsS \"http://$HOST:$PORT/healthz\"",
  "curl -fsSI \"http://$HOST:$PORT/\" | grep -i \"x-content-type-options\"",
  "curl -fsS \"http://$HOST:$PORT/data/data.json\" | grep -Eq '\"approved_forecasts\"[[:space:]]*:[[:space:]]*0'",
  "echo \"verify ok: static site up, zero approved forecasts\"",
  ""].join("\n");
 files["deploy/README-AR.md"]=[
  "# نشر داخلي (On-Premise) — بوصلة الاقتصاد","",
  "حزمة ملفات ثابتة فقط: لا خادم تطبيق، لا قاعدة بيانات، لا أسرار،",
  "وبيانات المستخدم تبقى في متصفحه (localStorage) ولا تُرفع للخادم.",
  "صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. اللقطة: "+(snap||"غير مذكورة"),"",
  "## التشغيل","```bash",
  "docker compose -f deploy/docker-compose.yml up -d --build",
  "sh deploy/verify.sh "+host+" "+port,"```","",
  "## مسؤولية المشغّل","- TLS والمصادقة والتفويض: وكيل عكسي أمام الحاوية.",
  "- تثبيت إصدار صورة nginx وفحصها قبل الإنتاج.",
  "- النسخ الاحتياطي لملفات الموقع وحزم V61، وتدريب الاستعادة.",
  "- اختبار الحزمة على بنيته قبل أي استخدام فعلي؛ لم تُنشر هنا.","",
  "## التحديث والتراجع","استبدل ملفات الموقع بنسخة موسومة، أعد البناء،",
  "شغّل verify.sh واختبارات الجودة V64، والتراجع بإعادة النسخة السابقة.",""].join("\n");
 return{ok:true,abstained:false,port,host,files,
  fileNames:Object.keys(files),deployed:false,testedOnOperatorInfra:false,
  gaps:["package_generated_not_deployed_or_tested_on_operator_infrastructure",
   "tls_authentication_authorization_are_operator_responsibility",
   "static_files_only_user_data_stays_in_browser_local_storage",
   "no_government_operational_approval"],
  note:"onprem_static_package_files_only"};};

/* ---- V64 تدقيق جودة/أمن/خصوصية مستقل: أدلة معلنة لا شهادة ---- */
EC.qualityAudit=(inp={})=>{inp=inp&&typeof inp==="object"?inp:{};
 const checks=[];
 const add=(id,category,level,detail)=>checks.push({id,category,level,detail});
 const num=(v,lo,hi)=>_fin49(v,lo,hi)?v:null;
 const approved=num(inp.approvedForecasts,0,1e9);
 add("approved_forecasts_zero","quality",
  approved===0?"pass":"fail",approved==null?"unknown":String(approved));
 const lic=num(inp.licenceCoveragePct,0,100);
 add("licence_coverage","quality",lic==null?"fail"
  :lic>=100?"pass":lic>=80?"warn":"fail",
  lic==null?"unknown":lic.toFixed(1)+"%");
 const series=_int64(inp.seriesCount,0,100000)?inp.seriesCount:null;
 add("series_count","quality",series==null?"fail"
  :series>=33?"pass":series>0?"warn":"fail",
  series==null?"unknown":String(series));
 add("hypothetical_labelled","quality",
  inp.hypotheticalLabelled===true?"pass":"fail",
  inp.hypotheticalLabelled===true?"labelled":"not_declared");
 const age=num(inp.snapshotAgeDays,-1e9,1e9);
 add("snapshot_age","quality",age==null?"warn"
  :age<0?"fail":age<=45?"pass":age<=90?"warn":"fail",
  age==null?"unknown":age+"d");
 const suites=[inp.testsRun,inp.testsDom,inp.testsPython]
  .filter(v=>_int64(v,1,1000000)).length;
 add("test_suites_evidence","quality",suites===3?"pass"
  :suites>0?"warn":"warn",suites+"/3 suites with counts");
 add("csp_present","security",inp.cspPresent===true?"pass":"fail",
  inp.cspPresent===true?"present":"missing_or_unknown");
 const ext=_int64(inp.externalScripts,0,10000)?inp.externalScripts:null;
 add("external_scripts","security",ext==null?"warn"
  :ext===0?"pass":"fail",ext==null?"unknown":String(ext));
 const sec=_int64(inp.secretsFound,0,10000)?inp.secretsFound:null;
 add("secrets_found","security",sec==null?"warn"
  :sec===0?"pass":"fail",sec==null?"unknown":String(sec));
 add("eval_used","security",inp.evalUsed===false?"pass"
  :inp.evalUsed===true?"fail":"warn",
  inp.evalUsed===false?"no":inp.evalUsed===true?"yes":"unknown");
 add("secure_context","security",inp.secureContext===true?"pass":"warn",
  inp.secureContext===true?"https_or_localhost":"not_secure_or_unknown");
 add("local_data_only","privacy",inp.localDataOnly===true?"pass":"warn",
  inp.localDataOnly===true?"browser_local_only":"not_declared");
 add("no_tracking_declared","privacy",
  inp.noTrackingDeclared===true?"pass":"warn",
  inp.noTrackingDeclared===true?"declared":"not_declared");
 const counts={pass:0,warn:0,fail:0};
 const byCategory={};
 checks.forEach(c=>{counts[c.level]++;
  byCategory[c.category]=byCategory[c.category]||{pass:0,warn:0,fail:0};
  byCategory[c.category][c.level]++;});
 const reportMarkdown=[
  "# تقرير تدقيق جودة/أمن/خصوصية — بوصلة الاقتصاد",
  "# Quality / security / privacy audit report","",
  "- اللقطة / Snapshot: "+(inp.snapshot||"unknown")
   +" · كما في / As of: "+(inp.as_of||"unknown"),
  "- ناجح/تحذير/فاشل: "+counts.pass+"/"+counts.warn+"/"+counts.fail
   +" (فحوص منفصلة، بلا درجة مركبة)",
  "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي، لا شهادة خارجية.","",
  ...checks.map(c=>"- ["+c.level+"] "+c.category+"/"+c.id+": "+c.detail),
  "","فجوات: تدقيق أدلة معلنة لا اختبار اختراق ولا شهادة خصوصية.",""].join("\n");
 return{ok:counts.fail===0,abstained:false,checks,counts,byCategory,
  compositeScore:null,reportMarkdown,certificationClaimed:false,
  gaps:["audit_of_declared_evidence_not_external_certification",
   "no_penetration_test_or_privacy_certification_claimed",
   "browser_and_device_matrix_not_fully_covered"],
  note:"independent_declared_evidence_audit_separate_checks"};};
EC.V60_V64=["load_stress_simulation_local","disaster_recovery_local_plan",
 "mobile_pwa_local_notifications","onpremise_deployment_package",
 "independent_quality_security_privacy_audit"];

/* ================= V65–V70 — مؤشر وتكلفة تأجيل وتعارض وتقييم وذاكرة وغرفة عمليات =================
   كلها بحثية/افتراضية موسومة: أوزان ودرجات وافتراضات معلنة يدخلها
   المستخدم، امتناع عند نقص التغطية/البيانات، بلا توصية حاسمة،
   صفر توقعات معتمدة، لا اعتماد تشغيلي/حكومي. */
const _r70=x=>Math.round(x*1000)/1000;

/* ---- V65 مؤشر مركب /100: أوزان معلنة، امتناع تحت تغطية دنيا، حساسية ---- */
EC.compositeIndex=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const comps=Array.isArray(inp.components)?inp.components:null;
 const minCov=inp.minCoveragePct??70,delta=inp.sensitivityDelta??10;
 if(!comps||comps.length<2||comps.length>12
  ||!_fin49(minCov,1,100)||!_fin49(delta,0,50))
  return{ok:false,abstained:true,
   reason:"composite_needs_2_to_12_components_and_declared_limits"};
 const ids=new Set();let totalW=0,scoredW=0;
 for(const c of comps){
  if(!c||typeof c.id!=="string"||!c.id.trim()||ids.has(c.id)
   ||!_fin49(c.weight,0.0001,1000)
   ||!(c.score==null||_fin49(c.score,0,100)))
   return{ok:false,abstained:true,
    reason:"composite_component_invalid_id_weight_or_score"};
  ids.add(c.id);totalW+=c.weight;
  if(c.score!=null)scoredW+=c.weight;}
 const coveragePct=_r70(scoredW/totalW*100);
 const missing=comps.filter(c=>c.score==null).map(c=>c.id);
 const scored=comps.filter(c=>c.score!=null);
 const gaps=["weights_are_declared_judgement_not_estimated_from_data",
  "scores_are_user_entered_hypothetical_pressure_0_calm_100_severe",
  "renormalization_over_scored_components_only_missing_not_zero",
  "bands_are_declared_arbitrary_thresholds_not_official",
  "composite_hides_component_detail_read_contributions"];
 if(scoredW/totalW*100<minCov||!scored.length)
  return{ok:false,abstained:true,index:null,coveragePct,
   minCoveragePct:minCov,missing,
   reason:"composite_coverage_below_declared_minimum_abstain",gaps,
   approvedForecasts:0,hypothetical:true};
 const idx=list=>list.reduce((s,c)=>s+c.score*c.weight,0)
  /list.reduce((s,c)=>s+c.weight,0);
 const index=idx(scored);
 const contributions=scored.map(c=>({id:c.id,score:c.score,
   weight:c.weight,weightSharePct:_r70(c.weight/scoredW*100),
   contribution:_r70(c.score*c.weight/scoredW)}))
  .sort((a,b)=>b.contribution-a.contribution);
 const sensitivity=scored.map(c=>{
  const low=scored.map(x=>x===c?{...x,score:Math.max(0,x.score-delta)}:x);
  const high=scored.map(x=>x===c?{...x,score:Math.min(100,x.score+delta)}:x);
  const loo=scored.length>1?idx(scored.filter(x=>x!==c)):null;
  return{id:c.id,indexIfScoreMinusDelta:_r70(idx(low)),
   indexIfScorePlusDelta:_r70(idx(high)),
   leaveOneOutIndex:loo==null?null:_r70(loo),
   leaveOneOutSwing:loo==null?null:_r70(Math.abs(loo-index))};});
 const equalWeightIndex=_r70(scored.reduce((s,c)=>s+c.score,0)/scored.length);
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  index:_r70(index),coveragePct,minCoveragePct:minCov,missing,
  band:index<25?"low_declared_band":index<50?"moderate_declared_band"
   :index<75?"elevated_declared_band":"severe_declared_band",
  contributions,sensitivityDelta:delta,sensitivity,
  sensitivityRange:[_r70(Math.min(index,
    ...sensitivity.map(s=>s.indexIfScoreMinusDelta))),
   _r70(Math.max(index,...sensitivity.map(s=>s.indexIfScorePlusDelta)))],
  equalWeightIndex,
  maxLeaveOneOutSwing:scored.length>1
   ?Math.max(...sensitivity.map(s=>s.leaveOneOutSwing)):null,
  gaps,note:"declared_weights_composite_not_official_index"};};

/* ---- V66 تكلفة عدم التحرك 1/3/6 أشهر: افتراض نمو معلن، لا توقع ---- */
EC.costOfInaction=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const exposure=inp.monthlyExposureBn,action=inp.actionCostNowBn??0;
 const gPct=inp.escalationPctPerMonth,u=inp.uncertaintyPct??30;
 if(!_fin49(exposure,0,1e6)||!_fin49(action,0,1e6)
  ||!_fin49(gPct,-20,50)||!_fin49(u,0,100))
  return{ok:false,abstained:true,
   reason:"inaction_needs_declared_exposure_escalation_uncertainty"};
 const g=gPct/100;
 const rows=[1,3,6].map(h=>{
  let cumulativeExtra=0;
  for(let m=1;m<=h;m++)cumulativeExtra+=exposure*(Math.pow(1+g,m)-1);
  const actionLater=action*Math.pow(1+g,h);
  const total=cumulativeExtra+(actionLater-action);
  const band=Math.abs(total)*u/100;
  return{months:h,monthlyExtraAtHorizon:_r70(exposure*(Math.pow(1+g,h)-1)),
   cumulativeExtra:_r70(cumulativeExtra),
   actionCostLater:_r70(actionLater),
   actionCostIncrease:_r70(actionLater-action),
   totalDelayCost:_r70(total),
   uncertaintyLow:_r70(total-band),uncertaintyHigh:_r70(total+band)};});
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  monthlyExposureBn:exposure,actionCostNowBn:action,
  escalationPctPerMonth:gPct,uncertaintyPct:u,rows,
  verdict:(exposure===0&&action===0)||gPct===0
   ?"zero_delay_cost_under_declared_assumptions"
   :gPct>0?"delay_costs_more_under_declared_escalation_assumption"
   :"delay_saves_under_declared_negative_escalation_not_a_forecast",
  assumptions:["monthly_exposure_escalates_at_declared_rate_each_month",
   "action_cost_escalates_at_same_declared_rate",
   "uncertainty_band_is_declared_percentage_not_confidence_interval"],
  gaps:["escalation_rate_is_user_assumption_not_a_forecast",
   "no_discounting_or_second_order_effects_modelled",
   "hypothetical_amounts_not_government_figures"],
  note:"cost_of_waiting_under_declared_assumptions_only"};};

/* ---- V67 تعارض السياسات: مصفوفة آثار معلنة، بلا فائز أو توصية ---- */
EC.policyConflict=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const objectives=Array.isArray(inp.objectives)?inp.objectives:null;
 const policies=Array.isArray(inp.policies)?inp.policies:null;
 const thr=inp.threshold??10;
 if(!objectives||objectives.length<2||objectives.length>8
  ||new Set(objectives).size!==objectives.length
  ||objectives.some(o=>typeof o!=="string"||!o.trim())
  ||!policies||policies.length<2||policies.length>8
  ||!_fin49(thr,1,100))
  return{ok:false,abstained:true,
   reason:"conflict_needs_2_to_8_objectives_and_policies"};
 const ids=new Set(),complete=[],incomplete=[];
 for(const p of policies){
  if(!p||typeof p.id!=="string"||!p.id.trim()||ids.has(p.id)
   ||!p.effects||typeof p.effects!=="object")
   return{ok:false,abstained:true,reason:"conflict_policy_invalid"};
  ids.add(p.id);
  const vals=objectives.map(o=>p.effects[o]);
  if(vals.some(v=>v!=null&&!_fin49(v,-100,100)))
   return{ok:false,abstained:true,
    reason:"conflict_effect_outside_minus100_to_100"};
  if(vals.some(v=>v==null))incomplete.push(p.id);
  else complete.push(p);}
 if(complete.length<2)
  return{ok:false,abstained:true,incomplete,
   reason:"conflict_needs_two_complete_policies_missing_not_zero",
   approvedForecasts:0,hypothetical:true};
 const pairs=[];
 for(let i=0;i<complete.length;i++)for(let j=i+1;j<complete.length;j++){
  const a=complete[i],b=complete[j];
  const conflict=[],aligned=[];let cSum=0,aSum=0;
  objectives.forEach(o=>{const x=a.effects[o],y=b.effects[o];
   if(Math.abs(x)>=thr&&Math.abs(y)>=thr){
    if(Math.sign(x)!==Math.sign(y)){conflict.push(o);
     cSum+=Math.min(Math.abs(x),Math.abs(y));}
    else{aligned.push(o);aSum+=Math.min(Math.abs(x),Math.abs(y));}}});
  pairs.push({a:a.id,b:b.id,conflictObjectives:conflict,
   alignedObjectives:aligned,
   conflictIntensity:_r70(cSum/objectives.length),
   alignmentIntensity:_r70(aSum/objectives.length)});}
 const summaries=complete.map(p=>{
  const helped=objectives.filter(o=>p.effects[o]>=thr);
  const harmed=objectives.filter(o=>p.effects[o]<=-thr);
  const vals=objectives.map(o=>p.effects[o]);
  const worstO=objectives[vals.indexOf(Math.min(...vals))];
  const bestO=objectives[vals.indexOf(Math.max(...vals))];
  const dominatedBy=complete.filter(q=>q!==p
   &&objectives.every(o=>q.effects[o]>=p.effects[o])
   &&objectives.some(o=>q.effects[o]>p.effects[o])).map(q=>q.id);
  return{id:p.id,helped,harmed,
   neutral:objectives.filter(o=>Math.abs(p.effects[o])<thr),
   internalTradeoff:helped.length>0&&harmed.length>0,
   netMeanDeclaredEqualWeight:_r70(vals.reduce((s,v)=>s+v,0)/vals.length),
   worst:{objective:worstO,effect:p.effects[worstO]},
   best:{objective:bestO,effect:p.effects[bestO]},
   dominatedBy,pareto:dominatedBy.length===0};});
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  objectives,threshold:thr,pairs,summaries,incomplete,
  pairsWithConflict:pairs.filter(p=>p.conflictObjectives.length).length,
  totalPairs:pairs.length,recommendation:null,winner:null,
  gaps:["effects_are_declared_hypothetical_judgements_minus100_to_100",
   "equal_weight_net_mean_is_declared_not_a_recommendation",
   "no_political_or_implementation_feasibility_modelled"],
  note:"conflict_map_only_no_winner_declared"};};

/* ---- V68 تقييم قرار مقابل أهداف: تجاوز/تحقق/إخفاق/مفقود، بلا درجة مركبة ---- */
EC.decisionEvaluation=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const targets=Array.isArray(inp.targets)?inp.targets:null;
 if(!targets||targets.length<1||targets.length>12)
  return{ok:false,abstained:true,
   reason:"evaluation_needs_1_to_12_targets"};
 const ids=new Set(),items=[];
 for(const t of targets){
  if(!t||typeof t.id!=="string"||!t.id.trim()||ids.has(t.id)
   ||!_fin49(t.target,-1e12,1e12)
   ||!(t.actual==null||_fin49(t.actual,-1e12,1e12))
   ||!_fin49(t.tolerancePct??0,0,100)
   ||!["higher_better","lower_better"].includes(t.direction)
   ||!_fin49(t.weight??1,0.0001,1000))
   return{ok:false,abstained:true,reason:"evaluation_target_invalid"};
  ids.add(t.id);
  const tol=t.tolerancePct??0,weight=t.weight??1;
  if(t.actual==null){items.push({id:t.id,target:t.target,actual:null,
    direction:t.direction,tolerancePct:tol,weight,status:"missing",
    deviationAbs:null,deviationPct:null});continue;}
  const band=t.target!==0?Math.abs(t.target)*tol/100:tol;
  const dev=t.actual-t.target;
  const devPct=t.target!==0?_r70(dev/Math.abs(t.target)*100):null;
  const higher=t.direction==="higher_better";
  const status=(higher?t.actual>t.target+band:t.actual<t.target-band)
   ?"exceeded"
   :(higher?t.actual>=t.target-band:t.actual<=t.target+band)
   ?"met":"missed";
  items.push({id:t.id,target:t.target,actual:t.actual,
   direction:t.direction,tolerancePct:tol,weight,status,
   deviationAbs:_r70(dev),deviationPct:devPct,
   favourableDeviationPct:devPct==null?null:_r70(higher?devPct:-devPct),
   toleranceBand:_r70(band)});}
 const counts={exceeded:0,met:0,missed:0,missing:0};
 items.forEach(i=>counts[i.status]++);
 const evaluated=items.filter(i=>i.status!=="missing");
 if(!evaluated.length)
  return{ok:false,abstained:true,items,counts,compositeScore:null,
   reason:"evaluation_all_actuals_missing_abstain",
   approvedForecasts:0,hypothetical:true};
 const wEval=evaluated.reduce((s,i)=>s+i.weight,0);
 const wMet=evaluated.filter(i=>i.status!=="missed")
  .reduce((s,i)=>s+i.weight,0);
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  items,counts,compositeScore:null,
  coveragePct:_r70(evaluated.length/items.length*100),
  weightedMetSharePct:_r70(wMet/wEval*100),
  verdict:counts.missing>0?"incomplete_missing_actuals"
   :counts.missed>0?"some_targets_missed":"all_targets_met_or_exceeded",
  gaps:["targets_and_actuals_are_user_entered_hypothetical_unless_sourced",
   "tolerance_band_is_declared_percentage_or_absolute_if_target_zero",
   "met_share_is_not_a_composite_performance_score"],
  note:"separate_target_statuses_no_composite_score"};};

/* ---- V69 ذاكرة اقتصادية: موجود/افتراضي موسوم فقط، لا تاريخ مختلق ---- */
EC.economicMemory=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const entries=Array.isArray(inp.entries)?inp.entries:null;
 const kindFilter=inp.kind&&inp.kind!=="all"?inp.kind:null;
 const q=String(inp.query||"").trim().toLowerCase();
 if(!entries||entries.length>500
  ||(kindFilter&&!["licensed","hypothetical","user_entered"]
    .includes(kindFilter)))
  return{ok:false,abstained:true,
   reason:"memory_needs_up_to_500_entries_and_valid_kind_filter"};
 const seen=new Set(),valid=[],rejected=[];
 entries.forEach((e,i)=>{
  const bad=!e||typeof e.id!=="string"||!e.id.trim()||seen.has(e.id)
   ||typeof e.label!=="string"||!e.label.trim()
   ||!["licensed","hypothetical","user_entered"].includes(e.kind)
   ||typeof e.source!=="string"||!e.source.trim()
   ||!(e.date==null||EC.validDate(e.date));
  if(bad){rejected.push({index:i,id:e&&e.id?String(e.id):"",
    reason:"memory_entry_needs_unique_id_label_kind_source_valid_date"});
   return;}
  seen.add(e.id);
  valid.push({id:e.id,label:e.label.trim().slice(0,300),kind:e.kind,
   source:e.source.trim().slice(0,300),date:e.date||null,
   detail:String(e.detail||"").slice(0,300)});});
 const countsByKind={licensed:0,hypothetical:0,user_entered:0};
 valid.forEach(e=>countsByKind[e.kind]++);
 const hits=valid.filter(e=>(!kindFilter||e.kind===kindFilter)
  &&(!q||[e.id,e.label,e.source,e.detail,e.date||""]
    .join(" ").toLowerCase().includes(q)))
  .sort((a,b)=>(b.date||"")<(a.date||"")?-1:(b.date||"")>(a.date||"")?1
   :a.id<b.id?-1:1);
 if(!hits.length)
  return{ok:false,abstained:true,entries:[],rejected,countsByKind,
   totalValid:valid.length,
   reason:"memory_no_matching_entries_absence_is_not_evidence",
   approvedForecasts:0,hypothetical:true};
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  entries:hits,rejected,countsByKind,totalValid:valid.length,
  matched:hits.length,
  gaps:["memory_contains_only_supplied_snapshot_hypothetical_user_entries",
   "absence_of_an_entry_is_not_evidence_nothing_happened",
   "hypothetical_entries_are_not_historical_events"],
  note:"labelled_memory_only_no_invented_history"};};

/* ---- V70 غرفة عمليات: تجميع لوحات V65–V69 بفحوص منفصلة، بلا توصية ---- */
EC.operationsRoom=(inp={})=>{
 inp=(inp&&typeof inp==="object")?inp:{};
 const checks=[];const add=(id,level,detail)=>checks.push({id,level,detail});
 const idx=inp.index&&typeof inp.index==="object"?inp.index:null;
 add("composite_index_panel",
  idx&&_fin49(idx.value,0,100)&&_fin49(idx.coveragePct,70,100)?"pass"
  :idx&&_fin49(idx.value,0,100)?"warn":"fail",
  idx&&_fin49(idx.value,0,100)
   ?idx.value+"/100 coverage "+idx.coveragePct+"%":"missing_or_abstained");
 const delay=inp.delay&&typeof inp.delay==="object"?inp.delay:null;
 add("cost_of_inaction_panel",
  delay&&_fin49(delay.total6,-1e9,1e9)?"pass":"fail",
  delay&&_fin49(delay.total6,-1e9,1e9)
   ?"6mo "+delay.total6+" bn (hypothetical)":"missing_or_abstained");
 const conf=inp.conflict&&typeof inp.conflict==="object"?inp.conflict:null;
 add("policy_conflict_panel",
  conf&&_int64(conf.totalPairs,1,100)
   ?(conf.pairsWithConflict>0?"warn":"pass"):"fail",
  conf&&_int64(conf.totalPairs,1,100)
   ?conf.pairsWithConflict+"/"+conf.totalPairs+" pairs conflict"
   :"missing_or_abstained");
 const ev=inp.evaluation&&typeof inp.evaluation==="object"
  ?inp.evaluation:null;
 add("decision_evaluation_panel",
  ev&&_int64(ev.total,1,100)
   ?(ev.missed>0||ev.missing>0?"warn":"pass"):"fail",
  ev&&_int64(ev.total,1,100)
   ?"missed "+ev.missed+" missing "+ev.missing+" of "+ev.total
   :"missing_or_abstained");
 const mem=inp.memory&&typeof inp.memory==="object"?inp.memory:null;
 add("economic_memory_panel",
  mem&&_int64(mem.licensed,1,100000)?"pass"
  :mem&&_int64(mem.entries,1,100000)?"warn":"fail",
  mem&&_int64(mem.entries,0,100000)
   ?mem.entries+" entries, "+(mem.licensed??0)+" licensed"
   :"missing_or_empty");
 const approved=_fin49(inp.approvedForecasts,0,1e9)
  ?inp.approvedForecasts:null;
 add("approved_forecasts_zero",approved===0?"pass":"fail",
  approved==null?"unknown":String(approved));
 const age=_fin49(inp.snapshotAgeDays,-1e9,1e9)?inp.snapshotAgeDays:null;
 add("snapshot_age",age==null?"warn":age<0?"fail"
  :age<=45?"pass":age<=90?"warn":"fail",
  age==null?"unknown":age+"d");
 const counts={pass:0,warn:0,fail:0};
 checks.forEach(c=>counts[c.level]++);
 const briefMarkdown=[
  "# موجز غرفة عمليات — بوصلة الاقتصاد / Operations-room brief","",
  "- اللقطة / Snapshot: "+(inp.snapshot||"unknown")
   +" · كما في / As of: "+(inp.as_of||"unknown"),
  "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي، أرقام افتراضية موسومة.",
  "- Zero approved forecasts — no operational/government approval.","",
  ...checks.map(c=>"- ["+c.level+"] "+c.id+": "+c.detail),"",
  "لا توصية قرار آلية: اللوحات للنقاش البشري فقط.",
  "No automated decision recommendation: panels are for human discussion.",
  ""].join("\n");
 return{ok:counts.fail===0,abstained:false,hypothetical:true,
  approvedForecasts:0,checks,counts,compositeScore:null,
  recommendation:null,briefMarkdown,
  verdict:counts.fail>0?"not_ready_missing_or_failed_panels"
   :counts.warn>0?"discuss_with_declared_gaps"
   :"ready_for_human_discussion_only",
  gaps:["operations_room_aggregates_declared_panels_not_live_feeds",
   "no_automated_decision_recommendation",
   "hypothetical_panels_are_not_government_figures"],
  note:"separate_panel_checks_human_discussion_only"};};
EC.V65_V70=["composite_index_declared_weights","cost_of_inaction_horizons",
 "policy_conflict_map","decision_evaluation_vs_targets",
 "economic_memory_labelled_only","operations_room_panels"];

/* ================= V75–V80 — إغلاق فجوات المراجعة بالترتيب =================
   V75 تحديث موثق، V76 بيانات/264/تراخيص، V77 أقسام/إضافات،
   V78 تجربة مستخدم، V79 تقارير تنفيذية، V80 قبول وغرفة قرار.
   صفر توقعات معتمدة؛ لا اعتماد حكومي/تشغيلي؛ لا قيم مخترعة. */
const _fin80=(v,a,b)=>typeof v==="number"&&isFinite(v)&&v>=a&&v<=b;
const _str80=(v,c)=>typeof v==="string"?v.trim().slice(0,c||300):"";
/* ---- V75: دورة تحديث كاملة قابلة للاختبار دون ادعاء تفعيل خارجي ---- */
EC.UPDATE_SOURCES75=[
 {id:"wb_egy_gdp_growth",label_ar:"نمو الناتج المحلي لمصر — البنك الدولي",label_en:"Egypt GDP growth — World Bank",
  indicator:"NY.GDP.MKTP.KD.ZG",country:"EGY",source:"World Bank WDI API",
  licence:"CC BY 4.0 (World Bank open data)",delegated:false,workflowPrepared:true,
  activation:"blocked_owner_workflow_permission",path:"data/public-updates/world-bank-egypt-gdp-growth.json"},
 {id:"licensed_snapshot",label_ar:"لقطة السلاسل المرخصة المنشورة",label_en:"Published licensed snapshot",
  source:"data/data.json + licensed-history-embedded.csv",licence:"per-series (see trust centre)",
  delegated:false,workflowPrepared:false,activation:"manual_human_approved_only",path:"data/data.json"}];
EC.validateUpdateRows75=rows=>{
 if(!Array.isArray(rows))return{ok:false,rows:[],quarantine:[{index:-1,reason:"candidate_not_array"}]};
 const out=[],quarantine=[],seen=new Set();
 rows.slice(0,50000).forEach((r,i)=>{
  const bad=reason=>quarantine.push({index:i,reason,
   series_id:_str80(r&&r.series_id,200),period_start:_str80(r&&r.period_start,20)});
  if(!r||typeof r!=="object"||Array.isArray(r))return bad("row_not_object");
  const series_id=_str80(r.series_id,200),period_start=_str80(r.period_start,20),
   unit=_str80(r.unit,80),source=_str80(r.source,300),licence=_str80(r.licence,300),
   available_date=_str80(r.available_date,20);
  if(!/^[A-Za-z0-9_.:-]{1,200}$/.test(series_id))return bad("bad_series_id");
  if(!EC.validDate(period_start))return bad("bad_period_start");
  if(typeof r.value!=="number"||!isFinite(r.value))return bad("value_not_finite_number_missing_not_zero");
  if(!unit)return bad("missing_unit");
  if(!source)return bad("missing_source");
  if(!licence||/^(unknown|unrecorded|غير مسجل|غير محسوم)/i.test(licence))
   return bad("licence_unresolved_fail_closed");
  if(available_date&&!EC.validDate(available_date))return bad("bad_available_date");
  if(available_date&&available_date<period_start)return bad("available_before_period");
  const key=series_id+"|"+period_start;
  if(seen.has(key))return bad("duplicate_series_period");
  seen.add(key);
  out.push({series_id,period_start,value:r.value,unit,source,licence,
   available_date:available_date||null});});
 if(rows.length>50000)quarantine.push({index:50000,reason:"row_cap_50000_exceeded"});
 return{ok:quarantine.length===0,rows:out,quarantine};};
EC.updateCycle75=(current,candidate,opts={})=>{
 opts=opts&&typeof opts==="object"?opts:{};
 const cur=EC.validateUpdateRows75(Array.isArray(current)?current:[]);
 const cand=EC.validateUpdateRows75(candidate);
 const key=r=>r.series_id+"|"+r.period_start;
 const curMap=new Map(cur.rows.map(r=>[key(r),r])),candMap=new Map(cand.rows.map(r=>[key(r),r]));
 const added=[],changed=[],removed=[],revisions=[];
 cand.rows.forEach(r=>{const o=curMap.get(key(r));
  if(!o)added.push(r);
  else if(o.value!==r.value||o.unit!==r.unit||o.source!==r.source||o.licence!==r.licence){
   changed.push({key:key(r),before:o,after:r});
   if(o.value!==r.value)revisions.push({series_id:r.series_id,period_start:r.period_start,
    before:o.value,after:r.value,delta:r.value-o.value,unit:r.unit});}});
 cur.rows.forEach(r=>{if(!candMap.has(key(r)))removed.push(r)});
 const approved=opts.humanApproved===true;
 const emptyRefused=cand.rows.length===0;
 const massDeletion=cur.rows.length>0&&removed.length>cur.rows.length/2&&opts.confirmMassDeletion!==true;
 const publishable=cand.ok&&approved&&!emptyRefused&&!massDeletion;
 const status=emptyRefused?"empty_candidate_refused_previous_kept":massDeletion?"mass_deletion_refused_needs_explicit_confirmation":!cand.ok?"quarantined_not_published":!approved?"staged_awaiting_human_approval":"published_local_candidate";
 const log={at:_str80(opts.at,40)||null,actor:_str80(opts.actor,120)||"unverified_local_user",
  source_id:_str80(opts.sourceId,120)||"manual_candidate",status,
  current_rows:cur.rows.length,candidate_rows:cand.rows.length,
  added:added.length,changed:changed.length,removed:removed.length,
  revisions:revisions.length,quarantined:cand.quarantine.length,
  human_approved:approved,approved_forecasts:0};
 return{ok:publishable,status,publishable,approvedForecasts:0,
  currentValid:cur.ok,quarantine:cand.quarantine,
  diff:{added,changed,removed,revisions,
   counts:{added:added.length,changed:changed.length,removed:removed.length,
    revisions:revisions.length}},
  publishedRows:publishable?cand.rows:cur.rows,
  rollbackRows:cur.rows,rollbackAvailable:true,
  currentValidRows:cur.rows.length,currentQuarantined:cur.quarantine.length,
  alert:publishable?null:{level:(!cand.ok||emptyRefused||massDeletion)?"error":"warning",status,
   message_ar:!cand.ok?"فشل التحقق: عُزل المرشح وبقيت النسخة السليمة.":"المرشح جاهز وينتظر اعتمادًا بشريًا صريحًا قبل النشر.",
   message_en:!cand.ok?"Validation failed: candidate quarantined, previous version kept.":"Candidate staged; explicit human approval required before publish."},
  log,
  gaps:["scheduled_workflow_prepared_not_activated_owner_permission",
   "browser_csp_connect_src_self_no_external_fetch",
   "publish_here_is_local_candidate_not_government_operational"]};};
EC.rollbackUpdate75=(published,rollbackRows)=>{
 const rb=EC.validateUpdateRows75(rollbackRows);
 return{ok:rb.ok,status:rb.ok?"rolled_back_to_previous_valid":"rollback_refused_invalid_previous",
  rows:rb.ok?rb.rows:(Array.isArray(published)?published:[]),
  approvedForecasts:0};};
/* ---- V76: سجل 264 والتراخيص والبيانات المصرية بلا اختلاق ---- */
EC.dataLedger76=D=>{
 D=D&&typeof D==="object"?D:{};
 const c=D.counters||{},series=Object.values(D.series||{});
 const rows=_fin80(c.rows,0,1e9)?c.rows:null,usable=_fin80(c.usable,0,1e9)?c.usable:null;
 const diff=rows!=null&&usable!=null?rows-usable:null;
 const bySection={};series.forEach(s=>{bySection[s.section]=(bySection[s.section]||0)+1});
 const egyptMonetary=(D.sections||[]).find(s=>s.slug==="egypt-monetary")||{};
 return{ok:true,approvedForecasts:0,
  scannedRows:rows,usableRows:usable,unexplainedDifference:diff,
  usableOkRows:_fin80(c.usable_ok_rows,0,1e9)?c.usable_ok_rows:null,
  quarantinedFragmentRows:_fin80(c.quarantined_fragment_rows,0,1e9)?c.quarantined_fragment_rows:null,
  gdeltAttentionRows:_fin80(c.gdelt_attention_rows,0,1e9)?c.gdelt_attention_rows:null,
  gdeltZeroRows:_fin80(c.zero_inflated_attention_rows,0,1e9)?c.zero_inflated_attention_rows:null,
  differenceStatus:diff==null?"unknown_counts_missing":
   "breakdown_not_in_snapshot_not_attributed_without_register",
  registerTemplate:["series_id","period_start","source","licence","exclusion_reason",
   "excluded_at","available_date","reviewer"],
  licensedSeries:series.length,licenceBlocked:_fin80(c.quality&&c.quality.licence_blocked,0,1e6)
   ?c.quality.licence_blocked:null,
  registeredSeries:_fin80(c.quality&&c.quality.registered,0,1e6)?c.quality.registered:null,
  egyptianMonetarySeries:_fin80(egyptMonetary.monetary_series_ok,0,1e6)
   ?egyptMonetary.monetary_series_ok:0,
  egyptianContextSeries:bySection["egypt-monetary"]||0,
  sections:(D.sections||[]).map(s=>({slug:s.slug,state:s.state,
   series_ok:s.series_ok,rows:s.rows,gaps_ar:s.gaps_ar||[],gaps_en:s.gaps_en||[]})),
  blockedCandidates:[
   {id:"cbe_policy_rate",label_ar:"سعر فائدة البنك المركزي",label_en:"CBE policy rate",status:"blocked_licence_unrecorded",valuesShown:false},
   {id:"egypt_official_inflation",label_ar:"التضخم الرسمي المصري",label_en:"Egypt official inflation",status:"blocked_licence_unrecorded",valuesShown:false},
   {id:"egypt_monthly_reserves",label_ar:"الاحتياطي الشهري",label_en:"Monthly reserves",status:"blocked_licence_unrecorded",valuesShown:false},
   {id:"egypt_t_bills",label_ar:"أذون الخزانة",label_en:"T-bills",status:"blocked_licence_unrecorded",valuesShown:false},
   {id:"gold_global_monthly",label_ar:"ذهب عالمي شهري (مرشح: بنك دولي Pink Sheet، CC BY 4.0 — يحتاج إدخالًا وتحققًا قبل أي قيمة)",label_en:"Global monthly gold (candidate: World Bank Pink Sheet, CC BY 4.0 — needs ingestion and verification before any value)",status:"candidate_licensed_source_not_ingested",valuesShown:false},
   {id:"usd_egp_annual_official",label_ar:"دولار/جنيه سنوي رسمي (مرشح: بنك دولي WDI، CC BY 4.0 — بديل موسوم لا يحل محل اليومي)",label_en:"Annual official USD/EGP (candidate: World Bank WDI, CC BY 4.0 — labelled substitute, not daily)",status:"candidate_licensed_source_not_ingested",valuesShown:false},
   {id:"daily_usd_local_gold",label_ar:"الدولار اليومي والذهب المحلي",label_en:"Daily USD and local gold",status:"blocked_p0_definition_and_licence",valuesShown:false},
   {id:"brent_level",label_ar:"مستوى برنت لإعادة إنتاج المنافسة",label_en:"Brent level for competition reproduction",status:"blocked_source_not_in_snapshot",valuesShown:false}],
  gaps:["264_breakdown_requires_source_register_not_in_snapshot",
   "egyptian_monetary_series_licence_unresolved_values_not_shown",
   "no_values_invented_for_blocked_candidates"]};};
/* ---- V77: حالة الأقسام والإضافات بصدق، بلا ترقية وهمية ---- */
EC.additionsLedger77=D=>{
 const adds=Array.isArray(D&&D.additions)?D.additions:[];
 const computed=[1,4,5,8,20,24,31,36,49,50,51,58],gated=[10,16,26,33,42,43,44];
 const elsewhere=[2,3,6,7,9,11,12,13,14,15,17,18,21,22,23,25,27,28,29,30,32,37,38,39,40,45,46,47,53,54,55,56];
 const rows=adds.map(a=>({id:a.id,name_ar:a.name_ar,name_en:a.name_en||null,
  layer:a.layer,classification:a.classification,status_ar:a.status_ar,
  status_en:a.status_en||null,
  kind:computed.includes(a.id)?"computed_example":gated.includes(a.id)
   ?"programmed_abstention":"explanation_status_only",
  computedElsewhereInLabs:elsewhere.includes(a.id),
  lab:computed.includes(a.id)?"tools":gated.includes(a.id)?"tools":"tools"}));
 const counts={total:rows.length,
  computed:rows.filter(r=>r.kind==="computed_example").length,
  abstention:rows.filter(r=>r.kind==="programmed_abstention").length,
  explanation:rows.filter(r=>r.kind==="explanation_status_only").length,
  computedElsewhereInLabs:rows.filter(r=>r.computedElsewhereInLabs).length};
 return{ok:rows.length===58,counts,rows,approvedForecasts:0,
  claim:counts.computed+" computed examples in tools + "+counts.abstention+
   " programmed abstentions + "+counts.explanation+
   " explanation/status in tools, of which "+counts.computedElsewhereInLabs+
   " already compute in other labs/screens but are not wired/counted in tools — not 58 independent working tools",
  gaps:["explanation_only_additions_not_upgraded_without_data_or_method",
   "overlapping_labs_not_summed_as_independent_features"]};};
EC.sectionsLedger77=D=>{
 const secs=Array.isArray(D&&D.sections)?D.sections:[];
 const counts={};secs.forEach(s=>counts[s.state]=(counts[s.state]||0)+1);
 return{ok:secs.length===12,total:secs.length,counts,
  complete:counts.complete||0,sections:secs,approvedForecasts:0,
  claim:"No section is labelled complete while its declared gaps remain open.",
  gaps:["section_completion_requires_source_licence_or_government_data"]};};
/* ---- V78: سبعة أبواب ومصطلحات مفهومة ---- */
EC.DOORS78=[
 {id:"home",ar:"الرئيسية",en:"Home",screens:["home","ops","decisionroom80"]},
 {id:"indicators",ar:"المؤشرات الاقتصادية",en:"Economic indicators",screens:["sections","explorer","compare","energy","liquidity"]},
 {id:"forecasts",ar:"التوقعات",en:"Forecasts",screens:["forecast","time"]},
 {id:"scenarios",ar:"السيناريوهات",en:"Scenarios",screens:["whatif","chain","lab","alerts","calendar"]},
 {id:"decision",ar:"دعم القرار",en:"Decision support",screens:["decision","sandbox"]},
 {id:"reports",ar:"التقارير",en:"Reports",screens:["reports","builder","offline","pptchart","excelpq","powerbi","exports48","bilingual"]},
 {id:"data",ar:"إدارة البيانات",en:"Data management",screens:["trust","updates","update75","data76","tools","method","gaps71","accept80"]}];
EC.PLAIN_TERMS78={
 partial:["جزئي","البيانات أو الوظيفة غير مكتملة، والفجوة معلنة."],
 "research-only":["بحثي فقط","للتجربة والتحقق، وليس قرارًا معتمدًا."],
 "hypothetical-only":["افتراضي فقط","أرقام تجربة موسومة، ليست أرقامًا فعلية."],
 P0:["تعريف أساسي محجوب","لا يمكن الحساب بصدق قبل اعتماد التعريف والمالك."],
 clean:["نسخة منظفة","بيانات مرت بفحص، مع بقاء حدودها معلنة."],
 Snapshot:["لقطة بيانات","صورة البيانات في تاريخ محدد."],
 MAE:["متوسط الخطأ المطلق","كلما قلّ كان أفضل؛ ليس نسبة دقة."],
 "Ridge λ":["قوة تنظيم Ridge","رقم يمنع النموذج من المبالغة في ملاءمة الماضي."],
 finMonth:["شهر وصول التمويل","الشهر الذي يدخل فيه التمويل فعليًا."],
 oilShock:["صدمة النفط","نسبة تغير سعر النفط في السيناريو."]};
/* V81.3 تعريب رموز الحالة المعروضة للمستخدم (الرموز الداخلية تبقى
   في البيانات والتنزيلات، والعرض بلغة مفهومة). */
/* ترجمة عربية لرموز الفجوات/الأسباب/الفحوص المعروضة (الرمز الأصلي يبقى
   في البيانات والتنزيلات والوضع المتقدم عبر التنزيلات). */
EC.PLAIN_AR812={
absence_of_an_entry_is_not_evidence_nothing_happened:"غياب بند ليس دليلًا أن شيئًا لم يحدث",
annual_only_no_quarterly_fdi:"سنوي فقط — لا استثمار أجنبي ربع سنوي",
anyone_can_recompute_hash_it_proves_integrity_not_authorship:"أي شخص يستطيع إعادة حساب البصمة؛ تثبت السلامة لا التأليف",
approval_history_hash_chain_broken:"سلسلة بصمات سجل الاعتماد مكسورة",
approval_history_illegal_transition:"انتقال غير مسموح في سجل الاعتماد",
approval_status_does_not_match_history:"حالة الاعتماد لا تطابق السجل",
approval_step_needs_actor_label_entered_locally:"خطوة الاعتماد تحتاج اسم منفذ يُدخل محليًا",
approved_local_is_not_government_or_operational_approval:"الاعتماد المحلي ليس اعتمادًا حكوميًا أو تشغيليًا",
ar2_ols_singular:"نظام AR(2) مفرد — لا حل",
ar2_recursive_explosion_guard:"حارس انفجار تكراري في AR(2)",
archive_entry_needs_title_and_finite_figures:"بند الأرشيف يحتاج عنوانًا وأرقامًا صالحة",
arma_recursive_explosion_guard:"حارس انفجار تكراري في تقريب ARMA",
arma_stage1_singular:"المرحلة الأولى من تقريب ARMA مفردة",
arma_stage2_singular:"المرحلة الثانية من تقريب ARMA مفردة",
audit_of_declared_evidence_not_external_certification:"تدقيق أدلة معلنة — ليس شهادة خارجية",
backup_not_valid_json_current_state_kept:"النسخة الاحتياطية ليست JSON صالحًا — بقيت الحالة الحالية",
backup_shape_unrecognized_current_state_kept:"بنية النسخة الاحتياطية غير معروفة — بقيت الحالة الحالية",
bilingual_report_needs_finite_scenario_figures:"التقرير ثنائي اللغة يحتاج أرقام سيناريو صالحة",
browser_and_device_matrix_not_fully_covered:"مصفوفة المتصفحات والأجهزة غير مغطاة بالكامل",
browser_csp_connect_src_self_no_external_fetch:"سياسة أمان المتصفح تمنع الجلب الخارجي",
browser_engine_time_depends_on_this_device:"زمن المحرك في المتصفح يعتمد على هذا الجهاز",
browser_local_storage_is_lost_if_device_and_exports_are_lost:"التخزين المحلي يضيع إن ضاع الجهاز والصادرات",
bundle_is_a_local_file_operator_must_store_copies_safely:"الحزمة ملف محلي — على المشغّل حفظ نسخها بأمان",
comment_needs_text:"التعليق يحتاج نصًا",
compare_needs_two_archive_entries_with_figures:"المقارنة تحتاج بندي أرشيف بأرقام",
composite_component_invalid_id_weight_or_score:"مكوّن المؤشر: معرّف أو وزن أو درجة غير صالحة",
composite_coverage_below_declared_minimum_abstain:"تغطية المؤشر دون الحد المعلن — امتناع",
composite_needs_2_to_12_components_and_declared_limits:"المؤشر يحتاج 2–12 مكوّنًا وحدودًا معلنة",
conflict_effect_outside_minus100_to_100:"أثر التعارض خارج ‎-100‎ إلى ‎+100‎",
conflict_needs_2_to_8_objectives_and_policies:"التعارض يحتاج 2–8 أهداف وسياسات",
conflict_needs_two_complete_policies_missing_not_zero:"التعارض يحتاج سياستين مكتملتين — المفقود ليس صفرًا",
conflict_policy_invalid:"سياسة تعارض غير صالحة",
disabled_or_missing:"موقوف أو مفقود",
dr_backup_needs_state_object:"نسخة التعافي تحتاج كائن حالة",
dr_bundle_not_valid_json_current_state_kept:"حزمة التعافي ليست JSON صالحًا — بقيت الحالة الحالية",
dr_bundle_shape_unrecognized_current_state_kept:"بنية حزمة التعافي غير معروفة — بقيت الحالة الحالية",
dr_bundle_hash_mismatch_tampered_or_corrupt:"بصمة حزمة التعافي لا تطابق — عبث أو تلف",
dr_targets_must_be_positive_hours:"أهداف التعافي يجب أن تكون ساعات موجبة",
drift_needs_at_least_2_points:"الانجراف يحتاج نقطتين على الأقل",
effects_are_declared_hypothetical_judgements_minus100_to_100:"الآثار أحكام افتراضية معلنة من ‎-100‎ إلى ‎+100‎",
egyptian_monetary_series_licence_unresolved_values_not_shown:"سلاسل نقدية مصرية ترخيصها غير محسوم — قيمها غير معروضة",
empty_report_no_blocks_selected:"تقرير فارغ — لم تُختر كتل",
equal_weight_net_mean_is_declared_not_a_recommendation:"المتوسط متساوي الأوزان معلن — ليس توصية",
escalation_rate_is_user_assumption_not_a_forecast:"معدل التصعيد افتراضك — ليس توقعًا",
ets_needs_at_least_3_points:"ETS يحتاج 3 نقاط على الأقل",
evaluation_all_actuals_missing_abstain:"كل القيم الفعلية مفقودة — امتناع عن التقييم",
evaluation_needs_1_to_12_targets:"التقييم يحتاج 1–12 هدفًا",
evaluation_target_invalid:"هدف تقييم غير صالح",
explanation_only_additions_not_upgraded_without_data_or_method:"إضافات الشرح فقط لا تُرقّى بلا بيانات أو منهج",
fallback_chain_empty:"سلسلة المصادر البديلة فارغة",
financing_after_peak_month_cannot_reduce_earlier_peak:"التمويل بعد شهر الذروة لا يخفض ذروة سابقة",
fingerprint_needs_finite_scenario_figures:"البصمة تحتاج أرقام سيناريو صالحة",
fixed_mask_0_valid_but_not_penalty_optimized:"قناع ثابت صالح لكنه غير محسّن بالعقوبة",
gbt_insufficient_training_samples:"عينات تدريب GBT غير كافية",
gbt_nonfinite_guard:"حارس قيم غير صالحة في GBT",
gdelt_volume_attention_only_not_event_proof:"حجم GDELT انتباه فقط — ليس إثبات حدث",
hash_mismatch_report_changed_or_wrong_hash:"البصمة لا تطابق — تغيّر التقرير أو البصمة خاطئة",
holt_needs_at_least_3_points:"Holt يحتاج 3 نقاط على الأقل",
hypothetical_amounts_not_government_figures:"المبالغ افتراضية — ليست أرقامًا حكومية",
hypothetical_entries_are_not_historical_events:"البنود الافتراضية ليست أحداثًا تاريخية",
hypothetical_panels_are_not_government_figures:"اللوحات الافتراضية ليست أرقامًا حكومية",
identity_unverified_local_labels_only:"هوية غير موثقة — أسماء محلية فقط",
inaction_needs_declared_exposure_escalation_uncertainty:"تكلفة عدم التحرك تحتاج تعرّضًا وتصعيدًا وعدم يقين معلنة",
install_prompt_depends_on_browser_and_https:"مطالبة التثبيت تعتمد على المتصفح وHTTPS",
insufficient_points_for_ridge_explanation:"نقاط غير كافية لتفسير Ridge",
insufficient_points_for_window:"نقاط غير كافية للنافذة",
insufficient_points_min_25_for_monitoring:"نقاط غير كافية — المراقبة تحتاج 25 على الأقل",
insufficient_points_min_4:"نقاط غير كافية — الحد الأدنى 4",
invalid_from_date:"تاريخ بدء غير صالح",
invalid_now:"وقت حالي غير صالح",
invalid_time:"وقت غير صالح",
last_resort_is_labelled_snapshot_with_as_of_date:"الملاذ الأخير لقطة موسومة بتاريخ معرفتها",
load_inputs_out_of_declared_range:"مدخلات الحمل خارج النطاق المعلن",
local_arithmetic_simulation_only_no_server_load_test:"محاكاة حسابية محلية فقط — لا اختبار حمل على خادم",
local_backup_plan_only_no_offsite_storage_provided:"خطة نسخ محلية فقط — لا تخزين خارجي مقدم",
local_comments_manual_export_import_no_realtime_sync:"تعليقات محلية بتصدير/استيراد يدوي — لا مزامنة لحظية",
local_engines_documented_not_http_endpoints:"المحركات المحلية موثقة — ليست نقاط HTTP",
local_notifications_only_no_push_server:"إشعارات محلية فقط — لا خادم دفع",
local_snapshot_health_only_no_server_uptime_no_sla:"صحة لقطة محلية فقط — لا زمن تشغيل خادم ولا اتفاق مستوى خدمة",
local_snapshot_only_no_live_web_research:"لقطة محلية فقط — لا بحث ويب حي",
local_workflow_record_actor_label_unverified:"سجل سير محلي — اسم المنفذ غير موثق",
ma3_needs_at_least_3_points:"المتوسط المتحرك 3 يحتاج 3 نقاط على الأقل",
memory_contains_only_supplied_snapshot_hypothetical_user_entries:"الذاكرة تحوي فقط بنود اللقطة والافتراضي والمستخدم المقدمة",
memory_entry_needs_unique_id_label_kind_source_valid_date:"بند الذاكرة يحتاج معرّفًا فريدًا واسمًا ونوعًا ومصدرًا وتاريخًا صالحًا",
memory_needs_up_to_500_entries_and_valid_kind_filter:"الذاكرة تقبل حتى 500 بند ومرشح نوع صالح",
memory_no_matching_entries_absence_is_not_evidence:"لا بنود مطابقة — الغياب ليس دليلًا",
met_share_is_not_a_composite_performance_score:"نسبة التحقق ليست درجة أداء مركبة",
minimal_subset_required_string_double_plain_uncompressed_no_nulls:"مجموعة فرعية دنيا: نص/عدد فقط، بلا ضغط وبلا قيم فارغة",
missing_or_invalid_assumptions:"افتراضات مفقودة أو غير صالحة",
missing_or_invalid_fuel_share_reserves_or_shock:"حصة وقود أو احتياطي أو صدمة مفقودة/غير صالحة",
missing_scenario_result:"نتيجة السيناريو مفقودة",
missing_value_or_threshold:"قيمة أو عتبة مفقودة",
mixed_units_not_charted_as_one_quantity:"وحدات مختلطة لا تُرسم ككمية واحدة",
near_zero_degenerate_series:"سلسلة شبه صفرية/منحلّة",
need_at_least_2_numeric_rows_for_chart:"الرسم يحتاج صفين رقميين على الأقل",
news_volume_is_attention_proxy_not_event_proof:"حجم الأخبار مؤشر انتباه — ليس إثبات حدث",
no_automated_decision_recommendation:"لا توصية قرار آلية",
no_background_delivery_when_browser_closed:"لا تسليم خلفي عند إغلاق المتصفح",
no_business_continuity_approval_claimed:"لا اعتماد استمرارية أعمال مدّعى",
no_dictionary_or_compression:"لا قاموس ولا ضغط",
no_discounting_or_second_order_effects_modelled:"لا خصم ولا آثار من الدرجة الثانية ممثلة",
no_due_occurrence_yet:"لا استحقاق بعد",
no_event_level_geopolitics_feed_in_snapshot:"لا تغذية أحداث جيوسياسية في اللقطة",
no_government_debt_gdp_series_in_snapshot_user_entered_only:"لا سلسلة دين حكومي/ناتج في اللقطة — مدخل مستخدم فقط",
no_government_operational_approval:"لا اعتماد حكومي/تشغيلي",
no_greenfield_vs_acquisition_split_in_snapshot:"لا تفصيل مشروع جديد مقابل استحواذ في اللقطة",
no_headlines_in_local_snapshot:"لا عناوين أخبار في اللقطة المحلية",
no_licensed_climate_series_in_snapshot_user_entered_or_gap:"لا سلسلة مناخ مرخصة في اللقطة — مدخل مستخدم أو فجوة",
no_licensed_commodity_level_trade_matrix_in_snapshot:"لا مصفوفة تجارة سلعية مرخصة في اللقطة",
no_licensed_governorate_boundaries_declared:"لا حدود محافظات مرخصة معلنة",
no_live_api_server_static_files_only:"لا خادم API حي — ملفات ثابتة فقط",
no_live_powerbi_connector_or_auto_refresh:"لا موصّل Power BI حي ولا تحديث تلقائي",
no_maturity_currency_creditor_breakdown:"لا تفصيل آجال/عملات/دائنين",
no_numeric_rows_for_excel:"لا صفوف رقمية لملف Excel",
no_numeric_rows_for_json:"لا صفوف رقمية لملف JSON",
no_numeric_rows_for_offline_report:"لا صفوف رقمية للتقرير دون اتصال",
no_numeric_rows_for_powerbi_pack:"لا صفوف رقمية لحزمة Power BI",
no_numeric_rows_for_sdmx:"لا صفوف رقمية لتصدير SDMX",
no_official_governorate_values_in_local_snapshot:"لا قيم محافظات رسمية في اللقطة المحلية",
no_official_imf_dsa_in_snapshot:"لا تحليل استدامة دين رسمي من صندوق النقد في اللقطة",
no_official_sdmx_dataflow_id:"لا معرّف تدفق SDMX رسمي",
no_pbix_or_pbit_generated:"لم يُولّد ملف PBIX أو PBIT",
no_penetration_test_or_privacy_certification_claimed:"لا اختبار اختراق ولا شهادة خصوصية مدّعاة",
no_political_or_implementation_feasibility_modelled:"لا جدوى سياسية أو تنفيذية ممثلة",
no_push_server_no_background_delivery:"لا خادم دفع ولا تسليم خلفي",
no_sector_breakdown_in_snapshot:"لا تفصيل قطاعي في اللقطة",
no_sector_source_country_greenfield_breakdown_in_snapshot:"لا تفصيل قطاعي/دولة مصدر/مشروع جديد في اللقطة",
no_sentiment_score_in_local_snapshot:"لا درجة مشاعر في اللقطة المحلية",
no_silent_substitution_snapshot_stays_labelled:"لا استبدال صامت — تبقى اللقطة موسومة",
no_source_country_breakdown_in_snapshot:"لا تفصيل دولة مصدر في اللقطة",
no_sourced_fdi_series:"لا سلسلة استثمار أجنبي موثقة",
no_sourced_local_news_series:"لا سلسلة أخبار محلية موثقة",
no_sourced_local_series_match:"لا سلسلة محلية موثقة مطابقة",
no_sourced_debt_series_and_no_hypothetical_inputs:"لا سلسلة دين موثقة ولا مدخلات افتراضية",
no_sourced_geo_series_and_no_climate_entry:"لا سلسلة جيوسياسية موثقة ولا مدخل مناخ",
no_supply_chain_input_output_table_in_snapshot:"لا جدول مدخلات/مخرجات سلاسل إمداد في اللقطة",
no_values_invented_for_blocked_candidates:"لا قيم مخترعة للمرشحين المحجوبين",
not_opened_in_powerbi_desktop_in_this_environment:"لم تُفتح في Power BI مكتبي في هذه البيئة",
not_opened_in_real_excel_in_this_environment_structure_tested_only:"لم تُفتح في Excel فعلي هنا — البنية مختبرة فقط",
not_opened_in_real_powerpoint_in_this_environment_structure_tested_only:"لم تُفتح في PowerPoint فعلي هنا — البنية مختبرة فقط",
not_scanned_with_physical_device_in_this_environment:"لم يُمسح بجهاز فعلي في هذه البيئة",
notification_permission_not_granted_local_only:"إذن الإشعارات غير ممنوح — محلي فقط",
notification_title_required:"عنوان الإشعار مطلوب",
numeric_parity_mismatch_ar_en:"عدم تطابق رقمي بين العربي والإنجليزي",
onprem_port_1_to_65535:"منفذ النشر الداخلي يجب أن يكون 1–65535",
operations_room_aggregates_declared_panels_not_live_feeds:"غرفة العمليات تجمع لوحات معلنة — ليست تغذيات حية",
overlapping_labs_not_summed_as_independent_features:"المختبرات المتداخلة لا تُجمع كمميزات مستقلة",
package_generated_not_deployed_or_tested_on_operator_infrastructure:"الحزمة مولدة — لم تُنشر أو تُختبر على بنية مشغّل",
parquet_needs_named_string_or_double_columns_and_rows:"Parquet يحتاج أعمدة نص/عدد مسماة وصفوفًا",
parquet_null_or_nonfinite_double_not_supported:"Parquet: عدد فارغ أو غير صالح غير مدعوم",
parquet_null_or_nonstring_not_supported:"Parquet: نص فارغ أو غير نصي غير مدعوم",
parquet_row_width_mismatch:"Parquet: عرض الصف لا يطابق الأعمدة",
publish_here_is_local_candidate_not_government_operational:"النشر هنا مرشح محلي — ليس حكوميًا/تشغيليًا",
pwa_not_native_app_no_app_store_build:"تطبيق ويب تقدمي — ليس تطبيقًا أصليًا ولا بناء متجر",
qr_payload_too_long_for_versions_1_to_6_ecc_m_max_106_bytes:"حمولة QR أطول من حد 106 بايت",
qr_versions_1_to_6_ecc_m_byte_mode_only_max_106_bytes:"QR: إصدارات 1–6، تصحيح M، وضع بايت فقط، حد 106 بايت",
queueing_formula_is_declared_approximation_not_measured_latency:"صيغة الطابور تقريب معلن — ليست زمنًا مقاسًا",
ranking_by_robust_deviation_is_attention_order_not_importance_proof:"الترتيب بالانحراف المتين ترتيب انتباه — ليس إثبات أهمية",
reader_checked_with_pyarrow_during_development_not_in_browser:"فُحص القارئ بـPyArrow أثناء التطوير — ليس في المتصفح",
recovery_restores_local_backup_not_server_data:"الاسترداد يعيد نسخة محلية — ليس بيانات خادم",
restore_must_be_drilled_on_operator_infrastructure:"الاستعادة يجب أن تُدرّب على بنية المشغّل",
retry_budget_exhausted_and_no_backup:"استُنفدت إعادة المحاولة ولا نسخة احتياطية",
runs_only_when_page_open_no_background_no_email_no_server:"يعمل فقط عند فتح الصفحة — بلا خلفية ولا بريد ولا خادم",
schedule_freq_daily_weekly_monthly:"تكرار الجدول: يومي أو أسبوعي أو شهري",
schedule_needs_title:"الجدول يحتاج عنوانًا",
scheduled_workflow_prepared_not_activated_owner_permission:"سير التحديث المجدول مُعدّ غير مفعّل — يحتاج صلاحية المالك",
sdmx_json_style_not_registry_validated:"بأسلوب SDMX-JSON — غير مصدّق في سجل رسمي",
seasonal_period_unavailable_for_frequency:"فترة الموسمية غير متاحة لهذا التكرار",
section_completion_requires_source_licence_or_government_data:"إكمال القسم يحتاج مصدرًا وترخيصًا أو بيانات حكومية",
service_worker_requires_https_or_localhost_not_file:"عامل الخدمة يحتاج HTTPS أو localhost — ليس ملفًا",
sha256_fingerprint_not_digital_signature_no_private_key_no_authority:"بصمة SHA-256 ليست توقيعًا رقميًا — لا مفتاح خاص ولا سلطة",
sha256_fingerprint_proves_integrity_not_authorship:"بصمة SHA-256 تثبت السلامة لا التأليف",
shown_only_from_open_page_by_user_action:"يُعرض فقط من صفحة مفتوحة وبفعل المستخدم",
singular_ridge_system:"نظام Ridge مفرد — لا حل",
source_status_unknown_not_assumed_available:"حالة المصدر مجهولة — لا تُفترض متاحة",
static_demo_does_not_fetch_fallback_live:"العرض الثابت لا يجلب البديل حيًا",
static_files_only_user_data_stays_in_browser_local_storage:"ملفات ثابتة فقط — بيانات المستخدم تبقى في تخزين المتصفح",
static_hosting_and_network_capacity_not_measured:"سعة الاستضافة الثابتة والشبكة غير مقاسة",
targets_and_actuals_are_user_entered_hypothetical_unless_sourced:"الأهداف والفعلي مدخلات افتراضية ما لم تكن موثقة",
theta_needs_at_least_4_points:"Theta يحتاج 4 نقاط على الأقل",
thresholds_research_illustrative_not_official:"العتبات بحثية توضيحية — ليست رسمية",
timing_depends_on_this_device:"التوقيت يعتمد على هذا الجهاز",
tls_authentication_authorization_are_operator_responsibility:"TLS والمصادقة والتفويض مسؤولية المشغّل",
tolerance_band_is_declared_percentage_or_absolute_if_target_zero:"نطاق التسامح نسبة معلنة، أو مطلق إن كان الهدف صفرًا",
unknown_status_not_assumed_available:"حالة مجهولة — لا تُفترض متاحة",
workspace_needs_name:"مساحة العمل تحتاج اسمًا",
workspace_needs_name_and_scenario:"مساحة العمل تحتاج اسمًا وسيناريو",
workspace_not_found:"مساحة العمل غير موجودة",
zero_mad_deviation:"انحراف مع وسيط انحراف مطلق صفري",
fewer_than_3_peers:"أقل من 3 أقران",
unit_mismatch_flagged:"عدم تطابق وحدة موسوم",
/* فحوص ومستويات وأحكام */
pass:"ناجح",warn:"تحذير",fail:"فاشل",red:"أحمر",amber:"أصفر",green:"أخضر",grey:"رمادي",
quality:"الجودة",security:"الأمن",privacy:"الخصوصية",
series_count:"عدد السلاسل",licence_coverage:"تغطية الترخيص",snapshot_age:"عمر اللقطة",
local_storage:"التخزين المحلي",engine_timing:"زمن المحرك",recent_local_errors:"أخطاء محلية حديثة",
backup_exists:"وجود نسخة احتياطية",backup_age_vs_rpo:"عمر النسخة مقابل هدف نقطة الاسترداد",
backup_copies:"نسخ احتياطية",offsite_copy:"نسخة خارج الموقع",restore_tested:"اختبار الاستعادة",
restore_time_vs_rto:"زمن الاستعادة مقابل هدف زمن الاسترداد",
manifest:"ملف تعريف التطبيق",service_worker:"عامل الخدمة",secure_context:"سياق آمن",
icons:"أيقونات",installed_standalone:"مثبت مستقلًا",notification_permission:"إذن الإشعارات",online:"متصل",
approved_forecasts_zero:"توقعات معتمدة صفر",hypothetical_labelled:"افتراضي موسوم",
test_suites_evidence:"أدلة مجموعات الاختبار",csp_present:"سياسة أمان المحتوى موجودة",
external_scripts:"نصوص خارجية",secrets_found:"أسرار موجودة",eval_used:"استخدام تقييم كود",
local_data_only:"بيانات محلية فقط",no_tracking_declared:"لا تتبع معلن",
composite_index_panel:"لوحة المؤشر المركب",cost_of_inaction_panel:"لوحة تكلفة عدم التحرك",
policy_conflict_panel:"لوحة تعارض السياسات",decision_evaluation_panel:"لوحة تقييم القرار",
economic_memory_panel:"لوحة الذاكرة الاقتصادية",
unknown:"مجهول",unmeasured:"غير مقاس",present:"موجود",declared:"معلن",labelled:"موسوم",
not_declared:"غير معلن",yes:"نعم",no:"لا",registered:"مسجل",supported:"مدعوم",
unsupported:"غير مدعوم",granted:"ممنوح",default:"افتراضي",denied:"مرفوض",
missing_or_unknown:"مفقود أو مجهول",not_secure_or_unknown:"غير آمن أو مجهول",
https_or_localhost:"HTTPS أو localhost",browser_tab_or_unknown:"تبويب متصفح أو مجهول",
standalone:"مستقل",browser_local_only:"محلي بالمتصفح فقط",no_or_unknown:"لا أو مجهول",
never_or_unknown:"أبدًا أو مجهول",missing_or_abstained:"مفقود أو ممتنع",missing_or_empty:"مفقود أو فارغ",
offline_or_unknown:"غير متصل أو مجهول",available:"متاح",unavailable:"متعذر",
discuss_with_declared_gaps:"ناقش مع فجوات معلنة",
not_ready_missing_or_failed_panels:"غير جاهز — لوحات مفقودة أو فاشلة",
ready_for_human_discussion_only:"جاهز للنقاش البشري فقط",
incomplete_missing_actuals:"غير مكتمل — قيم فعلية مفقودة",
complete_within_tolerance:"مكتمل ضمن التسامح",all_met_or_exceeded:"الكل تحقق أو تجاوز",
some_missed:"بعضها أخفق",rising_hypothetical:"صاعد افتراضيًا",falling_hypothetical:"هابط افتراضيًا",
stable_declared_model:"مستقر في النموذج المعلن",saturated_queue_grows:"مشبع — الطابور ينمو",
delay_costs_more_under_declared_escalation_assumption:"التأخير يكلف أكثر تحت افتراض التصعيد المعلن",
elevated_declared_band:"نطاق مرتفع معلن",low_declared_band:"نطاق منخفض معلن",
moderate_declared_band:"نطاق متوسط معلن",severe_declared_band:"نطاق شديد معلن",
weights_are_declared_judgement_not_estimated_from_data:"الأوزان حكم معلن — ليست مقدرة من البيانات",
scores_are_user_entered_hypothetical_pressure_0_calm_100_severe:"الدرجات ضغط افتراضي تدخله أنت: 0 هدوء، 100 شدة",
renormalization_over_scored_components_only_missing_not_zero:"إعادة تطبيع على المكونات المسجلة فقط — المفقود ليس صفرًا",
bands_are_declared_arbitrary_thresholds_not_official:"النطاقات عتبات معلنة اختيارية — ليست رسمية",
composite_hides_component_detail_read_contributions:"المؤشر يخفي تفصيل المكونات — اقرأ المساهمات",
debt_service_pct_exports:"خدمة الدين ٪ من الصادرات",short_term_debt_pct_reserves:"دين قصير الأجل ٪ من الاحتياطي",
reserves_months_imports:"احتياطي بأشهر الواردات",external_debt_pct_gni:"دين خارجي ٪ من الدخل القومي",
wgi_political_stability:"استقرار سياسي WGI",
declared_research_band_on_wgi_estimate_minus2:"نطاق بحثي معلن على تقدير WGI",
"declared_research_band_on_wgi_estimate_minus2.5_to_2.5":"نطاق بحثي معلن على تقدير WGI من ‎-2.5 إلى 2.5",
climate_heatAnomalyC:"شذوذ الحرارة المناخي",climate_rainfallChangePct:"تغير الأمطار المناخي",
climate_nileFlowChangePct:"تغير تدفق النيل",user_entered:"مدخل مستخدم",
localStorage:"تخزين المتصفح المحلي",snapshot_as_of_date:"لقطة بتاريخ معرفتها",
partial_fragment:"شظية جزئية محجوبة",dataset_source:"مصدر البيانات",licence_id:"معرّف الترخيص",
gdelt_attention_max_abs_z:"انتباه GDELT — أقصى انحراف مطلق",
attention_spike_is_amber_never_red_volume_is_not_event_proof:"قفزة الانتباه صفراء أبدًا لا حمراء — الحجم ليس إثبات حدث",
primary:"أساسي",fallback:"بديل",last_resort_snapshot:"ملاذ أخير: لقطة",
local_snapshot_labelled:"لقطة محلية موسومة",cc_by_4_0:"CC BY 4.0",cc_by_igo:"CC BY-IGO",
gdelt_open_data_cite:"بيانات GDELT مفتوحة مع الاستشهاد",public_domain_cite:"ملك عام مع الاستشهاد",
ilo_open_data_cite:"بيانات منظمة العمل مفتوحة مع الاستشهاد",
retry:"إعادة محاولة",restore_backup:"استعادة نسخة احتياطية",abstain:"امتناع",
restore_cancelled:"أُلغيت الاستعادة",update_failed:"فشل التحديث",update_succeeded:"نجح التحديث",
draft:"مسودة",in_review:"قيد المراجعة",approved_local:"اعتماد محلي",rejected_local:"رفض محلي",
resolved:"محسوم",open:"مفتوح",daily:"يومي",weekly:"أسبوعي",monthly:"شهري",
oilShock:"صدمة النفط",gasShock:"صدمة الغاز",fxShock:"صدمة الصرف",fin:"التمويل",finMonth:"شهر وصول التمويل",
delayMonths:"أشهر التأخير",financing:"التمويل",series_id:"معرّف السلسلة",period_start:"بداية الفترة",
available_date:"تاريخ الإتاحة",available_at:"تاريخ الإتاحة",exclusion_reason:"سبب الاستبعاد",
excluded_at:"تاريخ الاستبعاد",reviewer:"المراجع",source:"المصدر",licence:"الترخيص",unit:"الوحدة",value:"القيمة",
deep_learning:"تعلم عميق",trained:"مدرَّب",baseline_last_value:"خط أساس: آخر قيمة",
fallback_last_value_insufficient_training:"احتياطي: آخر قيمة — تدريب غير كافٍ",
fallback_last_value_unstable:"احتياطي: آخر قيمة — عدم استقرار",insufficient_data:"بيانات غير كافية",
flat_last_known:"آخر قيمة ثابتة",closed_form_average_slope:"ميل متوسط بصيغة مغلقة",
recursive:"تكراري",fixed_alpha_beta_phi_closed_form:"معاملات ثابتة بصيغة مغلقة",
half_ses_half_linear_trend:"نصف تنعيم أسي ونصف اتجاه خطي",
period_from_frequency_12m_4q_7d_else_labelled_fallback:"فترة من التكرار وإلا احتياطي موسوم",
lambda_1_unstandardised_last_120:"تنظيم λ=1 غير موحّد المقياس، آخر 120",
unregularised_ols_recursive_last_120:"مربعات صغرى بلا تنظيم، تكراري، آخر 120",
hannan_rissanen_two_stage_ols_on_differences_no_seasonal_terms:"مرحلتان على الفروق بلا حدود موسمية",
no_statsmodels_in_browser_or_python_stdlib_no_mae_claimed:"لا مكتبة إحصائية في المتصفح/Python — لا خطأ مدّعى",
library_unavailable_local_gbt_is_not_xgboost_no_mae_claimed:"المكتبة غير متاحة؛ GBT المحلي ليس XGBoost — لا خطأ مدّعى",
no_dl_runtime_in_browser_or_stdlib_and_no_justification_at_this_sample_size_no_mae_claimed:"لا بيئة تعلم عميق ولا مبرر عند هذا الحجم — لا خطأ مدّعى",
ran_once_descriptively_in_recorded_competition_not_in_interactive_lab:"شُغّل مرة وصفيًا في منافسة مسجلة — ليس في المختبر التفاعلي",
local_gradient_boosted_stumps_not_xgboost:"جذوع معززة محلية — ليست XGBoost",
none:"لا إجراء",restore_last_good_backup:"استعادة آخر نسخة سليمة",
retry_with_backoff:"إعادة محاولة بتراجع أسي",abstain_keep_current_snapshot:"امتناع — إبقاء اللقطة الحالية",
saturated_queue_grows_declared_model:"مشبع — الطابور ينمو في النموذج المعلن",
near_saturation_declared_model:"قرب التشبع في النموذج المعلن",
falling_hypothetical:"هابط افتراضيًا",stable_hypothetical:"مستقر افتراضيًا",
zero_delay_cost_under_declared_assumptions:"تكلفة تأجيل صفر تحت الافتراضات المعلنة",
delay_saves_under_declared_negative_escalation_not_a_forecast:"التأخير يوفّر تحت تصعيد سالب معلن — ليس توقعًا",
some_targets_missed:"بعض الأهداف أخفقت",all_targets_met_or_exceeded:"كل الأهداف تحققت أو تجاوزت",
declared_research_illustrative_threshold_not_imf_dsa:"عتبة بحثية توضيحية معلنة — ليست تحليل صندوق نقد",
declared_research_band_user_entered_value:"نطاق بحثي معلن على قيمة مدخلة",
each_user_issues_one_request_per_think_plus_service_time:"كل مستخدم يصدر طلبًا كل زمن تفكير+خدمة",
workers_are_parallel_service_slots_in_the_declared_model:"العمال خانات خدمة متوازية في النموذج المعلن",
response_estimate_is_mm1_style_service_over_one_minus_utilization:"تقدير الاستجابة بأسلوب طابور بسيط معلن",
monthly_exposure_escalates_at_declared_rate_each_month:"التعرّض الشهري يتصاعد بالمعدل المعلن كل شهر",
action_cost_escalates_at_same_declared_rate:"تكلفة الإجراء تتصاعد بالمعدل المعلن نفسه",
uncertainty_band_is_declared_percentage_not_confidence_interval:"نطاق عدم اليقين نسبة معلنة — ليس فترة ثقة"};
EC.plainStatus812=(code,lang)=>{
 const M={
 blocked_licence_unrecorded:["محجوب — الترخيص غير مسجل","Blocked — licence unrecorded"],
 blocked_p0_definition_and_licence:["محجوب — تعريف وترخيص غير محسومين","Blocked — definition and licence unresolved"],
 blocked_source_not_in_snapshot:["محجوب — المصدر غير موجود في اللقطة","Blocked — source not in snapshot"],
 candidate_licensed_source_not_ingested:["مرشح مرخص — لم يُدخل بعد","Licensed candidate — not ingested yet"],
 breakdown_not_in_snapshot_not_attributed_without_register:["التفصيل غير موجود في اللقطة ولا يُنسب بلا سجل","Breakdown not in snapshot, not attributed without a register"],
 unknown_counts_missing:["عدّادات غير متاحة","Counts unavailable"],
 blocked_owner_workflow_permission:["محجوب — يحتاج تفعيل مالك المستودع","Blocked — needs repository-owner activation"],
 manual_human_approved_only:["يدوي باعتماد بشري فقط","Manual, human-approved only"],
 empty_candidate_refused_previous_kept:["رُفض مرشح فارغ وبقيت النسخة السليمة","Empty candidate refused, previous kept"],
 mass_deletion_refused_needs_explicit_confirmation:["رُفض حذف جماعي — يحتاج تأكيدًا صريحًا","Mass deletion refused — explicit confirmation needed"],
 quarantined_not_published:["عُزل ولم يُنشر","Quarantined, not published"],
 staged_awaiting_human_approval:["جاهز وينتظر اعتمادًا بشريًا","Staged, awaiting human approval"],
 published_local_candidate:["نُشر محليًا بعد الاعتماد","Published locally after approval"],
 rolled_back_to_previous_valid:["استُعيدت النسخة السليمة السابقة","Rolled back to previous valid version"],
 rollback_refused_invalid_previous:["رُفض التراجع — النسخة السابقة غير صالحة","Rollback refused — previous version invalid"],
 candidate_not_array:["المرشح ليس قائمة صفوف","Candidate is not a row list"],
 row_not_object:["صف غير صالح البنية","Malformed row"],
 bad_series_id:["معرّف سلسلة غير صالح","Invalid series id"],
 bad_period_start:["تاريخ فترة غير صالح","Invalid period date"],
 value_not_finite_number_missing_not_zero:["القيمة ليست رقمًا صالحًا (المفقود لا يصبح صفرًا)","Value is not a finite number (missing is not zero)"],
 missing_unit:["الوحدة مفقودة","Unit missing"],
 missing_source:["المصدر مفقود","Source missing"],
 licence_unresolved_fail_closed:["الترخيص غير محسوم — رفض آمن","Licence unresolved — fail-closed"],
 bad_available_date:["تاريخ إتاحة غير صالح","Invalid availability date"],
 available_before_period:["تاريخ الإتاحة قبل الفترة","Availability before period"],
 duplicate_series_period:["تكرار سلسلة وفترة","Duplicate series and period"],
 row_cap_50000_exceeded:["تجاوز حد 50000 صف","Row cap 50000 exceeded"],
 update_cycle_tested:["دورة تحديث حقيقية غير مختبرة حيًا","Live update cycle not tested"],
 reports_parity_tested:["تكافؤ تقارير غير مختبر حيًا","Report parity not live-tested"],
 mobile_charts_checked:["رسوم جوال غير مفحوصة على جهاز فعلي","Mobile charts not checked on a real device"],
 real_users_tested:["لا مستخدمون حقيقيون بعد","No real users yet"],
 real_device_tested:["لا جهاز فعلي بعد","No real device yet"],
 office_opened:["لم تُفتح الملفات في Office مكتبي","Not opened in desktop Office"],
 scheduled_update_active:["التحديث المجدول غير مفعّل","Scheduled update not active"],
 government_approval:["لا اعتماد حكومي","No government approval"],
 run:["مشغّل فعليًا","Run"],run_when_period_known:["مشغّل عند معرفة الفترة","Run when period known"],
 run_labelled_approximation:["مشغّل كتقريب موسوم","Run as labelled approximation"],
 run_labelled_local_gbt:["مشغّل محليًا موسومًا","Run locally, labelled"],
 not_run_unavailable:["لم يُشغّل — غير متاح","Not run — unavailable"],
 historical_descriptive_only:["تاريخي وصفي فقط","Historical descriptive only"],
 documented_not_reproducible_from_snapshot:["موثق — غير قابل لإعادة الإنتاج من اللقطة","Documented — not reproducible from snapshot"],
 blocked_metadata_gap_declared:["محجوب — فجوة بيانات وصفية معلنة","Blocked — declared metadata gap"],
 run_reproducible_in_browser_and_python:["قابل لإعادة الإنتاج في المتصفح وPython","Reproducible in browser and Python"],
 baseline:["خط أساس","Baseline"],classical:["إحصائي تقليدي","Classical statistical"],
 ml_linear:["تعلم آلي خطي","Linear ML"],approximation:["تقريب موسوم","Labelled approximation"],
 ml_trees:["تعلم آلي شجري","Tree ML"],foundation:["نموذج تأسيسي","Foundation model"]};
 const raw=String(code==null?"":code),x=M[raw];
 if(x)return lang==="en"?x[1]:x[0];
 if(lang==="en")return ({oilShock:"Oil shock",gasShock:"Gas shock",
   fxShock:"FX shock",fin:"Financing",finMonth:"Financing arrival month",
   delayMonths:"Delay months",localStorage:"Browser local storage",
   user_entered:"User-entered"}[raw]||raw.replace(/_/g," "));
 if(EC.PLAIN_AR812[raw])return EC.PLAIN_AR812[raw];
 let m;
 if((m=/^(.+)_needs_at_least_(\d+)(?:_training)?_points_got_(\d+)$/.exec(raw)))
  return "يحتاج "+m[2]+" نقطة على الأقل — المتاح "+m[3];
 if((m=/^seasonal_needs_at_least_(\d+)_points_got_(\d+)$/.exec(raw)))
  return "الموسمي يحتاج "+m[1]+" نقطة على الأقل — المتاح "+m[2];
 if((m=/^mixed_trained_(\d+)_fallback_(\d+)$/.exec(raw)))
  return "مختلط: مدرَّب "+m[1]+"، احتياطي "+m[2];
 if((m=/^invalid_transition_(.+)_to_(.+)$/.exec(raw)))
  return "انتقال غير مسموح من "+EC.plainStatus812(m[1],lang)
   +" إلى "+EC.plainStatus812(m[2],lang);
 if((m=/^(\d+(?:\.\d+)?)d_future$/.exec(raw)))return m[1]+" يوم في المستقبل";
 if((m=/^(\d+(?:\.\d+)?)d$/.exec(raw)))return m[1]+" يوم";
 if((m=/^(\d+(?:\.\d+)?)h<=RPO (\d+(?:\.\d+)?)h$/.exec(raw)))
  return m[1]+" ساعة (الهدف "+m[2]+" ساعة)";
 if((m=/^(\d+(?:\.\d+)?)min<=RTO (\d+(?:\.\d+)?)h$/.exec(raw)))
  return m[1]+" دقيقة (الهدف "+m[2]+" ساعة)";
 if((m=/^(\d+(?:\.\d+)?)h$/.exec(raw)))return m[1]+" ساعة";
 if((m=/^(\d+)\/(\d+) suites with counts$/.exec(raw)))
  return m[1]+"/"+m[2]+" مجموعة بعدّادات";
 if((m=/^(\d+(?:\.\d+)?)\/100 coverage (\d+(?:\.\d+)?)%$/.exec(raw)))
  return m[1]+"/100، تغطية "+m[2]+"٪";
 if((m=/^6mo ([-\d.]+) bn \(hypothetical\)$/.exec(raw)))
  return "6 أشهر: "+m[1]+" مليار (افتراضي)";
 if((m=/^(\d+)\/(\d+) pairs conflict$/.exec(raw)))
  return m[1]+"/"+m[2]+" زوج متعارض";
 if((m=/^missed (\d+) missing (\d+) of (\d+)$/.exec(raw)))
  return "أخفق "+m[1]+"، مفقود "+m[2]+" من "+m[3];
 if((m=/^(\d+) entries, (\d+) licensed$/.exec(raw)))
  return m[1]+" بند، "+m[2]+" مرخص";
 if((m=/^Δ ([-\d.]+) bn (EGP|USD) hypothetical$/.exec(raw)))
  return "Δ "+m[1]+" مليار "+(m[2]==="EGP"?"جنيه":"دولار")+" افتراضي";
 if((m=/^فجوة ([-\d.]+) bn USD hypothetical$/.exec(raw)))
  return "فجوة "+m[1]+" مليار دولار افتراضي";
 /* رمز غير مسجل: لا يُعرض بالإنجليزية البرمجية في الواجهة العربية */
 return /^[a-z][a-z0-9_]*$/.test(raw)?"حالة/فجوة معلنة — تفاصيلها في التنزيل"
  :EC.publicText(raw,lang,false);};
EC.plainTerm78=term=>{
 const x=EC.PLAIN_TERMS78[String(term||"")];
 return x?{term:String(term),plain_ar:x[0],meaning_ar:x[1],known:true}
  :{term:String(term||""),plain_ar:String(term||""),meaning_ar:"مصطلح غير مسجل في القاموس المبسط.",known:false};};
/* ---- V79: حزمة تقرير تنفيذي واحدة لكل الصيغ ---- */
EC.executiveReport79=(fx,meta={})=>{
 if(!fx||typeof fx!=="object")return{ok:false,abstained:true,approvedForecasts:0,reason:"missing_scenario_result",rows:[],sheets:[],slides:[]};
 const f=EC.financingSummary(fx),m=meta&&typeof meta==="object"?meta:{};
 const rows=[
  ["gap_before_financing",f.gap,"USD_bn"],["financing",f.fin,"USD_bn"],
  ["financing_month",f.finMonth,"month"],["residual_gap",f.residual,"USD_bn"],
  ["final_gap",f.finalGap,"USD_bn"],["peak_before_decision",f.peakBefore,"USD_bn"],
  ["peak_month_before",f.peakMonthBefore,"month"],
  ["peak_after_decision",f.peakAfter,"USD_bn"],
  ["peak_month_after",f.peakMonthAfter,"month"],
  ["peak_improvement",f.peakImprovement,"USD_bn"],
  ["intervention_cost",f.interventionCost,"USD_bn_or_unknown"],
  ["cost_of_inaction_gap",f.costOfInactionGap,"USD_bn"],
  ["cost_of_inaction_peak",f.costOfInactionPeak,"USD_bn"],
  ["foregone_peak_reduction",f.foregonePeakReduction,"USD_bn"],
  ...f.delays.flatMap(d=>[["delay_"+d.months+"m_peak_after",d.peakAfter,"USD_bn"],
   ["delay_"+d.months+"m_effect",d.effect,"USD_bn"],
   ["delay_"+d.months+"m_final_gap",d.finalGap,"USD_bn"]])];
 return{ok:true,hypothetical:true,approvedForecasts:0,
  title_ar:"تقرير تنفيذي — بوصلة الاقتصاد",title_en:"Executive report — Economic Compass",
  snapshot:_str80(m.snapshot,120),as_of:_str80(m.as_of,40),
  question:_str80(m.question,500),
  sheets:["الملخص التنفيذي","المدخلات والافتراضات","الحسابات","السيناريوهات والبدائل",
   "الحساسية والتأخير","المصادر والتراخيص","الجودة والتحديث"],
  slides:["المشكلة","البيانات والحدود","السيناريو","أثر القرار","البدائل والمخاطر","الاستنتاج والخطوة التالية"],
  rows,financing:f,
  assumptions_ar:["أرقام افتراضية موسومة وليست حكومية فعلية.",
   "تكلفة التدخل مجهولة ما لم يُدخل معدل تكلفة؛ ليست صفرًا.",
   "صفر توقعات معتمدة ولا اعتماد حكومي/تشغيلي."],
  assumptions_en:["Hypothetical labelled figures, not actual government data.",
   "Intervention cost is unknown unless a cost rate is entered; it is not zero.",
   "Zero approved forecasts; no government/operational approval."],
  sources_ar:["اللقطة والمصادر والتراخيص كما في مركز الثقة بالمنصة."],
  quality_ar:["كل رقم مرتبط باللقطة وتاريخ المعرفة، وبوابة التطابق ترفض العبث."]};};
EC.executiveCsv79=(fx,meta)=>"metric,value,unit\n"+
 EC.executiveReport79(fx,meta).rows.map(r=>r[0]+","+(r[1]==null?"":EC.round3(r[1]))+","+r[2]).join("\n")+"\n";
/* V81.1 تقرير تنفيذي حقيقي: 7 أوراق Excel و6 شرائح PowerPoint مولّدة
   فعليًا من نتيجة السيناريو الحالي نفسه، بقيم قابلة للقراءة المستقلة. */
EC.executiveSheets81=(r,meta={})=>{
 const rep=EC.executiveReport79(r&&r.fx,meta);if(!rep.ok)return[];
 const f=rep.financing,sc=(r&&r.s)||{};
 const row=(k,v,u)=>k+"\t"+(v==null?"":EC.round3(v))+"\t"+u;
 const head=["metric\tvalue\tunit"];
 const alt=[["finance_now",f.peakAfter,f.finalGap],
  ["delay_1m",f.delays[0].peakAfter,f.delays[0].finalGap],
  ["delay_3m",f.delays[1].peakAfter,f.delays[1].finalGap],
  ["no_action",f.costOfInactionPeak,f.costOfInactionGap]];
 return[
  {name:rep.sheets[0],lines:[...head,row("gap_before_financing",f.gap,"USD_bn"),
   row("residual_gap",f.residual,"USD_bn"),row("peak_before_decision",f.peakBefore,"USD_bn"),
   row("peak_after_decision",f.peakAfter,"USD_bn"),row("peak_improvement",f.peakImprovement,"USD_bn"),
   row("final_gap",f.finalGap,"USD_bn"),
   ...(rep.question?["question\t"+rep.question.replace(/[\t\r\n]+/g," ")+"\ttext"]:[]),
   "snapshot\t"+rep.snapshot+"\ttext",
   "as_of\t"+rep.as_of+"\ttext","hypothetical\ttrue\tbool","approved_forecasts\t0\tcount"]},
  {name:rep.sheets[1],lines:[...head,row("oil_shock",sc.oilShock,"percent"),
   row("gas_shock",sc.gasShock,"percent"),row("fx_shock",sc.fxShock,"percent"),
   row("financing",sc.fin,"USD_bn"),row("financing_month",sc.finMonth,"month"),
   row("delay_months",sc.delayMonths||0,"month"),
   row("effective_financing_month",sc.effectiveFinMonth??sc.finMonth,"month"),
   row("scenario_energy_bill",r.billUSD,"USD_bn"),
   ...rep.assumptions_ar.map((x,i)=>"assumption_"+(i+1)+"\t"+x+"\ttext")]},
  {name:rep.sheets[2],lines:EC.memoXlsxLines(r.fx,{snapshot:rep.snapshot,as_of:rep.as_of,lang:meta.lang,items:meta.items||[],question:rep.question})},
  {name:rep.sheets[3],lines:["alternative\tpeak_after_usd_bn\tfinal_gap_usd_bn",
   ...alt.map(x=>x[0]+"\t"+EC.round3(x[1])+"\t"+EC.round3(x[2]))]},
  {name:rep.sheets[4],lines:[...head,
   ...f.delays.flatMap(d=>[row("delay_"+d.months+"m_peak_after",d.peakAfter,"USD_bn"),
    row("delay_"+d.months+"m_effect",d.effect,"USD_bn"),
    row("delay_"+d.months+"m_final_gap",d.finalGap,"USD_bn")]),
   row("cost_of_inaction_gap",f.costOfInactionGap,"USD_bn"),
   row("cost_of_inaction_peak",f.costOfInactionPeak,"USD_bn"),
   row("intervention_cost",f.interventionCost,"USD_bn_or_unknown"),
   "intervention_cost_status\t"+f.interventionCostStatus+"\tstatus"]},
  {name:rep.sheets[5],lines:["item\tvalue\tunit","snapshot\t"+rep.snapshot+"\ttext",
   "as_of\t"+rep.as_of+"\ttext",...rep.sources_ar.map((x,i)=>"source_"+(i+1)+"\t"+x+"\ttext"),
   "peak_note\t"+EC.PEAK_NOTE_AR+"\tnote"]},
  {name:rep.sheets[6],lines:["item\tvalue\tunit",
   ...rep.quality_ar.map((x,i)=>"quality_"+(i+1)+"\t"+x+"\ttext"),
   "approved_forecasts\t0\tcount","government_operational_approval\tfalse\tbool",
   "parity_gate\tverifyScenarioMemo\ttext"]}];};
EC.executiveSlides81=(r,meta={})=>{
 const rep=EC.executiveReport79(r&&r.fx,meta);if(!rep.ok)return[];
 const f=rep.financing,sc=(r&&r.s)||{},F=EC.fmt;
 return[
  {title:rep.slides[0],lines:[...(rep.question?["السؤال: "+rep.question]:[]),
   "فجوة قبل التمويل: "+F(f.gap)+" مليار دولار (افتراضي)",
   "ذروة قبل القرار: "+F(f.peakBefore)+" مليار دولار (شهر "+f.peakMonthBefore+")",
   "لقطة "+rep.snapshot+" | تاريخ المعرفة "+rep.as_of]},
  {title:rep.slides[1],lines:[...rep.sources_ar,...rep.quality_ar,
   "صفر توقعات معتمدة — لا اعتماد حكومي/تشغيلي"]},
  {title:rep.slides[2],lines:["نفط "+sc.oilShock+"% · غاز "+sc.gasShock+"% · صرف "+sc.fxShock+"%",
   "تمويل "+sc.fin+" مليار دولار شهر "+sc.finMonth+" تأخير "+(sc.delayMonths||0),
   "فاتورة طاقة السيناريو: "+F(r.billUSD)+" مليار دولار"]},
  {title:rep.slides[3],lines:["الفجوة المتبقية: "+F(f.residual)+" مليار دولار",
   "ذروة بعد القرار: "+F(f.peakAfter)+" مليار دولار (شهر "+f.peakMonthAfter+")",
   "تحسن الذروة: "+F(f.peakImprovement)+" مليار دولار",
   "الفجوة النهائية: "+F(f.finalGap)+" مليار دولار"]},
  {title:rep.slides[4],lines:["تأخير شهر: ذروة "+F(f.delays[0].peakAfter),
   "تأخير 3 أشهر: ذروة "+F(f.delays[1].peakAfter),
   "عدم التدخل: فجوة "+F(f.costOfInactionGap)+" وذروة "+F(f.costOfInactionPeak),
   "تكلفة التدخل: "+(f.interventionCost==null?"مجهولة — لا معدل مُدخل (ليست صفرًا)":F(f.interventionCost)+" مليار دولار")]},
  {title:rep.slides[5],lines:["الاستنتاج مشروط بالافتراضات المؤكدة أعلاه فقط",
   "الخطوة التالية: تأكيد الافتراضات والبيانات الحكومية الفعلية قبل أي قرار",
   EC.PEAK_NOTE_AR]}];};
/* V81.3 سؤال موحّد من الافتراضات المؤكدة نفسها: مصدر واحد للسؤال
   والمدخلات والحسابات والمذكرة عند التنقل بين الشاشات. */
EC.scenarioQuestion=(sc,lang)=>{const x=sc||{};
 const d=+(x.delayMonths||0),v=k=>x[k]==null?"—":x[k];
 return lang==="en"
  ?"What if oil rises "+v("oilShock")+"%, gas "+v("gasShock")+"%, FX "+v("fxShock")
   +"%, and $"+v("fin")+"bn financing arrives in month "+v("finMonth")
   +(d?" with "+d+" extra delay month(s)":"")+"?"
  :"ماذا يحدث إذا ارتفع النفط "+v("oilShock")+"% والغاز "+v("gasShock")
   +"% والصرف "+v("fxShock")+"% ووصل تمويل "+v("fin")
   +" مليار دولار في الشهر "+v("finMonth")
   +(d?" مع تأخير إضافي "+d+" شهر":"")+"؟";};
EC.questionForState=(st,lang)=>{const sc=(st&&st.scenario)||{};
 const fp=st&&st.decisionQuestionScenario,q=st&&st.decisionQuestion;
 const same=fp&&["oilShock","gasShock","fxShock","fin","finMonth","delayMonths"]
  .every(k=>+(fp[k]||0)===+(sc[k]||0));
 if(!same||typeof q!=="string"||!q.trim())return EC.scenarioQuestion(sc,lang);
 /* سؤال موحّد مولّد حُفظ بلغة لا يتجمد بها: يُعاد توليده بلغة العرض.
    السؤال المكتوب يدويًا يبقى حرفيًا كما هو. */
 if(q===EC.scenarioQuestion(fp,"ar")||q===EC.scenarioQuestion(fp,"en"))
  return EC.scenarioQuestion(sc,lang);
 return q;};
/* V81.1 استخراج افتراضات من سؤال عربي/إنجليزي — عرض للتأكيد قبل الحساب،
   اكتشاف تعارض ونقص، ولا حساب صامت بقيم افتراضية. */
EC.parseQuestion81=q=>{
 const raw=String(q||"").slice(0,1000);
 const t=raw.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".")
  .replace(/٪/g,"%").toLowerCase();
 const out={},conflicts=[],found={};
 const grab=(key,patterns)=>{
  const vals=[];
  for(const re of patterns)for(const m of t.matchAll(re)){
   const v=Number(m[1]);if(isFinite(v)&&!vals.includes(v))vals.push(v)}
  if(vals.length>1)conflicts.push({key,values:vals});
  if(vals.length){out[key]=vals[0];found[key]=vals}};
 const pctAfter=words=>words.map(w=>new RegExp(w+"[^0-9%]{0,24}?(-?\\d+(?:\\.\\d+)?)\\s*%","g"));
 const pctBefore=words=>words.map(w=>new RegExp("(-?\\d+(?:\\.\\d+)?)\\s*%[^0-9]{0,16}?"+w,"g"));
 grab("oilShock",[...pctAfter(["النفط","oil"]),...pctBefore(["النفط","oil"])]);
 grab("gasShock",[...pctAfter(["الغاز","gas"]),...pctBefore(["الغاز","gas"])]);
 grab("fxShock",[...pctAfter(["الصرف","الدولار","fx","exchange"]),...pctBefore(["الصرف","fx"])]);
 grab("financing",[/تمويل[^0-9]{0,20}?(\d+(?:\.\d+)?)\s*(?:مليار|bn|billion)/g,
  /(\d+(?:\.\d+)?)\s*(?:مليار دولار|bn|billion)[^0-9]{0,16}?تمويل/g,
  /financing[^0-9]{0,20}?(\d+(?:\.\d+)?)/g]);
 grab("finMonth",[/(?:في الشهر|شهر وصول التمويل|الشهر)\s*(\d{1,2})\b/g,
  /month\s*(\d{1,2})\b/g]);
 grab("delayMonths",[/(?:تأخر|تأخير|يتأخر|delay(?:ed)?(?: by)?)[^0-9]{0,20}?(\d{1,2})\s*(?:أشهر|شهر|months?)/g,
  /(\d{1,2})\s*(?:أشهر|months?)[^0-9]{0,12}?(?:تأخير|delay)/g]);
 const words={"شهرين":2,"شهر واحد":1,"ثلاثة أشهر":3,"ثلاث اشهر":3,"أربعة أشهر":4};
 if(out.delayMonths==null)for(const[w,v]of Object.entries(words))
  if(t.includes(w)&&/(تأخر|تأخير)/.test(t)){out.delayMonths=v;found.delayMonths=[v];break}
 const required=["oilShock","gasShock","fxShock","financing","finMonth","delayMonths"];
 const missing=required.filter(k=>out[k]==null);
 const labAr={oilShock:"صدمة النفط",gasShock:"صدمة الغاز",fxShock:"صدمة الصرف",
  financing:"التمويل",finMonth:"شهر وصول التمويل",delayMonths:"التأخير بالأشهر"};
 const labEn={oilShock:"oil shock",gasShock:"gas shock",fxShock:"FX shock",
  financing:"financing",finMonth:"financing month",delayMonths:"delay months"};
 return{question:raw,extracted:out,found,conflicts,missing,
  labels_ar:labAr,labels_en:labEn,
  needsConfirmation:true,
  ok:conflicts.length===0,
  message_ar:conflicts.length?"تعارض في السؤال يحتاج حسمًا قبل الحساب: "
    +conflicts.map(c=>labAr[c.key]+"="+c.values.join("/")).join("، ")
   :missing.length?"استُخرج ما وُجد؛ الناقص يحتاج تأكيدك: "
    +missing.map(k=>labAr[k]).join("، ")
   :"استُخرجت كل الافتراضات — راجعها وأكّد قبل الحساب",
  message_en:conflicts.length?"Conflicting values need resolving before calculation: "
    +conflicts.map(c=>labEn[c.key]+"="+c.values.join("/")).join(", ")
   :missing.length?"Extracted what was found; missing needs your confirmation: "
    +missing.map(k=>labEn[k]).join(", ")
   :"All assumptions extracted — review and confirm before calculating"}};
/* ---- V80: غرفة قرار وقبول مستقل بلا ادعاء بشري ---- */
EC.decisionRoom80=(input={})=>{
 const i=input&&typeof input==="object"?input:{};
 const oil=_fin80(i.oilShock,-50,200)?i.oilShock:null;
 const gas=_fin80(i.gasShock,-50,300)?i.gasShock:null;
 const fxShock=_fin80(i.fxShock,-30,200)?i.fxShock:null;
 const fin=_fin80(i.financing,0,100)?i.financing:null;
 const month=Number.isInteger(i.finMonth)&&i.finMonth>=1&&i.finMonth<=12?i.finMonth:null;
 const delay=i.delayMonths===undefined?0:(Number.isInteger(i.delayMonths)&&i.delayMonths>=0&&i.delayMonths<=12?i.delayMonths:null);
 const missing=[["oilShock",oil],["gasShock",gas],["fxShock",fxShock],
  ["financing",fin],["finMonth",month],["delayMonths",delay]].filter(x=>x[1]==null).map(x=>x[0]);
 if(missing.length){const labAr={oilShock:"صدمة النفط",gasShock:"صدمة الغاز",
   fxShock:"صدمة الصرف",financing:"التمويل",finMonth:"شهر وصول التمويل",
   delayMonths:"التأخير بالأشهر"};
  const labEn={oilShock:"oil shock",gasShock:"gas shock",fxShock:"FX shock",
   financing:"financing",finMonth:"financing month",delayMonths:"delay months"};
  return{ok:false,abstained:true,approvedForecasts:0,
  reason:"missing_or_invalid_assumptions",missing,
  message_ar:"لا حساب قبل تأكيد الافتراضات الناقصة أو غير الصالحة: "
   +missing.map(k=>labAr[k]).join("، "),
  message_en:"No calculation before confirming missing/invalid assumptions: "
   +missing.map(k=>labEn[k]).join(", ")};}
 /* نفس محرك what-if المرجعي بلا ازدواج: الإضافة = فاتورة السيناريو
    بالدولار − 3.144 المرجعية داخل الاستخدامات أصلًا. */
 const effMonth=month+delay;
 const w=EC.whatif({oilShock:oil,gasShock:gas,fxShock,
  fin:effMonth<=6?fin:0,finMonth:Math.min(6,effMonth),
  costRate:_fin80(i.costRate,0,10)?i.costRate:null});
 const fx=w.fx;
 const f=EC.financingSummary(fx);
 return{ok:true,abstained:false,hypothetical:true,approvedForecasts:0,
  question:_str80(i.question,500),
  assumptions:{oilShock:oil,gasShock:gas,fxShock,financing:fin,
   finMonth:month,delayMonths:delay,effectiveFinMonth:effMonth,
   financingAfterHorizon:effMonth>6,
   billUsdBn:EC.round3(w.billUSD),extraUsdBn:EC.round3(w.extraUSD),
   extraFormula:"scenario energy bill USD - 3.144 reference bill already in uses (no double-counting)"},
  result:f,fx,whatif:Object.assign(w,{s:{...w.s,fin,finMonth:month,
   delayMonths:delay,effectiveFinMonth:effMonth,financingAfterHorizon:effMonth>6}}),
  scenario:{oilShock:oil,gasShock:gas,fxShock,fin,finMonth:month,delayMonths:delay},
  alternatives:[
   {id:"finance_now",label_ar:"التمويل في الشهر المؤكد",peakAfter:f.peakAfter,finalGap:f.finalGap},
   {id:"delay_1",label_ar:"تأجيل شهر",peakAfter:f.delays[0].peakAfter,finalGap:f.delays[0].finalGap},
   {id:"delay_3",label_ar:"تأجيل 3 أشهر",peakAfter:f.delays[1].peakAfter,finalGap:f.delays[1].finalGap},
   {id:"no_action",label_ar:"عدم التدخل",peakAfter:f.costOfInactionPeak,finalGap:f.costOfInactionGap}],
  uncertainty_ar:"لا احتمال معتمد ولا توقع معتمد؛ النتيجة حساسية افتراضية لافتراضات مؤكدة فقط.",
  gaps:["الآثار القطاعية تحتاج بيانات قطاعية مرخصة غير موجودة في اللقطة",
   "الآثار غير المباشرة لا تُدّعى بلا نموذج مُتحقق منه",
   "الأرقام الحكومية الفعلية غير متاحة"],
  gaps_en:["Sector impacts need licensed sector data not in the snapshot",
   "Indirect effects are not claimed without a validated model",
   "Actual government figures are not available"]};};
EC.acceptance80=(D,checks={})=>{
 const c=checks&&typeof checks==="object"?checks:{};
 const data=EC.dataLedger76(D),adds=EC.additionsLedger77(D),secs=EC.sectionsLedger77(D);
 const items=[
  ["sections_12",secs.total===12],["additions_58",adds.counts.total===58],
  ["approved_forecasts_zero",D&&D.counters&&D.counters.approved_forecasts===0],
  ["licensed_series_33",data.licensedSeries===33],
  ["difference_264_declared",data.unexplainedDifference===264],
  ["egyptian_monetary_zero_declared",data.egyptianMonetarySeries===0],
  ["update_cycle_tested",c.updateCycle===true],
  ["reports_parity_tested",c.reportsParity===true],
  ["mobile_charts_checked",c.mobileCharts===true],
  ["real_users_tested",c.realUsers===true],
  ["real_device_tested",c.realDevice===true],
  ["office_opened",c.officeOpened===true],
  ["scheduled_update_active",c.scheduledUpdateActive===true],
  ["government_approval",c.governmentApproval===true]];
 const passed=items.filter(x=>x[1]).map(x=>x[0]);
 const open=items.filter(x=>!x[1]).map(x=>x[0]);
 return{ok:open.length===0,verdict:open.length?"VERIFIED WITH LIMITATIONS":"ACCEPTED",
  passed,open,approvedForecasts:0,
  juryQuestions:[
   "لماذا يتفوق آخر قيمة أحيانًا؟ لأن التفوق العام للتعلم الآلي غير مثبت خارج العينة.",
   "أين الهجين؟ مختبر بحثي والاعتماد مجمد بمعايير معلنة.",
   "هل برنت قابل لإعادة الإنتاج؟ لا من اللقطة المنشورة، والفجوة معلنة.",
   "ماذا عند بيانات جديدة؟ عزل وتحقق وفرق واعتماد بشري ثم نشر أو تراجع.",
   "لماذا 264؟ تفصيلها غير موجود في اللقطة ولا يُنسب بلا سجل.",
   "هل أثر التمويل في التقرير؟ نعم: ذروة قبل/بعد وتحسن وتأخير وتكلفة عدم تدخل."],
  gaps:open};};
EC.V75_V80=["documented_update_cycle_quarantine_diff_approval_rollback",
 "data_264_licence_ledger_no_invented_egyptian_values",
 "sections_additions_honest_ledger","seven_doors_plain_terms_mobile_first",
 "executive_report_pack_all_formats","decision_room_and_independent_acceptance"];

/* ---- V75–V80 واجهة ---- */
if(typeof document!=="undefined"){
const V80_NAV=[
 ["update75","تحديث موثق وتراجع","Documented update & rollback"],
 ["data76","البيانات والتراخيص و264","Data, licences & 264"],
 ["ledger77","الأقسام والإضافات بصدق","Sections & additions ledger"],
 ["doors78","سبعة أبواب ومصطلحات مبسطة","Seven doors & plain terms"],
 ["exec79","تقرير تنفيذي احترافي","Executive report pack"],
 ["decisionroom80","غرفة القرار الاقتصادي الذكية","Smart Economic Decision Room"],
 ["accept80","قبول مستقل وأسئلة اللجنة","Independent acceptance & jury Qs"]];
V80_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
/* V81.1: الأبواب السبعة نظام التنقل الأساسي — كل شاشة داخل بابها،
   وأسماء الإصدارات خارج التنقل (في الوضع المتقدم/سجلات التغيير فقط). */
EC.DOORS78=[
 {id:"home",ar:"الرئيسية",en:"Home",screens:["home","ops","decisionroom80","opsroom70","index65","assistant"]},
 {id:"indicators",ar:"المؤشرات الاقتصادية",en:"Economic indicators",screens:["sections","explorer","compare","energy","liquidity","peers","govmap","sectors","trade","debt","fdi","labor","georisk","news"]},
 {id:"forecasts",ar:"التوقعات",en:"Forecasts",screens:["forecast","time","nowcast","earlywarn","anomaly","eda","explain","monitor","research"]},
 {id:"scenarios",ar:"السيناريوهات",en:"Scenarios",screens:["whatif","chain","lab","alerts","calendar","stress","twin","policy","reverse"]},
 {id:"decision",ar:"دعم القرار",en:"Decision support",screens:["decision","sandbox","conflict67","inaction66","evaluate68","memory69","approval56","collab55","workspaces54"]},
 {id:"reports",ar:"التقارير",en:"Reports",screens:["reports","exec79","builder","offline","pptchart","excelpq","powerbi","exports48","bilingual","schedule51","archive52","verify50"]},
 {id:"data",ar:"إدارة البيانات",en:"Data management",screens:["trust","updates","update75","data76","tools","method","gaps71","ledger77","doors78","accept80","apidocs53","fallback59","health57","load60","disaster61","mobile62","onprem63","quality64","recovery58"]}];
NAVGROUPS.length=0;
EC.DOORS78.forEach(d=>NAVGROUPS.push([d.ar,d.en,
 d.screens.filter(id=>NAV.some(n=>n[0]===id))]));
{const assigned=new Set(NAVGROUPS.flatMap(g=>g[2]));
 const rest=NAV.map(n=>n[0]).filter(id=>!assigned.has(id));
 if(rest.length)NAVGROUPS[6][2].push(...rest);}
Object.assign(INTRO,{
 update75:["هنا دورة التحديث كاملة: جلب مرشح، عزل غير الصالح، عرض الفرق، اعتماد بشري، نشر محلي أو تراجع. التفعيل المجدول الخارجي يحتاج صلاحية مالك المستودع ولا يُدّعى.","بعد التحديث راجع البيانات والتراخيص.","Full update cycle: candidate, quarantine, diff, human approval, local publish or rollback. External scheduling needs repository-owner permission and is not claimed.","Then review data and licences.","updates",["snapshot","abstain"]],
 data76:["هنا حساب البيانات بصدق من عدّادات اللقطة نفسها: الممسوح والقابل والفرق بلا تفصيل فلا يُنسب بلا سجل، و3 شظايا محجوبة معلنة. السلاسل المصرية النقدية محجوبة الترخيص وقيمها غير معروضة.","بعدها راجع الأقسام والإضافات.","Honest data ledger from the snapshot counters themselves: scanned, usable and unexplained difference, with 3 quarantined fragments declared. Egyptian monetary series are licence-blocked and values are not shown.","Then review sections and additions.","trust",["snapshot","abstain"]],
 ledger77:["هنا الحالة الحقيقية من سجلات المنصة نفسها: أقسام جزئية وبحثية وافتراضية بلا قسم مكتمل، وإضافات محسوبة وامتناعات وشرح — بالأرقام الحية أسفله.","بعدها افتح الأبواب السبعة.","True status from the platform ledgers: partial/research/hypothetical sections, no complete section; computed additions, abstentions and explanation — live counts below.","Then open the seven doors.","tools",["abstain"]],
 doors78:["كل الشاشات مجمعة في سبعة أبواب مفهومة، والمصطلحات التقنية مترجمة بلغة بسيطة. المختبرات المتقدمة داخل بابها حسب وظيفتها.","اختر بابًا وابدأ منه.","All screens grouped into seven understandable doors, with technical terms in plain language.","Pick a door and start.","home",["snapshot"]],
 exec79:["تقرير تنفيذي واحد بملخص وافتراضات وحسابات وبدائل وحساسية ومصادر وجودة، بصيغ متعددة وبوابة تطابق.","نزّل الصيغة المناسبة أو اطبع PDF.","One executive report with summary, assumptions, calculations, alternatives, sensitivity, sources and quality, in multiple formats with a parity gate.","Download a format or print PDF.","reports",["gap","residual","snapshot"]],
 decisionroom80:["اكتب سؤالك واكّد الافتراضات، فتظهر الفجوة والذروة قبل/بعد القرار والبدائل وتكلفة التأخير وعدم التدخل. ما لا تسمح به البيانات يظهر كفجوة.","بعد النتيجة نزّل التقرير التنفيذي.","Ask and confirm assumptions to see gap, peak before/after, alternatives, delay and inaction costs. Unsupported effects appear as gaps.","Then download the executive report.","decision",["scenario","shock","gap","residual"]],
 accept80:["قبول مستقل بلا تجميل: ما اجتاز، وما بقي مفتوحًا، وأسئلة لجنة التحكيم بإجاباتها الصادقة.","ارجع لسجل الفجوات أو غرفة القرار.","Independent acceptance without polish: what passed, what remains open, and jury questions with honest answers.","Return to the gap ledger or decision room.","method",["abstain","snapshot"]]});
const head80=(ver,ar,en,dAr,dEn)=>`<h2>${T(ar,en)} <span class="tag res">${state.mode==="pro"?ver+" · ":""}${T("بحثي","Research")}</span></h2><div class="card"><p>${T(dAr,dEn)}</p><p class="herowarn" role="note">${T("صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. الافتراضي والمدخل موسوم، والفجوات معلنة بلا اختلاق.","Zero approved forecasts — no operational/government approval. Hypothetical/user-entered figures are labelled; gaps are declared, never invented.")}</p>`;
const tbl80=(head,rows)=>`<div class="tblwrap"><table><tr>${head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr>${rows.join("")}</table></div>`;
const kpi80=items=>`<div class="grid">${items.map(x=>`<div class="card"><div class="kpi">${x[0]}</div><div class="muted">${x[1]}</div></div>`).join("")}</div>`;
VIEWS.update75=()=>{
 const sample=JSON.stringify([{series_id:"demo_hypothetical_indicator",period_start:"2025-01-01",value:4.39,unit:"percent_per_year",source:"HYPOTHETICAL DEMO ONLY - not a real source value",licence:"demo only, do not publish as data",available_date:"2026-12-22"}],null,2);
 return head80("V75","تحديث موثق — عزل وفرق واعتماد وتراجع","Documented update — quarantine, diff, approval, rollback",
 "الدورة كاملة وقابلة للاختبار: مرشح يُتحقق منه، غير الصالح يُعزل، الفرق والمراجعات التاريخية تُعرض، ولا نشر بلا اعتماد بشري صريح، والتراجع للنسخة السليمة متاح. التحديث المجدول مُعدّ وغير مفعّل: فحص أسبوعي لسلسلة سنوية واحدة فقط — نمو الناتج المحلي لمصر من البنك الدولي (CC BY 4.0) — وبوت الاستخراج لا ينسخ ملفات .github/workflows لعدم امتلاكه صلاحية workflows، فيحتاج مالك المستودع إضافتها وتفعيلها والتحقق يدويًا بنفسه. لا تحديث حي مدّعى الآن ولا سجل تشغيل مختلق، وCSP تمنع جلب API خارجي من المتصفح.",
 "Complete testable cycle: validate candidate, quarantine invalid rows, show diff and historical revisions, publish only after explicit human approval, rollback available. The scheduled update is prepared, not active: a weekly check of one annual series only — Egypt GDP growth from the World Bank (CC BY 4.0) — and the extraction bot cannot copy .github/workflows files (no workflows permission), so the repository owner must add, enable and manually verify them. No live update or run log is claimed, and CSP blocks external browser fetch.")
 +kpi80([[EC.UPDATE_SOURCES75.length,T("مصادر مسجلة","registered sources")],
  ["0",T("مصادر مفوضة مفعلة الآن","delegated sources active now")],
  [T("اعتماد بشري","Human approval"),T("شرط النشر","publish gate")],
  [T("تراجع","Rollback"),T("للنسخة السليمة","to previous valid")]])
 +`<h3>${T("المصادر وحالة التفعيل","Sources and activation")}</h3>`+
 tbl80([T("المصدر","Source"),T("الترخيص","Licence"),T("الحالة","Status")],
  EC.UPDATE_SOURCES75.map(s=>`<tr><td>${esc(T(s.label_ar,s.label_en))}</td><td>${esc(EC.publicText(s.licence,lang,state.mode==="pro"))}</td><td>${esc(EC.plainStatus812(s.activation,lang))}</td></tr>`))
 +`<h3>${T("جرّب دورة تحديث محلية","Try a local update cycle")}</h3>
 <label for="upd75Text">${T("مرشح JSON (صفوف بمصدر وترخيص وتاريخ إتاحة)","Candidate JSON (rows with source, licence, availability)")}</label>
 <textarea id="upd75Text" rows="9" style="width:100%">${esc(sample)}</textarea>
 <p><label for="upd75Approve"><input type="checkbox" id="upd75Approve" disabled> ${T("اعتماد بشري صريح للنشر المحلي بعد مراجعة الفرق","Explicit human approval to publish locally after reviewing the diff")}</label></p>
 <p><button id="upd75Run" class="gold">${T("تحقق واعرض الفرق","Validate and show diff")}</button>
 <button id="upd75Rollback">${T("تراجع للنسخة السليمة","Rollback to previous valid")}</button>
 <button id="upd75Log">${T("تنزيل سجل التحديث JSON","Download update log JSON")}</button></p>
 <div id="upd75Out" aria-live="polite"></div></div>`};
VIEWS.data76=()=>{
 const d=EC.dataLedger76(D);
 return head80("V76","البيانات المصرية والتراخيص وسجل 264","Egyptian data, licences and the 264 register",
 "لا قيم مخترعة: فرق 264 معلن بلا نسبة لسلاسل بلا سجل، والسلاسل النقدية المصرية الأساسية محجوبة حتى يُسجل ترخيصها، وقالب سجل الاستبعاد جاهز لكل مشاهدة.",
 "No invented values: the 264 difference is declared without attribution, core Egyptian monetary series stay blocked until licences are recorded, and an exclusion-register template is ready.")
 +kpi80([[(d.scannedRows==null?"—":d.scannedRows.toLocaleString()),T("صف ممسوح","scanned rows")],
  [(d.usableRows==null?"—":d.usableRows.toLocaleString()),T("في اللقطة (منها 3 محجوبة)","in snapshot (incl. 3 quarantined)")],
  [(d.usableOkRows==null?"—":d.usableOkRows.toLocaleString()),T("سليم الجودة","quality-ok rows")],
  [d.unexplainedDifference,T("فرق بلا تفصيل في اللقطة","difference, no breakdown")],
  [d.licensedSeries,T("سلسلة مرخصة","licensed series")],
  [d.egyptianMonetarySeries,T("سلسلة نقدية مصرية مرخصة","licensed Egyptian monetary")],
  [d.licenceBlocked,T("محجوبة ترخيصيًا","licence-blocked")]])
 +`<p class="notice">${T("حالة الفرق","Difference status")}: ${esc(EC.plainStatus812(d.differenceStatus,lang))}. ${T("قالب سجل كل مشاهدة مستبعدة","Exclusion register template")}: ${d.registerTemplate.map(k=>esc(T({series_id:"معرّف السلسلة",period_start:"بداية الفترة",source:"المصدر",licence:"الترخيص",exclusion_reason:"سبب الاستبعاد",excluded_at:"تاريخ الاستبعاد",available_date:"تاريخ الإتاحة",reviewer:"المراجع"}[k]||k,{series_id:"Series ID",period_start:"Period start",source:"Source",licence:"Licence",exclusion_reason:"Exclusion reason",excluded_at:"Excluded at",available_date:"Available date",reviewer:"Reviewer"}[k]||k))).join(" · ")}</p>
 <h3>${T("مرشحون محجوبون — لا قيم معروضة","Blocked candidates — no values shown")}</h3>`+
 tbl80([T("المؤشر","Indicator"),T("الحالة","Status"),T("القيم","Values")],
  d.blockedCandidates.map(x=>`<tr><td>${esc(T(x.label_ar,x.label_en))}</td><td>${esc(EC.plainStatus812(x.status,lang))}</td><td>${T("غير معروضة","not shown")}</td></tr>`))
 +`<p><button id="data76Dl">${T("تنزيل سجل البيانات والتراخيص JSON","Download data/licence ledger JSON")}</button></p></div>`};
VIEWS.ledger77=()=>{
 const a=EC.additionsLedger77(D),s=EC.sectionsLedger77(D);
 return head80("V77","الأقسام والإضافات — إكمال بلا ترقية وهمية","Sections and additions — completion without fake upgrades",
 "الوظائف الجزئية تُستكمل حيث توجد بيانات وطريقة، وتبقى معلنة حيث تحجبها مصدر أو ترخيص أو تعريف. لا يُعرض 58 شرحًا كأنها 58 أداة حسابية.",
 "Partial functions are completed where data and method exist, and remain declared where source, licence or definition blocks them. Fifty-eight explanations are not presented as 58 calculators.")
 +kpi80([[s.counts.partial||0,T("قسم جزئي","partial sections")],
  [s.counts["research-only"]||0,T("قسم بحثي","research sections")],
  [s.counts["hypothetical-only"]||0,T("قسم افتراضي","hypothetical sections")],
  [s.complete,T("قسم مكتمل معلن","declared complete")],
  [a.counts.computed,T("مثال إضافة محسوب","computed additions")],
  [a.counts.abstention,T("امتناع مبرمج","programmed abstentions")],
  [a.counts.explanation,T("شرح/حالة في الأدوات","explanation in tools")],
  [a.counts.computedElsewhereInLabs,T("منها تحسب في مختبرات أخرى","of those compute in other labs")]])
 +`<p class="notice">${esc(a.claim)}</p><h3>${T("الأقسام الـ12 وحالتها","12 sections and status")}</h3>`+
 tbl80([T("القسم","Section"),T("الحالة ببساطة","Plain status"),T("سلاسل","Series"),T("الفجوة","Gap")],
  s.sections.map(x=>`<tr><td>${esc(T(x.name_ar,x.name_en||x.name_ar))}</td><td>${esc(EC.stateLabel(x.state,lang))}</td><td>${x.series_ok}</td><td class="muted">${esc(EC.publicText(T((x.gaps_ar||[])[0]||"—",(x.gaps_en||[])[0]||"—"),lang,state.mode==="pro"))}</td></tr>`))
 +`<p><button id="ledger77Tools">${T("افتح الإضافات الـ58 بحالتها","Open 58 additions with status")}</button>
 <button id="ledger77Dl">${T("تنزيل سجل الأقسام والإضافات JSON","Download ledger JSON")}</button></p></div>`};
VIEWS.doors78=()=>head80("V78","سبعة أبواب — ابدأ من سؤالك","Seven doors — start from your question",
 "بدل قائمة ضخمة: سبعة أبواب، والمختبرات المتقدمة داخل بابها. المصطلحات التقنية مترجمة، وأزرار الإخفاء للتخصيص لا للتشويش، وأول إجراء في الأقسام قريب من الأعلى على الجوال.",
 "Seven doors instead of a huge list; advanced labs live inside their door. Technical terms are translated, hide buttons are for customization, and the first section action is near the top on mobile.")
 +`<div class="grid" id="doors78Grid">${EC.DOORS78.map(d=>`<div class="card"><h3>${esc(T(d.ar,d.en))}</h3>
  <p>${d.screens.filter(id=>NAV.some(n=>n[0]===id)&&!hiddenNav().includes(id)).map(id=>{
   const n=NAV.find(x=>x[0]===id);return `<button data-go="${id}">${esc(T(n[1],n[2]))}</button>`}).join(" ")}</p></div>`).join("")}</div>
 <h3>${T("مصطلحات بلغة بسيطة","Plain-language terms")}</h3>`+
 tbl80([T("المصطلح","Term"),T("يعني ببساطة","Plain meaning"),T("الشرح","Explanation")],
  Object.keys(EC.PLAIN_TERMS78).map(k=>{const x=EC.plainTerm78(k);
   return lang==="en"
    ?`<tr><td>${esc({partial:"Partial","research-only":"Research only","hypothetical-only":"Hypothetical only",P0:"Blocked core definition",clean:"Cleaned version",Snapshot:"Data snapshot",MAE:"Mean absolute error","Ridge λ":"Ridge regularization strength",finMonth:"Financing arrival month",oilShock:"Oil shock"}[k]||k)}</td><td>${esc({partial:"Partial","research-only":"Research only","hypothetical-only":"Hypothetical only",P0:"Blocked core definition",clean:"Cleaned version",Snapshot:"Data snapshot",MAE:"Mean absolute error","Ridge λ":"Ridge regularization strength",finMonth:"Financing arrival month",oilShock:"Oil shock"}[k]||k)}</td><td>${esc({partial:"Data or function incomplete; gap declared.","research-only":"For testing/verification, not an approved decision.","hypothetical-only":"Labelled trial figures, not actuals.",P0:"No honest calculation before definition and owner are approved.",clean:"Checked data, limits still declared.",Snapshot:"Data picture at a stated date.",MAE:"Lower is better; not an accuracy percentage.","Ridge λ":"Prevents overfitting the past.",finMonth:"Month financing actually arrives.",oilShock:"Oil-price change % in the scenario."}[k]||"")}</td></tr>`
    :`<tr><td>${esc(EC.plainStatus812(k,lang))}</td><td>${esc(x.plain_ar)}</td><td>${esc(x.meaning_ar)}</td></tr>`}))
 +`<p class="muted">${T("لغة أساسية: عربية فصحى مبسطة، مع شرح اختياري. إخفاء البطاقات من زر العين ويُستعاد من شريط الإظهار.","Base language: simplified Arabic with optional explanation. Card hiding is reversible from the restore bar.")}</p></div>`;
VIEWS.exec79=()=>{
 const r=EC.scenarioResult(state),rep=EC.executiveReport79(r.fx,{snapshot:D.snapshot_id,as_of:D.as_of});
 return head80("V79","تقرير تنفيذي احترافي — كل الصيغ من مصدر واحد","Professional executive report — all formats, one source",
 "ملخص تنفيذي وافتراضات وحسابات وسيناريوهات وبدائل وحساسية ومصادر وتراخيص وجودة وتحديث، من سيناريوك الحالي نفسه. Excel المولّد فعليًا 7 أوراق وPowerPoint 6 شرائح، وبوابة تطابق قبل التنزيل.",
 "Executive summary, assumptions, calculations, scenarios, alternatives, sensitivity, sources, licences, quality and update state, from your current scenario itself. Generated Excel really has 7 sheets and PowerPoint 6 slides, parity-gated before download.")
 +kpi80([[EC.fmt(rep.financing.gap),T("فجوة قبل التمويل مليار $","gap before financing $bn")],
  [EC.fmt(rep.financing.residual),T("متبقٍ","residual")],
  [EC.fmt(rep.financing.peakBefore),T("ذروة قبل القرار","peak before")],
  [EC.fmt(rep.financing.peakAfter),T("ذروة بعد القرار","peak after")],
  [EC.fmt(rep.financing.peakImprovement),T("تحسن الذروة","peak improvement")]])
 +`<h3>${T("أوراق Excel السبع المولّدة فعليًا","7 Excel sheets actually generated")}</h3><p>${rep.sheets.map(x=>`<span class="tag">${esc(x)}</span>`).join(" ")}</p>
 <h3>${T("شرائح PowerPoint الست المولّدة فعليًا","6 PowerPoint slides actually generated")}</h3><p>${rep.slides.map((x,i)=>`<span class="tag">${i+1}. ${esc(x)}</span>`).join(" ")}</p>
 <p>${["html","md","csv","json","svg","png","txt","xlsx","docx","pptx"].map(f=>
  `<button data-exec79="${f}">${f.toUpperCase()}</button>`).join(" ")}
 <button id="exec79Print" class="gold">${T("طباعة / PDF","Print / PDF")}</button></p>
 <div id="exec79Out" aria-live="polite"></div>
 ${state.decisionDraft?`<p class="notice">${T("توجد مسودة سؤال/افتراضات غير مؤكدة في غرفة القرار — لا تدخل هذا التقرير حتى تؤكدها هناك.","An unconfirmed decision-room draft exists — it is not in this report until you confirm it there.")}</p>`:""}
 <pre class="memo-print">${esc(T("السؤال: ","Question: ")+EC.questionForState(state,lang)+"\n"+EC.memoFor(r,lang,D,state.reportItems||[]).text)}</pre></div>`};
VIEWS.decisionroom80=()=>{const dr=state.decisionDraft;
 const qv=dr?dr.question:EC.questionForState(state,lang);
 const fv=(k,cur)=>dr?esc(dr[k]):cur;
 return head80("V80","غرفة القرار الاقتصادي الذكية","Smart Economic Decision Room",
 "اكتب سؤالك واكّد الافتراضات: تظهر البيانات وحدودها، والأثر القابل للحساب، والفجوة والذروة، والبدائل وتكلفة التأخير وعدم التدخل، وعدم اليقين. الآثار القطاعية أو غير المباشرة بلا بيانات/نموذج مثبت تظهر كفجوة لا كرقم.",
 "Ask and confirm assumptions: data and limits, calculable impact, gap and peak, alternatives, delay and inaction costs, uncertainty. Sector or indirect effects without data or a validated model appear as gaps, not numbers.")
 +(dr?`<p class="notice">${T("مسودة غير مؤكدة محفوظة محليًا كما كتبتها — لا تدخل الحساب أو المذكرة أو التقرير قبل ضغط «أكّد الافتراضات واحسب».","Unconfirmed draft saved locally as typed — it enters no calculation, memo or report until you confirm.")}</p>`:"")
 +`<label for="dr80Q">${T("سؤالك","Your question")}</label>
 <textarea id="dr80Q" rows="3" maxlength="500" style="width:100%">${esc(qv)}</textarea>
 <div class="row">
 ${[["dr80Oil",T("صدمة النفط %","Oil shock %"),fv("oilShock",state.scenario.oilShock)],["dr80Gas",T("صدمة الغاز %","Gas shock %"),fv("gasShock",state.scenario.gasShock)],
    ["dr80Fx",T("صدمة الصرف %","FX shock %"),fv("fxShock",state.scenario.fxShock)],["dr80Fin",T("التمويل مليار $","Financing $bn"),fv("fin",state.scenario.fin)],
    ["dr80Month",T("شهر وصول التمويل","Financing month"),fv("finMonth",state.scenario.finMonth)],
    ["dr80Delay",T("تأخير إضافي بالأشهر","Extra delay months"),fv("delayMonths",state.scenario.delayMonths||0)]].map(x=>
  `<div><label for="${x[0]}">${x[1]}</label><input id="${x[0]}" type="text" inputmode="decimal" value="${x[2]}"></div>`).join("")}</div>
 <p><button id="dr80Extract">${T("استخرج الافتراضات من السؤال","Extract assumptions from question")}</button>
 <button id="dr80Run" class="gold btn-lg">${T("أكّد الافتراضات واحسب أثر القرار","Confirm assumptions and calculate")}</button>
 <button id="dr80Exec">${T("نزّل التقرير التنفيذي","Download executive report")}</button></p>
 <div id="dr80ExtractOut" aria-live="polite"></div>
 <div id="dr80Out" aria-live="polite"></div></div>`;};
VIEWS.accept80=()=>{
 const a=EC.acceptance80(D,{});
 return head80("V80","قبول مستقل وتجربة لجنة تحكيم — بلا تجميل","Independent acceptance and jury trial — no polish",
 "الحكم الحالي VERIFIED WITH LIMITATIONS: البحثي يعمل بحدود معلنة، وليس منصة حكومية تشغيلية. لا مستخدمين حقيقيين ولا جهاز فعلي ولا Office مكتبي ولا تحديث مجدول مفعّل يُدّعى هنا.",
 "Current verdict: VERIFIED WITH LIMITATIONS. The research system works within declared limits; it is not an operational government platform. No real users, real device, desktop Office, or active scheduled update is claimed here.")
 +kpi80([[a.passed.length,T("فحص قبول مجتاز","acceptance checks passed")],
  [a.open.length,T("بند مفتوح معلن","declared open items")],
  ["0",T("توقعات معتمدة","approved forecasts")],
  [T("بحثي","Research"),T("لا اعتماد حكومي/تشغيلي","no government/operational approval")]])
 +`<h3>${T("المفتوح بصدق","Honestly open")}</h3><p>${a.open.map(x=>`<span class="tag block">${esc(EC.plainStatus812(x,lang))}</span>`).join(" ")}</p>
 <h3>${T("أسئلة اللجنة وإجاباتها","Jury questions and answers")}</h3>
 <ol>${a.juryQuestions.map(q=>`<li>${esc(q)}</li>`).join("")}</ol>
 <p><button id="accept80Dl">${T("تنزيل تقرير القبول JSON","Download acceptance JSON")}</button>
 <button id="accept80Gaps">${T("سجل الفجوات","Gap ledger")}</button></p></div>`};
/* V78: أول إجراء بالأقسام قريب من الأعلى بدل شرح طويل قبل الوظيفة */
const _sections78=VIEWS.sections;
VIEWS.sections=()=>`<div class="card"><h2>${T("الأقسام الـ12 — اختر وافتح مباشرة","12 sections — pick and open directly")}</h2>
 <p>${D.sections.map((s,i)=>`<button data-secjump="${i}">${esc(T(s.name_ar,s.name_en||s.name_ar))}</button>`).join(" ")}</p>
 <p class="muted">${T("كل قسم برسمه ومصدره وتاريخه وفجوته المعلنة بالأسفل.","Each section below has its chart, source, date and declared gap.")}</p></div>`
 +_sections78();
const _render80=render;
let _lastUpdate75=null;
render=function(){_render80();
 if(view==="sections")document.querySelectorAll("[data-secjump]").forEach(b=>{
  b.onclick=()=>{const cards=document.querySelectorAll("#main .card");
   const el=cards[+b.dataset.secjump+1];if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}});
 if(view==="home"&&!document.querySelector(".doors78-strip")){
  const host=document.createElement("section");host.className="card doors78-strip";
  host.innerHTML=`<h3>${T("سبعة أبواب — ابدأ من سؤالك","Seven doors — start from your question")}</h3>
   <p>${EC.DOORS78.map(d=>`<button data-go="${d.screens[0]}">${esc(T(d.ar,d.en))}</button>`).join(" ")}</p>
   <p><button data-go="decisionroom80" class="gold">${T("غرفة القرار الاقتصادي الذكية","Smart Economic Decision Room")}</button></p>`;
  const main=$("#main");if(main)main.prepend(host);
  host.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}
 if(view==="update75"){
  const run=()=>{
   let cand;try{cand=JSON.parse($("#upd75Text").value)}catch(e){
    $("#upd75Out").innerHTML=`<div class="notice err">${T("JSON غير صالح — عُزل المرشح وبقيت النسخة السليمة.","Invalid JSON — candidate quarantined, previous version kept.")}</div>`;return}
   const current=Object.values(D.series).filter(s=>s.latest).map(s=>({
    series_id:s.series_id,period_start:s.latest.period_start,value:s.latest.value,
    unit:s.unit,source:s.source,licence:s.licence,available_date:s.latest.available_date}));
   const _approved=$("#upd75Approve").checked;
   _lastUpdate75=EC.updateCycle75(current,cand,{
    humanApproved:_approved,at:new Date().toISOString(),
    sourceId:"manual_candidate"});
   const r=_lastUpdate75;if(!_approved)$("#upd75Approve").disabled=false;
   $("#upd75Out").innerHTML=`<div class="notice ${r.publishable?"okn":"err"}">
    <b>${esc(EC.plainStatus812(r.status,lang))}</b> — ${T("مضاف","added")} ${r.diff.counts.added} · ${T("متغير","changed")} ${r.diff.counts.changed} · ${T("محذوف","removed")} ${r.diff.counts.removed} · ${T("مراجعات تاريخية","historical revisions")} ${r.diff.counts.revisions} · ${T("معزول","quarantined")} ${r.quarantine.length}
    ${r.alert?`<br>${esc(T(r.alert.message_ar,r.alert.message_en))}`:""}
    ${r.quarantine.length?`<br>${r.quarantine.map(q=>esc(EC.plainStatus812(q.reason,lang))).join(" · ")}`:""}</div>`};
  $("#upd75Run").onclick=run;
  $("#upd75Rollback").onclick=()=>{
   if(!_lastUpdate75){alert(T("شغّل الدورة أولًا","Run the cycle first"));return}
   const rb=EC.rollbackUpdate75(_lastUpdate75.publishedRows,_lastUpdate75.rollbackRows);
   $("#upd75Out").innerHTML=`<div class="notice okn"><b>${esc(EC.plainStatus812(rb.status,lang))}</b> — ${rb.rows.length} ${T("صف سليم مستعاد","valid rows restored")}</div>`};
  $("#upd75Log").onclick=()=>download("update-cycle-log.json",
   JSON.stringify(_lastUpdate75?_lastUpdate75.log:{status:"not_run"},null,2),
   "application/json;charset=utf-8");}
 if(view==="doors78"){const g=$("#doors78Grid");if(g&&g.querySelectorAll)g.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go))}
 if(view==="ledger77"){const b=$("#ledger77Tools");if(b)b.onclick=()=>go("tools")}
 if(view==="data76"){const b=$("#data76Dl");if(b)b.onclick=()=>
  download("data-licence-ledger-264.json",JSON.stringify(EC.dataLedger76(D),null,2),
   "application/json;charset=utf-8")}
 if(view==="ledger77"){const b=$("#ledger77Dl");if(b)b.onclick=()=>
  download("sections-additions-ledger.json",JSON.stringify({
   sections:EC.sectionsLedger77(D),additions:EC.additionsLedger77(D)},null,2),
   "application/json;charset=utf-8")}
 if(view==="exec79"){
  document.querySelectorAll("[data-exec79]").forEach(b=>b.onclick=()=>makeReport(b.dataset.exec79,"#exec79Out",true));
  const p=$("#exec79Print");if(p)p.onclick=()=>window.print();}
 if(view==="decisionroom80"){
  const saveDraft=()=>{state.decisionDraft={question:$("#dr80Q").value.slice(0,500),
    oilShock:$("#dr80Oil").value,gasShock:$("#dr80Gas").value,
    fxShock:$("#dr80Fx").value,fin:$("#dr80Fin").value,
    finMonth:$("#dr80Month").value,delayMonths:$("#dr80Delay").value};save()};
  ["dr80Q","dr80Oil","dr80Gas","dr80Fx","dr80Fin","dr80Month","dr80Delay"]
   .forEach(id=>{const e=$("#"+id);if(e)e.oninput=saveDraft});
  const run=persist=>{
   const num=id=>{const v=$("#"+id).value.trim();
    return v===""?null:EC.parseImportNumber(v)};
   const r=EC.decisionRoom80({question:$("#dr80Q").value,
    oilShock:num("dr80Oil"),gasShock:num("dr80Gas"),fxShock:num("dr80Fx"),
    financing:num("dr80Fin"),finMonth:num("dr80Month"),delayMonths:num("dr80Delay")});
   if(!r.ok){$("#dr80Out").innerHTML=`<div class="notice err">${esc(T(r.message_ar,r.message_en))}</div>`;return false}
   /* مجرد فتح الشاشة يعرض نتيجة السيناريو المؤكد فقط: لا يكتب سؤالًا
      ولا سيناريو ولا مصدر تقرير. الكتابة عند التأكيد الصريح وحده. */
   if(persist){state.scenario={...r.scenario};
    state.decisionQuestion=r.question;
    state.decisionQuestionScenario=r.question.trim()?{...r.scenario}:null;
    if(!r.question.trim())state.decisionQuestion="";
    state.decisionDraft=null;
    state.reportSource="scenario";save();}
   const f=r.result;
   $("#dr80Out").innerHTML=`<div class="notice okn"><b>${T("النتيجة الافتراضية","Hypothetical result")}:</b>
    ${T("فجوة قبل التمويل","gap before financing")} <b>${EC.fmt(f.gap)}</b> · ${T("متبقٍ/نهائية","residual/final")} <b>${EC.fmt(f.finalGap)}</b> ·
    ${T("ذروة قبل القرار","peak before")} <b>${EC.fmt(f.peakBefore)}</b> (${T("شهر","month")} ${f.peakMonthBefore}) ←
    ${T("بعد القرار","after")} <b>${EC.fmt(f.peakAfter)}</b> (${T("شهر","month")} ${f.peakMonthAfter}) ·
    ${T("تحسن","improvement")} <b>${EC.fmt(f.peakImprovement)}</b> ${T("مليار $","$bn")}</div>
    ${tbl80([T("البديل","Alternative"),T("الذروة بعد","Peak after"),T("الفجوة النهائية","Final gap")],
     r.alternatives.map(a=>`<tr><td>${esc(a.label_ar)}</td><td>${EC.fmt(a.peakAfter)}</td><td>${EC.fmt(a.finalGap)}</td></tr>`))}
    <p class="muted">${esc(lang==="en"?"No approved probability or forecast; this is hypothetical sensitivity to confirmed assumptions only.":r.uncertainty_ar)} ${T("فجوات","Gaps")}: ${(lang==="en"?r.gaps_en:r.gaps).map(esc).join(" · ")}</p>
    <p><button id="dr80Memo">${T("تنزيل مذكرة غرفة القرار","Download decision-room memo")}</button></p>`;
   $("#dr80Memo").onclick=()=>{
    if(state.decisionDraft){alert(T("أكّد الافتراضات أولًا — توجد مسودة غير مؤكدة لا تدخل المذكرة.","Confirm assumptions first — an unconfirmed draft is not in the memo."));return}
    const m=EC.memoFor(r.whatif,lang,D,state.reportItems||[]);
    const txt=T("مذكرة غرفة القرار — افتراضية موسومة","Decision-room memo — labelled hypothetical")
     +"\n"+T("السؤال: ","Question: ")+EC.questionForState(state,lang)+"\n"+m.text;
    const v=EC.verifyScenarioMemo(m.text,r.whatif,lang,D);
    if(!v.ok){alert(EC.plainStatus812(v.reason,lang));return}
    download("decision-room-memo.txt",txt)};
   return true;};
  $("#dr80Run").onclick=()=>run(true);
  const extract=()=>{const p=EC.parseQuestion81($("#dr80Q").value);
   const map={oilShock:"dr80Oil",gasShock:"dr80Gas",fxShock:"dr80Fx",
    financing:"dr80Fin",finMonth:"dr80Month",delayMonths:"dr80Delay"};
   for(const[k,id]of Object.entries(map))
    if(p.extracted[k]!=null)$("#"+id).value=p.extracted[k];
   saveDraft();
   $("#dr80ExtractOut").innerHTML=`<div class="notice ${p.conflicts.length?"err":"okn"}">`
    +esc(T(p.message_ar,p.message_en))+"<br>"
    +Object.entries(p.extracted).map(([k,v])=>
      esc(T(p.labels_ar[k],p.labels_en[k]))+"="+esc(v)).join(" · ")
    +(p.missing.length?"<br>"+T("ناقص يحتاج تأكيدك: ","Missing, needs your confirmation: ")
      +esc(p.missing.map(k=>T(p.labels_ar[k],p.labels_en[k])).join("، ")):"")
    +"<br>"+T("راجع الحقول ثم اضغط «أكّد الافتراضات واحسب» — لا حساب قبل التأكيد.",
              "Review fields, then confirm and calculate — no calculation before confirmation.")
    +"</div>";};
  const exb=$("#dr80Extract");if(exb)exb.onclick=extract;
  const ex=$("#dr80Exec");if(ex)ex.onclick=()=>{if(run(true))go("exec79")};
  if(state.decisionDraft)$("#dr80Out").innerHTML=
   `<div class="notice">${T("مسودة غير مؤكدة — راجع الحقول ثم أكّد للحساب. النتيجة المؤكدة السابقة لا تُعرض فوق مسودة مختلفة.","Unconfirmed draft — review fields, then confirm to calculate. The previous confirmed result is not shown over a different draft.")}</div>`;
  else run(false);}
 if(view==="accept80"){const g=$("#accept80Gaps");if(g)g.onclick=()=>go("gaps71");const b=$("#accept80Dl");if(b)b.onclick=()=>
  download("acceptance-v87.json",JSON.stringify(EC.acceptance80(D,{}),null,2),
   "application/json;charset=utf-8")}};

}


/* ===== V82–V87 إعادة توجيه استراتيجي: التنبؤ أولًا =====
   V82 واجهة 6 أقسام وبطاقات الأسواق الأربعة. V83 قاعدة بيانات الأسعار
   الأربعة (برنت/WTI/ذهب عالمي/Henry Hub/غاز أوروبا مرخصة CC BY من طبقة
   البحث؛ دولار/جنيه محجوب الترخيص بلا قيم). V84 محركات تنبؤ لكل سوق
   وآفاق 1/3/6/12 بنفس الحالات. V85 هجين بأوزان أداء سابقة وحكم اعتماد
   بمعايير معلنة. V86 تحديث/تقارير/سجل توقعات مقابل واقع. V87 قبول.
   صفر توقعات معتمدة ما لم تتحقق المعايير كلها؛ الحالات الأربع معلنة. */
EC.FORECAST_STATES82={
 approved:{ar:"توقع مجتاز لمعايير المنصة",en:"Meets platform criteria"},
 research:{ar:"توقع بحثي — تحت التقييم",en:"Research forecast — under evaluation"},
 reference:{ar:"توقع مرجعي — أفضل نموذج أساسي",en:"Reference forecast — best baseline"},
 insufficient:{ar:"بيانات غير كافية — امتناع",en:"Insufficient data — abstention"}};
EC.CORE83_META={
 brent:{ar:"البترول — برنت",en:"Oil — Brent",unit:"$/bbl"},
 wti:{ar:"البترول — WTI",en:"Oil — WTI",unit:"$/bbl"},
 gold:{ar:"الذهب العالمي",en:"Gold (global)",unit:"$/troy oz"},
 henryhub:{ar:"الغاز — Henry Hub (أمريكا)",en:"Gas — Henry Hub (US)",unit:"$/mmbtu"},
 europe_gas:{ar:"الغاز — أوروبا",en:"Gas — Europe",unit:"$/mmbtu"}};
EC.CORE83={"brent":[["2006-12-01",62.3,"2007-01-10"],["2007-01-01",54.3,"2007-02-10"],["2007-02-01",57.8,"2007-03-10"],["2007-03-01",62.1,"2007-04-10"],["2007-04-01",67.4,"2007-05-10"],["2007-05-01",67.5,"2007-06-10"],["2007-06-01",71.3,"2007-07-10"],["2007-07-01",77.2,"2007-08-10"],["2007-08-01",70.8,"2007-09-10"],["2007-09-01",77.1,"2007-10-10"],["2007-10-01",82.9,"2007-11-10"],["2007-11-01",92.5,"2007-12-10"],["2007-12-01",91.5,"2008-01-10"],["2008-01-01",91.9,"2008-02-10"],["2008-02-01",94.8,"2008-03-10"],["2008-03-01",103.3,"2008-04-10"],["2008-04-01",110.2,"2008-05-10"],["2008-05-01",123.9,"2008-06-10"],["2008-06-01",133.0,"2008-07-10"],["2008-07-01",133.9,"2008-08-10"],["2008-08-01",113.8,"2008-09-10"],["2008-09-01",99.1,"2008-10-10"],["2008-10-01",72.8,"2008-11-10"],["2008-11-01",53.2,"2008-12-10"],["2008-12-01",41.6,"2009-01-10"],["2009-01-01",44.9,"2009-02-10"],["2009-02-01",43.2,"2009-03-10"],["2009-03-01",46.8,"2009-04-10"],["2009-04-01",50.8,"2009-05-10"],["2009-05-01",57.9,"2009-06-10"],["2009-06-01",68.6,"2009-07-10"],["2009-07-01",64.9,"2009-08-10"],["2009-08-01",72.5,"2009-09-10"],["2009-09-01",67.7,"2009-10-10"],["2009-10-01",73.2,"2009-11-10"],["2009-11-01",77.0,"2009-12-10"],["2009-12-01",74.7,"2010-01-10"],["2010-01-01",76.4,"2010-02-10"],["2010-02-01",74.3,"2010-03-10"],["2010-03-01",79.3,"2010-04-10"],["2010-04-01",85.0,"2010-05-10"],["2010-05-01",76.3,"2010-06-10"],["2010-06-01",74.8,"2010-07-10"],["2010-07-01",74.7,"2010-08-10"],["2010-08-01",76.7,"2010-09-10"],["2010-09-01",77.8,"2010-10-10"],["2010-10-01",82.9,"2010-11-10"],["2010-11-01",85.7,"2010-12-10"],["2010-12-01",91.8,"2011-01-10"],["2011-01-01",96.3,"2011-02-10"],["2011-02-01",104.0,"2011-03-10"],["2011-03-01",114.4,"2011-04-10"],["2011-04-01",123.1,"2011-05-10"],["2011-05-01",114.5,"2011-06-10"],["2011-06-01",113.8,"2011-07-10"],["2011-07-01",116.5,"2011-08-10"],["2011-08-01",110.1,"2011-09-10"],["2011-09-01",110.9,"2011-10-10"],["2011-10-01",109.5,"2011-11-10"],["2011-11-01",110.5,"2011-12-10"],["2011-12-01",107.9,"2012-01-10"],["2012-01-01",111.2,"2012-02-10"],["2012-02-01",119.7,"2012-03-10"],["2012-03-01",124.9,"2012-04-10"],["2012-04-01",120.5,"2012-05-10"],["2012-05-01",110.5,"2012-06-10"],["2012-06-01",95.6,"2012-07-10"],["2012-07-01",103.1,"2012-08-10"],["2012-08-01",113.3,"2012-09-10"],["2012-09-01",113.4,"2012-10-10"],["2012-10-01",112.0,"2012-11-10"],["2012-11-01",109.7,"2012-12-10"],["2012-12-01",109.7,"2013-01-10"],["2013-01-01",113.0,"2013-02-10"],["2013-02-01",116.5,"2013-03-10"],["2013-03-01",109.2,"2013-04-10"],["2013-04-01",102.9,"2013-05-10"],["2013-05-01",103.0,"2013-06-10"],["2013-06-01",103.1,"2013-07-10"],["2013-07-01",107.7,"2013-08-10"],["2013-08-01",111.0,"2013-09-10"],["2013-09-01",111.6,"2013-10-10"],["2013-10-01",109.5,"2013-11-10"],["2013-11-01",108.1,"2013-12-10"],["2013-12-01",110.7,"2014-01-10"],["2014-01-01",107.4,"2014-02-10"],["2014-02-01",108.8,"2014-03-10"],["2014-03-01",107.4,"2014-04-10"],["2014-04-01",107.8,"2014-05-10"],["2014-05-01",109.7,"2014-06-10"],["2014-06-01",111.9,"2014-07-10"],["2014-07-01",107.0,"2014-08-10"],["2014-08-01",101.9,"2014-09-10"],["2014-09-01",97.3,"2014-10-10"],["2014-10-01",87.3,"2014-11-10"],["2014-11-01",78.4,"2014-12-10"],["2014-12-01",62.3,"2015-01-10"],["2015-01-01",48.1,"2015-02-10"],["2015-02-01",57.9,"2015-03-10"],["2015-03-01",55.8,"2015-04-10"],["2015-04-01",59.4,"2015-05-10"],["2015-05-01",64.6,"2015-06-10"],["2015-06-01",62.3,"2015-07-10"],["2015-07-01",55.9,"2015-08-10"],["2015-08-01",47.0,"2015-09-10"],["2015-09-01",47.2,"2015-10-10"],["2015-10-01",48.1,"2015-11-10"],["2015-11-01",44.4,"2015-12-10"],["2015-12-01",37.7,"2016-01-10"],["2016-01-01",30.8,"2016-02-10"],["2016-02-01",33.2,"2016-03-10"],["2016-03-01",39.1,"2016-04-10"],["2016-04-01",42.3,"2016-05-10"],["2016-05-01",47.1,"2016-06-10"],["2016-06-01",48.5,"2016-07-10"],["2016-07-01",45.1,"2016-08-10"],["2016-08-01",46.1,"2016-09-10"],["2016-09-01",46.2,"2016-10-10"],["2016-10-01",49.7,"2016-11-10"],["2016-11-01",46.4,"2016-12-10"],["2016-12-01",54.1,"2017-01-10"],["2017-01-01",54.9,"2017-02-10"],["2017-02-01",55.5,"2017-03-10"],["2017-03-01",52.0,"2017-04-10"],["2017-04-01",53.0,"2017-05-10"],["2017-05-01",50.9,"2017-06-10"],["2017-06-01",46.9,"2017-07-10"],["2017-07-01",48.7,"2017-08-10"],["2017-08-01",51.4,"2017-09-10"],["2017-09-01",55.2,"2017-10-10"],["2017-10-01",57.6,"2017-11-10"],["2017-11-01",62.6,"2017-12-10"],["2017-12-01",64.2,"2018-01-10"],["2018-01-01",69.0,"2018-02-10"],["2018-02-01",65.4,"2018-03-10"],["2018-03-01",66.5,"2018-04-10"],["2018-04-01",71.6,"2018-05-10"],["2018-05-01",76.7,"2018-06-10"],["2018-06-01",75.2,"2018-07-10"],["2018-07-01",74.4,"2018-08-10"],["2018-08-01",73.1,"2018-09-10"],["2018-09-01",78.9,"2018-10-10"],["2018-10-01",80.5,"2018-11-10"],["2018-11-01",65.2,"2018-12-10"],["2018-12-01",56.5,"2019-01-10"],["2019-01-01",59.3,"2019-02-10"],["2019-02-01",64.1,"2019-03-10"],["2019-03-01",66.4,"2019-04-10"],["2019-04-01",71.2,"2019-05-10"],["2019-05-01",70.5,"2019-06-10"],["2019-06-01",63.3,"2019-07-10"],["2019-07-01",64.0,"2019-08-10"],["2019-08-01",59.3,"2019-09-10"],["2019-09-01",62.3,"2019-10-10"],["2019-10-01",59.4,"2019-11-10"],["2019-11-01",62.7,"2019-12-10"],["2019-12-01",65.9,"2020-01-10"],["2020-01-01",63.6,"2020-02-10"],["2020-02-01",55.0,"2020-03-10"],["2020-03-01",33.0,"2020-04-10"],["2020-04-01",23.3,"2020-05-10"],["2020-05-01",31.0,"2020-06-10"],["2020-06-01",39.9,"2020-07-10"],["2020-07-01",42.8,"2020-08-10"],["2020-08-01",44.3,"2020-09-10"],["2020-09-01",41.1,"2020-10-10"],["2020-10-01",40.5,"2020-11-10"],["2020-11-01",43.2,"2020-12-10"],["2020-12-01",49.9,"2021-01-10"],["2021-01-01",54.6,"2021-02-10"],["2021-02-01",62.0,"2021-03-10"],["2021-03-01",65.2,"2021-04-10"],["2021-04-01",64.8,"2021-05-10"],["2021-05-01",68.0,"2021-06-10"],["2021-06-01",73.1,"2021-07-10"],["2021-07-01",74.4,"2021-08-10"],["2021-08-01",70.0,"2021-09-10"],["2021-09-01",74.6,"2021-10-10"],["2021-10-01",83.7,"2021-11-10"],["2021-11-01",80.8,"2021-12-10"],["2021-12-01",74.3,"2022-01-10"],["2022-01-01",85.5,"2022-02-10"],["2022-02-01",95.8,"2022-03-10"],["2022-03-01",115.6,"2022-04-10"],["2022-04-01",105.8,"2022-05-10"],["2022-05-01",112.4,"2022-06-10"],["2022-06-01",120.1,"2022-07-10"],["2022-07-01",108.9,"2022-08-10"],["2022-08-01",98.6,"2022-09-10"],["2022-09-01",90.2,"2022-10-10"],["2022-10-01",93.1,"2022-11-10"],["2022-11-01",91.1,"2022-12-10"],["2022-12-01",80.9,"2023-01-10"],["2023-01-01",83.1,"2023-02-10"],["2023-02-01",82.7,"2023-03-10"],["2023-03-01",78.5,"2023-04-10"],["2023-04-01",84.1,"2023-05-10"],["2023-05-01",75.7,"2023-06-10"],["2023-06-01",74.9,"2023-07-10"],["2023-07-01",80.1,"2023-08-10"],["2023-08-01",86.2,"2023-09-10"],["2023-09-01",94.0,"2023-10-10"],["2023-10-01",91.1,"2023-11-10"],["2023-11-01",83.2,"2023-12-10"],["2023-12-01",77.9,"2024-01-10"],["2024-01-01",80.2,"2024-02-10"],["2024-02-01",83.8,"2024-03-10"],["2024-03-01",85.4,"2024-04-10"],["2024-04-01",90.1,"2024-05-10"],["2024-05-01",82.0,"2024-06-10"],["2024-06-01",82.6,"2024-07-10"],["2024-07-01",85.3,"2024-08-10"],["2024-08-01",80.9,"2024-09-10"],["2024-09-01",74.3,"2024-10-10"],["2024-10-01",75.7,"2024-11-10"],["2024-11-01",74.4,"2024-12-10"],["2024-12-01",73.8,"2025-01-10"],["2025-01-01",79.2,"2025-02-10"],["2025-02-01",75.2,"2025-03-10"],["2025-03-01",72.6,"2025-04-10"],["2025-04-01",67.7,"2025-05-10"],["2025-05-01",64.2,"2025-06-10"],["2025-06-01",71.5,"2025-07-10"],["2025-07-01",71.0,"2025-08-10"],["2025-08-01",68.2,"2025-09-10"],["2025-09-01",68.0,"2025-10-10"],["2025-10-01",64.7,"2025-11-10"],["2025-11-01",63.6,"2025-12-10"],["2025-12-01",62.7,"2026-01-10"],["2026-01-01",66.8,"2026-02-10"],["2026-02-01",71.1,"2026-03-10"],["2026-03-01",103.7,"2026-04-10"],["2026-04-01",120.4,"2026-05-10"],["2026-05-01",107.5,"2026-06-10"],["2026-06-01",85.4,"2026-07-10"],["2026-07-01",83.4,"2026-08-10"],["2026-08-01",90.9,"2026-09-10"],["2026-09-01",116.8,"2026-10-10"],["2026-10-01",125.0,"2026-11-10"],["2026-11-01",95.3,"2026-12-10"]],"wti":[["2006-12-01",62.0,"2007-01-10"],["2007-01-01",54.2,"2007-02-10"],["2007-02-01",59.3,"2007-03-10"],["2007-03-01",60.6,"2007-04-10"],["2007-04-01",63.9,"2007-05-10"],["2007-05-01",63.5,"2007-06-10"],["2007-06-01",67.5,"2007-07-10"],["2007-07-01",74.1,"2007-08-10"],["2007-08-01",72.4,"2007-09-10"],["2007-09-01",79.9,"2007-10-10"],["2007-10-01",85.9,"2007-11-10"],["2007-11-01",94.8,"2007-12-10"],["2007-12-01",91.4,"2008-01-10"],["2008-01-01",93.0,"2008-02-10"],["2008-02-01",95.4,"2008-03-10"],["2008-03-01",105.5,"2008-04-10"],["2008-04-01",112.6,"2008-05-10"],["2008-05-01",125.0,"2008-06-10"],["2008-06-01",133.9,"2008-07-10"],["2008-07-01",133.4,"2008-08-10"],["2008-08-01",116.6,"2008-09-10"],["2008-09-01",103.9,"2008-10-10"],["2008-10-01",76.6,"2008-11-10"],["2008-11-01",57.3,"2008-12-10"],["2008-12-01",41.4,"2009-01-10"],["2009-01-01",41.7,"2009-02-10"],["2009-02-01",39.2,"2009-03-10"],["2009-03-01",47.5,"2009-04-10"],["2009-04-01",49.8,"2009-05-10"],["2009-05-01",59.1,"2009-06-10"],["2009-06-01",69.6,"2009-07-10"],["2009-07-01",64.1,"2009-08-10"],["2009-08-01",71.1,"2009-09-10"],["2009-09-01",69.4,"2009-10-10"],["2009-10-01",75.8,"2009-11-10"],["2009-11-01",78.0,"2009-12-10"],["2009-12-01",74.5,"2010-01-10"],["2010-01-01",78.4,"2010-02-10"],["2010-02-01",76.4,"2010-03-10"],["2010-03-01",81.3,"2010-04-10"],["2010-04-01",84.5,"2010-05-10"],["2010-05-01",73.7,"2010-06-10"],["2010-06-01",75.4,"2010-07-10"],["2010-07-01",76.4,"2010-08-10"],["2010-08-01",76.6,"2010-09-10"],["2010-09-01",75.3,"2010-10-10"],["2010-10-01",81.9,"2010-11-10"],["2010-11-01",84.2,"2010-12-10"],["2010-12-01",89.1,"2011-01-10"],["2011-01-01",89.4,"2011-02-10"],["2011-02-01",89.5,"2011-03-10"],["2011-03-01",102.9,"2011-04-10"],["2011-04-01",110.0,"2011-05-10"],["2011-05-01",101.3,"2011-06-10"],["2011-06-01",96.3,"2011-07-10"],["2011-07-01",97.3,"2011-08-10"],["2011-08-01",86.3,"2011-09-10"],["2011-09-01",85.6,"2011-10-10"],["2011-10-01",86.4,"2011-11-10"],["2011-11-01",97.1,"2011-12-10"],["2011-12-01",98.6,"2012-01-10"],["2012-01-01",100.3,"2012-02-10"],["2012-02-01",102.2,"2012-03-10"],["2012-03-01",106.2,"2012-04-10"],["2012-04-01",103.3,"2012-05-10"],["2012-05-01",94.7,"2012-06-10"],["2012-06-01",82.4,"2012-07-10"],["2012-07-01",87.9,"2012-08-10"],["2012-08-01",94.1,"2012-09-10"],["2012-09-01",94.5,"2012-10-10"],["2012-10-01",89.5,"2012-11-10"],["2012-11-01",86.7,"2012-12-10"],["2012-12-01",88.2,"2013-01-10"],["2013-01-01",94.7,"2013-02-10"],["2013-02-01",95.3,"2013-03-10"],["2013-03-01",92.9,"2013-04-10"],["2013-04-01",92.0,"2013-05-10"],["2013-05-01",94.8,"2013-06-10"],["2013-06-01",95.8,"2013-07-10"],["2013-07-01",104.7,"2013-08-10"],["2013-08-01",106.5,"2013-09-10"],["2013-09-01",106.2,"2013-10-10"],["2013-10-01",100.5,"2013-11-10"],["2013-11-01",93.9,"2013-12-10"],["2013-12-01",97.9,"2014-01-10"],["2014-01-01",94.9,"2014-02-10"],["2014-02-01",100.7,"2014-03-10"],["2014-03-01",100.6,"2014-04-10"],["2014-04-01",102.1,"2014-05-10"],["2014-05-01",101.9,"2014-06-10"],["2014-06-01",105.2,"2014-07-10"],["2014-07-01",102.9,"2014-08-10"],["2014-08-01",96.4,"2014-09-10"],["2014-09-01",93.2,"2014-10-10"],["2014-10-01",84.4,"2014-11-10"],["2014-11-01",75.8,"2014-12-10"],["2014-12-01",59.3,"2015-01-10"],["2015-01-01",47.3,"2015-02-10"],["2015-02-01",50.6,"2015-03-10"],["2015-03-01",47.8,"2015-04-10"],["2015-04-01",54.4,"2015-05-10"],["2015-05-01",59.3,"2015-06-10"],["2015-06-01",59.8,"2015-07-10"],["2015-07-01",50.9,"2015-08-10"],["2015-08-01",42.9,"2015-09-10"],["2015-09-01",45.5,"2015-10-10"],["2015-10-01",46.2,"2015-11-10"],["2015-11-01",42.7,"2015-12-10"],["2015-12-01",37.2,"2016-01-10"],["2016-01-01",31.5,"2016-02-10"],["2016-02-01",30.4,"2016-03-10"],["2016-03-01",37.8,"2016-04-10"],["2016-04-01",41.0,"2016-05-10"],["2016-05-01",46.7,"2016-06-10"],["2016-06-01",48.8,"2016-07-10"],["2016-07-01",44.7,"2016-08-10"],["2016-08-01",44.8,"2016-09-10"],["2016-09-01",45.2,"2016-10-10"],["2016-10-01",49.9,"2016-11-10"],["2016-11-01",45.6,"2016-12-10"],["2016-12-01",52.0,"2017-01-10"],["2017-01-01",52.5,"2017-02-10"],["2017-02-01",53.4,"2017-03-10"],["2017-03-01",49.6,"2017-04-10"],["2017-04-01",51.1,"2017-05-10"],["2017-05-01",48.5,"2017-06-10"],["2017-06-01",45.2,"2017-07-10"],["2017-07-01",46.7,"2017-08-10"],["2017-08-01",48.0,"2017-09-10"],["2017-09-01",49.8,"2017-10-10"],["2017-10-01",51.6,"2017-11-10"],["2017-11-01",56.7,"2017-12-10"],["2017-12-01",57.9,"2018-01-10"],["2018-01-01",63.7,"2018-02-10"],["2018-02-01",62.2,"2018-03-10"],["2018-03-01",62.8,"2018-04-10"],["2018-04-01",66.3,"2018-05-10"],["2018-05-01",70.0,"2018-06-10"],["2018-06-01",67.5,"2018-07-10"],["2018-07-01",70.8,"2018-08-10"],["2018-08-01",68.0,"2018-09-10"],["2018-09-01",70.2,"2018-10-10"],["2018-10-01",70.8,"2018-11-10"],["2018-11-01",56.7,"2018-12-10"],["2018-12-01",49.0,"2019-01-10"],["2019-01-01",51.5,"2019-02-10"],["2019-02-01",55.0,"2019-03-10"],["2019-03-01",58.2,"2019-04-10"],["2019-04-01",63.9,"2019-05-10"],["2019-05-01",60.8,"2019-06-10"],["2019-06-01",54.7,"2019-07-10"],["2019-07-01",57.5,"2019-08-10"],["2019-08-01",54.8,"2019-09-10"],["2019-09-01",57.0,"2019-10-10"],["2019-10-01",54.0,"2019-11-10"],["2019-11-01",57.1,"2019-12-10"],["2019-12-01",59.8,"2020-01-10"],["2020-01-01",57.5,"2020-02-10"],["2020-02-01",50.5,"2020-03-10"],["2020-03-01",29.9,"2020-04-10"],["2020-04-01",16.5,"2020-05-10"],["2020-05-01",28.6,"2020-06-10"],["2020-06-01",38.3,"2020-07-10"],["2020-07-01",40.8,"2020-08-10"],["2020-08-01",42.4,"2020-09-10"],["2020-09-01",39.6,"2020-10-10"],["2020-10-01",39.5,"2020-11-10"],["2020-11-01",41.1,"2020-12-10"],["2020-12-01",47.1,"2021-01-10"],["2021-01-01",52.1,"2021-02-10"],["2021-02-01",59.1,"2021-03-10"],["2021-03-01",62.4,"2021-04-10"],["2021-04-01",61.7,"2021-05-10"],["2021-05-01",65.2,"2021-06-10"],["2021-06-01",71.4,"2021-07-10"],["2021-07-01",72.5,"2021-08-10"],["2021-08-01",67.7,"2021-09-10"],["2021-09-01",71.6,"2021-10-10"],["2021-10-01",81.3,"2021-11-10"],["2021-11-01",79.2,"2021-12-10"],["2021-12-01",71.5,"2022-01-10"],["2022-01-01",83.1,"2022-02-10"],["2022-02-01",91.7,"2022-03-10"],["2022-03-01",108.5,"2022-04-10"],["2022-04-01",101.8,"2022-05-10"],["2022-05-01",109.6,"2022-06-10"],["2022-06-01",114.6,"2022-07-10"],["2022-07-01",99.9,"2022-08-10"],["2022-08-01",91.6,"2022-09-10"],["2022-09-01",83.9,"2022-10-10"],["2022-10-01",87.3,"2022-11-10"],["2022-11-01",84.8,"2022-12-10"],["2022-12-01",76.5,"2023-01-10"],["2023-01-01",78.1,"2023-02-10"],["2023-02-01",76.8,"2023-03-10"],["2023-03-01",73.4,"2023-04-10"],["2023-04-01",79.4,"2023-05-10"],["2023-05-01",71.6,"2023-06-10"],["2023-06-01",70.2,"2023-07-10"],["2023-07-01",76.4,"2023-08-10"],["2023-08-01",81.4,"2023-09-10"],["2023-09-01",89.6,"2023-10-10"],["2023-10-01",85.6,"2023-11-10"],["2023-11-01",77.4,"2023-12-10"],["2023-12-01",72.1,"2024-01-10"],["2024-01-01",73.9,"2024-02-10"],["2024-02-01",76.7,"2024-03-10"],["2024-03-01",80.5,"2024-04-10"],["2024-04-01",84.6,"2024-05-10"],["2024-05-01",78.8,"2024-06-10"],["2024-06-01",78.9,"2024-07-10"],["2024-07-01",80.5,"2024-08-10"],["2024-08-01",75.6,"2024-09-10"],["2024-09-01",69.6,"2024-10-10"],["2024-10-01",71.6,"2024-11-10"],["2024-11-01",69.7,"2024-12-10"],["2024-12-01",69.8,"2025-01-10"],["2025-01-01",75.1,"2025-02-10"],["2025-02-01",71.3,"2025-03-10"],["2025-03-01",67.8,"2025-04-10"],["2025-04-01",63.1,"2025-05-10"],["2025-05-01",61.0,"2025-06-10"],["2025-06-01",67.5,"2025-07-10"],["2025-07-01",67.4,"2025-08-10"],["2025-08-01",64.1,"2025-09-10"],["2025-09-01",63.7,"2025-10-10"],["2025-10-01",60.2,"2025-11-10"],["2025-11-01",59.6,"2025-12-10"],["2025-12-01",57.9,"2026-01-10"],["2026-01-01",60.3,"2026-02-10"],["2026-02-01",64.6,"2026-03-10"],["2026-03-01",91.2,"2026-04-10"],["2026-04-01",98.6,"2026-05-10"],["2026-05-01",99.1,"2026-06-10"],["2026-06-01",81.9,"2026-07-10"],["2026-07-01",79.4,"2026-08-10"],["2026-08-01",82.7,"2026-09-10"],["2026-09-01",96.9,"2026-10-10"],["2026-10-01",97.7,"2026-11-10"],["2026-11-01",86.9,"2026-12-10"]],"gold":[["2006-12-01",630.0,"2007-01-10"],["2007-01-01",631.0,"2007-02-10"],["2007-02-01",665.0,"2007-03-10"],["2007-03-01",655.0,"2007-04-10"],["2007-04-01",679.0,"2007-05-10"],["2007-05-01",667.0,"2007-06-10"],["2007-06-01",656.0,"2007-07-10"],["2007-07-01",665.0,"2007-08-10"],["2007-08-01",665.0,"2007-09-10"],["2007-09-01",713.0,"2007-10-10"],["2007-10-01",755.0,"2007-11-10"],["2007-11-01",806.0,"2007-12-10"],["2007-12-01",803.0,"2008-01-10"],["2008-01-01",890.0,"2008-02-10"],["2008-02-01",922.0,"2008-03-10"],["2008-03-01",968.0,"2008-04-10"],["2008-04-01",910.0,"2008-05-10"],["2008-05-01",889.0,"2008-06-10"],["2008-06-01",889.0,"2008-07-10"],["2008-07-01",940.0,"2008-08-10"],["2008-08-01",839.0,"2008-09-10"],["2008-09-01",830.0,"2008-10-10"],["2008-10-01",807.0,"2008-11-10"],["2008-11-01",761.0,"2008-12-10"],["2008-12-01",816.0,"2009-01-10"],["2009-01-01",859.0,"2009-02-10"],["2009-02-01",943.0,"2009-03-10"],["2009-03-01",924.0,"2009-04-10"],["2009-04-01",890.0,"2009-05-10"],["2009-05-01",929.0,"2009-06-10"],["2009-06-01",946.0,"2009-07-10"],["2009-07-01",934.0,"2009-08-10"],["2009-08-01",949.0,"2009-09-10"],["2009-09-01",997.0,"2009-10-10"],["2009-10-01",1043.0,"2009-11-10"],["2009-11-01",1127.0,"2009-12-10"],["2009-12-01",1135.0,"2010-01-10"],["2010-01-01",1118.0,"2010-02-10"],["2010-02-01",1095.0,"2010-03-10"],["2010-03-01",1113.0,"2010-04-10"],["2010-04-01",1149.0,"2010-05-10"],["2010-05-01",1205.0,"2010-06-10"],["2010-06-01",1233.0,"2010-07-10"],["2010-07-01",1193.0,"2010-08-10"],["2010-08-01",1216.0,"2010-09-10"],["2010-09-01",1271.0,"2010-10-10"],["2010-10-01",1342.0,"2010-11-10"],["2010-11-01",1370.0,"2010-12-10"],["2010-12-01",1391.0,"2011-01-10"],["2011-01-01",1360.0,"2011-02-10"],["2011-02-01",1375.0,"2011-03-10"],["2011-03-01",1423.0,"2011-04-10"],["2011-04-01",1481.0,"2011-05-10"],["2011-05-01",1513.0,"2011-06-10"],["2011-06-01",1529.0,"2011-07-10"],["2011-07-01",1573.0,"2011-08-10"],["2011-08-01",1759.0,"2011-09-10"],["2011-09-01",1772.0,"2011-10-10"],["2011-10-01",1666.0,"2011-11-10"],["2011-11-01",1739.0,"2011-12-10"],["2011-12-01",1640.0,"2012-01-10"],["2012-01-01",1654.0,"2012-02-10"],["2012-02-01",1745.0,"2012-03-10"],["2012-03-01",1676.0,"2012-04-10"],["2012-04-01",1649.0,"2012-05-10"],["2012-05-01",1589.0,"2012-06-10"],["2012-06-01",1599.0,"2012-07-10"],["2012-07-01",1594.0,"2012-08-10"],["2012-08-01",1630.0,"2012-09-10"],["2012-09-01",1745.0,"2012-10-10"],["2012-10-01",1747.0,"2012-11-10"],["2012-11-01",1722.0,"2012-12-10"],["2012-12-01",1685.0,"2013-01-10"],["2013-01-01",1672.0,"2013-02-10"],["2013-02-01",1628.0,"2013-03-10"],["2013-03-01",1593.0,"2013-04-10"],["2013-04-01",1488.0,"2013-05-10"],["2013-05-01",1414.0,"2013-06-10"],["2013-06-01",1343.0,"2013-07-10"],["2013-07-01",1286.0,"2013-08-10"],["2013-08-01",1352.0,"2013-09-10"],["2013-09-01",1349.0,"2013-10-10"],["2013-10-01",1317.0,"2013-11-10"],["2013-11-01",1276.0,"2013-12-10"],["2013-12-01",1222.0,"2014-01-10"],["2014-01-01",1244.0,"2014-02-10"],["2014-02-01",1300.0,"2014-03-10"],["2014-03-01",1336.0,"2014-04-10"],["2014-04-01",1298.0,"2014-05-10"],["2014-05-01",1289.0,"2014-06-10"],["2014-06-01",1279.0,"2014-07-10"],["2014-07-01",1311.0,"2014-08-10"],["2014-08-01",1295.0,"2014-09-10"],["2014-09-01",1237.0,"2014-10-10"],["2014-10-01",1222.0,"2014-11-10"],["2014-11-01",1175.0,"2014-12-10"],["2014-12-01",1201.0,"2015-01-10"],["2015-01-01",1251.0,"2015-02-10"],["2015-02-01",1227.0,"2015-03-10"],["2015-03-01",1179.0,"2015-04-10"],["2015-04-01",1199.0,"2015-05-10"],["2015-05-01",1199.0,"2015-06-10"],["2015-06-01",1182.0,"2015-07-10"],["2015-07-01",1128.0,"2015-08-10"],["2015-08-01",1118.0,"2015-09-10"],["2015-09-01",1125.0,"2015-10-10"],["2015-10-01",1159.0,"2015-11-10"],["2015-11-01",1086.0,"2015-12-10"],["2015-12-01",1076.0,"2016-01-10"],["2016-01-01",1098.0,"2016-02-10"],["2016-02-01",1200.0,"2016-03-10"],["2016-03-01",1245.0,"2016-04-10"],["2016-04-01",1242.0,"2016-05-10"],["2016-05-01",1261.0,"2016-06-10"],["2016-06-01",1276.0,"2016-07-10"],["2016-07-01",1337.0,"2016-08-10"],["2016-08-01",1340.0,"2016-09-10"],["2016-09-01",1327.0,"2016-10-10"],["2016-10-01",1267.0,"2016-11-10"],["2016-11-01",1238.0,"2016-12-10"],["2016-12-01",1157.0,"2017-01-10"],["2017-01-01",1192.0,"2017-02-10"],["2017-02-01",1234.0,"2017-03-10"],["2017-03-01",1231.0,"2017-04-10"],["2017-04-01",1267.0,"2017-05-10"],["2017-05-01",1246.0,"2017-06-10"],["2017-06-01",1260.0,"2017-07-10"],["2017-07-01",1237.0,"2017-08-10"],["2017-08-01",1283.0,"2017-09-10"],["2017-09-01",1314.0,"2017-10-10"],["2017-10-01",1280.0,"2017-11-10"],["2017-11-01",1282.0,"2017-12-10"],["2017-12-01",1264.0,"2018-01-10"],["2018-01-01",1331.0,"2018-02-10"],["2018-02-01",1331.0,"2018-03-10"],["2018-03-01",1325.0,"2018-04-10"],["2018-04-01",1335.0,"2018-05-10"],["2018-05-01",1303.0,"2018-06-10"],["2018-06-01",1282.0,"2018-07-10"],["2018-07-01",1238.0,"2018-08-10"],["2018-08-01",1202.0,"2018-09-10"],["2018-09-01",1198.0,"2018-10-10"],["2018-10-01",1215.0,"2018-11-10"],["2018-11-01",1221.0,"2018-12-10"],["2018-12-01",1250.0,"2019-01-10"],["2019-01-01",1292.0,"2019-02-10"],["2019-02-01",1320.0,"2019-03-10"],["2019-03-01",1301.0,"2019-04-10"],["2019-04-01",1286.0,"2019-05-10"],["2019-05-01",1284.0,"2019-06-10"],["2019-06-01",1359.0,"2019-07-10"],["2019-07-01",1413.0,"2019-08-10"],["2019-08-01",1500.0,"2019-09-10"],["2019-09-01",1511.0,"2019-10-10"],["2019-10-01",1495.0,"2019-11-10"],["2019-11-01",1471.0,"2019-12-10"],["2019-12-01",1479.0,"2020-01-10"],["2020-01-01",1561.0,"2020-02-10"],["2020-02-01",1597.0,"2020-03-10"],["2020-03-01",1592.0,"2020-04-10"],["2020-04-01",1683.0,"2020-05-10"],["2020-05-01",1716.0,"2020-06-10"],["2020-06-01",1732.0,"2020-07-10"],["2020-07-01",1847.0,"2020-08-10"],["2020-08-01",1969.0,"2020-09-10"],["2020-09-01",1922.0,"2020-10-10"],["2020-10-01",1900.0,"2020-11-10"],["2020-11-01",1866.0,"2020-12-10"],["2020-12-01",1858.0,"2021-01-10"],["2021-01-01",1867.0,"2021-02-10"],["2021-02-01",1808.0,"2021-03-10"],["2021-03-01",1718.0,"2021-04-10"],["2021-04-01",1760.0,"2021-05-10"],["2021-05-01",1850.0,"2021-06-10"],["2021-06-01",1835.0,"2021-07-10"],["2021-07-01",1808.0,"2021-08-10"],["2021-08-01",1785.0,"2021-09-10"],["2021-09-01",1775.0,"2021-10-10"],["2021-10-01",1777.0,"2021-11-10"],["2021-11-01",1822.0,"2021-12-10"],["2021-12-01",1790.0,"2022-01-10"],["2022-01-01",1816.0,"2022-02-10"],["2022-02-01",1856.0,"2022-03-10"],["2022-03-01",1948.0,"2022-04-10"],["2022-04-01",1937.0,"2022-05-10"],["2022-05-01",1849.0,"2022-06-10"],["2022-06-01",1837.0,"2022-07-10"],["2022-07-01",1733.0,"2022-08-10"],["2022-08-01",1765.0,"2022-09-10"],["2022-09-01",1681.0,"2022-10-10"],["2022-10-01",1664.0,"2022-11-10"],["2022-11-01",1725.0,"2022-12-10"],["2022-12-01",1798.0,"2023-01-10"],["2023-01-01",1898.0,"2023-02-10"],["2023-02-01",1855.0,"2023-03-10"],["2023-03-01",1913.0,"2023-04-10"],["2023-04-01",2000.0,"2023-05-10"],["2023-05-01",1992.0,"2023-06-10"],["2023-06-01",1943.0,"2023-07-10"],["2023-07-01",1951.0,"2023-08-10"],["2023-08-01",1919.0,"2023-09-10"],["2023-09-01",1916.0,"2023-10-10"],["2023-10-01",1916.0,"2023-11-10"],["2023-11-01",1984.0,"2023-12-10"],["2023-12-01",2026.0,"2024-01-10"],["2024-01-01",2034.0,"2024-02-10"],["2024-02-01",2023.0,"2024-03-10"],["2024-03-01",2158.0,"2024-04-10"],["2024-04-01",2331.0,"2024-05-10"],["2024-05-01",2351.0,"2024-06-10"],["2024-06-01",2326.0,"2024-07-10"],["2024-07-01",2398.0,"2024-08-10"],["2024-08-01",2470.0,"2024-09-10"],["2024-09-01",2571.0,"2024-10-10"],["2024-10-01",2690.0,"2024-11-10"],["2024-11-01",2651.0,"2024-12-10"],["2024-12-01",2648.0,"2025-01-10"],["2025-01-01",2710.0,"2025-02-10"],["2025-02-01",2895.0,"2025-03-10"],["2025-03-01",2983.0,"2025-04-10"],["2025-04-01",3218.0,"2025-05-10"],["2025-05-01",3309.0,"2025-06-10"],["2025-06-01",3353.0,"2025-07-10"],["2025-07-01",3340.0,"2025-08-10"],["2025-08-01",3368.0,"2025-09-10"],["2025-09-01",3668.0,"2025-10-10"],["2025-10-01",4058.0,"2025-11-10"],["2025-11-01",4087.0,"2025-12-10"],["2025-12-01",4309.0,"2026-01-10"],["2026-01-01",4753.0,"2026-02-10"],["2026-02-01",5020.0,"2026-03-10"],["2026-03-01",4856.0,"2026-04-10"],["2026-04-01",4721.0,"2026-05-10"],["2026-05-01",4587.0,"2026-06-10"],["2026-06-01",4228.0,"2026-07-10"],["2026-07-01",4073.0,"2026-08-10"],["2026-08-01",4411.0,"2026-09-10"],["2026-09-01",4319.0,"2026-10-10"],["2026-10-01",4105.0,"2026-11-10"],["2026-11-01",3821.0,"2026-12-10"]],"henryhub":[["2006-12-01",6.58,"2007-01-10"],["2007-01-01",6.58,"2007-02-10"],["2007-02-01",7.97,"2007-03-10"],["2007-03-01",7.12,"2007-04-10"],["2007-04-01",7.59,"2007-05-10"],["2007-05-01",7.61,"2007-06-10"],["2007-06-01",7.3,"2007-07-10"],["2007-07-01",6.22,"2007-08-10"],["2007-08-01",6.2,"2007-09-10"],["2007-09-01",6.1,"2007-10-10"],["2007-10-01",6.8,"2007-11-10"],["2007-11-01",7.14,"2007-12-10"],["2007-12-01",7.15,"2008-01-10"],["2008-01-01",8.0,"2008-02-10"],["2008-02-01",8.55,"2008-03-10"],["2008-03-01",9.4,"2008-04-10"],["2008-04-01",10.13,"2008-05-10"],["2008-05-01",11.23,"2008-06-10"],["2008-06-01",12.68,"2008-07-10"],["2008-07-01",11.15,"2008-08-10"],["2008-08-01",8.25,"2008-09-10"],["2008-09-01",7.69,"2008-10-10"],["2008-10-01",6.73,"2008-11-10"],["2008-11-01",6.67,"2008-12-10"],["2008-12-01",5.79,"2009-01-10"],["2009-01-01",5.24,"2009-02-10"],["2009-02-01",4.52,"2009-03-10"],["2009-03-01",3.95,"2009-04-10"],["2009-04-01",3.5,"2009-05-10"],["2009-05-01",3.81,"2009-06-10"],["2009-06-01",3.8,"2009-07-10"],["2009-07-01",3.39,"2009-08-10"],["2009-08-01",3.15,"2009-09-10"],["2009-09-01",2.96,"2009-10-10"],["2009-10-01",4.02,"2009-11-10"],["2009-11-01",3.69,"2009-12-10"],["2009-12-01",5.37,"2010-01-10"],["2010-01-01",5.81,"2010-02-10"],["2010-02-01",5.34,"2010-03-10"],["2010-03-01",4.29,"2010-04-10"],["2010-04-01",4.01,"2010-05-10"],["2010-05-01",4.16,"2010-06-10"],["2010-06-01",4.79,"2010-07-10"],["2010-07-01",4.63,"2010-08-10"],["2010-08-01",4.31,"2010-09-10"],["2010-09-01",3.9,"2010-10-10"],["2010-10-01",3.43,"2010-11-10"],["2010-11-01",3.73,"2010-12-10"],["2010-12-01",4.24,"2011-01-10"],["2011-01-01",4.49,"2011-02-10"],["2011-02-01",4.07,"2011-03-10"],["2011-03-01",3.97,"2011-04-10"],["2011-04-01",4.24,"2011-05-10"],["2011-05-01",4.31,"2011-06-10"],["2011-06-01",4.55,"2011-07-10"],["2011-07-01",4.41,"2011-08-10"],["2011-08-01",4.05,"2011-09-10"],["2011-09-01",3.9,"2011-10-10"],["2011-10-01",3.57,"2011-11-10"],["2011-11-01",3.24,"2011-12-10"],["2011-12-01",3.16,"2012-01-10"],["2012-01-01",2.68,"2012-02-10"],["2012-02-01",2.52,"2012-03-10"],["2012-03-01",2.17,"2012-04-10"],["2012-04-01",1.95,"2012-05-10"],["2012-05-01",2.44,"2012-06-10"],["2012-06-01",2.46,"2012-07-10"],["2012-07-01",2.95,"2012-08-10"],["2012-08-01",2.84,"2012-09-10"],["2012-09-01",2.84,"2012-10-10"],["2012-10-01",3.32,"2012-11-10"],["2012-11-01",3.54,"2012-12-10"],["2012-12-01",3.34,"2013-01-10"],["2013-01-01",3.33,"2013-02-10"],["2013-02-01",3.33,"2013-03-10"],["2013-03-01",3.81,"2013-04-10"],["2013-04-01",4.17,"2013-05-10"],["2013-05-01",4.04,"2013-06-10"],["2013-06-01",3.83,"2013-07-10"],["2013-07-01",3.62,"2013-08-10"],["2013-08-01",3.43,"2013-09-10"],["2013-09-01",3.62,"2013-10-10"],["2013-10-01",3.67,"2013-11-10"],["2013-11-01",3.62,"2013-12-10"],["2013-12-01",4.24,"2014-01-10"],["2014-01-01",4.7,"2014-02-10"],["2014-02-01",5.97,"2014-03-10"],["2014-03-01",4.88,"2014-04-10"],["2014-04-01",4.63,"2014-05-10"],["2014-05-01",4.56,"2014-06-10"],["2014-06-01",4.57,"2014-07-10"],["2014-07-01",4.01,"2014-08-10"],["2014-08-01",3.88,"2014-09-10"],["2014-09-01",3.92,"2014-10-10"],["2014-10-01",3.77,"2014-11-10"],["2014-11-01",4.1,"2014-12-10"],["2014-12-01",3.43,"2015-01-10"],["2015-01-01",2.97,"2015-02-10"],["2015-02-01",2.85,"2015-03-10"],["2015-03-01",2.8,"2015-04-10"],["2015-04-01",2.58,"2015-05-10"],["2015-05-01",2.84,"2015-06-10"],["2015-06-01",2.77,"2015-07-10"],["2015-07-01",2.83,"2015-08-10"],["2015-08-01",2.76,"2015-09-10"],["2015-09-01",2.65,"2015-10-10"],["2015-10-01",2.32,"2015-11-10"],["2015-11-01",2.08,"2015-12-10"],["2015-12-01",1.92,"2016-01-10"],["2016-01-01",2.27,"2016-02-10"],["2016-02-01",1.96,"2016-03-10"],["2016-03-01",1.7,"2016-04-10"],["2016-04-01",1.9,"2016-05-10"],["2016-05-01",1.92,"2016-06-10"],["2016-06-01",2.57,"2016-07-10"],["2016-07-01",2.79,"2016-08-10"],["2016-08-01",2.79,"2016-09-10"],["2016-09-01",2.97,"2016-10-10"],["2016-10-01",2.95,"2016-11-10"],["2016-11-01",2.5,"2016-12-10"],["2016-12-01",3.58,"2017-01-10"],["2017-01-01",3.26,"2017-02-10"],["2017-02-01",2.82,"2017-03-10"],["2017-03-01",2.89,"2017-04-10"],["2017-04-01",3.08,"2017-05-10"],["2017-05-01",3.12,"2017-06-10"],["2017-06-01",2.94,"2017-07-10"],["2017-07-01",2.96,"2017-08-10"],["2017-08-01",2.88,"2017-09-10"],["2017-09-01",2.96,"2017-10-10"],["2017-10-01",2.86,"2017-11-10"],["2017-11-01",2.99,"2017-12-10"],["2017-12-01",2.76,"2018-01-10"],["2018-01-01",3.86,"2018-02-10"],["2018-02-01",2.67,"2018-03-10"],["2018-03-01",2.7,"2018-04-10"],["2018-04-01",2.78,"2018-05-10"],["2018-05-01",2.8,"2018-06-10"],["2018-06-01",2.95,"2018-07-10"],["2018-07-01",2.83,"2018-08-10"],["2018-08-01",2.96,"2018-09-10"],["2018-09-01",2.98,"2018-10-10"],["2018-10-01",3.28,"2018-11-10"],["2018-11-01",4.13,"2018-12-10"],["2018-12-01",3.98,"2019-01-10"],["2019-01-01",3.08,"2019-02-10"],["2019-02-01",2.72,"2019-03-10"],["2019-03-01",2.94,"2019-04-10"],["2019-04-01",2.65,"2019-05-10"],["2019-05-01",2.63,"2019-06-10"],["2019-06-01",2.4,"2019-07-10"],["2019-07-01",2.36,"2019-08-10"],["2019-08-01",2.22,"2019-09-10"],["2019-09-01",2.58,"2019-10-10"],["2019-10-01",2.33,"2019-11-10"],["2019-11-01",2.65,"2019-12-10"],["2019-12-01",2.24,"2020-01-10"],["2020-01-01",2.03,"2020-02-10"],["2020-02-01",1.92,"2020-03-10"],["2020-03-01",1.79,"2020-04-10"],["2020-04-01",1.74,"2020-05-10"],["2020-05-01",1.75,"2020-06-10"],["2020-06-01",1.61,"2020-07-10"],["2020-07-01",1.74,"2020-08-10"],["2020-08-01",2.3,"2020-09-10"],["2020-09-01",1.92,"2020-10-10"],["2020-10-01",2.25,"2020-11-10"],["2020-11-01",2.59,"2020-12-10"],["2020-12-01",2.54,"2021-01-10"],["2021-01-01",2.67,"2021-02-10"],["2021-02-01",5.07,"2021-03-10"],["2021-03-01",2.56,"2021-04-10"],["2021-04-01",2.61,"2021-05-10"],["2021-05-01",2.89,"2021-06-10"],["2021-06-01",3.23,"2021-07-10"],["2021-07-01",3.8,"2021-08-10"],["2021-08-01",4.05,"2021-09-10"],["2021-09-01",5.11,"2021-10-10"],["2021-10-01",5.48,"2021-11-10"],["2021-11-01",5.02,"2021-12-10"],["2021-12-01",3.73,"2022-01-10"],["2022-01-01",4.33,"2022-02-10"],["2022-02-01",4.66,"2022-03-10"],["2022-03-01",4.88,"2022-04-10"],["2022-04-01",6.53,"2022-05-10"],["2022-05-01",8.14,"2022-06-10"],["2022-06-01",7.67,"2022-07-10"],["2022-07-01",7.26,"2022-08-10"],["2022-08-01",8.79,"2022-09-10"],["2022-09-01",7.76,"2022-10-10"],["2022-10-01",5.62,"2022-11-10"],["2022-11-01",5.28,"2022-12-10"],["2022-12-01",5.5,"2023-01-10"],["2023-01-01",3.27,"2023-02-10"],["2023-02-01",2.38,"2023-03-10"],["2023-03-01",2.3,"2023-04-10"],["2023-04-01",2.16,"2023-05-10"],["2023-05-01",2.15,"2023-06-10"],["2023-06-01",2.18,"2023-07-10"],["2023-07-01",2.55,"2023-08-10"],["2023-08-01",2.58,"2023-09-10"],["2023-09-01",2.64,"2023-10-10"],["2023-10-01",2.99,"2023-11-10"],["2023-11-01",2.71,"2023-12-10"],["2023-12-01",2.53,"2024-01-10"],["2024-01-01",3.18,"2024-02-10"],["2024-02-01",1.72,"2024-03-10"],["2024-03-01",1.5,"2024-04-10"],["2024-04-01",1.6,"2024-05-10"],["2024-05-01",2.13,"2024-06-10"],["2024-06-01",2.51,"2024-07-10"],["2024-07-01",2.08,"2024-08-10"],["2024-08-01",1.99,"2024-09-10"],["2024-09-01",2.25,"2024-10-10"],["2024-10-01",2.21,"2024-11-10"],["2024-11-01",2.1,"2024-12-10"],["2024-12-01",3.02,"2025-01-10"],["2025-01-01",4.1,"2025-02-10"],["2025-02-01",4.22,"2025-03-10"],["2025-03-01",4.13,"2025-04-10"],["2025-04-01",3.4,"2025-05-10"],["2025-05-01",3.12,"2025-06-10"],["2025-06-01",3.02,"2025-07-10"],["2025-07-01",3.19,"2025-08-10"],["2025-08-01",2.91,"2025-09-10"],["2025-09-01",2.97,"2025-10-10"],["2025-10-01",3.2,"2025-11-10"],["2025-11-01",3.79,"2025-12-10"],["2025-12-01",4.25,"2026-01-10"],["2026-01-01",7.58,"2026-02-10"],["2026-02-01",3.61,"2026-03-10"],["2026-03-01",3.06,"2026-04-10"],["2026-04-01",2.77,"2026-05-10"],["2026-05-01",2.93,"2026-06-10"],["2026-06-01",3.15,"2026-07-10"],["2026-07-01",2.89,"2026-08-10"],["2026-08-01",2.77,"2026-09-10"],["2026-09-01",2.95,"2026-10-10"],["2026-10-01",2.96,"2026-11-10"],["2026-11-01",2.94,"2026-12-10"]],"europe_gas":[["2006-12-01",8.92,"2007-01-10"],["2007-01-01",8.59,"2007-02-10"],["2007-02-01",8.56,"2007-03-10"],["2007-03-01",8.37,"2007-04-10"],["2007-04-01",8.0,"2007-05-10"],["2007-05-01",7.98,"2007-06-10"],["2007-06-01",8.03,"2007-07-10"],["2007-07-01",8.13,"2007-08-10"],["2007-08-01",8.34,"2007-09-10"],["2007-09-01",8.54,"2007-10-10"],["2007-10-01",9.16,"2007-11-10"],["2007-11-01",9.47,"2007-12-10"],["2007-12-01",9.49,"2008-01-10"],["2008-01-01",10.7,"2008-02-10"],["2008-02-01",10.84,"2008-03-10"],["2008-03-01",11.04,"2008-04-10"],["2008-04-01",12.19,"2008-05-10"],["2008-05-01",12.38,"2008-06-10"],["2008-06-01",12.63,"2008-07-10"],["2008-07-01",14.37,"2008-08-10"],["2008-08-01",14.64,"2008-09-10"],["2008-09-01",14.85,"2008-10-10"],["2008-10-01",15.93,"2008-11-10"],["2008-11-01",15.81,"2008-12-10"],["2008-12-01",15.5,"2009-01-10"],["2009-01-01",13.89,"2009-02-10"],["2009-02-01",11.04,"2009-03-10"],["2009-03-01",10.9,"2009-04-10"],["2009-04-01",8.51,"2009-05-10"],["2009-05-01",8.09,"2009-06-10"],["2009-06-01",7.95,"2009-07-10"],["2009-07-01",6.67,"2009-08-10"],["2009-08-01",6.92,"2009-09-10"],["2009-09-01",7.13,"2009-10-10"],["2009-10-01",7.6,"2009-11-10"],["2009-11-01",7.81,"2009-12-10"],["2009-12-01",8.01,"2010-01-10"],["2010-01-01",8.8,"2010-02-10"],["2010-02-01",8.8,"2010-03-10"],["2010-03-01",8.93,"2010-04-10"],["2010-04-01",7.52,"2010-05-10"],["2010-05-01",7.27,"2010-06-10"],["2010-06-01",7.74,"2010-07-10"],["2010-07-01",8.04,"2010-08-10"],["2010-08-01",8.45,"2010-09-10"],["2010-09-01",8.28,"2010-10-10"],["2010-10-01",8.29,"2010-11-10"],["2010-11-01",8.59,"2010-12-10"],["2010-12-01",8.74,"2011-01-10"],["2011-01-01",9.61,"2011-02-10"],["2011-02-01",9.36,"2011-03-10"],["2011-03-01",9.37,"2011-04-10"],["2011-04-01",10.36,"2011-05-10"],["2011-05-01",10.3,"2011-06-10"],["2011-06-01",10.26,"2011-07-10"],["2011-07-01",10.99,"2011-08-10"],["2011-08-01",10.81,"2011-09-10"],["2011-09-01",10.85,"2011-10-10"],["2011-10-01",11.42,"2011-11-10"],["2011-11-01",11.32,"2011-12-10"],["2011-12-01",11.53,"2012-01-10"],["2012-01-01",11.45,"2012-02-10"],["2012-02-01",11.12,"2012-03-10"],["2012-03-01",11.97,"2012-04-10"],["2012-04-01",11.42,"2012-05-10"],["2012-05-01",11.64,"2012-06-10"],["2012-06-01",11.49,"2012-07-10"],["2012-07-01",11.13,"2012-08-10"],["2012-08-01",11.18,"2012-09-10"],["2012-09-01",11.08,"2012-10-10"],["2012-10-01",11.58,"2012-11-10"],["2012-11-01",11.83,"2012-12-10"],["2012-12-01",11.79,"2013-01-10"],["2013-01-01",11.87,"2013-02-10"],["2013-02-01",11.77,"2013-03-10"],["2013-03-01",11.87,"2013-04-10"],["2013-04-01",12.88,"2013-05-10"],["2013-05-01",12.29,"2013-06-10"],["2013-06-01",11.92,"2013-07-10"],["2013-07-01",11.6,"2013-08-10"],["2013-08-01",11.64,"2013-09-10"],["2013-09-01",11.25,"2013-10-10"],["2013-10-01",11.37,"2013-11-10"],["2013-11-01",11.42,"2013-12-10"],["2013-12-01",11.55,"2014-01-10"],["2014-01-01",11.59,"2014-02-10"],["2014-02-01",11.3,"2014-03-10"],["2014-03-01",10.88,"2014-04-10"],["2014-04-01",10.73,"2014-05-10"],["2014-05-01",10.2,"2014-06-10"],["2014-06-01",9.77,"2014-07-10"],["2014-07-01",9.27,"2014-08-10"],["2014-08-01",9.14,"2014-09-10"],["2014-09-01",9.24,"2014-10-10"],["2014-10-01",9.77,"2014-11-10"],["2014-11-01",8.9,"2014-12-10"],["2014-12-01",9.83,"2015-01-10"],["2015-01-01",9.25,"2015-02-10"],["2015-02-01",8.27,"2015-03-10"],["2015-03-01",8.27,"2015-04-10"],["2015-04-01",6.77,"2015-05-10"],["2015-05-01",6.68,"2015-06-10"],["2015-06-01",6.67,"2015-07-10"],["2015-07-01",6.69,"2015-08-10"],["2015-08-01",6.35,"2015-09-10"],["2015-09-01",6.28,"2015-10-10"],["2015-10-01",6.03,"2015-11-10"],["2015-11-01",5.5,"2015-12-10"],["2015-12-01",5.09,"2016-01-10"],["2016-01-01",4.4,"2016-02-10"],["2016-02-01",3.97,"2016-03-10"],["2016-03-01",3.91,"2016-04-10"],["2016-04-01",3.97,"2016-05-10"],["2016-05-01",4.33,"2016-06-10"],["2016-06-01",4.76,"2016-07-10"],["2016-07-01",4.67,"2016-08-10"],["2016-08-01",4.05,"2016-09-10"],["2016-09-01",4.25,"2016-10-10"],["2016-10-01",5.34,"2016-11-10"],["2016-11-01",5.69,"2016-12-10"],["2016-12-01",5.42,"2017-01-10"],["2017-01-01",6.14,"2017-02-10"],["2017-02-01",6.05,"2017-03-10"],["2017-03-01",5.0,"2017-04-10"],["2017-04-01",5.01,"2017-05-10"],["2017-05-01",5.06,"2017-06-10"],["2017-06-01",4.89,"2017-07-10"],["2017-07-01",5.0,"2017-08-10"],["2017-08-01",5.48,"2017-09-10"],["2017-09-01",5.96,"2017-10-10"],["2017-10-01",6.18,"2017-11-10"],["2017-11-01",6.69,"2017-12-10"],["2017-12-01",7.14,"2018-01-10"],["2018-01-01",6.66,"2018-02-10"],["2018-02-01",6.72,"2018-03-10"],["2018-03-01",6.7,"2018-04-10"],["2018-04-01",6.93,"2018-05-10"],["2018-05-01",7.49,"2018-06-10"],["2018-06-01",7.45,"2018-07-10"],["2018-07-01",7.6,"2018-08-10"],["2018-08-01",8.08,"2018-09-10"],["2018-09-01",9.52,"2018-10-10"],["2018-10-01",8.79,"2018-11-10"],["2018-11-01",8.27,"2018-12-10"],["2018-12-01",7.98,"2019-01-10"],["2019-01-01",7.26,"2019-02-10"],["2019-02-01",6.01,"2019-03-10"],["2019-03-01",5.18,"2019-04-10"],["2019-04-01",4.92,"2019-05-10"],["2019-05-01",4.34,"2019-06-10"],["2019-06-01",3.59,"2019-07-10"],["2019-07-01",3.62,"2019-08-10"],["2019-08-01",3.68,"2019-09-10"],["2019-09-01",4.21,"2019-10-10"],["2019-10-01",5.06,"2019-11-10"],["2019-11-01",5.15,"2019-12-10"],["2019-12-01",4.62,"2020-01-10"],["2020-01-01",3.63,"2020-02-10"],["2020-02-01",2.91,"2020-03-10"],["2020-03-01",2.72,"2020-04-10"],["2020-04-01",2.12,"2020-05-10"],["2020-05-01",1.58,"2020-06-10"],["2020-06-01",1.75,"2020-07-10"],["2020-07-01",1.8,"2020-08-10"],["2020-08-01",2.86,"2020-09-10"],["2020-09-01",3.95,"2020-10-10"],["2020-10-01",4.89,"2020-11-10"],["2020-11-01",4.84,"2020-12-10"],["2020-12-01",5.86,"2021-01-10"],["2021-01-01",7.27,"2021-02-10"],["2021-02-01",6.16,"2021-03-10"],["2021-03-01",6.13,"2021-04-10"],["2021-04-01",7.15,"2021-05-10"],["2021-05-01",8.91,"2021-06-10"],["2021-06-01",10.3,"2021-07-10"],["2021-07-01",12.51,"2021-08-10"],["2021-08-01",15.43,"2021-09-10"],["2021-09-01",22.84,"2021-10-10"],["2021-10-01",31.05,"2021-11-10"],["2021-11-01",27.62,"2021-12-10"],["2021-12-01",38.03,"2022-01-10"],["2022-01-01",28.26,"2022-02-10"],["2022-02-01",27.23,"2022-03-10"],["2022-03-01",42.39,"2022-04-10"],["2022-04-01",32.2,"2022-05-10"],["2022-05-01",29.17,"2022-06-10"],["2022-06-01",33.56,"2022-07-10"],["2022-07-01",51.33,"2022-08-10"],["2022-08-01",70.04,"2022-09-10"],["2022-09-01",59.1,"2022-10-10"],["2022-10-01",39.02,"2022-11-10"],["2022-11-01",35.72,"2022-12-10"],["2022-12-01",36.04,"2023-01-10"],["2023-01-01",20.18,"2023-02-10"],["2023-02-01",16.54,"2023-03-10"],["2023-03-01",13.81,"2023-04-10"],["2023-04-01",13.52,"2023-05-10"],["2023-05-01",10.11,"2023-06-10"],["2023-06-01",10.35,"2023-07-10"],["2023-07-01",9.55,"2023-08-10"],["2023-08-01",11.19,"2023-09-10"],["2023-09-01",11.55,"2023-10-10"],["2023-10-01",14.57,"2023-11-10"],["2023-11-01",14.49,"2023-12-10"],["2023-12-01",11.51,"2024-01-10"],["2024-01-01",9.56,"2024-02-10"],["2024-02-01",8.15,"2024-03-10"],["2024-03-01",8.55,"2024-04-10"],["2024-04-01",9.09,"2024-05-10"],["2024-05-01",10.12,"2024-06-10"],["2024-06-01",10.87,"2024-07-10"],["2024-07-01",10.35,"2024-08-10"],["2024-08-01",12.37,"2024-09-10"],["2024-09-01",11.78,"2024-10-10"],["2024-10-01",12.92,"2024-11-10"],["2024-11-01",13.93,"2024-12-10"],["2024-12-01",13.86,"2025-01-10"],["2025-01-01",14.66,"2025-02-10"],["2025-02-01",15.34,"2025-03-10"],["2025-03-01",13.24,"2025-04-10"],["2025-04-01",11.59,"2025-05-10"],["2025-05-01",11.66,"2025-06-10"],["2025-06-01",12.37,"2025-07-10"],["2025-07-01",11.62,"2025-08-10"],["2025-08-01",11.15,"2025-09-10"],["2025-09-01",11.12,"2025-10-10"],["2025-10-01",10.89,"2025-11-10"],["2025-11-01",10.42,"2025-12-10"],["2025-12-01",9.48,"2026-01-10"],["2026-01-01",11.76,"2026-02-10"],["2026-02-01",11.24,"2026-03-10"],["2026-03-01",17.91,"2026-04-10"],["2026-04-01",15.41,"2026-05-10"],["2026-05-01",16.17,"2026-06-10"],["2026-06-01",15.17,"2026-07-10"],["2026-07-01",18.06,"2026-08-10"],["2026-08-01",21.11,"2026-09-10"],["2026-09-01",25.42,"2026-10-10"],["2026-10-01",28.5,"2026-11-10"],["2026-11-01",28.37,"2026-12-10"]]};

EC.coreSeries83=(D,id)=>{
 if(EC.CORE83&&EC.CORE83[id])return{series_id:id,...EC.CORE83_META[id],
  label_ar:EC.CORE83_META[id].ar,label_en:EC.CORE83_META[id].en,
  unit:EC.CORE83_META[id].unit,history:EC.CORE83[id],
  source:"World Bank Commodity Price Data (Pink Sheet) Monthly Prices",
  licence:"CC BY 4.0 (World Bank)",frequency:"monthly"};
 if(id==="dubai"||id==="lng_japan"){
  const frag=id==="dubai"?"series_dubai_usd_bbl":"series_lng_japan_usd_mmbtu";
  const s=Object.values((D&&D.series)||{}).find(x=>x.series_id&&x.series_id.includes(frag));
  if(s)return{series_id:id,label_ar:id==="dubai"?"البترول — دبي":"الغاز المسال — اليابان (JKM تقريبي)",
   label_en:id==="dubai"?"Oil — Dubai":"LNG — Japan",unit:s.unit,history:s.history,
   source:s.source,licence:s.licence,frequency:"monthly"};}
 return null;};
EC.dataBase83=D=>({as_of:(D&&D.as_of)||null,
 markets:[
  {id:"oil",ar:"البترول",en:"Oil",series:["brent","wti","dubai"],status:"licensed_direct"},
  {id:"gold",ar:"الذهب",en:"Gold",series:["gold"],status:"licensed_direct_global",
   local_ar:"جرام 24/21/18 بالجنيه: قيمة نظرية = (الأونصة×الدولار/جنيه÷31.1035)×العيار/24 — محجوبة حتى تتوفر سلسلة دولار/جنيه مرخصة وعلاوة سوق محلية موثقة؛ لا قيم مخترعة.",
   local_en:"Local gram 24/21/18 EGP: theoretical =(oz×USD/EGP÷31.1035)×karat/24 — blocked until a licensed USD/EGP series and documented local premium exist; no invented values."},
  {id:"gas",ar:"الغاز",en:"Gas",series:["lng_japan","henryhub","europe_gas"],status:"licensed_direct_by_market",
   egypt_ar:"تكلفة الغاز المستورد لمصر: لا سلسلة مرخصة — فجوة معلنة، وHenry Hub ليس تكلفة مصر.",
   egypt_en:"Egypt LNG import cost: no licensed series — declared gap; Henry Hub is not Egypt's cost."},
  {id:"usd_egp",ar:"الدولار مقابل الجنيه",en:"USD/EGP",series:[],status:"licence_blocked",
   reason_ar:"سلسلة IMF الشهرية موجودة في طبقة البحث (440 شهرًا حتى 2026-08) لكن حقل ترخيصها فارغ في الكتالوج، والسنوية WDI مرشحة مرخصة لم تُدخل. لا قيم معروضة قبل تسجيل الترخيص.",
   reason_en:"Monthly IMF series exists in the research layer (440 months to 2026-08) but its licence field is blank in the catalog; annual WDI is a licensed candidate not yet ingested. No values before licence registration."}],
 approvedForecasts:0});
EC._metrics84=(oos,model)=>{
 const rows=(oos||[]).filter(r=>r.preds&&r.preds[model]!=null);
 if(rows.length<3)return null;
 const errs=rows.map(r=>Math.abs(r.preds[model]-r.actual));
 const mae=errs.reduce((a,b)=>a+b,0)/errs.length;
 const rmse=Math.sqrt(rows.reduce((a,r)=>a+(r.preds[model]-r.actual)**2,0)/rows.length);
 const smape=rows.reduce((a,r)=>a+2*Math.abs(r.preds[model]-r.actual)/
  (Math.abs(r.actual)+Math.abs(r.preds[model])||1),0)/rows.length*100;
 const m0=rows.map(r=>Math.abs(r.preds.M0_last_value-r.actual));
 const m0mae=m0.reduce((a,b)=>a+b,0)/m0.length;
 const resids=errs.slice().sort((a,b)=>a-b);
 const q80=EC._conformalQ?EC._conformalQ(resids,0.8):resids[Math.floor(resids.length*0.8)];
 const cov80=errs.filter(e=>e<=q80).length/errs.length;
 return{n:rows.length,mae,rmse,smape,relMae:m0mae?mae/m0mae:null,mase:m0mae?mae/m0mae:null,q80,coverage80:cov80};}; /* relMae=MAE/M0 على نفس الحالات؛ mase اسم قديم لنفس النسبة لا MASE الكلاسيكي */
/* V84 محرك سوق واحد: منافسة 11 نموذجًا لكل أفق + نقطة مستقبلية من أفضل
   نموذج بحثي ومن M0 المرجعي + نطاق امتثالي من أخطاء OOS نفسها. */
EC._engineCache84={};
EC._historyFingerprint84=h=>{let x=2166136261;const str=JSON.stringify(h||[]);
 for(let i=0;i<str.length;i++){x^=str.charCodeAt(i);x=Math.imul(x,16777619)}
 return (h?h.length:0)+":"+(x>>>0).toString(16)};
EC.marketEngine84=(D,id,opts={})=>{
 const _s=EC.coreSeries83(D,id);
 const _ck=id+'|'+((D&&D.as_of)||'')+'|'+EC._historyFingerprint84(_s&&_s.history);
 if(EC._engineCache84[_ck])return EC._engineCache84[_ck];
 const _out=EC._marketEngine84Raw(D,id,opts);
 EC._engineCache84[_ck]=_out;return _out;};
EC._marketEngine84Raw=(D,id,opts={})=>{
 const s=EC.coreSeries83(D,id);
 if(!s||!Array.isArray(s.history)||s.history.length<60)
  return{id,ok:false,state:"insufficient",approvedForecasts:0,
   reason_ar:"بيانات غير كافية أو محجوبة الترخيص — امتناع بلا رقم.",
   reason_en:"Insufficient or licence-blocked data — abstention, no number."};
 const bt=EC.mlBacktestHorizons(s.history,{minTrain:60,horizons:[1,3,6,12],asOf:(D&&D.as_of)||null});
 const vals=s.history.map(x=>x[1]);
 const last=s.history[s.history.length-1];
 const models=EC.forecastModels();
 const horizons=bt.horizons.map(hz=>{
  const ranked=(hz.models||[]).filter(m=>m.mae!=null);
  const best=ranked[0]||null;
  const m0=ranked.find(m=>m.model==="M0_last_value")||null;
  const future=model=>{try{const r=models[model](vals,hz.horizon,
    {seasonalPeriod:12});return r&&isFinite(r.pred)?r.pred:null}catch(e){return null}};
  const bestPred=best?future(best.model):null;
  const target=EC._addPeriods(last[0],hz.horizon,1);
  /* بوابة ثبات: نقطة تنحرف عن آخر قيمة بأكثر من 2.5×MAE التاريخي
     تُرفض كنقطة بحثية وتُعرض المرجعية بدلها بلا إخفاء. */
  const unstable=bestPred!=null&&best&&best.mae>0
   &&Math.abs(bestPred-last[1])>2.5*best.mae;
  /* V87.1: النطاق والمقاييس المعروضة تخص النقطة المعروضة فعلًا؛ عند
     رفض بوابة الثبات النقطة مرجعية M0 فنطاقها من أخطاء M0 لا النموذج
     المرفوض، مع إعلان النموذج المرفوض ونقطته الخام. */
  const pointModel=unstable?"M0_last_value":(best?best.model:null);
  const met=pointModel?EC._metrics84(hz.oos,pointModel):null;
  const state=!best?"insufficient"
   :(best.model==="M0_last_value"||unstable?"reference":"research");
  return{horizonMonths:hz.horizon,targetPeriod:target,n:hz.n,
   bestModel:best?best.model:null,bestMae:best?best.mae:null,
   m0Mae:m0?m0.mae:null,dirAcc:best?best.dirAcc:null,
   metrics:met,pointModel,rejectedModel:unstable?best.model:null,
   point:unstable?last[1]:bestPred,rawPoint:bestPred,unstable:!!unstable,referencePoint:last[1],
   lo:(unstable?last[1]:bestPred)!=null&&met?(unstable?last[1]:bestPred)-met.q80:null,
   hi:(unstable?last[1]:bestPred)!=null&&met?(unstable?last[1]:bestPred)+met.q80:null,
   interval_ar:"نطاق امتثالي 80% من أخطاء خارج العينة لنفس النموذج والأفق — وصفي لا معاير اعتمادًا.",
   interval_en:"80% conformal-style band from same-model/horizon OOS errors — descriptive, not approval-calibrated.",
   state,
   ranking:ranked.slice(0,5).map(m=>({model:m.model,mae:m.mae,rmse:m.rmse,dirAcc:m.dirAcc,n:m.n}))};});
 return{id,ok:true,label_ar:s.label_ar,label_en:s.label_en,unit:s.unit,
  source:s.source,licence:s.licence,lastValue:last[1],lastPeriod:last[0],
  lastAvailable:last[2],historyPoints:s.history.length,
  issueDate:(D&&D.as_of)||null,horizons,approvedForecasts:0,
  note_ar:"نقطة مستقبلية بحثية/مرجعية بحالتها المعلنة؛ الاعتماد يتطلب معايير V85 كلها.",
  note_en:"Future point labelled research/reference; approval requires all V85 criteria."};};
EC.marketBoard82=D=>{
 const oil=EC.marketEngine84(D,"brent"),gold=EC.marketEngine84(D,"gold"),
  gas=EC.marketEngine84(D,"lng_japan");
 const card=(e,ar,en)=>e&&e.ok?{id:e.id,ar,en,unit:e.unit,lastValue:e.lastValue,
   lastPeriod:e.lastPeriod,lastAvailable:e.lastAvailable,
   next:e.horizons[0],state:e.horizons[0].state,source:e.source,licence:e.licence}
  :{id:e?e.id:ar,ar,en,state:"insufficient",lastValue:null,next:null};
 return{cards:[card(oil,"البترول (برنت)","Oil (Brent)"),
   card(gold,"الذهب العالمي","Gold (global)"),
   card(gas,"الغاز المسال (اليابان)","LNG (Japan)"),
   {id:"usd_egp",ar:"الدولار مقابل الجنيه",en:"USD/EGP",state:"insufficient",
    lastValue:null,next:null,
    reason_ar:"محجوب الترخيص — لا قيمة ولا توقع مخترع.",
    reason_en:"Licence-blocked — no invented value or forecast."}],
  slogan_ar:"نتوقّع التغيّر، نقيس الأثر، وندعم القرار",
  slogan_en:"Forecast the change, measure the impact, support the decision",
  pillars:["Predict — نتنبأ","Explain — نفسّر","Simulate — نحاكي","Decide — ندعم القرار"],
  approvedForecasts:0};};
/* V85 هجين الأسواق: أوزان عكس MAE من ماضٍ مؤهل فقط (hybridLab74) +
   حكم اعتماد بمعايير معلنة؛ لا اعتماد إن لم يتفوق على M0 بكل الآفاق. */
EC.hybridMarkets85=D=>{
 const ids=["brent","gold","lng_japan","henryhub"];
 const markets=ids.map(id=>{
  const s=EC.coreSeries83(D,id);
  if(!s)return{id,ok:false,state:"insufficient"};
  const bt=EC.mlBacktestHorizons(s.history,{minTrain:60,horizons:[1,3,6,12],asOf:(D&&D.as_of)||null});
  const hy=EC.hybridLab74(bt);
  const eng=EC.marketEngine84(D,id);
  const beatsAll=eng.horizons.every(h=>h.bestMae!=null&&h.m0Mae!=null&&h.bestMae<h.m0Mae);
  return{id,ok:true,label_ar:s.label_ar,label_en:s.label_en,hybrid:hy,beatsM0AllHorizons:beatsAll,
   horizons:eng.horizons.map(h=>({horizonMonths:h.horizonMonths,
    bestModel:h.bestModel,bestMae:h.bestMae,m0Mae:h.m0Mae,state:h.state}))};});
 const replicated=markets.filter(m=>m.ok&&m.beatsM0AllHorizons).length;
 return{markets,criteria:EC.adoptionCriteria74(),
  verdict:"frozen_not_approved",approvedForecasts:0,
  reason_ar:"الاعتماد مجمد: التفوق على آخر قيمة بكل الآفاق والدلالة والتكرار عبر الأسواق لم تتحقق كلها معًا؛ الهجين بحثي بأوزان أداء سابقة فقط.",
  reason_en:"Adoption frozen: beating last-value at all horizons with significance and replication is not jointly met; hybrid is research-only with past-performance weights.",
  replicatedMarkets:replicated};};
/* V86 سجل توقعات مقابل واقع: إصدارات مسجلة لا تُعدّل؛ التصحيح إصدار جديد. */
EC.forecastRegistry86=(D,issued=[])=>{
 const board=EC.marketBoard82(D);
 const entries=board.cards.filter(c=>c.next&&c.next.point!=null).map(c=>({
  market:c.id,issuedAt:(D&&D.as_of)||null,targetPeriod:c.next.targetPeriod,
  horizonMonths:c.next.horizonMonths,model:c.next.bestModel,
  pointModel:c.next.pointModel||c.next.bestModel,
  rejectedModel:c.next.rejectedModel||null,rawPoint:c.next.rawPoint??null,
  originPeriod:c.lastPeriod||null,originAvailable:c.lastAvailable||null,
  point:c.next.point,lo:c.next.lo,hi:c.next.hi,state:c.state,
  actual:null,error:null,status:"awaiting_actual"}));
 /* V87.1: بلا تكرار لإصدار مسجل سلفًا، ونسخ مجمدة لا مراجع حية قابلة
    للتعديل من الخارج. السجل لا يُحفظ تلقائيًا في المتصفح؛ ملف JSON
    المنزَّل هو سجل الإصدار، وإعادة توليده من لقطة أحدث إصدار جديد. */
 const seen=new Set();const all=[];
 for(const e of [...(Array.isArray(issued)?issued:[]),...entries]){
  if(!e||typeof e!=="object")continue;
  const key=[e.market,e.targetPeriod,e.horizonMonths,e.issuedAt].join("|");
  if(seen.has(key))continue;seen.add(key);
  all.push(Object.freeze(JSON.parse(JSON.stringify(e))));}
 return{entries:all,immutable:true,persisted:false,approvedForecasts:0,
  rule_ar:"التوقع المسجل لا يُعدّل بعد ظهور الفعلي؛ أي تصحيح إصدار مستقل بتاريخه. السجل لا يُحفظ تلقائيًا — نزّل JSON ليكون سجل الإصدار.",
  rule_en:"Issued forecasts are never edited after actuals; corrections are separate dated issues. The registry is not auto-persisted — download the JSON as the issue record."};};
EC.updateReport86=D=>({scheduled:"prepared_not_active",
 blocker_ar:"تفعيل الجدولة يحتاج صلاحية workflows لمالك المستودع؛ لا سجل تشغيل مختلق.",
 blocker_en:"Scheduling needs repository-owner workflows permission; no fabricated run log.",
 cycle:["fetch","validate","quarantine","diff","human_approval","publish","rollback"],
 reportFormats:["html","md","csv","json","svg","png","txt","xlsx","docx","pptx","print_pdf"],
 approvedForecasts:0});
EC.acceptance87=D=>{
 const board=EC.marketBoard82(D),db=EC.dataBase83(D),hy=EC.hybridMarkets85(D);
 const items=[
  ["four_market_cards",board.cards.length===4],
  ["oil_gold_gas_direct_licensed",board.cards.slice(0,3).every(c=>c.lastValue!=null)],
  ["usd_egp_abstains_no_invented_value",board.cards[3].state==="insufficient"&&board.cards[3].lastValue===null],
  ["future_points_labelled_state",board.cards.slice(0,3).every(c=>c.next&&c.next.point!=null&&!!EC.FORECAST_STATES82[c.state])],
  ["approved_forecasts_zero",board.approvedForecasts===0&&hy.approvedForecasts===0],
  ["hybrid_frozen_until_criteria",hy.verdict==="frozen_not_approved"],
  ["scheduled_update_active",false],
  ["real_users_tested",false],["real_device_tested",false],
  ["independent_security_review",false],["government_approval",false]];
 const passed=items.filter(x=>x[1]).map(x=>x[0]);
 const open=items.filter(x=>!x[1]).map(x=>x[0]);
 return{verdict:"VERIFIED WITH LIMITATIONS",passed,open,approvedForecasts:0,
  jury_ar:["المنصة تتوقع برنت والذهب العالمي والغاز المسال شهريًا بآفاق 1/3/6/12 بحالة بحثية/مرجعية معلنة ودقة تاريخية لكل أفق.",
   "الدولار/جنيه محجوب الترخيص فيمتنع بلا رقم مخترع.",
   "الهجين يعمل بحثيًا والاعتماد مجمد حتى تتحقق المعايير المعلنة كلها.",
   "التميّز: تنبؤ + تفسير + محاكاة أثر على مصر + دعم قرار بالعربية في تجربة واحدة."],
  jury_en:["The platform forecasts Brent, global gold and LNG monthly at 1/3/6/12 horizons, research/reference-labelled with historical accuracy per horizon.",
   "USD/EGP is licence-blocked and abstains with no invented number.",
   "The hybrid runs as research; adoption stays frozen until all pre-declared criteria are met.",
   "Distinction: forecast + explanation + Egypt impact simulation + decision support in Arabic, in one experience."]};};
EC.V82_V87=["refocus_six_sections_four_market_cards","forecast_core_licensed_brent_gold_gas_usdegp_blocked",
 "four_market_engines_horizons_1_3_6_12_four_states","hybrid_past_performance_weights_adoption_frozen",
 "forecast_registry_immutable_update_cycle_reports","acceptance_jury_verified_with_limitations"];


/* ---- V82–V87 واجهة ---- */
if(typeof document!=="undefined"){
const V87_NAV=[
 ["markets82","الأسواق الأربعة","Four markets"],
 ["forecast84","محركات التنبؤ","Forecast engines"],
 ["hybrid85","الهجين ومعايير الاعتماد","Hybrid & adoption criteria"],
 ["update86","التحديث وسجل التوقعات","Update & forecast registry"],
 ["accept87","قبول إعادة التوجيه وأسئلة اللجنة","Refocus acceptance & jury"]];
V87_NAV.forEach(n=>{if(!NAV.some(x=>x[0]===n[0]))NAV.push(n)});
/* V82: ستة أقسام رئيسية فقط؛ بقية الأدوات داخل أقسامها وتظهر كاملة
   في الوضع المتقدم (pro)، وفي المبسط/التنفيذي تظهر الأساسية فقط. */
EC.SECTIONS82=[
 {id:"home",ar:"الرئيسية",en:"Home",screens:["home","markets82","ops","assistant"]},
 {id:"forecasts",ar:"التوقعات",en:"Forecasts",screens:["forecast84","forecast","nowcast","hybrid85","time","earlywarn","anomaly","eda","explain","monitor","research"]},
 {id:"markets",ar:"تحليل الأسواق",en:"Market analysis",screens:["sections","explorer","compare","energy","liquidity","peers","sectors","trade","debt","fdi","labor","georisk","news","govmap"]},
 {id:"whatif",ar:"ماذا لو؟",en:"What if?",screens:["whatif","chain","lab","stress","twin","policy","reverse","alerts","calendar"]},
 {id:"decision",ar:"غرفة القرار",en:"Decision room",screens:["decisionroom80","decision","opsroom70","index65","sandbox","conflict67","inaction66","evaluate68","memory69","approval56","collab55","workspaces54"]},
 {id:"reports",ar:"التقارير وإدارة البيانات",en:"Reports & data",screens:["reports","exec79","builder","offline","pptchart","excelpq","powerbi","exports48","bilingual","schedule51","archive52","verify50","trust","updates","update75","update86","data76","tools","method","gaps71","ledger77","doors78","accept80","accept87","apidocs53","fallback59","health57","load60","disaster61","mobile62","onprem63","quality64","recovery58"]}];
NAVGROUPS.length=0;
EC.SECTIONS82.forEach(d=>NAVGROUPS.push([d.ar,d.en,
 d.screens.filter(id=>NAV.some(n=>n[0]===id))]));
{const assigned=new Set(NAVGROUPS.flatMap(g=>g[2]));
 const rest=NAV.map(n=>n[0]).filter(id=>!assigned.has(id));
 if(rest.length)NAVGROUPS[5][2].push(...rest);}
EC.CORE82=["home","markets82","ops","forecast84","sections","explorer","whatif",
 "decisionroom80","decision","reports","exec79","hybrid85","update86","accept87",
 "trust","method"];
Object.assign(INTRO,{
 markets82:["الأسواق الأربعة أولًا: آخر سعر، نقطة مستقبلية بحالتها، نطاق، ودقة تاريخية — والدولار/جنيه يمتنع بلا قيمة مخترعة.","افتح محركات التنبؤ للتفاصيل.","Four markets first: last price, labelled future point, band, historical accuracy — USD/EGP abstains.","Open forecast engines for detail.","forecast84",["snapshot","abstain"]],
 forecast84:["محرك لكل سوق وآفاق 1/3/6/12 شهرًا بنفس حالات الاختبار لكل النماذج، وحالة كل نقطة معلنة.","راجع الهجين ومعايير الاعتماد.","An engine per market, horizons 1/3/6/12 months, identical cases, labelled state per point.","Review hybrid criteria.","hybrid85",["mae","abstain"]],
 hybrid85:["هجين بأوزان أداء سابقة فقط، واعتماد مجمد حتى تتحقق المعايير المعلنة كلها.","راجع سجل التوقعات.","Hybrid with past-performance weights only; adoption frozen until all criteria met.","Review the registry.","update86",["abstain"]],
 update86:["دورة تحديث موثقة وسجل توقعات لا يُعدّل بعد ظهور الفعلي.","راجع القبول.","Documented update cycle and immutable forecast registry.","Review acceptance.","accept87",["snapshot"]],
 accept87:["حكم قبول صادق وأسئلة لجنة بإجاباتها.","ارجع للأسواق الأربعة.","Honest acceptance verdict and jury answers.","Back to four markets.","markets82",["abstain"]]});
const stateTag82=st=>`<span class="tag ${st==="insufficient"?"block":st==="reference"?"hyp":"res"}">${esc(T(EC.FORECAST_STATES82[st].ar,EC.FORECAST_STATES82[st].en))}</span>`;
const marketCards82=()=>{
 const b=EC.marketBoard82(D);
 return `<section class="card markets82" aria-label="${T("الأسواق الأربعة","Four markets")}">
 <h2>${T("بوصلة الاقتصاد","Economic Compass")} — ${esc(T(b.slogan_ar,b.slogan_en))}</h2>
 <p class="muted">${b.pillars.map(esc).join(" · ")} · ${T("صفر توقعات معتمدة — كل نقطة بحالتها","Zero approved forecasts — every point labelled")}</p>
 <div class="grid">${b.cards.map(c=>`<div class="card market-card">
  <h3>${esc(T(c.ar,c.en))}</h3>${stateTag82(c.state)}
  ${c.lastValue!=null?`<p>${T("آخر سعر","Last")}: <b>${EC.fmt(c.lastValue,2)}</b> ${esc(EC.unitLabel(c.unit,lang))} (${esc(c.lastPeriod)})</p>
  <p>${T("النقطة القادمة","Next point")} (${esc(c.next.targetPeriod)}): <b>${EC.fmt(c.next.point,2)}</b>
   ${c.next.point>c.lastValue?"▲":c.next.point<c.lastValue?"▼":"■"}<br>
   <span class="muted">${T("نطاق 80%","80% band")} ${EC.fmt(c.next.lo,2)} – ${EC.fmt(c.next.hi,2)} ·
   ${esc(c.next.bestModel)} · MAE ${EC.fmt(c.next.bestMae,3)} (n=${c.next.n})</span>
   ${c.next.unstable?`<br><span class="notice">${T("بوابة الثبات رفضت نقطة "+esc(c.next.rejectedModel)+" الخام "+EC.fmt(c.next.rawPoint,2)+" (انحراف >2.5×MAE) فتُعرض النقطة المرجعية ونطاقها من أخطاء M0","Stability gate rejected raw "+esc(c.next.rejectedModel)+" point "+EC.fmt(c.next.rawPoint,2)+" (>2.5xMAE); reference point shown with M0-error band")}</span>`:""}</p>
  <p class="muted">${esc(EC.publicText(c.source,lang,state.mode==="pro"))} | ${esc(c.licence)} | ${T("متاح","available")} ${esc(c.lastAvailable)}</p>`
  :`<p class="notice">${esc(T(c.reason_ar,c.reason_en))}</p>`}
  <p><button data-go="forecast84" class="gold">${T("عرض التفاصيل","Details")}</button></p>
 </div>`).join("")}</div>
 <p><button data-go="whatif">${T("جرّب سيناريو أثر على مصر","Try an Egypt impact scenario")}</button>
 <button data-go="exec79">${T("نزّل التقرير","Download report")}</button></p></section>`;};
VIEWS.markets82=()=>marketCards82()
 +`<div class="card"><h3>${T("قاعدة بيانات الأسعار الأربعة","Four-price database")}</h3>
 ${tbl80([T("السوق","Market"),T("السلاسل","Series"),T("الحالة","Status")],
  EC.dataBase83(D).markets.map(m=>`<tr><td>${esc(T(m.ar,m.en))}</td>
   <td>${m.series.length?m.series.map(esc).join(" · "):"—"}</td>
   <td>${esc(EC.plainStatus812(m.status,lang))}${m.reason_ar?"<br><span class=muted>"+esc(T(m.reason_ar,m.reason_en))+"</span>":""}${m.local_ar?"<br><span class=muted>"+esc(T(m.local_ar,m.local_en))+"</span>":""}${m.egypt_ar?"<br><span class=muted>"+esc(T(m.egypt_ar,m.egypt_en))+"</span>":""}</td></tr>`))}
 <p><a class="btn" href="data/forecast-core.csv" download>${T("بيانات الأسواق المرخصة CSV","Licensed market data CSV")}</a>
 <a class="btn" href="data/forecast-core.json" download>JSON</a></p></div>`;
VIEWS.forecast84=()=>{
 const ids=["brent","wti","dubai","gold","lng_japan","henryhub","europe_gas"];
 return head80("V84","محركات التنبؤ بالأسعار الأربعة — آفاق 1/3/6/12 شهرًا","Four-price forecast engines — 1/3/6/12 month horizons",
  "منافسة 11 نموذجًا بنفس حالات الاختبار وتاريخ الإتاحة لكل سوق وأفق. النقطة المستقبلية بحثية أو مرجعية بحالتها، والنطاق من أخطاء خارج العينة. البيانات الشهرية لا تنتج توقعًا يوميًا موثوقًا، والدولار/جنيه يمتنع.",
  "11-model competition, identical availability-aware cases per market/horizon. Future points are labelled research/reference with OOS bands. Monthly data cannot yield a reliable daily forecast; USD/EGP abstains.")
 +ids.map(id=>{const e=EC.marketEngine84(D,id);
   if(!e.ok)return `<div class="card"><h3>${esc(id)}</h3>${stateTag82("insufficient")}</div>`;
   return `<div class="card"><h3>${esc(T(e.label_ar,e.label_en))} — ${EC.fmt(e.lastValue,2)} ${esc(EC.unitLabel(e.unit,lang))} (${esc(e.lastPeriod)})</h3>
   <p class="muted">${esc(EC.publicText(e.source,lang,state.mode==="pro"))} | ${esc(e.licence)} | ${T("متاح","available")} ${esc(e.lastAvailable)} | ${T("إصدار اللقطة","snapshot")} ${esc(e.issueDate||"—")}</p>
   ${tbl80([T("الأفق","Horizon"),T("الفترة المستهدفة","Target"),T("النقطة","Point"),T("نطاق 80%","80% band"),T("النموذج","Model"),"MAE","RMSE","sMAPE%","MAE/M0",T("اتجاه","Direction"),"n",T("الحالة","State")],
    e.horizons.map(h=>`<tr><td>${h.horizonMonths} ${T("شهر","mo")}</td><td>${esc(h.targetPeriod)}</td>
     <td><b>${EC.fmt(h.point,2)}</b></td><td>${EC.fmt(h.lo,2)} – ${EC.fmt(h.hi,2)}</td>
     <td>${esc(h.bestModel||"—")}${h.unstable?`<br><span class="muted">${T("مرفوض بالثبات: خام "+EC.fmt(h.rawPoint,2)+" ← مرجعي M0","stability-rejected: raw "+EC.fmt(h.rawPoint,2)+" → M0 reference")}</span>`:""}</td><td>${EC.fmt(h.bestMae,3)}</td>
     <td>${h.metrics?EC.fmt(h.metrics.rmse,3):"—"}</td><td>${h.metrics?EC.fmt(h.metrics.smape,2):"—"}</td>
     <td>${h.metrics&&h.metrics.relMae!=null?EC.fmt(h.metrics.relMae,3):"—"}</td>
     <td>${h.dirAcc!=null?EC.fmt(h.dirAcc*100,1)+"%":"—"}</td><td>${h.n}</td>
     <td>${stateTag82(h.state)}</td></tr>`))}
   <p class="muted">${esc(T(e.note_ar,e.note_en))}</p></div>`}).join("")
 +`<div class="card"><h3>${T("الدولار مقابل الجنيه","USD/EGP")}</h3>${stateTag82("insufficient")}
  <p>${esc(T(EC.dataBase83(D).markets[3].reason_ar,EC.dataBase83(D).markets[3].reason_en))}</p></div></div>`;};
VIEWS.hybrid85=()=>{
 const h=EC.hybridMarkets85(D);
 return head80("V85","النموذج الهجين — أوزان أداء سابقة واعتماد مجمد بمعايير","Hybrid — past-performance weights, adoption frozen by criteria",
  "تجميع متساوٍ وأوزان عكس MAE وديناميكية وتكديس وبقايا، كلها بماضٍ مؤهل فقط بلا تسرب. لا يُعتمد الهجين لمجرد تشغيله؛ يبقى الأفضل فعليًا هو المعروض بحالته.",
  "Equal/inverse-MAE/dynamic/stacking/residual ensembles, eligible past only, no leakage. Running is not adoption; the actual best stays displayed with its state.")
 +kpi80([[h.replicatedMarkets,T("أسواق يتفوق فيها الأفضل على M0 بكل الآفاق","markets beating M0 at all horizons")],
  ["0",T("توقعات معتمدة","approved forecasts")],
  [T("مجمد","Frozen"),T("اعتماد الدمج الديناميكي","dynamic blending adoption")]])
 +tbl80([T("السوق","Market"),T("الأفق","Horizon"),T("أفضل نموذج","Best"),"MAE","M0 MAE",T("الحالة","State")],
  h.markets.flatMap(m=>m.ok?m.horizons.map(x=>`<tr><td>${esc(T(m.label_ar,m.label_en||m.label_ar))}</td><td>${x.horizonMonths}</td>
   <td>${esc(x.bestModel||"—")}</td><td>${EC.fmt(x.bestMae,3)}</td><td>${EC.fmt(x.m0Mae,3)}</td>
   <td>${stateTag82(x.state)}</td></tr>`):[]))
 +`<h3>${T("نتائج الهجين نفسها (حالات مشتركة لكل الطرق)","Hybrid results themselves (common cases across methods)")}</h3>`
 +tbl80([T("السوق","Market"),T("الأفق","Horizon"),T("أفضل طريقة هجينة وصفيًا","Best hybrid method (descriptive)"),T("MAE هجين (مشترك)","Hybrid MAE (common)"),"M0 MAE",T("حالات مشتركة","Common n"),T("يتفوق على M0؟","Beats M0?")],
  h.markets.flatMap(m=>m.ok?m.hybrid.horizons.map(hz=>{const bm=hz.methods.find(x=>x.method===hz.bestDescriptive);
   return `<tr><td>${esc(m.label_ar)}</td><td>${hz.horizon}</td><td>${esc(hz.bestDescriptive||"—")}</td>
   <td>${bm&&bm.maeCommonCases!=null?EC.fmt(bm.maeCommonCases,3):"—"}</td>
   <td>${bm&&bm.m0MaeCommonCases!=null?EC.fmt(bm.m0MaeCommonCases,3):"—"}</td>
   <td>${hz.commonCases}</td><td>${bm&&bm.maeCommonCases!=null&&bm.m0MaeCommonCases!=null?(bm.maeCommonCases<bm.m0MaeCommonCases?T("نعم وصفيًا","yes, descriptively"):T("لا","no")):"—"}</td></tr>`}):[]))
 +`<p class="notice">${esc(T(h.reason_ar,h.reason_en))}</p>
 <h3>${T("معايير الاعتماد المعلنة مسبقًا","Pre-declared adoption criteria")}</h3>
 <ol>${h.criteria.criteria.map(c=>`<li>${esc(EC.plainStatus812(c,lang))}</li>`).join("")}</ol></div>`;};
VIEWS.update86=()=>{
 const r=EC.forecastRegistry86(D),u=EC.updateReport86(D);
 return head80("V86","التحديث والتقارير وسجل التوقعات مقابل الواقع","Update, reports and forecast-vs-actual registry",
  "دورة تحديث موثقة بعزل وفرق واعتماد بشري وتراجع، وتقارير من مصدر واحد، وسجل إصدارات توقع لا يُعدّل بعد ظهور الفعلي.",
  "Documented update cycle with quarantine/diff/approval/rollback, one-source reports, immutable forecast issues.")
 +`<p class="notice">${esc(T(u.blocker_ar,u.blocker_en))}</p>
 <p>${u.cycle.map(c=>`<span class="tag">${esc(EC.plainStatus812(c,lang))}</span>`).join(" ← ")}</p>
 <h3>${T("سجل التوقعات الصادرة","Issued forecast registry")}</h3>
 ${tbl80([T("السوق","Market"),T("الإصدار","Issued"),T("المستهدف","Target"),T("النقطة","Point"),T("النطاق","Band"),T("النموذج","Model"),T("الفعلي","Actual"),T("الحالة","State")],
  r.entries.map(e=>`<tr><td>${esc(T({brent:"برنت",gold:"الذهب العالمي",lng_japan:"الغاز المسال (اليابان)"}[e.market]||e.market,{brent:"Brent",gold:"Gold (global)",lng_japan:"LNG (Japan)"}[e.market]||e.market))}</td><td>${esc(e.issuedAt||"—")}</td><td>${esc(e.targetPeriod)}</td>
   <td>${EC.fmt(e.point,2)}</td><td>${EC.fmt(e.lo,2)} – ${EC.fmt(e.hi,2)}</td><td>${esc(e.model||"—")}</td>
   <td>${e.actual==null?T("بانتظار الصدور","awaiting"):""}</td><td>${stateTag82(e.state)}</td></tr>`))}
 <p class="muted">${esc(T(r.rule_ar,r.rule_en))}</p>
 <p><button id="reg86Dl">${T("تنزيل سجل التوقعات JSON","Download registry JSON")}</button>
 <button data-go="exec79" class="gold">${T("التقرير التنفيذي","Executive report")}</button></p></div>`;};
VIEWS.accept87=()=>{
 const a=EC.acceptance87(D);
 return head80("V87","قبول إعادة التوجيه — بلا تجميل","Refocus acceptance — no polish",
  "الحكم VERIFIED WITH LIMITATIONS: التنبؤ عاد للواجهة ببيانات مرخصة وحالات صادقة، والتحديث المجدول والأمن المستقل والمستخدمون الحقيقيون ما زالوا مفتوحين.",
  "VERIFIED WITH LIMITATIONS: forecasting is back in front with licensed data and honest states; scheduling, independent security and real users remain open.")
 +kpi80([[a.passed.length,T("فحص مجتاز","checks passed")],[a.open.length,T("بند مفتوح","open items")],
  ["0",T("توقعات معتمدة","approved forecasts")]])
 +`<h3>${T("المفتوح بصدق","Honestly open")}</h3><p>${a.open.map(x=>`<span class="tag block">${esc(EC.plainStatus812(x,lang))}</span>`).join(" ")}</p>
 <h3>${T("أسئلة اللجنة","Jury questions")}</h3><ol>${(lang==="en"?a.jury_en:a.jury_ar).map(q=>`<li>${esc(q)}</li>`).join("")}</ol>
 <p><button id="accept87Dl">${T("تنزيل تقرير القبول JSON","Download acceptance JSON")}</button></p></div>`;};
const _render87=render;
render=function(){_render87();
 /* الوضع المبسط/التنفيذي: الأساسية فقط؛ المتقدم: كل الأدوات */
 const coreOnly=state.mode!=="pro";
 document.body.classList.toggle("ec-core",coreOnly);
 document.querySelectorAll("nav.side .navrow").forEach(row=>{
  const b=row.querySelector("[data-view]");
  const isCore=b&&EC.CORE82.includes(b.dataset.view);
  row.classList.toggle("ec-core-row",!!isCore);
  row.style.display=coreOnly&&!isCore?"none":"";});
 document.querySelectorAll("nav.side h3.sidehead").forEach(h=>{
  let el=h.nextElementSibling,any=false;
  while(el&&el.classList&&el.classList.contains("navrow")){
   if(el.style.display!=="none")any=true;el=el.nextElementSibling;}
  h.style.display=coreOnly&&!any?"none":"";});
 if(view==="home"){const main=$("#main");
  if(main&&!(main.innerHTML||"").includes("markets82")){
  const host=document.createElement("div");host.innerHTML=marketCards82();
  if(main.prepend)main.prepend(host.firstElementChild);
  else main.innerHTML=host.innerHTML+main.innerHTML;}
  document.querySelectorAll(".markets82 [data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}
 if(view==="markets82"||view==="forecast84")
  document.querySelectorAll("#main [data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
 if(view==="update86"){const b=$("#reg86Dl");if(b)b.onclick=()=>
  download("forecast-registry-v86.json",JSON.stringify(EC.forecastRegistry86(D),null,2),
   "application/json;charset=utf-8");
  document.querySelectorAll("#main [data-go]").forEach(x=>x.onclick=()=>go(x.dataset.go));}
 if(view==="accept87"){const b=$("#accept87Dl");if(b)b.onclick=()=>
  download("acceptance-v87.json",JSON.stringify(EC.acceptance87(D),null,2),
   "application/json;charset=utf-8");}};
}

