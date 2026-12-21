"use strict";
/* بوصلة الاقتصاد — نسخة GitHub تفاعلية ثابتة. بيانات مرخصة/افتراضية موسومة فقط.
   صفر توقعات معتمدة. لا اعتماد تشغيلي/حكومي. */
const EC={};
EC.lang="ar";EC.fmt=(v,d=3)=>v==null||v===""||typeof v==="boolean"||!Number.isFinite(Number(v))?(EC.lang==="en"?"undefined":"غير معرّف"):Number(v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
EC.energyBill=(q,p,fx)=>q*p*fx;
EC.decompose=(q0,p0,fx0,q1,p1,fx1)=>{for(const v of[q0,p0,fx0,q1,p1,fx1])if(typeof v!=="number"||!isFinite(v)||v<0)throw new RangeError("decompose: finite >= 0 inputs");const base=q0*p0*fx0,scen=q1*p1*fx1;
 const price=q0*(p1-p0)*fx0,fx=q0*p0*(fx1-fx0),qty=(q1-q0)*p0*fx0;
 const inter=(scen-base)-price-fx-qty;const k=1/1000; // كمية بالمليون -> مليار
 return{base:base*k,scen:scen*k,delta:(scen-base)*k,price:price*k,fx:fx*k,qty:qty*k,inter:inter*k};};
EC.oilRef=()=>EC.decompose(30,75,50,30,95,55) // 5M/شهر×6; // مليار ج: 30+11.25+0+3=44.25
EC.gasRef=()=>EC.decompose(21,10,50,21,14,55) // 3.5M/شهر×6; // 4.2+1.05+0.42=5.67
EC.fxRef=(fin=0,finMonth=1,extra=0)=>{if(typeof fin!=="number"||!isFinite(fin)||fin<0||typeof extra!=="number"||!isFinite(extra)||!Number.isInteger(finMonth)||finMonth<1||finMonth>6)throw new RangeError("fxRef: fin finite>=0, extra finite, finMonth integer 1-6");const res=34.4,uses=37.144+extra,gap=uses-res;
 // تقويم شهري افتراضي: ذروة تراكمية 7.014 شهر3 (توقيت مسطح) قبل التمويل
 // extra (احتياج دولاري إضافي فوق المرجعي) موزع بالتساوي على 6 أشهر لذروة التوقيت
 const monthly=[1.2,2.4,3.414,-1.5,-1.2,-1.57].map(m=>m+extra/6);let cum=0,peak=-1e9,peakM=0;const rows=[];
 monthly.forEach((m,i)=>{cum+=m;const after=cum-(i+1>=finMonth?fin:0);if(cum>peak){peak=cum;peakM=i+1}
  rows.push({month:i+1,flow:m,cum,afterFin:after});});
 return{resources:res,uses,gap,fin,finMonth,residual:Math.max(0,gap-fin),peak,peakMonth:peakM,rows,
  peakFrozenCalendar:7.177,peakRefFlat:7.014,peakDiffAtReference:0.163,peakDiff:EC.round3(7.177-peak),
  shocks:{suez:-0.6,tourism:-1.5,remit:-1.5,total:-3.6}};};
EC.PEAK_NOTE_AR="إفصاح الذروة: الذروة المسطحة هنا 7.014 عند المرجع (إضافة=0) مقابل 7.177 بتقويم المحرك المجمد، والفرق 0.163 معلن للمطابقة؛ ذروة السيناريو تتحرك مع الإضافة.";
EC.PEAK_NOTE_EN="Peak disclosure: flat-timing peak here is 7.014 at the reference (extra=0) vs 7.177 in the frozen engine calendar, difference 0.163 disclosed for reconciliation; a scenario peak shifts with the extra.";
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
 return()=>l+phi*tr;};
EC.mlBacktest=(values,minTrain=60)=>{ // تحذير: بلا فحص إتاحة — للسلاسل النقطية فقط؛ الواجهة تستخدم mlBacktestAvail
 const vals=Array.isArray(values)?values:[];
 const models={M0_last_value:h=>h[h.length-1],
  Drift:h=>h[h.length-1]+(h[h.length-1]-h[0])/Math.max(1,h.length-1),
  MA3:h=>h.length>=3?(h[h.length-1]+h[h.length-2]+h[h.length-3])/3:h[h.length-1],
  Holt_damped:h=>{const f=EC.holtDamped(h);return f?f():h[h.length-1]},
  Ridge_lag3:h=>{const f=EC.ridgeLag(h.slice(-120));return f?f(h):h[h.length-1]}};
 const errs={};Object.keys(models).forEach(k=>errs[k]=[]);
 const start=Math.max(3,Math.floor(minTrain)||0);
 for(let i=start;i<vals.length;i++){const hist=vals.slice(0,i),actual=vals[i];
  if(typeof actual!=="number"||!isFinite(actual)
   ||hist.some(v=>typeof v!=="number"||!isFinite(v)))continue; // NaN لا يُصفّى صامتًا بتقليص التاريخ
  for(const[k,f]of Object.entries(models)){const pred=f(hist);
   if(isFinite(pred))errs[k].push(Math.abs(pred-actual))}}
 return Object.entries(errs).map(([model,e])=>({model,n:e.length,
  mae:e.length?e.reduce((a,b)=>a+b,0)/e.length:null})).sort((a,b)=>(a.mae??1e18)-(b.mae??1e18));};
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
EC.mlBacktestAvail=(points,minTrain=40)=>{
 const clean=(Array.isArray(points)?points:[]).filter(x=>Array.isArray(x)
  &&EC.validDate(x[0])&&EC.validDate(x[2])
  &&typeof x[1]==="number"&&isFinite(x[1]));
 const periods=[...new Set(clean.map(x=>x[0]))].sort();
 // خطوة التقويم: أصغر فرق شهري موجب إن كانت كل الفترات أول الشهر، وإلا يومي
 let stepMonths=null;
 if(periods.length>1&&periods.every(d=>d.slice(8)==="01")){
  const diffs=periods.slice(1).map((d,i)=>EC._periodKey(d)-EC._periodKey(periods[i]))
   .filter(d=>d>0);
  if(diffs.length)stepMonths=Math.min(...diffs);}
 const models={M0_last_value:h=>h[h.length-1],
  Drift:h=>h[h.length-1]+(h[h.length-1]-h[0])/Math.max(1,h.length-1),
  MA3:h=>h.length>=3?(h[h.length-1]+h[h.length-2]+h[h.length-3])/3:h[h.length-1],
  Holt_damped:h=>{const f=EC.holtDamped(h);return f?f():h[h.length-1]},
  Ridge_lag3:h=>{const f=EC.ridgeLag(h.slice(-120));return f?f(h):h[h.length-1]}};
 const errs={};Object.keys(models).forEach(k=>errs[k]=[]);
 const need=Math.max(3,Math.floor(minTrain)||0);let excluded=0;const gaps=[];
 for(const target of periods){
  const vintages=clean.filter(x=>x[0]===target)
   .sort((a,b)=>a[2]<b[2]?-1:a[2]>b[2]?1:0);
  const actual=vintages[vintages.length-1][1];
  const byPeriod=new Map();
  for(const x of clean){if(x[0]>=target||!(x[2]<target))continue;
   const cur=byPeriod.get(x[0]);
   if(!cur||x[2]>cur[2])byPeriod.set(x[0],x);} // أحدث نسخة معروفة عند الأصل
  const known=[...byPeriod.values()].sort((a,b)=>a[0]<b[0]?-1:1);
  let run=known.length?[known[known.length-1]]:[];
  for(let i=known.length-2;i>=0;i--){
   if(EC._consecutive(known[i][0],run[0][0],stepMonths))run.unshift(known[i]);
   else break;}
  if(run.length<need){excluded++;continue}
  {const lastKnown=run[run.length-1][0];
   gaps.push(stepMonths?(EC._periodKey(target)-EC._periodKey(lastKnown))/stepMonths
    :(Date.parse(target+"T00:00:00Z")-Date.parse(lastKnown+"T00:00:00Z"))/86400000);}
  const hist=run.map(x=>x[1]);
  for(const[k,f]of Object.entries(models)){const pred=f(hist);
   if(isFinite(pred))errs[k].push(Math.abs(pred-actual))}}
 const out=Object.entries(errs).map(([model,e])=>({model,n:e.length,
  mae:e.length?e.reduce((a,b)=>a+b,0)/e.length:null}))
  .sort((a,b)=>(a.mae??1e18)-(b.mae??1e18));
 out.excludedSteps=excluded;out.origin="available_date < target period_start";
 gaps.sort((a,b)=>a-b);out.horizonSteps=gaps.length?gaps[Math.floor(gaps.length/2)]:null;
 out.horizonMax=gaps.length?gaps[gaps.length-1]:null;
 out.degenerate=(()=>{const vs=clean.map(x=>x[1]);const nz=vs.filter(v=>v!==0).length;
  return vs.length>0&&(nz/vs.length<0.05||new Set(vs).size<3)})();
 return out;};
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
EC.validateImportRows=all=>{const rows=[],errors=[],seen=new Set();const RESERVED=new Set(["__proto__","constructor","prototype","toString","valueOf","hasOwnProperty"]);
 (all||[]).forEach((r,i)=>{const v=r?r.value:null;
  if(!r||typeof r!=="object"||typeof r.series_id!=="string"||!r.series_id.trim()
   ||r.series_id.trim().length>200||RESERVED.has(r.series_id.trim())||!EC.validDate(r.period_start)||(r.unit!=null&&(typeof r.unit!=="string"||r.unit.length>200))
   ||!isFinite(EC.parseImportNumber(v)))
   {errors.push(`صف ${i+1}: غير صالح أو قيمة مفقودة (لا تصبح صفرًا؛ تاريخ تقويمي صارم ورقم عشري فقط، hex مرفوض) / invalid row (strict date, decimal only, hex rejected)`);return}
  const key=String(r.series_id).trim()+"|"+r.period_start;
  if(seen.has(key)){errors.push(`صف ${i+1}: تكرار سلسلة+فترة / duplicate series+period`);return}
  seen.add(key);rows.push({series_id:String(r.series_id).trim(),period_start:String(r.period_start),value:EC.parseImportNumber(v),unit:r.unit||""})});
 return{rows,errors};};
/* ---------- إصلاحات مراجعة مستقلة + رسوم الأقسام (دوال نقية قابلة للاختبار) ---------- */
EC.esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
EC.round3=v=>Math.round(Number(v)*1000)/1000;
/* «ماذا لو»: استخدامات fxRef (37.144) تشمل أصلًا فاتورة طاقة السيناريو المرجعي
   3.144 مليار $ (= نفط 30M×95$ + غاز 21M×14$). إضافة عبء الطاقة كاملًا فوقها
   ازدواج (النتيجة المرفوضة 3.428). الصحيح: الإضافة = فاتورة سيناريو المستخدم
   بالدولار − 3.144، فعند الصدمات المرجعية (نفط +26.667%، غاز +40%) الفجوة 2.744.
   صدمة الصرف تغيّر العبء بالجنيه لا الاحتياج بالدولار لنفس الكمية×السعر الدولاري. */
EC.REF_ENERGY_BILL_USD=3.144;
EC.whatif=s=>{const oilShock=+s.oilShock||0,gasShock=+s.gasShock||0,fxShock=+s.fxShock||0;
 const fin=+s.fin||0,finMonth=Math.min(6,Math.max(1,Math.round(+s.finMonth||1)));
 const oil=EC.decompose(30,75,50,30,75*(1+oilShock/100),50*(1+fxShock/100));
 const gas=EC.decompose(21,10,50,21,10*(1+gasShock/100),50*(1+fxShock/100));
 const billUSD=(30*75*(1+oilShock/100)+21*10*(1+gasShock/100))/1000;
 const extraUSD=billUSD-EC.REF_ENERGY_BILL_USD;
 const fx=EC.fxRef(fin,finMonth,extraUSD);
 return{s:{oilShock,gasShock,fxShock,fin,finMonth},oil,gas,billUSD,extraUSD,fx};};
