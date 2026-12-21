"""بوصلة الاقتصاد — محركات Python مكافئة لنسخة GitHub التفاعلية.

بحثي فقط: بيانات مرخصة/افتراضية موسومة، صفر توقعات معتمدة،
لا اعتماد تشغيلي/حكومي. يعمل بلا مكتبات خارجية (stdlib فقط).

تشغيل:  python3 economic_compass.py            # أمثلة مرجعية + ML على data.json إن وجد
"""
from __future__ import annotations
import json, math, os, sys

def decompose(q0,p0,fx0,q1,p1,fx1):
    """تفكيك مغلق لعبء الطاقة (مليار جنيه): سعر+صرف+كمية+تفاعل=إجمالي."""
    for v in (q0,p0,fx0,q1,p1,fx1):
        if isinstance(v,bool) or not isinstance(v,(int,float)) or v!=v or v in (float("inf"),float("-inf")) or v<0:
            raise ValueError("decompose: finite >= 0 inputs")
    base, scen = q0*p0*fx0, q1*p1*fx1
    price, fx, qty = q0*(p1-p0)*fx0, q0*p0*(fx1-fx0), (q1-q0)*p0*fx0
    inter = (scen-base) - price - fx - qty
    k = 1/1000  # كمية بالمليون -> مليار
    return dict(base=base*k, scen=scen*k, delta=(scen-base)*k,
                price=price*k, fx=fx*k, qty=qty*k, inter=inter*k)

def oil_ref():  return decompose(30,75,50,30,95,55)   # 44.25 = 30+11.25+3
def gas_ref():  return decompose(21,10,50,21,14,55)   # 5.67 = 4.2+1.05+0.42

def fx_ref(fin=0.0, fin_month=1, extra=0.0):
    """سيولة دولارية افتراضية: فجوة 2.744 وذروة 7.014 شهر 3 (بلا ازدواج طاقة).
    إفصاح الذروة: 7.014 بتوقيت مسطح عند المرجع مقابل 7.177 بتقويم المحرك
    المجمد، والفرق 0.163 معلن للمطابقة؛ ذروة السيناريو تتحرك مع extra."""
    if isinstance(fin,bool) or not isinstance(fin,(int,float)) or fin!=fin or fin in (float("inf"),float("-inf")) or fin<0 \
       or isinstance(extra,bool) or not isinstance(extra,(int,float)) or extra!=extra or extra in (float("inf"),float("-inf")) \
       or not isinstance(fin_month,int) or isinstance(fin_month,bool) or not 1<=fin_month<=6:
        raise ValueError("fx_ref: fin finite>=0, extra finite, fin_month int 1-6")
    resources, uses = 34.4, 37.144 + extra
    gap = uses - resources
    monthly = [m + extra/6 for m in (1.2, 2.4, 3.414, -1.5, -1.2, -1.57)]  # extra موزع على 6 أشهر
    cum = 0.0; peak = float("-inf"); peak_month = 0; rows = []
    for i, m in enumerate(monthly, 1):
        cum += m
        if cum > peak: peak, peak_month = cum, i
        rows.append(dict(month=i, flow=m, cum=cum,
                         after_fin=cum - (fin if i >= fin_month else 0)))
    return dict(resources=resources, uses=uses, gap=gap, fin=fin, fin_month=fin_month,
                residual=max(0.0, gap-fin), peak=peak, peak_month=peak_month, rows=rows,
                peak_frozen_calendar=7.177, peak_diff_at_reference=0.163, peak_diff=round(7.177-peak,3), peak_ref_flat=7.014,
                shocks=dict(suez=-0.6, tourism=-1.5, remit=-1.5, total=-3.6))

REF_ENERGY_BILL_USD = 3.144  # 30M*95$ + 21M*14$ — داخل استخدامات fx_ref أصلًا
def whatif(oil_shock=20.0, gas_shock=40.0, fx_shock=10.0, fin=2.0, fin_month=5):
    """ماذا لو بلا ازدواج: الإضافة = فاتورة سيناريو المستخدم بالدولار − 3.144.
    عند الصدمات المرجعية (نفط +26.667%، غاز +40%) الفجوة 2.744. صدمة الصرف
    تغيّر العبء بالجنيه لا الاحتياج بالدولار."""
    oil = decompose(30,75,50,30,75*(1+oil_shock/100),50*(1+fx_shock/100))
    gas = decompose(21,10,50,21,10*(1+gas_shock/100),50*(1+fx_shock/100))
    bill_usd = (30*75*(1+oil_shock/100) + 21*10*(1+gas_shock/100)) / 1000
    extra = bill_usd - REF_ENERGY_BILL_USD
    return dict(oil=oil, gas=gas, bill_usd=bill_usd, extra_usd=extra,
                fx=fx_ref(fin=fin, fin_month=fin_month, extra=extra))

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
    return lambda: level + phi*trend

