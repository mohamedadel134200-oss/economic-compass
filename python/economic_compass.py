"""بوصلة الاقتصاد — محركات Python مكافئة لنسخة GitHub التفاعلية.

بحثي فقط: بيانات مرخصة/افتراضية موسومة، صفر توقعات معتمدة،
لا اعتماد تشغيلي/حكومي. يعمل بلا مكتبات خارجية (stdlib فقط).

تشغيل:  python3 economic_compass.py            # أمثلة مرجعية + ML على data.json إن وجد
"""
from __future__ import annotations
import json, math, os, re, sys

def decompose(q0,p0,fx0,q1,p1,fx1):
    """تفكيك مغلق لعبء الطاقة (مليار جنيه): سعر+صرف+كمية+تفاعل=إجمالي."""
    for v in (q0,p0,fx0,q1,p1,fx1):
        if isinstance(v,bool) or not isinstance(v,(int,float)) or v!=v or v in (float("inf"),float("-inf")) or v<0:
            raise ValueError("decompose: finite >= 0 inputs")
    base, scen = q0*p0*fx0, q1*p1*fx1
    if not all(math.isfinite(x) for x in (base, scen)):
        raise ValueError("decompose: overflow — inputs too large")
    price, fx, qty = q0*(p1-p0)*fx0, q0*p0*(fx1-fx0), (q1-q0)*p0*fx0
    inter = (scen-base) - price - fx - qty
    k = 1/1000  # كمية بالمليون -> مليار
    return dict(base=base*k, scen=scen*k, delta=(scen-base)*k,
                price=price*k, fx=fx*k, qty=qty*k, inter=inter*k)

def oil_ref():  return decompose(30,75,50,30,95,55)   # 44.25 = 30+11.25+3
def gas_ref():  return decompose(21,10,50,21,14,55)   # 5.67 = 4.2+1.05+0.42

def fx_ref(fin=0.0, fin_month=1, extra=0.0, cost_rate=None):
    """سيولة دولارية افتراضية: فجوة 2.744 وذروة 7.014 شهر 3 (بلا ازدواج طاقة).
    إفصاح الذروة: 7.014 بتوقيت مسطح عند المرجع مقابل 7.177 بتقويم المحرك
    المجمد، والفرق 0.163 معلن للمطابقة؛ ذروة السيناريو تتحرك مع extra."""
    if isinstance(fin,bool) or not isinstance(fin,(int,float)) or fin!=fin or fin in (float("inf"),float("-inf")) or fin<0 \
       or isinstance(extra,bool) or not isinstance(extra,(int,float)) or extra!=extra or extra in (float("inf"),float("-inf")) \
       or not isinstance(fin_month,int) or isinstance(fin_month,bool) or not 1<=fin_month<=6 \
       or (cost_rate is not None and (isinstance(cost_rate,bool)
           or not isinstance(cost_rate,(int,float)) or not math.isfinite(cost_rate)
           or cost_rate<0)):
        raise ValueError("fx_ref: fin finite>=0, extra finite, fin_month int 1-6, cost_rate finite>=0 or None (unknown)")
    resources, uses = 34.4, 37.144 + extra
    gap = uses - resources
    monthly = [m + extra/6 for m in (1.2, 2.4, 3.414, -1.5, -1.2, -1.57)]  # extra موزع على 6 أشهر
    cum = 0.0; peak = float("-inf"); peak_month = 0; rows = []
    for i, m in enumerate(monthly, 1):
        cum += m
        if cum > peak: peak, peak_month = cum, i
        rows.append(dict(month=i, flow=m, cum=cum,
                         after_fin=cum - (fin if i >= fin_month else 0)))
    # V71.9: ذروة قبل/بعد القرار، التحسن، تكلفة تدخل مجهولة بلا معدل (ليست
    # صفرًا)، تكلفة عدم التدخل، أثر تأخير 1/3/6، فجوة نهائية — مرآة JS.
    peak_after = max(r["after_fin"] for r in rows)
    peak_month_after = next(r["month"] for r in rows if r["after_fin"] == peak_after)
    residual = max(0.0, gap - fin)
    def _delay(d):
        pa = max(r["cum"] - (fin if r["month"] >= fin_month + d else 0) for r in rows)
        return dict(months=d, fin_month=fin_month + d, peak_after=pa,
                    effect=pa - peak_after,
                    final_gap=max(0.0, gap) if fin_month + d > 6 else residual)
    delays = [_delay(d) for d in (1, 3, 6)]
    return dict(resources=resources, uses=uses, gap=gap, fin=fin, fin_month=fin_month,
                residual=residual, final_gap=residual, peak=peak, peak_month=peak_month,
                rows=rows, peak_before=peak, peak_month_before=peak_month,
                peak_after=peak_after, peak_month_after=peak_month_after,
                peak_improvement=peak - peak_after, cost_rate=cost_rate,
                intervention_cost=None if cost_rate is None else fin * cost_rate,
                intervention_cost_status=("unknown_no_cost_rate_entered_not_zero"
                    if cost_rate is None else
                    "hypothetical_financing_times_entered_cost_rate"),
                cost_of_inaction_gap=gap, cost_of_inaction_peak=peak,
                foregone_peak_reduction=peak - peak_after,
                extra_final_gap_if_no_action=gap - residual,
                delay1_peak_after=delays[0]["peak_after"],
                delay1_effect=delays[0]["effect"],
                delay1_final_gap=delays[0]["final_gap"],
                delay3_peak_after=delays[1]["peak_after"],
                delay3_effect=delays[1]["effect"],
                delay3_final_gap=delays[1]["final_gap"],
                delay6_peak_after=delays[2]["peak_after"],
                delay6_effect=delays[2]["effect"],
                delay6_final_gap=delays[2]["final_gap"],
                delay_effect=delays[0]["effect"], delays=delays,
                peak_frozen_calendar=7.177, peak_diff_at_reference=0.163, peak_diff=round(7.177-peak,3), peak_ref_flat=7.014,
                shocks=dict(suez=-0.6, tourism=-1.5, remit=-1.5, total=-3.6))

PEAK_NOTE_AR = ("إفصاح الذروة: الذروة المسطحة هنا 7.014 عند المرجع (إضافة=0) مقابل "
                "7.177 بتقويم المحرك المجمد، والفرق 0.163 معلن للمطابقة؛ "
                "ذروة السيناريو تتحرك مع الإضافة.")
PEAK_NOTE_EN = ("Peak disclosure: flat-timing peak here is 7.014 at the reference "
                "(extra=0) vs 7.177 in the frozen engine calendar, difference "
                "0.163 disclosed for reconciliation; a scenario peak shifts "
                "with the extra.")

def financing_summary(fx):
    """V71.9 مرآة JS: ملخص تمويل موحد؛ الجزئي بلا توقيت لا يختلق تحسنًا،
    وتكلفة التدخل مجهولة بلا معدل مُدخل — ليست صفرًا."""
    fx = fx if isinstance(fx, dict) else {}
    def num(*keys):
        for k in keys:
            v = fx.get(k)
            if isinstance(v, (int, float)) and not isinstance(v, bool) \
                    and math.isfinite(v):
                return v
        return None
    def integer(*keys):
        for k in keys:
            v = fx.get(k)
            if isinstance(v, int) and not isinstance(v, bool):
                return v
        return None
    gap, fin = num("gap"), num("fin")
    residual = num("residual", "final_gap", "finalGap")
    peak_before = num("peak_before", "peakBefore", "peak")
    peak_month_before = integer("peak_month_before", "peakMonthBefore",
                                "peak_month", "peakMonth")
    peak_after = num("peak_after", "peakAfter")
    peak_month_after = integer("peak_month_after", "peakMonthAfter")
    if peak_after is None and fx.get("rows"):
        best = max(fx["rows"], key=lambda r: r.get("after_fin", r.get("afterFin", -1e18)))
        peak_after = best.get("after_fin", best.get("afterFin"))
        peak_month_after = best.get("month")
    if peak_after is None:
        peak_after = peak_before
    if peak_month_after is None:
        peak_month_after = peak_month_before
    improvement = (peak_before - peak_after
                   if peak_before is not None and peak_after is not None else None)
    cost_rate = num("cost_rate", "costRate")
    intervention = num("intervention_cost", "interventionCost")
    if intervention is None and cost_rate is not None and fin is not None:
        intervention = fin * cost_rate
    delays = []
    for d in (1, 3, 6):
        delays.append(dict(
            months=d,
            peak_after=num(f"delay{d}_peak_after", f"delay{d}PeakAfter"),
            effect=num(f"delay{d}_effect", f"delay{d}Effect"),
            final_gap=num(f"delay{d}_final_gap", f"delay{d}FinalGap")))
    return dict(gap=gap, fin=fin, fin_month=integer("fin_month", "finMonth"),
                residual=residual, final_gap=residual,
                peak_before=peak_before, peak_month_before=peak_month_before,
                peak_after=peak_after, peak_month_after=peak_month_after,
                peak_improvement=improvement, cost_rate=cost_rate,
                intervention_cost=intervention,
                intervention_cost_status=(
                    "unknown_no_cost_rate_entered_not_zero" if intervention is None
                    else fx.get("intervention_cost_status")
                    or "hypothetical_financing_times_entered_cost_rate"),
                cost_of_inaction_gap=num("cost_of_inaction_gap",
                                         "costOfInactionGap") if num(
                    "cost_of_inaction_gap", "costOfInactionGap") is not None else gap,
                cost_of_inaction_peak=num("cost_of_inaction_peak",
                                          "costOfInactionPeak") if num(
                    "cost_of_inaction_peak", "costOfInactionPeak") is not None
                else peak_before,
                foregone_peak_reduction=num("foregone_peak_reduction",
                                            "foregonePeakReduction")
                if num("foregone_peak_reduction", "foregonePeakReduction")
                is not None else improvement,
                delays=delays)

def financing_lines(fx, lang="ar", prefix=None):
    """سطور التمويل الإلزامية بترتيب رقمي واحد عربي/إنجليزي (مرآة JS)."""
    f = financing_summary(fx); en = lang == "en"; sc = prefix == "scenario"
    F = lambda v: f"{v:,.3f}" if v is not None else "—"
    M = lambda v: "-" if v is None else v
    if f["intervention_cost"] is None:
        cost = ("unknown — no cost rate entered (not zero)" if en
                else "مجهولة — لا معدل تكلفة مُدخل (ليست صفرًا)")
    else:
        cost = (F(f["intervention_cost"]) + (" USD bn (hypothetical: financing × entered cost rate " if en else " مليار دولار (افتراضي: التمويل × معدل التكلفة المُدخل ")
                + F(f["cost_rate"]) + (" per bn)" if en else " لكل مليار)"))
    delay = ("; " if en else "؛ ").join(
        (f"+{d['months']} months: timing unknown" if en
         else f"+{d['months']} أشهر: التوقيت مجهول") if d["peak_after"] is None else
        (f"+{d['months']}{' month peak ' if d['months']==1 else ' months peak '}"
         f"{F(d['peak_after'])} (effect {F(d['effect'])}, final gap {F(d['final_gap'])})" if en
         else f"+{d['months']}{' شهر ذروة ' if d['months']==1 else ' أشهر ذروة '}"
         f"{F(d['peak_after'])} (الأثر {F(d['effect'])}، فجوة نهائية {F(d['final_gap'])})")
        for d in f["delays"])
    if en:
        return [
            ("Scenario peak before decision: " if sc else "Peak before decision: ")
            + f"{F(f['peak_before'])} USD bn (month {M(f['peak_month_before'])})",
            ("Scenario peak after decision: " if sc else "Peak after decision: ")
            + f"{F(f['peak_after'])} USD bn (month {M(f['peak_month_after'])})",
            ("Scenario peak improvement: " if sc else "Peak improvement: ")
            + f"{F(f['peak_improvement'])} USD bn",
            ("Scenario final gap: " if sc else "Final gap after financing: ")
            + f"{F(f['final_gap'])} USD bn",
            ("Scenario intervention cost: " if sc else "Intervention cost: ") + cost,
            ("Scenario cost of inaction: gap stays " if sc
             else "Cost of inaction: gap stays ")
            + f"{F(f['cost_of_inaction_gap'])} USD bn and peak stays "
              f"{F(f['cost_of_inaction_peak'])} USD bn (foregone peak reduction "
              f"{F(f['foregone_peak_reduction'])} USD bn)",
            ("Scenario delay effect: " if sc else "Delay effect: ") + delay + " USD bn"]
    return [
        ("ذروة سيناريوك قبل القرار: " if sc else "الذروة قبل القرار: ")
        + f"{F(f['peak_before'])} مليار دولار (شهر {M(f['peak_month_before'])})",
        ("ذروة سيناريوك بعد القرار: " if sc else "الذروة بعد القرار: ")
        + f"{F(f['peak_after'])} مليار دولار (شهر {M(f['peak_month_after'])})",
        ("تحسّن ذروة سيناريوك: " if sc else "تحسّن الذروة: ")
        + f"{F(f['peak_improvement'])} مليار دولار",
        ("الفجوة النهائية بسيناريوك: " if sc else "الفجوة النهائية بعد التمويل: ")
        + f"{F(f['final_gap'])} مليار دولار",
        ("تكلفة تدخل سيناريوك: " if sc else "تكلفة التدخل: ") + cost,
        ("تكلفة عدم تدخل سيناريوك: تبقى الفجوة " if sc
         else "تكلفة عدم التدخل: تبقى الفجوة ")
        + f"{F(f['cost_of_inaction_gap'])} مليار دولار والذروة "
          f"{F(f['cost_of_inaction_peak'])} مليار دولار (خفض ذروة مفقود "
          f"{F(f['foregone_peak_reduction'])} مليار دولار)",
        ("أثر تأخير سيناريوك: " if sc else "أثر التأخير: ") + delay + " مليار دولار"]

REF_ENERGY_BILL_USD = 3.144  # 30M*95$ + 21M*14$ — داخل استخدامات fx_ref أصلًا
def whatif(oil_shock=20.0, gas_shock=40.0, fx_shock=10.0, fin=2.0, fin_month=5, cost_rate=None):
    """ماذا لو بلا ازدواج: الإضافة = فاتورة سيناريو المستخدم بالدولار − 3.144.
    عند الصدمات المرجعية (نفط +26.667%، غاز +40%) الفجوة 2.744. صدمة الصرف
    تغيّر العبء بالجنيه لا الاحتياج بالدولار."""
    for _v in (oil_shock, gas_shock, fx_shock, fin, fin_month):
        if isinstance(_v, bool) or not isinstance(_v, (int, float)) or not math.isfinite(_v):
            raise TypeError("whatif inputs must be finite numbers")
    # V71 parity with JS EC.whatif: unified clamping at boundaries
    if oil_shock <= -100 or gas_shock <= -100 or fx_shock <= -100:
        raise ValueError("whatif: shocks must be > -100%")
    fin = max(0.0, float(fin))
    fin_month = min(6, max(1, round(fin_month)))
    oil = decompose(30,75,50,30,75*(1+oil_shock/100),50*(1+fx_shock/100))
    gas = decompose(21,10,50,21,10*(1+gas_shock/100),50*(1+fx_shock/100))
    bill_usd = (30*75*(1+oil_shock/100) + 21*10*(1+gas_shock/100)) / 1000
    extra = bill_usd - REF_ENERGY_BILL_USD
    cr = cost_rate if (isinstance(cost_rate, (int, float))
                       and not isinstance(cost_rate, bool)
                       and math.isfinite(cost_rate) and cost_rate >= 0) else None
    return dict(oil=oil, gas=gas, bill_usd=bill_usd, extra_usd=extra,
                fx=fx_ref(fin=fin, fin_month=fin_month, extra=extra, cost_rate=cr))

def _finite_nonneg(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) and v >= 0

def rank_alternatives(alts, gap=2.0, peak=3.0, peak_month=2, horizon=6):
    """ترتيب اقتصادي بلا حسم أبجدي؛ التعادل الكامل يُعلن بلا اختيار صامت.
    تكلفة/مبلغ سالب مرفوض؛ شهر بعد الأفق لا يخفض فجوة/ذروة داخل الأفق."""
    if not _finite_nonneg(gap) or not _finite_nonneg(peak):
        raise ValueError("gap/peak must be finite >= 0")
    if not isinstance(peak_month, int) or isinstance(peak_month, bool) or peak_month < 1 \
            or not isinstance(horizon, int) or isinstance(horizon, bool) or horizon < peak_month:
        raise ValueError("peak_month/horizon integers, 1 <= peak_month <= horizon")
    scored = []
    for i, a in enumerate(alts):
        if not isinstance(a, dict) or not _finite_nonneg(a.get("amount")):
            raise ValueError(f"alternative {i}: amount must be finite >= 0")
        if not isinstance(a.get("month"), int) or isinstance(a.get("month"), bool) or a["month"] < 1:
            raise ValueError(f"alternative {i}: month must be an integer >= 1")
        if a.get("cost") is not None and not _finite_nonneg(a.get("cost")):
            raise ValueError(f"alternative {i}: cost must be finite >= 0 or None (unknown)")
        after = a["month"] > horizon
        scored.append({**a,
            "residual": gap if after else max(0.0, gap - a["amount"]),
            "peak_residual": max(0.0, peak - a["amount"])
                if not after and a["month"] <= peak_month else peak,
            "cost_known": a.get("cost") is not None, "after_horizon": after})
    def dominated(s):
        return any(o is not s and o["residual"] <= s["residual"]
                   and o["peak_residual"] <= s["peak_residual"]
                   and (o.get("cost") if o.get("cost") is not None else 1e18)
                       <= (s.get("cost") if s.get("cost") is not None else 1e18)
                   and o["month"] <= s["month"]
                   and (o["residual"] < s["residual"] or o["peak_residual"] < s["peak_residual"]
                        or (o.get("cost") if o.get("cost") is not None else 1e18)
                           < (s.get("cost") if s.get("cost") is not None else 1e18)
                        or o["month"] < s["month"]) for o in scored)
    for s in scored: s["dominated"] = dominated(s)
    if not scored: return dict(scored=scored, choice=None, tied=[])
    key = lambda s: (s["residual"], s["peak_residual"], 0 if s["cost_known"] else 1,
                     s.get("cost") or 0, s["month"])
    ordered = sorted(scored, key=key)
    top = [s for s in ordered if key(s) == key(ordered[0])]
    return dict(scored=scored, choice=top[0] if len(top) == 1 else None,
                tied=top if len(top) > 1 else [])

def min_financing(gap, target):
    if not _finite_nonneg(gap) or not _finite_nonneg(target):
        raise ValueError("min_financing: gap and target must be finite >= 0")
    return max(0.0, gap - target)

def delay_loss(a, delay, gap=2.0, peak=3.0, peak_month=2):
    if not isinstance(a, dict) or not _finite_nonneg(a.get("amount")) \
            or not isinstance(a.get("month"), int) or isinstance(a.get("month"), bool) \
            or a["month"] < 1 or not isinstance(delay, int) or isinstance(delay, bool) \
            or delay < 0 or not _finite_nonneg(peak):
        raise ValueError("delay_loss: amount/peak finite >= 0, month int >= 1, delay int >= 0")
    before = max(0.0, peak - a["amount"]) if a["month"] <= peak_month else peak
    after = max(0.0, peak - a["amount"]) if a["month"] + delay <= peak_month else peak
    return after - before

def _valid_date(s):
    import datetime, re
    if not isinstance(s, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", s):
        return False
    try:
        datetime.date.fromisoformat(s); return True
    except ValueError:
        return False

def common_rebase(a, b):
    """إسقاط NaN/غير المنتهي، تكرار الفترة الأخير يفوز، فرز، أساس 100."""
    def clean(lst):
        m = {}
        for h in lst or []:
            if isinstance(h, (list, tuple)) and len(h) >= 2 and _valid_date(h[0]) \
                    and isinstance(h[1], (int, float)) and not isinstance(h[1], bool) \
                    and math.isfinite(h[1]):
                m[h[0]] = h[1]
        return m
    ma, mb = clean(a), clean(b)
    common = sorted(d for d in ma if d in mb)
    while common and (ma[common[0]] == 0 or mb[common[0]] == 0):
        common = common[1:]
    if len(common) < 2:
        return dict(common=[], a=[], b=[], a_raw=[], b_raw=[])
    a0, b0 = ma[common[0]], mb[common[0]]
    return dict(common=common,
                a=[[d, ma[d]/a0*100] for d in common],
                b=[[d, mb[d]/b0*100] for d in common],
                a_raw=[[d, ma[d]] for d in common],
                b_raw=[[d, mb[d]] for d in common])

def transform_series(pts, tr):
    clean = [[p[0], p[1]] for p in (pts or [])
             if isinstance(p, (list, tuple)) and len(p) >= 2
             and isinstance(p[1], (int, float)) and not isinstance(p[1], bool)
             and math.isfinite(p[1])]
    if tr == "base100":
        return [[p[0], p[1]/clean[0][1]*100] for p in clean] if clean and clean[0][1] != 0 else []
    if tr == "growth":  # مقام صفر = فجوة محذوفة، لا نمو 0%
        return [[clean[i][0], (clean[i][1]/clean[i-1][1]-1)*100]
                for i in range(1, len(clean)) if clean[i-1][1] != 0]
    if tr == "ma3":
        return [[clean[i][0], (clean[i-2][1]+clean[i-1][1]+clean[i][1])/3]
                for i in range(2, len(clean))]
    return clean

def parse_import_number(v):
    """رقم عشري صارم: أرقام عربية وفاصلة ٫ مقبولة؛ hex/Infinity/زوائد مرفوضة."""
    import re
    if isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        return float(v) if math.isfinite(v) else None
    if not isinstance(v, str):
        return None
    t = v.strip()
    for src, dst in (("٠١٢٣٤٥٦٧٨٩", "0123456789"), ("۰۱۲۳۴۵۶۷۸۹", "0123456789")):
        t = t.translate(str.maketrans(src, dst))
    t = t.replace("٫", ".").replace("٬", "")
    if re.fullmatch(r"[+-]?\d{1,3}(,\d{3})+(\.\d+)?", t):
        t = t.replace(",", "")
    if not re.fullmatch(r"[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?", t):
        return None
    n = float(t)
    return n if math.isfinite(n) else None

def _finite_any(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

# ---------- تعلم آلي (stdlib): M0 / Drift / MA3 / Holt / Ridge ----------
def _solve(A, b):
    n = len(b); M = [row[:] + [b[i]] for i, row in enumerate(A)]
    for c in range(n):
        piv = max(range(c, n), key=lambda r: abs(M[r][c]))
        if abs(M[piv][c]) < 1e-12: return None
        M[c], M[piv] = M[piv], M[c]
        for r in range(n):
            if r == c: continue
            f = M[r][c] / M[c][c]
            for k in range(c, n+1): M[r][k] -= f * M[c][k]
    return [M[i][n] / M[i][i] for i in range(n)]

def ridge_lag(train, lam=1.0, lags=3):
    """انحدار ريدج على فروق أولى (ليست لوغاريتمية)، بدء بعد إبطاءات كاملة."""
    if not isinstance(train, (list, tuple)) or len(train) < lags + 9 \
            or any(not isinstance(v, (int, float)) or isinstance(v, bool)
                   or not math.isfinite(v) for v in train):
        return None
    X, y = [], []
    for i in range(lags + 1, len(train)):  # أقدم فرق يحتاج train[i-lags-1]، لا صفر مختلق
        X.append([1.0] + [train[i-1-k] - train[i-2-k] for k in range(lags)])
        y.append(train[i] - train[i-1])
    m = lags + 1
    A = [[0.0]*m for _ in range(m)]; b = [0.0]*m
    for x, yi in zip(X, y):
        for a in range(m):
            b[a] += x[a]*yi
            for c in range(m): A[a][c] += x[a]*x[c]
    for a in range(1, m): A[a][a] += lam
    w = _solve(A, b)
    if w is None: return None
    def predict(hist):
        if not isinstance(hist, (list, tuple)) or len(hist) < lags + 2 \
                or any(not isinstance(v, (int, float)) or isinstance(v, bool)
                       or not math.isfinite(v) for v in hist[-lags-2:]):
            return hist[-1] if hist else float("nan")
        x = [1.0] + [hist[-1-k] - hist[-2-k] for k in range(lags)]
        return hist[-1] + sum(v*wi for v, wi in zip(x, w))
    return predict

def holt_damped(train, alpha=0.3, beta=0.1, phi=0.9):
    if not isinstance(train, (list, tuple)) or len(train) < 3 \
            or any(not isinstance(v, (int, float)) or isinstance(v, bool)
                   or not math.isfinite(v) for v in train):
        return None
    level, trend = train[0], train[1] - train[0]
    for v in train[1:]:
        prev = level
        level = alpha*v + (1-alpha)*(level + phi*trend)
        trend = beta*(level-prev) + (1-beta)*phi*trend
    return lambda h=1: level + trend*phi*(1-phi**max(1,h))/(1-phi)  # V72 horizon

def _ses_fit(h):
    best = None
    for ai in range(1, 20):
        alpha = ai * 0.05
        level, sse = h[0], 0.0
        for i in range(1, len(h)):
            e = h[i] - level
            sse += e * e
            level = alpha * h[i] + (1 - alpha) * level
        if best is None or sse < best[2]:
            best = (alpha, level, sse)
    return best

def _ols(X, y):
    m = len(X[0])
    A = [[0.0]*m for _ in range(m)]; b = [0.0]*m
    for x, yi in zip(X, y):
        for a in range(m):
            b[a] += x[a]*yi
            for c in range(m):
                A[a][c] += x[a]*x[c]
    return _solve(A, b)

def _gbt_features(w):
    n = len(w)
    d = lambda k: w[n-k] - w[n-k-1]
    md = lambda k: sum(d(i+1) for i in range(k)) / k
    k12 = min(12, n-1)
    mean12 = sum(w[n-1-i] for i in range(k12)) / k12
    return [d(1), d(2), d(3), md(3), md(k12), w[n-1] - mean12]

def _gbt_fit(h):
    """جذوع معززة بالتدرج على الفروق — GBT محلي، ليس XGBoost (مرآة JS)."""
    start = max(13, len(h) - 72)
    X = [_gbt_features(h[:i]) for i in range(start, len(h))]
    y = [h[i] - h[i-1] for i in range(start, len(h))]
    if len(X) < 16:
        return None
    thr = []
    for f in range(len(X[0])):
        col = sorted(x[f] for x in X)
        vals = []
        for q in (0.25, 0.5, 0.75):
            v = col[int(q * (len(col) - 1))]
            if v not in vals:
                vals.append(v)
        thr.append(vals)
    init = sum(y) / len(y)
    pred = [init] * len(y)
    stumps, lr = [], 0.1
    for _ in range(40):
        resid = [v - pred[i] for i, v in enumerate(y)]
        best = None
        for f in range(len(X[0])):
            for t in thr[f]:
                sl = nl = sr = nr = 0
                sl = sr = 0.0
                for i in range(len(X)):
                    if X[i][f] <= t:
                        sl += resid[i]; nl += 1
                    else:
                        sr += resid[i]; nr += 1
                if nl < 3 or nr < 3:
                    continue
                gain = sl*sl/nl + sr*sr/nr
                if best is None or gain > best[4]:
                    best = (f, t, sl/nl, sr/nr, gain)
        if best is None or best[4] < 1e-12:
            break
        stumps.append(best)
        pred = [v + lr * (best[2] if X[i][best[0]] <= best[1] else best[3])
                for i, v in enumerate(pred)]
    def predict(w):
        x = _gbt_features(w)
        return init + lr * sum(st[2] if x[st[0]] <= st[1] else st[3]
                               for st in stumps)
    return predict

def _seasonal_period(step_months):
    if step_months == 1:
        return 12
    if step_months == 3:
        return 4
    if step_months and 12 % step_months == 0 and step_months < 12:
        return 12 // step_months
    return None if step_months else 7

def forecast_models():
    """V73 منافسة كاملة واعية بالأفق (مرآة JS): 11 نموذجًا مشغّلًا فعليًا
    (M0/Drift/MA3/Holt/ETS/Theta/SeasonalNaive/Ridge/AR2/تقريب
    ARMA(1,1) OLS موسوم ليس SARIMA/جذوع GBT محلية ليست XGBoost).
    SARIMA/XGBoost الحقيقيان ركضا خارجيًا بالمكتبات في منافسة V88
    (مسجلان بملف نتائج) لا في هذا المحرك stdlib؛ LSTM-GRU لم تركض.
    الحالة صريحة trained/baseline/fallback مع السبب دائمًا."""
    fb = "fallback_last_value_insufficient_training"
    def m0(h, horizon, ctx=None):
        return h[-1], "baseline_last_value", None
    def drift(h, horizon, ctx=None):
        if len(h) < 2:
            return h[-1], fb, "drift_needs_at_least_2_points"
        return (h[-1] + horizon*(h[-1]-h[0])/max(1, len(h)-1),
                "trained", None)
    def ma3(h, horizon, ctx=None):
        if len(h) < 3:
            return h[-1], fb, "ma3_needs_at_least_3_points"
        w = list(h)
        for _ in range(horizon):
            w.append(sum(w[-3:])/3)
        return w[-1], "trained", None
    def holt(h, horizon, ctx=None):
        f = holt_damped(h)
        return (f(horizon), "trained", None) if f else (
            h[-1], fb, "holt_needs_at_least_3_points")
    def ridge(h, horizon, ctx=None):
        f = ridge_lag(h[-120:])
        if not f:
            return (h[-1], fb,
                    f"ridge_needs_at_least_12_training_points_got_{min(len(h),120)}")
        w = list(h)
        for _ in range(horizon):
            w.append(f(w))
        return w[-1], "trained", None
    def ets(h, horizon, ctx=None):
        if len(h) < 3:
            return h[-1], fb, "ets_needs_at_least_3_points"
        return _ses_fit(h[-240:])[1], "trained", None
    def theta(h, horizon, ctx=None):
        if len(h) < 4:
            return h[-1], fb, "theta_needs_at_least_4_points"
        w = h[-240:]; n = len(w)
        ses = _ses_fit(w)[1]
        mt = (n - 1) / 2; mv = sum(w) / n
        num = sum((i - mt) * (v - mv) for i, v in enumerate(w))
        den = sum((i - mt) ** 2 for i in range(n))
        slope = num / den if den else 0.0
        return ses + 0.5 * slope * horizon, "trained", None
    def ar2(h, horizon, ctx=None):
        w = h[-120:]
        if len(w) < 15:
            return h[-1], fb, f"ar2_needs_at_least_15_points_got_{len(w)}"
        X = [[1.0, w[i-1], w[i-2]] for i in range(2, len(w))]
        c = _ols(X, w[2:])
        if not c or any(not math.isfinite(v) for v in c):
            return h[-1], "fallback_last_value_unstable", "ar2_ols_singular"
        out = list(w)
        for _ in range(horizon):
            v = c[0] + c[1]*out[-1] + c[2]*out[-2]
            if not math.isfinite(v) or abs(v) > 1e15:
                return (h[-1], "fallback_last_value_unstable",
                        "ar2_recursive_explosion_guard")
            out.append(v)
        return out[-1], "trained", None
    def arma(h, horizon, ctx=None):
        w = h[-240:]
        if len(w) < 25:
            return (h[-1], fb,
                    f"arma_approx_needs_at_least_25_points_got_{len(w)}")
        d = [w[i] - w[i-1] for i in range(1, len(w))]
        X1 = [[1.0, d[i-1], d[i-2], d[i-3], d[i-4]]
              for i in range(4, len(d))]
        c1 = _ols(X1, d[4:])
        if not c1:
            return (h[-1], "fallback_last_value_unstable",
                    "arma_stage1_singular")
        e = [0.0 if i < 4 else d[i] - (c1[0] + c1[1]*d[i-1] + c1[2]*d[i-2]
                                       + c1[3]*d[i-3] + c1[4]*d[i-4])
             for i in range(len(d))]
        X2 = [[1.0, d[i-1], e[i-1]] for i in range(5, len(d))]
        c2 = _ols(X2, d[5:])
        if not c2 or any(not math.isfinite(v) for v in c2):
            return (h[-1], "fallback_last_value_unstable",
                    "arma_stage2_singular")
        level, d_last, e_last = w[-1], d[-1], e[-1]
        for _ in range(horizon):
            dn = c2[0] + c2[1]*d_last + c2[2]*e_last
            if not math.isfinite(dn) or abs(dn) > 1e15:
                return (h[-1], "fallback_last_value_unstable",
                        "arma_recursive_explosion_guard")
            level += dn; d_last = dn; e_last = 0.0
        return level, "trained", None
    def gbt(h, horizon, ctx=None):
        w = h[-240:]
        if len(w) < 36:
            return h[-1], fb, f"gbt_needs_at_least_36_points_got_{len(w)}"
        f = _gbt_fit(w)
        if not f:
            return h[-1], fb, "gbt_insufficient_training_samples"
        out = list(w)
        for _ in range(horizon):
            v = out[-1] + f(out)
            if not math.isfinite(v):
                return (h[-1], "fallback_last_value_unstable",
                        "gbt_nonfinite_guard")
            out.append(v)
        return out[-1], "trained", None
    def seasonal(h, horizon, ctx=None):
        period = (ctx or {}).get("seasonal_period")
        if not period or period < 2 or len(h) < period:
            reason = ("seasonal_period_unavailable_for_frequency"
                      if not period or period < 2 else
                      f"seasonal_needs_at_least_{period}_points_got_{len(h)}")
            return h[-1], fb, reason
        out = list(h)
        for _ in range(horizon):
            out.append(out[-period])
        return out[-1], "trained", None
    return {"M0_last_value": m0, "Drift": drift, "MA3": ma3,
            "Holt_damped": holt, "Ridge_lag3": ridge, "ETS_ANN": ets,
            "Theta": theta, "AR2_OLS": ar2, "ARMA11_approx_OLS": arma,
            "GBT_stumps": gbt, "SeasonalNaive": seasonal}

def model_cards_73():
    """بطاقات النماذج: مشغّل/تقريب موسوم/غير متاح بسببه — مرآة JS."""
    rows = [
        ("M0_last_value", "baseline", "run"),
        ("Drift", "classical", "run"), ("MA3", "classical", "run"),
        ("Holt_damped", "classical", "run"),
        ("ETS_ANN", "classical", "run"), ("Theta", "classical", "run"),
        ("SeasonalNaive", "classical", "run_when_period_known"),
        ("Ridge_lag3", "ml_linear", "run"),
        ("AR2_OLS", "ml_linear", "run"),
        ("ARMA11_approx_OLS", "approximation",
         "run_labelled_approximation_not_sarima"),
        ("GBT_stumps", "ml_trees", "run_labelled_local_gbt_not_xgboost"),
        ("SARIMA", "classical",
         "offline_library_run_recorded_in_results_file_not_browser"),
        ("XGBoost", "ml_trees",
         "offline_library_run_recorded_in_results_file_not_browser"),
        ("LSTM_GRU", "deep_learning", "not_run_unavailable"),
        ("Chronos", "foundation", "historical_descriptive_only"),
    ]
    return [dict(id=i, family=f, status=st) for i, f, st in rows]

def experiment_registry_73():
    return [
        dict(id="EXP-73-01", status="run_reproducible_in_browser_and_python"),
        dict(id="EXP-73-02",
             status="documented_not_reproducible_from_snapshot"),
        dict(id="EXP-73-03", status="blocked_metadata_gap_declared"),
        dict(id="EXP-73-04", status="historical_superseded_by_exp_88"),
        dict(id="EXP-88-01", status="run_offline_recorded_adoption_frozen"),
    ]

def _model_status_label(row):
    if not row or not row["n"]:
        return "insufficient_data"
    if row["model"] == "M0_last_value":
        return "baseline_last_value"
    if row["fallback"] == 0:
        return "trained"
    if row["trained"] == 0:
        return "fallback_last_value_insufficient_training"
    return f"mixed_trained_{row['trained']}_fallback_{row['fallback']}"

def _run_cases(cases):
    """حالات مشتركة لكل النماذج: نفس تواريخ الاختبار، ترتيب معاد حسابه،
    MAE/RMSE/انحياز/دقة اتجاه (امتناع عند غياب اتجاه)، وتنبؤات OOS محفوظة
    لمختبر V74 الهجين."""
    models = forecast_models()
    acc = {k: dict(model=k, errs=[], sq=[], bias=[], dir_hit=0, dir_n=0,
                   trained=0, fallback=0, baseline=0, reasons={})
           for k in models}
    oos = []
    for c in cases:
        row = dict(actual=c["actual"], last_known=c["hist"][-1],
                   horizon=c["horizon"], target=c.get("target"),
                   origin=c.get("origin"),
                   origin_moment=c.get("origin_moment"),
                   actual_available=c.get("actual_available"),
                   actual_first_available=c.get("actual_first_available"),
                   actual_vintages=c.get("actual_vintages"),
                   preds={}, statuses={})
        for name, fn in models.items():
            pred, status, reason = fn(
                c["hist"], c["horizon"],
                {"seasonal_period": c.get("seasonal_period")})
            if not math.isfinite(pred):
                continue
            row["preds"][name] = pred
            row["statuses"][name] = status
            a = acc[name]
            a["errs"].append(abs(pred - c["actual"]))
            a["sq"].append((pred - c["actual"]) ** 2)
            a["bias"].append(pred - c["actual"])
            da = c["actual"] - row["last_known"]
            dp = pred - row["last_known"]
            if da != 0 and dp != 0:
                a["dir_n"] += 1
                if (dp > 0) == (da > 0):
                    a["dir_hit"] += 1
            if status == "trained":
                a["trained"] += 1
            elif status == "baseline_last_value":
                a["baseline"] += 1
            else:
                a["fallback"] += 1
                if reason:
                    a["reasons"][reason] = a["reasons"].get(reason, 0) + 1
        oos.append(row)
    out = []
    for a in acc.values():
        mean = lambda x: sum(x)/len(x) if x else None
        row = dict(model=a["model"], n=len(a["errs"]), mae=mean(a["errs"]),
                   rmse=(math.sqrt(mean(a["sq"])) if a["sq"] else None),
                   bias=mean(a["bias"]),
                   dir_acc=(a["dir_hit"]/a["dir_n"] if a["dir_n"] else None),
                   dir_n=a["dir_n"], trained=a["trained"],
                   fallback=a["fallback"], baseline=a["baseline"],
                   fallback_reasons=a["reasons"])
        row["status"] = _model_status_label(row)
        out.append(row)
    out = sorted(out, key=lambda r: r["mae"] if r["mae"] is not None else 1e18)
    for r in out:
        r["_oos"] = oos
    return out

def ml_backtest(values, min_train=60, horizon=1):
    """بلا فحص إتاحة — نقطي فقط؛ الواجهة تستخدم series_backtest."""
    vals = list(values) if isinstance(values, (list, tuple)) else []
    H = max(1, int(horizon) if isinstance(horizon, (int, float)) else 1)
    start = max(3, int(min_train) if isinstance(min_train, (int, float)) else 0)
    cases = []
    for i in range(start, len(vals) - H + 1):
        hist, actual = vals[:i], vals[i+H-1]
        if not _finite_any(actual) or any(not _finite_any(v) for v in hist):
            continue
        cases.append(dict(hist=hist, actual=actual, horizon=H,
                          seasonal_period=None))
    capped = cases[-1000:]
    out = _run_cases(capped)
    for r in out:
        r["horizon"] = H
        r["cases_capped"] = len(cases) - len(capped)
    return out

def _step_months(periods):
    if len(periods) > 1 and all(d[8:] == "01" for d in periods):
        keys = [int(d[:4])*12 + int(d[5:7]) - 1 for d in periods]
        diffs = [b - a for a, b in zip(keys, keys[1:]) if b - a > 0]
        if diffs:
            return min(diffs)
    return None

def _add_periods(d, steps, step_months):
    if step_months:
        k = int(d[:4])*12 + int(d[5:7]) - 1 + steps*step_months
        y, m = divmod(k, 12)
        return f"{y}-{m+1:02d}-{d[8:]}"
    import datetime
    return (datetime.date.fromisoformat(d)
            + datetime.timedelta(days=steps)).isoformat()

def _steps_between(a, b, step_months):
    if step_months:
        ka = int(a[:4])*12 + int(a[5:7]) - 1
        kb = int(b[:4])*12 + int(b[5:7]) - 1
        return (kb - ka) / step_months
    import datetime
    return (datetime.date.fromisoformat(b)
            - datetime.date.fromisoformat(a)).days

def _consecutive(a, b, step_months):
    return _steps_between(a, b, step_months) == 1 and (
        not step_months or a[8:] == b[8:])

def ml_backtest_avail(points, min_train=40, horizons=None):
    """V72 إصلاح الأفق: التنبؤ يمتد عبر فجوة الإتاحة الفعلية كلها (دبي
    خطوتان) لا خطوة واحدة تُقارن بهدف أبعد. fail-closed للإتاحة، نسخ
    كما-معروف، إبطاءات تقويمية متتالية أو تُستبعد الخطوة."""
    if horizons:
        return ml_backtest_horizons(points, min_train=min_train,
                                    horizons=horizons)
    clean = [list(p) for p in (points or [])
             if isinstance(p, (list, tuple)) and len(p) >= 3
             and _valid_date(p[0]) and _valid_date(p[2]) and _finite_any(p[1])]
    periods = sorted({p[0] for p in clean})
    step_months = _step_months(periods)
    need = max(3, int(min_train) if isinstance(min_train, (int, float)) else 0)
    excluded, gaps, cases = 0, [], []
    for target in periods:
        vintages = sorted([p for p in clean if p[0] == target],
                          key=lambda p: p[2])
        actual = vintages[-1][1]
        by_period = {}
        for x in clean:
            if x[0] >= target or not x[2] < target:
                continue
            if x[0] not in by_period or x[2] > by_period[x[0]][2]:
                by_period[x[0]] = x
        known = [by_period[d] for d in sorted(by_period)]
        run = [known[-1]] if known else []
        for i in range(len(known) - 2, -1, -1):
            if _consecutive(known[i][0], run[0][0], step_months):
                run.insert(0, known[i])
            else:
                break
        if len(run) < need:
            excluded += 1
            continue
        gap = _steps_between(run[-1][0], target, step_months)
        if gap < 1:
            excluded += 1
            continue
        gaps.append(gap)
        cases.append(dict(hist=[x[1] for x in run], actual=actual,
                          horizon=int(gap), target=target,
                          origin=run[-1][0], origin_moment=target,
                          actual_available=vintages[-1][2],
                          actual_first_available=vintages[0][2],
                          actual_vintages=[[v[2], v[1]] for v in vintages],
                          seasonal_period=_seasonal_period(step_months)))
    capped = cases[-1000:]
    out = _run_cases(capped)
    gaps.sort()
    for r in out:
        r["excluded_steps"] = excluded
        r["cases"] = len(capped)
        r["cases_capped"] = len(cases) - len(capped)
        r["horizon_steps"] = gaps[len(gaps)//2] if gaps else None
        r["horizon_max"] = gaps[-1] if gaps else None
        r["method"] = "recursive_horizon_aware_effective_gap"
    return out

def ml_backtest_horizons(points, min_train=40, horizons=(1, 3, 6, 12),
                         availability="documented", as_of=None):
    """V72 تقييم لكل أفق 1/3/6/12 فترة حيث تسمح البيانات (مرآة JS):
    الأصل أول إتاحة لآخر معروف، تدريب بنسخ متاحة حتى تلك اللحظة، هدف
    بعد horizon فترة نتيجته غير منشورة قبل الأصل، نفس الحالات لكل
    النماذج، n<3 بيانات غير كافية معلنة بلا MAE."""
    assumed = availability == "assumed_period_start"
    clean = []
    for p in points or []:
        if not isinstance(p, (list, tuple)) or len(p) < 2 \
                or not _valid_date(p[0]) or not _finite_any(p[1]):
            continue
        if assumed:
            clean.append([p[0], p[1], p[0]])
        elif len(p) >= 3 and _valid_date(p[2]):
            clean.append([p[0], p[1], p[2]])
    periods = sorted({p[0] for p in clean})
    step_months = _step_months(periods)
    need = max(3, int(min_train) if isinstance(min_train, (int, float)) else 0)
    by_all = {}
    for x in clean:
        by_all.setdefault(x[0], []).append(x)
    for v in by_all.values():
        v.sort(key=lambda p: p[2])
    vals = [p[1] for p in clean]
    degenerate = bool(vals) and (
        sum(1 for v in vals if v != 0)/len(vals) < 0.05
        or len(set(vals)) < 3)
    results = []
    for H in horizons:
        H = max(1, int(H))
        cases, excluded = [], 0
        for origin in periods:
            origin_moment = by_all[origin][0][2]
            target = _add_periods(origin, H, step_months)
            tv = by_all.get(target)
            if not tv or not tv[0][2] > origin_moment:
                excluded += 1
                continue
            by_period = {}
            for x in clean:
                if x[0] > origin or x[2] > origin_moment:
                    continue
                if x[0] not in by_period or x[2] > by_period[x[0]][2]:
                    by_period[x[0]] = x
            known = [by_period[d] for d in sorted(by_period)]
            run = [known[-1]] if known and known[-1][0] == origin else []
            for i in range(len(known) - 2, -1, -1):
                if not run:
                    break
                if _consecutive(known[i][0], run[0][0], step_months):
                    run.insert(0, known[i])
                else:
                    break
            if len(run) < need:
                excluded += 1
                continue
            # V87.1: مع as_of التقييم بأحدث نسخة متاحة حتى لحظة التقييم
            # فقط؛ مراجعة مستقبلية لا تغيّر MAE قبل إتاحتها (مرآة JS).
            scoring = [v for v in tv if v[2] <= as_of] if as_of else tv
            if not scoring:
                excluded += 1
                continue
            cases.append(dict(hist=[x[1] for x in run], actual=scoring[-1][1],
                              horizon=H, target=target, origin=origin,
                              origin_moment=origin_moment,
                              actual_available=scoring[-1][2],
                              actual_first_available=tv[0][2],
                              actual_vintages=[[v[2], v[1]] for v in tv],
                              seasonal_period=_seasonal_period(step_months)))
        capped = cases[-500:]
        models = _run_cases(capped)
        insufficient = len(capped) < 3
        if insufficient:
            for m in models:
                m["mae"] = m["rmse"] = m["bias"] = m["dir_acc"] = None
                m["status"] = "insufficient_data"
        best = None
        if not insufficient and not degenerate and models and (
                len(models) == 1
                or abs(models[0]["mae"] - models[1]["mae"]) > 1e-12):
            best = models[0]["model"]
        results.append(dict(
            horizon=H, unit="periods",
            months_equivalent=H*step_months if step_months else None,
            n=len(capped), excluded=excluded,
            cases_capped=len(cases) - len(capped),
            targets=(dict(first=capped[0]["target"],
                          last=capped[-1]["target"]) if capped else None),
            origins=(dict(first=capped[0]["origin"],
                          last=capped[-1]["origin"]) if capped else None),
            status="insufficient_data" if insufficient else "evaluated",
            seasonal_period=_seasonal_period(step_months),
            oos=(models[0]["_oos"] if models else []),
            models=[{k: v for k, v in m.items() if k != "_oos"}
                    for m in models], best=best,
            tie=bool(not insufficient and not degenerate and not best)))
    return dict(
        horizons=results, step_months=step_months,
        frequency=("monthly" if step_months == 1 else
                   "quarterly" if step_months == 3 else
                   "annual" if step_months == 12 else
                   f"every_{step_months}_months" if step_months else "daily"),
        availability=("assumed_period_start_no_documented_availability"
                      if assumed else "documented_available_date"),
        min_train=need, degenerate=degenerate,
        method="per_horizon_11_models_M0_Drift_MA3_Holt_ETS_Theta_SeasonalNaive_Ridge_AR2_ARMA11approx_GBTstumps_same_cases_availability_aware",
        origin="first availability of last known period; training vintages available by then only",
        approved_forecasts=0)

def series_backtest(series, horizons=(1, 3, 6, 12), min_train=None):
    """V72 مسار موحد للشخصية والمرخصة (مرآة JS): لا نتيجة تختلف بمدخل."""
    series = series if isinstance(series, dict) else {}
    history = series.get("history") or []
    personal = bool(series.get("personal"))
    if min_train is None:
        min_train = (min(40, max(3, len(history)//2)) if personal else 40)
    result = ml_backtest_horizons(
        history, min_train=min_train, horizons=horizons,
        availability="assumed_period_start" if personal else "documented")
    result["personal"] = personal
    result["series_id"] = series.get("series_id")
    result["history_length"] = len(history)
    result["effective"] = (None if personal
                           else ml_backtest_avail(history, min_train))
    return result


# V74 مختبر هجين بحثي (مرآة JS) — صفر توقعات معتمدة، الاعتماد مجمد ما لم
# تتحقق معايير معلنة مسبقًا. الأوزان/التكديس/المعايرة من حالات OOS سابقة
# هدفها <= أصل الحالة فقط (بلا تسرب)، والمقارنة مع M0 على نفس الحالات.
def adoption_criteria_74():
    return dict(
        rule="adopt_only_if_all_met_else_frozen",
        criteria=[
            "beats_M0_MAE_at_all_horizons_1_3_6_12_on_same_cases",
            "diebold_mariano_hac_p_lt_0.05_at_at_least_3_of_4_horizons",
            "sign_flip_placebo_p_lt_0.05_at_at_least_3_of_4_horizons",
            "replicated_on_at_least_8_of_12_licensed_series_ge80_points",
            "conformal_coverage_within_5pp_of_nominal_at_80_and_90"],
        approved_forecasts=0,
        blending_adoption="frozen_unless_all_criteria_met")

def _eligible_past(oos, i):
    """V81.1 منع تسرب المراجعات المستقبلية (مرآة JS): لا تدخل حالة OOS
    تدريب الهجين/أوزانه/معايرته إلا بعد تاريخ إتاحة نسخة قيمتها الفعلية
    مقارنة بلحظة معرفة الحالة الحالية."""
    cur = oos[i]
    out = []
    for j in range(i):
        c = oos[j]
        if cur.get("origin_moment") and (c.get("actual_first_available")
                                         or c.get("actual_available")):
            if (c.get("actual_first_available")
                    or c["actual_available"]) <= cur["origin_moment"]:
                out.append(j)
        elif cur.get("origin") and c.get("target"):
            if c["target"] <= cur["origin"]:
                out.append(j)
        elif j < i - max(1, cur.get("horizon") or 1):
            out.append(j)
    return out

def _actual_as_of(c, moment):
    """القيمة الفعلية كما عُرفت لحظة التدريب (أحدث نسخة متاحة وقتها)."""
    vintages = (c or {}).get("actual_vintages")
    if not vintages:
        return (c or {}).get("actual")
    v = None
    for av, val in vintages:
        if not moment or av <= moment:
            v = val
    return v

def _dm_test(diffs, lag):
    n = len(diffs)
    if n < 12:
        return dict(stat=None, p=None, n=n)
    mean = sum(diffs) / n
    dev = [d - mean for d in diffs]
    varr = sum(d * d for d in dev) / n
    for l in range(1, min(lag, n - 1) + 1):
        cov = sum(dev[i] * dev[i - l] for i in range(l, n))
        varr += 2 * (1 - l / (lag + 1)) * cov / n
    if not varr > 0:
        return dict(stat=None, p=None, n=n, mean_diff=mean)
    stat = mean / math.sqrt(varr / n)
    p = 2 * (1 - 0.5 * (1 + math.erf(abs(stat) / math.sqrt(2))))
    return dict(stat=stat, p=p, n=n, mean_diff=mean)

def _placebo_p(diffs, seed=20261222):
    n = len(diffs)
    if n < 12:
        return None
    obs = abs(sum(diffs) / n)
    s = seed & 0xFFFFFFFF
    hits = 0
    for _ in range(999):
        t = 0.0
        for d in diffs:
            s = (s * 1664525 + 1013904223) & 0xFFFFFFFF
            t += d if s / 4294967296 < 0.5 else -d
        if abs(t / n) >= obs:
            hits += 1
    return (hits + 1) / 1000

def _conformal_q(resids, level):
    if not resids:
        return None
    srt = sorted(resids)
    k = min(len(srt), math.ceil((len(srt) + 1) * level))
    return srt[k - 1]

def hybrid_lab_74(backtest, min_past=24):
    horizons = (backtest or {}).get("horizons") or []
    results = []
    for hz in horizons:
        oos = [r for r in (hz.get("oos") or [])
                if r.get("preds", {}).get("M0_last_value") is not None]
        models = []
        for r in oos:
            for m in r["preds"]:
                if m not in models:
                    models.append(m)
        def usable(r, m):
            return (r["preds"].get(m) is not None
                    and r["statuses"].get(m) not in (
                        "fallback_last_value_insufficient_training",
                        "fallback_last_value_unstable"))
        P = {k: [] for k in ("EqualWeight", "InverseMAE",
                              "DynamicInverseMAE2", "StackingRidge",
                              "ResidualGBT")}
        weight_hist = {"InverseMAE": [], "DynamicInverseMAE2": []}
        stack = None; stack_at = -1
        resid_model = None; resid_at = -1
        def past_mae(past, m, moment=None):
            vals = []
            for j in past:
                if not usable(oos[j], m):
                    continue
                a = _actual_as_of(oos[j], moment)
                if a is not None:
                    vals.append(abs(oos[j]["preds"][m] - a))
            return sum(vals) / len(vals) if len(vals) >= 12 else None
        for i, r in enumerate(oos):
            act = [m for m in models if usable(r, m)]
            P["EqualWeight"].append(
                sum(r["preds"][m] for m in act) / len(act) if act else None)
            past = _eligible_past(oos, i)
            for method, power, window in (("InverseMAE", 1, None),
                                          ("DynamicInverseMAE2", 2, 36)):
                if len(past) < min_past:
                    P[method].append(None); continue
                win = past[-window:] if window else past
                ws = {}
                for m in act:
                    mae = past_mae(win, m, r.get("origin_moment"))
                    if mae is not None:
                        ws[m] = 1 / (mae + 1e-9) ** power
                tot = sum(ws.values())
                if not tot:
                    P[method].append(None); continue
                ws = {m: w / tot for m, w in ws.items()}
                weight_hist[method].append(ws)
                P[method].append(sum(w * r["preds"][m]
                                     for m, w in ws.items()))
            feats = [m for m in models if m != "M0_last_value"]
            if len(past) >= 36:
                if stack is None or i - stack_at >= 6:
                    X, y = [], []
                    for j in past:
                        c = oos[j]
                        if any(not usable(c, m) for m in feats):
                            continue
                        a = _actual_as_of(c, r.get("origin_moment"))
                        if a is None:
                            continue
                        X.append([c["preds"][m] - c["preds"]["M0_last_value"]
                                  for m in feats])
                        y.append(a - c["preds"]["M0_last_value"])
                    if len(X) >= 36:
                        mm = len(feats)
                        A = [[0.0]*mm for _ in range(mm)]; b = [0.0]*mm
                        for x, yi in zip(X, y):
                            for a in range(mm):
                                b[a] += x[a] * yi
                                for c_ in range(mm):
                                    A[a][c_] += x[a] * x[c_]
                        for a in range(mm):
                            A[a][a] += 10  # lambda=10 declared
                        w = _solve(A, b)
                        stack = (feats, w) if w else None
                        stack_at = i
                P["StackingRidge"].append(
                    r["preds"]["M0_last_value"] + sum(
                        stack[1][k] * (r["preds"][m]
                                       - r["preds"]["M0_last_value"])
                        for k, m in enumerate(stack[0]))
                    if stack and all(usable(r, m) for m in stack[0])
                    else None)
            else:
                P["StackingRidge"].append(None)
            if len(past) >= 48:
                if resid_model is None or i - resid_at >= 6:
                    rows = []
                    for j in past[-120:]:
                        c = oos[j]
                        if any(not usable(c, m) for m in feats):
                            continue
                        a = _actual_as_of(c, r.get("origin_moment"))
                        if a is None:
                            continue
                        rows.append((
                            [c["preds"][m] - c["preds"]["M0_last_value"]
                             for m in feats],
                            a - c["preds"]["M0_last_value"]))
                    if len(rows) >= 48:
                        thr = []
                        for f in range(len(feats)):
                            col = sorted(rr[0][f] for rr in rows)
                            vals = []
                            for q in (0.25, 0.5, 0.75):
                                v = col[int(q * (len(col) - 1))]
                                if v not in vals:
                                    vals.append(v)
                            thr.append(vals)
                        init = sum(rr[1] for rr in rows) / len(rows)
                        pred = [init] * len(rows)
                        stumps, lr = [], 0.1
                        for _ in range(30):
                            resid = [rr[1] - pred[k]
                                     for k, rr in enumerate(rows)]
                            best = None
                            for f in range(len(feats)):
                                for t in thr[f]:
                                    sl = sr = 0.0; nl = nr = 0
                                    for k, rr in enumerate(rows):
                                        if rr[0][f] <= t:
                                            sl += resid[k]; nl += 1
                                        else:
                                            sr += resid[k]; nr += 1
                                    if nl < 4 or nr < 4:
                                        continue
                                    gain = sl*sl/nl + sr*sr/nr
                                    if best is None or gain > best[4]:
                                        best = (f, t, sl/nl, sr/nr, gain)
                            if best is None or best[4] < 1e-12:
                                break
                            stumps.append(best)
                            pred = [v + lr * (best[2] if rows[k][0][best[0]] <= best[1] else best[3])
                                    for k, v in enumerate(pred)]
                        resid_model = (feats, init, stumps, lr)
                        resid_at = i
                if resid_model and all(usable(r, m)
                                       for m in resid_model[0]):
                    fts, init, stumps, lr = resid_model
                    P["ResidualGBT"].append(
                        r["preds"]["M0_last_value"] + init + lr * sum(
                            st[2] if (r["preds"][fts[st[0]]]
                                      - r["preds"]["M0_last_value"]) <= st[1]
                            else st[3] for st in stumps))
                else:
                    P["ResidualGBT"].append(None)
            else:
                P["ResidualGBT"].append(None)
        # Methods activate after different past counts (0/24/36/48), so
        # per-method MAE is not comparable across methods: ranking and
        # best-descriptive use only cases where all five were active.
        common_idx = [i for i in range(len(oos))
                      if all(preds[i] is not None
                             and math.isfinite(preds[i])
                             for preds in P.values())]
        m0_mae_common = (
            sum(abs(oos[i]["preds"]["M0_last_value"] - oos[i]["actual"])
                for i in common_idx) / len(common_idx)) if common_idx else None
        methods = []
        for method, preds in P.items():
            idx = [i for i in range(len(oos)) if preds[i] is not None
                   and math.isfinite(preds[i])]
            diffs = [abs(oos[i]["preds"]["M0_last_value"] - oos[i]["actual"])
                     - abs(preds[i] - oos[i]["actual"]) for i in idx]
            mae = (sum(abs(preds[i] - oos[i]["actual"]) for i in idx)
                   / len(idx)) if idx else None
            m0mae = (sum(abs(oos[i]["preds"]["M0_last_value"]
                             - oos[i]["actual"]) for i in idx)
                     / len(idx)) if idx else None
            mae_common = (
                sum(abs(preds[i] - oos[i]["actual"]) for i in common_idx)
                / len(common_idx)) if common_idx else None
            dm = _dm_test(diffs, max(0, (hz.get("horizon") or 1) - 1))
            methods.append(dict(
                method=method, n=len(idx), mae=mae,
                mae_common_cases=mae_common,
                n_common_cases=len(common_idx),
                m0_mae_common_cases=m0_mae_common,
                m0_mae_same_cases=m0mae,
                beats_m0=bool(mae is not None and m0mae is not None
                              and mae < m0mae),
                improvement_pct=(100 * (m0mae - mae) / m0mae
                                 if mae is not None and m0mae else None),
                dm_stat=dm["stat"], dm_p=dm["p"],
                placebo_p=_placebo_p(diffs)))
        methods.sort(key=lambda m: m["mae_common_cases"]
                     if m["mae_common_cases"] is not None
                     else m["mae"] if m["mae"] is not None else 1e18)
        stability = {}
        for method, hist in weight_hist.items():
            if len(hist) < 2:
                stability[method] = None; continue
            change = sum(abs(ws.get(m, 0) - hist[k-1].get(m, 0))
                         for k, ws in enumerate(hist) if k
                         for m in models)
            stability[method] = dict(
                mean_abs_weight_change=change / (len(hist) - 1),
                max_weight=max(max(ws.values()) for ws in hist),
                steps=len(hist))
        crisis_years = {2008, 2009, 2011, 2014, 2015, 2016, 2020, 2022}
        def regime_for(preds):
            idx = [i for i in range(len(oos)) if preds[i] is not None]
            srt = sorted(idx, key=lambda i: abs(oos[i]["actual"]
                                                - oos[i]["last_known"]))
            cut = (abs(oos[srt[int(0.8 * (len(srt) - 1))]]["actual"]
                       - oos[srt[int(0.8 * (len(srt) - 1))]]["last_known"])
                   if srt else None)
            def seg(sel):
                ii = [i for i in idx if sel(i)]
                return dict(
                    n=len(ii),
                    mae=(sum(abs(preds[i] - oos[i]["actual"]) for i in ii)
                         / len(ii)) if ii else None,
                    m0_mae=(sum(abs(oos[i]["preds"]["M0_last_value"]
                                    - oos[i]["actual"]) for i in ii)
                            / len(ii)) if ii else None)
            return dict(
                calm=seg(lambda i: abs(oos[i]["actual"]
                                       - oos[i]["last_known"]) <= cut),
                high_vol_top_quintile=seg(
                    lambda i: abs(oos[i]["actual"]
                                  - oos[i]["last_known"]) > cut),
                named_crisis=seg(
                    lambda i: oos[i].get("target")
                    and int(oos[i]["target"][:4]) in crisis_years),
                note="ex_post_descriptive_split_not_a_tradable_regime_signal")
        regimes = {m: regime_for(p) for m, p in P.items()}
        def conformal_for(preds):
            out = {}
            for level in (0.8, 0.9):
                hit = n = 0; width = 0.0
                for i in range(len(oos)):
                    if preds[i] is None:
                        continue
                    past = [j for j in _eligible_past(oos, i)
                            if preds[j] is not None]
                    if len(past) < 36:
                        continue
                    q = _conformal_q(
                        [abs(a - preds[j]) for j in past
                         for a in [_actual_as_of(
                             oos[j], oos[i].get("origin_moment"))]
                         if a is not None],
                        level)
                    if q is None:
                        continue
                    n += 1; width += 2 * q
                    if abs(oos[i]["actual"] - preds[i]) <= q:
                        hit += 1
                out[f"level{int(level*100)}"] = dict(
                    nominal=level * 100,
                    actual=100 * hit / n if n else None, n=n,
                    mean_width=width / n if n else None)
            return out
        calibration = dict(
            M0_last_value=conformal_for(
                [r["preds"]["M0_last_value"] for r in oos]),
            historical_recorded=dict(
                nominal80_actual=56.91, nominal90_actual=75.88,
                note="V17/V18.2.1 recorded Brent calibration, method/n unrecorded"))
        best = next((m for m in methods
                     if m["mae_common_cases"] is not None), None) \
            if len(common_idx) >= 3 else None
        if best:
            calibration[best["method"]] = conformal_for(P[best["method"]])
        results.append(dict(
            horizon=hz.get("horizon"), n=len(oos),
            common_cases=len(common_idx), methods=methods, predictions=P, weight_history=weight_hist,
            stability=stability, regimes=regimes, calibration=calibration,
            best_descriptive=best["method"] if best else None,
            status="insufficient_data" if len(oos) < 36 else "evaluated"))
    verdicts = {}
    for method in ("EqualWeight", "InverseMAE", "DynamicInverseMAE2",
                   "StackingRidge", "ResidualGBT"):
        rows = [next((m for m in r["methods"] if m["method"] == method),
                     None) for r in results]
        verdicts[method] = dict(
            beats_m0_all_horizons=bool(
                len(rows) == 4 and all(m and m["beats_m0"] for m in rows)),
            dm_significant_horizons=sum(
                1 for m in rows if m and m["dm_p"] is not None
                and m["dm_p"] < 0.05),
            dm_significant_better_horizons=sum(
                1 for m in rows if m and m["beats_m0"]
                and m["dm_p"] is not None and m["dm_p"] < 0.05),
            dm_significant_worse_horizons=sum(
                1 for m in rows if m and not m["beats_m0"]
                and m["dm_p"] is not None and m["dm_p"] < 0.05),
            placebo_significant_horizons=sum(
                1 for m in rows if m and m["placebo_p"] is not None
                and m["placebo_p"] < 0.05))
    any_pass = any(v["beats_m0_all_horizons"]
                   and v["dm_significant_better_horizons"] >= 3
                   and v["placebo_significant_horizons"] >= 3
                   for v in verdicts.values())
    return dict(
        horizons=results, verdicts=verdicts,
        criteria=adoption_criteria_74(),
        adoption=("series_level_criteria_met_cross_series_replication_still_required"
                  if any_pass else "frozen_criteria_not_met_on_this_series"),
        approved_forecasts=0,
        registry=[dict(id=f"EXP-74-0{i}", status="run")
                  for i in range(1, 9)])


# ---------- V20–V29: محركات بحثية (مرآة JS) ----------
# امتناع معلن عند نقص الدليل، صفر توقعات معتمدة، افتراضي موسوم.
def _median(a):
    s = sorted(a)
    if not s: return None
    return s[len(s)//2] if len(s) % 2 else (s[len(s)//2-1] + s[len(s)//2]) / 2

def _quantile(a, q):
    s = sorted(a)
    if not s: return None
    return s[min(len(s)-1, max(0, int(q*len(s))))]

def _clean_points(points, require_avail=False, as_of=None):
    by = {}
    for p in points or []:
        if not isinstance(p, (list, tuple)) or len(p) < 2 \
                or not _valid_date(p[0]) or not _finite_any(p[1]):
            continue
        avail = p[2] if len(p) > 2 and _valid_date(p[2]) else None
        if require_avail and not avail: continue
        if as_of and avail and avail > as_of: continue
        if as_of and p[0] > as_of: continue
        if p[0] not in by or (avail or "") >= (by[p[0]][2] or ""):
            by[p[0]] = [p[0], p[1], avail]
    return [by[d] for d in sorted(by)]

def nowcast(points, as_of=None):
    """V20: آخر متاح + وسيط آخر 12 تغيرًا؛ يمتنع تحت 13 نقطة مؤرخة
    بالإتاحة، ولا يستخدم نسخة متاحة بعد as_of. بحثي، غير معتمد."""
    import datetime
    pts = _clean_points(points, require_avail=True,
                        as_of=as_of if _valid_date(as_of) else None)
    if len(pts) < 13:
        return dict(ok=False, abstained=True, approved=False, n=len(pts),
                    reason="insufficient_availability_dated_points_min_13")
    vals = [p[1] for p in pts]
    changes = [b-a for a, b in zip(vals, vals[1:])]
    drift = _median(changes[-12:])
    estimate = vals[-1] + drift
    # V71: vintage-correct backtest — at each origin, rebuild the series
    # from revisions available by that origin's availability date only;
    # using final revised values would leak later revisions into history.
    errs = []
    # Origin = FIRST availability of last known period, not its latest
    # revision date: a revision arriving after the target was published
    # must not enter the "forecast" of that target (timing leakage).
    first_avail = {}
    for p in points or []:
        if isinstance(p, (list, tuple)) and len(p) > 2 \
                and _valid_date(p[0]) and _valid_date(p[2]) \
                and _finite_any(p[1]):
            if p[0] not in first_avail or p[2] < first_avail[p[0]]:
                first_avail[p[0]] = p[2]
    for i in range(13, len(pts)):
        origin_avail = first_avail.get(pts[i-1][0], pts[i-1][2])
        if first_avail.get(pts[i][0]) \
                and first_avail[pts[i][0]] <= origin_avail:
            continue
        known = _clean_points(points, require_avail=True, as_of=origin_avail)
        known = [p for p in known if p[0] <= pts[i-1][0]]
        if len(known) < 13:
            continue
        kv = [p[1] for p in known]
        kch = [b-a for a, b in zip(kv, kv[1:])]
        errs.append(abs(kv[-1] + _median(kch[-12:]) - vals[i]))
    half = _quantile(errs, 0.8) if errs else None
    gaps = [(datetime.date.fromisoformat(b[0])
             - datetime.date.fromisoformat(a[0])).days
            for a, b in zip(pts, pts[1:])]
    step = _median([g for g in gaps if g > 0])
    last = pts[-1]
    nxt = None
    if step:
        d = datetime.date.fromisoformat(last[0])
        months = 12 if step >= 350 else 3 if 80 <= step <= 100 \
            else 1 if 25 <= step <= 35 else 0
        if months and last[0][8:] == "01":
            y, m = d.year + (d.month-1+months)//12, (d.month-1+months) % 12 + 1
            nxt = f"{y:04d}-{m:02d}-01"
        else:
            nxt = (d + datetime.timedelta(days=int(step))).isoformat()
    return dict(ok=True, abstained=False, approved=False, n=len(pts),
                last_period=last[0], last_value=last[1], last_available=last[2],
                next_period=nxt, estimate=estimate, drift=drift,
                lo=None if half is None else estimate-half,
                hi=None if half is None else estimate+half,
                backtest_n=len(errs),
                backtest_mae=sum(errs)/len(errs) if errs else None,
                degenerate=len(set(vals)) < 3)

def early_warning(signals):
    """V21: عتبات معلنة، بلا مؤشر مركب بأوزان مختلقة."""
    out = []
    for i, s in enumerate(signals or []):
        s = s if isinstance(s, dict) else {}
        base = dict(id=str(s.get("id") or f"signal_{i}"),
                    value=s.get("value"), threshold=s.get("threshold"),
                    direction="below" if s.get("direction") == "below" else "above",
                    source=s.get("source", ""), period=s.get("period", ""))
        if not _finite_any(base["value"]) or not _finite_any(base["threshold"]):
            out.append({**base, "level": "grey", "abstained": True,
                        "percentile": None}); continue
        hist = [v for v in (s.get("history") or []) if _finite_any(v)]
        pct = round(100*sum(1 for v in hist if v <= base["value"])/len(hist)) \
            if len(hist) >= 12 else None
        band = abs(base["threshold"])*0.1 or 0.1
        breach = base["value"] > base["threshold"] if base["direction"] == "above" \
            else base["value"] < base["threshold"]
        near = not breach and (base["value"] > base["threshold"]-band
                               if base["direction"] == "above"
                               else base["value"] < base["threshold"]+band)
        out.append({**base, "level": "red" if breach else "amber" if near else "green",
                    "abstained": False, "percentile": pct})
    ev = [x for x in out if not x["abstained"]]
    counts = {k: sum(1 for x in ev if x["level"] == k)
              for k in ("red", "amber", "green")}
    counts["grey"] = len(out) - len(ev)
    return dict(signals=out, counts=counts, evaluated=len(ev), approved=False,
                level="grey" if not ev else "red" if counts["red"]
                else "amber" if counts["amber"] else "green")

def stress_grid(scenario=None, oil=(0, 20, 40, 60), gas=(0, 40, 80),
                fx=(0, 10, 30), residual_limit=1.0):
    """V22: شبكة صدمات بلا ازدواج؛ الصرف يحرك عبء الجنيه لا متبقي الدولار."""
    sc = scenario or {}
    for arr in (oil, gas, fx):
        if not arr or len(arr) > 9 or any(not _finite_any(v) or v < -90 or v > 300
                                          for v in arr):
            raise ValueError("stress grid: arrays 1-9, shocks -90..300")
    if len(oil)*len(gas)*len(fx) > 243:
        raise ValueError("stress grid too large (max 243)")
    rows = []
    for o in oil:
        for g in gas:
            for f in fx:
                r = whatif(oil_shock=o, gas_shock=g, fx_shock=f,
                           fin=sc.get("fin", 2.0), fin_month=sc.get("fin_month", 5))
                rows.append(dict(oil_shock=o, gas_shock=g, fx_shock=f,
                                 bill_usd=r["bill_usd"], gap=r["fx"]["gap"],
                                 residual=r["fx"]["residual"], peak=r["fx"]["peak"],
                                 peak_month=r["fx"]["peak_month"],
                                 egp_burden_delta=r["oil"]["delta"]+r["gas"]["delta"],
                                 breach=r["fx"]["residual"] > residual_limit))
    rows.sort(key=lambda r: (-r["residual"], -r["peak"]))
    return dict(rows=rows, combos=len(rows), worst=rows[0], best=rows[-1],
                median_residual=_median([r["residual"] for r in rows]),
                breach_count=sum(1 for r in rows if r["breach"]),
                hypothetical=True, approved=False)

def digital_twin(scenario=None, demand_cut_pct=0.0, export_boost_bn=0.0,
                 fin=None, fin_month=None, oil_shock=None, gas_shock=None,
                 fx_shock=None):
    """V23: رافعات معلنة، خفض طلب خطي، صادرات واحد لواحد، بلا رد فعل سلوكي."""
    if not _finite_any(demand_cut_pct) or not 0 <= demand_cut_pct <= 90 \
            or not _finite_any(export_boost_bn) or not 0 <= export_boost_bn <= 20:
        raise ValueError("twin: demand_cut_pct 0-90, export_boost_bn 0-20")
    sc = dict(scenario or {})
    base = whatif(oil_shock=sc.get("oil_shock", 20.0), gas_shock=sc.get("gas_shock", 40.0),
                  fx_shock=sc.get("fx_shock", 10.0), fin=sc.get("fin", 2.0),
                  fin_month=sc.get("fin_month", 5))
    tsc = dict(sc)
    for k, v in (("fin", fin), ("fin_month", fin_month), ("oil_shock", oil_shock),
                 ("gas_shock", gas_shock), ("fx_shock", fx_shock)):
        if v is not None: tsc[k] = v
    t0 = whatif(oil_shock=tsc.get("oil_shock", 20.0), gas_shock=tsc.get("gas_shock", 40.0),
                fx_shock=tsc.get("fx_shock", 10.0), fin=tsc.get("fin", 2.0),
                fin_month=tsc.get("fin_month", 5))
    twin_bill = t0["bill_usd"] * (1 - demand_cut_pct/100)
    fx = fx_ref(fin=tsc.get("fin", 2.0), fin_month=tsc.get("fin_month", 5),
                extra=twin_bill - REF_ENERGY_BILL_USD - export_boost_bn)
    peak_after = lambda r: max(x["after_fin"] for x in r["rows"])
    return dict(base=dict(bill_usd=base["bill_usd"], gap=base["fx"]["gap"],
                          residual=base["fx"]["residual"], peak=base["fx"]["peak"],
                          peak_month=base["fx"]["peak_month"],
                          peak_after=peak_after(base["fx"])),
                twin=dict(bill_usd=twin_bill, gap=fx["gap"], residual=fx["residual"],
                          peak=fx["peak"], peak_month=fx["peak_month"],
                          peak_after=peak_after(fx), fin=fx["fin"],
                          fin_month=fx["fin_month"]),
                delta=dict(residual=fx["residual"]-base["fx"]["residual"],
                           peak_after=peak_after(fx)-peak_after(base["fx"])),
                rows=[dict(month=r["month"], base_after=r["after_fin"],
                           twin_after=fx["rows"][i]["after_fin"])
                      for i, r in enumerate(base["fx"]["rows"])],
                hypothetical=True, approved=False)

def policy_sim(scenario, policies):
    """V24: ترتيب متبقٍ/ذروة/تكلفة معلومة/توقيت، تعادل معلن بلا أبجدية."""
    if not policies or len(policies) > 12:
        raise ValueError("policy_sim: 1-12 policies")
    scored = []
    for i, p in enumerate(policies):
        if not isinstance(p, dict): raise TypeError(f"policy {i} invalid")
        cost = p.get("cost_bn")
        if cost is None and p.get("cost_rate") is not None:
            cost = p.get("fin", (scenario or {}).get("fin", 2.0)) * p["cost_rate"]
        if cost is not None and not _finite_nonneg(cost):
            raise ValueError(f"policy {i}: cost finite >= 0 or None")
        t = digital_twin(scenario, demand_cut_pct=p.get("demand_cut_pct", 0.0),
                         export_boost_bn=p.get("export_boost_bn", 0.0),
                         fin=p.get("fin"), fin_month=p.get("fin_month"))
        scored.append(dict(name=str(p.get("name") or f"policy_{i+1}"),
                           residual=t["twin"]["residual"],
                           peak_after=t["twin"]["peak_after"], cost=cost,
                           cost_known=cost is not None,
                           fin_month=t["twin"]["fin_month"]))
    def dominated(s):
        return any(o is not s and o["residual"] <= s["residual"]
                   and o["peak_after"] <= s["peak_after"]
                   and (o["cost"] if o["cost"] is not None else 1e18)
                       <= (s["cost"] if s["cost"] is not None else 1e18)
                   and o["fin_month"] <= s["fin_month"]
                   and (o["residual"] < s["residual"]
                        or o["peak_after"] < s["peak_after"]
                        or (o["cost"] if o["cost"] is not None else 1e18)
                           < (s["cost"] if s["cost"] is not None else 1e18)
                        or o["fin_month"] < s["fin_month"]) for o in scored)
    for s in scored: s["dominated"] = dominated(s)
    key = lambda s: (s["residual"], s["peak_after"], 0 if s["cost_known"] else 1,
                     s["cost"] or 0, s["fin_month"])
    ordered = sorted(scored, key=key)
    top = [s for s in ordered
           if all(abs(a-b) <= 1e-9 for a, b in zip(key(s), key(ordered[0])))]
    return dict(scored=scored, choice=top[0] if len(top) == 1 else None,
                tied=top if len(top) > 1 else [],
                hypothetical=True, approved=False)

def reverse_solve(scenario=None, residual_target=0.744, peak_target=None,
                  fin_month=None):
    """V25: أقل تمويل/أقصى صدمة نفط/خفض طلب لهدف، وعدم جدوى معلنة."""
    sc = scenario or {}
    r = whatif(oil_shock=sc.get("oil_shock", 20.0), gas_shock=sc.get("gas_shock", 40.0),
               fx_shock=sc.get("fx_shock", 10.0), fin=sc.get("fin", 2.0),
               fin_month=sc.get("fin_month", 5))
    if peak_target is None: peak_target = r["fx"]["peak"]
    if fin_month is None: fin_month = sc.get("fin_month", 5)
    if not _finite_nonneg(residual_target) or not _finite_nonneg(peak_target) \
            or not isinstance(fin_month, int) or isinstance(fin_month, bool) \
            or not 1 <= fin_month <= 6:
        raise ValueError("reverse_solve: targets finite >= 0, fin_month int 1-6")
    need_residual = max(0.0, r["fx"]["gap"] - residual_target)
    feasible = fin_month <= r["fx"]["peak_month"] or r["fx"]["peak"] <= peak_target
    need_peak = max(0.0, r["fx"]["peak"] - peak_target) \
        if fin_month <= r["fx"]["peak_month"] else None
    bill_max = residual_target + sc.get("fin", 2.0) - 2.744 + REF_ENERGY_BILL_USD
    oil_max = ((bill_max*1000 - 210*(1+sc.get("gas_shock", 40.0)/100))/2250 - 1)*100
    demand = max(0.0, (1 - bill_max/r["bill_usd"])*100) if r["bill_usd"] > 0 else None
    return dict(feasible=feasible,
                amount=max(need_residual, need_peak or 0) if feasible else None,
                need_residual=need_residual, need_peak=need_peak,
                gap=r["fx"]["gap"], peak=r["fx"]["peak"],
                peak_month=r["fx"]["peak_month"],
                max_oil_shock_pct=oil_max if oil_max >= -100 else None,
                demand_cut_pct_needed=(0.0 if demand is not None and demand < 1e-9
                                       else demand if demand is not None
                                       and demand <= 100 else None),
                hypothetical=True, approved=False)

def sourced_answer(question, series=None, scenario_result=None,
                   snapshot="", as_of="", lang="ar"):
    """V26: إجابة محلية بمصادر أو امتناع صريح؛ صفر توقعات معتمدة."""
    q = str(question or "").strip().lower(); en = lang == "en"
    if len(q) < 2:
        return dict(abstained=True, citations=[], approved=False,
                    text="Abstention: question too short." if en
                    else "امتناع: سؤال قصير جدًا.")
    if ("توقع" in q or "forecast" in q) and ("معتمد" in q or "approved" in q):
        return dict(abstained=False, approved=False,
                    text="Zero approved forecasts." if en
                    else "صفر توقعات معتمدة.",
                    citations=[dict(label="approved-forecast counter",
                                    source="snapshot counters", period=as_of,
                                    snapshot=snapshot)])
    if scenario_result and any(k in q for k in
                               ("فجوة", "متبق", "ذروة", "gap", "residual", "peak")):
        fx = scenario_result["fx"]
        return dict(abstained=False, approved=False,
                    text=f"gap {fx['gap']:.3f}, residual {fx['residual']:.3f}, "
                         f"peak {fx['peak']:.3f} $bn hypothetical",
                    citations=[dict(label="what-if engine (hypothetical)",
                                    source="declared equation, no double-count",
                                    period=as_of, snapshot=snapshot)])
    toks = [t for t in q.split() if len(t) > 2]
    hits = []
    for s in (series.values() if isinstance(series, dict) else series or []):
        if not isinstance(s, dict) or not s.get("latest"): continue
        hay = ((s.get("label_ar") or "") + " " + (s.get("label_en") or "")
               + " " + (s.get("series_id") or "")).lower()
        score = sum(1 for t in toks if t in hay)
        if score: hits.append((score, s))
    hits.sort(key=lambda x: -x[0])
    if hits:
        top = [s for _, s in hits[:3]]
        return dict(abstained=False, approved=False,
                    text=" | ".join(
                        f"{s.get('label_en') if en else s.get('label_ar')}: "
                        f"{s['latest']['value']:.2f} {s.get('unit','')} "
                        f"({s['latest']['period_start']})" for s in top),
                    citations=[dict(label=s.get("label_ar"),
                                    source=f"{s.get('source','')} | {s.get('licence','')}",
                                    period=s["latest"]["period_start"],
                                    snapshot=snapshot) for s in top])
    return dict(abstained=True, citations=[], approved=False,
                text="Abstention: no documented answer in allowed local data."
                if en else "امتناع: لا إجابة موثقة في البيانات المحلية المسموحة.")

def auto_eda(points):
    """V27: ملف وصفي (فجوات/تكرار/رباعيات/IQR/ميل) بلا استنتاج سببي."""
    import datetime
    raw = list(points or [])
    valid = [p for p in raw if isinstance(p, (list, tuple)) and len(p) >= 2
             and _valid_date(p[0]) and _finite_any(p[1])]
    pts = _clean_points(raw)
    if len(pts) < 4:
        return dict(ok=False, abstained=True, n=len(pts), approved=False,
                    reason="insufficient_points_min_4")
    vals = [p[1] for p in pts]; n = len(vals)
    q1, med, q3 = _quantile(vals, .25), _median(vals), _quantile(vals, .75)
    iqr = q3 - q1
    outliers = [dict(period=p[0], value=p[1]) for p in pts
                if iqr > 0 and (p[1] < q1-1.5*iqr or p[1] > q3+1.5*iqr)]
    gaps = [(datetime.date.fromisoformat(b[0])
             - datetime.date.fromisoformat(a[0])).days
            for a, b in zip(pts, pts[1:])]
    step = _median([g for g in gaps if g > 0])
    mx, my = (n-1)/2, sum(vals)/n
    den = sum((i-mx)**2 for i in range(n))
    slope = sum((i-mx)*(v-my) for i, v in enumerate(vals))/den if den else None
    return dict(ok=True, abstained=False, n=n, raw_rows=len(raw),
                invalid_rows=len(raw)-len(valid),
                duplicate_periods=len(valid)-n,
                first=pts[0][0], last=pts[-1][0], step_days=step,
                gap_count=sum(1 for g in gaps if step and g > step*1.5),
                mean=my, median=med, q1=q1, q3=q3, iqr=iqr,
                min=min(vals), max=max(vals), outliers=outliers,
                outlier_count=len(outliers), slope_per_step=slope,
                approved=False)

def anomalies(points, window=24, z=3.5):
    """V28: وسيط/MAD نافذة سابقة فقط، بلا نظر للمستقبل."""
    if not isinstance(window, int) or isinstance(window, bool) \
            or not 8 <= window <= 240:
        raise ValueError("anomalies: window integer 8-240")
    pts = _clean_points(points)
    if len(pts) <= window:
        return dict(ok=False, abstained=True, n=len(pts), window=window,
                    flags=[], approved=False)
    flags = []
    for i in range(window, len(pts)):
        hist = [p[1] for p in pts[i-window:i]]
        med = _median(hist)
        mad = _median([abs(v-med) for v in hist])
        if mad == 0:
            if pts[i][1] != med:
                flags.append(dict(period=pts[i][0], value=pts[i][1],
                                  median=med, mad=0, robust_z=None))
            continue
        rz = 0.6745*(pts[i][1]-med)/mad
        if abs(rz) >= z:
            flags.append(dict(period=pts[i][0], value=pts[i][1], median=med,
                              mad=mad, robust_z=rz))
    return dict(ok=True, abstained=False, n=len(pts), window=window,
                evaluated=len(pts)-window, flags=flags,
                flag_count=len(flags), approved=False)

def root_cause(scenario_a=None, scenario_b=None):
    """V29: تفكيك محاسبي دقيق المجموع بين سيناريوين، لا إثبات سببي."""
    def run(sc):
        sc = sc or {}
        return sc, whatif(oil_shock=sc.get("oil_shock", 20.0),
                          gas_shock=sc.get("gas_shock", 40.0),
                          fx_shock=sc.get("fx_shock", 10.0),
                          fin=sc.get("fin", 2.0), fin_month=sc.get("fin_month", 5))
    sa, a = run(scenario_a); sb, b = run(scenario_b)
    oil_bill = lambda s: 30*75*(1+s.get("oil_shock", 20.0)/100)/1000
    gas_bill = lambda s: 21*10*(1+s.get("gas_shock", 40.0)/100)/1000
    raw_a = a["fx"]["gap"] - sa.get("fin", 2.0)
    raw_b = b["fx"]["gap"] - sb.get("fin", 2.0)
    parts = [dict(key="oil_price", value=oil_bill(sb)-oil_bill(sa)),
             dict(key="gas_price", value=gas_bill(sb)-gas_bill(sa)),
             dict(key="financing_amount",
                  value=-(sb.get("fin", 2.0)-sa.get("fin", 2.0))),
             dict(key="residual_floor",
                  value=(b["fx"]["residual"]-raw_b)-(a["fx"]["residual"]-raw_a))]
    total = b["fx"]["residual"] - a["fx"]["residual"]
    explained = sum(p["value"] for p in parts)
    denom = sum(abs(p["value"]) for p in parts)
    for p in parts:
        p["share_of_movement"] = abs(p["value"])/denom if denom else None
    parts.sort(key=lambda p: -abs(p["value"]))
    return dict(total_change=total, parts=parts, explained=explained,
                unexplained=total-explained,
                egp_burden_change=(b["oil"]["delta"]+b["gas"]["delta"])
                - (a["oil"]["delta"]+a["gas"]["delta"]),
                hypothetical=True, approved=False)



# ---------- V30–V39: مختبرات بحثية (مرآة JS) ----------
# بيانات محلية موثقة/مدخلات موسومة فقط؛ لا عناوين مختلقة، لا حدود
# محافظات مرخصة، لا مياه/أجور مختلقة، صفر توقعات معتمدة.
def _src_ok(s):
    return isinstance(s, dict) and isinstance(s.get("source"), str) \
        and bool(s["source"].strip())

def _pct_change(a, b):
    return (a/b-1)*100 if _finite_any(a) and _finite_any(b) and b != 0 else None

def news_intel(items, keyword=""):
    """V30: حجم أخبار محلي موثق؛ لا عناوين/مشاعر مختلقة."""
    items = items if isinstance(items, list) else []
    kw = str(keyword or "").strip().lower()
    sourced = [s for s in items if _src_ok(s)]
    rows = []
    for s in sourced:
        pts = _clean_points(s.get("history"))
        vals = [p[1] for p in pts]
        last = pts[-1] if pts else None
        tail = vals[-31:-1]
        med = _median(tail) if len(tail) >= 7 else None
        mad = _median([abs(v-med) for v in tail]) if med is not None else None
        z = 0.6745*(last[1]-med)/mad if last and mad else None
        row = dict(id=s.get("series_id") or s.get("id") or "",
                   label_ar=s.get("label_ar") or "",
                   label_en=s.get("label_en") or "",
                   source=s["source"], licence=s.get("licence") or "",
                   unit=s.get("unit") or "", n=len(pts),
                   latest=dict(period_start=last[0], value=last[1],
                               available_date=last[2]) if last else None,
                   median_prev30=med, robust_z=z,
                   spike=z is not None and abs(z) >= 3.5,
                   zero_latest=bool(last and last[1] == 0))
        hay = (row["label_ar"]+" "+row["label_en"]+" "+row["id"]).lower()
        if not kw or kw in hay:
            rows.append(row)
    ev = [r for r in rows if r["latest"]]
    return dict(ok=bool(ev), abstained=not ev, approved=False, rows=rows,
                evaluated=len(ev), dropped_unsourced=len(items)-len(sourced),
                spikes=sum(1 for r in ev if r["spike"]),
                headlines=[], sentiment=None,
                gaps=["no_headlines_in_local_snapshot",
                      "no_sentiment_score_in_local_snapshot",
                      "news_volume_is_attention_proxy_not_event_proof"])

def explain_ridge(points, lambda_=1.0, lags=3):
    """V31: تفكيك خطي دقيق لمساهمات ريدج؛ ليس SHAP ولا سببية."""
    if not _finite_any(lambda_) or lambda_ < 0:
        lambda_ = 1.0
    if not isinstance(lags, int) or not 1 <= lags <= 6:
        lags = 3
    pts = _clean_points(points)
    vals = [p[1] for p in pts]
    if len(vals) < lags+13:
        return dict(ok=False, abstained=True, approved=False, n=len(vals),
                    reason="insufficient_points_for_ridge_explanation")
    X, y = [], []
    for i in range(lags+1, len(vals)):
        X.append([1.0]+[vals[i-1-k]-vals[i-2-k] for k in range(lags)])
        y.append(vals[i]-vals[i-1])
    m = lags+1
    A = [[0.0]*m for _ in range(m)]; b = [0.0]*m
    for x, yi in zip(X, y):
        for a in range(m):
            b[a] += x[a]*yi
            for c in range(m):
                A[a][c] += x[a]*x[c]
    for a in range(1, m):
        A[a][a] += lambda_
    w = _solve(A, b)
    if not w:
        return dict(ok=False, abstained=True, approved=False, n=len(vals),
                    reason="singular_ridge_system")
    diffs = [vals[-1-k]-vals[-2-k] for k in range(lags)]
    parts = [dict(feature=f"lag{k+1}_change", value=d,
                  coefficient=w[k+1], contribution=w[k+1]*d)
             for k, d in enumerate(diffs)]
    predicted_change = w[0] + sum(p["contribution"] for p in parts)
    denom = abs(w[0]) + sum(abs(p["contribution"]) for p in parts)
    for p in parts:
        p["share_of_movement"] = abs(p["contribution"])/denom if denom else None
    return dict(ok=True, abstained=False, approved=False, n=len(vals),
                lags=lags, lambda_=lambda_, last_period=pts[-1][0],
                last_value=vals[-1], intercept=w[0], parts=parts,
                predicted_change=predicted_change,
                prediction=vals[-1]+predicted_change,
                unexplained=predicted_change
                - (w[0]+sum(p["contribution"] for p in parts)),
                counterfactual=[dict(feature=p["feature"],
                                     if_zero_change=vals[-1]+predicted_change
                                     - p["contribution"]) for p in parts],
                note="exact_linear_decomposition_not_shap_not_causal")

def model_monitor(points, as_of=None):
    """V32: خطأ خطوة واحدة ونسبة نصفي الفترة بعتبات معلنة."""
    import datetime
    pts = _clean_points(points)
    vals = [p[1] for p in pts]
    if len(vals) < 25:
        return dict(ok=False, abstained=True, approved=False, n=len(vals),
                    reason="insufficient_points_min_25_for_monitoring")
    errs_m0, errs_drift, bias = [], [], []
    for i in range(13, len(vals)):
        changes = [vals[j]-vals[j-1] for j in range(max(1, i-12), i)]
        pred = vals[i-1] + _median(changes)
        errs_m0.append(abs(vals[i-1]-vals[i]))
        errs_drift.append(abs(pred-vals[i]))
        bias.append(pred-vals[i])
    mae = lambda a: sum(a)/len(a) if a else None
    half = len(errs_drift)//2
    first, second = mae(errs_drift[:half]), mae(errs_drift[half:])
    ratio = second/first if first else (1.0 if second == 0 else float('inf'))
    status = ("grey" if ratio is None else "red" if ratio > 1.5
              else "amber" if ratio > 1.2 else "green")
    gaps = [(datetime.date.fromisoformat(b[0])
             - datetime.date.fromisoformat(a[0])).days
            for a, b in zip(pts, pts[1:])]
    step = _median([g for g in gaps if g > 0])
    return dict(ok=True, abstained=False, approved=False, n=len(vals),
                evaluated=len(errs_drift), mae_m0=mae(errs_m0),
                mae_drift=mae(errs_drift), mae_first_half=first,
                mae_second_half=second,
                error_ratio=ratio if ratio is not None and ratio != float('inf') else None,
                error_ratio_infinite=ratio == float('inf'), status=status,
                thresholds=dict(amber_above=1.2, red_above=1.5),
                bias_mean=mae(bias),
                drift_beats_m0=mae(errs_drift) < mae(errs_m0),
                step_days=step,
                gap_count=sum(1 for g in gaps if step and g > step*1.5),
                last_period=pts[-1][0], last_available=pts[-1][2],
                note="monitoring_research_rule_no_auto_switch")

def auto_research(series_list, keyword="", limit=8):
    """V33: موجز ادعاءات موثقة من اللقطة المحلية فقط."""
    if isinstance(series_list, dict):
        series_list = list(series_list.values())
    lst = [s for s in (series_list or []) if _src_ok(s)]
    kw = str(keyword or "").strip().lower()
    if not isinstance(limit, int) or not 1 <= limit <= 20:
        limit = 8
    claims = []
    for s in lst:
        pts = _clean_points(s.get("history"))
        if len(pts) < 13:
            continue
        hay = ((s.get("label_ar") or "")+" "+(s.get("label_en") or "")
               +" "+(s.get("series_id") or "")).lower()
        if kw and kw not in hay:
            continue
        vals = [p[1] for p in pts]; last, prev = pts[-1], pts[-2]
        tail = vals[-25:-1]; med = _median(tail)
        mad = _median([abs(v-med) for v in tail])
        claims.append(dict(series_id=s.get("series_id") or "",
                           label_ar=s.get("label_ar") or "",
                           label_en=s.get("label_en") or "",
                           value=last[1], unit=s.get("unit") or "",
                           period_start=last[0], available_date=last[2],
                           source=s["source"],
                           licence=s.get("licence") or "",
                           median_prev24=med,
                           robust_z=0.6745*(last[1]-med)/mad if mad else None,
                           change_vs_prev_pct=_pct_change(last[1], prev[1]),
                           n=len(pts)))
    claims.sort(key=lambda c: -abs(c["robust_z"] or 0))
    claims = claims[:limit]
    return dict(ok=bool(claims), abstained=not claims, approved=False,
                keyword=kw or None, claims=claims,
                claim_count=len(claims), considered=len(lst),
                gaps=["local_snapshot_only_no_live_web_research"])

def peer_compare(rows):
    """V34: ترتيب داخل الأقران المعروضين؛ أقل من 3 يمتنع."""
    lst = [r for r in (rows or []) if _src_ok(r)
           and _finite_any(r.get("value")) and r.get("country")
           and r.get("indicator")]
    by_ind = {}
    for r in lst:
        by_ind.setdefault(r["indicator"], []).append(r)
    indicators = []
    for ind, rs in by_ind.items():
        units = sorted({r.get("unit") or "" for r in rs})
        periods = sorted({r.get("period") or "" for r in rs})
        peers = [dict(country=r["country"], value=r["value"],
                      unit=r.get("unit") or "", period=r.get("period") or "",
                      source=r["source"], licence=r.get("licence") or "",
                      rank=i+1,
                      is_egypt=r["country"] in ("EGY", "Egypt", "مصر"))
                 for i, r in enumerate(sorted(rs, key=lambda x: -x["value"]))]
        med = _median([r["value"] for r in rs])
        egy = next((p for p in peers if p["is_egypt"]), None)
        indicators.append(dict(
            indicator=ind, peers=peers, peer_count=len(peers), median=med,
            egypt=egy, egypt_gap_to_median=egy["value"]-med if egy else None,
            unit_mismatch=len(units) > 1, units=units,
            period_mismatch=len(periods) > 1, periods=periods,
            comparable=len(peers) >= 3 and len(units) == 1,
            abstained=len(peers) < 3))
    indicators.sort(key=lambda x: -x["peer_count"])
    usable = [x for x in indicators if x["comparable"]]
    return dict(ok=bool(usable), abstained=not usable, approved=False,
                indicators=indicators, usable_count=len(usable),
                egypt_present=any(x["egypt"] for x in indicators),
                note="rank_within_shown_peers_only_mismatch_flagged")

GOVERNORATES = [
    ("matrouh", "مطروح", "Matrouh", 0, 0),
    ("alexandria", "الإسكندرية", "Alexandria", 0, 2),
    ("beheira", "البحيرة", "Beheira", 1, 2),
    ("kafr_el_sheikh", "كفر الشيخ", "Kafr El Sheikh", 0, 3),
    ("gharbia", "الغربية", "Gharbia", 1, 3),
    ("dakahlia", "الدقهلية", "Dakahlia", 0, 4),
    ("damietta", "دمياط", "Damietta", 0, 5),
    ("port_said", "بورسعيد", "Port Said", 0, 6),
    ("north_sinai", "شمال سيناء", "North Sinai", 0, 8),
    ("monufia", "المنوفية", "Monufia", 2, 3),
    ("qalyubia", "القليوبية", "Qalyubia", 2, 4),
    ("sharqia", "الشرقية", "Sharqia", 1, 5),
    ("ismailia", "الإسماعيلية", "Ismailia", 1, 6),
    ("giza", "الجيزة", "Giza", 3, 3),
    ("cairo", "القاهرة", "Cairo", 3, 4),
    ("suez", "السويس", "Suez", 2, 6),
    ("south_sinai", "جنوب سيناء", "South Sinai", 2, 8),
    ("fayoum", "الفيوم", "Fayoum", 4, 3),
    ("beni_suef", "بني سويف", "Beni Suef", 4, 4),
    ("red_sea", "البحر الأحمر", "Red Sea", 4, 6),
    ("new_valley", "الوادي الجديد", "New Valley", 5, 1),
    ("minya", "المنيا", "Minya", 5, 4),
    ("asyut", "أسيوط", "Asyut", 6, 4),
    ("sohag", "سوهاج", "Sohag", 7, 4),
    ("qena", "قنا", "Qena", 8, 5),
    ("luxor", "الأقصر", "Luxor", 9, 5),
    ("aswan", "أسوان", "Aswan", 10, 5)]

def governorate_map(values=None):
    """V35: بلاطات تخطيطية؛ بلا حدود مرخصة ولا قيم رسمية مختلقة."""
    vals = values if isinstance(values, dict) else {}
    known = {g[0] for g in GOVERNORATES}
    rejected = [k for k in vals if k not in known
                or not _finite_any(vals[k])]
    present = [g for g in GOVERNORATES if _finite_any(vals.get(g[0]))]
    nums = [vals[g[0]] for g in present]
    lo, hi = (min(nums), max(nums)) if nums else (None, None)
    tiles = []
    for gid, ar, en, row, col in GOVERNORATES:
        has = _finite_any(vals.get(gid))
        bucket = None
        if has:
            bucket = 2 if hi == lo else min(4, int((vals[gid]-lo)/(hi-lo)*5))
        tiles.append(dict(id=gid, label_ar=ar, label_en=en, row=row, col=col,
                          value=vals[gid] if has else None, has_data=has,
                          bucket=bucket,
                          provenance="user_entered_not_official" if has
                          else "no_data_in_snapshot"))
    return dict(ok=True, abstained=not present, approved=False, tiles=tiles,
                governorate_count=len(GOVERNORATES), with_data=len(present),
                no_data=len(GOVERNORATES)-len(present), rejected=rejected,
                min=lo, max=hi, schematic=True, licensed_boundaries=False,
                gaps=["no_licensed_governorate_boundaries_declared",
                      "no_official_governorate_values_in_local_snapshot"])

def sector_dashboard(sectors, as_of=None):
    """V36: تغطية واتجاه قطاعات بلا مؤشر مركب مختلق."""
    import datetime
    rows = []
    for sec in sectors or []:
        inds = []
        for s in sec.get("indicators") or []:
            if not _src_ok(s):
                continue
            pts = _clean_points(s.get("history"))
            last = pts[-1] if pts else None
            back = pts[-13] if len(pts) > 12 else pts[-2] if len(pts) > 1 else None
            inds.append(dict(series_id=s.get("series_id") or "",
                             label_ar=s.get("label_ar") or "",
                             label_en=s.get("label_en") or "",
                             unit=s.get("unit") or "", source=s["source"],
                             licence=s.get("licence") or "", n=len(pts),
                             latest=dict(period_start=last[0], value=last[1],
                                         available_date=last[2])
                             if last else None,
                             change_pct=_pct_change(last[1], back[1])
                             if last and back else None))
        periods = sorted(i["latest"]["period_start"] for i in inds
                         if i["latest"])
        latest_period = periods[-1] if periods else None
        stale_days = None
        if _valid_date(as_of) and latest_period:
            stale_days = (datetime.date.fromisoformat(as_of)
                          - datetime.date.fromisoformat(latest_period)).days
        rows.append(dict(id=sec.get("id") or "",
                         label_ar=sec.get("label_ar") or "",
                         label_en=sec.get("label_en") or "",
                         indicators=inds, indicator_count=len(inds),
                         latest_period=latest_period, stale_days=stale_days,
                         coverage="gap" if not inds else
                         "stale" if stale_days is not None and stale_days > 730
                         else "covered",
                         gaps=sec.get("gaps") or []))
    return dict(ok=any(r["indicator_count"] for r in rows),
                abstained=not any(r["indicator_count"] for r in rows),
                approved=False, sectors=rows, sector_count=len(rows),
                covered=sum(1 for r in rows if r["coverage"] == "covered"),
                stale=sum(1 for r in rows if r["coverage"] == "stale"),
                gap_sectors=sum(1 for r in rows if r["coverage"] == "gap"),
                note="coverage_direction_only_no_composite_score")

def trade_exposure(fuel_import_share_pct=None, reserves_months=None,
                   current_account_pct_gdp=None, fuel_price_shock_pct=20):
    """V37: تعرض واردات وقود بافتراضات معلنة، افتراضي."""
    s, res, shock = fuel_import_share_pct, reserves_months, fuel_price_shock_pct
    if not (_finite_any(s) and 0 <= s <= 100 and _finite_any(res)
            and res >= 0 and _finite_any(shock) and -90 <= shock <= 500):
        return dict(ok=False, abstained=True, approved=False,
                    reason="missing_or_invalid_fuel_share_reserves_or_shock")
    fuel_mult = 1 + shock/100
    total_mult = (100 - s + s*fuel_mult)/100
    return dict(ok=True, abstained=False, approved=False, hypothetical=True,
                fuel_import_share_pct=s, reserves_months=res,
                current_account_pct_gdp=current_account_pct_gdp,
                fuel_price_shock_pct=shock,
                new_fuel_share_pct=s*fuel_mult/(100-s+s*fuel_mult)*100,
                total_import_bill_change_pct=(total_mult-1)*100,
                stressed_reserves_months=res/total_mult,
                assumptions=["fuel_volumes_constant",
                             "other_imports_constant_in_usd",
                             "reserves_stock_constant",
                             "no_substitution_or_policy_response"],
                gaps=["no_licensed_commodity_level_trade_matrix_in_snapshot",
                      "no_supply_chain_input_output_table_in_snapshot"])

def food_energy_water(food_series=None, gas_series=None,
                      total_generation_series=None, water_series=None):
    """V38: غذاء وطاقة موثقان بفترات متوائمة؛ مياه فجوة معلنة."""
    food_out = None
    if _src_ok(food_series):
        pts = _clean_points(food_series.get("history"))
        if len(pts) >= 2:
            last = pts[-1]
            yoy = next((p for p in pts
                        if p[0] == str(int(last[0][:4])-1)+last[0][4:]), None)
            food_out = dict(label_ar=food_series.get("label_ar") or "",
                            label_en=food_series.get("label_en") or "",
                            unit=food_series.get("unit") or "",
                            source=food_series["source"],
                            licence=food_series.get("licence") or "",
                            latest=dict(period_start=last[0], value=last[1],
                                        available_date=last[2]),
                            yoy_pct=_pct_change(last[1], yoy[1]) if yoy else None,
                            n=len(pts))
    energy_out = None
    if _src_ok(gas_series) and _src_ok(total_generation_series):
        gp = _clean_points(gas_series.get("history"))
        tp = {p[0]: p for p in _clean_points(
            total_generation_series.get("history"))}
        common = [p for p in gp if p[0] in tp]
        if common:
            last, tv = common[-1], tp[common[-1][0]][1]
            energy_out = dict(period_start=last[0], gas_twh=last[1],
                              total_twh=tv,
                              gas_share_pct=last[1]/tv*100 if tv else None,
                              source=gas_series["source"],
                              licence=gas_series.get("licence") or "",
                              aligned_periods=len(common))
    water_out = None
    if _src_ok(water_series):
        pts = _clean_points(water_series.get("history"))
        water_out = dict(label_ar=water_series.get("label_ar") or "",
                         source=water_series["source"],
                         latest=dict(period_start=pts[-1][0], value=pts[-1][1])
                         if pts else None)
    gaps = ([] if food_out else ["no_sourced_food_series_supplied"]) \
        + ([] if energy_out else
           ["gas_total_generation_periods_not_aligned_or_missing"]) \
        + ([] if water_out else
           ["no_licensed_water_series_in_local_snapshot_no_value_invented"])
    return dict(ok=bool(food_out or energy_out),
                abstained=not (food_out or energy_out), approved=False,
                food=food_out, energy=energy_out, water=water_out,
                water_gap=not water_out, gaps=gaps)

def labor_wages(employment_series=None, wage_now=None, wage_prev=None,
                inflation_pct=None):
    """V39: تشغيل موثق؛ أجور مدخلة موسومة أو فجوة معلنة."""
    emp_out = None
    if _src_ok(employment_series):
        pts = _clean_points(employment_series.get("history"))
        if len(pts) >= 2:
            last, prev = pts[-1], pts[-2]
            yoy = pts[-5] if len(pts) > 4 else None
            emp_out = dict(label_ar=employment_series.get("label_ar") or "",
                           label_en=employment_series.get("label_en") or "",
                           unit=employment_series.get("unit") or "",
                           source=employment_series["source"],
                           licence=employment_series.get("licence") or "",
                           latest=dict(period_start=last[0], value=last[1],
                                       available_date=last[2]),
                           change_vs_prev_pct=_pct_change(last[1], prev[1]),
                           change_vs_year_ago_pct=_pct_change(last[1], yoy[1])
                           if yoy else None, n=len(pts))
    wage_ok = _finite_any(wage_now) and wage_now >= 0 \
        and _finite_any(wage_prev) and wage_prev > 0
    nominal = _pct_change(wage_now, wage_prev) if wage_ok else None
    real = ((1+nominal/100)/(1+inflation_pct/100)-1)*100 \
        if nominal is not None and _finite_any(inflation_pct) \
        and inflation_pct > -90 else None
    return dict(ok=bool(emp_out or wage_ok),
                abstained=not (emp_out or wage_ok), approved=False,
                employment=emp_out,
                wages=dict(wage_now=wage_now, wage_prev=wage_prev,
                           nominal_change_pct=nominal,
                           inflation_pct=inflation_pct
                           if _finite_any(inflation_pct) else None,
                           real_change_pct=real,
                           provenance="user_entered_not_official")
                if wage_ok else None,
                wage_gap=not wage_ok,
                gaps=([] if emp_out else
                      ["no_sourced_employment_series_supplied"])
                + ([] if wage_ok else
                   ["no_licensed_wage_series_in_local_snapshot"]))

# ---------- V40–V49: دين واستثمار ومخاطر ومخرجات (مرآة JS) ----------
# بحثي/افتراضي موسوم، صفر توقعات معتمدة، فجوات معلنة: لا DSA رسمي،
# لا تفصيل قطاعي للاستثمار، لا مناخ مرخص، لا موصّل Power BI حي.
import io as _io, struct as _struct, zipfile as _zipfile
from xml.sax.saxutils import escape as _xesc

def _fin49(v, lo, hi):
    return _finite_any(v) and lo <= v <= hi

def _series49(s):
    if not _src_ok(s):
        return None
    h = _clean_points(s.get("history"))
    latest = s.get("latest") or {}
    if not h and not _finite_any(latest.get("value")):
        return None
    last = h[-1] if h else (latest.get("period_start"), latest["value"],
                            latest.get("available_date"))
    vals = [p[1] for p in h]
    avg = lambda k: (sum(vals[-k:])/min(k, len(vals))) if vals else None
    return dict(id=s.get("series_id") or "", label_ar=s.get("label_ar") or "",
                label_en=s.get("label_en") or "", unit=s.get("unit") or "",
                source=s["source"], licence=s.get("licence") or "",
                n=len(h), latest=dict(period_start=last[0], value=last[1],
                                      available_date=last[2]),
                avg5=avg(5), avg10=avg(10),
                min=min(vals) if vals else None,
                max=max(vals) if vals else None)

def debt_sustainability(external_debt_series=None, debt_service_series=None,
                        short_term_series=None, reserves_series=None,
                        debt0_pct_gdp=None, interest_pct=None,
                        growth_pct=None, primary_balance_pct=None, years=10):
    """V40: مؤشرات موثقة بعتبات بحثية معلنة + مسار افتراضي؛ ليس DSA رسميًا."""
    ind = dict(external_debt_pct_gni=_series49(external_debt_series),
               debt_service_pct_exports=_series49(debt_service_series),
               short_term_pct_reserves=_series49(short_term_series),
               reserves_months=_series49(reserves_series))
    sourced = sum(1 for v in ind.values() if v)
    if not isinstance(years, int) or not 1 <= years <= 30:
        years = 10
    has_path = (_fin49(debt0_pct_gdp, 0, 1000) and _fin49(interest_pct, -20, 100)
                and _fin49(growth_pct, -50, 100) and growth_pct > -100
                and _fin49(primary_balance_pct, -50, 50))
    path = pb_star = verdict = None
    if has_path:
        path = [dict(year=0, debt_pct_gdp=debt0_pct_gdp)]
        d = debt0_pct_gdp
        for t in range(1, years+1):
            d = d*(1+interest_pct/100)/(1+growth_pct/100) - primary_balance_pct
            path.append(dict(year=t, debt_pct_gdp=d))
        pb_star = debt0_pct_gdp*((interest_pct-growth_pct)/100)/(1+growth_pct/100)
        verdict = ("falling_hypothetical" if path[-1]["debt_pct_gdp"] < debt0_pct_gdp-1e-9
                   else "rising_hypothetical" if path[-1]["debt_pct_gdp"] > debt0_pct_gdp+1e-9
                   else "stable_hypothetical")
    flags = []
    def flag(key, val, amber, red, direction):
        if val is None:
            return
        lvl = ("red" if val < red else "amber" if val < amber else "green") \
            if direction == "below" else \
            ("red" if val > red else "amber" if val > amber else "green")
        flags.append(dict(key=key, value=val, level=lvl, amber=amber, red=red,
                          direction=direction,
                          basis="declared_research_illustrative_threshold_not_imf_dsa"))
    v = lambda k: ind[k]["latest"]["value"] if ind[k] else None
    flag("debt_service_pct_exports", v("debt_service_pct_exports"), 20, 30, "above")
    flag("short_term_debt_pct_reserves", v("short_term_pct_reserves"), 50, 100, "above")
    flag("reserves_months_imports", v("reserves_months"), 4, 3, "below")
    flag("external_debt_pct_gni", v("external_debt_pct_gni"), 40, 60, "above")
    ok = sourced > 0 or has_path
    return dict(ok=ok, abstained=not ok, approved=False, hypothetical=has_path,
                indicators=ind, sourced_indicators=sourced, flags=flags,
                red_flags=sum(1 for f in flags if f["level"] == "red"),
                amber_flags=sum(1 for f in flags if f["level"] == "amber"),
                path=path, pb_star=pb_star, verdict=verdict,
                gaps=["no_official_imf_dsa_in_snapshot",
                      "no_maturity_currency_creditor_breakdown",
                      "no_government_debt_gdp_series_in_snapshot_user_entered_only",
                      "thresholds_research_illustrative_not_official"])

def fdi_analysis(fdi_series=None, remittances_series=None,
                 current_account_series=None, shock_pp=None):
    """V41: تدفق استثمار موثق وسياقه؛ لا تفصيل قطاعي مختلق."""
    fdi = _series49(fdi_series)
    if not fdi:
        return dict(ok=False, abstained=True, approved=False, fdi=None,
                    reason="no_sourced_fdi_series",
                    gaps=["no_sector_source_country_greenfield_breakdown_in_snapshot"])
    rem, ca = _series49(remittances_series), _series49(current_account_series)
    latest = fdi["latest"]["value"]
    shock = None
    if _fin49(shock_pp, -50, 50):
        shock = dict(shock_pp=shock_pp, stressed_pct_gdp=latest+shock_pp,
                     hypothetical=True,
                     provenance="user_entered_shock_not_forecast")
    return dict(ok=True, abstained=False, approved=False, fdi=fdi,
                context=dict(
                    remittances_pct_gdp=rem["latest"]["value"] if rem else None,
                    remittances_period=rem["latest"]["period_start"] if rem else None,
                    current_account_pct_gdp=ca["latest"]["value"] if ca else None,
                    current_account_period=ca["latest"]["period_start"] if ca else None),
                volatility=dict(min=fdi["min"], max=fdi["max"],
                                range=(fdi["max"]-fdi["min"])
                                if fdi["min"] is not None else None),
                shock=shock,
                gaps=["no_sector_breakdown_in_snapshot",
                      "no_source_country_breakdown_in_snapshot",
                      "no_greenfield_vs_acquisition_split_in_snapshot",
                      "annual_only_no_quarterly_fdi"])

def geo_climate_risk(wgi_series=None, news_series=None, climate=None):
    """V42: إشارات منفصلة بعتبات معلنة؛ لا درجة مركبة، مناخ مدخل أو فجوة."""
    signals = []
    wgi = _series49(wgi_series)
    if wgi:
        val = wgi["latest"]["value"]
        signals.append(dict(id="wgi_political_stability", value=val,
                            period=wgi["latest"]["period_start"],
                            source=wgi["source"], licence=wgi["licence"],
                            level="red" if val < -1 else "amber" if val < -0.5 else "green",
                            basis="declared_research_band_on_wgi_estimate_minus2.5_to_2.5"))
    if news_series:
        news = news_intel(news_series)
        if news["ok"]:
            mx = max(abs(r["robust_z"] or 0) for r in news["rows"])
            signals.append(dict(id="gdelt_attention_max_abs_z", value=mx,
                                period=None, source="GDELT DOC 2.0 API (local snapshot)",
                                licence="GDELT open data, cite GDELT Project",
                                level="amber" if mx >= 3.5 else "green",
                                basis="attention_spike_is_amber_never_red_volume_is_not_event_proof"))
    clim = climate or {}
    entered = 0
    for key, lo, hi in (("heat_anomaly_c", -10, 15),
                        ("rainfall_change_pct", -100, 200),
                        ("nile_flow_change_pct", -100, 100)):
        val = clim.get(key)
        if _fin49(val, lo, hi):
            entered += 1
            lvl = ("red" if val >= 2 else "amber" if val >= 1 else "green") \
                if key == "heat_anomaly_c" else \
                ("red" if val <= -20 else "amber" if val <= -10 else "green")
            signals.append(dict(id="climate_"+key, value=val, period=None,
                                source="user_entered", licence="", level=lvl,
                                provenance="user_entered_not_official",
                                basis="declared_research_band_user_entered_value"))
    counts = {k: sum(1 for s in signals if s["level"] == k)
              for k in ("red", "amber", "green")}
    return dict(ok=bool(signals), abstained=not signals, approved=False,
                signals=signals, counts=counts, composite_score=None,
                climate_gap=entered == 0, climate_entered=entered,
                gaps=["no_licensed_climate_series_in_snapshot_user_entered_or_gap",
                      "no_event_level_geopolitics_feed_in_snapshot",
                      "gdelt_volume_attention_only_not_event_proof"])

REPORT_BLOCKS = [
    dict(id="title", ar="العنوان والهوية", en="Title & identity"),
    dict(id="summary", ar="الملخص التنفيذي", en="Executive summary"),
    dict(id="scenario", ar="أرقام السيناريو الافتراضي", en="Hypothetical scenario figures"),
    dict(id="items", ar="عناصر أضفتها", en="Your added items"),
    dict(id="series", ar="جدول السلاسل المرخصة", en="Licensed series table"),
    dict(id="gaps", ar="الفجوات والحدود المعلنة", en="Declared gaps & limits"),
    dict(id="sources", ar="المصادر والتراخيص", en="Sources & licences")]

def report_builder_op(blocks, op=None):
    """V43: عمليات كتل التقرير (إضافة/حذف/نقل/إعادة تعيين)."""
    op = op or {}
    valid = [b["id"] for b in REPORT_BLOCKS]
    lst = []
    for x in blocks or []:
        if x in valid and x not in lst:
            lst.append(x)
    t, bid = op.get("type"), op.get("id")
    if t == "add" and bid in valid and bid not in lst:
        lst.append(bid)
    elif t == "remove":
        lst = [x for x in lst if x != bid]
    elif t == "move" and bid in lst:
        frm = lst.index(bid)
        to = op.get("to")
        if not isinstance(to, int):
            to = frm + (-1 if op.get("dir") == "up" else 1)
        to = max(0, min(len(lst)-1, to))
        lst.pop(frm); lst.insert(to, bid)
    elif t == "reset":
        lst = list(valid)
    return dict(blocks=lst,
                available=[b for b in REPORT_BLOCKS if b["id"] not in lst],
                ok=bool(lst), abstained=not lst)

def render_built_report(blocks, ctx=None, fmt="md"):
    """V43: توليد تقرير Markdown/HTML بترتيب الكتل المختارة."""
    ctx = ctx or {}
    lang = "en" if ctx.get("lang") == "en" else "ar"
    L = lambda a, e: e if lang == "en" else a
    sel = report_builder_op(blocks)["blocks"]
    if not sel:
        return dict(ok=False, abstained=True, text="",
                    reason="empty_report_no_blocks_selected")
    fx, items, rows = ctx.get("fx") or {}, ctx.get("items") or [], ctx.get("rows") or []
    f3 = lambda v: f"{v:,.3f}" if _finite_any(v) else "غير معرّف"
    sec = {
        "title": [L("بوصلة الاقتصاد — تقرير مبني بالكتل",
                    "Economic Compass — block-built report"),
                  L("فريق بوصلة القرار | لقطة ", "Decision Compass Team | Snapshot ")
                  + str(ctx.get("snapshot") or "") + " | " + str(ctx.get("as_of") or "")],
        "summary": [L("ملخص تنفيذي", "Executive summary"),
                    L("تقرير بحثي: أرقام افتراضية موسومة، صفر توقعات معتمدة.",
                      "Research report: labelled hypothetical figures, zero approved forecasts.")],
        "scenario": [L("أرقام السيناريو الافتراضي (مليار دولار)",
                       "Hypothetical scenario figures (USD bn)"),
                     L("الفجوة ", "Gap ") + f3(fx.get("gap")) + " | "
                     + L("التمويل ", "Financing ") + f3(fx.get("fin")) + " | "
                     + L("المتبقي ", "Residual ") + f3(fx.get("residual"))]
                    + financing_lines(fx, lang)
                    + [PEAK_NOTE_EN if lang == "en" else PEAK_NOTE_AR],
        "items": [L("عناصر أضفتها", "Your added items")]
                 + (["- "+str(x) for x in items] or [L("(لا عناصر مضافة)", "(no added items)")]),
        "series": [L("جدول السلاسل المرخصة", "Licensed series table")]
                  + ([" | ".join(str(r.get(k) or "") for k in
                                 ("label_ar", "value", "unit", "period_start", "source"))
                      for r in rows[:50]] or [L("(لا صفوف سلاسل)", "(no series rows)")]),
        "gaps": [L("الفجوات والحدود المعلنة", "Declared gaps & limits"),
                 L("لا بيانات حية، لا توقع معتمد، والافتراضي موسوم.",
                   "No live data, no approved forecast; hypotheticals labelled.")],
        "sources": [L("المصادر والتراخيص", "Sources & licences")]
                   + sorted({(r.get("source") or "")+" | "+(r.get("licence") or "")
                             for r in rows} - {" | "})[:20]}
    parts = [sec[i] for i in sel]
    if fmt == "html":
        body = "".join("<section><h2>"+_xesc(p[0])+"</h2>"
                       + "".join("<p>"+_xesc(l)+"</p>" for l in p[1:])
                       + "</section>" for p in parts)
        return dict(ok=True, abstained=False, blocks=sel, format="html",
                    text="<!doctype html><html lang=\""+lang+"\"><head>"
                    "<meta charset=utf-8></head><body>"+body+"</body></html>")
    return dict(ok=True, abstained=False, blocks=sel, format="md",
                text="\n\n".join("## "+p[0]+"\n"+"\n".join(p[1:]) for p in parts)+"\n")

def _rows49(rows):
    return [r for r in (rows or []) if isinstance(r, dict)
            and _finite_any(r.get("value"))]

def offline_report(rows, ctx=None):
    """V44: HTML تفاعلي واحد دون اتصال، بلا أي مرجع خارجي."""
    ctx = ctx or {}
    clean = [dict(label=str(r.get("label_ar") or r.get("label_en") or r.get("id") or "")[:200],
                  value=r["value"], unit=str(r.get("unit") or "")[:40],
                  period=str(r.get("period_start") or "")[:20],
                  source=str(r.get("source") or "")[:200],
                  licence=str(r.get("licence") or "")[:120])
             for r in _rows49(rows)[:500]]
    if not clean:
        return dict(ok=False, abstained=True, html="",
                    reason="no_numeric_rows_for_offline_report")
    data = json.dumps(clean, ensure_ascii=False).replace("<", "\\u003c")
    title = _xesc(ctx.get("title") or
                   "بوصلة الاقتصاد — تقرير تفاعلي دون اتصال / Economic Compass — offline interactive report")
    html = ("<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=utf-8>"
            "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; "
            "style-src 'unsafe-inline'; script-src 'unsafe-inline'\">"
            "<title>"+title+"</title><style>body{font-family:sans-serif;background:#FAF8F1;"
            "color:#071831;margin:2rem}table{border-collapse:collapse;width:100%}"
            "td,th{border:1px solid #999;padding:.4rem;text-align:start}"
            ".bar{background:#087E83;height:14px;min-width:2px}</style></head><body>"
            "<h1>"+title+"</h1><p>لقطة / Snapshot: "+_xesc(str(ctx.get("snapshot") or ""))
            +" | صفر توقعات معتمدة / Zero approved forecasts</p>"
            "<label for=q>تصفية / Filter</label> <input id=q type=search>"
            "<button id=sort type=button>فرز بالقيمة / Sort by value</button>"
            "<div id=out></div><script>\"use strict\";var ROWS="+data+";var desc=true;"
            "function esc(s){return String(s).replace(/[&<>\"']/g,function(c){"
            "return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}"
            "function draw(){var q=document.getElementById('q').value.toLowerCase();"
            "var rows=ROWS.filter(function(r){return !q||(r.label+' '+r.source)"
            ".toLowerCase().indexOf(q)>=0});"
            "var mx=Math.max.apply(null,rows.map(function(r){return Math.abs(r.value)})"
            ".concat([1]));"
            "document.getElementById('out').innerHTML='<table><tr><th>المؤشر / Indicator</th>"
            "<th>القيمة / Value</th><th></th><th>الفترة / Period</th>"
            "<th>المصدر والترخيص / Source & licence</th></tr>'"
            "+rows.map(function(r){return '<tr><td>'+esc(r.label)+'</td><td>'+r.value+' '"
            "+esc(r.unit)+'</td><td style=\"width:30%\"><div class=bar style=\"width:'"
            "+Math.max(1,Math.abs(r.value)/mx*100)+'%\"></div></td><td>'+esc(r.period)"
            "+'</td><td>'+esc(r.source)+' | '+esc(r.licence)+'</td></tr>'}).join('')"
            "+'</table><p>'+rows.length+' / '+ROWS.length+'</p>'}"
            "document.getElementById('q').addEventListener('input',draw);"
            "document.getElementById('sort').addEventListener('click',function(){desc=!desc;"
            "ROWS.sort(function(a,b){return desc?b.value-a.value:a.value-b.value});draw()});"
            "draw();</"+"script></body></html>")
    return dict(ok=True, abstained=False, html=html, rows=len(clean),
                external_refs=any(x in html for x in ("http://", "https://", "src=", "href=")))

def _zip_bytes(files):
    buf = _io.BytesIO()
    with _zipfile.ZipFile(buf, "w", _zipfile.ZIP_DEFLATED) as z:
        for name, content in files:
            z.writestr(name, content)
    return buf.getvalue()

def _xlsx_simple(lines):
    rows = ""
    for i, line in enumerate(lines):
        cells = ""
        for j, c in enumerate(str(line).split("\t")):
            ref = chr(65+j)+str(i+1)
            try:
                num = float(c)
                cells += f'<c r="{ref}"><v>{num}</v></c>'
            except (TypeError, ValueError):
                cells += (f'<c r="{ref}" t="inlineStr"><is>'
                          f'<t xml:space="preserve">{_xesc(c)}</t></is></c>')
        rows += f'<row r="{i+1}">{cells}</row>'
    return _zip_bytes([
        ("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),
        ("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'),
        ("xl/workbook.xml", '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>'),
        ("xl/_rels/workbook.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'),
        ("xl/worksheets/sheet1.xml", '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+rows+"</sheetData></worksheet>")])

def pptx_editable_chart(rows, ctx=None):
    """V45: PPTX برسم أصلي قابل للتحرير ومصنف مضمن (بنية مختبرة آليًا)."""
    ctx = ctx or {}
    clean = _rows49(rows)[:24]
    if len(clean) < 2:
        return dict(ok=False, abstained=True, bytes=None,
                    reason="need_at_least_2_numeric_rows_for_chart")
    if len({r.get("unit") or "" for r in clean}) > 1:
        return dict(ok=False, abstained=True, bytes=None,
                    reason="mixed_units_not_charted_as_one_quantity")
    title = str(ctx.get("title") or
                "بوصلة الاقتصاد — رسم قابل للتحرير / Economic Compass — editable chart")
    cats = [str(r.get("label_ar") or r.get("label_en") or r.get("id") or "")[:60]
            for r in clean]
    vals = [r["value"] for r in clean]
    n = len(clean)
    wb = _xlsx_simple(["label\tvalue"] +
                      [c.replace("\t", " ")+"\t"+str(v) for c, v in zip(cats, vals)])
    chart = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" '
             'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
             'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
             '<c:chart><c:title><c:tx><c:v>'+_xesc(title)+'</c:v></c:tx>'
             '<c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>'
             '<c:plotArea><c:layout/><c:barChart><c:barDir val="col"/>'
             '<c:grouping val="clustered"/><c:varyColors val="0"/>'
             '<c:ser><c:idx val="0"/><c:order val="0"/>'
             '<c:tx><c:v>value</c:v></c:tx>'
             '<c:cat><c:strRef><c:f>Sheet1!$A$2:$A$'+str(n+1)+'</c:f>'
             '<c:strCache><c:ptCount val="'+str(n)+'"/>'
             + "".join(f'<c:pt idx="{i}"><c:v>{_xesc(c)}</c:v></c:pt>'
                       for i, c in enumerate(cats))
             + '</c:strCache></c:strRef></c:cat>'
             '<c:val><c:numRef><c:f>Sheet1!$B$2:$B$'+str(n+1)+'</c:f>'
             '<c:numCache><c:formatCode>General</c:formatCode>'
             '<c:ptCount val="'+str(n)+'"/>'
             + "".join(f'<c:pt idx="{i}"><c:v>{v}</c:v></c:pt>'
                       for i, v in enumerate(vals))
             + '</c:numCache></c:numRef></c:val></c:ser>'
             '<c:catAx><c:axId val="111"/><c:scaling><c:orientation val="minMax"/></c:scaling>'
             '<c:delete val="0"/><c:axPos val="b"/><c:crossAx val="222"/></c:catAx>'
             '<c:valAx><c:axId val="222"/><c:scaling><c:orientation val="minMax"/></c:scaling>'
             '<c:delete val="0"/><c:axPos val="l"/><c:majorGridlines/><c:crossAx val="111"/></c:valAx>'
             '</c:barChart></c:plotArea><c:plotVisOnly val="1"/></c:chart>'
             '<c:externalData r:id="rId1"><c:autoUpdate val="0"/></c:externalData></c:chartSpace>')
    slide = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" '
             'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
             'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
             '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
             '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
             '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
             '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="3" name="Chart 1"/>'
             '<p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>'
             '<p:xfrm><a:off x="457200" y="457200"/><a:ext cx="8229600" cy="5486400"/></p:xfrm>'
             '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart">'
             '<c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rId1"/>'
             '</a:graphicData></a:graphic></p:graphicFrame></p:spTree></p:cSld></p:sld>')
    data = _zip_bytes([
        ("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="xlsx" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/><Override PartName="/ppt/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/></Types>'),
        ("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>'),
        ("ppt/presentation.xml", '<?xml version="1.0"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldSz cx="9144000" cy="6858000"/><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst></p:presentation>'),
        ("ppt/_rels/presentation.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/></Relationships>'),
        ("ppt/slides/slide1.xml", slide),
        ("ppt/slides/_rels/slide1.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart1.xml"/></Relationships>'),
        ("ppt/charts/chart1.xml", chart),
        ("ppt/charts/_rels/chart1.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/package" Target="../embeddings/Microsoft_Excel_Worksheet1.xlsx"/></Relationships>'),
        ("ppt/embeddings/Microsoft_Excel_Worksheet1.xlsx", wb)])
    return dict(ok=True, abstained=False, bytes=data, rows=n, editable_chart=True,
                gaps=["not_opened_in_real_powerpoint_in_this_environment_structure_tested_only"])

def power_query_m(ctx=None):
    """V46/V47: كود Power Query (M) لملف CSV المحلي."""
    ctx = ctx or {}
    path = str(ctx.get("csv_path") or
               "C:\\\\economic-compass\\\\licensed-history-embedded.csv").replace('"', "")
    return "\n".join([
        "// بوصلة الاقتصاد — Power Query (M) لملف CSV المحلي المرخص",
        "// Economic Compass — Power Query (M) for the local licensed CSV",
        "let",
        '    CsvPath = "'+path+'",',
        "    Source = Csv.Document(File.Contents(CsvPath),",
        "        [Delimiter=\",\", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),",
        "    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),",
        "    Typed = Table.TransformColumnTypes(Headers, {",
        '        {"value", type number}, {"period_start", type date}}),',
        "    Clean = Table.SelectRows(Typed, each [value] <> null)",
        "in",
        "    Clean"])

def excel_formulas(rows, ctx=None):
    """V46: XLSX بصيغ حية وورقتي Power Query وتعليمات."""
    ctx = ctx or {}
    clean = _rows49(rows)[:200]
    if not clean:
        return dict(ok=False, abstained=True, bytes=None,
                    reason="no_numeric_rows_for_excel")
    n, last = len(clean), len(clean)+1
    cs = lambda ref, t: (f'<c r="{ref}" t="inlineStr"><is>'
                         f'<t xml:space="preserve">{_xesc(str(t))}</t></is></c>')
    cn = lambda ref, v: f'<c r="{ref}"><v>{v}</v></c>'
    cf = lambda ref, f: f'<c r="{ref}"><f>{_xesc(f)}</f></c>'
    sheet = ('<row r="1">'+cs("A1", "label / المؤشر")+cs("B1", "value / القيمة")
             +cs("C1", "rows_with_same_unit / صفوف بنفس الوحدة")+cs("D1", "unit / الوحدة")
             +cs("E1", "period / الفترة")+cs("F1", "source / المصدر")+"</row>")
    for i, r in enumerate(clean):
        k = i+2
        sheet += (f'<row r="{k}">'
                  + cs(f"A{k}", r.get("label_ar") or r.get("label_en") or r.get("id") or "")
                  + cn(f"B{k}", r["value"])
                  + cf(f"C{k}", f"COUNTIF($D$2:$D${last},D{k})")
                  + cs(f"D{k}", r.get("unit") or "")
                  + cs(f"E{k}", r.get("period_start") or "")
                  + cs(f"F{k}", r.get("source") or "") + "</row>")
    sr = last+1
    sheet += (f'<row r="{sr}">'+cs(f"A{sr}", "ROW COUNT / عدد الصفوف (no cross-unit total)")
              + cf(f"B{sr}", f"COUNT(B2:B{last})") + "</row>"
              + f'<row r="{sr+1}">'+cs(f"A{sr+1}", "DISTINCT UNITS / وحدات مميزة")
              + cf(f"B{sr+1}", f"SUMPRODUCT(1/COUNTIF(D2:D{last},D2:D{last}))") + "</row>")
    pq = power_query_m(ctx)
    pq_sheet = "".join(f'<row r="{i+1}">'+cs(f"A{i+1}", l)+"</row>"
                       for i, l in enumerate(pq.split("\n")))
    instr = ["تعليمات Power Query / Power Query instructions:",
             "1) في Excel: البيانات > الحصول على البيانات > استعلام فارغ.",
             "   In Excel: Data > Get Data > Blank Query.",
             "2) الصق كود M من ورقة PowerQuery_M وغيّر مسار CSV.",
             "   Paste the M code from sheet PowerQuery_M; set your CSV path.",
             "3) إغلاق وتحميل. لا اتصال حي — ملف محلي فقط.",
             "   Close & Load. No live connection — local file only."]
    ins_sheet = "".join(f'<row r="{i+1}">'+cs(f"A{i+1}", l)+"</row>"
                        for i, l in enumerate(instr))
    ws = lambda body: ('<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'
                       + body + "</sheetData></worksheet>")
    data = _zip_bytes([
        ("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),
        ("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'),
        ("xl/workbook.xml", '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Data" sheetId="1" r:id="rId1"/><sheet name="PowerQuery_M" sheetId="2" r:id="rId2"/><sheet name="Instructions" sheetId="3" r:id="rId3"/></sheets></workbook>'),
        ("xl/_rels/workbook.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/></Relationships>'),
        ("xl/worksheets/sheet1.xml", ws(sheet)),
        ("xl/worksheets/sheet2.xml", ws(pq_sheet)),
        ("xl/worksheets/sheet3.xml", ws(ins_sheet))])
    return dict(ok=True, abstained=False, bytes=data, rows=n, live_formulas=True,
                formulas=["COUNT", "COUNTIF same-unit", "SUMPRODUCT distinct units"],
                power_query_m=pq, instructions="\n".join(instr),
                gaps=["not_opened_in_real_excel_in_this_environment_structure_tested_only"])

def powerbi_pack(rows, ctx=None):
    """V47: ملفات استيراد Power BI وتعليمات؛ ليس PBIX ولا موصّلًا حيًا."""
    ctx = ctx or {}
    clean = _rows49(rows)[:500]
    if not clean:
        return dict(ok=False, abstained=True, files=None,
                    reason="no_numeric_rows_for_powerbi_pack")
    def cell(v):
        t = str(v if v is not None else "")
        if t[:1] in "=+-@\t\r|":
            t = "'"+t
        return '"'+t.replace('"', '""')+'"'
    csv = ("\ufefflabel,value,unit,period_start,source,licence,snapshot,approved_forecasts\n"
           + "\n".join(",".join(cell(x) for x in (
               r.get("label_ar") or r.get("label_en") or r.get("id") or "",
               r["value"], r.get("unit") or "", r.get("period_start") or "",
               r.get("source") or "", r.get("licence") or "",
               ctx.get("snapshot") or "", 0)) for r in clean) + "\n")
    dax = "\n".join(["// بوصلة الاقتصاد — مقاييس DAX / Economic Compass — DAX measures",
                     "// Rename the imported table to EconomicCompass first",
                     "// No total/average across unlike units",
                     "Row Count = COUNTROWS ( EconomicCompass )",
                     "Distinct Units = DISTINCTCOUNT ( EconomicCompass[unit] )",
                     "Approved Forecasts = 0"])
    theme = json.dumps(dict(name="Economic Compass",
                            dataColors=["#154586", "#087E83", "#C99A39",
                                        "#071831", "#6a4c93", "#0a7a5c"],
                            background="#FAF8F1", foreground="#071831",
                            tableAccent="#C99A39"), indent=2)
    instructions = "\n".join([
        "Power BI — تعليمات الاستيراد / Import instructions",
        "1) نزّل ملف economic-compass-powerbi.csv.",
        "   Download economic-compass-powerbi.csv.",
        "2) في Power BI Desktop: الحصول على البيانات > نص/CSV واختر الملف، ثم أعد تسمية الجدول إلى EconomicCompass.",
        "   In Power BI Desktop: Get Data > Text/CSV, pick the file, then rename the table to EconomicCompass.",
        "3) أو الصق كود M (.pq) في استعلام فارغ وعدّل المسار.",
        "   Or paste the M code (.pq) into a blank query and set the path.",
        "4) أضف مقاييس DAX وطبّق سمة JSON من عرض > السمات.",
        "   Add DAX measures; apply the theme JSON via View > Themes.",
        "حدود صريحة: هذا ليس ملف PBIX/PBIT ولا موصّلًا حيًا؛ لا تحديث تلقائي.",
        "Honest limit: not a PBIX/PBIT file, not a live connector; no auto-refresh.",
        "صفر توقعات معتمدة. لقطة / Snapshot: "+str(ctx.get("snapshot") or "")])
    return dict(ok=True, abstained=False, rows=len(clean),
                files={"economic-compass-powerbi.csv": csv,
                       "economic-compass-powerquery.pq": power_query_m(ctx),
                       "economic-compass-measures.dax": dax,
                       "economic-compass-theme.json": theme,
                       "POWERBI-INSTRUCTIONS-AR-EN.txt": instructions},
                instructions=instructions, live_connector=False, pbix=False,
                gaps=["no_pbix_or_pbit_generated",
                      "no_live_powerbi_connector_or_auto_refresh",
                      "not_opened_in_powerbi_desktop_in_this_environment"])

def sdmx_json(rows, ctx=None):
    """V48: SDMX-JSON بأسلوب SDMX؛ غير موثق بسجل رسمي (معلن)."""
    ctx = ctx or {}
    clean = _rows49(rows)[:1000]
    if not clean:
        return dict(ok=False, abstained=True, text="",
                    reason="no_numeric_rows_for_sdmx")
    series = {str(i): dict(attributes=[r.get("unit") or "", r.get("source") or "",
                                       r.get("licence") or ""],
                           observations={"0": [r["value"]]})
              for i, r in enumerate(clean)}
    doc = dict(meta=dict(id="economic-compass-"+str(ctx.get("snapshot") or "snapshot"),
                         prepared=ctx.get("as_of") or "",
                         sender=dict(id="ECONOMIC_COMPASS_RESEARCH"),
                         note="SDMX-JSON-style; not registry validated; zero approved forecasts"),
               data=dict(dataSets=[dict(action="Information", series=series)],
                         structure=dict(
                             name="Economic Compass licensed series (research)",
                             dimensions=dict(
                                 series=[dict(id="SERIES", values=[
                                     dict(id=str(r.get("id") or r.get("label_en") or "series"),
                                          name=str(r.get("label_ar") or ""))
                                     for r in clean])],
                                 observation=[dict(id="TIME_PERIOD", values=[
                                     dict(id=str(r.get("period_start") or ""))
                                     for r in clean])]),
                             attributes=dict(series=[dict(id="UNIT"),
                                                     dict(id="SOURCE"),
                                                     dict(id="LICENCE")]))))
    return dict(ok=True, abstained=False, rows=len(clean),
                text=json.dumps(doc, ensure_ascii=False, indent=2),
                gaps=["sdmx_json_style_not_registry_validated",
                      "no_official_sdmx_dataflow_id"])

def json_export(rows, ctx=None):
    """V48: JSON كامل بالمصادر، صفر توقعات معتمدة."""
    ctx = ctx or {}
    clean = _rows49(rows)
    if not clean:
        return dict(ok=False, abstained=True, text="",
                    reason="no_numeric_rows_for_json")
    return dict(ok=True, abstained=False, rows=len(clean),
                text=json.dumps(dict(snapshot=ctx.get("snapshot") or "",
                                     as_of=ctx.get("as_of") or "",
                                     hypothetical=True, approved_forecasts=0,
                                     rows=clean), ensure_ascii=False, indent=2))

def parquet_export(columns, rows):
    """V48: Parquet دنيا — نص/عدد مطلوب، PLAIN، بلا ضغط ولا قيم خالية."""
    cols = columns or []
    data = rows or []
    if (not cols or not data or any(
            not isinstance(c, dict) or not c.get("name")
            or c.get("type") not in ("string", "double") for c in cols)):
        return dict(ok=False, abstained=True, bytes=None,
                    reason="parquet_needs_named_string_or_double_columns_and_rows")
    for r in data:
        if not isinstance(r, (list, tuple)) or len(r) != len(cols):
            return dict(ok=False, abstained=True, bytes=None,
                        reason="parquet_row_width_mismatch")
        for c, v in zip(cols, r):
            if c["type"] == "double" and not _finite_any(v):
                return dict(ok=False, abstained=True, bytes=None,
                            reason="parquet_null_or_nonfinite_double_not_supported")
            if c["type"] == "string" and not isinstance(v, str):
                return dict(ok=False, abstained=True, bytes=None,
                            reason="parquet_null_or_nonstring_not_supported")
    T = dict(STOP=0, I32=5, I64=6, BINARY=8, LIST=9, STRUCT=12)
    def varint(v):
        out = []
        while True:
            b = v & 127; v >>= 7
            if v:
                b |= 128
            out.append(b)
            if not v:
                return out
    zig = lambda v: varint((v << 1) ^ (v >> 31))
    def field(prev, i, t):
        d = i - prev
        return [(d << 4) | t] if 0 < d <= 15 else [t] + zig(i)
    lh = lambda n, et: [(n << 4) | et] if n < 15 else [0xF0 | et] + varint(n)
    def bin_(s):
        b = s.encode("utf-8")
        return varint(len(b)) + list(b)
    def struct(fields):
        out, prev = [], 0
        for i, t, payload in fields:
            out += field(prev, i, t) + payload
            prev = i
        out.append(T["STOP"])
        return out
    pages = []
    for ci, c in enumerate(cols):
        body = []
        for r in data:
            v = r[ci]
            if c["type"] == "double":
                body += list(_struct.pack("<d", float(v)))
            else:
                b = v.encode("utf-8")
                body += list(_struct.pack("<i", len(b))) + list(b)
        dh = struct([(1, T["I32"], zig(len(data))), (2, T["I32"], zig(0)),
                     (3, T["I32"], zig(3)), (4, T["I32"], zig(3))])
        hdr = struct([(1, T["I32"], zig(0)), (2, T["I32"], zig(len(body))),
                      (3, T["I32"], zig(len(body))), (5, T["STRUCT"], dh)])
        pages.append(hdr + body)
    offset, chunks = 4, []
    for c, pg in zip(cols, pages):
        meta = struct([(1, T["I32"], zig(5 if c["type"] == "double" else 6)),
                       (2, T["LIST"], lh(2, T["I32"]) + zig(0) + zig(3)),
                       (3, T["LIST"], lh(1, T["BINARY"]) + bin_(c["name"])),
                       (4, T["I32"], zig(0)), (5, T["I64"], zig(len(data))),
                       (6, T["I64"], zig(len(pg))), (7, T["I64"], zig(len(pg))),
                       (9, T["I64"], zig(offset))])
        chunks.append(struct([(2, T["I64"], zig(offset)), (3, T["STRUCT"], meta)]))
        offset += len(pg)
    schema = [struct([(4, T["BINARY"], bin_("schema")),
                      (5, T["I32"], zig(len(cols)))])]
    for c in cols:
        f = [(1, T["I32"], zig(5 if c["type"] == "double" else 6)),
             (3, T["I32"], zig(0)), (4, T["BINARY"], bin_(c["name"]))]
        if c["type"] == "string":
            f += [(6, T["I32"], zig(0)),
                  (10, T["STRUCT"], struct([(1, T["STRUCT"], struct([]))]))]
        schema.append(struct(f))
    total = sum(len(p) for p in pages)
    rg = struct([(1, T["LIST"], lh(len(chunks), T["STRUCT"])
                  + [b for ch in chunks for b in ch]),
                 (2, T["I64"], zig(total)), (3, T["I64"], zig(len(data)))])
    kv = struct([(1, T["BINARY"], bin_("economic_compass")),
                 (2, T["BINARY"], bin_("research; zero approved forecasts; minimal plain parquet"))])
    footer = struct([(1, T["I32"], zig(1)),
                     (2, T["LIST"], lh(len(schema), T["STRUCT"])
                      + [b for s in schema for b in s]),
                     (3, T["I64"], zig(len(data))),
                     (4, T["LIST"], lh(1, T["STRUCT"]) + rg),
                     (5, T["LIST"], lh(1, T["STRUCT"]) + kv),
                     (6, T["BINARY"], bin_("economic-compass minimal parquet writer (python)"))])
    data_bytes = (b"PAR1" + b"".join(bytes(p) for p in pages) + bytes(footer)
                  + _struct.pack("<i", len(footer)) + b"PAR1")
    return dict(ok=True, abstained=False, bytes=data_bytes, rows=len(data),
                columns=[c["name"] for c in cols],
                gaps=["minimal_subset_required_string_double_plain_uncompressed_no_nulls",
                      "no_dictionary_or_compression",
                      "reader_checked_with_pyarrow_during_development"])

def bilingual_report(ctx=None):
    """V49: تقرير عربي/إنجليزي بأرقام متطابقة مفحوصة آليًا."""
    import re as _re
    ctx = ctx or {}
    fx = ctx.get("fx") or {}
    nums = [fx.get(k) for k in ("gap", "fin", "residual", "peak")]
    if any(not _finite_any(v) for v in nums):
        return dict(ok=False, abstained=True, md="", html="",
                    reason="bilingual_report_needs_finite_scenario_figures")
    items = [str(x) for x in (ctx.get("items") or [])]
    f3 = lambda v: f"{v:,.3f}"
    ar = (["# بوصلة الاقتصاد — تقرير ثنائي اللغة",
          "فريق بوصلة القرار | لقطة "+str(ctx.get("snapshot") or "")
          +" | تاريخ المعرفة "+str(ctx.get("as_of") or ""),
          "الفجوة قبل التمويل: "+f3(fx["gap"])+" مليار دولار (افتراضي)",
          "التمويل: "+f3(fx["fin"])+" مليار دولار",
          "الفجوة المتبقية: "+f3(fx["residual"])+" مليار دولار"]
         + financing_lines(fx, "ar") + [PEAK_NOTE_AR] + [
          "صفر توقعات معتمدة. أرقام افتراضية ليست حكومية فعلية."])
    en = (["# Economic Compass — Bilingual Report",
          "Decision Compass Team | Snapshot "+str(ctx.get("snapshot") or "")
          +" | As of "+str(ctx.get("as_of") or ""),
          "Gap before financing: "+f3(fx["gap"])+" USD bn (hypothetical)",
          "Financing: "+f3(fx["fin"])+" USD bn",
          "Residual gap: "+f3(fx["residual"])+" USD bn"]
         + financing_lines(fx, "en") + [PEAK_NOTE_EN] + [
          "Zero approved forecasts. Hypothetical figures, not actual government data."])
    if items:
        ar += ["عناصر مضافة:"] + ["- "+x for x in items]
        en += ["Added items:"] + ["- "+x for x in items]
    extract = lambda t: [float(x.replace(",", ""))
                         for x in _re.findall(r"-?\d[\d,]*(?:\.\d+)?", t)]
    ar_text, en_text = "\n".join(ar), "\n".join(en)
    na, ne = extract(ar_text), extract(en_text)
    parity = len(na) == len(ne) and all(abs(a-b) < 1e-9 for a, b in zip(na, ne))
    html = ("<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=utf-8>"
            "<title>بوصلة الاقتصاد — تقرير ثنائي اللغة</title></head><body>"
            "<section dir=rtl lang=ar>"
            + "".join("<p>"+_xesc(l)+"</p>" for l in ar) + "</section>"
            "<section dir=ltr lang=en>"
            + "".join("<p>"+_xesc(l)+"</p>" for l in en) + "</section>"
            "</body></html>")
    return dict(ok=parity, abstained=not parity,
                md=ar_text+"\n\n---\n\n"+en_text+"\n", html=html,
                parity=dict(ok=parity, numbers_ar=na, numbers_en=ne))


# ================= V50–V59 — مؤسسي محلي ثابت (مرآة Python) =================
# كلها محلية: لا خادم، لا هوية موثقة، لا مزامنة، لا جدولة خلفية،
# لا اعتماد رسمي. صفر توقعات معتمدة.

def sha256_hex(text):
    """V50: بصمة SHA-256 (سلامة لا سلطة توقيع)."""
    import hashlib
    return hashlib.sha256(str(text or "").encode("utf-8")).hexdigest()

def qr_matrix(text):
    """V50: QR Model 2 بايت/ECC M إصدارات 1–6 قناع 0، يولّد محليًا.
    لم يُمسح بجهاز فعلي هنا؛ البنية مختبرة بفك الترميز ومتلازمة صفر."""
    data = list(str(text or "").encode("utf-8"))
    spec = {1: (26, 10, 1, 16, [], 0), 2: (44, 16, 1, 28, [6, 18], 7),
            3: (70, 26, 1, 44, [6, 22], 7), 4: (100, 18, 2, 64, [6, 26], 7),
            5: (134, 24, 2, 86, [6, 30], 7), 6: (172, 16, 4, 108, [6, 34], 7)}
    ver = next((v for v in range(1, 7) if len(data) <= spec[v][3] - 2), 0)
    if not ver:
        return dict(ok=False, abstained=True, bytes=len(data),
                    reason="qr_payload_too_long_for_versions_1_to_6_ecc_m_max_106_bytes")
    total_cw, ec_per, blocks, data_cw, align, remainder = spec[ver]
    bits = []
    def push(val, ln):
        bits.extend((val >> i) & 1 for i in range(ln - 1, -1, -1))
    push(0b0100, 4); push(len(data), 8)
    for b in data:
        push(b, 8)
    cap = data_cw * 8
    bits.extend([0] * min(4, cap - len(bits)))
    while len(bits) % 8:
        bits.append(0)
    cw = []
    for i in range(0, len(bits), 8):
        v = 0
        for b in bits[i:i+8]:
            v = (v << 1) | b
        cw.append(v)
    pad = 0
    while len(cw) < data_cw:
        cw.append(0x11 if pad % 2 else 0xEC); pad += 1
    exp = [0] * 512; log = [0] * 256; x = 1
    for i in range(255):
        exp[i] = x; log[x] = i; x <<= 1
        if x & 0x100:
            x ^= 0x11D
    for i in range(255, 512):
        exp[i] = exp[i - 255]
    gmul = lambda a, b: exp[log[a] + log[b]] if a and b else 0
    gen = [1]
    for i in range(ec_per):
        ng = [0] * (len(gen) + 1)
        for j, c in enumerate(gen):
            ng[j] ^= c; ng[j + 1] ^= gmul(c, exp[i])
        gen = ng
    def rs_remainder(msg):
        res = [0] * ec_per
        for b in msg:
            factor = b ^ res.pop(0); res.append(0)
            for i in range(ec_per):
                res[i] ^= gmul(gen[i + 1], factor)
        return res
    per = data_cw // blocks
    data_blocks = [cw[i*per:(i+1)*per] for i in range(blocks)]
    ec_blocks = [rs_remainder(b) for b in data_blocks]
    final = []
    for i in range(per):
        final.extend(b[i] for b in data_blocks)
    for i in range(ec_per):
        final.extend(b[i] for b in ec_blocks)
    size = 17 + 4 * ver
    mod = [[None] * size for _ in range(size)]
    def set_f(xx, yy, v):
        if 0 <= xx < size and 0 <= yy < size:
            mod[yy][xx] = v
    for i in range(size):
        set_f(6, i, 1 if i % 2 == 0 else 0)
        set_f(i, 6, 1 if i % 2 == 0 else 0)
    def finder(cx, cy):
        for dy in range(-4, 5):
            for dx in range(-4, 5):
                dist = max(abs(dx), abs(dy))
                set_f(cx + dx, cy + dy, 0 if dist in (2, 4) else 1)
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4)
    for ay in align:
        for ax in align:
            if mod[ay][ax] is not None:
                continue
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    set_f(ax + dx, ay + dy,
                          0 if max(abs(dx), abs(dy)) == 1 else 1)
    for i in range(6):
        set_f(8, i, 0)
    set_f(8, 7, 0); set_f(8, 8, 0); set_f(7, 8, 0)
    for i in range(9, 15):
        set_f(14 - i, 8, 0)
    for i in range(8):
        set_f(size - 1 - i, 8, 0)
    for i in range(8, 15):
        set_f(8, size - 15 + i, 0)
    set_f(8, size - 8, 1)
    stream = []
    for b in final:
        stream.extend((b >> i) & 1 for i in range(7, -1, -1))
    stream.extend([0] * remainder)
    idx = 0
    right = size - 1
    while right >= 1:
        if right == 6:
            right = 5
        for vert in range(size):
            for j in range(2):
                xx = right - j
                yy = size - 1 - vert if ((right + 1) // 2) % 2 == 0 else vert
                if mod[yy][xx] is None:
                    bit = stream[idx] if idx < len(stream) else 0
                    idx += 1
                    if (xx + yy) % 2 == 0:
                        bit ^= 1
                    mod[yy][xx] = bit
        right -= 2
    rem = 0
    for _ in range(10):
        rem = (rem << 1) ^ (0x537 if (rem >> 9) & 1 else 0)
    fmt_bits = ((0 << 10) | (rem & 0x3FF)) ^ 0x5412
    get_bit = lambda i: (fmt_bits >> i) & 1
    for i in range(6):
        set_f(8, i, get_bit(i))
    set_f(8, 7, get_bit(6)); set_f(8, 8, get_bit(7)); set_f(7, 8, get_bit(8))
    for i in range(9, 15):
        set_f(14 - i, 8, get_bit(i))
    for i in range(8):
        set_f(size - 1 - i, 8, get_bit(i))
    for i in range(8, 15):
        set_f(8, size - 15 + i, get_bit(i))
    set_f(8, size - 8, 1)
    return dict(ok=True, abstained=False, version=ver, size=size, ecc="M",
                mask=0, bytes=len(data),
                matrix=[[1 if v else 0 for v in row] for row in mod],
                gaps=["qr_versions_1_to_6_ecc_m_byte_mode_only_max_106_bytes",
                      "fixed_mask_0_valid_but_not_penalty_optimized",
                      "not_scanned_with_physical_device_in_this_environment"])

def qr_svg(text, scale=6):
    q = qr_matrix(text)
    if not q["ok"]:
        return dict(q, svg="")
    quiet, dim = 4, (q["size"] + 8) * scale
    path = "".join(
        f"M{(x+quiet)*scale} {(y+quiet)*scale}h{scale}v{scale}h-{scale}z"
        for y, row in enumerate(q["matrix"]) for x, v in enumerate(row) if v)
    return dict(q, svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{dim}" '
                        f'height="{dim}" viewBox="0 0 {dim} {dim}" role="img" '
                        f'aria-label="QR"><rect width="{dim}" height="{dim}" '
                        f'fill="#ffffff"/><path d="{path}" fill="#071831"/></svg>'))

def report_fingerprint(ctx=None):
    ctx = ctx or {}; fx = ctx.get("fx") or {}
    nums = [fx.get(k) for k in ("gap", "fin", "residual", "peak")]
    if any(not _finite_any(v) for v in nums):
        return dict(ok=False, abstained=True,
                    reason="fingerprint_needs_finite_scenario_figures")
    _ff = financing_summary(fx)
    canonical = "\n".join([
        "economic-compass-report/1",
        "snapshot=" + str(ctx.get("snapshot") or ""),
        "as_of=" + str(ctx.get("as_of") or ""),
        "gap=%.3f" % fx["gap"], "financing=%.3f" % fx["fin"],
        "residual=%.3f" % fx["residual"], "peak=%.3f" % fx["peak"],
        "peak_month=" + str(fx.get("peak_month", fx.get("peakMonth", ""))),
        "final_gap=" + ("%.3f" % _ff["final_gap"] if _ff["final_gap"] is not None else ""),
        "peak_before=" + ("%.3f" % _ff["peak_before"] if _ff["peak_before"] is not None else ""),
        "peak_month_before=" + str(_ff["peak_month_before"] or ""),
        "peak_after=" + ("%.3f" % _ff["peak_after"] if _ff["peak_after"] is not None else ""),
        "peak_month_after=" + str(_ff["peak_month_after"] or ""),
        "peak_improvement=" + ("%.3f" % _ff["peak_improvement"] if _ff["peak_improvement"] is not None else ""),
        "intervention_cost=" + ("unknown" if _ff["intervention_cost"] is None else "%.3f" % _ff["intervention_cost"]),
        "cost_of_inaction_gap=" + ("%.3f" % _ff["cost_of_inaction_gap"] if _ff["cost_of_inaction_gap"] is not None else ""),
        "delay_effects=" + ",".join(
            "%d:%s/%s" % (d["months"],
                          "" if d["peak_after"] is None else "%.3f" % d["peak_after"],
                          "" if d["effect"] is None else "%.3f" % d["effect"])
            for d in _ff["delays"]),
        "items=" + ";".join(str(x) for x in (ctx.get("items") or [])),
        "hypothetical=true", "approved_forecasts=0"])
    h = sha256_hex(canonical)
    payload = "EC50|%s|%s|%s" % (ctx.get("snapshot") or "",
                                  ctx.get("as_of") or "", h)
    return dict(ok=True, abstained=False, canonical=canonical, hash=h,
                payload=payload, qr=qr_svg(payload),
                signature_authority=False,
                gaps=["sha256_fingerprint_not_digital_signature_no_private_key_no_authority",
                      "anyone_can_recompute_hash_it_proves_integrity_not_authorship"])

def verify_fingerprint(ctx, expected_hash):
    r = report_fingerprint(ctx)
    if not r["ok"]:
        return r
    exp = str(expected_hash or "").strip().lower()
    import re as _re
    ok = bool(_re.fullmatch(r"[0-9a-f]{64}", exp)) and exp == r["hash"]
    return dict(ok=ok, abstained=False, hash=r["hash"], expected=exp,
                reason="" if ok else "hash_mismatch_report_changed_or_wrong_hash")

def _parse_dt(s):
    from datetime import datetime
    if isinstance(s, datetime):
        return s
    try:
        return datetime.fromisoformat(str(s).replace("Z", "+00:00")).replace(tzinfo=None)
    except Exception:
        return None

def schedule_next(sched, from_iso=None):
    """V51: الموعد التالي محليًا؛ يعمل عند فتح الصفحة فقط."""
    from datetime import datetime, timedelta
    if not sched or sched.get("freq") not in ("daily", "weekly", "monthly"):
        return dict(ok=False, abstained=True,
                    reason="schedule_freq_daily_weekly_monthly")
    frm = _parse_dt(from_iso) if from_iso else datetime.now()
    if frm is None:
        return dict(ok=False, abstained=True, reason="invalid_from_date")
    t = sched.get("time") or "09:00"
    try:
        hh, mm = (int(x) for x in t.split(":"))
        assert 0 <= hh <= 23 and 0 <= mm <= 59
    except Exception:
        return dict(ok=False, abstained=True, reason="invalid_time")
    cand = frm.replace(hour=hh, minute=mm, second=0, microsecond=0)
    if sched["freq"] == "daily":
        if cand <= frm:
            cand += timedelta(days=1)
    elif sched["freq"] == "weekly":
        # weekday هنا: 0=الأحد..6=السبت كما في JS
        wd = sched.get("weekday", 1)
        wd = min(6, max(0, wd)) if isinstance(wd, int) else 1
        cur_wd = (cand.weekday() + 1) % 7
        add = (wd - cur_wd) % 7
        if add == 0 and cand <= frm:
            add = 7
        cand += timedelta(days=add)
    else:
        day = sched.get("day", 1)
        day = min(28, max(1, day)) if isinstance(day, int) else 1
        cand = cand.replace(day=day)
        if cand <= frm:
            cand = (cand.replace(day=1) + timedelta(days=32)).replace(day=day)
    return dict(ok=True, abstained=False, next=cand.isoformat(),
                timezone="device_local_time",
                gaps=["runs_only_when_page_open_no_background_no_email_no_server"])

def schedule_due(sched, now_iso=None):
    from datetime import datetime, timedelta
    if not sched or sched.get("enabled") is False:
        return dict(ok=True, due=False, reason="disabled_or_missing")
    now = _parse_dt(now_iso) if now_iso else datetime.now()
    if now is None:
        return dict(ok=False, abstained=True, reason="invalid_now")
    cursor, last_due = now - timedelta(days=32), None
    for _ in range(40):
        nx = schedule_next(sched, cursor.isoformat())
        if not nx["ok"]:
            break
        t = _parse_dt(nx["next"])
        if t > now:
            break
        last_due, cursor = t, t + timedelta(seconds=1)
    if last_due is None:
        return dict(ok=True, due=False, reason="no_due_occurrence_yet")
    last_run = _parse_dt(sched.get("last_run") or sched.get("lastRun"))
    due = last_run is None or last_run < last_due
    return dict(ok=True, due=due, due_at=last_due.isoformat(),
                next=schedule_next(sched, now.isoformat()).get("next"))

def schedule_op(lst, op=None):
    op = op or {}; cur = list(lst or [])
    if op.get("type") == "add":
        if not str(op.get("title") or "").strip():
            return dict(ok=False, abstained=True,
                        reason="schedule_needs_title", list=cur)
        item = dict(id=op.get("id") or "sched-%d-%s" % (
                        len(cur) + 1,
                        sha256_hex(str(op["title"]) + str(op.get("at") or ""))[:8]),
                    title=str(op["title"])[:120],
                    freq=op.get("freq") if op.get("freq") in
                    ("daily", "weekly", "monthly") else "weekly",
                    weekday=op.get("weekday", 1), day=op.get("day", 1),
                    time=op.get("time") or "09:00", enabled=True, last_run="")
        return dict(ok=True, list=(cur + [item])[-50:], item=item)
    if op.get("type") == "remove":
        return dict(ok=True, list=[x for x in cur if x.get("id") != op.get("id")])
    if op.get("type") == "toggle":
        return dict(ok=True, list=[dict(x, enabled=not x.get("enabled", True))
                                   if x.get("id") == op.get("id") else x
                                   for x in cur])
    if op.get("type") == "mark_run":
        return dict(ok=True, list=[dict(x, last_run=str(op.get("at") or "")[:40])
                                   if x.get("id") == op.get("id") else x
                                   for x in cur])
    return dict(ok=True, list=cur)

def archive_op(lst, op=None):
    """V52: أرشيف تقارير محلي."""
    op = op or {}; cur = list(lst or [])
    if op.get("type") == "add":
        e = op.get("entry") or {}
        if not e.get("title") or not _finite_any(e.get("gap")) \
                or not _finite_any(e.get("residual")):
            return dict(ok=False, abstained=True, list=cur,
                        reason="archive_entry_needs_title_and_finite_figures")
        entry = dict(id=e.get("id") or "rep-" + sha256_hex(
                        e["title"] + str(e.get("at") or "")
                        + str(e.get("hash") or ""))[:10],
                     title=str(e["title"])[:160],
                     at=str(e.get("at") or "")[:40],
                     snapshot=str(e.get("snapshot") or "")[:80],
                     hash=str(e.get("hash") or "")[:80],
                     gap=e["gap"], residual=e["residual"],
                     peak=e.get("peak") if _finite_any(e.get("peak")) else None,
                     items=[str(x) for x in (e.get("items") or [])][:50])
        return dict(ok=True, entry=entry,
                    list=([x for x in cur if x.get("id") != entry["id"]]
                          + [entry])[-100:])
    if op.get("type") == "remove":
        return dict(ok=True, list=[x for x in cur if x.get("id") != op.get("id")])
    return dict(ok=True, list=cur)

def archive_search(lst, query=""):
    cur = list(lst or []); q = str(query or "").strip().lower()
    hits = [x for x in cur if q in " ".join(
        [str(x.get(k) or "") for k in ("title", "snapshot", "at", "hash")]
        + [str(i) for i in (x.get("items") or [])]).lower()] if q else cur
    return dict(ok=True, total=len(cur), hits=hits,
                note="local_archive_search_browser_storage_only")

def archive_compare(a, b):
    if not a or not b or not all(_finite_any(x.get(k))
                                  for x in (a, b)
                                  for k in ("gap", "residual")):
        return dict(ok=False, abstained=True,
                    reason="compare_needs_two_archive_entries_with_figures")
    diff = lambda k: (b[k] - a[k]) if _finite_any(a.get(k)) \
        and _finite_any(b.get(k)) else None
    return dict(ok=True, abstained=False, a=a.get("id"), b=b.get("id"),
                same_snapshot=a.get("snapshot") == b.get("snapshot"),
                same_hash=bool(a.get("hash")) and a.get("hash") == b.get("hash"),
                gap_diff=diff("gap"), residual_diff=diff("residual"),
                peak_diff=diff("peak"),
                items_only_a=[x for x in (a.get("items") or [])
                              if x not in (b.get("items") or [])],
                items_only_b=[x for x in (b.get("items") or [])
                              if x not in (a.get("items") or [])])

def openapi_static(ctx=None):
    """V53: OpenAPI ثابت بلا خادم حي مدّعى."""
    ctx = ctx or {}
    doc = {"openapi": "3.1.0",
           "info": {"title": "Economic Compass — static data & local engines",
                    "version": "V105",
                    "description": "Static demo. Only HTTP resources are "
                    "data files; V20-V71 engines run locally. NO live API "
                    "server, no authentication, no write endpoint. "
                    "Zero approved forecasts.",
                    "x-approved-forecasts": 0,
                    "x-operational-approval": False},
           "servers": [{"url": ".", "description": "Static site root"}],
           "paths": {
               "/data/data.json": {"get": {
                   "summary": "Licensed snapshot (33 series, 12 sections, 58 additions)",
                   "operationId": "getSnapshot",
                   "responses": {"200": {
                       "description": "Snapshot %s as of %s"
                       % (ctx.get("snapshot") or "", ctx.get("as_of") or ""),
                       "content": {"application/json": {"schema": {
                           "type": "object",
                           "required": ["snapshot_id", "as_of", "series"]}}}}}}},
               "/data/licensed-history-embedded.csv": {"get": {
                   "summary": "Full licensed history CSV (row count in data.json counters)",
                   "operationId": "getLicensedHistory",
                   "responses": {"200": {
                       "description": "CSV with attribution columns",
                       "content": {"text/csv": {
                           "schema": {"type": "string"}}}}}}}},
           "x-local-engines": {
               "description": "Pure local functions, not HTTP endpoints.",
               "engines": list(V20_V29) + list(V30_V39) + list(V40_V49) + [
                   "qr_fingerprint", "periodic_reports_local",
                   "report_archive", "openapi_static_docs",
                   "workspaces_local", "collaboration_local",
                   "approval_workflow_local", "health_monitoring_local",
                   "auto_recovery", "fallback_sources"] + list(V60_V64) + list(V65_V70)},
           "x-honest-limits": ["no_live_api_server", "no_authentication",
                               "no_write_endpoints",
                               "static_snapshot_not_live_data",
                               "zero_approved_forecasts"]}
    md = "\n".join([
        "# Economic Compass — API documentation (static)", "",
        "Snapshot: %s | As of: %s" % (ctx.get("snapshot") or "",
                                      ctx.get("as_of") or ""), "",
        "## Real HTTP resources (static files only)",
        "- `GET data/data.json` — licensed snapshot JSON",
        "- `GET data/licensed-history-embedded.csv` — full licensed history",
        "", "## Local engines (not HTTP endpoints)",
        "There is no live API server, no authentication, and no write "
        "endpoint in this static demo.", "",
        "Zero approved forecasts. No operational/government approval.", ""])
    return dict(ok=True, abstained=False, openapi=doc,
                json=json.dumps(doc, ensure_ascii=False, indent=2),
                markdown=md, live_api=False,
                gaps=["no_live_api_server_static_files_only",
                      "local_engines_documented_not_http_endpoints"])

def workspace_op(lst, op=None):
    """V54: مساحات عمل محلية."""
    op = op or {}; cur = list(lst or [])
    if op.get("type") == "save":
        if not str(op.get("name") or "").strip() or not op.get("scenario"):
            return dict(ok=False, abstained=True, list=cur,
                        reason="workspace_needs_name_and_scenario")
        sc = op["scenario"]
        clamp = lambda v, lo, hi: min(hi, max(lo, v)) \
            if _finite_any(v) else 0
        item = dict(id=op.get("id") or "ws-" + sha256_hex(
                        str(op["name"]) + str(op.get("at") or ""))[:10],
                    name=str(op["name"])[:120],
                    at=str(op.get("at") or "")[:40],
                    scenario=dict(
                        oil_shock=clamp(sc.get("oil_shock", sc.get("oilShock")), -50, 100),
                        gas_shock=clamp(sc.get("gas_shock", sc.get("gasShock")), -50, 120),
                        fx_shock=clamp(sc.get("fx_shock", sc.get("fxShock")), -30, 60),
                        fin=clamp(sc.get("fin"), 0, 5),
                        fin_month=int(clamp(sc.get("fin_month",
                                                   sc.get("finMonth", 1)), 1, 6))),
                    report_items=[str(x) for x in
                                  (op.get("report_items")
                                   or op.get("reportItems") or [])][:100])
        return dict(ok=True, item=item,
                    list=([x for x in cur if x.get("id") != item["id"]]
                          + [item])[-30:])
    if op.get("type") == "load":
        item = next((x for x in cur if x.get("id") == op.get("id")), None)
        if not item:
            return dict(ok=False, abstained=True,
                        reason="workspace_not_found", list=cur)
        return dict(ok=True, list=cur, item=item,
                    scenario=dict(item["scenario"]),
                    report_items=list(item["report_items"]))
    if op.get("type") == "rename":
        if not str(op.get("name") or "").strip():
            return dict(ok=False, abstained=True,
                        reason="workspace_needs_name", list=cur)
        return dict(ok=True, list=[dict(x, name=str(op["name"])[:120])
                                   if x.get("id") == op.get("id") else x
                                   for x in cur])
    if op.get("type") == "delete":
        return dict(ok=True, list=[x for x in cur if x.get("id") != op.get("id")])
    return dict(ok=True, list=cur,
                note="local_workspaces_no_accounts_no_sharing")

def comment_op(lst, op=None):
    """V55: تعليقات محلية بلا مزامنة، هوية غير موثقة."""
    op = op or {}; cur = list(lst or [])
    if op.get("type") == "add":
        if not str(op.get("text") or "").strip():
            return dict(ok=False, abstained=True,
                        reason="comment_needs_text", list=cur)
        item = dict(id=op.get("id") or "c-" + sha256_hex(
                        str(op["text"]) + str(op.get("at") or "")
                        + str(op.get("author") or ""))[:10],
                    author=str(op.get("author") or "")[:80] or "local-reviewer",
                    text=str(op["text"])[:1000],
                    at=str(op.get("at") or "")[:40], status="open",
                    target=str(op.get("target") or "")[:120])
        return dict(ok=True, item=item, list=(cur + [item])[-200:])
    if op.get("type") in ("resolve", "reopen"):
        return dict(ok=True, list=[
            dict(x, status="resolved" if op["type"] == "resolve" else "open")
            if x.get("id") == op.get("id") else x for x in cur])
    if op.get("type") == "delete":
        return dict(ok=True, list=[x for x in cur if x.get("id") != op.get("id")])
    if op.get("type") == "import":
        clean = []
        for x in (op.get("comments") or [])[:200]:
            if isinstance(x, dict) and str(x.get("text") or "").strip():
                clean.append(dict(
                    id=str(x.get("id") or "c-" + sha256_hex(
                        x["text"] + str(x.get("at") or ""))[:10])[:60],
                    author=str(x.get("author") or "imported")[:80],
                    text=str(x["text"])[:1000],
                    at=str(x.get("at") or "")[:40],
                    status="resolved" if x.get("status") == "resolved" else "open",
                    target=str(x.get("target") or "")[:120]))
        by_id = {x["id"]: x for x in cur}
        for x in clean:
            by_id[x["id"]] = x
        return dict(ok=True, imported=len(clean),
                    list=list(by_id.values())[-200:])
    open_n = sum(1 for x in cur if x.get("status") != "resolved")
    return dict(ok=True, list=cur,
                summary=dict(total=len(cur), open=open_n,
                             resolved=len(cur) - open_n),
                note="local_comments_manual_export_import_no_realtime_sync_identity_unverified")

APPROVAL_FLOW = {"draft": ["in_review"],
                 "in_review": ["approved_local", "rejected_local", "draft"],
                 "approved_local": ["draft"],
                 "rejected_local": ["draft", "in_review"]}

def approval_op(state=None, op=None):
    """V56: سير اعتماد محلي بسلسلة بصمات، لا اعتماد رسمي."""
    op = op or {}; st = state if isinstance(state, dict) else {}
    status = st.get("status") if st.get("status") in APPROVAL_FLOW else "draft"
    history = list(st.get("history") or [])
    if op.get("type") == "verify":
        prev = st.get("base_hash") or "genesis"
        for h in history:
            expect = sha256_hex("|".join(
                [prev, str(h.get("at") or ""), str(h.get("actor") or ""),
                 str(h.get("action") or ""), str(h.get("note") or "")]))[:32]
            if h.get("hash") != expect:
                return dict(ok=False, abstained=False, status=status,
                            reason="approval_history_hash_chain_broken")
            prev = h["hash"]
        return dict(ok=True, status=status, entries=len(history),
                    note="hash_chain_proves_local_record_integrity_not_identity")
    to = op.get("to")
    if to not in APPROVAL_FLOW[status]:
        return dict(ok=False, abstained=True,
                    reason="invalid_transition_%s_to_%s" % (status, to),
                    state=dict(status=status, title=st.get("title") or "",
                               history=history))
    if not str(op.get("actor") or "").strip():
        return dict(ok=False, abstained=True,
                    reason="approval_step_needs_actor_label_entered_locally",
                    state=dict(status=status, title=st.get("title") or "",
                               history=history))
    at = str(op.get("at") or "")[:40]
    actor = str(op["actor"])[:80]; note = str(op.get("note") or "")[:500]
    prev = history[-1]["hash"] if history else \
        (st.get("base_hash") or "genesis")
    entry = dict(at=at, actor=actor, action=to, note=note,
                 hash=sha256_hex("|".join([prev, at, actor, to, note]))[:32])
    return dict(ok=True, entry=entry, official_approval=False,
                approved_forecasts=0,
                state=dict(status=to,
                           title=str(op.get("title") or st.get("title")
                                     or "")[:160],
                           base_hash=(history + [entry])[-101]["hash"]
                           if len(history) + 1 > 100
                           else (st.get("base_hash") or "genesis"),
                           history=(history + [entry])[-100:]),
                gaps=["local_workflow_record_actor_label_unverified",
                      "approved_local_is_not_government_or_operational_approval"])

def health_check(series_count=None, licence_coverage_pct=None,
                 snapshot_age_days=None, storage_bytes=None,
                 engine_ms=None, recent_errors=0):
    """V57: فحوص صحة محلية منفصلة، بلا درجة مركبة."""
    checks = []
    def add(cid, level, detail):
        checks.append(dict(id=cid, level=level, detail=detail))
    if not isinstance(series_count, int) or isinstance(series_count, bool):
        add("series_count", "fail", "unknown")
    else:
        add("series_count", "pass" if series_count >= 33 else
            "warn" if series_count > 0 else "fail", str(series_count))
    if not _fin49(licence_coverage_pct, 0, 100):
        add("licence_coverage", "fail", "unknown")
    else:
        add("licence_coverage",
            "pass" if licence_coverage_pct >= 100 else
            "warn" if licence_coverage_pct >= 80 else "fail",
            "%.1f%%" % licence_coverage_pct)
    if not _finite_any(snapshot_age_days):
        add("snapshot_age", "fail", "unknown")
    else:
        add("snapshot_age", "fail" if snapshot_age_days < 0 else
            "pass" if snapshot_age_days <= 7 else
            "warn" if snapshot_age_days <= 45 else "fail",
            "%sd_future" % snapshot_age_days if snapshot_age_days < 0
            else "%sd" % snapshot_age_days)
    if not _finite_any(storage_bytes):
        add("local_storage", "warn", "unmeasured")
    else:
        add("local_storage", "pass" if storage_bytes < 2000000 else
            "warn" if storage_bytes < 4500000 else "fail",
            "%sB" % storage_bytes)
    if not _finite_any(engine_ms):
        add("engine_timing", "warn", "unmeasured")
    else:
        add("engine_timing", "pass" if engine_ms < 50 else
            "warn" if engine_ms < 500 else "fail", "%.2fms" % engine_ms)
    errs = recent_errors if isinstance(recent_errors, int) else 0
    add("recent_local_errors", "pass" if errs == 0 else
        "warn" if errs <= 3 else "fail", str(errs))
    counts = {k: sum(1 for c in checks if c["level"] == k)
              for k in ("pass", "warn", "fail")}
    return dict(ok=counts["fail"] == 0, abstained=False, checks=checks,
                counts=counts, composite_score=None,
                gaps=["local_snapshot_health_only_no_server_uptime_no_sla",
                      "timing_depends_on_this_device"])

def recovery_plan(failures=0, base_delay_ms=1000, max_attempts=5,
                  has_backup=False):
    """V58: تراجع أسي ثم نسخة احتياطية أو امتناع معلن."""
    failures = min(20, max(0, failures)) if isinstance(failures, int) else 0
    base = base_delay_ms if _fin49(base_delay_ms, 100, 60000) else 1000
    max_attempts = min(10, max(1, max_attempts)) \
        if isinstance(max_attempts, int) else 5
    if failures == 0:
        return dict(ok=True, action="none", failures=0,
                    note="no_failure_no_recovery_needed")
    if failures >= max_attempts:
        return dict(ok=bool(has_backup),
                    action="restore_last_good_backup" if has_backup
                    else "abstain_keep_current_snapshot",
                    failures=failures, max_attempts=max_attempts,
                    abstained=not has_backup,
                    reason="" if has_backup
                    else "retry_budget_exhausted_and_no_backup",
                    gaps=["recovery_restores_local_backup_not_server_data"])
    return dict(ok=True, action="retry_with_backoff", failures=failures,
                max_attempts=max_attempts, attempt=failures + 1,
                delay_ms=min(60000, base * 2 ** (failures - 1)),
                schedule=[min(60000, base * 2 ** i)
                          for i in range(max_attempts)],
                note="exponential_backoff_capped_60s_local_retry_only")

def _sanitize_state_py(v, depth=0):
    """V70.1: تعقيم حالة مستعادة — إسقاط مفاتيح خطرة وحد عمق/حجم."""
    if depth > 8:
        return None
    if isinstance(v, dict):
        out = {}
        for k, val in list(v.items())[:200]:
            ks = str(k)[:80]
            if ks in ("__proto__", "constructor", "prototype"):
                continue
            out[ks] = _sanitize_state_py(val, depth + 1)
        return out
    if isinstance(v, list):
        return [_sanitize_state_py(x, depth + 1) for x in v[:500]]
    if isinstance(v, str):
        return v[:20000]
    if isinstance(v, float):
        return v if math.isfinite(v) else None
    if isinstance(v, (int, bool)) or v is None:
        return v
    return None

def recovery_restore(backup_text):
    try:
        parsed = json.loads(str(backup_text or ""))
    except Exception:
        return dict(ok=False, abstained=True,
                    reason="backup_not_valid_json_current_state_kept")
    if isinstance(parsed, dict) and \
            parsed.get("schema") == "economic-compass-workspace/1" \
            and isinstance(parsed.get("state"), dict):
        return dict(ok=True, state=_sanitize_state_py(parsed["state"]),
                    lang=parsed.get("lang"),
                    note="restored_from_local_workspace_backup")
    if isinstance(parsed, dict) and ("scenario" in parsed
                                      or "reportItems" in parsed):
        return dict(ok=True, state=_sanitize_state_py(parsed), lang=None,
                    note="restored_from_local_state_backup")
    return dict(ok=False, abstained=True,
                reason="backup_shape_unrecognized_current_state_kept")

def fallback_select(chain, status_map=None):
    """V59: اختيار مصدر بديل بامتناع معلن، بلا استبدال صامت."""
    status_map = status_map or {}
    if not chain or not chain.get("sources"):
        return dict(ok=False, abstained=True, reason="fallback_chain_empty")
    annotated = [dict(s, rank=i + 1,
                      status=status_map.get(s.get("name"))
                      if status_map.get(s.get("name"))
                      in ("available", "unavailable") else "unknown")
                 for i, s in enumerate(chain["sources"])]
    chosen = next((s for s in annotated if s["status"] == "available"), None)
    if chosen:
        return dict(ok=True, abstained=False, chain=chain.get("id") or "",
                    chosen=chosen, used_fallback=chosen["rank"] > 1,
                    annotated=annotated,
                    note="fallback_source_selected_licence_preserved"
                    if chosen["rank"] > 1 else "primary_source_available")
    any_unknown = any(s["status"] == "unknown" for s in annotated)
    return dict(ok=False, abstained=True, chain=chain.get("id") or "",
                annotated=annotated,
                reason="source_status_unknown_not_assumed_available"
                if any_unknown
                else "all_sources_unavailable_abstain_use_labelled_snapshot_only",
                gaps=["static_demo_does_not_fetch_fallback_live",
                      "last_resort_is_labelled_snapshot_with_as_of_date"])

def fallback_chains_from_sources(sources):
    by_licence = {}
    for s in (sources or []):
        if not s or not s.get("source"):
            continue
        key = str(s.get("licence") or "unrecorded")
        bucket = by_licence.setdefault(key, [])
        if not any(x["name"] == s["source"] for x in bucket):
            bucket.append(dict(name=s["source"], licence=key,
                               series_count=s.get("series_count") or 0))
    chains = []
    for i, (licence, srcs) in enumerate(by_licence.items(), 1):
        chains.append(dict(
            id="chain-%d" % i, label=licence,
            sources=[dict(s, role="primary" if j == 0 else "fallback")
                     for j, s in enumerate(srcs)]
            + [dict(name="local_snapshot_labelled",
                    licence="snapshot_as_of_date",
                    role="last_resort_snapshot", series_count=0)]))
    return chains

# ================= V60–V64 — تشغيل محلي صادق الحدود (مرآة Python) =================
# محاكاة/خطة/PWA/حزمة نشر/تدقيق: لا خادم مختبر حملًا، لا تطبيق أصلي،
# لا دفع خلفي، لا نشر حكومي، لا شهادة. صفر توقعات معتمدة دائمًا.

def _r64(x):
    return round(x * 1000) / 1000

def _int64(v, lo, hi):
    return isinstance(v, int) and not isinstance(v, bool) and lo <= v <= hi

def load_stress_simulation(users=100, requests_per_user=20, service_ms=5,
                           think_ms=1000, workers=4):
    """V60: محاكاة حمل حسابية محلية، صفر مستخدمين حقيقيين مختبرين."""
    if not _int64(users, 1, 100000) \
            or not _int64(requests_per_user, 1, 10000) \
            or not _fin49(service_ms, 0.01, 60000) \
            or not _fin49(think_ms, 0, 3600000) \
            or not _int64(workers, 1, 1024):
        return dict(ok=False, abstained=True,
                    reason="load_inputs_out_of_declared_range")
    total = users * requests_per_user
    offered = users * 1000 / (think_ms + service_ms)
    capacity = workers * 1000 / service_ms
    utilization = offered / capacity
    saturated = utilization >= 1
    completion = max(requests_per_user * (think_ms + service_ms) / 1000,
                     total / capacity)
    return dict(ok=True, abstained=False, hypothetical=True,
                approved_forecasts=0, users=users,
                requests_per_user=requests_per_user,
                service_ms=service_ms, think_ms=think_ms, workers=workers,
                total_requests=total, offered_rps=_r64(offered),
                capacity_rps=_r64(capacity),
                utilization=_r64(utilization), saturated=saturated,
                queue_growth_per_sec=_r64(max(0, offered - capacity)),
                est_response_ms=None if saturated
                else _r64(service_ms / (1 - utilization)),
                completion_sec=_r64(completion),
                verdict="saturated_queue_grows_declared_model" if saturated
                else "near_saturation_declared_model"
                if utilization >= 0.7 else "stable_declared_model",
                server_claim=False, real_users_tested=0,
                assumptions=[
                    "each_user_issues_one_request_per_think_plus_service_time",
                    "workers_are_parallel_service_slots_in_the_declared_model",
                    "response_estimate_is_mm1_style_service_over_one_minus_utilization"],
                gaps=["local_arithmetic_simulation_only_no_server_load_test",
                      "static_hosting_and_network_capacity_not_measured",
                      "queueing_formula_is_declared_approximation_not_measured_latency",
                      "browser_engine_time_depends_on_this_device"],
                note="local_simulation_only_no_concurrent_users_were_tested")

def disaster_recovery_plan(backup_age_hours=None, copies=None,
                           offsite_copy=False, restore_tested_days_ago=None,
                           restore_minutes=None, rpo_hours=24, rto_hours=4):
    """V61: فحوص تعافٍ منفصلة مقابل RPO/RTO، بلا درجة مركبة."""
    if not _fin49(rpo_hours, 0.01, 8760) \
            or not _fin49(rto_hours, 0.01, 8760):
        return dict(ok=False, abstained=True,
                    reason="dr_targets_must_be_positive_hours")
    age = backup_age_hours if _fin49(backup_age_hours, 0, 1e9) else None
    copies_v = copies if _int64(copies, 0, 100) else None
    tested = restore_tested_days_ago \
        if _fin49(restore_tested_days_ago, 0, 1e9) else None
    restore_min = restore_minutes \
        if _fin49(restore_minutes, 0, 1e9) else None
    checks = []
    def add(cid, level, detail):
        checks.append(dict(id=cid, level=level, detail=detail))
    add("backup_exists", "fail" if age is None else "pass",
        "unknown" if age is None else "%sh" % age)
    add("backup_age_vs_rpo", "fail" if age is None else
        "pass" if age <= rpo_hours else
        "warn" if age <= 2 * rpo_hours else "fail",
        "unknown" if age is None else "%sh<=RPO %sh" % (age, rpo_hours))
    add("backup_copies", "fail" if copies_v is None else
        "pass" if copies_v >= 3 else "warn" if copies_v == 2 else "fail",
        "unknown" if copies_v is None else str(copies_v))
    add("offsite_copy", "pass" if offsite_copy is True else "warn",
        "yes" if offsite_copy is True else "no_or_unknown")
    add("restore_tested", "fail" if tested is None else
        "pass" if tested <= 90 else "warn" if tested <= 180 else "fail",
        "never_or_unknown" if tested is None else "%sd" % tested)
    add("restore_time_vs_rto", "warn" if restore_min is None else
        "pass" if restore_min <= rto_hours * 60 else
        "warn" if restore_min <= 1.5 * rto_hours * 60 else "fail",
        "unmeasured" if restore_min is None
        else "%smin<=RTO %sh" % (restore_min, rto_hours))
    counts = {k: sum(1 for c in checks if c["level"] == k)
              for k in ("pass", "warn", "fail")}
    steps = ["export_dr_backup_bundle_with_sha256_fingerprint",
             "keep_at_least_three_copies_one_offsite_or_offline",
             "verify_bundle_fingerprint_before_restore",
             "restore_into_clean_browser_profile_or_static_host_copy",
             "re_run_quality_audit_and_test_suites_after_restore",
             "drill_restore_at_least_every_90_days_and_record_minutes"]
    plan = "\n".join(
        ["# خطة تعافٍ محلية — بوصلة الاقتصاد / Local disaster-recovery plan",
         "", "- RPO: %sh · RTO: %sh" % (rpo_hours, rto_hours),
         "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي / Zero approved forecasts.",
         ""] + ["- [%s] %s: %s" % (c["level"], c["id"], c["detail"])
               for c in checks] + [""]
        + ["%d. %s" % (i + 1, s) for i, s in enumerate(steps)] + [""])
    return dict(ok=counts["fail"] == 0, abstained=False, checks=checks,
                counts=counts, composite_score=None, rpo_hours=rpo_hours,
                rto_hours=rto_hours, steps=steps, plan_markdown=plan,
                gaps=["local_backup_plan_only_no_offsite_storage_provided",
                      "restore_must_be_drilled_on_operator_infrastructure",
                      "browser_local_storage_is_lost_if_device_and_exports_are_lost",
                      "no_business_continuity_approval_claimed"],
                note="separate_dr_checks_no_invented_composite_score")

def _canonical64(v):
    if v is None or isinstance(v, bool):
        return json.dumps(v)
    if isinstance(v, float):
        if not math.isfinite(v):
            return "null"
        if v.is_integer() and abs(v) < 1e21:
            return str(int(v))
        r = repr(v)
        if "e" in r or "E" in r:
            # JS String() uses decimal notation for 1e-6 <= |v| < 1e21
            if 1e-6 <= abs(v) < 1e21:
                r = ("%.15f" % v).rstrip("0").rstrip(".")
            else:
                mant, exp = r.lower().split("e")
                r = mant + "e" + (("+" if int(exp) >= 0 else "-")
                                  + str(abs(int(exp))))
        return r
    if isinstance(v, int):
        return str(v)
    if isinstance(v, str):
        return json.dumps(v, ensure_ascii=False)
    if isinstance(v, (list, tuple)):
        return "[" + ",".join(_canonical64(x) for x in v) + "]"
    if isinstance(v, dict):
        return "{" + ",".join(
            json.dumps(str(k), ensure_ascii=False) + ":"
            + _canonical64(v[k]) for k in sorted(v, key=str)) + "}"
    return "null"

def dr_backup_bundle(state, at="", snapshot="", as_of=""):
    """V61: حزمة نسخ محلية ببصمة SHA-256 (سلامة لا سلطة)."""
    if not isinstance(state, dict):
        return dict(ok=False, abstained=True,
                    reason="dr_backup_needs_state_object")
    digest = sha256_hex(_canonical64(state))
    bundle = dict(schema="economic-compass-dr-backup/1",
                  exported_at=str(at or ""), snapshot=str(snapshot or ""),
                  as_of=str(as_of or ""), hypothetical=True,
                  approved_forecasts=0, state=state, sha256=digest)
    return dict(ok=True, abstained=False, bundle=bundle, hash=digest,
                text=json.dumps(bundle, ensure_ascii=False, indent=2),
                gaps=["sha256_fingerprint_proves_integrity_not_authorship",
                      "bundle_is_a_local_file_operator_must_store_copies_safely"])

def dr_backup_verify(text):
    try:
        parsed = json.loads(str(text or ""))
    except Exception:
        return dict(ok=False, abstained=True,
                    reason="dr_bundle_not_valid_json_current_state_kept")
    import re as _re
    if not isinstance(parsed, dict) \
            or parsed.get("schema") != "economic-compass-dr-backup/1" \
            or not isinstance(parsed.get("state"), dict) \
            or not _re.fullmatch(r"[0-9a-f]{64}",
                                 str(parsed.get("sha256") or "")):
        return dict(ok=False, abstained=True,
                    reason="dr_bundle_shape_unrecognized_current_state_kept")
    digest = sha256_hex(_canonical64(parsed["state"]))
    ok = digest == parsed["sha256"]
    return dict(ok=ok, abstained=False, hash=digest,
                expected=parsed["sha256"],
                state=parsed["state"] if ok else None,
                reason="" if ok
                else "dr_bundle_hash_mismatch_tampered_or_corrupt")

def pwa_readiness(has_manifest=False, service_worker="unknown",
                  secure_context=False, has_icons=False,
                  display_standalone=False,
                  notification_permission="unknown", online=False):
    """V62: جاهزية PWA بفحوص منفصلة، لا تطبيق أصلي ولا دفع."""
    checks = []
    def add(cid, level, detail):
        checks.append(dict(id=cid, level=level, detail=detail))
    add("manifest", "pass" if has_manifest is True else "fail",
        "present" if has_manifest is True else "missing_or_unknown")
    sw = service_worker if service_worker in (
        "registered", "supported", "unsupported") else "unknown"
    add("service_worker", "pass" if sw == "registered" else
        "warn" if sw == "supported" else "fail", sw)
    add("secure_context", "pass" if secure_context is True else "fail",
        "https_or_localhost" if secure_context is True
        else "not_secure_or_unknown")
    add("icons", "pass" if has_icons is True else "warn",
        "declared" if has_icons is True else "unknown")
    add("installed_standalone",
        "pass" if display_standalone is True else "warn",
        "standalone" if display_standalone is True
        else "browser_tab_or_unknown")
    perm = notification_permission if notification_permission in (
        "granted", "default", "denied", "unsupported") else "unknown"
    add("notification_permission", "pass" if perm == "granted" else
        "fail" if perm == "denied" else "warn", perm)
    add("online", "pass" if online is True else "warn",
        "online" if online is True else "offline_or_unknown")
    counts = {k: sum(1 for c in checks if c["level"] == k)
              for k in ("pass", "warn", "fail")}
    return dict(ok=counts["fail"] == 0, abstained=False, checks=checks,
                counts=counts, composite_score=None, native_app=False,
                push_server=False,
                gaps=["pwa_not_native_app_no_app_store_build",
                      "local_notifications_only_no_push_server",
                      "no_background_delivery_when_browser_closed",
                      "install_prompt_depends_on_browser_and_https",
                      "service_worker_requires_https_or_localhost_not_file"],
                note="installable_pwa_and_local_notification_only")

def notification_plan(permission="unknown", title="", body=""):
    """V62: إشعار محلي من صفحة مفتوحة فقط، بامتناع بلا إذن."""
    title = str(title or "").strip()[:120]
    body = str(body or "").strip()[:300]
    if not title:
        return dict(ok=False, abstained=True,
                    reason="notification_title_required")
    if permission != "granted":
        return dict(ok=False, abstained=True,
                    reason="notification_permission_not_granted_local_only",
                    permission=str(permission or "unknown"))
    return dict(ok=True, abstained=False,
                notification=dict(title=title, body=body,
                                  tag="economic-compass-local",
                                  renotify=False),
                delivery="local_page_open_only", push_server=False,
                gaps=["shown_only_from_open_page_by_user_action",
                      "no_push_server_no_background_delivery"])

def onprem_pack(port=8080, host="localhost", snapshot=""):
    """V63: ملفات نشر داخلي ثابتة مولدة، لم تُنشر هنا."""
    import re as _re
    host = host if isinstance(host, str) and _re.fullmatch(
        r"[a-z0-9.-]{1,80}", host, _re.I) else "localhost"
    if not _int64(port, 1, 65535):
        return dict(ok=False, abstained=True,
                    reason="onprem_port_1_to_65535")
    snap = str(snapshot or "")[:80]
    files = {}
    files["deploy/Dockerfile"] = "\n".join([
        "# بوصلة الاقتصاد — صورة ثابتة فقط، بلا أسرار وبلا قاعدة بيانات",
        "# Economic Compass static image only: no secrets, no database.",
        "FROM nginx:1.27-alpine",
        "COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf",
        "COPY index.html 404.html manifest.webmanifest sw.js README.md LICENSE NOTICE TRACKB-MODEL-COMPETITION-AR.md V88-CHANGELOG-AR.md V88-TRACKA-CHANGELOG-AR.md V88-TRACKB-CHANGELOG-AR.md V88-TRACKC-CHANGELOG-AR.md V88-TRACKD-CHANGELOG-AR.md V89-CHANGELOG-AR.md V90-CHANGELOG-AR.md V90.1-CHANGELOG-AR.md V91-CHANGELOG-AR.md V92-CHANGELOG-AR.md V93-CHANGELOG-AR.md V94-CHANGELOG-AR.md V95-CHANGELOG-AR.md V96-CHANGELOG-AR.md V97-CHANGELOG-AR.md V98-CHANGELOG-AR.md V99-CHANGELOG-AR.md V100-DESIGN-SYSTEM-AR.md V101-CHANGELOG-AR.md V102-CHANGELOG-AR.md V102-ACCURACY-PROTOCOL-AR.md V103-CHANGELOG-AR.md V104-CHANGELOG-AR.md V105-CHANGELOG-AR.md V91-MULTIVARIATE-AR.md V91-TRACKB-AUDIT-AR.md V90-DATA-SOURCES-AR.md V90-USER-TEST-PROTOCOL-AR.md V90-PERMISSION-REQUESTS-AR.md SECURITY.md NO-FORGETTING-LEDGER-AR.md P0-DEFINITIONS-UNAPPROVED-AR.md UPDATE-ACTIVATION-OWNER-AR.md /usr/share/nginx/html/",
        "COPY assets/app.js assets/style.css assets/logo.jpg assets/icon-192.png assets/icon-512.png assets/icon-maskable-512.png assets/apple-touch-icon.png /usr/share/nginx/html/assets/",
        "COPY data/data.json data/licensed-history-embedded.csv data/forecast-core.json data/forecast-core.csv data/trackb-model-competition.json data/multivariate-v91.json /usr/share/nginx/html/data/",
        "COPY data/public-updates/ /usr/share/nginx/html/data/public-updates/",
        "COPY python/economic_compass.py python/test_economic_compass.py python/README-AR.md python/run_trackb_competition.py python/requirements-trackb.txt /usr/share/nginx/html/python/",
        "EXPOSE 80",
        ""])
    files["deploy/docker-compose.yml"] = "\n".join([
        "# تشغيل داخلي ثابت — المشغّل مسؤول عن TLS والمصادقة أمامه",
        "services:", "  economic-compass:", "    build:",
        "      context: ..", "      dockerfile: deploy/Dockerfile",
        "    ports:", '      - "127.0.0.1:${EC_PORT:-' + str(port) + '}:80"',
        "    read_only: true", "    tmpfs:",
        "      - /tmp", "      - /var/cache/nginx", "      - /var/run",
        "    cap_drop: [ALL]",
        "    security_opt: [no-new-privileges:true]",
        "    restart: unless-stopped", "    healthcheck:",
        '      test: ["CMD", "wget", "-qO-", "http://127.0.0.1/healthz"]',
        "      interval: 30s", "      timeout: 3s", "      retries: 3", ""])
    files["deploy/nginx.conf"] = "\n".join([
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
        "    add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "    add_header Cross-Origin-Opener-Policy same-origin always;",
        "    add_header Cross-Origin-Resource-Policy same-origin always;",
        "    add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
        "    location = /healthz { access_log off; limit_except GET HEAD { deny all; } return 200 \"ok\\n\"; }",
        "    location / {",
        "        limit_except GET HEAD { deny all; }",
        "        add_header X-Content-Type-Options nosniff always;",
        "        add_header Referrer-Policy no-referrer always;",
        "        add_header X-Frame-Options DENY always;",
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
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
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
        "        add_header Content-Security-Policy \"default-src 'none'; script-src 'sha256-G4vZ5ep7EOC3mINuOhYY2eZRTmrmKaa9scx73duX6lU='; base-uri 'none'; object-src 'none'; form-action 'none'; frame-ancestors 'none'\" always;",
        "        add_header Cache-Control \"no-cache\" always;",
        "    }",
        "    location = /sw.js {",
        "        limit_except GET HEAD { deny all; }",
        "        add_header X-Content-Type-Options nosniff always;",
        "        add_header Referrer-Policy no-referrer always;",
        "        add_header X-Frame-Options DENY always;",
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
        "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
        "        add_header Cache-Control \"no-store\" always;",
        "        try_files $uri =404;",
        "    }",
        "    location ~ ^/(index\\.html|404\\.html|manifest\\.webmanifest)$ {",
        "        limit_except GET HEAD { deny all; }",
        "        add_header X-Content-Type-Options nosniff always;",
        "        add_header Referrer-Policy no-referrer always;",
        "        add_header X-Frame-Options DENY always;",
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
        "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
        "        add_header Cache-Control \"no-cache\" always;",
        "        try_files $uri =404;",
        "    }",
        "    location /data/ {",
        "        limit_except GET HEAD { deny all; }",
        "        add_header X-Content-Type-Options nosniff always;",
        "        add_header Referrer-Policy no-referrer always;",
        "        add_header X-Frame-Options DENY always;",
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
        "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
        "        add_header Cache-Control \"no-cache\" always;",
        "        try_files $uri =404;",
        "    }",
        "    location /assets/ {",
        "        limit_except GET HEAD { deny all; }",
        "        add_header X-Content-Type-Options nosniff always;",
        "        add_header Referrer-Policy no-referrer always;",
        "        add_header X-Frame-Options DENY always;",
        "        add_header Permissions-Policy \"camera=(), microphone=(), geolocation=(), payment=()\" always;",
        "        add_header Cross-Origin-Opener-Policy same-origin always;",
        "        add_header Cross-Origin-Resource-Policy same-origin always;",
        "        add_header Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'\" always;",
        "        add_header Cache-Control \"public, max-age=31536000, immutable\" always;",
        "        try_files $uri =404;",
        "    }",
        "}",
        ""])
    files["deploy/.env.example"] = "\n".join([
        "# منفذ المضيف فقط — لا أسرار في هذه الحزمة الثابتة",
        "EC_PORT=" + str(port), ""])
    files["deploy/verify.sh"] = "\n".join([
        "#!/bin/sh",
        "# تحقق محلي بعد النشر الداخلي — يتطلب curl عند المشغّل",
        "set -eu",
        "HOST=\"${1:-localhost}\"",
        "PORT=\"${2:-8080}\"",
        "case \"$HOST\" in",
        "  *[!A-Za-z0-9.-]*|\"\") echo \"invalid host\" >&2; exit 2 ;;",
        "esac",
        "case \"$PORT\" in",
        "  *[!0-9]*|\"\") echo \"invalid port\" >&2; exit 2 ;;",
        "esac",
        "[ \"$PORT\" -ge 1 ] && [ \"$PORT\" -le 65535 ] || { echo \"port out of range\" >&2; exit 2; }",
        "curl -fsS --max-time 10 \"http://$HOST:$PORT/healthz\"",
        "curl -fsSI --max-time 10 \"http://$HOST:$PORT/\" | grep -i \"x-content-type-options\"",
        "curl -fsSI --max-time 10 \"http://$HOST:$PORT/\" | grep -i \"content-security-policy\"",
        "curl -fsS --max-time 10 \"http://$HOST:$PORT/data/forecast-core.json\" >/dev/null",
        "curl -fsS --max-time 10 \"http://$HOST:$PORT/data/data.json\" | grep -Eq '\"approved_forecasts\"[[:space:]]*:[[:space:]]*0'",
        "echo \"verify ok: static site up, zero approved forecasts\"", ""])
    files["deploy/README-AR.md"] = "\n".join([
        "# نشر داخلي (On-Premise) — بوصلة الاقتصاد", "",
        "حزمة ملفات ثابتة فقط: لا خادم تطبيق، لا قاعدة بيانات، لا أسرار،",
        "وبيانات المستخدم تبقى في متصفحه (localStorage) ولا تُرفع للخادم.",
        "صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي. اللقطة: "
        + (snap or "غير مذكورة"), "",
        "## التشغيل", "```bash",
        "docker compose -f deploy/docker-compose.yml up -d --build",
        "sh deploy/verify.sh " + host + " " + str(port), "```", "",
        "## مسؤولية المشغّل",
        "- TLS والمصادقة والتفويض: وكيل عكسي أمام الحاوية. المنفذ مربوط بـ127.0.0.1 فقط فلا يتجاوز الوكيل من الشبكة.",
        "- تثبيت إصدار صورة nginx وفحصها قبل الإنتاج.",
        "- النسخ الاحتياطي لملفات الموقع وحزم V61، وتدريب الاستعادة.",
        "- اختبار الحزمة على بنيته قبل أي استخدام فعلي؛ لم تُنشر هنا.", "",
        "## التحديث والتراجع",
        "استبدل ملفات الموقع بنسخة موسومة، أعد البناء،",
        "شغّل verify.sh واختبارات الجودة V64، والتراجع بإعادة النسخة السابقة.",
        ""])
    return dict(ok=True, abstained=False, port=port, host=host, files=files,
                file_names=list(files), deployed=False,
                tested_on_operator_infra=False,
                gaps=[
                    "package_generated_not_deployed_or_tested_on_operator_infrastructure",
                    "tls_authentication_authorization_are_operator_responsibility",
                    "static_files_only_user_data_stays_in_browser_local_storage",
                    "no_government_operational_approval"],
                note="onprem_static_package_files_only")

def quality_audit(snapshot="", as_of="", approved_forecasts=None,
                  licence_coverage_pct=None, series_count=None,
                  hypothetical_labelled=False, snapshot_age_days=None,
                  tests_run=None, tests_dom=None, tests_python=None,
                  csp_present=False, external_scripts=None,
                  secrets_found=None, eval_used=None,
                  secure_context=False, local_data_only=False,
                  no_tracking_declared=False):
    """V64: تدقيق أدلة معلنة منفصل الفئات، لا شهادة ولا درجة مركبة."""
    checks = []
    def add(cid, category, level, detail):
        checks.append(dict(id=cid, category=category, level=level,
                           detail=detail))
    approved = approved_forecasts \
        if _fin49(approved_forecasts, 0, 1e9) else None
    add("approved_forecasts_zero", "quality",
        "pass" if approved == 0 else "fail",
        "unknown" if approved is None else str(approved))
    lic = licence_coverage_pct \
        if _fin49(licence_coverage_pct, 0, 100) else None
    add("licence_coverage", "quality",
        "fail" if lic is None else "pass" if lic >= 100 else
        "warn" if lic >= 80 else "fail",
        "unknown" if lic is None else "%.1f%%" % lic)
    series = series_count if _int64(series_count, 0, 100000) else None
    add("series_count", "quality",
        "fail" if series is None else "pass" if series >= 33 else
        "warn" if series > 0 else "fail",
        "unknown" if series is None else str(series))
    add("hypothetical_labelled", "quality",
        "pass" if hypothetical_labelled is True else "fail",
        "labelled" if hypothetical_labelled is True else "not_declared")
    age = snapshot_age_days if _fin49(snapshot_age_days, -1e9, 1e9) else None
    add("snapshot_age", "quality",
        "warn" if age is None else "fail" if age < 0 else
        "pass" if age <= 45 else "warn" if age <= 90 else "fail",
        "unknown" if age is None else "%sd" % age)
    suites = sum(1 for v in (tests_run, tests_dom, tests_python)
                 if _int64(v, 1, 1000000))
    add("test_suites_evidence", "quality",
        "pass" if suites == 3 else "warn",
        "%d/3 suites with counts" % suites)
    add("csp_present", "security",
        "pass" if csp_present is True else "fail",
        "present" if csp_present is True else "missing_or_unknown")
    ext = external_scripts if _int64(external_scripts, 0, 10000) else None
    add("external_scripts", "security",
        "warn" if ext is None else "pass" if ext == 0 else "fail",
        "unknown" if ext is None else str(ext))
    sec = secrets_found if _int64(secrets_found, 0, 10000) else None
    add("secrets_found", "security",
        "warn" if sec is None else "pass" if sec == 0 else "fail",
        "unknown" if sec is None else str(sec))
    add("eval_used", "security",
        "pass" if eval_used is False else
        "fail" if eval_used is True else "warn",
        "no" if eval_used is False else
        "yes" if eval_used is True else "unknown")
    add("secure_context", "security",
        "pass" if secure_context is True else "warn",
        "https_or_localhost" if secure_context is True
        else "not_secure_or_unknown")
    add("local_data_only", "privacy",
        "pass" if local_data_only is True else "warn",
        "browser_local_only" if local_data_only is True
        else "not_declared")
    add("no_tracking_declared", "privacy",
        "pass" if no_tracking_declared is True else "warn",
        "declared" if no_tracking_declared is True else "not_declared")
    counts = {k: sum(1 for c in checks if c["level"] == k)
              for k in ("pass", "warn", "fail")}
    by_category = {}
    for c in checks:
        bucket = by_category.setdefault(
            c["category"], {"pass": 0, "warn": 0, "fail": 0})
        bucket[c["level"]] += 1
    report = "\n".join([
        "# تقرير تدقيق جودة/أمن/خصوصية — بوصلة الاقتصاد",
        "# Quality / security / privacy audit report", "",
        "- اللقطة / Snapshot: " + (snapshot or "unknown")
        + " · كما في / As of: " + (as_of or "unknown"),
        "- ناجح/تحذير/فاشل: %d/%d/%d (فحوص منفصلة، بلا درجة مركبة)"
        % (counts["pass"], counts["warn"], counts["fail"]),
        "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي، لا شهادة خارجية.", ""]
        + ["- [%s] %s/%s: %s" % (c["level"], c["category"], c["id"],
                                 c["detail"]) for c in checks]
        + ["", "فجوات: تدقيق أدلة معلنة لا اختبار اختراق ولا شهادة خصوصية.",
           ""])
    return dict(ok=counts["fail"] == 0, abstained=False, checks=checks,
                counts=counts, by_category=by_category,
                composite_score=None, report_markdown=report,
                certification_claimed=False,
                gaps=["audit_of_declared_evidence_not_external_certification",
                      "no_penetration_test_or_privacy_certification_claimed",
                      "browser_and_device_matrix_not_fully_covered"],
                note="independent_declared_evidence_audit_separate_checks")

V60_V64 = ["load_stress_simulation_local", "disaster_recovery_local_plan",
           "mobile_pwa_local_notifications",
           "onpremise_deployment_package",
           "independent_quality_security_privacy_audit"]

# ================= V65–V70 — مؤشر وتأجيل وتعارض وتقييم وذاكرة وغرفة عمليات (مرآة Python) =================
# أوزان ودرجات وافتراضات معلنة، امتناع عند نقص التغطية/البيانات،
# بلا توصية حاسمة، صفر توقعات معتمدة، لا اعتماد تشغيلي/حكومي.

def _r70(x):
    return round(x * 1000) / 1000

def composite_index(components=None, min_coverage_pct=70,
                    sensitivity_delta=10):
    """V65: مؤشر مركب /100 بأوزان معلنة وامتناع تحت تغطية دنيا وحساسية."""
    if not isinstance(components, list) or not 2 <= len(components) <= 12 \
            or not _fin49(min_coverage_pct, 1, 100) \
            or not _fin49(sensitivity_delta, 0, 50):
        return dict(ok=False, abstained=True,
                    reason="composite_needs_2_to_12_components_and_declared_limits")
    ids, total_w, scored_w = set(), 0.0, 0.0
    for c in components:
        if not isinstance(c, dict) or not isinstance(c.get("id"), str) \
                or not c["id"].strip() or c["id"] in ids \
                or not _fin49(c.get("weight"), 0.0001, 1000) \
                or not (c.get("score") is None
                        or _fin49(c.get("score"), 0, 100)):
            return dict(ok=False, abstained=True,
                        reason="composite_component_invalid_id_weight_or_score")
        ids.add(c["id"]); total_w += c["weight"]
        if c.get("score") is not None:
            scored_w += c["weight"]
    coverage = _r70(scored_w / total_w * 100)
    missing = [c["id"] for c in components if c.get("score") is None]
    scored = [c for c in components if c.get("score") is not None]
    gaps = ["weights_are_declared_judgement_not_estimated_from_data",
            "scores_are_user_entered_hypothetical_pressure_0_calm_100_severe",
            "renormalization_over_scored_components_only_missing_not_zero",
            "bands_are_declared_arbitrary_thresholds_not_official",
            "composite_hides_component_detail_read_contributions"]
    if coverage < min_coverage_pct or not scored:
        return dict(ok=False, abstained=True, index=None,
                    coverage_pct=coverage,
                    min_coverage_pct=min_coverage_pct, missing=missing,
                    reason="composite_coverage_below_declared_minimum_abstain",
                    gaps=gaps, approved_forecasts=0, hypothetical=True)
    def idx(lst):
        return sum(c["score"] * c["weight"] for c in lst) \
            / sum(c["weight"] for c in lst)
    index = idx(scored)
    contributions = sorted(
        [dict(id=c["id"], score=c["score"], weight=c["weight"],
              weight_share_pct=_r70(c["weight"] / scored_w * 100),
              contribution=_r70(c["score"] * c["weight"] / scored_w))
         for c in scored], key=lambda x: -x["contribution"])
    sensitivity = []
    for c in scored:
        low = [dict(x, score=max(0, x["score"] - sensitivity_delta))
               if x is c else x for x in scored]
        high = [dict(x, score=min(100, x["score"] + sensitivity_delta))
                if x is c else x for x in scored]
        loo = idx([x for x in scored if x is not c]) \
            if len(scored) > 1 else None
        sensitivity.append(dict(
            id=c["id"], index_if_score_minus_delta=_r70(idx(low)),
            index_if_score_plus_delta=_r70(idx(high)),
            leave_one_out_index=None if loo is None else _r70(loo),
            leave_one_out_swing=None if loo is None
            else _r70(abs(loo - index))))
    return dict(
        ok=True, abstained=False, hypothetical=True, approved_forecasts=0,
        index=_r70(index), coverage_pct=coverage,
        min_coverage_pct=min_coverage_pct, missing=missing,
        band="low_declared_band" if index < 25
        else "moderate_declared_band" if index < 50
        else "elevated_declared_band" if index < 75
        else "severe_declared_band",
        contributions=contributions, sensitivity_delta=sensitivity_delta,
        sensitivity=sensitivity,
        sensitivity_range=[
            _r70(min([index] + [s["index_if_score_minus_delta"]
                                for s in sensitivity])),
            _r70(max([index] + [s["index_if_score_plus_delta"]
                                for s in sensitivity]))],
        equal_weight_index=_r70(
            sum(c["score"] for c in scored) / len(scored)),
        max_leave_one_out_swing=max(
            s["leave_one_out_swing"] for s in sensitivity)
        if len(scored) > 1 else None,
        gaps=gaps, note="declared_weights_composite_not_official_index")

def cost_of_inaction(monthly_exposure_bn=None, escalation_pct_per_month=None,
                     action_cost_now_bn=0, uncertainty_pct=30):
    """V66: تكلفة عدم التحرك 1/3/6 أشهر بافتراض تصعيد معلن، لا توقع."""
    if not _fin49(monthly_exposure_bn, 0, 1e6) \
            or not _fin49(action_cost_now_bn, 0, 1e6) \
            or not _fin49(escalation_pct_per_month, -20, 50) \
            or not _fin49(uncertainty_pct, 0, 100):
        return dict(ok=False, abstained=True,
                    reason="inaction_needs_declared_exposure_escalation_uncertainty")
    g = escalation_pct_per_month / 100
    rows = []
    for h in (1, 3, 6):
        cumulative = sum(monthly_exposure_bn * ((1 + g) ** m - 1)
                         for m in range(1, h + 1))
        later = action_cost_now_bn * (1 + g) ** h
        total = cumulative + (later - action_cost_now_bn)
        band = abs(total) * uncertainty_pct / 100
        rows.append(dict(
            months=h,
            monthly_extra_at_horizon=_r70(
                monthly_exposure_bn * ((1 + g) ** h - 1)),
            cumulative_extra=_r70(cumulative),
            action_cost_later=_r70(later),
            action_cost_increase=_r70(later - action_cost_now_bn),
            total_delay_cost=_r70(total),
            uncertainty_low=_r70(total - band),
            uncertainty_high=_r70(total + band)))
    return dict(
        ok=True, abstained=False, hypothetical=True, approved_forecasts=0,
        monthly_exposure_bn=monthly_exposure_bn,
        action_cost_now_bn=action_cost_now_bn,
        escalation_pct_per_month=escalation_pct_per_month,
        uncertainty_pct=uncertainty_pct, rows=rows,
        verdict="zero_delay_cost_under_declared_assumptions"
        if (monthly_exposure_bn == 0 and action_cost_now_bn == 0)
        or escalation_pct_per_month == 0
        else "delay_costs_more_under_declared_escalation_assumption"
        if escalation_pct_per_month > 0
        else "delay_saves_under_declared_negative_escalation_not_a_forecast",
        assumptions=[
            "monthly_exposure_escalates_at_declared_rate_each_month",
            "action_cost_escalates_at_same_declared_rate",
            "uncertainty_band_is_declared_percentage_not_confidence_interval"],
        gaps=["escalation_rate_is_user_assumption_not_a_forecast",
              "no_discounting_or_second_order_effects_modelled",
              "hypothetical_amounts_not_government_figures"],
        note="cost_of_waiting_under_declared_assumptions_only")

def policy_conflict(objectives=None, policies=None, threshold=10):
    """V67: خريطة تعارض سياسات افتراضية، بلا فائز أو توصية."""
    if not isinstance(objectives, list) \
            or not 2 <= len(objectives) <= 8 \
            or len(set(objectives)) != len(objectives) \
            or any(not isinstance(o, str) or not o.strip()
                   for o in objectives) \
            or not isinstance(policies, list) \
            or not 2 <= len(policies) <= 8 \
            or not _fin49(threshold, 1, 100):
        return dict(ok=False, abstained=True,
                    reason="conflict_needs_2_to_8_objectives_and_policies")
    ids, complete, incomplete = set(), [], []
    for p in policies:
        if not isinstance(p, dict) or not isinstance(p.get("id"), str) \
                or not p["id"].strip() or p["id"] in ids \
                or not isinstance(p.get("effects"), dict):
            return dict(ok=False, abstained=True,
                        reason="conflict_policy_invalid")
        ids.add(p["id"])
        vals = [p["effects"].get(o) for o in objectives]
        if any(v is not None and not _fin49(v, -100, 100) for v in vals):
            return dict(ok=False, abstained=True,
                        reason="conflict_effect_outside_minus100_to_100")
        if any(v is None for v in vals):
            incomplete.append(p["id"])
        else:
            complete.append(p)
    if len(complete) < 2:
        return dict(ok=False, abstained=True, incomplete=incomplete,
                    reason="conflict_needs_two_complete_policies_missing_not_zero",
                    approved_forecasts=0, hypothetical=True)
    pairs = []
    for i in range(len(complete)):
        for j in range(i + 1, len(complete)):
            a, b = complete[i], complete[j]
            conflict, aligned, c_sum, a_sum = [], [], 0.0, 0.0
            for o in objectives:
                x, y = a["effects"][o], b["effects"][o]
                if abs(x) >= threshold and abs(y) >= threshold:
                    if (x > 0) != (y > 0):
                        conflict.append(o)
                        c_sum += min(abs(x), abs(y))
                    else:
                        aligned.append(o)
                        a_sum += min(abs(x), abs(y))
            pairs.append(dict(
                a=a["id"], b=b["id"], conflict_objectives=conflict,
                aligned_objectives=aligned,
                conflict_intensity=_r70(c_sum / len(objectives)),
                alignment_intensity=_r70(a_sum / len(objectives))))
    summaries = []
    for p in complete:
        helped = [o for o in objectives if p["effects"][o] >= threshold]
        harmed = [o for o in objectives if p["effects"][o] <= -threshold]
        vals = [p["effects"][o] for o in objectives]
        worst_o = objectives[vals.index(min(vals))]
        best_o = objectives[vals.index(max(vals))]
        dominated_by = [q["id"] for q in complete if q is not p
                        and all(q["effects"][o] >= p["effects"][o]
                                for o in objectives)
                        and any(q["effects"][o] > p["effects"][o]
                                for o in objectives)]
        summaries.append(dict(
            id=p["id"], helped=helped, harmed=harmed,
            neutral=[o for o in objectives
                     if abs(p["effects"][o]) < threshold],
            internal_tradeoff=bool(helped and harmed),
            net_mean_declared_equal_weight=_r70(sum(vals) / len(vals)),
            worst=dict(objective=worst_o, effect=p["effects"][worst_o]),
            best=dict(objective=best_o, effect=p["effects"][best_o]),
            dominated_by=dominated_by, pareto=not dominated_by))
    return dict(
        ok=True, abstained=False, hypothetical=True, approved_forecasts=0,
        objectives=objectives, threshold=threshold, pairs=pairs,
        summaries=summaries, incomplete=incomplete,
        pairs_with_conflict=sum(1 for p in pairs
                                if p["conflict_objectives"]),
        total_pairs=len(pairs), recommendation=None, winner=None,
        gaps=["effects_are_declared_hypothetical_judgements_minus100_to_100",
              "equal_weight_net_mean_is_declared_not_a_recommendation",
              "no_political_or_implementation_feasibility_modelled"],
        note="conflict_map_only_no_winner_declared")

def decision_evaluation(targets=None):
    """V68: تقييم قرار مقابل أهداف بحالات منفصلة، بلا درجة مركبة."""
    if not isinstance(targets, list) or not 1 <= len(targets) <= 12:
        return dict(ok=False, abstained=True,
                    reason="evaluation_needs_1_to_12_targets")
    ids, items = set(), []
    for t in targets:
        if not isinstance(t, dict) or not isinstance(t.get("id"), str) \
                or not t["id"].strip() or t["id"] in ids \
                or not _fin49(t.get("target"), -1e12, 1e12) \
                or not (t.get("actual") is None
                        or _fin49(t.get("actual"), -1e12, 1e12)) \
                or not _fin49(t.get("tolerance_pct", 0), 0, 100) \
                or t.get("direction") not in ("higher_better",
                                              "lower_better") \
                or not _fin49(t.get("weight", 1), 0.0001, 1000):
            return dict(ok=False, abstained=True,
                        reason="evaluation_target_invalid")
        ids.add(t["id"])
        tol, weight = t.get("tolerance_pct", 0), t.get("weight", 1)
        if t.get("actual") is None:
            items.append(dict(id=t["id"], target=t["target"], actual=None,
                              direction=t["direction"], tolerance_pct=tol,
                              weight=weight, status="missing",
                              deviation_abs=None, deviation_pct=None))
            continue
        band = abs(t["target"]) * tol / 100 if t["target"] != 0 else tol
        dev = t["actual"] - t["target"]
        dev_pct = _r70(dev / abs(t["target"]) * 100) \
            if t["target"] != 0 else None
        higher = t["direction"] == "higher_better"
        status = "exceeded" if (t["actual"] > t["target"] + band
                                if higher
                                else t["actual"] < t["target"] - band) \
            else "met" if (t["actual"] >= t["target"] - band
                           if higher
                           else t["actual"] <= t["target"] + band) \
            else "missed"
        items.append(dict(
            id=t["id"], target=t["target"], actual=t["actual"],
            direction=t["direction"], tolerance_pct=tol, weight=weight,
            status=status, deviation_abs=_r70(dev),
            deviation_pct=dev_pct,
            favourable_deviation_pct=None if dev_pct is None
            else _r70(dev_pct if higher else -dev_pct),
            tolerance_band=_r70(band)))
    counts = dict(exceeded=0, met=0, missed=0, missing=0)
    for i in items:
        counts[i["status"]] += 1
    evaluated = [i for i in items if i["status"] != "missing"]
    if not evaluated:
        return dict(ok=False, abstained=True, items=items, counts=counts,
                    composite_score=None,
                    reason="evaluation_all_actuals_missing_abstain",
                    approved_forecasts=0, hypothetical=True)
    w_eval = sum(i["weight"] for i in evaluated)
    w_met = sum(i["weight"] for i in evaluated
                if i["status"] != "missed")
    return dict(
        ok=True, abstained=False, hypothetical=True, approved_forecasts=0,
        items=items, counts=counts, composite_score=None,
        coverage_pct=_r70(len(evaluated) / len(items) * 100),
        weighted_met_share_pct=_r70(w_met / w_eval * 100),
        verdict="incomplete_missing_actuals" if counts["missing"] > 0
        else "some_targets_missed" if counts["missed"] > 0
        else "all_targets_met_or_exceeded",
        gaps=["targets_and_actuals_are_user_entered_hypothetical_unless_sourced",
              "tolerance_band_is_declared_percentage_or_absolute_if_target_zero",
              "met_share_is_not_a_composite_performance_score"],
        note="separate_target_statuses_no_composite_score")

def economic_memory(entries=None, query="", kind=None):
    """V69: ذاكرة موجود/افتراضي موسوم فقط، لا تاريخ مختلق."""
    kind_filter = kind if kind and kind != "all" else None
    q = str(query or "").strip().lower()
    if not isinstance(entries, list) or len(entries) > 500 \
            or (kind_filter and kind_filter not in
                ("licensed", "hypothetical", "user_entered")):
        return dict(ok=False, abstained=True,
                    reason="memory_needs_up_to_500_entries_and_valid_kind_filter")
    seen, valid, rejected = set(), [], []
    for i, e in enumerate(entries):
        bad = not isinstance(e, dict) \
            or not isinstance(e.get("id"), str) or not e["id"].strip() \
            or e["id"] in seen \
            or not isinstance(e.get("label"), str) \
            or not e["label"].strip() \
            or e.get("kind") not in ("licensed", "hypothetical",
                                     "user_entered") \
            or not isinstance(e.get("source"), str) \
            or not e["source"].strip() \
            or not (e.get("date") is None or _valid_date(e.get("date")))
        if bad:
            rejected.append(dict(
                index=i,
                id=str(e.get("id")) if isinstance(e, dict)
                and e.get("id") else "",
                reason="memory_entry_needs_unique_id_label_kind_source_valid_date"))
            continue
        seen.add(e["id"])
        valid.append(dict(id=e["id"], label=e["label"].strip()[:300],
                          kind=e["kind"],
                          source=e["source"].strip()[:300],
                          date=e.get("date"),
                          detail=str(e.get("detail") or "")[:300]))
    counts_by_kind = dict(licensed=0, hypothetical=0, user_entered=0)
    for e in valid:
        counts_by_kind[e["kind"]] += 1
    hits = [e for e in valid
            if (not kind_filter or e["kind"] == kind_filter)
            and (not q or q in " ".join(
                [e["id"], e["label"], e["source"], e["detail"],
                 e["date"] or ""]).lower())]
    hits.sort(key=lambda e: e["id"])
    hits.sort(key=lambda e: e["date"] or "", reverse=True)
    if not hits:
        return dict(ok=False, abstained=True, entries=[],
                    rejected=rejected, counts_by_kind=counts_by_kind,
                    total_valid=len(valid),
                    reason="memory_no_matching_entries_absence_is_not_evidence",
                    approved_forecasts=0, hypothetical=True)
    return dict(
        ok=True, abstained=False, hypothetical=True, approved_forecasts=0,
        entries=hits, rejected=rejected, counts_by_kind=counts_by_kind,
        total_valid=len(valid), matched=len(hits),
        gaps=["memory_contains_only_supplied_snapshot_hypothetical_user_entries",
              "absence_of_an_entry_is_not_evidence_nothing_happened",
              "hypothetical_entries_are_not_historical_events"],
        note="labelled_memory_only_no_invented_history")

def operations_room(snapshot="", as_of="", index=None, delay=None,
                    conflict=None, evaluation=None, memory=None,
                    approved_forecasts=None, snapshot_age_days=None):
    """V70: غرفة عمليات تجمع لوحات V65–V69 بفحوص منفصلة، بلا توصية."""
    checks = []
    def add(cid, level, detail):
        checks.append(dict(id=cid, level=level, detail=detail))
    idx = index if isinstance(index, dict) else None
    add("composite_index_panel",
        "pass" if idx and _fin49(idx.get("value"), 0, 100)
        and _fin49(idx.get("coverage_pct"), 70, 100)
        else "warn" if idx and _fin49(idx.get("value"), 0, 100)
        else "fail",
        "%s/100 coverage %s%%" % (idx.get("value"), idx.get("coverage_pct"))
        if idx and _fin49(idx.get("value"), 0, 100)
        else "missing_or_abstained")
    dly = delay if isinstance(delay, dict) else None
    add("cost_of_inaction_panel",
        "pass" if dly and _fin49(dly.get("total6"), -1e9, 1e9)
        else "fail",
        "6mo %s bn (hypothetical)" % dly.get("total6")
        if dly and _fin49(dly.get("total6"), -1e9, 1e9)
        else "missing_or_abstained")
    conf = conflict if isinstance(conflict, dict) else None
    add("policy_conflict_panel",
        ("warn" if (conf.get("pairs_with_conflict") or 0) > 0 else "pass")
        if conf and _int64(conf.get("total_pairs"), 1, 100) else "fail",
        "%s/%s pairs conflict"
        % (conf.get("pairs_with_conflict"), conf.get("total_pairs"))
        if conf and _int64(conf.get("total_pairs"), 1, 100)
        else "missing_or_abstained")
    ev = evaluation if isinstance(evaluation, dict) else None
    add("decision_evaluation_panel",
        ("warn" if (ev.get("missed") or 0) > 0 or (ev.get("missing") or 0) > 0 else "pass")
        if ev and _int64(ev.get("total"), 1, 100) else "fail",
        "missed %s missing %s of %s"
        % (ev.get("missed"), ev.get("missing"), ev.get("total"))
        if ev and _int64(ev.get("total"), 1, 100)
        else "missing_or_abstained")
    mem = memory if isinstance(memory, dict) else None
    add("economic_memory_panel",
        "pass" if mem and _int64(mem.get("licensed"), 1, 100000)
        else "warn" if mem and _int64(mem.get("entries"), 1, 100000)
        else "fail",
        "%s entries, %s licensed"
        % (mem.get("entries"), mem.get("licensed", 0))
        if mem and _int64(mem.get("entries"), 0, 100000)
        else "missing_or_empty")
    approved = approved_forecasts \
        if _fin49(approved_forecasts, 0, 1e9) else None
    add("approved_forecasts_zero",
        "pass" if approved == 0 else "fail",
        "unknown" if approved is None else str(approved))
    age = snapshot_age_days \
        if _fin49(snapshot_age_days, -1e9, 1e9) else None
    add("snapshot_age",
        "warn" if age is None else "fail" if age < 0
        else "pass" if age <= 45 else "warn" if age <= 90 else "fail",
        "unknown" if age is None else "%sd" % age)
    counts = dict(pass_=0, warn=0, fail=0)
    for c in checks:
        counts["pass_" if c["level"] == "pass" else c["level"]] += 1
    counts = {"pass": counts["pass_"], "warn": counts["warn"],
              "fail": counts["fail"]}
    brief = "\n".join([
        "# موجز غرفة عمليات — بوصلة الاقتصاد / Operations-room brief", "",
        "- اللقطة / Snapshot: %s · كما في / As of: %s"
        % (snapshot or "unknown", as_of or "unknown"),
        "- صفر توقعات معتمدة — لا اعتماد تشغيلي/حكومي، أرقام افتراضية موسومة.",
        "- Zero approved forecasts — no operational/government approval.",
        ""] + ["- [%s] %s: %s" % (c["level"], c["id"], c["detail"])
               for c in checks]
        + ["", "لا توصية قرار آلية: اللوحات للنقاش البشري فقط.",
           "No automated decision recommendation: panels are for human discussion.",
           ""])
    return dict(
        ok=counts["fail"] == 0, abstained=False, hypothetical=True,
        approved_forecasts=0, checks=checks, counts=counts,
        composite_score=None, recommendation=None,
        brief_markdown=brief,
        verdict="not_ready_missing_or_failed_panels"
        if counts["fail"] > 0
        else "discuss_with_declared_gaps" if counts["warn"] > 0
        else "ready_for_human_discussion_only",
        gaps=["operations_room_aggregates_declared_panels_not_live_feeds",
              "no_automated_decision_recommendation",
              "hypothetical_panels_are_not_government_figures"],
        note="separate_panel_checks_human_discussion_only")

V65_V70 = ["composite_index_declared_weights",
           "cost_of_inaction_horizons", "policy_conflict_map",
           "decision_evaluation_vs_targets",
           "economic_memory_labelled_only", "operations_room_panels"]

V50_V59 = ["qr_signature_verification_hash", "periodic_reports_local",
           "report_archive_search_compare", "api_docs_openapi_static",
           "workspaces_local", "collaboration_local_comments_review",
           "approval_workflow_local", "performance_health_monitoring_local",
           "auto_recovery_update_failure", "fallback_sources"]


V40_V49 = ["debt_sustainability", "fdi", "geopolitics_climate_risk",
           "drag_drop_report_builder", "offline_interactive_reports",
           "ppt_editable_charts", "excel_formulas_powerquery",
           "powerbi_import_pack", "parquet_sdmx_json_export",
           "bilingual_reports"]

V20_V29 = ["nowcast", "early_warning", "stress", "digital_twin",
           "policy_sim", "reverse_solve", "sourced_assistant",
           "auto_eda", "anomaly", "root_cause"]

V30_V39 = ["news_intelligence", "explainable_ai", "model_monitoring",
           "automated_research", "peer_comparison", "governorates_map",
           "sectors", "supply_trade", "food_energy_water", "labor_wages"]


def main():
    o, g, f = oil_ref(), gas_ref(), fx_ref(fin=2, fin_month=5)
    print(f"نفط افتراضي: Δ={o['delta']:.2f} = سعر {o['price']:.2f} + صرف {o['fx']:.2f} + تفاعل {o['inter']:.2f} مليار جنيه")
    print(f"غاز افتراضي: Δ={g['delta']:.2f} مليار جنيه")
    print(f"سيولة افتراضية: فجوة {f['gap']:.3f} ← متبقٍ {f['residual']:.3f} مليار $، ذروة {f['peak']:.3f} شهر {f['peak_month']} "
          f"(إفصاح: تقويم المحرك المجمد {f['peak_frozen_calendar']:.3f}، الفرق {f['peak_diff']:.3f})")
    r = rank_alternatives([dict(name="A", amount=2, month=5, cost=1.0),
                           dict(name="B", amount=2, month=1, cost=0.1)])
    print("اختيار البدائل الاقتصادي:", r["choice"]["name"] if r["choice"] else "تعادل معلن")
    here = os.path.dirname(os.path.abspath(__file__))
    for cand in (os.path.join(here, "..", "data", "data.json"),
                 os.path.join(os.getcwd(), "data", "data.json")):
        if os.path.exists(cand):
            with open(cand, encoding="utf-8") as fh:
                data = json.load(fh)
            all_series = [v for v in (data.get("series") or {}).values()
                          if isinstance(v, dict) and v.get("history")]
            if not all_series:
                print("\n(data.json بلا سلاسل تاريخية — تخطي ML)")
                break
            series = max(all_series, key=lambda s: len(s["history"]))
            vals = [h[1] for h in series["history"] if len(h) > 1]
            print(f"\nML مشي-للأمام على: {series.get('label_ar') or series.get('series_id') or '?'} ({len(vals)} مشاهدة مرخصة)")
            for row in ml_backtest_avail(series["history"]):
                mae = f"{row['mae']:.4f}" if row.get("mae") is not None else "غير معرّف"
                print(f"  {row['model']:<14} n={row['n']:<5} MAE={mae}")
            print("وصفي بحثي فقط — صفر توقعات معتمدة، لا تبديل تلقائي.")
            break
    else:
        print("\n(data.json غير موجود بجانب الحزمة — شغّل من جذر المستودع لتشغيل ML)")

if __name__ == "__main__":
    main()




def gap_ledger_v71():
    """V71 proven-gap ledger (mirror of JS EC.gapLedger71 statuses)."""
    return [
        dict(id="G71-01", status="closed"),
        dict(id="G71-02", status="closed"),
        dict(id="G71-03", status="closed"),
        dict(id="G71-04", status="blocked_source"),
        dict(id="G71-05", status="blocked_source"),
        dict(id="G71-06", status="blocked_licence"),
        dict(id="G71-07", status="blocked_licence"),
        dict(id="G71-08", status="blocked_permission"),
        dict(id="G71-09", status="blocked_device"),
        dict(id="G71-10", status="frozen_research"),
    ]


# ---- V75–V80 mirrors: documented update, data ledger, honest sections/
# additions, plain terms, executive report, decision room, acceptance.
# Zero approved forecasts; no government/operational approval. ----
import re as _re80, datetime as _dt80
def _fin80(v, lo, hi):
    return isinstance(v, (int, float)) and not isinstance(v, bool) \
        and math.isfinite(v) and lo <= v <= hi
def _valid_date80(s):
    if not isinstance(s, str) or not _re80.fullmatch(r"\d{4}-\d{2}-\d{2}", s):
        return False
    try:
        y, m, d = map(int, s.split("-")); _dt80.date(y, m, d); return True
    except Exception:
        return False
def validate_update_rows_75(rows):
    if not isinstance(rows, list):
        return {"ok": False, "rows": [], "quarantine": [{"index": -1, "reason": "candidate_not_array"}]}
    out, quarantine, seen = [], [], set()
    for i, r in enumerate(rows[:50000]):
        def bad(reason):
            quarantine.append({"index": i, "reason": reason})
        if not isinstance(r, dict):
            bad("row_not_object"); continue
        sid = str(r.get("series_id") or "").strip()
        period = str(r.get("period_start") or "").strip()
        unit = str(r.get("unit") or "").strip()
        source = str(r.get("source") or "").strip()
        licence = str(r.get("licence") or "").strip()
        avail = str(r.get("available_date") or "").strip()
        if not _re80.fullmatch(r"[A-Za-z0-9_.:-]{1,200}", sid):
            bad("bad_series_id"); continue
        if not _valid_date80(period):
            bad("bad_period_start"); continue
        if not _fin80(r.get("value"), -1e18, 1e18):
            bad("value_not_finite_number_missing_not_zero"); continue
        if not unit:
            bad("missing_unit"); continue
        if not source:
            bad("missing_source"); continue
        if not licence or _re80.match(r"(unknown|unrecorded)", licence, _re80.I):
            bad("licence_unresolved_fail_closed"); continue
        if avail and not _valid_date80(avail):
            bad("bad_available_date"); continue
        if avail and avail < period:
            bad("available_before_period"); continue
        key = sid + "|" + period
        if key in seen:
            bad("duplicate_series_period"); continue
        seen.add(key)
        out.append({"series_id": sid, "period_start": period, "value": r["value"],
                    "unit": unit, "source": source, "licence": licence,
                    "available_date": avail or None})
    if len(rows) > 50000:
        quarantine.append({"index": 50000, "reason": "row_cap_50000_exceeded"})
    return {"ok": not quarantine, "rows": out, "quarantine": quarantine}
def update_cycle_75(current, candidate, human_approved=False, at="", actor="", source_id="manual_candidate"):
    cur = validate_update_rows_75(current if isinstance(current, list) else [])
    cand = validate_update_rows_75(candidate)
    key = lambda r: r["series_id"] + "|" + r["period_start"]
    cur_map = {key(r): r for r in cur["rows"]}
    cand_map = {key(r): r for r in cand["rows"]}
    added, changed, removed, revisions = [], [], [], []
    for r in cand["rows"]:
        o = cur_map.get(key(r))
        if o is None:
            added.append(r)
        elif any(o[k] != r[k] for k in ("value", "unit", "source", "licence")):
            changed.append({"key": key(r), "before": o, "after": r})
            if o["value"] != r["value"]:
                revisions.append({"series_id": r["series_id"], "period_start": r["period_start"],
                                  "before": o["value"], "after": r["value"],
                                  "delta": r["value"] - o["value"], "unit": r["unit"]})
    removed = [r for r in cur["rows"] if key(r) not in cand_map]
    empty_refused = len(cand["rows"]) == 0
    mass_deletion = bool(cur["rows"]) and len(removed) > len(cur["rows"]) / 2
    publishable = cand["ok"] and human_approved is True and not empty_refused and not mass_deletion
    status = ("empty_candidate_refused_previous_kept" if empty_refused else
              "mass_deletion_refused_needs_explicit_confirmation" if mass_deletion else
              "quarantined_not_published" if not cand["ok"] else
              "staged_awaiting_human_approval" if not human_approved else
              "published_local_candidate")
    return {"ok": publishable, "status": status, "publishable": publishable,
            "approved_forecasts": 0, "quarantine": cand["quarantine"],
            "diff": {"added": added, "changed": changed, "removed": removed,
                     "revisions": revisions,
                     "counts": {"added": len(added), "changed": len(changed),
                                "removed": len(removed), "revisions": len(revisions)}},
            "published_rows": cand["rows"] if publishable else cur["rows"],
            "rollback_rows": cur["rows"], "rollback_available": True,
            "current_valid_rows": len(cur["rows"]),
            "alert": None if publishable else {"level": "error" if (not cand["ok"] or empty_refused or mass_deletion) else "warning",
                                               "status": status},
            "log": {"at": at or None, "actor": actor or "unverified_local_user",
                    "source_id": source_id, "status": status,
                    "human_approved": human_approved is True, "approved_forecasts": 0},
            "gaps": ["scheduled_workflow_prepared_not_activated_owner_permission",
                     "browser_csp_connect_src_self_no_external_fetch"]}
def rollback_update_75(published, rollback_rows):
    rb = validate_update_rows_75(rollback_rows)
    return {"ok": rb["ok"],
            "status": "rolled_back_to_previous_valid" if rb["ok"] else "rollback_refused_invalid_previous",
            "rows": rb["rows"] if rb["ok"] else (published if isinstance(published, list) else []),
            "approved_forecasts": 0}
def data_ledger_76(data):
    data = data if isinstance(data, dict) else {}
    c = data.get("counters") or {}
    series = list((data.get("series") or {}).values())
    rows, usable = c.get("rows"), c.get("usable")
    diff = rows - usable if _fin80(rows, 0, 1e9) and _fin80(usable, 0, 1e9) else None
    egy = next((s for s in data.get("sections") or [] if s.get("slug") == "egypt-monetary"), {})
    return {"ok": True, "approved_forecasts": 0, "scanned_rows": rows,
            "usable_rows": usable, "unexplained_difference": diff,
            "difference_status": "breakdown_not_in_snapshot_not_attributed_without_register",
            "licensed_series": len(series),
            "licence_blocked": (c.get("quality") or {}).get("licence_blocked"),
            "egyptian_monetary_series": egy.get("monetary_series_ok", 0),
            "register_template": ["series_id", "period_start", "source", "licence",
                                  "exclusion_reason", "excluded_at", "available_date", "reviewer"],
            "usable_ok_rows": c.get("usable_ok_rows"),
            "quarantined_fragment_rows": c.get("quarantined_fragment_rows"),
            "gdelt_attention_rows": c.get("gdelt_attention_rows"),
            "gdelt_zero_rows": c.get("zero_inflated_attention_rows"),
            "blocked_candidates": [
                {"id": "cbe_policy_rate", "status": "ingested_licensed_imf_stale", "values_shown": True},
                {"id": "egypt_official_inflation", "status": "ingested_licensed_imf", "values_shown": True},
                {"id": "egypt_monthly_reserves", "status": "ingested_licensed_imf", "values_shown": True},
                {"id": "egypt_t_bills", "status": "ingested_licensed_imf_stale", "values_shown": True},
                {"id": "gold_global_monthly", "status": "ingested_licensed_theoretical", "values_shown": True},
                {"id": "usd_egp_annual_official", "status": "ingested_licensed_monthly_annual_daily_blocked", "values_shown": True},
                {"id": "daily_usd_local_gold", "status": "blocked_p0_definition_and_licence", "values_shown": False},
                {"id": "brent_level", "status": "ingested_licensed", "values_shown": True}]}
def additions_ledger_77(data):
    adds = data.get("additions") if isinstance(data, dict) else []
    computed, gated = {1,4,5,8,20,24,31,36,49,50,51,58}, {10,16,26,33,42,43,44}
    elsewhere = {2,3,6,7,9,11,12,13,14,15,17,18,21,22,23,25,27,28,29,30,32,37,38,39,40,45,46,47,53,54,55,56}
    rows = [{"id": a.get("id"),
             "kind": "computed_example" if a.get("id") in computed else
                     "programmed_abstention" if a.get("id") in gated else
                     "explanation_status_only",
             "computed_elsewhere_in_labs": a.get("id") in elsewhere} for a in adds or []]
    counts = {"total": len(rows),
              "computed": sum(r["kind"] == "computed_example" for r in rows),
              "abstention": sum(r["kind"] == "programmed_abstention" for r in rows),
              "explanation": sum(r["kind"] == "explanation_status_only" for r in rows),
              "computed_elsewhere_in_labs": sum(r["computed_elsewhere_in_labs"] for r in rows)}
    claim = (f"{counts['computed']} computed examples in tools + {counts['abstention']} "
             f"programmed abstentions + {counts['explanation']} explanation/status in tools, "
             f"of which {counts['computed_elsewhere_in_labs']} already compute in V20-V74 "
             "labs/screens but are not wired/counted in tools — not 58 independent working tools")
    return {"ok": len(rows) == 58, "counts": counts, "rows": rows, "claim": claim,
            "approved_forecasts": 0}
def sections_ledger_77(data):
    secs = data.get("sections") if isinstance(data, dict) else []
    counts = {}
    for s in secs or []:
        counts[s.get("state")] = counts.get(s.get("state"), 0) + 1
    return {"ok": len(secs or []) == 12, "total": len(secs or []), "counts": counts,
            "complete": counts.get("complete", 0), "approved_forecasts": 0}
PLAIN_TERMS_78 = {"partial": ("جزئي", "البيانات أو الوظيفة غير مكتملة، والفجوة معلنة."),
                  "research-only": ("بحثي فقط", "للتجربة والتحقق، وليس قرارًا معتمدًا."),
                  "hypothetical-only": ("افتراضي فقط", "أرقام تجربة موسومة، ليست أرقامًا فعلية."),
                  "P0": ("تعريف أساسي محجوب", "لا يمكن الحساب بصدق قبل اعتماد التعريف والمالك."),
                  "clean": ("نسخة منظفة", "بيانات مرت بفحص، مع بقاء حدودها معلنة."),
                  "Snapshot": ("لقطة بيانات", "صورة البيانات في تاريخ محدد."),
                  "MAE": ("متوسط الخطأ المطلق", "كلما قلّ كان أفضل؛ ليس نسبة دقة."),
                  "Ridge λ": ("قوة تنظيم Ridge", "رقم يمنع النموذج من المبالغة في ملاءمة الماضي."),
                  "finMonth": ("شهر وصول التمويل", "الشهر الذي يدخل فيه التمويل فعليًا."),
                  "oilShock": ("صدمة النفط", "نسبة تغير سعر النفط في السيناريو.")}
def plain_term_78(term):
    x = PLAIN_TERMS_78.get(str(term or ""))
    return {"term": str(term or ""), "plain_ar": x[0] if x else str(term or ""),
            "meaning_ar": x[1] if x else "مصطلح غير مسجل في القاموس المبسط.",
            "known": x is not None}
def executive_report_79(fx, snapshot="", as_of=""):
    if not isinstance(fx, dict):
        return {"ok": False, "abstained": True, "approved_forecasts": 0,
                "reason": "missing_scenario_result", "rows": [], "sheets": [], "slides": []}
    f = financing_summary(fx)
    rows = [["gap_before_financing", f["gap"], "USD_bn"], ["financing", f["fin"], "USD_bn"],
            ["financing_month", f["fin_month"], "month"], ["residual_gap", f["residual"], "USD_bn"],
            ["final_gap", f["final_gap"], "USD_bn"], ["peak_before_decision", f["peak_before"], "USD_bn"],
            ["peak_month_before", f["peak_month_before"], "month"],
            ["peak_after_decision", f["peak_after"], "USD_bn"],
            ["peak_month_after", f["peak_month_after"], "month"],
            ["peak_improvement", f["peak_improvement"], "USD_bn"],
            ["intervention_cost", f["intervention_cost"], "USD_bn_or_unknown"],
            ["cost_of_inaction_gap", f["cost_of_inaction_gap"], "USD_bn"],
            ["cost_of_inaction_peak", f["cost_of_inaction_peak"], "USD_bn"],
            ["foregone_peak_reduction", f["foregone_peak_reduction"], "USD_bn"]]
    for d in f["delays"]:
        rows += [[f"delay_{d['months']}m_peak_after", d["peak_after"], "USD_bn"],
                 [f"delay_{d['months']}m_effect", d["effect"], "USD_bn"],
                 [f"delay_{d['months']}m_final_gap", d["final_gap"], "USD_bn"]]
    return {"ok": True, "hypothetical": True, "approved_forecasts": 0,
            "snapshot": snapshot, "as_of": as_of, "rows": rows, "financing": f,
            "sheets": ["الملخص التنفيذي", "المدخلات والافتراضات", "الحسابات",
                       "السيناريوهات والبدائل", "الحساسية والتأخير",
                       "المصادر والتراخيص", "الجودة والتحديث"],
            "slides": ["المشكلة", "البيانات والحدود", "السيناريو", "أثر القرار",
                       "البدائل والمخاطر", "الاستنتاج والخطوة التالية"]}
def decision_room_80(oil_shock=None, gas_shock=None, fx_shock=None, financing=None,
                     fin_month=None, delay_months=0, cost_rate=None, question=""):
    bounds = {"oilShock": (oil_shock, -50, 200), "gasShock": (gas_shock, -50, 300),
              "fxShock": (fx_shock, -30, 200), "financing": (financing, 0, 100)}
    missing = [k for k, (v, lo, hi) in bounds.items() if not _fin80(v, lo, hi)]
    if delay_months is None or isinstance(delay_months, bool) or not isinstance(delay_months, int) or not 0 <= delay_months <= 12:
        missing.append("delayMonths")
    if isinstance(fin_month, bool) or not isinstance(fin_month, int) or not 1 <= fin_month <= 12:
        if "finMonth" not in missing:
            missing.append("finMonth")
    if missing:
        return {"ok": False, "abstained": True, "approved_forecasts": 0,
                "reason": "missing_or_invalid_assumptions", "missing": missing}
    delay = delay_months
    eff = fin_month + delay
    w = whatif(oil_shock, gas_shock, fx_shock, financing if eff <= 6 else 0,
               min(6, eff), cost_rate if _fin80(cost_rate, 0, 10) else None)
    f = financing_summary(w["fx"])
    return {"ok": True, "abstained": False, "hypothetical": True, "approved_forecasts": 0,
            "question": str(question or "")[:500],
            "assumptions": {"oilShock": oil_shock, "gasShock": gas_shock, "fxShock": fx_shock,
                            "financing": financing, "finMonth": fin_month,
                            "delayMonths": delay, "effectiveFinMonth": eff,
                            "financingAfterHorizon": eff > 6,
                            "billUsdBn": round(w["bill_usd"], 3),
                            "extraUsdBn": round(w["extra_usd"], 3)},
            "result": f, "fx": w["fx"], "whatif": w,
            "scenario": {"oilShock": oil_shock, "gasShock": gas_shock,
                         "fxShock": fx_shock, "fin": financing,
                         "finMonth": fin_month, "delayMonths": delay},
            "gaps": ["الآثار القطاعية تحتاج بيانات قطاعية مرخصة غير موجودة في اللقطة",
                     "الآثار غير المباشرة لا تُدّعى بلا نموذج مُتحقق منه",
                     "الأرقام الحكومية الفعلية غير متاحة"],
            "gaps_en": ["Sector impacts need licensed sector data not in the snapshot",
                        "Indirect effects are not claimed without a validated model",
                        "Actual government figures are not available"]}
def acceptance_80(data, checks=None):
    checks = checks if isinstance(checks, dict) else {}
    d, a, s = data_ledger_76(data), additions_ledger_77(data), sections_ledger_77(data)
    items = [("sections_12", s["total"] == 12), ("additions_58", a["counts"]["total"] == 58),
             ("approved_forecasts_zero", (data.get("counters") or {}).get("approved_forecasts") == 0),
             ("licensed_series_33", d["licensed_series"] == 33),
             ("difference_264_declared", d["unexplained_difference"] == 264),
             ("egyptian_monetary_zero_declared", d["egyptian_monetary_series"] == 0),
             ("update_cycle_tested", checks.get("update_cycle") is True),
             ("reports_parity_tested", checks.get("reports_parity") is True),
             ("mobile_charts_checked", checks.get("mobile_charts") is True),
             ("real_users_tested", checks.get("real_users") is True),
             ("real_device_tested", checks.get("real_device") is True),
             ("office_opened", checks.get("office_opened") is True),
             ("scheduled_update_active", checks.get("scheduled_update_active") is True),
             ("government_approval", checks.get("government_approval") is True)]
    passed = [k for k, v in items if v]; open_items = [k for k, v in items if not v]
    return {"ok": not open_items,
            "verdict": "VERIFIED WITH LIMITATIONS" if open_items else "ACCEPTED",
            "passed": passed, "open": open_items, "approved_forecasts": 0}
V75_V80 = ["documented_update_cycle_quarantine_diff_approval_rollback",
           "data_264_licence_ledger_no_invented_egyptian_values",
           "sections_additions_honest_ledger", "seven_doors_plain_terms_mobile_first",
           "executive_report_pack_all_formats", "decision_room_and_independent_acceptance"]


# V81.1 مرآة JS: سيناريو موحد، تقرير تنفيذي حقيقي 7/6، استخراج سؤال عربي
def scenario_result_81(scenario=None):
    sc = scenario if isinstance(scenario, dict) else {}
    def _num(k, d, lo=None):
        v = sc.get(k, d)
        if isinstance(v, bool) or not isinstance(v, (int, float)) \
           or not math.isfinite(v) or (lo is not None and v < lo):
            raise ValueError(f"scenario_result_81: {k} must be finite"
                             + (f" >= {lo}" if lo is not None else ""))
        return v
    _num("oilShock", 20); _num("gasShock", 40); _num("fxShock", 10)
    _num("fin", 2, 0)
    fin_month = int(_num("finMonth", 5, 1))
    delay = int(_num("delayMonths", 0, 0))
    eff = fin_month + delay
    w = whatif(sc.get("oilShock", 20), sc.get("gasShock", 40),
               sc.get("fxShock", 10),
               sc.get("fin", 2) if eff <= 6 else 0, min(6, eff),
               sc.get("costRate"))
    w["s"] = dict(oilShock=sc.get("oilShock", 20),
                  gasShock=sc.get("gasShock", 40),
                  fxShock=sc.get("fxShock", 10),
                  fin=sc.get("fin", 2), finMonth=fin_month,
                  delayMonths=delay, effectiveFinMonth=eff,
                  financingAfterHorizon=eff > 6)
    return w

def executive_sheets_81(result, snapshot="", as_of="", question=""):
    rep = executive_report_79((result or {}).get("fx"), snapshot, as_of)
    if not rep.get("ok"):
        return []
    f, sc = rep["financing"], (result or {}).get("s") or {}
    def row(k, v, u):
        return f"{k}\t{'' if v is None else round(v, 3)}\t{u}"
    head = ["metric\tvalue\tunit"]
    alt = [["finance_now", f["peak_after"], f["final_gap"]],
           ["delay_1m", f["delays"][0]["peak_after"], f["delays"][0]["final_gap"]],
           ["delay_3m", f["delays"][1]["peak_after"], f["delays"][1]["final_gap"]],
           ["no_action", f["cost_of_inaction_peak"], f["cost_of_inaction_gap"]]]
    return [
        {"name": rep["sheets"][0], "lines": head + [
            row("gap_before_financing", f["gap"], "USD_bn"),
            row("residual_gap", f["residual"], "USD_bn"),
            row("peak_before_decision", f["peak_before"], "USD_bn"),
            row("peak_after_decision", f["peak_after"], "USD_bn"),
            row("peak_improvement", f["peak_improvement"], "USD_bn"),
            row("final_gap", f["final_gap"], "USD_bn")]
            + (["question\t" + str(question)[:500].replace("\t", " ")
                .replace("\n", " ") + "\ttext"] if question else [])
            + [f"snapshot\t{snapshot}\ttext", f"as_of\t{as_of}\ttext",
            "hypothetical\ttrue\tbool", "approved_forecasts\t0\tcount"]},
        {"name": rep["sheets"][1], "lines": head + [
            row("oil_shock", sc.get("oilShock"), "percent"),
            row("gas_shock", sc.get("gasShock"), "percent"),
            row("fx_shock", sc.get("fxShock"), "percent"),
            row("financing", sc.get("fin"), "USD_bn"),
            row("financing_month", sc.get("finMonth"), "month"),
            row("delay_months", sc.get("delayMonths", 0), "month")]},
        {"name": rep["sheets"][2], "lines": head + [
            row(k, v, u) for k, v, u in rep["rows"]]},
        {"name": rep["sheets"][3], "lines":
            ["alternative\tpeak_after_usd_bn\tfinal_gap_usd_bn"] +
            [f"{a}\t{round(b,3)}\t{round(c,3)}" for a, b, c in alt]},
        {"name": rep["sheets"][4], "lines": head + [
            row(f"delay_{d['months']}m_peak_after", d["peak_after"], "USD_bn")
            for d in f["delays"]] + [
            row("cost_of_inaction_gap", f["cost_of_inaction_gap"], "USD_bn"),
            row("intervention_cost", f["intervention_cost"], "USD_bn_or_unknown")]},
        {"name": rep["sheets"][5], "lines": [
            "item\tvalue\tunit", f"snapshot\t{snapshot}\ttext",
            f"as_of\t{as_of}\ttext"]},
        {"name": rep["sheets"][6], "lines": [
            "item\tvalue\tunit", "approved_forecasts\t0\tcount",
            "government_operational_approval\tfalse\tbool",
            "parity_gate\tverifyScenarioMemo\ttext"]}]

def executive_slides_81(result, snapshot="", as_of="", question=""):
    rep = executive_report_79((result or {}).get("fx"), snapshot, as_of)
    if not rep.get("ok"):
        return []
    f, sc = rep["financing"], (result or {}).get("s") or {}
    def F(v):
        return "—" if v is None else f"{v:,.3f}"
    return [
        {"title": rep["slides"][0], "lines":
            ([f"السؤال: {str(question)[:500]}"] if question else []) + [
            f"فجوة قبل التمويل: {F(f['gap'])} مليار دولار (افتراضي)",
            f"ذروة قبل القرار: {F(f['peak_before'])} مليار دولار"]},
        {"title": rep["slides"][1], "lines": [
            "صفر توقعات معتمدة — لا اعتماد حكومي/تشغيلي"]},
        {"title": rep["slides"][2], "lines": [
            f"نفط {sc.get('oilShock')}% · غاز {sc.get('gasShock')}% · صرف {sc.get('fxShock')}%",
            f"تمويل {sc.get('fin')} مليار دولار شهر {sc.get('finMonth')} تأخير {sc.get('delayMonths', 0)}"]},
        {"title": rep["slides"][3], "lines": [
            f"الفجوة المتبقية: {F(f['residual'])} مليار دولار",
            f"ذروة بعد القرار: {F(f['peak_after'])} مليار دولار",
            f"تحسن الذروة: {F(f['peak_improvement'])} مليار دولار"]},
        {"title": rep["slides"][4], "lines": [
            f"تأخير شهر: ذروة {F(f['delays'][0]['peak_after'])}",
            f"عدم التدخل: فجوة {F(f['cost_of_inaction_gap'])}"]},
        {"title": rep["slides"][5], "lines": [
            "الاستنتاج مشروط بالافتراضات المؤكدة فقط"]}]

def parse_question_81(question):
    """استخراج افتراضات من سؤال عربي/إنجليزي للتأكيد قبل الحساب."""
    import re as _re
    raw = str(question or "")[:1000]
    t = raw.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩٫٪", "0123456789.%")).lower()
    out, conflicts, found = {}, [], {}
    def grab(key, patterns):
        vals = []
        for pat in patterns:
            for m in _re.finditer(pat, t):
                v = float(m.group(1))
                if v not in vals:
                    vals.append(v)
        if len(vals) > 1:
            conflicts.append({"key": key, "values": vals})
        if vals:
            out[key] = vals[0]
            found[key] = vals
    def pct(words):
        return [w + r"[^0-9%]{0,24}?(-?\d+(?:\.\d+)?)\s*%" for w in words] + \
               [r"(-?\d+(?:\.\d+)?)\s*%[^0-9]{0,16}?" + w for w in words]
    grab("oilShock", pct(["النفط", "oil"]))
    grab("gasShock", pct(["الغاز", "gas"]))
    grab("fxShock", pct(["الصرف", "الدولار", "fx", "exchange"]))
    grab("financing", [r"تمويل[^0-9]{0,20}?(\d+(?:\.\d+)?)\s*(?:مليار|bn|billion)",
                       r"financing[^0-9]{0,20}?(\d+(?:\.\d+)?)"])
    grab("finMonth", [r"(?:في الشهر|شهر وصول التمويل|الشهر)\s*(\d{1,2})\b",
                      r"month\s*(\d{1,2})\b"])
    grab("delayMonths", [r"(?:تأخر|تأخير|يتأخر|delay(?:ed)?(?: by)?)[^0-9]{0,20}?(\d{1,2})\s*(?:أشهر|شهر|months?)"])
    if "delayMonths" not in out and ("تأخر" in t or "تأخير" in t):
        for w, v in {"شهرين": 2, "شهر واحد": 1, "ثلاثة أشهر": 3}.items():
            if w in t:
                out["delayMonths"] = v
                found["delayMonths"] = [v]
                break
    required = ["oilShock", "gasShock", "fxShock", "financing",
                "finMonth", "delayMonths"]
    missing = [k for k in required if k not in out]
    labels_ar = {"oilShock": "صدمة النفط", "gasShock": "صدمة الغاز",
                 "fxShock": "صدمة الصرف", "financing": "التمويل",
                 "finMonth": "شهر وصول التمويل", "delayMonths": "التأخير بالأشهر"}
    labels_en = {"oilShock": "oil shock", "gasShock": "gas shock",
                 "fxShock": "FX shock", "financing": "financing",
                 "finMonth": "financing month", "delayMonths": "delay months"}
    if conflicts:
        msg_ar = "تعارض في السؤال يحتاج حسمًا قبل الحساب: " + "، ".join(
            f"{labels_ar[c['key']]}={'/'.join(str(v) for v in c['values'])}"
            for c in conflicts)
        msg_en = "Conflicting values need resolving before calculation"
    elif missing:
        msg_ar = "استُخرج ما وُجد؛ الناقص يحتاج تأكيدك: " + "، ".join(
            labels_ar[k] for k in missing)
        msg_en = ("Extracted what was found; missing needs your confirmation: "
                  + ", ".join(labels_en[k] for k in missing))
    else:
        msg_ar = "استُخرجت كل الافتراضات — راجعها وأكّد قبل الحساب"
        msg_en = "All assumptions extracted — review and confirm before calculating"
    return {"question": raw, "extracted": out, "found": found,
            "conflicts": conflicts, "missing": missing,
            "labels_ar": labels_ar, "labels_en": labels_en,
            "message_ar": msg_ar, "message_en": msg_en,
            "needs_confirmation": True, "ok": not conflicts}

# V81.3 سؤال موحّد مع بصمة السيناريو (مرآة JS): لا سؤال قديم فوق حسابات جديدة
def scenario_question_812(scenario=None, lang="ar"):
    sc = scenario if isinstance(scenario, dict) else {}
    delay = sc.get("delayMonths", 0) or 0
    v = lambda k: "—" if sc.get(k) is None else sc.get(k)
    if lang == "en":
        return (f"What if oil rises {v('oilShock')}%, gas {v('gasShock')}%, "
                f"FX {v('fxShock')}%, and ${v('fin')}bn financing arrives "
                f"in month {v('finMonth')}"
                + (f" with {delay} extra delay month(s)" if delay else "") + "?")
    return (f"ماذا يحدث إذا ارتفع النفط {v('oilShock')}% والغاز "
            f"{v('gasShock')}% والصرف {v('fxShock')}% ووصل تمويل "
            f"{v('fin')} مليار دولار في الشهر {v('finMonth')}"
            + (f" مع تأخير إضافي {delay} شهر" if delay else "") + "؟")

def question_for_state_812(state=None, lang="ar"):
    st = state if isinstance(state, dict) else {}
    sc = st.get("scenario") or {}
    fp = st.get("decisionQuestionScenario")
    q = st.get("decisionQuestion")
    keys = ("oilShock", "gasShock", "fxShock", "fin", "finMonth", "delayMonths")
    same = isinstance(fp, dict) and all(
        float(fp.get(k) or 0) == float(sc.get(k) or 0) for k in keys)
    if same and isinstance(q, str) and q.strip():
        # canonical generated question follows display language;
        # a hand-written question stays literal (JS mirror)
        if q in (scenario_question_812(fp, "ar"),
                 scenario_question_812(fp, "en")):
            return scenario_question_812(sc, lang)
        return q
    return scenario_question_812(sc, lang)


def forecast_board_812(data):
    """V81.3 لوحة تقديرات بحثية موحدة (مرآة JS): نموذج ودقة ونطاق
    وتاريخ إصدار وسبب عدم اعتماد؛ ذهب مباشر ودولار/جنيه امتناع
    من البيانات لا ثابت — إن دخلت سلسلة مباشرة مرخصة تُحسب،
    والمشتقة/السنوي البديل لا تُقدَّم كسعر مباشر/يومي."""
    data = data if isinstance(data, dict) else {}
    series = data.get("series") if isinstance(data.get("series"), dict) else {}
    all_series = [x for x in series.values()
                  if isinstance(x, dict)
                  and isinstance(x.get("series_id"), str)
                  and "derived" not in x["series_id"]]
    as_of = data.get("as_of") if _valid_date(data.get("as_of")) else None

    def find(frag):
        exact = [x for x in all_series if x["series_id"] == frag
                 or f"__series_{frag}__" in x["series_id"]]
        if len(exact) == 1:
            return exact[0], False
        if len(exact) > 1:
            return None, True
        part = [x for x in all_series if frag in x["series_id"]]
        if len(part) == 1:
            return part[0], False
        return None, len(part) > 1

    def abstain(rid, ar, en, rar, ren):
        return {"id": rid, "label_ar": ar, "label_en": en, "ok": False,
                "abstained": True, "estimate": None,
                "reason_ar": rar, "reason_en": ren}

    def row_from(sr, rid, ar, en):
        if not as_of:
            return abstain(
                rid, ar, en,
                "تاريخ إصدار اللقطة مفقود أو غير صالح — امتناع حتى لا تُستخدم قيم متاحة مستقبلًا",
                "Snapshot issue date missing/invalid — abstaining rather than using future-available values")
        r = nowcast(sr.get("history") or [], as_of=as_of)
        if not r.get("ok"):
            return abstain(
                sr.get("series_id"), ar, en,
                "نقاط مؤرخة بالإتاحة غير كافية (الحد الأدنى 13) — امتناع بلا تقدير",
                "Insufficient availability-dated points (minimum 13) — abstaining, no estimate")
        return {"id": sr.get("series_id"), "label_ar": ar, "label_en": en,
                "unit": sr.get("unit"), "source": sr.get("source"),
                "licence": sr.get("licence"), "ok": True,
                "abstained": False,
                "last_period": r.get("last_period"),
                "last_value": r.get("last_value"),
                "last_available": r.get("last_available"),
                "next_period": r.get("next_period"),
                "next_period_started": bool(
                    r.get("next_period") and as_of >= r["next_period"]),
                "estimate": r.get("estimate"), "lo": r.get("lo"),
                "hi": r.get("hi"), "backtest_mae": r.get("backtest_mae"),
                "backtest_n": r.get("backtest_n", 0),
                "method_ar": "آخر قيمة متاحة + وسيط آخر 12 تغيرًا",
                "method_en": "Last available value + median of last 12 changes",
                "interval_ar": "نطاق وصفي غير معاير (المئوي 80 لأخطاء خطوة واحدة)",
                "interval_en": "Descriptive uncalibrated interval (80th pct of one-step errors)",
                "status_ar": "بحثي غير معتمد",
                "status_en": "Research, not approved",
                "reason_ar": "لا تفوق عام مثبت على آخر قيمة، والنطاق غير معاير",
                "reason_en": "No proven general superiority over last value; interval uncalibrated"}

    def row(frag, ar, en):
        sr, ambiguous = find(frag)
        if ambiguous:
            return abstain(frag, ar, en,
                           "أكثر من سلسلة تطابق الاسم — امتناع بدل اختيار صامت",
                           "Multiple series match the name — abstaining instead of silently picking one")
        if not sr:
            return abstain(frag, ar, en,
                           "السلسلة غير موجودة في اللقطة المرخصة",
                           "Series absent from the licensed snapshot")
        return row_from(sr, frag, ar, en)

    gold_c = [x for x in all_series
              if "gold" in x["series_id"]
              and not re.search(r"ratio|reserves|incl_gold|derived",
                                x["series_id"])
              and ("oz" in str(x.get("unit") or "")
                   or re.search(r"gold_(usd|price|direct)", x["series_id"])
                   or x["series_id"] == "gold_direct")]
    if len(gold_c) == 1:
        gold_row = row_from(gold_c[0], "gold_direct",
                            "الذهب المباشر", "Direct gold")
    else:
        gold_row = abstain(
            "gold_direct", "الذهب المباشر", "Direct gold",
            "أكثر من سلسلة ذهب مباشرة محتملة — امتناع بدل اختيار صامت"
            if len(gold_c) > 1 else
            "لا سلسلة ذهب مباشرة مرخصة في اللقطة — النسبة المشتقة ليست سعر ذهب",
            "Multiple possible direct-gold series — abstaining instead of silently picking one"
            if len(gold_c) > 1 else
            "No licensed direct gold series in snapshot — derived ratio is not a gold price")
    usd_c = [x for x in all_series if "usd_egp" in x["series_id"]
             and "annual" not in x["series_id"]]
    usd_annual = any("usd_egp" in x["series_id"]
                     and "annual" in x["series_id"] for x in all_series)
    if len(usd_c) == 1:
        usd_row = row_from(usd_c[0], "usd_egp",
                           "الدولار مقابل الجنيه", "USD/EGP")
    else:
        usd_row = abstain(
            "usd_egp", "الدولار مقابل الجنيه", "USD/EGP",
            "أكثر من سلسلة دولار/جنيه محتملة — امتناع بدل اختيار صامت"
            if len(usd_c) > 1 else
            "الموجود سنوي بديل موسوم فقط، لا يحل محل اليومي/المحلي — امتناع"
            if usd_annual else
            "لا سلسلة دولار/جنيه مرخصة معرّفة (يومي/محلي) في اللقطة",
            "Multiple possible USD/EGP series — abstaining instead of silently picking one"
            if len(usd_c) > 1 else
            "Only a labelled annual substitute exists; it does not replace daily/local — abstaining"
            if usd_annual else
            "No licensed defined USD/EGP (daily/local) series in snapshot")
    return {"ok": True, "approved_forecasts": 0, "issued_at": as_of,
            "snapshot": data.get("snapshot_id"),
            "rows": [row("dubai_usd_bbl", "نفط دبي", "Dubai oil"),
                     row("lng_japan_usd_mmbtu", "غاز مسال اليابان",
                         "Japan LNG"),
                     gold_row, usd_row]}


# V82-V87 strategic refocus mirror: four markets, honest states.
def market_board_82(core, data):
    """core=forecast-core.json dict, data=data.json dict. USD/EGP monthly IMF; daily blocked.
    V87.1: البطاقات من محرك V84 نفسه (نقطة/حالة/MAE حقيقية، مرآة JS)
    لا حالة مؤقتة نصية."""
    cards = []
    for mid, ar, en in [("brent", "البترول (برنت)", "Oil (Brent)"),
                        ("gold", "الذهب العالمي", "Gold (global)"),
                        ("lng_japan", "الغاز المسال (اليابان)", "LNG (Japan)"),
                        ("usd_egp_monthly", "الدولار مقابل الجنيه — شهري IMF",
                         "USD/EGP — monthly IMF")]:
        e = market_engine_84(core, data, mid)
        if e.get("ok"):
            cards.append({"id": mid, "label_ar": ar, "label_en": en,
                          "last_value": e["last_value"],
                          "last_period": e["last_period"],
                          "last_available": e["last_available"],
                          "unit": e["unit"], "next": e["horizons"][0],
                          "state": e["horizons"][0]["state"],
                          "source": e["source"], "licence": e["licence"]})
        else:
            cards.append({"id": mid, "label_ar": ar, "label_en": en,
                          "last_value": None, "next": None,
                          "state": "insufficient"})
    return {"cards": cards, "approved_forecasts": 0,
            "slogan_ar": "نتوقّع التغيّر، نقيس الأثر، وندعم القرار"}


def acceptance_87(core, data):
    board = market_board_82(core, data)
    passed = []
    if len(board["cards"]) == 4 and all(
            c["last_value"] is not None for c in board["cards"]):
        passed.append("four_market_cards")
    if all(c["last_value"] is not None for c in board["cards"][:3]):
        passed.append("oil_gold_gas_direct_licensed")
    if board["cards"][3]["last_value"] is not None:
        passed.append("usd_egp_monthly_licensed_daily_blocked")
    return {"verdict": "VERIFIED WITH LIMITATIONS", "passed": passed,
            "open": ["scheduled_update_active", "real_users_tested",
                     "real_device_tested", "independent_security_review",
                     "government_approval"],
            "approved_forecasts": 0}


# ===== V87.1 مرآة Python لمحركات V83-V86 (كانت اللوحة فقط بلا نقطة/دقة) =====
_CORE83_META = {
    "brent": ("البترول — برنت", "Oil — Brent", "$/bbl"),
    "wti": ("البترول — WTI", "Oil — WTI", "$/bbl"),
    "gold": ("الذهب العالمي", "Gold (global)", "$/troy oz"),
    "henryhub": ("الغاز — Henry Hub (أمريكا)", "Gas — Henry Hub (US)", "$/mmbtu"),
    "europe_gas": ("الغاز — أوروبا", "Gas — Europe", "$/mmbtu"),
    "usd_egp_monthly": ("الدولار مقابل الجنيه — متوسط شهري رسمي (IMF)",
                        "USD/EGP — official monthly average (IMF)", "EGP/USD"),
    "gold_gram24_theoretical": ("جرام الذهب 24 — نظري محسوب (ليس سعر صاغة)",
                                "Gold gram 24k — theoretical", "EGP/gram"),
    "gold_gram21_theoretical": ("جرام الذهب 21 — نظري محسوب (ليس سعر صاغة)",
                                "Gold gram 21k — theoretical", "EGP/gram"),
    "gold_gram18_theoretical": ("جرام الذهب 18 — نظري محسوب (ليس سعر صاغة)",
                                "Gold gram 18k — theoretical", "EGP/gram"),
    "egypt_cpi_yoy_monthly": ("التضخم المصري شهريًا سنويًا (IMF)",
                              "Egypt CPI inflation y/y monthly (IMF)", "%/y"),
    "egypt_reserves_ex_gold_monthly": ("احتياطي مصر بلا ذهب شهري (IMF، ليس NIR)",
                                       "Egypt reserves ex-gold monthly (IMF, not NIR)", "USD"),
    "egypt_policy_rate_related_monthly": ("سعر السياسة المرتبط شهري (IMF، قديم حتى 2025-08)",
                                          "Policy-related rate monthly (IMF, stale to 2025-08)", "%/yr"),
    "egypt_tbill_yield_monthly": ("عائد أذون الخزانة شهري (IMF، قديم حتى 2025-08)",
                                  "T-bill yield monthly (IMF, stale to 2025-08)", "%/yr"),
}

def _core_series_83(core, data, sid):
    if sid in _CORE83_META:
        s = (core or {}).get("series", {}).get(sid)
        if s and s.get("history"):
            ar, en, unit = _CORE83_META[sid]
            return dict(series_id=sid, label_ar=ar, label_en=en, unit=unit,
                        history=s["history"],
                        source=s.get("source") or (core or {}).get("source"),
                        licence=s.get("licence") or (core or {}).get("licence"),
                        frequency=s.get("frequency", "monthly"))
        return None
    if sid in ("dubai", "lng_japan"):
        frag = ("series_dubai_usd_bbl" if sid == "dubai"
                else "series_lng_japan_usd_mmbtu")
        for s in (data or {}).get("series", {}).values():
            if frag in s.get("series_id", ""):
                return dict(
                    series_id=sid,
                    label_ar="البترول — دبي" if sid == "dubai" else "الغاز المسال — اليابان (JKM تقريبي)",
                    label_en="Oil — Dubai" if sid == "dubai" else "LNG — Japan",
                    unit=s.get("unit"), history=s.get("history"),
                    source=s.get("source"), licence=s.get("licence"),
                    frequency="monthly")
    return None


def _last_hist_881(core, sid):
    h = ((core or {}).get("series", {}).get(sid) or {}).get("history") or []
    return h[-1] if h else None

def _gram_note_881(core):
    g = [_last_hist_881(core, f"gold_gram{k}_theoretical") for k in (24, 21, 18)]
    if not all(g):
        return "جرام نظري: بيانات forecast-core غير متاحة هنا — امتناع بلا رقم؛ العلاوة محجوبة."
    return (f"جرام نظري محسوب حتى {g[0][0]} (24={g[0][1]:.2f}، "
            f"21={g[1][1]:.2f}، 18={g[2][1]:.2f}) — ليس سعر صاغة؛ العلاوة مجهولة/محجوبة.")

def _usd_note_881(core):
    u = _last_hist_881(core, "usd_egp_monthly")
    if not u:
        return "شهري IMF غير متاح هنا — امتناع؛ اليومي CBE محجوب بلا ترخيص مفتوح."
    return (f"شهري IMF بشروطه الإحصائية حتى {u[0]}={u[1]} + سنوي WDI CC BY 4.0؛ "
            "اليومي CBE محجوب بلا ترخيص مفتوح.")

def data_base_83(core, data):
    """V88 مسار A (مرآة JS): دولار شهري IMF + سنوي WDI، جرام نظري
    24/21/18 بعلاوة محجوبة، نقدي IMF جزئي القدم، غاز مصر محجوب."""
    return dict(as_of=(data or {}).get("as_of"), markets=[
        dict(id="oil", series=["brent", "wti", "dubai"], status="licensed_direct"),
        dict(id="gold", series=["gold", "gold_gram24_theoretical",
                                "gold_gram21_theoretical",
                                "gold_gram18_theoretical"],
             status="licensed_direct_global",
             local_ar=_gram_note_881(core)),
        dict(id="gas", series=["lng_japan", "henryhub", "europe_gas"],
             status="licensed_direct_by_market",
             egypt_ar="تكلفة الغاز المستورد لمصر محجوبة: لا سلسلة مرخصة (نقاط Kpler/Platts بلا ترخيص)؛ LNG اليابان وكيل موسوم لا تكلفة مصر."),
        dict(id="usd_egp", series=["usd_egp_monthly", "usd_egp_annual"],
             status="licensed_monthly_imf_annual_wdi_daily_blocked",
             reason_ar=_usd_note_881(core)),
        dict(id="egypt_monetary",
             series=["egypt_cpi_yoy_monthly", "egypt_reserves_ex_gold_monthly",
                     "egypt_policy_rate_related_monthly",
                     "egypt_tbill_yield_monthly"],
             status="licensed_monthly_imf_partly_stale",
             reason_ar="تضخم/احتياطي بلا ذهب حتى 2026-10؛ سعر سياسة/أذون قديمان حتى 2025-08.")],
        approved_forecasts=0)

def _metrics_84(oos, model):
    rows = [r for r in (oos or []) if r.get("preds", {}).get(model) is not None]
    if len(rows) < 3:
        return None
    errs = [abs(r["preds"][model] - r["actual"]) for r in rows]
    mae = sum(errs) / len(errs)
    rmse = math.sqrt(sum((r["preds"][model] - r["actual"]) ** 2 for r in rows) / len(rows))
    smape = sum(2 * abs(r["preds"][model] - r["actual"]) /
                (abs(r["actual"]) + abs(r["preds"][model]) or 1) for r in rows) / len(rows) * 100
    m0 = [abs(r["preds"]["M0_last_value"] - r["actual"]) for r in rows]
    m0mae = sum(m0) / len(m0)
    q80 = _conformal_q(errs, 0.8)
    return dict(n=len(rows), mae=mae, rmse=rmse, smape=smape,
                rel_mae=mae / m0mae if m0mae else None, q80=q80,
                coverage80=sum(1 for e in errs if e <= q80) / len(errs))

_ENGINE_CACHE_84 = {}

def _dedupe_hist_901(history, issue):
    """V90.1 A1/A6 parity: one vintage per period — latest available
    on/before issue only; future-availability rows never enter."""
    by = {}
    for x in history or []:
        if not (isinstance(x, (list, tuple)) and len(x) > 2
                and _valid_date(x[0])
                and isinstance(x[1], (int, float))
                and not isinstance(x[1], bool) and math.isfinite(x[1])
                and _valid_date(x[2])):
            continue
        if issue and x[2] > issue:
            continue
        if x[0] not in by or x[2] > by[x[0]][2]:
            by[x[0]] = list(x)
    return [by[k] for k in sorted(by)]


_MODEL_LABELS_90 = {
    "M0_last_value": ("آخر قيمة (خط أساس)", "Last value (baseline)"),
    "Drift": ("انجراف", "Drift"),
    "MA3": ("متوسط متحرك 3", "Moving average 3"),
    "Holt_damped": ("Holt مخمد", "Damped Holt"),
    "ETS_ANN": ("ETS(A,N,N) تنعيم أسي", "ETS(A,N,N) exponential smoothing"),
    "Theta": ("Theta", "Theta"),
    "SeasonalNaive": ("ساذج موسمي", "Seasonal naive"),
    "Ridge_lag3": ("Ridge ثلاث إبطاءات فروق", "Ridge lag-3 differences"),
    "AR2_OLS": ("AR(2) OLS مستويات", "AR(2) OLS levels"),
    "ARMA11_approx_OLS": ("تقريب ARMA(1,1) OLS — ليس SARIMA",
                          "ARMA(1,1) OLS approximation — not SARIMA"),
    "GBT_stumps": ("أشجار معززة بالتدرج (جذوع محلية) — ليست XGBoost",
                   "Gradient-boosted stumps (local) — not XGBoost"),
}


def model_label_90(model_id, lang="ar"):
    """V90.1 B3 parity: displayed model name (raw id stays in data)."""
    pair = _MODEL_LABELS_90.get(model_id)
    if pair:
        return pair[1] if lang == "en" else pair[0]
    return str(model_id) if model_id else "—"


def market_engine_84(core, data, sid):
    """V84 محرك سوق واحد (مرآة JS): 11 نموذجًا، آفاق 1/3/6/12، بوابة
    ثبات 2.5×MAE، نقطة بحالتها ونطاق من أخطاء النقطة المعروضة.
    كاش ببصمة محتوى السلسلة+تاريخ اللقطة (لا التاريخ وحده)."""
    s = _core_series_83(core, data, sid)
    _ck = None
    if s and s.get("history"):
        _ck = (sid, (data or {}).get("as_of"),
               hash(json.dumps(s["history"])))
        if _ck in _ENGINE_CACHE_84:
            return json.loads(json.dumps(_ENGINE_CACHE_84[_ck]))
    if not s or not s.get("history") or len(s["history"]) < 60:
        return dict(id=sid, ok=False, state="insufficient", approved_forecasts=0,
                    reason_ar="بيانات غير كافية أو محجوبة الترخيص — امتناع بلا رقم.")
    _dates = [d for d in ((data or {}).get("as_of"),
                          (core or {}).get("as_of")) if _valid_date(d)]
    as_of = min(_dates) if _dates else None
    # V88.1: لا قيمة متاحة بعد تاريخ الإصدار تدخل آخر قيمة/التدريب/النقطة
    hist = _dedupe_hist_901(s["history"], as_of)
    if len(hist) < 60:
        return dict(id=sid, ok=False, state="insufficient",
                    approved_forecasts=0,
                    reason_ar="نقاط متاحة بتاريخ الإصدار غير كافية — امتناع بلا رقم.")
    bt = ml_backtest_horizons(hist, min_train=60, as_of=as_of)
    vals = [x[1] for x in hist]
    last = hist[-1]
    models = forecast_models()
    horizons = []
    for hz in bt["horizons"]:
        ranked = [m for m in hz["models"] if m.get("mae") is not None]
        best = ranked[0] if ranked else None
        m0 = next((m for m in ranked if m["model"] == "M0_last_value"), None)
        def future(model):
            try:
                pred = models[model](vals, hz["horizon"],
                                     dict(seasonal_period=12))[0]
                return pred if _finite_any(pred) else None
            except Exception:
                return None
        best_pred = future(best["model"]) if best else None
        unstable = bool(best_pred is not None and best and best["mae"] > 0
                        and abs(best_pred - last[1]) > 2.5 * best["mae"])
        point_model = "M0_last_value" if unstable else (best["model"] if best else None)
        met = _metrics_84(hz.get("oos"), point_model) if point_model else None
        point = last[1] if unstable else best_pred
        state = ("insufficient" if not best else
                 "reference" if best["model"] == "M0_last_value" or unstable
                 else "research")
        horizons.append(dict(
            horizon_months=hz["horizon"],
            target_period=_add_periods(last[0], hz["horizon"], 1),
            n=hz["n"], best_model=best["model"] if best else None,
            best_mae=best["mae"] if best else None,
            m0_mae=m0["mae"] if m0 else None,
            dir_acc=best.get("dir_acc") if best else None,
            metrics=met, point_model=point_model,
            rejected_model=best["model"] if unstable else None,
            point=point, raw_point=best_pred, unstable=unstable,
            reference_point=last[1],
            lo=point - met["q80"] if point is not None and met else None,
            hi=point + met["q80"] if point is not None and met else None,
            state=state,
            ranking=[dict(model=m["model"], mae=m["mae"], rmse=m["rmse"],
                          dir_acc=m.get("dir_acc"), n=m["n"])
                     for m in ranked[:5]]))
    out = dict(id=sid, ok=True, label_ar=s["label_ar"], label_en=s["label_en"],
               unit=s["unit"], source=s["source"], licence=s["licence"],
               last_value=last[1], last_period=last[0],
               last_available=last[2], history_points=len(hist),
               issue_date=as_of, horizons=horizons, approved_forecasts=0)
    if _ck:
        _ENGINE_CACHE_84[_ck] = json.loads(json.dumps(out))
    return out

_HYBRID_CACHE_85 = {}

def hybrid_markets_85(core, data):
    """V85 هجين الأسواق (مرآة JS): أوزان ماضٍ مؤهل فقط، اعتماد مجمد.
    V88: كاش ببصمة محتوى السلاسل كمرآة JS."""
    _ids = ("brent", "gold", "lng_japan", "henryhub", "usd_egp_monthly")
    _ck = ((data or {}).get("as_of"),
           tuple(hash(json.dumps((_core_series_83(core, data, i) or {})
                                 .get("history"))) for i in _ids))
    if _ck in _HYBRID_CACHE_85:
        return json.loads(json.dumps(_HYBRID_CACHE_85[_ck]))
    out = _hybrid_markets_85_raw(core, data)
    _HYBRID_CACHE_85[_ck] = json.loads(json.dumps(out))
    return out

def _hybrid_markets_85_raw(core, data):
    markets = []
    for sid in ("brent", "gold", "lng_japan", "henryhub", "usd_egp_monthly"):
        s = _core_series_83(core, data, sid)
        if not s:
            markets.append(dict(id=sid, ok=False, state="insufficient"))
            continue
        bt = ml_backtest_horizons(s["history"], min_train=60,
                                  as_of=min([d for d in ((data or {}).get("as_of"), (core or {}).get("as_of")) if _valid_date(d)], default=None))
        hy = hybrid_lab_74(bt)
        eng = market_engine_84(core, data, sid)
        beats_all = all(h["best_mae"] is not None and h["m0_mae"] is not None
                        and h["best_mae"] < h["m0_mae"] for h in eng["horizons"])
        markets.append(dict(id=sid, ok=True, label_ar=s["label_ar"], hybrid=hy,
                            beats_m0_all_horizons=beats_all,
                            horizons=[dict(horizon_months=h["horizon_months"],
                                           best_model=h["best_model"],
                                           best_mae=h["best_mae"],
                                           m0_mae=h["m0_mae"], state=h["state"])
                                      for h in eng["horizons"]]))
    return dict(markets=markets, criteria=adoption_criteria_74(),
                verdict="frozen_not_approved", approved_forecasts=0,
                replicated_markets=sum(1 for m in markets
                                       if m.get("ok") and m["beats_m0_all_horizons"]))

def forecast_registry_86(core, data, issued=()):
    """V86 سجل توقعات (مرآة JS): بلا تكرار، نسخ مستقلة، لا حفظ تلقائي."""
    board = market_board_82(core, data)
    entries = []
    for c in board["cards"]:
        nxt = c.get("next")
        if not nxt or nxt.get("point") is None:
            continue
        entries.append(dict(
            market=c["id"], issued_at=(data or {}).get("as_of"),
            target_period=nxt["target_period"],
            horizon_months=nxt["horizon_months"], model=nxt["best_model"],
            point_model=nxt.get("point_model"), rejected_model=nxt.get("rejected_model"),
            raw_point=nxt.get("raw_point"), origin_period=c.get("last_period"),
            origin_available=c.get("last_available"), point=nxt["point"],
            lo=nxt["lo"], hi=nxt["hi"], state=c["state"], actual=None,
            error=None, status="awaiting_actual"))
    seen, out = set(), []
    for e in list(issued or ()) + entries:
        if not isinstance(e, dict) or not isinstance(e.get("market"), str) \
           or not _valid_date(e.get("target_period")) \
           or isinstance(e.get("point"), bool) \
           or not isinstance(e.get("point"), (int, float)) \
           or not math.isfinite(e["point"]) or abs(e["point"]) > 1e5:
            continue  # V88.1: سجل لا يقبل قمامة مُدخلة
        key = (e.get("market"), e.get("target_period"),
               e.get("horizon_months"), e.get("issued_at", e.get("issuedAt")))
        if key in seen:
            continue
        seen.add(key)
        out.append(json.loads(json.dumps(e)))
    return dict(entries=out, immutable=True, persisted=False,
                approved_forecasts=0)



# ===== V88 (مسار B) منافسة النماذج المتبقية — تقريبات موسومة + مقاييس =====
# صدق التسمية: ما هنا تنفيذ stdlib حتمي (مرآة JS) — غابة عشوائية وGBDT
# وVAR/ARDL OLS وGARCH QMLE خوارزميات حقيقية بتنفيذ محلي، لكنها ليست
# مكتبات sklearn/XGBoost/LightGBM/CatBoost/arch؛ وتقريب SARIMA/SARIMAX
# بطريقة Hannan-Rissanen ليس SARIMA. المكتبات الحقيقية تُشغّل منفصلة في
# python/run_trackb_competition.py عند توفرها وتُسجّل نتائجها بملف نتائج
# مستقل؛ لا يُدّعى هنا أنها ركضت. إعادة ملاءمة النماذج الجديدة كل 6 أصول
# (معلنة)، والحالة تُحدّث عند كل أصل. صفر توقعات معتمدة، الاعتماد مجمد.
_TB_SEED = 20261223

def _tb_sum(vals):
    # جمع ساذج بترتيب الإدخال لمطابقة JS reduce بتًا ببت (sum المدمجة
    # في Python 3.12 معوّضة Neumaier وتختلف بآخر بت عن المتصفح)
    total = 0
    for v in vals:
        total += v
    return total

def _tb_rng(seed=_TB_SEED):
    s = [seed & 0xFFFFFFFF]
    def nxt():
        s[0] = (1664525 * s[0] + 1013904223) & 0xFFFFFFFF
        return s[0] / 4294967296
    return nxt

def _tb_features(w):
    n = len(w)
    d = lambda k: w[n-k] - w[n-k-1]
    d12 = [d(k) for k in range(1, 13)]
    mean12 = _tb_sum(w[n-1-i] for i in range(12)) / 12
    md12 = _tb_sum(d12) / 12
    sd = math.sqrt(_tb_sum((v-md12)*(v-md12) for v in d12) / 12)
    return [d(1), d(2), d(3), d(6), d(12), _tb_sum(d12[:3])/3, md12,
            w[n-1]-mean12, sd]

def _tb_train_rows(hist, max_rows=80):
    start = max(14, len(hist)-max_rows)
    X = [_tb_features(hist[:i]) for i in range(start, len(hist))]
    y = [hist[i]-hist[i-1] for i in range(start, len(hist))]
    return X, y

def _tb_bin(X):
    """بنات histogram حتمية: عتبات كمّيات 1/8..7/8 من عينة التدريب كاملة
    (معلن؛ ليست انقسامات دقيقة كالمكتبات). مرآة JS مطابقة."""
    thr = []
    for f in range(len(X[0])):
        col = sorted(x[f] for x in X)
        vals = []
        for q in range(1, 8):
            v = col[min(len(col)-1, int(q*len(col)/8))]
            if v not in vals:
                vals.append(v)
        thr.append(vals)
    Xb = []
    for x in X:
        row = []
        for f in range(len(X[0])):
            k = 0
            while k < len(thr[f]) and x[f] > thr[f][k]:
                k += 1
            row.append(k)
        Xb.append(row)
    return Xb, thr

def _tb_best_split(Xb, thr, y, idx, feats, min_leaf, lam):
    """أفضل انقسام بمكسب SSE وقيمة ورقة منكمشة sum/(n+lam) عبر histogram.
    يعيد (gain, f, k) حيث اليسار bin<=k، أو None. تعادل بأول مرشح."""
    n = len(idx)
    tot = 0.0
    for i in idx:
        tot += y[i]
    base = tot*tot/(n+lam)
    best = None
    best_gain = None
    for f in feats:
        nb = len(thr[f])+1
        sums = [0.0]*nb; counts = [0]*nb
        for i in idx:
            bb = Xb[i][f]
            sums[bb] += y[i]; counts[bb] += 1
        sl = 0.0; nl = 0
        for k in range(nb-1):
            sl += sums[k]; nl += counts[k]
            nr = n-nl
            if nl < min_leaf or nr < min_leaf:
                continue
            sr = tot-sl
            gain = sl*sl/(nl+lam)+sr*sr/(nr+lam)-base
            if best_gain is None or gain > best_gain+1e-15:
                best_gain = gain; best = (gain, f, k)
    return best

def _tb_tree(Xb, thr, y, idx, depth, max_depth, min_leaf, mtry, rng, lam):
    val = _tb_sum(y[i] for i in idx)/(len(idx)+lam)
    node = dict(v=val)
    if depth >= max_depth or len(idx) < 2*min_leaf:
        return node
    feats = list(range(len(Xb[0])))
    if mtry and mtry < len(feats):
        for i in range(len(feats)-1, 0, -1):
            j = int(rng()*(i+1))
            feats[i], feats[j] = feats[j], feats[i]
        feats = sorted(feats[:mtry])
    sp = _tb_best_split(Xb, thr, y, idx, feats, min_leaf, lam)
    if not sp or sp[0] <= 1e-15:
        return node
    _, f, k = sp
    left = [i for i in idx if Xb[i][f] <= k]
    right = [i for i in idx if Xb[i][f] > k]
    node.update(f=f, t=thr[f][k],
                l=_tb_tree(Xb, thr, y, left, depth+1, max_depth, min_leaf,
                           mtry, rng, lam),
                r=_tb_tree(Xb, thr, y, right, depth+1, max_depth, min_leaf,
                           mtry, rng, lam))
    return node

def _tb_tree_pred(node, x):
    while "f" in node:
        node = node["l"] if x[node["f"]] <= node["t"] else node["r"]
    return node["v"]

def _tb_ridge(X, y, lam=1.0):
    m = len(X[0])
    A = [[0.0]*m for _ in range(m)]; b = [0.0]*m
    for x, yi in zip(X, y):
        for a in range(m):
            b[a] += x[a]*yi
            for c in range(m):
                A[a][c] += x[a]*x[c]
    for a in range(1, m):
        A[a][a] += lam
    return _solve(A, b)

def _tb_exog_std(exog):
    out = []
    for s in exog or []:
        d = [s[i]-s[i-1] for i in range(1, len(s))]
        mu = _tb_sum(d)/len(d) if d else 0.0
        sd = math.sqrt(_tb_sum((v-mu)*(v-mu) for v in d)/len(d)) if d else 0.0
        out.append(sd if sd > 1e-12 else 1.0)
    return out

def _tb_diff_rows(hist, exog, stds, seasonal=True, ar_lags=(1,), exog_lags=(1,)):
    """صفوف فروق: [1, d lags, d12?, dx lags موحدة] -> d_t عند t."""
    d = [None]+[hist[i]-hist[i-1] for i in range(1, len(hist))]
    dx = []
    for j, s in enumerate(exog or []):
        dx.append([None]+[(s[i]-s[i-1])/stds[j] for i in range(1, len(s))])
    need = max(list(ar_lags)+([12] if seasonal else [])+
               (list(exog_lags) if dx else [0]))+1
    X, y, ts = [], [], []
    for t in range(need, len(hist)):
        row = [1.0]+[d[t-k] for k in ar_lags]
        if seasonal:
            row.append(d[t-12])
        for j in range(len(dx)):
            row += [dx[j][t-k] for k in exog_lags]
        if any(v is None or not math.isfinite(v) for v in row+[d[t]]):
            continue
        X.append(row); y.append(d[t]); ts.append(t)
    return X, y, ts, d, dx

def _tb_fit_linear_diff(hist, exog, kind):
    """SARIMA/SARIMAX تقريب HR أو ARDL فروق OLS. يعيد متنبئًا أو (None,سبب)."""
    if len(hist) < 40:
        return None, f"{kind}_needs_at_least_40_points_got_{len(hist)}"
    if kind in ("sarimax_approx", "ardl") and not exog:
        return None, f"{kind}_needs_exogenous_series_none_available"
    use_exog = exog if kind in ("sarimax_approx", "ardl") else []
    stds = _tb_exog_std(use_exog) if use_exog else []
    if kind == "ardl":
        X, y, ts, d, dx = _tb_diff_rows(hist, use_exog, stds,
                                        ar_lags=(1, 2), exog_lags=(1,))
        c = _tb_ridge(X, y, lam=1.0) if len(X) >= 30 else None
        if not c:
            return None, "ardl_singular_or_insufficient_rows"
        def predict(h, horizon, ctx=None):
            ex = (ctx or {}).get("exog") or []
            dd = [h[i]-h[i-1] for i in range(1, len(h))]
            last_dx = [((s[-1]-s[-2])/stds[j] if len(s) >= 2 else 0.0)
                       for j, s in enumerate(ex[:len(stds)])]
            last_dx += [0.0]*(len(stds)-len(last_dx))
            level = h[-1]
            for step in range(horizon):
                row = [1.0, dd[-1], dd[-2], dd[-12]] + \
                      (last_dx if step == 0 else [0.0]*len(stds))
                dn = _tb_sum(a*b for a, b in zip(row, c))
                if not math.isfinite(dn) or abs(dn) > 1e15:
                    return None
                level += dn; dd.append(dn)
            return level
        return predict, None
    # Hannan-Rissanen: مرحلة1 AR(4)+موسمي، مرحلة2 phi+Phi+theta(+exog)
    X1, y1, ts1, d, dx = _tb_diff_rows(hist, [], [], ar_lags=(1, 2, 3, 4))
    c1 = _tb_ridge(X1, y1, lam=1.0) if len(X1) >= 30 else None
    if not c1:
        return None, "sarima_approx_stage1_singular"
    e = {}
    for row, yi, t in zip(X1, y1, ts1):
        e[t] = yi-_tb_sum(a*b for a, b in zip(row, c1))
    X, y, ts, d, dx = _tb_diff_rows(hist, use_exog, stds, ar_lags=(1,),
                                    exog_lags=(1,))
    X2, y2 = [], []
    for row, yi, t in zip(X, y, ts):
        if t-1 in e:
            X2.append(row[:3]+[e[t-1]]+row[3:]); y2.append(yi)
    c = _tb_ridge(X2, y2, lam=1.0) if len(X2) >= 30 else None
    if not c:
        return None, "sarima_approx_stage2_singular"
    def predict(h, horizon, ctx=None):
        ex = (ctx or {}).get("exog") or []
        dd = [h[i]-h[i-1] for i in range(1, len(h))]
        # بقية آخر خطوة بمعاملات المرحلة2 على آخر فروق معروفة (e السابق=0
        # تقريب معلن عند تحديث الحالة بين إعادة الملاءمة)
        last_dx = [((s[-1]-s[-2])/stds[j] if len(s) >= 2 else 0.0)
                   for j, s in enumerate(ex[:len(stds)])]
        last_dx += [0.0]*(len(stds)-len(last_dx))
        e_last = dd[-1]-(c[0]+c[1]*dd[-2]+c[2]*dd[-13])
        level = h[-1]
        for step in range(horizon):
            row = [1.0, dd[-1], dd[-12], e_last] + \
                  (last_dx if step == 0 else [0.0]*len(stds))
            dn = _tb_sum(a*b for a, b in zip(row, c))
            if not math.isfinite(dn) or abs(dn) > 1e15:
                return None
            level += dn; dd.append(dn); e_last = 0.0
        return level
    return predict, None

def _tb_fit_var(hist, exog):
    if not exog:
        return None, "var_needs_exogenous_system_none_available"
    if len(hist) < 48:
        return None, f"var_needs_at_least_48_points_got_{len(hist)}"
    series = [hist]+list(exog)
    k = len(series)
    diffs = [[s[i]-s[i-1] for i in range(1, len(s))] for s in series]
    # توحيد مقياس كل سلسلة بانحراف فروقها حتى لا تهيمن الذهب على الغاز
    stds = []
    for d in diffs:
        mu = _tb_sum(d)/len(d)
        sd = math.sqrt(_tb_sum((v-mu)*(v-mu) for v in d)/len(d))
        stds.append(sd if sd > 1e-12 else 1.0)
    z = [[v/stds[j] for v in diffs[j]] for j in range(k)]
    X, Y = [], [[] for _ in range(k)]
    for t in range(2, len(z[0])):
        X.append([1.0]+[z[j][t-1] for j in range(k)]+
                 [z[j][t-2] for j in range(k)])
        for j in range(k):
            Y[j].append(z[j][t])
    if len(X) < 36:
        return None, "var_insufficient_rows"
    coefs = [_tb_ridge(X, Y[j], lam=1.0) for j in range(k)]
    if any(not c for c in coefs):
        return None, "var_singular"
    def predict(h, horizon, ctx=None):
        ex = (ctx or {}).get("exog") or []
        cur = [h]+list(ex[:k-1])
        if len(cur) < k:
            return None
        zz = [[(s[i]-s[i-1])/stds[j] for i in range(1, len(s))]
              for j, s in enumerate(cur)]
        level = h[-1]
        for _ in range(horizon):
            row = [1.0]+[zz[j][-1] for j in range(k)]+\
                  [zz[j][-2] for j in range(k)]
            nxt = [_tb_sum(a*b for a, b in zip(row, coefs[j]))
                   for j in range(k)]
            if any(not math.isfinite(v) or abs(v) > 1e9 for v in nxt):
                return None
            level += nxt[0]*stds[0]
            for j in range(k):
                zz[j].append(nxt[j])
        return level
    return predict, None

def _tb_fit_trees(hist, kind):
    if len(hist) < 48:
        return None, f"{kind}_needs_at_least_48_points_got_{len(hist)}"
    X, y = _tb_train_rows(hist)
    if len(X) < 32:
        return None, f"{kind}_insufficient_training_rows"
    Xb, thr = _tb_bin(X)
    rng = _tb_rng()
    if kind == "rf":
        trees = []
        for _ in range(40):
            idx = [int(rng()*len(X)) for _ in range(len(X))]
            trees.append(_tb_tree(Xb, thr, y, idx, 0, 5, 5, 3, rng, 0.0))
        def step(w):
            x = _tb_features(w)
            return _tb_sum(_tb_tree_pred(t, x) for t in trees)/len(trees)
    elif kind in ("gbdt_d2", "gbdt_leafwise", "gbdt_oblivious"):
        init = _tb_sum(y)/len(y)
        pred = [init]*len(y)
        rounds = []
        lr = 0.05
        all_idx = list(range(len(X)))
        feats_all = list(range(len(X[0])))
        for _ in range(60):
            resid = [y[i]-pred[i] for i in range(len(y))]
            if kind == "gbdt_d2":
                tree = _tb_tree(Xb, thr, resid, all_idx, 0, 2, 5,
                                None, rng, 1.0)
                rounds.append(("tree", tree))
                upd = [_tb_tree_pred(tree, x) for x in X]
            elif kind == "gbdt_oblivious":
                # أشجار متماثلة (oblivious) عمق4: انقسام واحد لكل مستوى
                groups = [all_idx]
                splits = []
                for _lvl in range(4):
                    # histogram لكل مجموعة/خاصية مرة واحدة بالمستوى
                    hists = []
                    for g in groups:
                        hg = []
                        for f in feats_all:
                            nb = len(thr[f])+1
                            sums = [0.0]*nb; counts = [0]*nb
                            for i in g:
                                bb = Xb[i][f]
                                sums[bb] += resid[i]; counts[bb] += 1
                            hg.append((sums, counts))
                        hists.append(hg)
                    group_sums = [_tb_sum(resid[i] for i in g)
                                  for g in groups]
                    cum = []
                    for gi in range(len(groups)):
                        cg = []
                        for f in feats_all:
                            sums, counts = hists[gi][f]
                            cs = []; cc = []; a1 = 0.0; a2 = 0
                            for bb in range(len(sums)):
                                a1 += sums[bb]; a2 += counts[bb]
                                cs.append(a1); cc.append(a2)
                            cg.append((cs, cc))
                        cum.append(cg)
                    best = None
                    for f in feats_all:
                        for k in range(len(thr[f])):
                            gain = 0.0; ok = True
                            for gi, g in enumerate(groups):
                                cs, cc = cum[gi][f]
                                sl = cs[k]; nl = cc[k]
                                nr = len(g)-nl
                                if nl < 4 or nr < 4:
                                    ok = False; break
                                sg = group_sums[gi]
                                sr = sg-sl
                                gain += sl*sl/(nl+1)+sr*sr/(nr+1)-\
                                    sg*sg/(len(g)+1)
                            if ok and (best is None or
                                       gain > best[0]+1e-15):
                                best = (gain, f, k)
                    if not best or best[0] <= 1e-15:
                        break
                    _, f, k = best
                    splits.append((f, thr[f][k]))
                    groups = [[i for i in g if Xb[i][f] <= k]
                              for g in groups] + \
                             [[i for i in g if Xb[i][f] > k]
                              for g in groups]
                leaves = [_tb_sum(resid[i] for i in g)/(len(g)+1) if g else 0.0
                          for g in groups]
                def ob_pred(x, splits=splits, leaves=leaves):
                    # ترتيب المجموعات [يسار الكل، يمين الكل] كل مستوى:
                    # فهرس الورقة = مجموع بت المستوى × 2^مستوى
                    pos = 0
                    for lvl, (f, t) in enumerate(splits):
                        if x[f] > t:
                            pos += 2**lvl
                    return leaves[pos] if pos < len(leaves) else 0.0
                rounds.append(("oblivious", ob_pred))
                upd = [ob_pred(x) for x in X]
            else:  # leafwise: نمو الورقة الأعلى مكسبًا حتى 7 أوراق
                tree_nodes = [dict(idx=all_idx)]
                leaf_ids = [0]
                while len(leaf_ids) < 7:
                    best = None
                    for lid in leaf_ids:
                        idx = tree_nodes[lid]["idx"]
                        if len(idx) < 10:
                            continue
                        sp = _tb_best_split(Xb, thr, resid, idx,
                                            feats_all, 5, 1.0)
                        if sp and (best is None or sp[0] > best[0]+1e-15):
                            best = (sp[0], lid, sp[1], sp[2])
                    if not best or best[0] <= 1e-15:
                        break
                    _, lid, f, k = best
                    idx = tree_nodes[lid]["idx"]
                    left = [i for i in idx if Xb[i][f] <= k]
                    right = [i for i in idx if Xb[i][f] > k]
                    tree_nodes[lid].update(f=f, t=thr[f][k],
                                           l=len(tree_nodes),
                                           r=len(tree_nodes)+1)
                    tree_nodes.append(dict(idx=left))
                    tree_nodes.append(dict(idx=right))
                    leaf_ids.remove(lid)
                    leaf_ids += [len(tree_nodes)-2, len(tree_nodes)-1]
                for node in tree_nodes:
                    node["v"] = _tb_sum(resid[i] for i in node["idx"])/\
                        (len(node["idx"])+1)
                    node.pop("idx", None)
                def lw_pred(x, nodes=tree_nodes):
                    i = 0
                    while "f" in nodes[i]:
                        i = nodes[i]["l"] if x[nodes[i]["f"]] <= \
                            nodes[i]["t"] else nodes[i]["r"]
                    return nodes[i]["v"]
                rounds.append(("leafwise", lw_pred))
                upd = [lw_pred(x) for x in X]
            if max(abs(u) for u in upd) < 1e-15:
                break
            pred = [pred[i]+lr*upd[i] for i in range(len(y))]
        def step(w):
            x = _tb_features(w)
            total = init
            for r in rounds:
                if r[0] == "tree":
                    total += lr*_tb_tree_pred(r[1], x)
                else:
                    total += lr*r[1](x)
            return total
    else:
        return None, f"unknown_tree_kind_{kind}"
    def predict(h, horizon, ctx=None):
        w = list(h)
        for _ in range(horizon):
            dn = step(w)
            if not math.isfinite(dn) or abs(dn) > 1e15:
                return None
            w.append(w[-1]+dn)
        return w[-1]
    return predict, None

def _tb_quantile_sorted(s, q):
    if not s:
        return 0.0
    pos = q*(len(s)-1)
    lo = int(math.floor(pos)); hi = min(len(s)-1, lo+1)
    return s[lo]+(s[hi]-s[lo])*(pos-lo)

def _tb_fit_quantile_gbdt(hist):
    if len(hist) < 48:
        return None, f"quantile_gbdt_needs_at_least_48_points_got_{len(hist)}"
    X, y = _tb_train_rows(hist)
    if len(X) < 32:
        return None, "quantile_gbdt_insufficient_training_rows"
    rng = _tb_rng()
    Xb, thr = _tb_bin(X)
    models = {}
    for tau in (0.1, 0.5, 0.9):
        init = _tb_quantile_sorted(sorted(y), tau)
        pred = [init]*len(y)
        rounds = []
        lr = 0.1
        for _ in range(40):
            pseudo = [tau-(1.0 if y[i] < pred[i] else 0.0)
                      for i in range(len(y))]
            tree = _tb_tree(Xb, thr, pseudo, list(range(len(X))), 0, 2, 5,
                            None, rng, 1.0)
            # قيمة الورقة = كمّية البقايا داخل الورقة (بحث خطي تقريبي)
            def leaf_of(node, x):
                while "f" in node:
                    node = node["l"] if x[node["f"]] <= node["t"] \
                        else node["r"]
                return node
            buckets = {}
            for i in range(len(y)):
                buckets.setdefault(id(leaf_of(tree, X[i])), []).append(i)
            for node_id, idx in buckets.items():
                res = sorted(y[i]-pred[i] for i in idx)
                leaf_of(tree, X[idx[0]])["v"] = _tb_quantile_sorted(res, tau)
            upd = [_tb_tree_pred(tree, x) for x in X]
            if max(abs(u) for u in upd) < 1e-15:
                break
            rounds.append(tree)
            pred = [pred[i]+lr*upd[i] for i in range(len(y))]
        models[tau] = (init, rounds, lr)
    def path(h, horizon, tau):
        init, rounds, lr = models[tau]
        w = list(h)
        for _ in range(horizon):
            x = _tb_features(w)
            dn = init+lr*_tb_sum(_tb_tree_pred(t, x) for t in rounds)
            if not math.isfinite(dn):
                return None
            w.append(w[-1]+dn)
        return w[-1]
    def predict(h, horizon, ctx=None):
        lo, med, hi = path(h, horizon, 0.1), path(h, horizon, 0.5), \
            path(h, horizon, 0.9)
        if med is None:
            return None
        return med
    predict.interval = lambda h, horizon, ctx=None: (
        path(h, horizon, 0.1), path(h, horizon, 0.9))
    return predict, None

def _tb_fit_quantile_linear(hist):
    if len(hist) < 48:
        return None, f"quantile_linear_needs_at_least_48_points_got_{len(hist)}"
    X, y = _tb_train_rows(hist)
    if len(X) < 32:
        return None, "quantile_linear_insufficient_training_rows"
    m = len(X[0])
    mus = [_tb_sum(x[j] for x in X)/len(X) for j in range(m)]
    sds = []
    for j in range(m):
        sd = math.sqrt(_tb_sum((x[j]-mus[j])**2 for x in X)/len(X))
        sds.append(sd if sd > 1e-12 else 1.0)
    Z = [[1.0]+[(x[j]-mus[j])/sds[j] for j in range(m)] for x in X]
    ysd = math.sqrt(_tb_sum((v-_tb_sum(y)/len(y))**2 for v in y)/len(y)) or 1.0
    models = {}
    for tau in (0.1, 0.5, 0.9):
        c = _tb_ridge(Z, y, lam=1.0)
        if not c:
            return None, "quantile_linear_singular"
        for _ in range(15):  # IRLS لخسارة pinball ملساء
            A = [[0.0]*(m+1) for _ in range(m+1)]; b = [0.0]*(m+1)
            for z, yi in zip(Z, y):
                r = yi-_tb_sum(a*bb for a, bb in zip(z, c))
                wgt = abs(tau-(1.0 if r < 0 else 0.0))/max(abs(r), 0.01*ysd)
                for a in range(m+1):
                    b[a] += wgt*z[a]*yi
                    wa = wgt*z[a]
                    for cc in range(a, m+1):
                        A[a][cc] += wa*z[cc]
            for a in range(m+1):
                for cc in range(a):
                    A[a][cc] = A[cc][a]
            for a in range(1, m+1):
                A[a][a] += 1e-3
            nc = _solve(A, b)
            if not nc:
                break
            if max(abs(nc[i]-c[i]) for i in range(m+1)) < 1e-10:
                c = nc; break
            c = nc
        models[tau] = c
    def path(h, horizon, tau):
        c = models[tau]
        w = list(h)
        for _ in range(horizon):
            x = _tb_features(w)
            z = [1.0]+[(x[j]-mus[j])/sds[j] for j in range(m)]
            dn = _tb_sum(a*b for a, b in zip(z, c))
            if not math.isfinite(dn):
                return None
            w.append(w[-1]+dn)
        return w[-1]
    def predict(h, horizon, ctx=None):
        return path(h, horizon, 0.5)
    predict.interval = lambda h, horizon, ctx=None: (
        path(h, horizon, 0.1), path(h, horizon, 0.9))
    return predict, None

def _tb_nelder_mead(f, x0, step=0.3, iters=200):
    n = len(x0)
    pts = [list(x0)]
    for i in range(n):
        p = list(x0); p[i] += step; pts.append(p)
    vals = [f(p) for p in pts]
    for _ in range(iters):
        order = sorted(range(n+1), key=lambda i: vals[i])
        pts = [pts[i] for i in order]; vals = [vals[i] for i in order]
        if max(abs(vals[i]-vals[0]) for i in range(1, n+1)) < 1e-10:
            break
        centroid = [_tb_sum(pts[i][j] for i in range(n))/n for j in range(n)]
        xr = [centroid[j]+(centroid[j]-pts[n][j]) for j in range(n)]
        fr = f(xr)
        if fr < vals[0]:
            xe = [centroid[j]+2*(centroid[j]-pts[n][j]) for j in range(n)]
            fe = f(xe)
            pts[n], vals[n] = (xe, fe) if fe < fr else (xr, fr)
        elif fr < vals[n-1]:
            pts[n], vals[n] = xr, fr
        else:
            xc = [centroid[j]+0.5*(pts[n][j]-centroid[j])
                  for j in range(n)]
            fc = f(xc)
            if fc < vals[n]:
                pts[n], vals[n] = xc, fc
            else:
                for i in range(1, n+1):
                    pts[i] = [pts[0][j]+0.5*(pts[i][j]-pts[0][j])
                              for j in range(n)]
                    vals[i] = f(pts[i])
    best = min(range(n+1), key=lambda i: vals[i])
    return pts[best], vals[best]

def _tb_fit_garch(hist):
    if len(hist) < 60:
        return None, f"garch_needs_at_least_60_points_got_{len(hist)}"
    d = [hist[i]-hist[i-1] for i in range(1, len(hist))]
    mu = _tb_sum(d)/len(d)
    var0 = _tb_sum((v-mu)*(v-mu) for v in d)/len(d)
    if var0 <= 1e-18:
        return None, "garch_zero_variance_series"
    sd = math.sqrt(var0)
    z = [(v-mu)/sd for v in d]  # فروق موحدة؛ QMLE غاوسي
    def unpack(p):
        omega = math.exp(max(-12.0, min(2.0, p[0])))
        a = 1/(1+math.exp(-max(-8.0, min(8.0, p[1]))))
        b = 1/(1+math.exp(-max(-8.0, min(8.0, p[2]))))
        if a+b > 0.999:
            scale = 0.999/(a+b); a *= scale; b *= scale
        return omega, a, b
    def nll(p):
        omega, a, b = unpack(p)
        s2 = 1.0; total = 0.0
        for v in z:
            if s2 <= 1e-12 or not math.isfinite(s2):
                return 1e18
            total += math.log(s2)+v*v/s2
            s2 = omega+a*v*v+b*s2
        return total
    p, val = _tb_nelder_mead(nll, [math.log(0.05), -2.0, 1.5])
    omega, alpha, beta = unpack(p)
    def state(h):
        dd = [(h[i]-h[i-1]-mu)/sd for i in range(1, len(h))]
        s2 = 1.0
        for v in dd:
            s2 = omega+alpha*v*v+beta*s2
        return s2
    def predict(h, horizon, ctx=None):
        return h[-1]+mu*horizon
    def interval(h, horizon, ctx=None):
        # تباين تغير الأفق = مجموع تباينات خطوات متوقعة (تقريب معلن:
        # تجاهل ارتباط متوسط متحرك، لا يوجد) × sd^2
        s2 = state(h)
        total = 0.0; cur = s2
        for _ in range(horizon):
            total += cur
            cur = omega+(alpha+beta)*cur
        sig = sd*math.sqrt(total)
        point = h[-1]+mu*horizon
        return point-1.2815515655446004*sig, point+1.2815515655446004*sig
    predict.interval = interval
    predict.garch_params = dict(omega=omega, alpha=alpha, beta=beta,
                                mu=mu, sd=sd, nll=val)
    return predict, None

_TB_MODEL_DEFS = [
    ("SARIMA_approx_HR_seasonal", "approximation_not_sarima",
     lambda h, ctx: _tb_fit_linear_diff(h, (ctx or {}).get("exog"),
                                        "sarima_approx")),
    ("SARIMAX_approx_OLS_exog", "approximation_not_sarimax",
     lambda h, ctx: _tb_fit_linear_diff(h, (ctx or {}).get("exog"),
                                        "sarimax_approx")),
    ("ARDL_diff_OLS", "ols_estimation_local",
     lambda h, ctx: _tb_fit_linear_diff(h, (ctx or {}).get("exog"),
                                        "ardl")),
    ("VAR2_diff_OLS", "ols_estimation_local",
     lambda h, ctx: _tb_fit_var(h, (ctx or {}).get("exog"))),
    ("RandomForest_pure_python", "algorithm_local_not_sklearn",
     lambda h, ctx: _tb_fit_trees(h, "rf")),
    ("GBDT_d2_approx_not_xgboost", "approximation_not_xgboost",
     lambda h, ctx: _tb_fit_trees(h, "gbdt_d2")),
    ("GBDT_leafwise_approx_not_lightgbm", "approximation_not_lightgbm",
     lambda h, ctx: _tb_fit_trees(h, "gbdt_leafwise")),
    ("GBDT_oblivious_approx_not_catboost", "approximation_not_catboost",
     lambda h, ctx: _tb_fit_trees(h, "gbdt_oblivious")),
    ("QuantileGBDT_approx", "approximation_local",
     lambda h, ctx: _tb_fit_quantile_gbdt(h)),
    ("QuantileLinear_pinball_IRLS", "approximation_local",
     lambda h, ctx: _tb_fit_quantile_linear(h)),
    ("GARCH11_QMLE_pure_python", "qmle_local_not_arch_library",
     lambda h, ctx: _tb_fit_garch(h)),
]

def trackb_models_v88():
    """نماذج V88 الموسومة بواجهة forecast_models نفسها (ملاءمة كل نداء)."""
    out = {}
    for name, label, fit in _TB_MODEL_DEFS:
        def make(name=name, label=label, fit=fit):
            def fn(h, horizon, ctx=None):
                pred_fn, reason = fit(h, ctx)
                if not pred_fn:
                    return h[-1], \
                        "fallback_last_value_insufficient_training", reason
                v = pred_fn(h, horizon, ctx)
                if v is None or not math.isfinite(v):
                    return h[-1], "fallback_last_value_unstable", \
                        f"{name}_nonfinite_guard"
                return v, "trained", label
            return fn
        out[name] = make()
    return out

def model_cards_v88():
    rows = [dict(id=name, status="run_labelled_"+label, impl=label)
            for name, label, _ in _TB_MODEL_DEFS]
    rows += [
        dict(id="SARIMA_statsmodels", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="statsmodels_SARIMAX_order_1_1_1_seasonal_1_0_0_12_refit_cadence_declared_in_results_file"),
        dict(id="SARIMAX_statsmodels", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="statsmodels_SARIMAX_lagged_standardised_exog_future_exog_diff_zero_declared"),
        dict(id="XGBoost_lib", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="xgboost_XGBRegressor_recursive_diff_refit_cadence_declared_in_results_file"),
        dict(id="LightGBM_lib", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="lightgbm_LGBMRegressor_recursive_diff_refit_cadence_declared_in_results_file"),
        dict(id="CatBoost_lib", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="catboost_CatBoostRegressor_recursive_diff_refit_cadence_declared_in_results_file"),
        dict(id="RandomForest_sklearn", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="sklearn_RandomForestRegressor_recursive_diff_refit_cadence_declared_in_results_file"),
        dict(id="VAR_statsmodels", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="statsmodels_VAR_diff_lag2_refit_cadence_declared_in_results_file"),
        dict(id="ARDL_statsmodels", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="statsmodels_ARDL_diff_lags2_exog_order1_refit_cadence_declared_in_results_file"),
        dict(id="GARCH_arch", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="arch_arch_model_GARCH11_constant_mean_refit_cadence_declared_in_results_file"),
        dict(id="QuantileGB_sklearn", status="offline_library_run_recorded_in_results_file_not_browser",
             impl="sklearn_GradientBoostingRegressor_quantile_tau_0.1_0.5_0.9"),
        dict(id="LSTM_GRU", status="not_run_unavailable",
             impl="no_dl_runtime_and_no_justification_at_this_sample_size_no_mae_claimed"),
    ]
    return rows

def _tb_cases(points, exog_points, min_train, horizon, as_of=None):
    """حالات مطابقة لمنطق ml_backtest_horizons (نفس الأصول/الأهداف/النسخ)
    مع سلسلة خارجية محاذاة متاحة حتى لحظة الأصل فقط — بلا تسرب."""
    clean = [[p[0], p[1], p[2]] for p in points or []
             if isinstance(p, (list, tuple)) and len(p) >= 3
             and _valid_date(p[0]) and _valid_date(p[2]) and _finite_any(p[1])]
    periods = sorted({p[0] for p in clean})
    step_months = _step_months(periods)
    by_all = {}
    for x in clean:
        by_all.setdefault(x[0], []).append(x)
    for v in by_all.values():
        v.sort(key=lambda p: p[2])
    exog_clean = []
    for pts in exog_points or []:
        exog_clean.append([[p[0], p[1], p[2]] for p in pts or []
                           if isinstance(p, (list, tuple)) and len(p) >= 3
                           and _valid_date(p[0]) and _valid_date(p[2])
                           and _finite_any(p[1])])
    cases = []
    for origin in periods:
        origin_moment = by_all[origin][0][2]
        target = _add_periods(origin, horizon, step_months)
        tv = by_all.get(target)
        if not tv or not tv[0][2] > origin_moment:
            continue
        by_period = {}
        for x in clean:
            if x[0] > origin or x[2] > origin_moment:
                continue
            if x[0] not in by_period or x[2] > by_period[x[0]][2]:
                by_period[x[0]] = x
        known = [by_period[d] for d in sorted(by_period)]
        run = [known[-1]] if known and known[-1][0] == origin else []
        for i in range(len(known)-2, -1, -1):
            if not run:
                break
            if _consecutive(known[i][0], run[0][0], step_months):
                run.insert(0, known[i])
            else:
                break
        if len(run) < min_train:
            continue
        scoring = [v for v in tv if v[2] <= as_of] if as_of else tv
        if not scoring:
            continue
        hist = [x[1] for x in run]
        run_periods = [x[0] for x in run]
        exog = []
        exog_ok = bool(exog_clean)
        for pts in exog_clean:
            bp = {}
            for x in pts:
                if x[0] > origin or x[2] > origin_moment:
                    continue
                if x[0] not in bp or x[2] > bp[x[0]][2]:
                    bp[x[0]] = x[1]
            if any(p not in bp for p in run_periods):
                exog_ok = False; break
            exog.append([bp[p] for p in run_periods])
        if len(hist) > 12:
            denom = _tb_sum(abs(hist[i]-hist[i-12])
                        for i in range(12, len(hist)))/(len(hist)-12)
        elif len(hist) > 1:
            denom = _tb_sum(abs(hist[i]-hist[i-1])
                        for i in range(1, len(hist)))/(len(hist)-1)
        else:
            denom = None
        cases.append(dict(
            hist=hist, exog=exog if exog_ok else None,
            actual=scoring[-1][1], horizon=horizon, target=target,
            origin=origin, origin_moment=origin_moment,
            actual_available=scoring[-1][2],
            actual_first_available=tv[0][2],
            actual_vintages=[[v[2], v[1]] for v in tv],
            seasonal_period=_seasonal_period(step_months),
            mase_denom=denom))
    return cases[-500:]

def _tb_metrics(oos, model, placebo=True):
    """مقاييس كاملة على نفس الحالات: MAE/RMSE/sMAPE/MASE/اتجاه/تغطية
    وعرض conformal متوسع 80/90/أزمة/ثبات/DM/placebo مقابل M0."""
    rows = [r for r in oos if r.get("preds", {}).get(model) is not None]
    if len(rows) < 3:
        return dict(model=model, n=len(rows), mae=None)
    errs = [abs(r["preds"][model]-r["actual"]) for r in rows]
    mae = _tb_sum(errs)/len(errs)
    rmse = math.sqrt(_tb_sum((r["preds"][model]-r["actual"])**2
                         for r in rows)/len(rows))
    smape = _tb_sum(2*abs(r["preds"][model]-r["actual"])/
                (abs(r["actual"])+abs(r["preds"][model]) or 1)
                for r in rows)/len(rows)*100
    denoms = [r["mase_denom"] for r in rows if r.get("mase_denom")]
    mase = mae/(_tb_sum(denoms)/len(denoms)) if denoms else None
    dir_hit = dir_n = 0
    for r in rows:
        da = r["actual"]-r["last_known"]
        dp = r["preds"][model]-r["last_known"]
        if da != 0 and dp != 0:
            dir_n += 1
            dir_hit += 1 if (dp > 0) == (da > 0) else 0
    m0_errs = [abs(r["preds"]["M0_last_value"]-r["actual"]) for r in rows
               if r["preds"].get("M0_last_value") is not None]
    m0_mae = _tb_sum(m0_errs)/len(m0_errs) if m0_errs else None
    # conformal متوسع: بقايا حالات مؤهلة سابقة فقط (إتاحة فعلية <= أصل)
    conf = {}
    idx_of = {id(r): i for i, r in enumerate(oos)}
    for level in (0.8, 0.9):
        hit = n = 0; width = 0.0
        for r in rows:
            i = idx_of[id(r)]
            past = [oos[j] for j in _eligible_past(oos, i)
                    if oos[j]["preds"].get(model) is not None]
            if len(past) < 36:
                continue
            resids = []
            for c in past:
                a = _actual_as_of(c, r.get("origin_moment"))
                if a is not None:
                    resids.append(abs(a-c["preds"][model]))
            q = _conformal_q(resids, level)
            if q is None:
                continue
            n += 1; width += 2*q
            hit += 1 if abs(r["actual"]-r["preds"][model]) <= q else 0
        conf[f"level{int(level*100)}"] = dict(
            nominal=level*100, coverage_pct=100*hit/n if n else None,
            n=n, mean_width=width/n if n else None)
    # نطاق أصلي (quantile/GARCH) إن وجد + CQR بمعايرة conformal
    native = None
    iv_rows = [r for r in rows if r.get("intervals", {}).get(model)]
    if len(iv_rows) >= 3:
        hit = _tb_sum(1 for r in iv_rows
                  if r["intervals"][model][0] <= r["actual"]
                  <= r["intervals"][model][1])
        native = dict(
            nominal=80, coverage_pct=100*hit/len(iv_rows), n=len(iv_rows),
            mean_width=_tb_sum(r["intervals"][model][1]-
                           r["intervals"][model][0]
                           for r in iv_rows)/len(iv_rows))
        # CQR: توسيع بكمّية conformal لدرجات max(lo-a, a-hi) الماضية
        hit = n = 0; width = 0.0
        for r in iv_rows:
            i = idx_of[id(r)]
            past = [oos[j] for j in _eligible_past(oos, i)
                    if oos[j].get("intervals", {}).get(model)]
            if len(past) < 36:
                continue
            scores = []
            for c in past:
                a = _actual_as_of(c, r.get("origin_moment"))
                if a is not None:
                    lo, hi = c["intervals"][model]
                    scores.append(max(lo-a, a-hi))
            q = _conformal_q(scores, 0.8)
            if q is None:
                continue
            lo, hi = r["intervals"][model]
            n += 1; width += (hi+q)-(lo-q)
            hit += 1 if lo-q <= r["actual"] <= hi+q else 0
        native["cqr80"] = dict(coverage_pct=100*hit/n if n else None, n=n,
                               mean_width=width/n if n else None)
        if "GARCH" in model:
            # QLIKE مقابل وكيل محقق معلن (actual-last)^2 وتباين ضمني من
            # عرض نطاق 80% — وكيل صاخب، لا تقلب محقق حقيقي
            ql = []
            for r in iv_rows:
                lo, hi = r["intervals"][model]
                sig = (hi-lo)/(2*1.2815515655446004)
                if sig > 0:
                    proxy = (r["actual"]-r["last_known"])**2
                    ql.append(math.log(sig*sig)+proxy/(sig*sig))
            native["qlike_vs_squared_change_proxy"] = \
                _tb_sum(ql)/len(ql) if ql else None
    crisis_years = {2008, 2009, 2011, 2014, 2015, 2016, 2020, 2022}
    def seg(sel):
        ii = [r for r in rows if sel(r)]
        return dict(n=len(ii),
                    mae=_tb_sum(abs(r["preds"][model]-r["actual"])
                            for r in ii)/len(ii) if ii else None,
                    m0_mae=_tb_sum(abs(r["preds"]["M0_last_value"]-r["actual"])
                               for r in ii)/len(ii) if ii else None)
    moves = sorted(abs(r["actual"]-r["last_known"]) for r in rows)
    cut = moves[int(0.8*(len(moves)-1))] if moves else None
    regimes = dict(
        named_crisis=seg(lambda r: r.get("target") and
                         int(r["target"][:4]) in crisis_years),
        high_vol_top_quintile=seg(
            lambda r: abs(r["actual"]-r["last_known"]) > cut),
        calm=seg(lambda r: abs(r["actual"]-r["last_known"]) <= cut),
        note="ex_post_descriptive_split_not_a_tradable_regime_signal")
    half = len(errs)//2
    mae1 = _tb_sum(errs[:half])/half if half else None
    mae2 = _tb_sum(errs[half:])/(len(errs)-half) if len(errs) > half else None
    roll = []
    for i in range(0, len(errs)-35):
        roll.append(_tb_sum(errs[i:i+36])/36)
    roll_mean = _tb_sum(roll)/len(roll) if roll else None
    roll_cv = (math.sqrt(_tb_sum((v-roll_mean)**2 for v in roll)/len(roll))/
               roll_mean) if roll and roll_mean else None
    diffs = [abs(r["preds"]["M0_last_value"]-r["actual"])-
             abs(r["preds"][model]-r["actual"]) for r in rows
             if r["preds"].get("M0_last_value") is not None]
    horizon = rows[0].get("horizon") or 1
    dm = _dm_test(diffs, max(0, horizon-1)) if model != "M0_last_value" \
        else dict(stat=None, p=None, n=len(diffs))
    trained = _tb_sum(1 for r in rows
                  if r.get("statuses", {}).get(model) == "trained")
    fallback = _tb_sum(1 for r in rows if str(
        r.get("statuses", {}).get(model, "")).startswith("fallback"))
    return dict(
        model=model, n=len(rows), mae=mae, rmse=rmse, smape_pct=smape,
        mase=mase, mase_note="MAE_over_mean_insample_seasonal_naive_MAE",
        bias=_tb_sum(r["preds"][model]-r["actual"] for r in rows)/len(rows),
        dir_acc=dir_hit/dir_n if dir_n else None, dir_n=dir_n,
        m0_mae_same_cases=m0_mae,
        rel_mae=mae/m0_mae if m0_mae else None,
        beats_m0=bool(m0_mae is not None and mae < m0_mae),
        conformal=conf, native_interval=native, regimes=regimes,
        stability=dict(mae_first_half=mae1, mae_second_half=mae2,
                       half_ratio=mae2/mae1 if mae1 and mae2 else None,
                       rolling36_mae_cv=roll_cv),
        dm_stat=dm.get("stat"), dm_p=dm.get("p"),
        placebo_p=(_placebo_p(diffs) if placebo and
                   model != "M0_last_value" else None),
        trained=trained, fallback=fallback)

def _tb_run_market(points, exog_points, as_of=None, min_train=60,
                   horizons=(1, 3, 6, 12), refit_every=6,
                   extra_predictors=None):
    """تشغيل منافسة سوق واحد: 11 قائمة + 11 V88 موسومة (+متنبئات خارجية
    اختيارية من مشغّل المكتبات الحقيقية بنفس واجهة fit/predict).
    extra_predictors: {name: fit(hist,ctx)->(predict|None,reason)}"""
    existing = forecast_models()
    horizon_results = []
    for H in horizons:
        cases = _tb_cases(points, exog_points, min_train, H, as_of=as_of)
        fitted = {}
        oos = []
        for ci, c in enumerate(cases):
            ctx = dict(seasonal_period=c["seasonal_period"],
                       exog=c["exog"])
            row = dict(actual=c["actual"], last_known=c["hist"][-1],
                       horizon=H, target=c["target"], origin=c["origin"],
                       origin_moment=c["origin_moment"],
                       actual_available=c["actual_available"],
                       actual_first_available=c["actual_first_available"],
                       actual_vintages=c["actual_vintages"],
                       mase_denom=c["mase_denom"],
                       preds={}, statuses={}, intervals={})
            for name, fn in existing.items():
                pred, status, _reason = fn(c["hist"], H, ctx)
                if math.isfinite(pred):
                    row["preds"][name] = pred
                    row["statuses"][name] = status
            def run_fitted(name, fit):
                if ci % refit_every == 0 or name not in fitted:
                    fitted[name] = fit(c["hist"], ctx)
                pred_fn, reason = fitted[name]
                if not pred_fn:
                    row["preds"][name] = c["hist"][-1]
                    row["statuses"][name] = \
                        "fallback_last_value_insufficient_training"
                    row.setdefault("fallback_reasons", {})[name] = reason
                    return
                try:
                    v = pred_fn(c["hist"], H, ctx)
                except Exception as exc:  # فشل معلن لا صامت
                    v = None
                    reason = f"{type(exc).__name__}:{exc}"[:160]
                if v is None or not math.isfinite(v):
                    row["preds"][name] = c["hist"][-1]
                    row["statuses"][name] = "fallback_last_value_unstable"
                    row.setdefault("fallback_reasons", {})[name] = \
                        reason or "nonfinite_guard"
                    return
                row["preds"][name] = v
                row["statuses"][name] = "trained"
                iv = getattr(pred_fn, "interval", None)
                if iv:
                    try:
                        lo, hi = iv(c["hist"], H, ctx)
                        if lo is not None and hi is not None and \
                                math.isfinite(lo) and math.isfinite(hi):
                            row["intervals"][name] = [min(lo, hi),
                                                      max(lo, hi)]
                    except Exception:
                        pass
            for name, _label, fit in _TB_MODEL_DEFS:
                run_fitted(name, fit)
            for name, fit in (extra_predictors or {}).items():
                run_fitted(name, fit)
            oos.append(row)
        model_names = list(existing) + [n for n, _, _ in _TB_MODEL_DEFS] + \
            list((extra_predictors or {}).keys())
        # placebo (999 تبديلة) للنماذج الجديدة/الحقيقية فقط؛ الـ11 القائمة
        # موثقة سابقًا ولا يعاد حساب placebo لها هنا (معلن)
        metrics = [_tb_metrics(oos, m, placebo=m not in existing)
                   for m in model_names]
        metrics.sort(key=lambda r: r["mae"] if r["mae"] is not None else 1e18)
        horizon_results.append(dict(
            horizon=H, n=len(cases),
            targets=dict(first=cases[0]["target"], last=cases[-1]["target"])
            if cases else None,
            models=metrics,
            best_descriptive=metrics[0]["model"] if metrics and
            metrics[0]["mae"] is not None else None,
            oos=oos))
    return horizon_results

def _tb_hybrid_summary(horizon_results, model_subset=None):
    bt = dict(horizons=[])
    for hz in horizon_results:
        oos = []
        for r in hz["oos"]:
            if model_subset is None:
                oos.append(r)
            else:
                keep = set(model_subset) | {"M0_last_value"}
                oos.append(dict(
                    r, preds={k: v for k, v in r["preds"].items()
                              if k in keep},
                    statuses={k: v for k, v in r["statuses"].items()
                              if k in keep}))
        bt["horizons"].append(dict(horizon=hz["horizon"], oos=oos))
    hy = hybrid_lab_74(bt)
    for hz in hy["horizons"]:
        hz.pop("predictions", None)
        hz.pop("weight_history", None)
    return hy

def competition_v88(core, data, extra_predictors=None, markets=None,
                    refit_every=6, progress=None):
    """منافسة V88 على أسواق مرخصة 7 (برنت/WTI/دبي/ذهب/HenryHub/أوروبا/
    غاز مسال) آفاق 1/3/6/12، نفس الحالات، اعتماد مجمد، صفر معتمد."""
    core_ids = ["brent", "wti", "gold", "henryhub", "europe_gas"]
    all_ids = markets or ["brent", "wti", "dubai", "gold", "henryhub",
                          "europe_gas", "lng_japan"]
    as_of = (data or {}).get("as_of")
    out_markets = {}
    for sid in all_ids:
        if progress:
            progress(sid)
        s = _core_series_83(core, data, sid)
        if not s or not s.get("history"):
            out_markets[sid] = dict(id=sid, ok=False,
                                    state="insufficient_or_licence_blocked")
            continue
        exog_points = []
        exog_names = []
        for eid in core_ids:
            if eid == sid:
                continue
            es = _core_series_83(core, data, eid)
            if es and es.get("history"):
                exog_points.append(es["history"])
                exog_names.append(eid)
        hz = _tb_run_market(s["history"], exog_points, as_of=as_of,
                            refit_every=refit_every,
                            extra_predictors=extra_predictors)
        new_names = [n for n, _, _ in _TB_MODEL_DEFS] + \
            list((extra_predictors or {}).keys())
        out_markets[sid] = dict(
            id=sid, ok=True, label_ar=s["label_ar"], label_en=s["label_en"],
            unit=s["unit"], exog=exog_names,
            horizons=[dict(horizon=h["horizon"], n=h["n"],
                           targets=h["targets"], models=h["models"],
                           best_descriptive=h["best_descriptive"])
                      for h in hz],
            hybrid_all_models=_tb_hybrid_summary(hz),
            hybrid_new_models=_tb_hybrid_summary(hz, new_names),
            _oos_by_horizon={h["horizon"]: h["oos"] for h in hz})
    # حكم لكل نموذج: أسواق يهزم فيها M0 عند كل الآفاق (وصفي فقط)
    verdicts = {}
    model_names = []
    for m in out_markets.values():
        if m.get("ok"):
            for h in m["horizons"]:
                for r in h["models"]:
                    if r["model"] not in model_names:
                        model_names.append(r["model"])
    for name in model_names:
        beats_markets = 0; evaluated = 0
        dm_sig = placebo_sig = cells = 0
        dm_better = dm_worse = placebo_computed = 0
        for m in out_markets.values():
            if not m.get("ok"):
                continue
            rows = []
            for h in m["horizons"]:
                r = next((x for x in h["models"] if x["model"] == name),
                         None)
                if r and r["mae"] is not None:
                    rows.append(r)
            if len(rows) == 4:
                evaluated += 1
                if all(r["beats_m0"] for r in rows):
                    beats_markets += 1
                cells += 4
                dm_sig += _tb_sum(1 for r in rows
                              if r["dm_p"] is not None and r["dm_p"] < 0.05)
                dm_better += _tb_sum(1 for r in rows if r["beats_m0"]
                              and r["dm_p"] is not None and r["dm_p"] < 0.05)
                dm_worse += _tb_sum(1 for r in rows if not r["beats_m0"]
                              and r["dm_p"] is not None and r["dm_p"] < 0.05)
                placebo_computed += _tb_sum(
                    1 for r in rows if r["placebo_p"] is not None)
                placebo_sig += _tb_sum(
                    1 for r in rows if r["placebo_p"] is not None
                    and r["placebo_p"] < 0.05)
        verdicts[name] = dict(
            markets_evaluated=evaluated,
            markets_beats_m0_all_horizons=beats_markets,
            dm_significant_cells=dm_sig,
            dm_significant_better_cells=dm_better,
            dm_significant_worse_cells=dm_worse,
            placebo_significant_cells=placebo_sig,
            placebo_computed_cells=placebo_computed,
            placebo_note=("placebo not computed for the 11 existing models; "
                          "0 significant there means not computed, not failed"),
            cells=cells)
    return dict(
        schema="trackb-model-competition-v88",
        as_of=as_of, markets=out_markets, verdicts=verdicts,
        criteria=adoption_criteria_74(),
        criteria_note=("replication criterion requires 8 of 12 licensed "
                       "series; only 7 market series evaluated here, so "
                       "adoption criteria cannot be fully met on this "
                       "evidence — frozen regardless, zero approved"),
        adoption="frozen_zero_approved_forecasts",
        approved_forecasts=0,
        method=("walk_forward_availability_aware_same_cases_horizons_"
                "1_3_6_12_min_train_60_refit_every_6_for_v88_models_"
                "existing_11_refit_each_case_exog_lagged_only_future_"
                "exog_diff_zero_declared"))
def validate_public_update_88(doc, current_year=None):
    """مسار D: تحقق صارم من ملف التحديث العام يطابق المنتج والواجهة.

    هوية كاملة، 20 مشاهدة على الأقل، سنوات متصلة، أحدث سنة ضمن
    تأخر 3 سنوات معلن، قيم منتهية ضمن ±30. وجود الملف وحده لا
    يثبت أن الجدولة مفعلة. صفر توقعات معتمدة."""
    import datetime as _dt
    import math as _math
    cy = current_year if isinstance(current_year, int) \
        else _dt.datetime.now(_dt.timezone.utc).year

    def fail(reason):
        return dict(ok=False, reason=reason, approved_forecasts=0)
    if not isinstance(doc, dict):
        return fail("not_object")
    if (doc.get("indicator") != "NY.GDP.MKTP.KD.ZG"
            or doc.get("indicator_name") != "GDP growth (annual %)"
            or doc.get("country") != "EGY"
            or doc.get("country_name") != "Egypt"
            or doc.get("unit") != "percent per year"
            or doc.get("source") != "World Bank WDI API"
            or not str(doc.get("licence") or "").startswith("CC BY 4.0")
            or doc.get("status")
            != "public reference series; not an approved forecast"):
        return fail("identity_mismatch")
    obs = doc.get("observations")
    if not isinstance(obs, list) or len(obs) < 20:
        return fail("too_few_observations")
    for i, o in enumerate(obs):
        if (not isinstance(o, dict)
                or isinstance(o.get("year"), bool)
                or not isinstance(o.get("year"), int)
                or o["year"] < 1960 or o["year"] > cy
                or isinstance(o.get("value_percent"), bool)
                or not isinstance(o.get("value_percent"), (int, float))
                or not _math.isfinite(o["value_percent"])
                or o["value_percent"] < -30 or o["value_percent"] > 30):
            return fail("bad_observation")
        if i > 0 and o["year"] != obs[i - 1]["year"] + 1:
            return fail("years_not_consecutive")
    last = obs[-1]
    if last["year"] < cy - 3:
        return fail("stale_latest_year")
    return dict(ok=True, reason=None, observations=len(obs),
                first_year=obs[0]["year"], latest_year=last["year"],
                latest_value_percent=last["value_percent"],
                scheduling_proven=False, approved_forecasts=0)


def public_update_report_88(doc, lang="ar", current_year=None):
    """ملخص تقرير من ملف تحديث عام موثق الهوية فقط."""
    v = validate_public_update_88(doc, current_year)
    if not v["ok"]:
        return dict(ok=False, reason=v["reason"], text="",
                    approved_forecasts=0)
    if lang == "en":
        text = ("Egypt GDP growth (annual %) — World Bank WDI API, "
                "CC BY 4.0\n"
                "Indicator NY.GDP.MKTP.KD.ZG (EGY), public reference "
                "series; not an approved forecast.\n"
                f"Observations: {v['observations']} "
                f"({v['first_year']}-{v['latest_year']}), latest "
                f"{v['latest_year']} = {v['latest_value_percent']}%.\n"
                "The file alone does not prove scheduling is active; "
                "the repository owner must verify the run log. "
                "Zero approved forecasts.\n")
    else:
        text = ("نمو الناتج المحلي لمصر (سنوي ٪) — البنك الدولي WDI، "
                "CC BY 4.0\n"
                "المؤشر NY.GDP.MKTP.KD.ZG (EGY)، سلسلة مرجعية عامة؛ "
                "ليست توقعًا معتمدًا.\n"
                f"المشاهدات: {v['observations']} "
                f"({v['first_year']}-{v['latest_year']})، الأحدث "
                f"{v['latest_year']} = {v['latest_value_percent']}٪.\n"
                "وجود الملف وحده لا يثبت أن الجدولة مفعلة؛ يلزم تحقق "
                "مالك المستودع من سجل التشغيل. صفر توقعات معتمدة.\n")
    return dict(ok=True, reason=None, text=text,
                latest_year=v["latest_year"],
                latest_value_percent=v["latest_value_percent"],
                approved_forecasts=0)


# ===== V89 مرآة Python: أهداف تقويمية مستقبلية من تاريخ الإصدار =====
def _month_key_89(p):
    m = re.match(r"^(\d{4})-(\d{2})-\d{2}$", str(p or ""))
    return int(m.group(1)) * 12 + int(m.group(2)) - 1 if m else None

def _add_months_89(p, n):
    k = _month_key_89(p)
    if k is None:
        return None
    t = k + n
    return f"{t // 12}-{t % 12 + 1:02d}-01"

def calendar_targets_89(data):
    issue = (data or {}).get("as_of")
    if not _valid_date(issue):
        return dict(issue_date=None, current=None, future=[],
                    approved_forecasts=0)
    cur = issue[:7] + "-01"
    return dict(issue_date=issue,
                current=dict(target_period=cur, kind="current_month"),
                future=[dict(target_period=_add_months_89(cur, n),
                             calendar_months_ahead=n, kind="future")
                        for n in (1, 2, 3)],
                approved_forecasts=0)

def data_age_89(data, last_period, last_available):
    import datetime as _dt
    issue = (data or {}).get("as_of")
    def days(a, b):
        if not (_valid_date(a) and _valid_date(b)):
            return None
        return (_dt.date.fromisoformat(a) - _dt.date.fromisoformat(b)).days
    age = days(issue, last_available)
    level = ("unknown" if age is None else "fresh" if age <= 45
             else "watch" if age <= 75 else "stale")
    return dict(issue_date=issue, last_period=last_period,
                last_available=last_available, age_days=age,
                period_age_days=days(issue, last_period), level=level,
                not_today=True)

_CAL_CACHE_89 = {}

def calendar_forecast_89(core, data, sid, target_period, allow_current=False):
    issue = (data or {}).get("as_of")
    def abstain(kind, ar):
        return dict(id=sid, ok=False, abstained=True, kind=kind,
                    target_period=target_period, issue_date=issue,
                    state="insufficient", point=None, approved_forecasts=0,
                    reason_ar=ar)
    if not _valid_date(issue) or not _valid_date(target_period):
        return abstain("invalid", "تاريخ إصدار/هدف غير صالح — امتناع.")
    cur = issue[:7] + "-01"
    kind = ("current_month" if target_period == cur
            else "future" if target_period > cur else "past")
    if kind == "past":
        return abstain(kind, "هدف ماضٍ عند الإصدار — لا يُعرض كنقطة قادمة.")
    if kind == "current_month" and not allow_current:
        return abstain(kind, "الشهر الجاري: تقدير آني موسوم فقط.")
    s = _core_series_83(core, data, sid)
    if not s or not s.get("history"):
        return abstain(kind, "لا سلسلة مرخصة — امتناع بلا رقم.")
    hist = _dedupe_hist_901(s["history"], issue)
    if len(hist) < 60:
        return abstain(kind, "أقل من 60 نقطة متاحة عند الإصدار — امتناع.")
    last = hist[-1]
    steps = _month_key_89(target_period) - _month_key_89(last[0])
    if steps < 1:
        return abstain(kind, "الهدف لا يبعد خطوة عن آخر بيانات — امتناع.")
    ck = (sid, target_period, issue, hash(json.dumps(hist)))
    if ck in _CAL_CACHE_89:
        return json.loads(json.dumps(_CAL_CACHE_89[ck]))
    bt = ml_backtest_horizons(hist, min_train=60, horizons=(steps,),
                              as_of=issue)
    hz = bt["horizons"][0]
    ranked = [m for m in hz["models"] if m.get("mae") is not None]
    best = ranked[0] if ranked else None
    m0 = next((m for m in ranked if m["model"] == "M0_last_value"), None)
    if not best:
        return abstain(kind, "حالات تقييم غير كافية — امتناع.")
    vals = [x[1] for x in hist]
    try:
        raw = forecast_models()[best["model"]](
            vals, steps, dict(seasonal_period=12))[0]
        if not _finite_any(raw):
            raw = None
    except Exception:
        raw = None
    if raw is None:
        return abstain(kind, "تعذر حساب النقطة — امتناع.")
    unstable = bool(best["mae"] > 0 and abs(raw - last[1]) > 2.5 * best["mae"])
    point_model = "M0_last_value" if unstable else best["model"]
    point = last[1] if unstable else raw
    met = _metrics_84(hz.get("oos"), point_model)
    age = data_age_89(data, last[0], last[2])
    checks = dict(
        n_ge_60=hz["n"] >= 60,
        beats_m0=bool(m0 and best["mae"] < m0["mae"]),
        rel_mae_le_098=bool(m0 and m0["mae"] > 0
                            and best["mae"] / m0["mae"] <= 0.98),
        dir_acc_ge_055=best.get("dir_acc") is not None
        and best["dir_acc"] >= 0.55,
        coverage80_in_range=bool(met and 0.70 <= met["coverage80"] <= 0.90),
        stability_ok=not unstable,
        data_not_stale=age["level"] != "stale",
        significance_dm_placebo=False, untouched_future=False)
    out = dict(
        id=sid, ok=True, abstained=False, kind=kind,
        target_period=target_period, issue_date=issue,
        calendar_months_ahead=_month_key_89(target_period) - _month_key_89(cur),
        effective_steps=steps, last_value=last[1], last_period=last[0],
        last_available=last[2], age=age, unit=s["unit"],
        source=s["source"], licence=s["licence"],
        label_ar=s["label_ar"], label_en=s["label_en"], point=point,
        lo=point - met["q80"] if met else None,
        hi=point + met["q80"] if met else None,
        pct_vs_last=round((point / last[1] - 1) * 100, 3) if last[1] else None,
        point_model=point_model, point_mae=met["mae"] if met else None,
        metrics=met, n=hz["n"], dir_acc=best.get("dir_acc"),
        m0_mae=m0["mae"] if m0 else None, best_model=best["model"],
        best_mae=best["mae"],
        rejected=dict(model=best["model"], raw_point=raw,
                      best_mae=best["mae"]) if unstable else None,
        unstable=unstable, raw_point=raw,
        state=("reference" if best["model"] == "M0_last_value" or unstable
               else "research"),
        evaluation=dict(scope="per_market_per_calendar_target",
                        checks=checks,
                        descriptive_pass=all(
                            v for k, v in checks.items()
                            if k not in ("significance_dm_placebo",
                                         "untouched_future")),
                        approval_eligible=False, approved_forecasts=0),
        approved_forecasts=0)
    _CAL_CACHE_89[ck] = json.loads(json.dumps(out))
    return out

def unified_board_89(core, data, selected_target=None):
    cal = calendar_targets_89(data)
    future = [t["target_period"] for t in cal["future"]]
    selected = selected_target if selected_target in future else (
        future[0] if future else None)
    cards = []
    for mid, ar, en in [("brent", "البترول (برنت)", "Oil (Brent)"),
                        ("gold", "الذهب العالمي", "Gold (global)"),
                        ("lng_japan", "الغاز المسال (اليابان)", "LNG (Japan)"),
                        ("usd_egp_monthly", "الدولار مقابل الجنيه — شهري IMF",
                         "USD/EGP — monthly IMF")]:
        fut = calendar_forecast_89(core, data, mid, selected)
        cur = calendar_forecast_89(
            core, data, mid,
            cal["current"]["target_period"] if cal["current"] else None,
            allow_current=True)
        cards.append(dict(
            id=mid, label_ar=ar, label_en=en, unit=fut.get("unit"),
            last_value=fut.get("last_value"),
            last_period=fut.get("last_period"),
            last_available=fut.get("last_available"), age=fut.get("age"),
            source=fut.get("source"), licence=fut.get("licence"),
            current_month_estimate=cur if cur.get("ok") else None,
            next=fut if fut.get("ok") else None,
            future=[calendar_forecast_89(core, data, mid, t)
                    for t in future],
            state=fut.get("state", "insufficient")))
    return dict(issue_date=cal["issue_date"], current_month=cal["current"],
                future_targets=cal["future"], selected_target=selected,
                cards=cards, approved_forecasts=0)

def registry_89(core, data, issued=()):
    u = unified_board_89(core, data)
    entries = []
    for c in u["cards"]:
        for f in c["future"]:
            if not f.get("ok"):
                continue
            entries.append(dict(
                market=c["id"], issued_at=u["issue_date"],
                target_period=f["target_period"],
                calendar_months_ahead=f["calendar_months_ahead"],
                effective_steps=f["effective_steps"],
                horizon_months=f["effective_steps"],
                model=f["point_model"], point_model=f["point_model"],
                rejected_model=f["rejected"]["model"] if f["rejected"] else None,
                raw_point=f["rejected"]["raw_point"] if f["rejected"] else None,
                origin_period=f["last_period"],
                origin_available=f["last_available"],
                age_days=f["age"]["age_days"], point=f["point"],
                lo=f["lo"], hi=f["hi"], state=f["state"],
                evaluation=f["evaluation"], actual=None, error=None,
                status="awaiting_actual"))
    seen, out = set(), []
    for e in list(issued or ()) + entries:
        if not isinstance(e, dict):
            continue
        if e.get("market") not in ("brent", "gold", "lng_japan",
                                   "usd_egp_monthly") \
           or not _valid_date(e.get("target_period")) \
           or isinstance(e.get("point"), bool) \
           or not isinstance(e.get("point"), (int, float)) \
           or not math.isfinite(e["point"]) or abs(e["point"]) > 1e5:
            continue
        key = (e.get("market"), e.get("target_period"),
               e.get("issued_at", e.get("issuedAt")))
        if key in seen:
            continue
        seen.add(key)
        out.append(json.loads(json.dumps(e)))
    return dict(entries=out, immutable=True, persisted=False,
                issue_date=u["issue_date"], approved_forecasts=0)

def acceptance_89(core, data):
    u = unified_board_89(core, data)
    r = registry_89(core, data)
    items = [
        ("future_targets_after_issue_month", len(u["future_targets"]) == 3
            and bool(u["current_month"]) and all(
            t["target_period"] > u["current_month"]["target_period"]
            for t in u["future_targets"])),
        ("no_past_target_as_next", bool(u["current_month"]) and all(
            c["next"] and c["next"]["target_period"]
            > u["current_month"]["target_period"] for c in u["cards"])),
        ("unified_source_four_cards", len(u["cards"]) == 4 and all(
            c["last_value"] is not None and c["next"] for c in u["cards"])),
        ("usd_age_warning", bool(u["cards"][3].get("age"))
            and u["cards"][3]["age"]["level"] == "stale"),
        ("registry_all_future_targets", len(r["entries"]) == 12),
        ("approved_forecasts_zero", u["approved_forecasts"] == 0),
        ("scheduled_update_active", False),
        ("daily_usd_licensed", False), ("real_users_tested", False),
        ("independent_security_review", False),
        ("government_approval", False)]
    return dict(verdict="VERIFIED WITH LIMITATIONS",
                passed=[k for k, v in items if v],
                open=[k for k, v in items if not v],
                issue_date=u["issue_date"],
                selected_target=u["selected_target"],
                approved_forecasts=0)

# توحيد اللوحة/السجل القديمين على المصدر التقويمي الجديد
_market_board_82_pre89 = market_board_82
def market_board_82(core, data):  # noqa: F811
    u = unified_board_89(core, data)
    cards = []
    for c in u["cards"]:
        nxt = dict(c["next"]) if c["next"] else None
        if nxt:
            nxt["best_model"] = nxt["point_model"]
            nxt["horizon_months"] = nxt["effective_steps"]
            nxt["target_period"] = nxt["target_period"]
        cards.append(dict(id=c["id"], label_ar=c["label_ar"],
                          label_en=c["label_en"], unit=c["unit"],
                          last_value=c["last_value"],
                          last_period=c["last_period"],
                          last_available=c["last_available"],
                          age=c["age"],
                          current_month_estimate=c["current_month_estimate"],
                          next=nxt, state=c["state"], source=c["source"],
                          licence=c["licence"]))
    return dict(cards=cards, approved_forecasts=0,
                issue_date=u["issue_date"],
                selected_target=u["selected_target"],
                slogan_ar="نتوقّع التغيّر، نقيس الأثر، وندعم القرار")

_forecast_registry_86_pre89 = forecast_registry_86
def forecast_registry_86(core, data, issued=()):  # noqa: F811
    return registry_89(core, data, issued)

# V91: الشهر المختار في حزمة التقرير + عقد التواريخ (مرآة JS)
def date_contract_91(data):
    return dict(issue_date=(data or {}).get("as_of"),
                snapshot=(data or {}).get("snapshot_id"),
                forecast_core_file_assembled="2026-12-23",
                note_ar="تاريخ إصدار التوقع هو تاريخ معرفة اللقطة؛ تاريخ تجميع ملف البيانات (23 ديسمبر) إعداد ملف فقط وليس بيانات أحدث ولا إصدارًا جديدًا.",
                approved_forecasts=0)

def report_pack_91(core, data, selected_target=None):
    """حزمة تقرير للأسواق الأربعة عند الشهر المختار نفسه؛ كل صيغة
    نصية تحمل الشهر المختار وتاريخ الإصدار ونقطة كل سوق ونموذجها."""
    u = unified_board_89(core, data, selected_target)
    target, issue = u["selected_target"], u["issue_date"]
    rows = []
    for c in u["cards"]:
        n = c["next"]
        rows.append([c["id"], c["last_period"], c["last_value"], target,
                     round(n["point"], 3) if n else "",
                     round(n["lo"], 3) if n and n["lo"] is not None else "",
                     round(n["hi"], 3) if n and n["hi"] is not None else "",
                     n["state"] if n else "insufficient",
                     n["point_model"] if n else "", issue])
    head = ["market", "last_period", "last", "target", "point",
            "band_lo", "band_hi", "state", "model", "issue_date"]
    csv = "\n".join([",".join(head)]
                    + [",".join(str(x) for x in r) for r in rows]
                    + ["selected_target," + str(target),
                       "issue_date," + str(issue)]) + "\n"
    lines = ["بوصلة الاقتصاد — حزمة تقرير",
             f"تاريخ إصدار التوقع {issue} | شهر التوقع المختار {target}",
             date_contract_91(data)["note_ar"],
             "صفر توقعات معتمدة. لا اعتماد حكومي/تشغيلي."]
    for c, r in zip(u["cards"], rows):
        n = c["next"]
        lines.append(
            f"{c['label_ar']}: {c['last_value']} ({c['last_period']}) -> "
            f"{r[4]} ({target}) [{r[5]}-{r[6]}] {r[7]} {r[8]}"
            if n else f"{c['label_ar']}: امتناع لهدف {target}.")
    one_page = "\n".join(lines)
    payload = dict(issue_date=issue, selected_target=target,
                   date_contract=date_contract_91(data),
                   approved_forecasts=0,
                   markets=[dict(id=c["id"], last_value=c["last_value"],
                                 last_period=c["last_period"],
                                 next=(dict(target_period=c["next"]["target_period"],
                                            point=c["next"]["point"],
                                            lo=c["next"]["lo"],
                                            hi=c["next"]["hi"],
                                            point_model=c["next"]["point_model"],
                                            state=c["next"]["state"])
                                       if c["next"] else None))
                            for c in u["cards"]])
    return dict(ok=True, approved_forecasts=0, issue_date=issue,
                selected_target=target, one_page=one_page, csv=csv,
                comparison=csv,
                json=json.dumps(payload, ensure_ascii=False, indent=2),
                sheets=[dict(name="الأسواق", lines=[
                    "الشهر_المختار\t" + str(target),
                    "تاريخ_الإصدار\t" + str(issue),
                    "\t".join(head)]
                    + ["\t".join(str(x) for x in r) for r in rows])],
                slides=[dict(title="الأسواق الأربعة — " + str(target),
                             lines=lines[1:])])