EC.icsEscape=s=>String(s??"").replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
EC.mdEscape=s=>String(s??"").replace(/([\\`*_{}[\]()#+!|<>])/g,"\\$1").replace(/\r?\n/g," ");
EC.validDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||""));if(!m)return false;
 const d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
 return d.getUTCFullYear()===+m[1]&&d.getUTCMonth()===+m[2]-1&&d.getUTCDate()===+m[3];};
const _num=(v,d,lo,hi)=>{if(v==null||typeof v==="boolean"||(typeof v==="string"&&!v.trim()))return d;const n=Number(v);return isFinite(n)?Math.min(hi,Math.max(lo,n)):d};
const _strArr=(v,cap)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==="string").map(x=>x.slice(0,300)))].slice(0,cap):[];
EC.sanitizeState=raw=>{const st=(raw&&typeof raw==="object"&&!Array.isArray(raw))?raw:{};
 const out={};
 out.reportItems=_strArr(st.reportItems,100);
 out.hiddenCards=_strArr(st.hiddenCards,500);
 out.hiddenNav=_strArr(st.hiddenNav,50);
 out.sideHidden=!!st.sideHidden;
 out.exQ=typeof st.exQ==="string"?st.exQ.slice(0,200):"";
 out.exSec=typeof st.exSec==="string"?st.exSec.slice(0,80):"";
 const sc=(st.scenario&&typeof st.scenario==="object")?st.scenario:{};
 out.scenario={oilShock:_num(sc.oilShock,20,-50,100),gasShock:_num(sc.gasShock,40,-50,120),
  fxShock:_num(sc.fxShock,10,-30,60),fin:_num(sc.fin,2,0,5),
  finMonth:Math.round(_num(sc.finMonth,5,1,6))};
 out.savedScenarios=(Array.isArray(st.savedScenarios)?st.savedScenarios:[])
  .filter(x=>x&&typeof x==="object").slice(-50).map(x=>({
   oilShock:_num(x.oilShock,0,-50,100),gasShock:_num(x.gasShock,0,-50,120),
   fxShock:_num(x.fxShock,0,-30,60),fin:_num(x.fin,0,0,5),
   finMonth:Math.round(_num(x.finMonth,1,1,6)),
   at:typeof x.at==="string"?x.at.slice(0,40):""}));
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
 out.persona=["decision","analyst","researcher","investor","journalist","student","jury"].includes(st.persona)?st.persona:"decision";
 out.pins=_strArr(st.pins,100);
 out.reportSource=st.reportSource==="reference"?"reference":"scenario";
 out.mode=["simple","pro","executive"].includes(st.mode)?st.mode:"simple";
 return out;};
EC.buildReport=(fmt,fx,meta)=>{const gap=EC.round3(fx.gap),residual=EC.round3(fx.residual),
 peak=EC.round3(fx.peak),fin=EC.round3(fx.fin??meta.financing??2),
 finMonth=fx.finMonth??meta.fin_month??5,items=(meta.items||[]).map(String);
 const memo=meta.memo||"",snap=String(meta.snapshot??""),asof=String(meta.as_of??"");
 const peakNote=meta.lang==="en"?EC.PEAK_NOTE_EN:EC.PEAK_NOTE_AR;
 const itemsAr=items.length?"\n\nعناصر مضافة / Added items:\n"+items.map(x=>"- "+x).join("\n"):"";
 if(fmt==="csv")return "\ufeff# snapshot,"+EC.csvCell(snap)+"\n# as_of,"+EC.csvCell(asof)+
  "\n# hypothetical,true\nmetric,value_bn_usd\n"+
  [["gap",gap],["financing",fin],["residual",residual],["peak",peak],
   ["peak_frozen_calendar",7.177],["peak_difference_at_reference",0.163],["peak_difference_vs_frozen",EC.round3(7.177-peak)]]
   .map(r=>r[0]+","+r[1].toFixed(3)).join("\n")+"\nfinancing_month,"+finMonth+
  "\npeak_note,"+EC.csvCell(peakNote)+"\n"+
  items.map(x=>"item,"+EC.csvCell(x)).join("\n")+(items.length?"\n":"");
 if(fmt==="json")return JSON.stringify({snapshot:snap,as_of:asof,
  hypothetical:true,gap,financing:fin,financing_month:finMonth,residual,peak,
  peak_frozen_calendar:7.177,peak_difference_at_reference:0.163,peak_difference_vs_frozen:EC.round3(7.177-peak),peak_note:peakNote,
  items,approved_forecasts:0},null,2);
 if(fmt==="md")return "# "+EC.mdEscape(memo).replace(/\n/g,"\n\n")+
  "\n\n"+peakNote+
  "\n\nSnapshot: "+EC.mdEscape(snap)+" | As of: "+EC.mdEscape(asof)+
  " | Hypothetical | 0 approved forecasts"+
  (items.length?"\n\n## عناصر مضافة / Added items\n"+items.map(x=>"- "+EC.mdEscape(x)).join("\n"):"");
 if(fmt==="html")return "<!doctype html><html lang="+(meta.lang==="en"?"en dir=ltr":"ar dir=rtl")+"><meta charset=utf-8>"+
  "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'\"><title>"+(meta.lang==="en"?"Economic Compass":"بوصلة الاقتصاد")+"</title><body style=\"font-family:sans-serif\"><pre>"+
  EC.esc(memo)+"</pre><p>"+EC.esc(peakNote)+"</p><p>Snapshot "+EC.esc(snap)+" | "+EC.esc(asof)+
  " | Hypothetical | 0 approved forecasts</p>"+
  (items.length?"<h2>عناصر مضافة / Added items</h2><ul>"+
   items.map(x=>"<li>"+EC.esc(x)+"</li>").join("")+"</ul>":"")+"</body></html>";
 if(fmt==="svg"){const ih=(items.length?26+items.slice(0,6).length*22:0)+52;
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\""+(300+ih)+"\">"+
  "<rect width=\"800\" height=\""+(300+ih)+"\" fill=\"#071831\"/>"+
  "<text x=\"40\" y=\"80\" fill=\"#C99A39\" font-size=\"30\">"+(meta.lang==="en"?"Economic Compass":"بوصلة الاقتصاد")+"</text>"+
  "<text x=\"40\" y=\"140\" fill=\"#FAF8F1\" font-size=\"22\">Gap "+EC.fmt(gap)+
  " | Financing "+EC.fmt(fin)+" | Residual "+EC.fmt(residual)+" | Peak "+EC.fmt(peak)+" bn USD (hypothetical)</text>"+
  "<text x=\"40\" y=\"190\" fill=\"#FAF8F1\" font-size=\"16\">Snapshot "+EC.esc(snap)+
  " | "+EC.esc(asof)+" | 0 approved forecasts</text>"+
  "<text x=\"40\" y=\"216\" fill=\"#FAF8F1\" font-size=\"13\">Peak 7.014 (flat, reference) vs frozen calendar 7.177, diff 0.163</text>"+
  items.slice(0,6).map((x,i)=>"<text x=\"40\" y=\""+(258+i*22)+
   "\" fill=\"#FAF8F1\" font-size=\"15\">- "+EC.esc(x.slice(0,70))+"</text>").join("")+
  (items.length>6?"<text x=\"40\" y=\""+(258+6*22)+"\" fill=\"#FAF8F1\" font-size=\"15\">+"
   +(items.length-6)+" more items in CSV/JSON/MD</text>":"")+"</svg>";}
 return memo+"\n"+peakNote+itemsAr;};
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
EC.chartVar=c=>{const i=EC.PALETTE.indexOf(c);
 if(i>=0)return "var(--chart"+(i+1)+")";
 return{"#0a7a5c":"var(--pos)","#b3261e":"var(--neg)","#9a6a00":"var(--warn)",
  "#5b6b82":"var(--chart8)"}[c]||"var(--chart1)"};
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
  base.unit="MAE, USD/bbl";base.window=mc.windows.map(w=>w.label_en).join(" | ");
  base.source_ar=mc.source_ar;base.source_en=mc.source_en;
  base.note_ar="الخانة الفارغة = نموذج لم يُشغّل في تلك النافذة، لا صفر. صفر توقعات معتمدة.";
  base.note_en="Blank = model not run in that window, not zero. Zero approved forecasts.";}
 else if(slug==="scenarios"){base.kind="waterfall";const fx=EC.fxRef(2,5);
  base.items=[{label_ar:"فجوة قبل التمويل",label_en:"Gap before financing",value:EC.round3(fx.gap),kind:"start"},
   {label_ar:"تمويل افتراضي",label_en:"Hypothetical financing",value:-2,kind:"delta"},
   {label_ar:"فجوة متبقية",label_en:"Residual gap",value:EC.round3(fx.residual),kind:"total"}];
  base.title_ar="شلال سيناريو مرجعي افتراضي — مليار دولار";
  base.title_en="Reference scenario waterfall — hypothetical, USD bn";
  base.unit="USD bn (hypothetical)";base.window="6 months (hypothetical)";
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
  base.title_ar="سلاسل مرخصة منشورة لكل قسم (المجموع 33)";
  base.title_en="Published licensed series per section (total 33)";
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
 const W=680,H=348,pad={l:76,r:20,t:34,b:56};
 const dec=v=>Math.abs(v)>=100?0:Math.abs(v)>=10?1:2;
 const tick=v=>EC.fmt(v,dec(v));
 const short=d=>String(d||"").slice(0,7);
 const yGrid=(mn,mx)=>{const rg=(mx-mn)||1;return [0,.25,.5,.75,1].map(f=>{const v=mn+f*rg,
   y=H-pad.b-f*(H-pad.t-pad.b);
  return `<line class=gridline x1=${pad.l} y1=${y.toFixed(1)} x2=${W-pad.r} y2=${y.toFixed(1)}/>`+
   `<text class=tick x=${pad.l-8} y=${(y+4).toFixed(1)} text-anchor=end>${tick(v)}</text>`}).join("")};
 const frame=(inner,mn,mx,x0,x1,xtitle)=>{
  const xmid=x0&&x1&&x0!==x1?short(new Date((Date.parse(x0)+Date.parse(x1))/2).toISOString()):"";
  return `<svg class=chart viewBox="0 0 ${W} ${H}" role=img" `+
  `aria-label="${esc(L(ch.title_ar,ch.title_en))}"><desc>${esc(L(ch.note_ar,ch.note_en))}</desc>`+
  `<text class=axis-title x=${pad.l} y=18>${esc(L("الوحدة: ","Unit: ")+ch.unit)}</text>`+
  (mx!=null?yGrid(mn,mx):"")+
  `<line class=axisline x1=${pad.l} y1=${pad.t} x2=${pad.l} y2=${H-pad.b}/>`+
  `<line class=axisline x1=${pad.l} y1=${H-pad.b} x2=${W-pad.r} y2=${H-pad.b}/>`+
  (x0?`<text class=tick x=${pad.l} y=${H-32}>${esc(short(x0))}</text>`+
   (xmid?`<text class=tick x=${(pad.l+W-pad.r)/2} y=${H-32} text-anchor=middle>${esc(xmid)}</text>`:"")+
   `<text class=tick x=${W-pad.r} y=${H-32} text-anchor=end>${esc(short(x1))}</text>`:"")+
  `<text class=axis-title x=${(pad.l+W-pad.r)/2} y=${H-8} text-anchor=middle>${esc(xtitle||L("التاريخ","Date"))}</text>`+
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
    return `<rect class=panelbox x=${pad.l-58} y=${y0-4} width=${W-pad.l+58-pad.r} height=${ph-6} rx=8/>`+
     `<path d="${d}" fill=none style="stroke:var(--chart${si%8+1})" stroke-width=3.4 stroke-linejoin=round stroke-linecap=round/>`+
     `<circle cx=${xy[xy.length-1][0].toFixed(1)} cy=${xy[xy.length-1][1].toFixed(1)} r=4.5 style="fill:var(--chart${si%8+1})"/>`+
     `<text class=panel-title x=${pad.l-50} y=${y0+13}>${esc(lab.length>52?lab.slice(0,52)+"…":lab)} (${esc(s.unit)})</text>`+
     `<text class=tick x=${pad.l-50} y=${y1+17}>${L("الأدنى","Min")} ${tick(mn)} | ${L("الأعلى","Max")} ${tick(mx)} | ${esc(short(s.pts[0][0]))} – ${esc(short(last[0]))}</text>`+
     `<text class=val-label x=${W-pad.r-4} y=${y0+13} text-anchor=end>${L("آخر قيمة","Last")} ${tick(last[1])}</text>`;}).join("");
   return frame(inner,null,null,"","",L("كل لوحة بمقياسها ووحدتها","Each panel has its own scale and unit"));}
  const all=ch.series.flatMap(s=>s.pts.map(p=>p[1]));
  if(!all.length)return `<p class=muted>${L("لا بيانات للرسم","No data to chart")}</p>`;
  let mn=Math.min(...all),mx=Math.max(...all);if(mn>0)mn=Math.min(0,mn);if(ch.slug==="geopolitics"){mn=Math.min(mn,0);mx=Math.max(mx,0)}
  const rg=(mx-mn)||1,Y=v=>H-pad.b-((v-mn)/rg)*(H-pad.t-pad.b),X=dateX(ch.series);
  const ends=ch.series.map((s,si)=>({si,y:Y(s.pts[s.pts.length-1][1]),v:s.pts[s.pts.length-1][1]}))
   .sort((a,b)=>a.y-b.y);
  for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<17)ends[i].y=ends[i-1].y+17;
  const inner=(mn<0&&mx>0?`<line class=zeroline x1=${pad.l} y1=${Y(0)} x2=${W-pad.r} y2=${Y(0)}/>`+
    `<text class=tick x=${W-pad.r-4} y=${Y(0)-5} text-anchor=end>0</text>`:"")+
   ch.series.map((s,si)=>{const pts=_down(s.pts);
    const xy=pts.map(p=>[X(p[0]),Y(p[1])]);
    const d=xy.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
    return `<path d="${d}" fill=none style="stroke:var(--chart${si%8+1})" stroke-width=3.4 stroke-linejoin=round stroke-linecap=round/>`+
     `<circle cx=${xy[xy.length-1][0].toFixed(1)} cy=${xy[xy.length-1][1].toFixed(1)} r=4.5 style="fill:var(--chart${si%8+1})"/>`;}).join("")+
   ends.map(e=>`<text class=val-label x=${W-pad.r-8} y=${Math.min(H-pad.b-4,Math.max(pad.t+12,e.y-7)).toFixed(1)} text-anchor=end>${tick(e.v)}</text>`).join("");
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
   return `<path d="${d}" fill-opacity=.82 style="fill:var(--chart${si%8+1});stroke:var(--chart${si%8+1})" stroke-width=2/>`;}).join("")+
   `<text class=val-label x=${W-pad.r-8} y=${(Y(totals[n-1])-8).toFixed(1)} text-anchor=end>${L("الإجمالي الأخير","Latest total")} ${tick(totals[n-1])}</text>`;
  return frame(inner,0,mx,dates0[0],dates0[dates0.length-1]);}
 if(ch.kind==="bars"){const items=ch.items,mx=Math.max(...items.map(i=>i.value),1);
  const bh=(H-pad.t-pad.b)/items.length,xw=W-pad.l-pad.r-64;
  const grid=[0,.25,.5,.75,1].map(f=>{const x=pad.l+f*xw;
   return `<line class=gridline x1=${x.toFixed(1)} y1=${pad.t} x2=${x.toFixed(1)} y2=${H-pad.b}/>`+
    `<text class=tick x=${x.toFixed(1)} y=${H-32} text-anchor=middle>${tick(f*mx)}</text>`}).join("");
  const inner=grid+items.map((it,i)=>{const y=pad.t+i*bh,w=xw*(it.value/mx);
   return `<text class=cat-label x=${pad.l-8} y=${y+bh/2+4} text-anchor=end>${esc(L(it.label_ar,it.label_en).slice(0,4))}</text>`+
    `<rect x=${pad.l} y=${y+3} width=${Math.max(0,w)} height=${Math.max(5,bh-7)} rx=3 style="fill:${EC.chartVar(it.color)}"/>`+
    `<text class=val-label x=${pad.l+Math.max(0,w)+7} y=${y+bh/2+4}>${EC.fmt(it.value,0)}</text>`;}).join("");
  return frame(inner,null,null,"","",L("عدد السلاسل المرخصة لكل قسم","Licensed series per section"));}
 if(ch.kind==="grouped"){const vals=ch.groups.flatMap(g=>g.values.map(v=>v.value)).filter(v=>v!=null);
  const mx=Math.max(...vals,1),Y=v=>H-pad.b-(v/mx)*(H-pad.t-pad.b);
  const gw=(W-pad.l-pad.r)/ch.groups.length;
  const inner=ch.groups.map((g,gi)=>{const bw=Math.min(52,(gw-34)/g.values.length);
   return `<line class=gridline x1=${pad.l+gi*gw} y1=${pad.t} x2=${pad.l+gi*gw} y2=${H-pad.b}/>`+
    g.values.map((v,vi)=>{const x=pad.l+gi*gw+17+vi*bw;
    if(v.value==null)return `<text class=tick x=${x+bw/2} y=${H-pad.b-8} text-anchor=middle>${L("لم يُشغّل","not run")}</text>`+
     `<text class=cat-label x=${x+bw/2} y=${H-pad.b+17} text-anchor=middle>${esc(L(v.label_ar||v.label,v.label_en||v.label))}</text>`;
    return `<rect x=${x} y=${Y(v.value)} width=${bw-5} height=${H-pad.b-Y(v.value)} rx=3 style="fill:${EC.chartVar(v.color)}"/>`+
     `<text class=val-label x=${x+(bw-5)/2} y=${Y(v.value)-6} text-anchor=middle>${EC.fmt(v.value,v.value<20?2:0)}</text>`+
     `<text class=cat-label x=${x+(bw-5)/2} y=${H-pad.b+17} text-anchor=middle>${esc(L(v.label_ar||v.label,v.label_en||v.label))}</text>`;}).join("")+
    `<text class=group-label x=${pad.l+gi*gw+gw/2} y=${H-32} text-anchor=middle>${esc(L(g.label_ar,g.label_en))}</text>`;}).join("");
  return frame(inner,0,mx,"","",L("المجموعة | القيمة فوق كل عمود","Group | value above each bar"));}
 if(ch.kind==="waterfall"){let cum=0;const steps=ch.items.map(it=>{
   if(it.kind==="start"){cum=it.value;return{...it,from:0,to:it.value}}
   if(it.kind==="total")return{...it,from:0,to:it.value};
   const from=cum;cum+=it.value;return{...it,from,to:cum};});
  const mx=Math.max(...steps.map(s=>Math.max(s.from,s.to)),1);
  const Y=v=>H-pad.b-(v/mx)*(H-pad.t-pad.b),bw=(W-pad.l-pad.r)/steps.length;
  const inner=steps.map((s,i)=>{const x=pad.l+i*bw+20,w=bw-40;
   const col=s.kind==="delta"?"var(--pos)":s.kind==="total"?"var(--chart3)":"var(--chart1)";
   const conn=i<steps.length-1?`<line class=connector x1=${x+w} y1=${Y(s.to)} x2=${pad.l+(i+1)*bw+20} y2=${Y(s.to)}/>`:"";
   return conn+`<rect x=${x} y=${Y(Math.max(s.from,s.to))} width=${w} height=${Math.max(3,Math.abs(Y(s.from)-Y(s.to)))} rx=4 style="fill:${col}"/>`+
    `<text class=val-label big x=${x+w/2} y=${Y(Math.max(s.from,s.to))-8} text-anchor=middle>${EC.fmt(s.kind==="delta"?s.value:s.to)}</text>`+
    `<text class=cat-label x=${x+w/2} y=${H-pad.b+19} text-anchor=middle>${esc(L(s.label_ar,s.label_en))}</text>`;}).join("");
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
["method","الطريقة والحدود","Method & limits"]];
/* تقسيم التنقل لمجموعات مفهومة بدل قائمة مسطحة من 20 بندًا */
const NAVGROUPS=[["نظرة عامة","Overview",["home","ops","sections"]],
["البيانات والتحليل","Data & analysis",["explorer","compare","energy","liquidity","forecast"]],
["السيناريو والقرار","Scenario & decision",["whatif","chain","decision","alerts","calendar","time"]],
["الثقة والمخرجات","Trust & outputs",["assistant","trust","updates","reports","tools","method"]]];
function download(name,content,type="text/plain"){const b=new Blob([content],{type});const a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function lineChart(pts,w=760,h=270){if(pts.length<2)return`<p class=muted>${T("بيانات غير كافية للرسم","Insufficient data to chart")}</p>`;
 const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),rg=(mx-mn)||1;
 const ts=pts.map(p=>Date.parse(p[0]+"T00:00:00Z")),lo=Math.min(...ts),hi=Math.max(...ts);
 const xy=pts.map((p,i)=>[64+((isFinite(ts[i])?ts[i]:lo)-lo)/((hi-lo)||1)*(w-92),h-48-((p[1]-mn)/rg)*(h-78)]);
 const d=xy.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 const grid=[0,.25,.5,.75,1].map(f=>{const y=30+f*(h-78);return `<line class=gridline x1=64 x2=${w-28} y1=${y} y2=${y}/><text class=tick x=56 y=${y+4} text-anchor=end>${EC.fmt(mx-f*rg,Math.abs(mx)>=100?0:1)}</text>`}).join("");
 const area=d+` L${xy[xy.length-1][0].toFixed(1)} ${h-48} L${xy[0][0].toFixed(1)} ${h-48} Z`;
 const mid=pts[Math.floor(pts.length/2)][0];
 return `<svg class=chart viewBox="0 0 ${w} ${h}" role=img aria-label="${T("رسم خطي","Line chart")}">${grid}
 <line class=axisline x1=64 y1=30 x2=64 y2=${h-48}/><line class=axisline x1=64 y1=${h-48} x2=${w-28} y2=${h-48}/>
 <path d="${area}" style="fill:var(--chart1)" opacity=.12/><path d="${d}" fill=none style="stroke:var(--chart1)" stroke-width=3.4 stroke-linejoin=round stroke-linecap=round/>
 <circle cx=${xy[0][0].toFixed(1)} cy=${xy[0][1].toFixed(1)} r=4 style="fill:var(--chart2)"/>
 <circle cx=${xy[xy.length-1][0].toFixed(1)} cy=${xy[xy.length-1][1].toFixed(1)} r=5 style="fill:var(--chart1)"/>
 <text class=val-label x=${xy[xy.length-1][0]-6} y=${Math.max(18,xy[xy.length-1][1]-10)} text-anchor=end>${T("آخر قيمة","Last")} ${EC.fmt(pts[pts.length-1][1],2)}</text>
 <text class=tick x=64 y=${h-28}>${esc(String(pts[0][0]).slice(0,7))}</text>
 <text class=tick x=${w/2} y=${h-28} text-anchor=middle>${esc(String(mid).slice(0,7))}</text>
 <text class=tick x=${w-28} y=${h-28} text-anchor=end>${esc(String(pts[pts.length-1][0]).slice(0,7))}</text>
 <text class=axis-title x=${w/2} y=${h-8} text-anchor=middle>${T("التاريخ","Date")}</text></svg>`}