def ml_backtest(values, min_train=60):
    """تحذير: بلا فحص إتاحة — نقطي فقط؛ استخدم ml_backtest_avail للفترات."""
    vals = list(values) if isinstance(values, (list, tuple)) else []
    models = {
        "M0_last_value": lambda h: h[-1],
        "Drift": lambda h: h[-1] + (h[-1]-h[0]) / max(1, len(h)-1),
        "MA3": lambda h: sum(h[-3:]) / 3 if len(h) >= 3 else h[-1],
        "Holt_damped": lambda h: f() if (f := holt_damped(h)) else h[-1],
        "Ridge_lag3": lambda h: f(h) if (f := ridge_lag(h[-120:])) else h[-1],
    }
    errs = {k: [] for k in models}
    for i in range(max(3, int(min_train) if isinstance(min_train, (int, float)) else 0), len(vals)):
        hist, actual = vals[:i], vals[i]
        if not _finite_any(actual) or any(not _finite_any(v) for v in hist):
            continue  # NaN لا يُصفّى صامتًا بتقليص التاريخ
        for name, fn in models.items():
            pred = fn(hist)
            if math.isfinite(pred): errs[name].append(abs(pred-actual))
    out = [dict(model=k, n=len(e), mae=(sum(e)/len(e) if e else None))
           for k, e in errs.items()]
    return sorted(out, key=lambda r: r["mae"] if r["mae"] is not None else 1e18)

def ml_backtest_avail(points, min_train=40):
    """أصل التوقع = بداية فترة الهدف. fail-closed: نقطة بلا available_date
    صالح تُستبعد؛ نسخ الفترة كما كان معروفًا عند الأصل (أحدث available_date
    < period_start للهدف)؛ الفعلي أحدث نسخة إجمالًا؛ إبطاءات تقويمية
    متتالية فقط أو تُستبعد الخطوة عند فجوة إتاحة/تقويم."""
    clean = [list(p) for p in (points or [])
             if isinstance(p, (list, tuple)) and len(p) >= 3
             and _valid_date(p[0]) and _valid_date(p[2]) and _finite_any(p[1])]
    periods = sorted({p[0] for p in clean})
    step_months = None
    if len(periods) > 1 and all(d[8:] == "01" for d in periods):
        keys = [int(d[:4])*12 + int(d[5:7]) - 1 for d in periods]
        diffs = [b - a for a, b in zip(keys, keys[1:]) if b - a > 0]
        if diffs:
            step_months = min(diffs)
    def consecutive(a, b):
        if step_months:
            ka = int(a[:4])*12 + int(a[5:7]) - 1
            kb = int(b[:4])*12 + int(b[5:7]) - 1
            return kb - ka == step_months and a[8:] == b[8:]
        import datetime
        return (datetime.date.fromisoformat(b)
                - datetime.date.fromisoformat(a)).days == 1
    models = {
        "M0_last_value": lambda h: h[-1],
        "Drift": lambda h: h[-1] + (h[-1]-h[0]) / max(1, len(h)-1),
        "MA3": lambda h: sum(h[-3:])/3 if len(h) >= 3 else h[-1],
        "Holt_damped": lambda h: f() if (f := holt_damped(h)) else h[-1],
        "Ridge_lag3": lambda h: f(h) if (f := ridge_lag(h[-120:])) else h[-1],
    }
    errs = {k: [] for k in models}
    need = max(3, int(min_train) if isinstance(min_train, (int, float)) else 0)
    excluded = 0
    for target in periods:
        vintages = sorted([p for p in clean if p[0] == target], key=lambda p: p[2])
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
            if consecutive(known[i][0], run[0][0]):
                run.insert(0, known[i])
            else:
                break
        if len(run) < need:
            excluded += 1
            continue
        hist = [x[1] for x in run]
        for name, fn in models.items():
            pred = fn(hist)
            if math.isfinite(pred):
                errs[name].append(abs(pred - actual))
    out = [dict(model=k, n=len(e), mae=(sum(e)/len(e) if e else None))
           for k, e in errs.items()]
    out.sort(key=lambda r: r["mae"] if r["mae"] is not None else 1e18)
    for r in out:
        r["excluded_steps"] = excluded
    return out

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