function bars(items){const mx=Math.max(...items.map(i=>Math.abs(i[1])),1);
 return items.map(([k,v])=>`<div class="row barrow"><span class=barlabel>${esc(k)}</span>
 <span class=bartrack><span class=barfill style="width:${Math.abs(v)/mx*100}%;background:${v<0?"var(--neg)":"var(--chart2)"}"></span></span>
 <b class=barval>${EC.fmt(v,3)}</b></div>`).join("")}
function shell(){EC.lang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.title=T("بوصلة الاقتصاد — افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها","Economic Compass — Reading indicators, anticipating the future");
 $("#app").innerHTML=`
 <a class=skiplink href="#main" id=skipLink>${T("تخطَّ إلى المحتوى","Skip to content")}</a>
 <div id=storeWarn class="notice err" role=alert hidden></div>
 <header class=top><button class=ghost id=menuBtn aria-label="${T("القائمة","Menu")}" aria-expanded="false" aria-controls="side" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
 <img class=brand-logo width=48 height=48 src="assets/logo.jpg" alt="${T("شعار بوصلة الاقتصاد — لوتس وبوصلة","Economic Compass logo — lotus and compass")}">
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
  return items.length?`<h3 class="sidehead navgroup">${T(g[0],g[1])}</h3>`+items.map(n=>`<span class=navrow><button data-view="${n[0]}" class="${view===n[0]?"active":""}" ${view===n[0]?'aria-current="page"':""}>${T(n[1],n[2])}</button>${n[0]==="home"?"":`<button class=eye data-hidenav="${n[0]}" title="${T("إخفاء هذا القسم من القائمة","Hide this section")}" aria-label="${T("إخفاء","Hide")} ${T(n[1],n[2])}"></button>`}</span>`).join(""):""}).join("")}
 ${hiddenNav().length?`<p class=sidehead>${T("أقسام مخفية","Hidden sections")}</p>${NAV.filter(n=>hiddenNav().includes(n[0])).map(n=>`<button data-shownav="${n[0]}">${T("إظهار","Show")} ${T(n[1],n[2])}</button>`).join("")}
 <button id=showAllNav>${T("إظهار كل الأقسام","Show all sections")}</button>`:""}
 <p class=sidehead>${T("مساحتي (محلية بالمتصفح)","My workspace (local)")}</p>
 <button id=exportWs>${T("تصدير مساحة العمل","Export workspace")}</button>
 <label for=wsFile>${T("استيراد مساحة عمل (JSON)","Import workspace (JSON)")}</label>
 <input type=file id=wsFile accept=".json,application/json">
 <button id=clearWs>${T("مسح مساحة العمل","Clear workspace")}</button>
 <p class=muted>${T("مدخلاتك محلية وقد تزول بمسح ذاكرة المتصفح. لا تُرفع للخارج.","Inputs stay local; clearing browser storage removes them.")}</p>
 </nav><main id=main tabindex=-1></main></div>
 ${(()=>{const bn=[["home","الرئيسية","Home"],["whatif","جرّب صدمة","Shock"],["energy","الطاقة","Energy"],["reports","نزّل تقرير","Report"],["tools","أدوات","Tools"]].filter(n=>!hiddenNav().includes(n[0]));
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
 $("#wsFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;
  if(f.size>5*1024*1024){alert(T("تجاوز حد 5MB","Over 5MB"));return}
  const w=EC.parseWorkspace(await f.text());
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
  [LS+"font",LS+"lang",LS+"dark","ec-font","ec-lang","ec-dark"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
  fontScale=1;lang="ar";document.body.classList.remove("dark");shell();render()}};
 const gs=$("#globalSearch");gs.oninput=()=>{const q=gs.value.trim().toLowerCase();const box=$("#searchRes");
  if(!q){box.hidden=true;gs.setAttribute("aria-expanded","false");return}
  const hits=[...NAV.filter(n=>!hiddenNav().includes(n[0])&&(n[1]+n[2]).toLowerCase().includes(q)).map(n=>[T(n[1],n[2]),n[0]]),
   ...(hiddenNav().includes("explorer")?[]:Object.values(D.series)
     .filter(x=>(x.label_ar+" "+(x.label_en||"")+" "+x.series_id).toLowerCase().includes(q))
     .slice(0,6).map(x=>[sLabel(x),"explorer"])),
   ...(hiddenNav().includes("tools")?[]:D.additions
     .filter(a=>a.name_ar.toLowerCase().includes(q)).slice(0,6)
     .map(a=>[`A${a.id} ${a.name_ar}`+(lang==="en"?" (Arabic source)":""),"tools"]))];
  box.hidden=false;gs.setAttribute("aria-expanded","true");
  box.innerHTML=hits.length?hits.map(h=>`<button role=option aria-selected="false" data-go="${esc(h[1])}">${esc(h[0])}</button>`).join("")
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
 <div class=hero-visual><img class=hero-logo width=118 height=118 src="assets/logo.jpg" alt="${T("شعار بوصلة الاقتصاد — لوتس وبوصلة","Economic Compass logo — lotus and compass")}">
 <div class=hero-meta><span>${T("لقطة","Snapshot")} <b>${esc(D.snapshot_id)}</b></span><span>${T("تاريخ المعرفة","As of")} <b>${esc(D.as_of)}</b></span>
 <span>${T("فجوة افتراضية","Hypothetical gap")} <b>${EC.fmt(fx.gap)} ${T("مليار دولار","bn USD")}</b></span>
 <span>${T("متبقٍ افتراضي بعد تمويل 2 مليار","Hypothetical residual after 2bn")} <b>${EC.fmt(fx.residual)} ${T("مليار","bn")}</b></span></div></div></div>
 <svg class=motif-wave aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M0 18 Q37.5 9 75 18 T150 18 T225 18 T300 18 T375 18 T450 18 T525 18 T600 18" fill="none" stroke="#C99A39" stroke-width="1.6" opacity=".75"/></svg></section>
 ${summary3(T("لقطة مرخصة بتاريخ "+D.as_of,"Licensed snapshot "+D.as_of),
  T("فجوة افتراضية "+EC.fmt(fx.gap)+" مليار دولار، وبتمويل 2 مليار تبقى "+EC.fmt(fx.residual)+" مليار","Hypothetical gap "+EC.fmt(fx.gap)+", residual "+EC.fmt(fx.residual)),
  T("تعريفات P0 والبيانات الحكومية محجوبة؛ صفر توقعات معتمدة","P0 definitions blocked; zero approved forecasts"))}
 <div class=sechead><h3>${T("المنصة في أرقام","The platform in numbers")}</h3><p>${T("كل رقم من بيانات اللقطة نفسها، لا رقم مكتوب يدويًا.","Every number comes from the snapshot data itself.")}</p></div>
 <div class="grid kpis">${kpis.map((x,i)=>
 `<div class="card kpicard" data-hk="home-kpi-${i}"><span class=kpilabel>${x[1]}</span><div class=kpi>${esc(x[0])}</div><div class=muted>${x[2]}</div></div>`).join("")}</div>
 <div class=sechead><h3>${T("ابدأ من هنا — ثلاث خطوات","Start here — three steps")}</h3><p>${T("رحلة واحدة من الفهم إلى القرار، وكل خطوة شاشة كاملة.","One journey from understanding to decision; each step is a full screen.")}</p></div>
 <div class="grid journey">${journey.map((j,i)=>`<div class="card journeycard" data-hk="home-journey-${i}">
 <span class=stepnum aria-hidden="true">${(i+1).toLocaleString(lang==="ar"?"ar-EG":"en-US")}</span><h3>${j[0]}</h3><p>${j[1]}</p>
 <button data-go=${j[2]}>${j[3]}</button></div>`).join("")}</div>
 <div class=card><h3>${T("حدود النسخة وحقوق المصادر","Limits & source rights")}</h3>
 <p>${esc(D.label_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</p><p class=muted>${esc(T(D.counters.rows_note_ar,D.counters.rows_note_en))}</p>
 <p class=muted>${T("كل رقم افتراضي موسوم. لا تُعرض قيم السلاسل المحجوبة ترخيصيًا","Hypotheticals labelled; licence-blocked series show no values")} (${esc(D.counters.quality.licence_blocked)}).</p>
 <p><button data-go=updates>${T("استورد بياناتك","Import your data")}</button>
 <button data-go=reports>${T("شاهد مثال تقرير","Sample report")}</button></p></div>`};
VIEWS.ops=()=>{const picks=Object.values(D.series).filter(s=>s.latest).slice(0,6);
 return `<h2>${T("غرفة العمليات — لوحة متابعة لقطة (ليست حية)","Operations Room — snapshot board (not live)")}</h2><p class=muted>${T("اختيار: أول 6 سلاسل منشورة بترتيب اللقطة، مع شارة حداثة لكل بطاقة؛ ليست أولوية اقتصادية معتمدة.","Selection: first 6 published series in snapshot order, freshness badge per card; not an approved economic priority.")}</p>${summary3(T("أحدث قيم مرخصة متاحة","Latest licensed values"),T("مؤشرات للمتابعة لا توقعات","Monitoring, not forecasts"),T("تاريخ الإتاحة والمصدر لكل قيمة","Availability date & source per value"))}
 <div class=grid>${picks.map(s=>`<div class=card data-hk="ops-${esc(s.series_id)}"><h3>${esc(sLabel(s))}</h3><div class=kpi>${EC.fmt(s.latest.value,2)} <small>${esc(s.unit)}</small></div>
 <p><span class="tag ${s.latest.period_start>="2025"?"res":"hyp"}">${s.latest.period_start>="2025"?T("حديثة نسبيًا","relatively fresh"):T("قديمة — تحقق من الحداثة","stale — check freshness")}</span></p><p class=muted>${esc(s.latest.period_start)} | ${T("متاح","available")} ${esc(s.latest.available_date)}<br>${esc(s.source)} | ${esc(s.licence)}</p>
 <button data-series="${esc(s.series_id)}">${T("التعريف والتاريخ والمصدر","Definition & history")}</button></div>`).join("")}</div>
 <div id=opsDetail aria-live=polite></div>`};

function sectionFigure(sec){const ch=EC.sectionChart(D,sec.slug);
 const legend=ch.series.length?ch.series.map((x,i)=>
   `<span class=leg><span class="sw line" style="background:var(--chart${i%8+1})"></span>${esc(sLabel(x))} (${esc(x.unit)})</span>`).join("")
  :(ch.groups?[...new Map(ch.groups.flatMap(g=>g.values).map(v=>[lang==="ar"?(v.label_ar||v.label):(v.label_en||v.label),v.color])).entries()]
     .map(([k,c])=>`<span class=leg><span class=sw style="background:${EC.chartVar(c)}"></span>${esc(k)}</span>`).join(""):"");
 const rows=EC.chartTableRows(ch);
 return `<figure class=chartfig data-chart="${esc(sec.slug)}">
 <figcaption><b>${esc(T(ch.title_ar,ch.title_en))}</b>
 <span class=chartmeta-row><span class=chartmeta><b>${T("الوحدة","Unit")}:</b> ${esc(ch.unit)}</span>
 <span class=chartmeta><b>${T("النافذة","Window")}:</b> ${esc(ch.window)}</span>
 ${(ch.source_ar||ch.sources.length)?`<span class=chartmeta><b>${T("المصدر","Source")}:</b> ${esc(T(ch.source_ar||ch.sources.join("؛ "),ch.source_en||ch.sources.join("; ")))}</span>`:""}</span></figcaption>
 ${EC.chartSVG(ch,lang)}
 ${legend?`<div class=legend>${legend}</div>`:""}
 <p class=muted>${esc(T(ch.note_ar,ch.note_en))}</p>
 <details><summary>${T("جدول بيانات الرسم (بديل نصي)","Chart data table (text alternative)")}</summary>
 <div class=tblwrap><table class=charttable><caption>${esc(T(ch.title_ar,ch.title_en))}</caption><thead><tr><th>${T("السلسلة/البند","Series/item")}</th><th>${T("الوحدة","Unit")}</th>
 <th>${T("أول قيمة","First")}</th><th>${T("آخر قيمة","Last")}</th><th>${T("الأدنى","Min")}</th><th>${T("الأعلى","Max")}</th></tr></thead><tbody>
 ${rows.map(r=>`<tr><td>${esc(sLabel(r))}</td><td>${esc(r.unit)}</td>
  <td>${r.first?esc(r.first[0])+" = "+EC.fmt(r.first[1],3):"—"}</td>
  <td>${r.last?(r.last[0]?esc(r.last[0])+" = ":"")+EC.fmt(r.last[1],3):T("لم يُشغّل","not run")}</td>
  <td>${r.min==null?"—":EC.fmt(r.min,3)}</td><td>${r.max==null?"—":EC.fmt(r.max,3)}</td></tr>`).join("")}
 </tbody></table></div></details></figure>`}

VIEWS.sections=()=>`<h2>${T("الأقسام الأصلية الـ12 — رسم توضيحي بجانب كل قسم","The 12 original sections — a chart beside each")}</h2>
 <p class=muted>${T("كل قسم بحالته الصادقة وفجواته ورسم من بياناته المرخصة أو أرقامه الموثقة؛ المحجوب يظهر بفجوته لا برقم، والافتراضي/البحثي موسوم.","Each section with honest state, gaps, and a chart from its licensed data or documented numbers; blocked shows its gap, hypothetical/research labelled.")}</p>
 <nav class=secjump aria-label="${T("فهرس الأقسام","Section index")}">${D.sections.map((sec,i)=>`<a href="#sec-${esc(sec.slug)}">S${String(i+1).padStart(2,"0")}</a>`).join(" ")}</nav><div class=seclist>${D.sections.map((sec,i)=>`<div class="card seccard" id="sec-${esc(sec.slug)}" data-hk="section-${esc(sec.slug)}">
 <div class=seclayout><div class=sectext>
 <h3>S${String(i+1).padStart(2,"0")} — ${esc(secName(sec))}</h3>
 <span class="tag ${sec.state.includes("hypothetical")?"hyp":sec.state.includes("research")?"res":""}">${esc(sec.state)}</span>
 <p>${esc(sec.series_ok)} ${T("سلسلة مرخصة","licensed series")} | ${Number(sec.rows).toLocaleString()} ${T("صف","rows")}</p>
 ${(sec.gaps_ar||[]).map(g=>`<p class=muted>${esc(g)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</p>`).join("")}
 <button data-section="${esc(sec.slug)}">${T("افتح سلاسل القسم","Open section series")}</button>
 </div>${sectionFigure(sec)}</div></div>`).join("")}</div><div id=secDetail aria-live=polite></div>`;
function seriesDetail(sid){const s=D.series[sid];if(!s)return"";
 const st=EC.stats(s.history.map(h=>h[1]));
 return `<div class=card data-hk="series-detail"><h3>${esc(sLabel(s))}</h3><p class=muted>${esc(s.caveat_ar||"")}${lang==="en"&&s.caveat_ar?' <span class=tag>Arabic source</span>':""}</p>
 <p>${T("المصدر","Source")}: ${esc(s.source)} | ${T("الترخيص","Licence")}: ${esc(s.licence)} | ${T("الوحدة","Unit")}: ${esc(s.unit)} | ${esc(s.frequency)}</p>
 ${lineChart(s.history)}<p class=muted>${T("نافذة معروضة","Shown")} ${s.history.length}/${s.history_total} | n=${st?st.n:0} | mean=${st?EC.fmt(st.mean,2):"-"} | median=${st?EC.fmt(st.median,2):"-"} | change=${st&&st.change!=null?EC.fmt(st.change,1)+"%":"-"}</p>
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
 $("#exList").innerHTML=`<p class=muted>${list.length} ${T("سلسلة","series")}</p><div class=tblwrap><table>
 <tr><th>${T("السلسلة","Series")}</th><th>${T("أحدث قيمة","Latest")}</th><th>${T("الفترة","Period")}</th><th>${T("المصدر/الترخيص","Source/licence")}</th><th></th></tr>
 ${list.map(s=>`<tr><td>${esc(sLabel(s))}</td><td>${s.latest?EC.fmt(s.latest.value,2)+" "+esc(s.unit):"-"}</td>
 <td>${s.latest?esc(s.latest.period_start):"-"}</td><td class=muted>${esc(s.source)} | ${esc(s.licence)}</td>
 <td><button data-series="${esc(s.series_id)}">${T("افتح","Open")}</button></td></tr>`).join("")}</table></div>`;
 bindSeriesButtons($("#exList"),sid=>{let s=D.series[sid];let html=seriesDetail(sid);
  if(tr!=="raw"&&s.history.length>=2){const pts=EC.transformSeries(s.history.map(h=>[h[0],h[1]]),tr);
   html+=`<div class=card><h3>${T("بعد التحويل","Transformed")}: ${esc(tr)}</h3>${lineChart(pts)}
   ${tr==="growth"?`<p class=muted>${T("مقام صفر = فجوة محذوفة من الرسم، لا نمو 0%.","Zero denominator = omitted gap, not 0% growth.")}</p>`:""}</div>`}
  $("#exDetail").innerHTML=html;bindSeriesDownload(sid);applyCardHide()});}
function bindSeriesButtons(root,cb){root.querySelectorAll("[data-series]").forEach(b=>b.onclick=()=>cb(b.dataset.series))}
function bindSeriesDownload(sid){const s=D.series[sid];lastDetail={view,sid};
 const b=$("#dlSeries");if(b)b.onclick=()=>
 download(sid+".csv",EC.seriesCSV(s),"text/csv;charset=utf-8");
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
 <p class=muted>5M bbl/شهر × 6 أشهر × (75→95$) × (50→55 EGP) | ${EC.fmt(o.base,2)} – ${EC.fmt(o.scen,2)} ${T("مليار جنيه","EGP bn")}</p></div>
 <div class=card><h3>${T("غاز مرجعي","Gas reference")}</h3>${bars([[T("سعر","Price"),g.price],[T("صرف","FX"),g.fx],[T("تفاعل","Interaction"),g.inter],[T("إجمالي","Total"),g.delta]])}
 <p class=muted>3.5M MMBtu/شهر × 6 أشهر × (10→14$) × (50→55 EGP)</p></div></div>
 <div class=card><h3>T06 — ${T("مثال اصطناعي","Synthetic example")} ${hyp()}</h3>
 <div class=row><div><label for=t06q>${T("كمية (مليون برميل)","Quantity (M bbl)")}</label><input id=t06q type=number value=10></div>
 <div><label for=t06p>${T("سعر أساس $","Base price $")}</label><input id=t06p type=number value=80></div>
 <div><label for=t06s>${T("صدمة %","Shock %")}</label><input id=t06s type=range min=-50 max=100 value=20><span id=t06sv>20%</span></div></div>
 <div id=t06out aria-live=polite></div></div>
 <div class=card><h3>${T("سلاسل طاقة مرخصة","Licensed energy series")}</h3>
 ${Object.values(D.series).filter(s=>s.section==="energy"||s.section==="target-prices").slice(0,8).map(s=>
 `<p><button data-series="${esc(s.series_id)}">${esc(sLabel(s))}</button> ${s.latest?EC.fmt(s.latest.value,2)+" "+esc(s.unit):""}</p>`).join("")}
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
 <div class=tblwrap><table><tr><th>${T("شهر","Month")}</th><th>${T("تدفق","Flow")}</th><th>${T("تراكمي","Cumulative")}</th></tr>
 ${f.rows.map(r=>`<tr><td>${r.month}</td><td>${EC.fmt(r.flow)}</td><td>${EC.fmt(r.cum)}</td></tr>`).join("")}</table></div>
 <p class=muted>${T("توقيت مسطح افتراضي؛ تقويم المحرك المجمد يعطي ذروة 7.177 والفرق 0.163 معلن للمطابقة.","Flat timing; frozen calendar peak 7.177, difference 0.163 disclosed.")}</p></div>`};
VIEWS.forecast=()=>`<h2>${T("مختبر التوقع","Forecast Lab")} ${res()}</h2>
 <div class="notice err"><b>${T("امتناع: صفر توقعات معتمدة.","Abstention: zero approved forecasts.")}</b>
 ${T("لم تثبت تفوقية عامة على آخر قيمة؛ الدمج الديناميكي مجمد.","No general superiority over last value; dynamic blending frozen.")}</div>
 <div class=card><h3>${T("منافسة نماذج برنت — MAE (أقل أفضل)","Brent model competition — MAE")}</h3>
 <div class=tblwrap><table><tr><th>${T("النافذة","Window")}</th><th>M0</th><th>Drift</th><th>Ridge</th><th>ETS</th><th>${T("الأفضل وصفيًا","Best descriptively")}</th></tr>
 ${D.counters.model_competition.windows.map(w=>`<tr><td>${esc(T(w.label_ar,w.label_en))}</td>
 ${["M0","Drift","Ridge","ETS"].map(m=>`<td>${w.mae[m]==null?T("لم يُشغّل","not run"):EC.fmt(w.mae[m],4)}</td>`).join("")}
 <td>${esc(w.best)} ${T("(بين النماذج المشغّلة فقط)","(among models run only)")}</td></tr>`).join("")}</table></div>
 <p class=muted>${esc(T(D.counters.model_competition.source_ar,D.counters.model_competition.source_en))}</p>
 <h3>${T("معايرة النطاقات M0","M0 interval calibration")}</h3>${bars(D.counters.model_competition.calibration.flatMap(c=>[[T("اسمي ","Nominal ")+c.nominal+"%",c.nominal],[T("فعلي","Actual"),c.actual]]))}
 <p>${T("الفجوة كبيرة، لذا يبقى حجب الاعتماد صحيحًا. MAE ليس نسبة دقة.","Gap is large; withholding approval is correct. MAE is not accuracy %.")}</p></div>
 <div class=card><h3>${T("مختبر تعلم آلي شغال الآن في متصفحك","Live in-browser ML lab")} ${res()}</h3>
 <p class=muted>${T("اختبار مشي-للأمام حقيقي على سلسلة مرخصة: كل خطوة تدرب على الماضي فقط. النتيجة بحثية وصفية ولا تُعتمد توقعًا.","Real walk-forward backtest on a licensed series; descriptive research only, never an approved forecast.")}</p>
 <div class=row><div><label for=mlSeries>${T("السلسلة","Series")}</label><select id=mlSeries>
 ${Object.values(D.series).filter(x=>x.history.length>=80).map(x=>`<option value="${esc(x.series_id)}">${esc(sLabel(x))} (${x.history.length})</option>`).join("")}</select></div>
 <div><button id=mlRun class=gold>${T("شغّل النماذج","Run models")}</button></div></div>
 <div id=mlOut aria-live=polite></div>
 <p class=muted>${T("النماذج: آخر قيمة M0، انجراف، متوسط متحرك، Holt مخمد، انحدار Ridge بثلاث فترات إبطاء — كلها محسوبة محليًا بلا خادم. نسخة Python المكافئة قابلة للتنزيل من الأسفل.","M0, drift, MA3, damped Holt, Ridge lag-3 — computed locally. Equivalent Python below.")}</p>
 <p><a class=btn href="python/economic_compass.py" download>Python: economic_compass.py</a>
 <a class=btn href="python/test_economic_compass.py" download>Python tests</a>
 <a class=btn href="python/README-AR.md" download>${T("شرح Python","Python guide")}</a></p></div>`;
VIEWS.whatif=()=>{const s=state.scenario||{oilShock:20,fxShock:10,fin:2,finMonth:5,gasShock:40};
 const dflt=EC.whatif({oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5});
 return `<h2>${T("ماذا لو — جرّب أزمة طاقة","What-if — Energy Crisis")} ${hyp()}</h2>
 <div class=card><p class=notice>${T("خط الأساس الافتراضي ليس المرجع: نفط +20% (المرجع +26.667% أي 75←95$) وغاز +40% وصرف +10% وتمويل 2 مليار شهر 5، ففاتورة الطاقة","Default baseline is not the reference: oil +20% (reference +26.667%, 75→95$), gas +40%, FX +10%, financing 2bn month 5, so the energy bill is")} ${EC.fmt(dflt.billUSD)} ${T("مليار $ (أقل من المرجعية 3.144)، والفجوة","$bn (below the 3.144 reference), gap")} ${EC.fmt(dflt.fx.gap)} ${T("والمتبقي","and residual")} ${EC.fmt(dflt.fx.residual)} ${T("مليار $ — لا المتبقي المرجعي 0.744 الذي يعود فقط عند صدمات المرجع.","$bn — not the 0.744 reference residual, which returns only at reference shocks.")}</p>
 <div class=row>
 ${[["oilShock",T("صدمة نفط %","Oil shock %"),-50,100],["gasShock",T("صدمة غاز %","Gas shock %"),-50,120],
 ["fxShock",T("صدمة صرف %","FX shock %"),-30,60],["fin",T("تمويل مليار $","Financing $bn"),0,5],
 ["finMonth",T("شهر وصول التمويل","Financing month"),1,6]].map(x=>`<div><label for=w_${x[0]}>${x[1]}: <b id=v_${x[0]}>${esc(s[x[0]])}</b></label>
 <input type=range id=w_${x[0]} min=${x[2]} max=${x[3]} step=${x[0]==="fin"?0.1:1} value="${esc(s[x[0]])}"></div>`).join("")}</div>
 <div id=wOut aria-live=polite></div>
 <p><button id=wSave>${T("احفظ السيناريو","Save scenario")}</button> <button id=wReset>${T("إعادة ضبط","Reset")}</button>
 <button id=wMemo class=gold>${T("نزّل مذكرة قرار","Download decision memo")}</button></p>
 <div id=wSaved aria-live=polite></div></div>`};
function whatifCalc(){const inp={};["oilShock","gasShock","fxShock","fin","finMonth"].forEach(k=>{
 inp[k]=Number($("#w_"+k).value);$("#v_"+k).textContent=inp[k]});
 const r=EC.whatif(inp);state.scenario=r.s;save();const{oil,gas,fx}=r;
 $("#wOut").innerHTML=`<div class=grid data-nohide="1">
 ${[[EC.fmt(oil.delta,2),T("عبء نفط إضافي مليار ج","extra oil EGP bn")],[EC.fmt(gas.delta,2),T("عبء غاز إضافي","extra gas")],
 [EC.fmt(r.billUSD),T("فاتورة طاقة السيناريو مليار $","scenario energy bill $bn")],
 [EC.fmt(fx.gap),T("فجوة قبل التمويل مليار $","gap before financing $bn")],[EC.fmt(fx.residual),T("فجوة متبقية","residual gap")],
 [EC.fmt(fx.peak),T("ذروة قبل التدخل شهر ","peak before, month ")+fx.peakMonth]].map(x=>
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
 ${ev.length?ev.map((e,i)=>`<tr><td>${esc(e.date)}</td><td>${esc(lang==="en"?({"فحص مصدر مرخص (مثال افتراضي)":"Licensed-source check (hypothetical example)","نهاية فترة شهرية (مثال)":"Monthly period end (example)","موعد نشر (مثال افتراضي غير مؤكد)":"Release date (unconfirmed hypothetical example)"}[e.title]||e.title):e.title)}${lang==="en"&&/[\u0600-\u06FF]/.test(e.title)&&!({"فحص مصدر مرخص (مثال افتراضي)":1,"نهاية فترة شهرية (مثال)":1,"موعد نشر (مثال افتراضي غير مؤكد)":1}[e.title])?' <span class=tag>Arabic source</span>':""}</td><td>${esc(e.kind)}</td>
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
 <div class=row><div><label for=tmAsof>as-of</label><input id=tmAsof type=date value="${D.as_of}"></div>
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
 if(q.includes("توقع")||q.includes("forecast"))return `${T("صفر توقعات معتمدة؛ M0 الأفضل كامل التاريخ MAE","Zero approved forecasts; M0 best full-history MAE")} ${EC.fmt(mc.windows[0].mae.M0,4)}${T("، وتغطية","; nominal")} ${cal.nominal}% ${T("الاسمية فعليًا","coverage actually")} ${EC.fmt(cal.actual,2)}%.`;
 if(q.includes("برنت")||q.includes("brent")||q.includes("نموذج")||q.includes("model"))
  return mc.windows.map(w=>`${T(w.label_ar,w.label_en)}: ${w.best} MAE ${EC.fmt(w.mae[w.best],4)} ${T("(بين المشغّلة فقط؛ n/أفق غير منشورين في اللقطة)","(among run only; n/horizon not in snapshot)")}`).join(" | ")
   +" — "+T("وصفي، لا اعتماد.","descriptive, no adoption.");
 const hit=Object.values(D.series).find(s=>(s.label_ar+" "+(s.label_en||"")).toLowerCase().includes(q));
 if(hit&&hit.latest)return `${sLabel(hit)}: ${EC.fmt(hit.latest.value,2)} ${hit.unit} (${hit.latest.period_start}) — ${hit.source} | ${hit.licence}`;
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
 ${EC.aggregateSources(D.sources).map(s=>`<tr><td>${esc(s.source)}</td><td>${esc(s.licence)}</td><td>${s.series_count}</td><td class=muted>${esc((s.attribution_required||[]).join("؛ "))}</td></tr>`).join("")}</table></div>
 <p class=muted>${esc(T(D.counters.quality.source_ar,D.counters.quality.source_en))}.
 ${esc(T(D.counters.rows_note_ar,D.counters.rows_note_en))}.
 ${T("بوابة ترخيص fail-closed: غير المحسوم لا يُعرض ولا يُرفق. متوسط الجودة ليس احتمال صحة.","Fail-closed licence gate: unresolved licences are neither shown nor attached. Average quality is not a probability of correctness.")}</p></div>`;
VIEWS.updates=()=>`<h2>${T("مركز التحديث والاستيراد المحلي","Updates & Local Import")}</h2>
 <div class=card><h3>${T("حالة اللقطة","Snapshot state")}</h3>
 <p>${T("لقطة","Snapshot")} ${esc(D.snapshot_id)} | ${esc(D.as_of)} | ${D.counters.rows.toLocaleString()} ${T("صف","rows")} ·
 ${T("المجدول الخادمي مغلق افتراضيًا ومصادر مفوضة مفعلة: 0 (قرار مقصود بالنسخة البحثية)","Scheduler off by default, 0 delegated sources")}</p>
 <p class=muted>${T("فحص اللقطة يعيد قراءة نفس الملف المنشور data/data.json فقط؛ يثبت هوية النسخة المنشورة الحالية ولا يستطيع إثبات أنها الأحدث على أي خادم آخر (لا فهرس خارجي).","Snapshot check re-reads the same published data/data.json only; it proves the current published file's identity and cannot prove it is the newest anywhere else (no external index).")}</p>
 <p><button id=checkSnap>${T("تحقق من هوية الملف المنشور الحالي","Check current published file identity")}</button> <span id=snapOut aria-live=polite></span></p></div>
 <div class=card><h3>${T("استيراد CSV/JSON محلي","Local CSV/JSON import")}</h3>
 <p class=muted>${T("الأعمدة: series_id, period_start, value, unit. حد 5MB. لا يُرفع ملفك للخارج، ولا تُنفذ صيغ/ماكرو. المفقود لا يصبح صفرًا. التاريخ تقويمي صارم YYYY-MM-DD (2026-99-99 وزوائد بعد التاريخ مرفوضة)، والقيمة عشرية فقط (hex مثل 0x10 مرفوض؛ أرقام عربية وفاصلة عشرية ٫ مقبولة وتُحوّل لنقطة).","Columns series_id,period_start,value,unit. 5MB max, never uploaded. Strict calendar date YYYY-MM-DD (2026-99-99 and trailing junk rejected); decimal values only (hex like 0x10 rejected; Arabic digits and ٫ decimal separator accepted and converted).")}</p>
 <p><button id=tplBtn>${T("تنزيل قالب","Template")}</button> <button id=sampleBtn>${T("ملف مثال","Sample")}</button></p>
 <label for=impFile>${T("اختر ملف CSV/JSON","Choose a CSV/JSON file")}</label><input type=file id=impFile accept=".csv,.json,.txt">
 <label for=impText>${T("أو الصق جدول CSV","Or paste CSV")}</label><textarea id=impText rows=5 style="width:100%">series_id,period_start,value,unit
demo_series,2026-11-01,90.2,$/bbl</textarea>
 <p><button id=impPreview>${T("معاينة وتحقق","Preview & validate")}</button></p><div id=impOut aria-live=polite></div>
 <div id=verList aria-live=polite></div><div id=curImp aria-live=polite></div></div>`;
VIEWS.reports=()=>{const fx=EC.fxRef(2,5);
 return `<h2>${T("استوديو التقارير والتنزيل","Reports & Downloads")} ${hyp()}</h2><div class=card>
 <p>${T("مذكرة قرار من صفحة واحدة: فجوة","One-page memo: gap")} ${EC.fmt(fx.gap)} – ${T("متبقٍ","residual")} <b>${EC.fmt(fx.residual)}</b> ${T("مليار $ بعد تمويل 2 مليار (افتراضي)","$bn after 2bn financing (hypothetical)")} | ${T("ذروة","peak")} ${EC.fmt(fx.peak)}. ${esc(T(EC.PEAK_NOTE_AR,EC.PEAK_NOTE_EN))}</p>
 <p class=muted>${T("كل مخرج يحمل تاريخ المعرفة وهوية اللقطة والوحدات والمصدر ووسم المحاكاة، ويمر ببوابة تطابق القيمة المرئية قبل التنزيل.","Every output carries snapshot identity and passes visible-value parity gate.")}</p>
 <p>${["html","md","csv","json","svg","png","txt"].map(f=>`<button data-report="${f}">${f.toUpperCase()}</button>`).join(" ")}
 <button id=printBtn>${T("طباعة / PDF","Print / PDF")}</button>
 <a class=btn href="data/licensed-history-embedded.csv" download>${T("بيانات مرخصة CSV","Licensed CSV")}</a>
 <a class=btn href="data/data.json" download>data.json</a></p>
 <div id=repOut aria-live=polite></div>
 <h3>${T("عناصر أضفتها للتقرير","Your report items")}</h3><ul>${(state.reportItems||[]).map((x,i)=>
 `<li>${esc(x)} <button data-delitem="${i}">${T("حذف","Delete")}</button></li>`).join("")||"<li class=muted>—</li>"}</ul>
 <p class=muted>${T("قيود صريحة بالوضع الثابت: DOCX/PPTX/XLSX/Parquet/SDMX تحتاج الوضع المتصل؛ لا يُدّعى ربط Power BI مباشر دون اتصال ناجح.","Static limits: DOCX/PPTX/XLSX/Parquet/SDMX need connected mode.")}</p></div>`};
function memoText(){const fx=EC.fxRef(2,5);
 if(lang==="en")return{fx,text:
`Economic Compass — Decision Memo (hypothetical)\nDecision Compass Team | Reading indicators, anticipating the future\nSnapshot ${D.snapshot_id} | As of ${D.as_of}\nGap before financing: ${EC.fmt(fx.gap)} USD bn\nFinancing: ${EC.fmt(fx.fin)} USD bn\nResidual gap: ${EC.fmt(fx.residual)} USD bn\nPeak need before intervention: ${EC.fmt(fx.peak)} USD bn (month ${fx.peakMonth})\n${EC.PEAK_NOTE_EN}\nCost of inaction: gap stays ${EC.fmt(fx.gap)} USD bn with peak ${EC.fmt(fx.peak)}. Deferring financing 1/3/6 months leaves the pre-arrival peak unreduced.\nZero approved forecasts. Hypothetical figures, not actual government data.`};
 return{fx,text:
`بوصلة الاقتصاد — مذكرة قرار (افتراضي)\nفريق بوصلة القرار | افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها\nلقطة ${D.snapshot_id} | تاريخ المعرفة ${D.as_of}\nالفجوة قبل التمويل: ${EC.fmt(fx.gap)} مليار دولار\nالتمويل: ${EC.fmt(fx.fin)} مليار دولار\nالفجوة المتبقية: ${EC.fmt(fx.residual)} مليار دولار\nذروة الاحتياج قبل التدخل: ${EC.fmt(fx.peak)} مليار دولار (شهر ${fx.peakMonth})\n${EC.PEAK_NOTE_AR}\nتكلفة عدم التدخل: بقاء فجوة ${EC.fmt(fx.gap)} مليار دولار وذروة ${EC.fmt(fx.peak)}. تأجيل التمويل 1/3/6 أشهر يبقي الذروة قبل الوصول دون خفض.\nصفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية.`}}
VIEWS.tools=()=>`<h2>${T("الإضافات الـ58 والأدوات","58 Additions & Tools")}</h2>
 <p class=muted>${D.counters.tools.computed_examples} ${T("مثالًا محسوبًا فعليًا","actually computed examples")} | ${D.counters.tools.programmed_abstentions} ${T("امتناعات مبرمجة","programmed abstentions")} | ${D.counters.tools.explanation_status} ${T("شرح/حالة فقط (ليست أمثلة مشغّلة)","explanation/status only (not worked examples)")} ${T("من","of")} ${D.counters.tools.additions}. ${T("لا تُجمع القوائم المتداخلة كمميزات مستقلة.","Overlapping lists are not summed as independent features.")}</p>
 <div class=row><div><label for=toolQ>${T("بحث","Search")}</label><input id=toolQ></div>
 <div><label for=toolCls>${T("تصنيف","Class")}</label><select id=toolCls><option value="">${T("الكل","All")}</option>
 ${[...new Set(D.additions.map(a=>a.classification))].map(c=>`<option>${esc(c)}</option>`).join("")}</select></div></div>
 <div id=toolList aria-live=polite></div><div id=toolDetail aria-live=polite></div>`;
const GATED=[10,16,26,33,42,43,44];
const COMPUTED=[1,4,5,8,20,24,31,36,49,50,51,58];
function renderTools(){const q=($("#toolQ").value||"").trim(),cls=$("#toolCls").value;
 const list=D.additions.filter(a=>(!q||a.name_ar.includes(q))&&(!cls||a.classification===cls));
 $("#toolList").innerHTML=`<p class=muted>${list.length}/58</p><div class=grid>${list.map(a=>
 `<div class=card data-hk="tool-${a.id}"><h3>A${String(a.id).padStart(2,"0")} — ${esc(a.name_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</h3>
 <span class=tag>${esc(a.layer)}</span><span class=tag>${esc(a.classification)}</span>
 ${GATED.includes(a.id)?`<span class="tag block">${T("امتناع مبرمج","Programmed abstention")}</span>`
  :COMPUTED.includes(a.id)?`<span class="tag res">${T("مثال محسوب","Computed example")}</span>`
  :`<span class=tag>${T("شرح/حالة فقط","Explanation/status only")}</span>`}
 <p class=muted>${esc(a.status_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</p>
 <button data-tool="${a.id}">${COMPUTED.includes(a.id)?T("شغّل المثال المحسوب","Run computed example"):T("افتح الشرح/الحالة","Open explanation/status")}</button></div>`).join("")}</div>`;
 document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>runTool(+b.dataset.tool));applyCardHide();}
function runTool(id){const a=D.additions.find(x=>x.id===id);lastToolId=id;let out;
 if(GATED.includes(id))out=`<div class="notice err"><b>${T("امتناع مبرمج","Abstention")}:</b> ${esc(a.rationale_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</div>`;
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
   :`<div class=notice><b>${T("شرح/حالة فقط — ليس مثالًا مشغّلًا","Explanation/status only — not a worked example")}:</b> ${esc(a.rationale_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</div>`}
 $("#toolDetail").innerHTML=`<div class=card data-hk="tool-detail-${id}"><h3>A${id} — ${esc(a.name_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</h3>
 <p>${esc(a.rationale_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""}</p><p class=muted>${T("الحالة","Status")}: ${esc(a.status_ar)}${lang==="en"?' <span class=tag>Arabic source</span>':""} | ${esc(a.layer)} | ${esc(a.classification)}</p>${out}</div>`;
 const reduced=typeof matchMedia!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 $("#toolDetail").scrollIntoView({behavior:reduced?"auto":"smooth"});}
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
 <li>${T("8 تعريفات P0 ومالكون محجوبون؛ لا بيانات حكومية فعلية؛ لا اعتماد تشغيلي.","8 P0 definitions blocked.")}</li>
 <li>${T("بيانات مرخصة/افتراضية موسومة فقط؛ 6 سلاسل محجوبة ترخيصيًا بلا قيم.","Licensed/hypothetical only.")}</li>
 <li>${T("الوضع الثابت محلي بالمتصفح؛ الوضع المتصل (FastAPI/أدوار خادمية) غير مفعّل هنا.","Static local mode only.")}</li></ul>
 <h3>${T("مقارنة مع المنصات العالمية لنفس الهدف","Benchmark vs global platforms")}</h3>
 <div class=tblwrap><table><tr><th>${T("المنصة","Platform")}</th><th>${T("قوتها","Strength")}</th><th>${T("فجوتنا وحالتها","Our gap & status")}</th></tr>
 ${[["FRED / ALFRED",T("سلاسل ضخمة ونسخ تاريخية كما نُشرت","Huge series, vintages as published"),T("عندنا آلة زمن وتحويلات؛ لا API عام ولا تحديث حي ثابتًا","Time machine + transforms; no public API/live update")],
 ["DBnomics",T("مزودون رسميون بواجهة واحدة","Many official providers, one API"),T("33 سلسلة مرخصة؛ استيراد محلي يعوّض جزئيًا","33 licensed series; local import partly compensates")],
 ["IMF / World Bank / OECD",T("تغطية دولية وSDMX وتوقعات رسمية","Global coverage, SDMX, official forecasts"),T("صفر توقعات معتمدة بقرار موثق؛ لا SDMX ثابتًا","Zero approved forecasts by documented decision; no SDMX")],
 ["Our World in Data",T("رسم بمصدر واستشهاد ورابط حالة وتضمين","Chart source/citation/state link/embed"),T("رسوم بمصدر وجدول بديل ونسخ رابط واستشهاد؛ لا تضمين/خريطة","Source+table+copy link/citation; no embed/map")],
 ["Bloomberg / EIA",T("لحظي وأخبار وتنبيهات وطاقة عميقة","Real-time, news, alerts, deep energy"),T("تقويم وتنبيه محلي وسيناريو افتراضي موسوم؛ لا لحظي","Local calendar/alerts, labelled scenarios; not real-time")]]
 .map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</table></div>
 <p class=muted>${T("قوتنا: عربي أولًا، امتناع مبرمج، افتراضي موسوم، بوابة تطابق، سلسلة قرار محلية كاملة، خصوصية بلا حساب.","Our edge: Arabic-first, programmed abstention, labelled hypotheticals, parity gate, full local decision chain, no-account privacy.")}</p>
 <p><button id=copyCite class=gold>${T("نسخ استشهاد باللقطة","Copy snapshot citation")}</button></p>
 <h3>${T("الإنجازات والعدّادات","Achievements & counters")}</h3><p>${T("بنود تنفيذ","Execution items")}: <b>118</b> · ${T("إضافات","Additions")}: <b>58</b> · ${T("أقسام","Sections")}: <b>12</b> · ${T("سلاسل مرخصة","Licensed series")}: <b>33</b> · ${T("توقعات معتمدة","Approved forecasts")}: <b>0</b></p><h3>${T("فهرس الشاشات الـ22","22 screens index")}</h3>
 <p>${NAV.filter(n=>!hiddenNav().includes(n[0])).map(n=>`<button data-go="${n[0]}">${T(n[1],n[2])}</button>`).join(" ")}</p>
 <p class=muted>V18.2.1 | ${D.counters.tests_v1821}/${D.counters.tests_v1821} ${T("اختبارًا في النسخة الأصلية","tests in source version")} | ${T("اختبارات هذه النسخة تغطي T01 (قيم مذكرة) وT02 وT03 وT04 وT06 حسابيًا؛ T05 رحلة متصفح كاملة تحتاج تحققًا على الجهاز/المتصفح الفعلي.","Static tests cover T01/T02/T03/T04/T06 arithmetically; T05 full browser journey needs a real device/browser.")}</p></div>`;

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
  <p style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:.8rem 0 0">${prevBtn}${nextBtn}</p>
 </section>`}
function render(){document.body.classList.toggle("has-bottomnav",!!document.querySelector(".bottomnav"));
 const cur=NAV.find(n=>n[0]===view)||NAV[0];
 $("#main").innerHTML=`<nav class=crumb noprint aria-label="${T("مسار التنقل","Breadcrumb")}"><span>${T("بوصلة الاقتصاد","Economic Compass")}</span><span aria-hidden="true">${T("‹","›")}</span><b aria-current="page">${T(cur[1],cur[2])}</b><span class=crumbmeta>${T("لقطة","Snapshot")} ${esc(D.snapshot_id)} | ${esc(D.as_of)}</span><button id=copyLink class=ghost>${T("نسخ رابط الشاشة","Copy screen link")}</button></nav>`+introStrip()+(VIEWS[view]||VIEWS.home)();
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
 if(view==="ops")bindSeriesButtons($("#main"),sid=>{$("#opsDetail").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide()});
 if(view==="sections")document.querySelectorAll("[data-section]").forEach(b=>b.onclick=()=>{
  const list=Object.values(D.series).filter(s=>s.section===b.dataset.section);
  $("#secDetail").innerHTML=list.length?list.map(s=>`<p><button data-series="${esc(s.series_id)}">${esc(sLabel(s))}</button> ${s.latest?EC.fmt(s.latest.value,2)+" "+esc(s.unit):""}</p>`).join("")+`<div id=secOne></div>`
   :`<div class=notice>${T("لا سلاسل مرخصة معروضة في هذا القسم — الفجوة معلنة أعلاه.","No licensed series shown; gap disclosed above.")}</div>`;
  bindSeriesButtons($("#secDetail"),sid=>{$("#secOne").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide()});});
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
    ${EC.chartSVG(ch,lang)}
    <div class=legend><span class=leg><span class=sw style="background:var(--chart1)"></span>${esc(sLabel(a))}</span>
    <span class=leg><span class=sw style="background:var(--chart2)"></span>${esc(sLabel(b))}</span></div>`)};
  $("#cmpBtn").onclick=run;run();
  $("#cmpCsv").onclick=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   const r=EC.commonRebase(a.history,b.history);
   if(r.common.length<2){alert(T("لا فترة مشتركة كافية","Insufficient common period"));return}
   download("compare-index.csv",EC.compareCSV(a,b,r),"text/csv;charset=utf-8")};}
 if(view==="energy"){const upd=()=>{const qRaw=$("#t06q").value.trim(),pRaw=$("#t06p").value.trim(),
   q=Number(qRaw),p=Number(pRaw),sh=Number($("#t06s").value);
   $("#t06sv").textContent=sh+"%";
   if(qRaw===""||pRaw===""||!isFinite(q)||!isFinite(p)||q<0||p<0||!isFinite(sh)||sh<=-100){
    $("#t06out").innerHTML=`<div class="notice err">${T("مدخلات غير صالحة: الكمية والسعر رقميان غير سالبين، والصدمة أكبر من −100%. الفارغ لا يصبح صفرًا.","Invalid: quantity and price must be non-negative numbers, shock above −100%. Blank is not zero.")}</div>`;return}
   const p2=p*(1+sh/100);
   $("#t06out").innerHTML=`<p>${T("سعر بعد الصدمة","Price after shock")} <b>${EC.fmt(p2,2)}$</b> | ${T("فاتورة","Bill")} ${EC.fmt(q*p,0)} – <b>${EC.fmt(q*p2,0)}</b> ${T("مليون $","M$")} | Δ <b>${EC.fmt(q*p2-q*p,0)}</b></p>`};
  ["t06q","t06p","t06s"].forEach(id=>$("#"+id).oninput=upd);upd();
  bindSeriesButtons($("#main"),sid=>{$("#enDetail").innerHTML=seriesDetail(sid);bindSeriesDownload(sid);applyCardHide()});}
 if(view==="whatif"){const upd=()=>whatifCalc();
  ["oilShock","gasShock","fxShock","fin","finMonth"].forEach(k=>$("#w_"+k).oninput=upd);upd();
  $("#wReset").onclick=()=>{state.scenario={oilShock:20,fxShock:10,fin:2,finMonth:5,gasShock:40};save();render()};
  $("#wSave").onclick=()=>{state.savedScenarios=[...(state.savedScenarios||[]),{...state.scenario,at:new Date().toISOString()}];save();showSaved()};
  const showSaved=()=>{$("#wSaved").innerHTML=(state.savedScenarios||[]).map((s,i)=>
   `<p class=muted>#${i+1} ${T("نفط","oil")} ${esc(s.oilShock)}% ${T("غاز","gas")} ${esc(s.gasShock)}% ${T("صرف","FX")} ${esc(s.fxShock)}% ${T("تمويل","fin")} ${esc(s.fin)} ${T("شهر","month")} ${esc(s.finMonth)}
   <button data-loadscen="${i}">${T("تطبيق","Apply")}</button> <button data-delscen="${i}">${T("حذف","Delete")}</button></p>`).join("");
   document.querySelectorAll("[data-loadscen]").forEach(b=>b.onclick=()=>{
    state.scenario={...state.savedScenarios[+b.dataset.loadscen]};delete state.scenario.at;save();render()});
   document.querySelectorAll("[data-delscen]").forEach(b=>b.onclick=()=>{
    state.savedScenarios.splice(+b.dataset.delscen,1);save();showSaved()})};
  showSaved();
  $("#wMemo").onclick=()=>{const r=whatifCalc();const txt=memoText().text+(lang==="en"
   ?`\nYour scenario: oil ${r.s.oilShock}% gas ${r.s.gasShock}% FX ${r.s.fxShock}% financing ${r.s.fin} month ${r.s.finMonth}\nScenario residual gap: ${EC.fmt(r.fx.residual)} USD bn\nScenario peak: ${EC.fmt(r.fx.peak)} USD bn (month ${r.fx.peakMonth}). ${EC.PEAK_NOTE_EN}`
   :`\nسيناريوك: نفط ${r.s.oilShock}% غاز ${r.s.gasShock}% صرف ${r.s.fxShock}% تمويل ${r.s.fin} شهر ${r.s.finMonth}\nفجوة متبقية بسيناريوك: ${EC.fmt(r.fx.residual)} مليار دولار\nذروة سيناريوك: ${EC.fmt(r.fx.peak)} مليار دولار (شهر ${r.fx.peakMonth}). ${EC.PEAK_NOTE_AR}`);
   const v=EC.verifyMemo(txt,r.fx.residual,["residual","متبقية","المتبقي"]);if(!v.ok){alert(v.reason);return}
   download("decision-memo.txt",txt)};}
 if(view==="chain")document.querySelectorAll("[data-chain]").forEach(b=>b.onclick=()=>{
  $("#chainOut").textContent=b.dataset.chain+" — "+T("دليل مضاد: لا مقدار سببي بلا نموذج وبيانات مؤيدين.","No causal magnitude without model/data.")});
 if(view==="decision"){renderAlts();
  $("#altAdd").onclick=()=>{alts.push({name:"بديل جديد",amount:1,month:3,cost:null});state.alts=alts;save();renderAlts()};
  $("#altRank").onclick=()=>{if(!alts.length||alts.some(a=>!isFinite(a.amount)||!isFinite(a.month)||a.amount<0||!Number.isInteger(a.month)||a.month<1||a.month>12||(a.cost!=null&&(!isFinite(a.cost)||a.cost<0)))){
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
    if(h.length)n++;return h.length?`<tr><td>${esc(sLabel(s))}</td><td>${EC.fmt(h[h.length-1][1],2)} ${esc(s.unit)}</td><td>${esc(h[h.length-1][0])}</td></tr>`:""}).join("");
   $("#tmSeries").innerHTML=`<p class=muted>${n} ${T("سلسلة متاحة حتى","series available by")} ${esc(d)} ${T("— ضمن النوافذ المعروضة المقتطعة، تاريخ قديم قد يبدو فارغًا رغم وجوده في CSV الكامل","— within truncated shown windows; an old date may look empty though present in full CSV")}</p><div class=tblwrap><table>${rows}</table></div>`};}
 if(view==="assistant"){const ask=q=>{$("#asOut").innerHTML=`<div class=notice>${esc(answer(q))}</div>`};
  $("#asBtn").onclick=()=>ask($("#asQ").value);
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{$("#asQ").value=b.dataset.q;ask(b.dataset.q)});}
 if(view==="updates"){bindUpdates()}
 if(view==="reports"){document.querySelectorAll("[data-report]").forEach(b=>b.onclick=()=>makeReport(b.dataset.report));
  document.querySelectorAll("[data-delitem]").forEach(b=>b.onclick=()=>{
   state.reportItems=(state.reportItems||[]).filter((_,i)=>i!==+b.dataset.delitem);save();render()});
  $("#printBtn").onclick=()=>window.print();}
 if(view==="forecast"){const runML=()=>{const s=EC.allSeries(D,state)[$("#mlSeries").value];
   const vals=s.history.map(h=>h[1]).filter(isFinite);
   const t0=performance.now();const res2=EC.mlBacktestAvail(s.history,40);const ms=Math.round(performance.now()-t0);
   $("#mlOut").innerHTML=`<div class=tblwrap><table><tr><th>${T("النموذج","Model")}</th><th>n</th><th>MAE</th></tr>
   ${res2.map(r=>`<tr><td>${esc(r.model)}</td><td>${r.n}</td><td>${r.mae==null?"-":EC.fmt(r.mae,4)}</td></tr>`).join("")}</table></div>
   <p class=muted>${esc(sLabel(s))} | ${T("نافذة معروضة","shown window")} ${vals.length}/${s.history_total} | ${esc(s.history[0][0])} – ${esc(s.history[s.history.length-1][0])} | ${T("أصل التوقع = بداية فترة الهدف: تدريب فقط على available_date < period_start للهدف، بلا نسخ مكررة، وإبطاءات تقويمية متتالية أو تُستبعد الخطوة","origin = target period_start: train only on available_date < target period_start, vintages deduped as-known, calendar-consecutive lags or the step is excluded")} | ${T("خطوات مستبعدة","excluded steps")} ${res2.excludedSteps??0} | ${T("أفق فعلي وسيط","median effective horizon")} ${res2.horizonSteps??"-"} ${T("خطوة (ليس خطوة واحدة بالضرورة؛ الإتاحة تؤخر آخر معروف)","steps (not necessarily 1-step; availability delays last known)")} | ${T("نوافذ تدريب مختلفة: Ridge آخر 120، Drift/Holt كامل المتاح، MA3 ثلاث نقاط؛ Ridge λ=1 على فروق غير موحّدة المقياس","training windows differ: Ridge last 120, Drift/Holt full run, MA3 3 points; Ridge λ=1 on unstandardised differences")} | ${ms}ms | ${res2.degenerate?T("سلسلة شبه صفرية/منحلّة: امتناع عن تسمية فائز","Near-zero/degenerate series: abstaining from naming a winner"):(res2.length>1&&Math.abs(res2[0].mae-res2[1].mae)<=1e-12?T("تعادل في MAE — لا فائز","MAE tie — no winner"):T("الأفضل وصفيًا هنا:","Best descriptively:")+" <b>"+esc(res2[0].model)+"</b>")} — ${T("لا اعتماد ولا تبديل تلقائي","no adoption, no auto-switching")}</p>
   ${lineChart(s.history.slice(-120))}`};
  $("#mlRun").onclick=runML;runML();}
 if(view==="tools"){["toolQ","toolCls"].forEach(id=>$("#"+id).oninput=renderTools);renderTools()}
 document.querySelectorAll("th").forEach(th=>th.setAttribute("scope","col"));
 document.querySelectorAll(".tblwrap,.chartfig").forEach(el=>{el.tabIndex=0;el.setAttribute("role","region")});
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
   <div class=tblwrap><table>${rows.slice(0,20).map(r=>`<tr><td>${esc(r.series_id)}</td><td>${esc(r.period_start)}</td><td>${esc(r.value)}</td><td>${esc(r.unit)}</td></tr>`).join("")}</table></div>
   ${rows.length&&!errors.length?`<p><button id=impApply class=gold>${T("طبّق في مساحتي (نسخة شخصية)","Apply in my workspace")}</button></p>`:""}`;
  const ap=$("#impApply");if(ap)ap.onclick=()=>{state.versions=[...(state.versions||[]),
   {rows:rows.length,data:rows,at:new Date().toISOString()}].slice(-3);state.currentImport=state.versions[state.versions.length-1];save();
   $("#impOut").innerHTML+=`<div class="notice okn">${T("طُبّق محليًا. إعادة استيراد نفس الملف لا تكرر التنبيهات.","Applied locally.")}</div>`;versions()};};}
function makeReport(fmt){const{fx,text}=memoText();const name=`economy-compass-memo-${D.as_of}-${D.snapshot_id}-${lang}`;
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
  const v=EC.verifyMemo("Residual "+EC.fmt(fx.residual),fx.residual,"Residual");if(!v.ok){alert(v.reason);return}
  c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click()});return}
 const content=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,memo:text,lang,
  items:state.reportItems||[]});
 const v=[[fx.gap,["gap","فجوة"]],[fx.residual,["residual","متبقية"]],[fx.peak,["peak","ذروة"]]].map(([x,lb])=>EC.verifyMemo(content,x,lb)).find(x=>!x.ok)||{ok:true};
 if(!v.ok){$("#repOut").innerHTML=`<div class="notice err">${T("رُفض التنزيل: ","Download refused: ")}${esc(v.reason)}</div>`;return}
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
  if(false){
   if(v!=="home"&&hiddenNav().includes(v)){view="home";location.hash="home";shell();render();return}
   view=v;shell();render()}});}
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
  out[r.series_id].history.push([r.period_start,r.value,r.period_start]);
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
EC.scenarioResult=st=>EC.whatif((st&&st.scenario)||{oilShock:20,gasShock:40,fxShock:10,fin:2,finMonth:5});
EC.memoFor=(r,lang,D,items)=>{const fx=r.fx,ref=EC.fxRef(2,5);
 const head=lang==="en"
  ?`Economic Compass — Decision Memo (your scenario, hypothetical)\nDecision Compass Team | Understand the present, test the future, compare decisions before acting\nSnapshot ${D.snapshot_id} | As of ${D.as_of}\nScenario inputs: oil ${r.s.oilShock}% gas ${r.s.gasShock}% FX ${r.s.fxShock}% financing ${r.s.fin} month ${r.s.finMonth}\nScenario energy bill: ${EC.fmt(r.billUSD)} USD bn\nScenario gap before financing: ${EC.fmt(fx.gap)} USD bn\nScenario financing: ${EC.fmt(fx.fin)} USD bn\nScenario residual gap: ${EC.fmt(fx.residual)} USD bn\nScenario peak need: ${EC.fmt(fx.peak)} USD bn (month ${fx.peakMonth})\nReference (separate, for comparison only): gap ${EC.fmt(ref.gap)}, residual ${EC.fmt(ref.residual)}, peak ${EC.fmt(ref.peak)} USD bn\n${EC.PEAK_NOTE_EN}\nZero approved forecasts. Hypothetical figures, not actual government data.`
  :`بوصلة الاقتصاد — مذكرة قرار (سيناريوك، افتراضي)\nفريق بوصلة القرار | افهم الحاضر، اختبر المستقبل، وقارن قراراتك قبل تنفيذها\nلقطة ${D.snapshot_id} | تاريخ المعرفة ${D.as_of}\nمدخلات السيناريو: نفط ${r.s.oilShock}% غاز ${r.s.gasShock}% صرف ${r.s.fxShock}% تمويل ${r.s.fin} شهر ${r.s.finMonth}\nفاتورة طاقة سيناريوك: ${EC.fmt(r.billUSD)} مليار دولار\nفجوة سيناريوك قبل التمويل: ${EC.fmt(fx.gap)} مليار دولار\nتمويل سيناريوك: ${EC.fmt(fx.fin)} مليار دولار\nالفجوة المتبقية بسيناريوك: ${EC.fmt(fx.residual)} مليار دولار\nذروة احتياج سيناريوك: ${EC.fmt(fx.peak)} مليار دولار (شهر ${fx.peakMonth})\nالمرجع (منفصل، للمقارنة فقط): فجوة ${EC.fmt(ref.gap)}، متبقٍ ${EC.fmt(ref.residual)}، ذروة ${EC.fmt(ref.peak)} مليار دولار\n${EC.PEAK_NOTE_AR}\nصفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية.`;
 return{fx,text:head+((items&&items.length)?"\n\nعناصر مضافة / Added items:\n"+items.map(x=>"- "+x).join("\n"):"")};};
EC.verifyScenarioMemo=(text,r,lang,D)=>{const ref=EC.fxRef(2,5);const en=lang==="en";
 const checks=[[r.billUSD,en?["Scenario energy bill"]:["فاتورة طاقة سيناريوك"]],
 [r.fx.gap,en?["Scenario gap before financing"]:["فجوة سيناريوك قبل التمويل"]],
 [r.fx.fin,en?["Scenario financing"]:["تمويل سيناريوك"]],
 [r.fx.residual,en?["Scenario residual gap"]:["الفجوة المتبقية بسيناريوك"]],
 [r.fx.peak,en?["Scenario peak need"]:["ذروة احتياج سيناريوك"]],
 [ref.gap,en?["Reference (separate"]:["المرجع (منفصل"]]];
 const bad=checks.map(([x,lb])=>EC.verifyMemo(text,x,lb)).find(x=>!x.ok);if(bad)return bad;
 const norm=String(text).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".");
 const must=[`oil ${r.s.oilShock}%`,`gas ${r.s.gasShock}%`,`FX ${r.s.fxShock}%`,
  `financing ${r.s.fin} month ${r.s.finMonth}`,`نفط ${r.s.oilShock}%`,`غاز ${r.s.gasShock}%`,
  `صرف ${r.s.fxShock}%`,`تمويل ${r.s.fin} شهر ${r.s.finMonth}`];
 const inp=en?must.slice(0,4):must.slice(4);
 if(!inp.every(x=>norm.includes(x)))return{ok:false,reason:en?"Scenario inputs mismatch":"مدخلات السيناريو لا تطابق"};
 if(D&&!norm.includes(String(D.snapshot_id)))return{ok:false,reason:en?"Snapshot mismatch":"اللقطة لا تطابق"};
 // anti-mask: labelled residual must occur exactly once
 const lab=en?"Scenario residual gap":"الفجوة المتبقية بسيناريوك";
 if(norm.split(lab).length!==2)return{ok:false,reason:en?"Duplicate labelled field":"حقل موسوم مكرر"};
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
EC.ooxml=(fmt,lines,title)=>{const escX=EC.esc;
 const paras=lines.map(l=>`<w:p><w:r><w:t xml:space="preserve">${escX(l)}</w:t></w:r></w:p>`).join("");
 if(fmt==="docx")return EC.zipStore([["[Content_Types].xml",
  `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
  ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
  ["word/document.xml",`<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paras}</w:body></w:document>`]]);
 if(fmt==="xlsx"){const rows=lines.map((l,i)=>{const cells=l.split("\t").map((c,j)=>{
   const ref=String.fromCharCode(65+j)+(i+1);const num=Number(c);
   return c.trim()!==""&&isFinite(num)?`<c r="${ref}"><v>${num}</v></c>`
    :`<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${escX(c)}</t></is></c>`}).join("");
   return`<row r="${i+1}">${cells}</row>`}).join("");
  return EC.zipStore([["[Content_Types].xml",
   `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`],
   ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
   ["xl/workbook.xml",`<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Memo" sheetId="1" r:id="rId1"/></sheets></workbook>`],
   ["xl/_rels/workbook.xml.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`],
   ["xl/worksheets/sheet1.xml",`<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows}</sheetData></worksheet>`]]);}
 /* pptx: شريحة عنوان + شريحة محتوى */
 const slide=(t,body)=>`<?xml version="1.0" encoding="UTF-8"?><p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><p:cSld><p:spTree><p:sp><p:txBody><a:bodyPr/><a:p><a:r><a:rPr lang="ar-EG" sz="2800"/><a:t>${escX(t)}</a:t></a:r></a:p>${body.map(l=>`<a:p><a:r><a:rPr lang="ar-EG" sz="1600"/><a:t>${escX(l)}</a:t></a:r></a:p>`).join("")}</p:txBody></p:sp></p:spTree></p:cSld></p:sld>`;
 return EC.zipStore([["[Content_Types].xml",
  `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/><Override PartName="/ppt/slides/slide2.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/></Types>`],
  ["_rels/.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`],
  ["ppt/presentation.xml",`<?xml version="1.0"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst><p:sldId id="256" r:id="rId1"/><p:sldId id="257" r:id="rId2"/></p:sldIdLst></p:presentation>`],
  ["ppt/_rels/presentation.xml.rels",`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide2.xml"/></Relationships>`],
  ["ppt/slides/slide1.xml",slide(title,lines.slice(0,3))],
  ["ppt/slides/slide2.xml",slide(title,lines.slice(3,14))]]);};
if(typeof module!=="undefined")module.exports=EC;

if(typeof document!=="undefined"){
/* ---- حالة V2 ---- */
state.persona=state.persona||"decision";state.reportSource=state.reportSource||"scenario";
state.pins=Array.isArray(state.pins)?state.pins:[];
const ALL=()=>EC.allSeries(D,state);
const curR=()=>EC.scenarioResult(state);
const PERSONAS=[["decision","صانع قرار","Decision maker","ops"],["analyst","محلل اقتصادي","Analyst","explorer"],
 ["researcher","باحث","Researcher","forecast"],["investor","مستثمر","Investor","compare"],
 ["journalist","صحفي اقتصادي","Journalist","sections"],["student","طالب","Student","lab"],
 ["jury","لجنة تقييم — جولة 3 دقائق","Jury — 3-min tour","home"]];
/* تنقل: 6 مجموعات + شاشتان جديدتان */
NAV.push(["lab","جرّب توقيت التمويل","Financing timing"],["sandbox","مساحتي","My space"]);
NAVGROUPS.length=0;NAVGROUPS.push(
 ["افهم الوضع","Understand",["home","ops","sections"]],
 ["شوف البيانات","See the data",["explorer","compare","forecast"]],
 ["الطاقة والدولار","Energy & dollar",["energy","liquidity","chain"]],
 ["جرّب وقرّر","Try & decide",["whatif","lab","decision","sandbox"]],
 ["المخاطر والمواعيد","Risks & dates",["alerts","calendar","time"]],
 ["اسأل ونزّل","Ask & download",["assistant","trust","updates","reports","tools","method"]]);
const spark=(pts,w=120,h=36)=>{const v=pts.slice(-24).map(p=>p[1]).filter(isFinite);
 if(v.length<2)return"";const mn=Math.min(...v),mx=Math.max(...v),rg=(mx-mn)||1;
 const d=v.map((x,i)=>(i?"L":"M")+(4+i*(w-8)/(v.length-1)).toFixed(1)+" "+(h-4-(x-mn)/rg*(h-8)).toFixed(1)).join(" ");
 return`<svg class="v2-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--chart2)" stroke-width="2.4" stroke-linejoin="round"/></svg>`};
const scenBanner=()=>{const r=curR();return`<div class="notice v2-scenbar">${T("السيناريو الحالي","Current scenario")}:
 ${T("نفط","oil")} ${r.s.oilShock}% · ${T("غاز","gas")} ${r.s.gasShock}% · ${T("صرف","FX")} ${r.s.fxShock}% ·
 ${T("تمويل","financing")} ${r.s.fin} ${T("شهر","month")} ${r.s.finMonth} —
 ${T("فجوة","gap")} <b>${EC.fmt(r.fx.gap)}</b> · ${T("متبقٍ","residual")} <b>${EC.fmt(r.fx.residual)}</b> ·
 ${T("ذروة","peak")} <b>${EC.fmt(r.fx.peak)}</b> ${T("مليار $ افتراضي","$bn hypothetical")}
 <button data-go="whatif">${T("عدّل السيناريو","Edit scenario")}</button></div>`};
const xrayBtn=(id,label)=>`<button class="v2-xray-btn" data-xray="${esc(id)}" aria-label="${T("أشعة اقتصادية: ","Economic X-ray: ")}${esc(label)}">${T("أشعة","X-ray")}</button>`;
function xrayHTML(s){const st=EC.stats(s.history.map(h=>h[1]));
 const chg=s.latest&&s.previous&&s.previous.value?((s.latest.value/s.previous.value-1)*100):null;
 return`<div class="card v2-xray" data-hk="xray"><h3>${esc(sLabel(s))}</h3>
 <p><b>${s.latest?EC.fmt(s.latest.value,2):"-"} ${esc(s.unit)}</b> (${esc(s.latest?s.latest.period_start:"-")})
 ${chg!=null?`· ${T("تغير عن السابق","vs previous")} ${EC.fmt(chg,1)}%`:""}</p>
 ${spark(s.history,320,80)}
 <ul><li>${T("المصدر","Source")}: ${esc(s.source)} | ${T("الترخيص","Licence")}: ${esc(s.licence)}</li>
 <li>${T("آخر تحديث فعلي (إتاحة)","Last actual update (available)")}: ${esc(s.latest?s.latest.available_date:"-")}</li>
 <li>n=${st?st.n:0} · mean=${st?EC.fmt(st.mean,2):"-"} · median=${st?EC.fmt(st.median,2):"-"} · min=${st?EC.fmt(st.min,2):"-"} · max=${st?EC.fmt(st.max,2):"-"}</li>
 <li>${esc(s.caveat_ar||T("لا تحفظ مسجل","No caveat recorded"))}</li>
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
 ${PERSONAS.map(p=>`<button data-persona="${p[0]}" class="${state.persona===p[0]?"gold":""}" aria-pressed="${state.persona===p[0]}">${T(p[1],p[2])}</button>`).join("")}
 </div><p class="muted">${T("تجربتك مضبوطة كـ","Your experience is set as")} <b>${T(persona[1],persona[2])}</b> —
 <button data-go="${persona[3]}">${T("ابدأ من الشاشة الأنسب","Start at the best screen")}</button></p></details></div>
 <div class="hero-visual"><img class="hero-logo" width="118" height="118" src="assets/logo.jpg" alt="${T("شعار بوصلة الاقتصاد","Economic Compass logo")}">
 <div class="hero-meta"><span>${T("لقطة","Snapshot")} <b>${esc(D.snapshot_id)}</b></span>
 <span>${T("فجوة سيناريوك","Your scenario gap")} <b>${EC.fmt(r.fx.gap)} ${T("مليار $","$bn")}</b></span>
 <span>${T("متبقٍ بسيناريوك","Your residual")} <b>${EC.fmt(r.fx.residual)}</b></span>
 <span>${T("ذروة","Peak")} <b>${EC.fmt(r.fx.peak)}</b></span></div></div></div><svg class="motif-wave" aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/></svg></section>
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
  <span class="kpilabel">${name}</span><div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(s.unit)}</small></div>
  ${spark(s.history)}<p class="muted">${esc(sLabel(s))}<br>${esc(s.latest.period_start)} · ${esc(s.source)}</p>
  ${xrayBtn(s.series_id,name)}</div>`
  :`<div class="card"><span class="kpilabel">${name}</span><p class="muted">${T("لا سلسلة مرخصة معروضة — فجوة معلنة لا رقم مختلق","No licensed series shown — disclosed gap")}</p></div>`).join("")}</div>
 <div id="xrayHost" aria-live="polite"></div>
 <div class="sechead"><h3>${T("ست بطاقات اقتصادية باتجاهات مصغرة","Six economic cards with sparklines")}</h3></div>
 <div class="grid">${cards.map(s=>`<div class="card" data-hk="home-card-${esc(s.series_id)}"><h3>${esc(sLabel(s))}</h3>
  <div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(s.unit)}</small></div>${spark(s.history)}
  <p class="muted">${esc(s.latest.period_start)} · ${T("متاح","available")} ${esc(s.latest.available_date)}</p>
  ${xrayBtn(s.series_id,sLabel(s))}</div>`).join("")}</div>
 <div class="grid v2-home2"><div class="card"><h3>${T("حركة المؤشر الرئيسي","Main indicator movement")}</h3>
  ${mainS?`<p class="muted">${esc(sLabel(mainS))} (${esc(mainS.unit)}) — ${esc(mainS.source)}</p>${lineChart(mainS.history.slice(-60))}`:""}</div>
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
   .map(s=>`<tr><td>${esc(sLabel(s))}</td><td>${EC.fmt(s.latest.value,2)} ${esc(s.unit)}</td>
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
 <p class="muted">${esc(s.caveat_ar)}</p><p>${T("الوحدة","Unit")}: ${esc(s.unit)} | n=${st?st.n:0} |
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
 <div class="tblwrap"><table><tr><th>${T("السلسلة","Series")}</th><th>${T("أحدث قيمة","Latest")}</th>
 <th>${T("الفترة","Period")}</th><th>${T("المصدر/الترخيص","Source/licence")}</th><th></th></tr>
 ${list.map(s=>`<tr><td>${esc(sLabel(s))}${s.personal?' <span class="tag res">'+T("شخصي","Personal")+"</span>":""}</td>
 <td>${s.latest?EC.fmt(s.latest.value,2)+" "+esc(s.unit):"-"}</td><td>${s.latest?esc(s.latest.period_start):"-"}</td>
 <td class="muted">${esc(s.source)} | ${esc(s.licence)}</td>
 <td><button data-series="${esc(s.series_id)}">${T("افتح","Open")}</button></td></tr>`).join("")}</table></div>`;
 bindSeriesButtons($("#exList"),sid=>{const s=ALL()[sid];let html=seriesDetail(sid);
  if(tr!=="raw"&&s.history.length>=2){const pts=EC.transformSeries(s.history.map(h=>[h[0],h[1]]),tr);
   html+=`<div class="card"><h3>${T("بعد التحويل","Transformed")}: ${esc(tr)}</h3>${lineChart(pts)}</div>`}
  $("#exDetail").innerHTML=html;bindSeriesDownload(sid);applyCardHide()});};
const _origExplorer=VIEWS.explorer;
VIEWS.explorer=()=>_origExplorer().replace("</select></div></div>",
 `</select></div></div><p class="muted">${T("البيانات الشخصية المستوردة تظهر هنا وفي الرسوم والمقارنات والتقارير والمساعد.","Imported personal data appears here, in charts, comparisons, reports and the assistant.")}
 <button data-go="updates">${T("استورد","Import")}</button></p>`);
const _origCompare=VIEWS.compare;
VIEWS.compare=()=>{const opts=Object.values(ALL()).map(s=>
 `<option value="${esc(s.series_id)}">${esc(sLabel(s))}${s.personal?" (شخصي)":""}</option>`).join("");
 const optsB=Object.values(ALL()).map((s,i)=>
 `<option value="${esc(s.series_id)}" ${i===1?"selected":""}>${esc(sLabel(s))}${s.personal?" (شخصي)":""}</option>`).join("");
 return`<h2>${T("المقارنة العالمية","Global Comparison")}</h2><div class="card">
 <p class="muted">${T("سلاسل مرخصة وشخصية بأساس 100 لفترة مشتركة. خريطة جغرافية تحتاج حدودًا مرخصة غير متاحة — لا خريطة مختلقة؛ بدلًا منها بلاطات أقسام تخطيطية معلنة.","Licensed + personal (شخصي) base-100. A geographic map needs licensed boundaries (unavailable) — schematic section tiles instead, labelled.")}</p>
 <div class="v2-tiles">${D.sections.map((sec,i)=>`<button data-go="sections" title="${esc(secName(sec))}">S${String(i+1).padStart(2,"0")}<br>${esc(secName(sec))}<br><b>${sec.series_ok}</b></button>`).join("")}</div>
 <div class="row"><div><label for="cmpA">${T("سلسلة أ","Series A")}</label><select id="cmpA">${opts}</select></div>
 <div><label for="cmpB">${T("سلسلة ب","Series B")}</label><select id="cmpB">${optsB}</select></div></div>
 <p><button id="cmpBtn" class="gold">${T("قارن","Compare")}</button>
 <button id="cmpCsv">${T("تنزيل CSV المقارنة","Comparison CSV")}</button></p>
 <div id="cmpOut" aria-live="polite"></div>
 <h3>${T("مقارنات صغيرة متعددة — أحدث قيمة لكل قسم","Small multiples — latest per section")}</h3>
 <div class="grid">${D.sections.map(sec=>{const s=Object.values(ALL()).find(x=>x.section===sec.slug&&x.latest);
  return`<div class="card"><h3>${esc(secName(sec))}</h3>${s?`${spark(s.history)}<p>${esc(sLabel(s))}: <b>${EC.fmt(s.latest.value,2)} ${esc(s.unit)}</b></p>`
  :`<p class="muted">${T("لا سلسلة معروضة","No series shown")}</p>`}</div>`}).join("")}</div></div>`};
const _origAnswer=answer;
answer=function(qRaw){const q=String(qRaw||"").trim().toLowerCase();
 if(q.includes("فجوة")||q.includes("gap")){const r=curR(),ref=EC.fxRef(2,5);
  return T(`بسيناريوك الحالي: فجوة ${EC.fmt(r.fx.gap)} ومتبقٍ ${EC.fmt(r.fx.residual)} وذروة ${EC.fmt(r.fx.peak)} مليار $ افتراضي. المرجع المنفصل: متبقٍ ${EC.fmt(ref.residual)}. ${EC.PEAK_NOTE_AR}`,
   `Your scenario: gap ${EC.fmt(r.fx.gap)}, residual ${EC.fmt(r.fx.residual)}, peak ${EC.fmt(r.fx.peak)} $bn hypothetical. Separate reference residual ${EC.fmt(ref.residual)}. ${EC.PEAK_NOTE_EN}`);}
 const hit=Object.values(ALL()).find(s=>(s.label_ar+" "+(s.label_en||"")+" "+s.series_id).toLowerCase().includes(q)&&q.length>2);
 if(hit&&hit.latest){const st=EC.stats(hit.history.map(h=>h[1]));
  return `${sLabel(hit)}: ${EC.fmt(hit.latest.value,2)} ${hit.unit} (${hit.latest.period_start}) — ${hit.source} | ${hit.licence} | n=${st?st.n:0} mean=${st?EC.fmt(st.mean,2):"-"}`;}
 return _origAnswer(qRaw);};

/* ---- انتشار السيناريو: قرار/تقارير/سيولة/طاقة ---- */
memoText=function(){const r=state.reportSource==="reference"
 ?EC.whatif({oilShock:26.667,gasShock:40,fxShock:10,fin:2,finMonth:5}):curR();
 return EC.memoFor(r,lang,D,state.reportItems||[]);};
VIEWS.reports=()=>{const r=curR(),ref=EC.fxRef(2,5);
 return`<h2>${T("استوديو التقارير والتنزيل","Reports & Downloads")} ${hyp()}</h2>${scenBanner()}
 <div class="card"><p>${T("المصدر الحالي للمذكرة","Memo source")}:
 <button id="srcScenario" class="${state.reportSource!=="reference"?"gold":""}">${T("استخدم السيناريو الحالي","Use current scenario")} (${EC.fmt(r.fx.residual)})</button>
 <button id="srcRef" class="${state.reportSource==="reference"?"gold":""}">${T("المرجع","Reference")} (${EC.fmt(ref.residual)})</button></p>
 <p class="muted">${esc(T(EC.PEAK_NOTE_AR,EC.PEAK_NOTE_EN))}</p><p class="muted">${T("بوابة التطابق تتحقق من قيم السيناريو الموسومة منفصلة عن المرجع — تغيير الصدمة لا يكسر التنزيل.","Parity gate verifies labelled scenario values separately from reference.")}</p>
 <p>${["html","md","csv","json","svg","png","txt","xlsx","docx","pptx"].map(f=>
  `<button data-report="${f}">${f.toUpperCase()}</button>`).join(" ")}
 <button id="printBtn">${T("طباعة / PDF","Print / PDF")}</button>
 <a class="btn" href="data/licensed-history-embedded.csv" download>${T("بيانات مرخصة CSV","Licensed CSV")}</a>
 <a class="btn" href="data/data.json" download>data.json</a></p>
 <div id="repOut" aria-live="polite"></div>
 <h3>${T("عناصر أضفتها للتقرير","Your report items")}</h3><ul>${(state.reportItems||[]).map((x,i)=>
  `<li>${esc(x)} <button data-delitem="${i}">${T("حذف","Delete")}</button></li>`).join("")||'<li class="muted">—</li>'}</ul>
 <p class="muted">${T("XLSX/DOCX/PPTX تُولّد محليًا الآن. Parquet/SDMX وربط Power BI المباشر يحتاجان الوضع المتصل — لا ادعاء بلا اتصال.","XLSX/DOCX/PPTX generated locally now. Parquet/SDMX/Power BI need connected mode.")}</p></div>`};
makeReport=function(fmt){const{fx,text}=memoText();
 const r=state.reportSource==="reference"
  ?EC.whatif({oilShock:26.667,gasShock:40,fxShock:10,fin:2,finMonth:5}):curR();
 const name=`economy-compass-memo-${D.as_of}-${D.snapshot_id}-${lang}`;
 if(["xlsx","docx","pptx"].includes(fmt)){
  const lines=fmt==="xlsx"
   ?["metric\tvalue_bn_usd","gap\t"+EC.round3(fx.gap),"financing\t"+EC.round3(fx.fin),
     "residual\t"+EC.round3(fx.residual),"peak\t"+EC.round3(fx.peak),
     "snapshot\t"+D.snapshot_id,"as_of\t"+D.as_of,"hypothetical\ttrue",
     ...(state.reportItems||[]).map(x=>"item\t"+x)]
   :text.split("\n");
  const bytes=EC.ooxml(fmt,lines,T("بوصلة الاقتصاد","Economic Compass"));
  const v=EC.verifyScenarioMemo(text,r,lang,D);if(!v.ok){alert(v.reason);return}
  const blob=new Blob([bytes],{type:"application/octet-stream"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=name+"."+fmt;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  $("#repOut").innerHTML=`<div class="notice okn">${T("نُزّل بعد بوابة تطابق السيناريو: ","Downloaded after scenario parity gate: ")}${esc(name)}.${fmt}</div>`;return}
 if(fmt==="png"){const c=document.createElement("canvas");c.width=1000;c.height=420;const x=c.getContext("2d");
  x.fillStyle="#081D35";x.fillRect(0,0,1000,420);x.fillStyle="#D4AA55";x.font="bold 44px sans-serif";
  x.fillText(lang==="en"?"Economic Compass":"بوصلة الاقتصاد",50,90);x.fillStyle="#FAF8F1";x.font="30px sans-serif";
  x.fillText((lang==="en"?"Scenario residual gap: ":"الفجوة المتبقية بسيناريوك: ")+EC.fmt(fx.residual)+" bn USD (hypothetical)",50,160);
  x.font="22px sans-serif";x.fillText("Peak "+EC.fmt(fx.peak)+" | Snapshot "+D.snapshot_id+" | "+D.as_of,50,220);
  const v=EC.verifyScenarioMemo(text,r,lang,D);if(!v.ok){alert(v.reason);return}
  c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";a.click()});return}
 const content=EC.buildReport(fmt,fx,{snapshot:D.snapshot_id,as_of:D.as_of,memo:text,lang,
  items:state.reportItems||[]});
 const v=EC.verifyScenarioMemo(content.includes("Scenario residual")||content.includes("بسيناريوك")?content:text,r,lang);
 const v2=fmt==="csv"||fmt==="json"||fmt==="svg"
  ?[[fx.gap,["gap"]],[fx.residual,["residual"]],[fx.peak,["peak"]]]
    .map(([x,lb])=>EC.verifyMemo(content,x,lb)).find(x=>!x.ok)||{ok:true}:v;
 if(!v2.ok){$("#repOut").innerHTML=`<div class="notice err">${T("رُفض التنزيل: ","Download refused: ")}${esc(v2.reason)}</div>`;return}
 download(name+"."+fmt,content,EC.REPORT_MIME[fmt]||"text/plain;charset=utf-8");
 $("#repOut").innerHTML=`<div class="notice okn">${T("نُزّل بعد بوابة تطابق السيناريو: ","Downloaded after scenario parity gate: ")}${esc(name)}.${esc(fmt)}</div>`;};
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
 <input type="range" id="labAmt" min="0" max="5" step="0.1" value="${r.s.fin}"></div>
 <div><label for="labMonth">${T("شهر الوصول","Arrival month")}: <b id="labMonthV">${r.s.finMonth}</b></label>
 <input type="range" id="labMonth" min="1" max="6" step="1" value="${r.s.finMonth}"></div></div>
 <div id="labOut" aria-live="polite"></div>
 <p><button id="labTableBtn">${T("جدول / رسم","Table / chart")}</button>
 <button id="labCsv">${T("تنزيل CSV","Download CSV")}</button>
 <button id="labPrint">${T("طباعة الموجز","Print brief")}</button>
 <button id="labApply" class="gold">${T("استخدم في السيناريو الحالي","Use in current scenario")}</button></p>
 <details><summary>${T("كيف حُسبت الأرقام؟","How calculated?")}</summary>
 <p class="muted">${T("مسار تراكمي افتراضي من محرك السيولة: تدفق شهري، ذروة قبل التمويل، وخصم دفعة واحدة من شهر الوصول. وصول بعد الذروة لا يخفض ذروة سابقة. بلا تكلفة/سداد في هذا النموذج التوضيحي.",
 "Hypothetical cumulative path: monthly flow, pre-financing peak, one deduction from arrival month. Arrival after peak cannot reduce a past peak.")}</p></details></div>
 <div class="card"><h3>${T("حساسية تورنادو — أي افتراض يحرّك المتبقي أكثر؟","Tornado sensitivity")}</h3>
 ${EC.tornado(state).map(t=>`<div class="row barrow"><span class="barlabel">${esc(t.key)}</span>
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
 <div id="labChart"><svg class="chart" viewBox="0 0 760 270" role="img" aria-label="${T("مسار الاحتياج قبل التمويل وبعده","Need path before/after financing")}">
 <line class="axisline" x1="60" x2="720" y1="${Y(0)}" y2="${Y(0)}"/>
 <path d="${line(ptsB)}" fill="none" stroke="#8797a9" stroke-width="2.5" stroke-dasharray="6 5"/>
 <path d="${line(ptsA)}" fill="none" stroke="var(--chart2)" stroke-width="3.4" stroke-linejoin="round"/>
 ${ptsA.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="4.5" fill="white" stroke="var(--chart2)" stroke-width="2.5"><title>${i+1} | ${p[1].toFixed(3)}</title></circle>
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
  min=${EC.fmt(st.min,2)} max=${EC.fmt(st.max,2)} ${esc(s.unit)}</p>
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
  `<p>${esc(sLabel(s))}: <b>${s.latest?EC.fmt(s.latest.value,2)+" "+esc(s.unit):"-"}</b></p>`:""}).join("")
  :`<p class="muted">—</p>`}</div>`};

/* ---- ربط إضافي بعد كل render ---- */
const _origRender=render;
render=function(){_origRender();bindXray($("#main"));
 document.querySelectorAll("[data-persona]").forEach(b=>b.onclick=()=>{
  state.persona=b.dataset.persona;save();render()});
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
   const target=Number($("#rv2Target").value),month=Number($("#rv2Month").value),
    rate=Number($("#rv2Cost").value);
   if(!isFinite(target)||target<0||!Number.isInteger(month)||month<1||month>6||!isFinite(rate)||rate<0){
    $("#rv2Out").textContent=T("مدخلات غير صالحة","Invalid inputs");return}
   const p=EC.reversePlan(r.fx.gap,target,month,r.fx.peak,r.fx.peakMonth,rate);
   $("#rv2Out").textContent=p.feasible
    ?`${T("تمويل مطلوب","Required financing")} ${EC.fmt(p.amount)} ${T("مليار $ شهر","$bn month")} ${month} · ${T("تكلفة تقديرية","est. cost")} ${EC.fmt(p.cost)}`
    :T("غير مجدٍ: ","Infeasible: ")+p.reason};}
  const rank=$("#altRank");
  if(rank&&!rank.dataset.v2){rank.dataset.v2="1";const old=rank.onclick;
   rank.onclick=()=>{if(!alts.length||alts.some(a=>!isFinite(a.amount)||a.amount<0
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
   $("#asstClose").onclick=()=>{d.remove();fab.focus()};d.addEventListener("keydown",e=>{if(e.key==="Escape"){d.remove();fab.focus()}});$("#asstQ").focus();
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
    box.innerHTML+=mine.map(s=>`<button role="option" data-go="explorer">${esc(sLabel(s))}</button>`).join("");
    box.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go))}};}
};}


/* V2.0 ب: مقارنة/توقع/تنبيهات بالشخصي + استيراد Excel + مذكرة ماذا لو */
if(typeof document!=="undefined"){
async function unzipTexts(buf){const dv=new DataView(buf),out={};let off=0;
 const dec=new TextDecoder();
 while(off+30<=buf.byteLength&&dv.getUint32(off,true)===0x04034b50){
  const method=dv.getUint16(off+8,true),csize=dv.getUint32(off+18,true),
   nlen=dv.getUint16(off+26,true),elen=dv.getUint16(off+28,true);
  const name=dec.decode(new Uint8Array(buf,off+30,nlen));
  const data=new Uint8Array(buf,off+30+nlen+elen,csize);
  if(method===0)out[name]=dec.decode(data);
  else if(method===8&&typeof DecompressionStream!=="undefined"){
   const ds=new DecompressionStream("deflate-raw");
   out[name]=await new Response(new Blob([data]).stream().pipeThrough(ds)).text();}
  off+=30+nlen+elen+csize;}
 return out;}
async function xlsxToCSV(buf){const files=await unzipTexts(buf);
 const shared=[];const ss=files["xl/sharedStrings.xml"]||"";
 for(const m of ss.matchAll(/<si>([\s\S]*?)<\/si>/g))
  shared.push([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join(""));
 const sheetName=Object.keys(files).find(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k));
 if(!sheetName)throw new Error("no sheet");
 const xml=files[sheetName],rows=[];
 for(const rm of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)){const cells={};
  for(const cm of rm[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>([\s\S]*?)<\/c>/g)){
   const col=cm[1],attrs=cm[2],inner=cm[3];
   let v=(/<v>([\s\S]*?)<\/v>/.exec(inner)||[])[1]||"";
   if(/t="s"/.test(attrs))v=shared[Number(v)]??"";
   else if(/t="inlineStr"/.test(attrs))
    v=[...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join("");
   cells[col]=String(v).replace(/&lt;/g,"<").replace(/&gt;/g,">")
    .replace(/&quot;/g,'"').replace(/&amp;/g,"&");}
  const cols=Object.keys(cells).sort();if(cols.length)rows.push(cols.map(c=>cells[c]));}
 if(rows.length<2)throw new Error("empty xlsx");
 const head=rows[0].map(x=>String(x).trim());
 const pi=head.indexOf("period_start");
 const body=rows.slice(1).map(r=>{const c=[...r];
  if(pi>=0&&/^\d+(\.\d+)?$/.test(String(c[pi]).trim())&&Number(c[pi])>20000){
   const d=new Date(Date.UTC(1899,11,30)+Number(c[pi])*86400000);
   c[pi]=d.toISOString().slice(0,10);}
  return c.map(x=>EC.csvCell(x)).join(",")});
 return head.join(",")+"\n"+body.join("\n");}
const _origUpdates=VIEWS.updates;
VIEWS.updates=()=>_origUpdates().replace('accept=".csv,.json,.txt"','accept=".csv,.json,.txt,.xlsx"')
 +`<div class="card"><h3>${T("آخر تحديث فعلي لكل مؤشر (إتاحة)","Last actual update per indicator")}</h3>
 <div class="tblwrap"><table><tr><th>${T("المؤشر","Indicator")}</th><th>${T("الفترة","Period")}</th>
 <th>${T("تاريخ الإتاحة","Available")}</th><th>${T("المصدر","Source")}</th></tr>
 ${Object.values(EC.allSeries(D,state)).filter(s=>s.latest)
  .sort((a,b)=>a.latest.available_date<b.latest.available_date?1:-1).slice(0,12)
  .map(s=>`<tr><td>${esc(sLabel(s))}</td><td>${esc(s.latest.period_start)}</td>
  <td>${esc(s.latest.available_date)}</td><td class="muted">${esc(s.source)}</td></tr>`).join("")}
 </table></div><p class="muted">${T("التحديث المجدول عبر GitHub Actions جاهز في الحزمة بانتظار تفعيل يدوي لصلاحية workflow — لا تحديث حي مدّعى الآن. سجل النسخ المحلية والتراجع أعلاه، والفروق تظهر في معاينة الاستيراد.",
 "Scheduled GitHub Actions update is packaged pending manual workflow-permission activation — no live update claimed. Local version log/rollback above.")}</p></div>`;
const _renderV2=render;
render=function(){_renderV2();
 if(view==="whatif"){const b=$("#wMemo");if(b)b.onclick=()=>{const r=whatifCalc();
   const m=EC.memoFor(r,lang,D,state.reportItems||[]);
   const v=EC.verifyScenarioMemo(m.text,r,lang,D);
   if(!v.ok){alert(v.reason);return}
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
      ${EC.chartSVG(ch,lang)}<div class="legend">
      <span class="leg"><span class="sw" style="background:var(--chart1)"></span>${esc(sLabel(a))}</span>
      <span class="leg"><span class="sw" style="background:var(--chart2)"></span>${esc(sLabel(b))}</span></div>`};
  $("#cmpBtn").onclick=run;run();
  $("#cmpCsv").onclick=()=>{const a=EC.allSeries(D,state)[$("#cmpA").value],b=EC.allSeries(D,state)[$("#cmpB").value];
   const r=EC.commonRebase(a.history,b.history);
   if(r.common.length<2){alert(T("لا فترة مشتركة كافية","Insufficient common period"));return}
   download("compare-index.csv",EC.compareCSV(a,b,r),"text/csv;charset=utf-8")};}
 if(view==="forecast"){const sel=$("#mlSeries");
  Object.values(EC.importedSeries(state)).filter(s=>s.history.length>=2).forEach(s=>{
   const o=document.createElement("option");o.value=s.series_id;
   o.textContent=""+sLabel(s)+" ("+s.history.length+")";sel.appendChild(o)});
  const old=$("#mlRun").onclick;
  $("#mlRun").onclick=()=>{const s=EC.allSeries(D,state)[$("#mlSeries").value];
   if(s&&s.personal){const res2=EC.mlBacktest(s.history.map(h=>h[1]),
     Math.min(40,Math.max(3,Math.floor(s.history.length/2))));
    $("#mlOut").innerHTML=`<div class="tblwrap"><table><tr><th>${T("النموذج","Model")}</th><th>n</th><th>MAE</th></tr>
    ${res2.map(r=>`<tr><td>${esc(r.model)}</td><td>${r.n}</td><td>${r.mae==null?"-":EC.fmt(r.mae,4)}</td></tr>`).join("")}</table></div>
    <p class="muted">${esc(sLabel(s))} — ${T("سلسلة شخصية بلا تواريخ إتاحة موثقة: اختبار وصفي بلا فحص إتاحة، صفر توقعات معتمدة.","Personal series without documented availability: descriptive only, zero approved forecasts.")}</p>
    ${s.history.length>1?lineChart(s.history):""}`;return}
   old&&old()};}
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
const spark=(pts,w=120,h=36)=>{const v=pts.slice(-24).map(p=>p[1]).filter(isFinite);
 if(v.length<2)return"";const mn=Math.min(...v),mx=Math.max(...v),rg=(mx-mn)||1;
 const d=v.map((x,j)=>(j?"L":"M")+(4+j*(w-8)/(v.length-1)).toFixed(1)+" "+(h-4-(x-mn)/rg*(h-8)).toFixed(1)).join(" ");
 return`<svg class="v2-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--chart2)" stroke-width="2.4" stroke-linejoin="round"/></svg>`};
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
 ["أسعار الغذاء — عدس تجزئة (جنيه/كجم)","Food prices — retail lentils (EGP/kg)","prices_wfp_egypt_retail_monthly_egp__price__2fa392f475"],
 ["التشغيل في مصر (ألف شخص)","Employment in Egypt (thousand persons)","labour_ilostat_egypt_quarterly__value__0ee8983a09"],
 ["تحويلات المصريين بالخارج (٪ من الناتج)","Remittances from abroad (% of GDP)","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_remittances_received_pct_gdp__value"],
 ["الاحتياطي — شهور واردات","Reserves — months of imports","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_reserves_months_of_imports__value"],
 ["نفط دبي","Dubai crude","add2__energy__wb_pinksheet_price_components_monthly__series_dubai_usd_bbl__value"],
 ["توليد الكهرباء من الغاز","Gas-fired electricity","add2__energy__ember_electricity_monthly_peers__iso3_egy__source_type_gas__generation_twh"],
 ["الدين الخارجي — ٪ من الدخل القومي","External debt — % of GNI","add2__energy__wb_peers_fragility_energy_annual__iso3_egy__series_external_debt_stock_pct_gni__value"],
 ["الحساب الجاري — ٪ من الناتج","Current account — % of GDP","add2__energy__wb_peers_fragility_retry_annual__iso3_egy__series_current_account_pct_gdp__value"]];
const V19_GAPS=[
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
   <div class="kpi">${EC.fmt(s.latest.value,2)} <small>${esc(T({pct:"٪",twh:"تيراواط/ساعة",months:"شهر",KG:"جنيه/كجم","thousand persons":"ألف شخص"}[s.unit]||s.unit,s.unit))}</small></div>${spark(s.history)}
   <p class="muted">${esc(sLabel(s))}<br><b>${T("فترة الرقم","Period")}: ${esc(s.latest.period_start)}</b> · ${esc(s.source)}</p>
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
  ${v19ModeBar()}</div>
  <div class="hero-visual"><img class="hero-logo" width="118" height="118" src="assets/logo.jpg" alt="${T("شعار بوصلة الاقتصاد","Economic Compass logo")}"></div>
  </div><svg class="motif-wave" aria-hidden="true" focusable="false" viewBox="0 0 600 24" preserveAspectRatio="none"><path d="M0 10 Q37.5 1 75 10 T150 10 T225 10 T300 10 T375 10 T450 10 T525 10 T600 10" fill="none" stroke="currentColor" stroke-width="2"/></svg></section>
  <section class="v19-choices" aria-label="${T("اختر سؤالك","Choose your question")}">
  ${choices.map(c=>`<button class="card v19-choice" data-go="${c[0]}">${v19Icon(c[0])}
   <b>${T(c[1],c[2])}</b><span>${T(c[3],c[4])}</span></button>`).join("")}</section>
  ${execStrip}
  <div class="sechead"><h3>${T("مؤشرات مختارة — كل بطاقة باسمها الحقيقي وتاريخها ومصدرها","Selected indicators — each card named for what it actually is, with its date")}</h3>
  <p>${T("لا نلصق عنوانًا عامًا بأول رقم متاح: ما لا نملك سلسلة مرخصة له يظهر فجوة معلنة.",
  "We never stick a generic title on the first available number: what we lack a licensed series for shows as a disclosed gap.")}</p></div>
  <div class="grid v2-pulse">${pulseCards}${gapCards}</div>
  <div id="xrayHost" aria-live="polite"></div>
  ${v19ScenarioFiveQ()}
  <section class="card"><h3>${T("متى نحتاج إلى التمويل؟ — جرّبها في دقيقة","When is financing needed? — try it in a minute")}</h3>
  <p>${T("تمويل افتراضي قدره ${EC.fmt(r.s.fin)} مليار دولار: غيّر شهر وصوله وشاهد أكبر عجز يتغير فورًا، ثم نزّل ملخص قرارك.",
  "Hypothetical $${EC.fmt(r.s.fin)}bn financing: change its arrival month, watch the peak gap move instantly, then download your decision summary.")}</p>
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
  ops:T("كيف حال الاقتصاد المصري؟","How is Egypt's economy?"),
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

}
