#!/usr/bin/env python3
"""V91 Track C — تقييم متعدد المتغيرات صادق (بحثي فقط، صفر توقعات معتمدة).

يقارن Ridge/ElasticNet بمحركات عبر-سوقية مبطأة من data/forecast-core.json
ضد M0 (آخر قيمة) وRidge أحادي (عزل مكسب التعدد)، على نفس الحالات،
walk-forward واعٍ بالإتاحة:
- أصل الحالة = تاريخ إتاحة قيمة شهر الأصل للسلسلة الهدف.
- أي محرك يدخل فقط بملاحظة period <= origin وavailable_date <= origin_date،
  وبحداثة <= 3 أشهر وإلا مفقود (مؤشر فقد + إحلال صفر = لا تغير).
- تدريب كل إعادة ملاءمة (كل 6 أصول، نافذة متسعة) يستخدم فقط عينات
  هدفها متاح فعليًا قبل أصل إعادة الملاءمة (purge/embargo ضمني بالإتاحة)،
  والتقييس بإحصاءات التدريب فقط.
- فرط-معلمات مختارة nested داخل التدريب فقط عند كل إعادة ملاءمة (تحقق آخر 36 عينة مع purge)، لا على نافذة التقييم؛ ونموذج حساسية ثابت alpha=10 معلن.
- الهدف log(y_{o+h}/y_o)، والتنبؤ y_o*exp(.) مقصوص عند ±0.7 لوغاريتمي.
numpy فقط (لا sklearn في البيئة) — Ridge مغلق وElasticNet تنسيق نزولي،
حتمي بلا بذرة عشوائية. يكتب data/multivariate-v91.json وV91-MULTIVARIATE-AR.md
(كل أرقام التقرير مولدة من النتائج، لا أرقام مكتوبة يدويًا).
تشغيل: python3 tools/multivariate_v91.py
"""
from __future__ import annotations
import bisect, json, math, os
from datetime import date

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "data", "forecast-core.json")
OUT_JSON = os.path.join(ROOT, "data", "multivariate-v91.json")
OUT_MD = os.path.join(ROOT, "V91-MULTIVARIATE-AR.md")

TARGETS = ["brent", "gold", "europe_gas", "henryhub", "usd_egp_monthly"]
# كل السلاسل الشهرية عدا السنوية والمشتقات الحتمية (غرام الذهب = ذهب×صرف)
DRIVERS = ["brent", "wti", "gold", "henryhub", "europe_gas", "usd_egp_monthly",
           "egypt_cpi_yoy_monthly", "egypt_reserves_ex_gold_monthly",
           "egypt_policy_rate_related_monthly", "egypt_tbill_yield_monthly"]
RATE_LIKE = {"egypt_cpi_yoy_monthly", "egypt_policy_rate_related_monthly",
             "egypt_tbill_yield_monthly"}  # فروق نقاط مئوية/100 لا لوغاريتم
HORIZONS_BASE = [1, 2, 3, 4]
HORIZONS_EXTRA = {"usd_egp_monthly": [5, 6, 7]}  # آخرها 2026-08: يناير27=خطوة5
TEST_ORIGIN_MIN = 2014 * 12 + 0          # أصول اختبار من 2014-01
MIN_TRAIN = 72
REFIT_EVERY = 6
FRESH_MAX_LAG = 3                        # أشهر بين فترة المحرك والأصل
CLIP_LOG = 0.7
RIDGE_ALPHA = 10.0
ELASTIC_ALPHA, ELASTIC_L1 = 0.005, 0.5
CONFORMAL_MIN_CAL = 30
# نوافذ أزمة مسماة (تقسيم وصفي ex-post حسب شهر الهدف، ليس إشارة قابلة للتداول)
CRISIS_WINDOWS = [("2016-11", "2017-06", "تعويم الجنيه"),
                  ("2020-02", "2020-12", "كوفيد"),
                  ("2022-02", "2022-12", "صدمة طاقة أوكرانيا"),
                  ("2023-10", "2024-12", "حرب إقليمية/تحرير سعر الصرف 2024")]
MODELS = ["M0_last_value", "uni_ridge", "multi_ridge", "multi_elastic",
          "multi_ridge_fixed_a10"]
RIDGE_GRID = [1.0, 10.0, 100.0, 1000.0]
ELASTIC_GRID = [0.001, 0.005, 0.02, 0.1]
FEAT_CACHE = {}


def pidx(period: str) -> int:
    return int(period[:4]) * 12 + int(period[5:7]) - 1


def pstr(idx: int) -> str:
    return f"{idx // 12:04d}-{idx % 12 + 1:02d}-01"


def dparse(s: str) -> date:
    y, m, d = map(int, s.split("-"))
    return date(y, m, d)


class Series:
    def __init__(self, sid, raw):
        self.id, self.raw = sid, raw
        self.by_period = {}
        for period, value, avail in raw["history"]:
            self.by_period[pidx(period)] = (float(value), dparse(avail))
        self.periods = sorted(self.by_period)
        assert len(self.periods) == len(raw["history"]), sid

    def asof_period(self, origin_idx, origin_date):
        """أحدث فترة <= الأصل ومتاحة <= تاريخ الأصل، وإلا None."""
        i = bisect.bisect_right(self.periods, origin_idx) - 1
        while i >= 0:
            p = self.periods[i]
            if self.by_period[p][1] <= origin_date:
                return p
            i -= 1
        return None

    def change(self, p, k):
        """تغير k شهر عند الفترة p (لوغاريتمي أو نقاط/100) أو NaN."""
        if p is None or p not in self.by_period or (p - k) not in self.by_period:
            return float("nan")
        v, v0 = self.by_period[p][0], self.by_period[p - k][0]
        if self.id in RATE_LIKE:
            return (v - v0) / 100.0
        return math.log(v / v0) if v > 0 and v0 > 0 else float("nan")


def feature_row(series, target_id, origin_idx, origin_date):
    """(قيم, أسماء, مؤشرات فقد) — محركات مبطأة متاحة فقط عند الأصل."""
    vals, names = [], []
    for sid in DRIVERS:
        s = series[sid]
        p = s.asof_period(origin_idx, origin_date)
        fresh = p is not None and origin_idx - p <= FRESH_MAX_LAG
        for k in (1, 3):
            vals.append(s.change(p, k) if fresh else float("nan"))
            names.append(f"{sid}_chg{k}")
        vals.append(0.0 if fresh else 1.0)
        names.append(f"{sid}_missing")
    # سمات ذاتية إضافية عند أصل الهدف نفسه
    t = series[target_id]
    chg1 = [t.change(origin_idx - j, 1) for j in range(6)]
    vol6 = (float(np.std([c for c in chg1 if math.isfinite(c)]))
            if sum(math.isfinite(c) for c in chg1) >= 4 else float("nan"))
    last12 = [t.by_period[origin_idx - j][0] for j in range(12)
              if (origin_idx - j) in t.by_period]
    if len(last12) == 12:
        dev12 = ((t.by_period[origin_idx][0] - float(np.mean(last12))) / 100.0
                 if target_id in RATE_LIKE
                 else math.log(t.by_period[origin_idx][0] / float(np.mean(last12))))
    else:
        dev12 = float("nan")
    for name, v in (("own_vol6", vol6), ("own_dev12", dev12),
                    ("own_chg12", t.change(origin_idx, 12))):
        vals.append(v); names.append(name)
    return vals, names


def own_indices(names, target_id):
    return [i for i, n in enumerate(names)
            if n.startswith(target_id + "_") or n.startswith("own_")]


def fit_ridge(X, y, alpha):
    mu, sd = X.mean(0), X.std(0)
    sd = np.where(sd > 1e-12, sd, 1.0)
    Xs, ym = (X - mu) / sd, y.mean()
    w = np.linalg.solve(Xs.T @ Xs + alpha * np.eye(X.shape[1]),
                        Xs.T @ (y - ym))
    return (mu, sd, ym, w)


def fit_elastic(X, y, alpha, l1, iters=500, tol=1e-8):
    mu, sd = X.mean(0), X.std(0)
    sd = np.where(sd > 1e-12, sd, 1.0)
    Xs, ym = (X - mu) / sd, y.mean()
    yc = y - ym
    n, p = Xs.shape
    w = np.zeros(p)
    r = yc.copy()
    col_sq = (Xs ** 2).sum(0) / n
    for _ in range(iters):
        delta = 0.0
        for j in range(p):
            if col_sq[j] <= 1e-15:
                continue
            r += Xs[:, j] * w[j]
            rho = float(Xs[:, j] @ r) / n
            denom = col_sq[j] + alpha * (1 - l1)
            new = math.copysign(max(abs(rho) - alpha * l1, 0.0), rho) / denom
            delta = max(delta, abs(new - w[j]))
            w[j] = new
            r -= Xs[:, j] * w[j]
        if delta < tol:
            break
    return (mu, sd, ym, w)


def predict(model, x):
    mu, sd, ym, w = model
    return float(ym + ((x - mu) / sd) @ w)


def dm_test(err_m0, err_model, h):
    """DM على فرق خسارة القيمة المطلقة؛ موجب = النموذج أفضل. NW lag=h."""
    d = np.abs(err_m0) - np.abs(err_model)
    n = len(d)
    if n < 20:
        return None, None
    dc = d - d.mean()
    var = float(dc @ dc) / n
    for lag in range(1, h + 1):
        if lag >= n:
            break
        wgt = 1 - lag / (h + 1)
        var += 2 * wgt * float(dc[lag:] @ dc[:-lag]) / n
    if var <= 0:
        return None, None
    stat = float(d.mean() / math.sqrt(var / n))
    p = math.erfc(abs(stat) / math.sqrt(2))
    return stat, p


def conformal(cases, level):
    """split-conformal تتابعي: معايرة بأخطاء لوغاريتمية سابقة فقط."""
    cal, hits, widths, rel = [], 0, [], []
    for c in cases:
        if len(cal) >= CONFORMAL_MIN_CAL:
            s = sorted(cal)
            k = min(math.ceil((len(s) + 1) * level), len(s))
            q = s[k - 1]
            lo, hi = c["pred"] * math.exp(-q), c["pred"] * math.exp(q)
            hits += lo <= c["actual"] <= hi
            widths.append(hi - lo)
            rel.append((hi - lo) / c["pred"] * 100)
        cal.append(abs(math.log(c["actual"] / c["pred"])))
    if not widths:
        return {"n": 0, "coverage_pct": None, "mean_width": None,
                "mean_rel_width_pct": None}
    return {"n": len(widths), "coverage_pct": hits / len(widths) * 100,
            "mean_width": float(np.mean(widths)),
            "mean_rel_width_pct": float(np.mean(rel))}


def subset_metrics(cases, key):
    sub = [c for c in cases if c[key]]
    if not sub:
        return {"n": 0, "mae": None, "m0_mae_same": None, "rel_mae": None}
    mae = float(np.mean([abs(c["actual"] - c["pred"]) for c in sub]))
    m0 = float(np.mean([abs(c["actual"] - c["m0"]) for c in sub]))
    return {"n": len(sub), "mae": mae, "m0_mae_same": m0,
            "rel_mae": mae / m0 if m0 else None}


def select_alpha(kind, X, y, train_o, t, h, grid, default):
    """اختيار alpha داخل التدريب فقط: تحقق آخر 36 عينة، وتدريب داخلي
    مُطهَّر (purged) بإتاحة أصل أول عينة تحقق. لا يلمس حالات الاختبار إطلاقًا."""
    if len(train_o) < 90:
        return default
    val_o = train_o[-36:]
    first_val_date = t.by_period[val_o[0]][1]
    inner = [i for i, oo in enumerate(train_o)
             if oo + h <= val_o[0]
             and t.by_period[oo + h][1] <= first_val_date]
    if len(inner) < 50:
        return default
    val_idx = list(range(len(train_o) - 36, len(train_o)))
    best, best_mae = default, None
    for alpha in grid:
        model = (fit_ridge(X[inner], y[inner], alpha) if kind == "ridge"
                 else fit_elastic(X[inner], y[inner], alpha, ELASTIC_L1,
                                  iters=300))
        errs = []
        for i in val_idx:
            raw = predict(model, X[i])
            pred = t.by_period[train_o[i]][0] * math.exp(
                max(-CLIP_LOG, min(CLIP_LOG, raw)))
            errs.append(abs(t.by_period[train_o[i] + h][0] - pred))
        mae = float(np.mean(errs))
        if best_mae is None or mae < best_mae:
            best, best_mae = alpha, mae
    return best


def evaluate(series, target_id, h):
    t = series[target_id]
    origins = [o for o in t.periods
               if o >= TEST_ORIGIN_MIN and (o + h) in t.by_period]
    # صفوف سمات لكل أصل ممكن (تدريب+اختبار) مرة واحدة
    def feats(o):
        key = (target_id, o)
        if key not in FEAT_CACHE:
            FEAT_CACHE[key] = feature_row(series, target_id, o,
                                          t.by_period[o][1])[0]
        return FEAT_CACHE[key]

    names = feature_row(series, target_id, origins[0],
                        t.by_period[origins[0]][1])[1]
    own_idx = own_indices(names, target_id)
    # مؤشر نظام ex-ante: vol6 الحالي > وسيط متسع لقيم vol6 حتى الأصل
    vol_i = names.index("own_vol6")
    vol_hist = [(o, feats(o)[vol_i]) for o in t.periods
                if math.isfinite(feats(o)[vol_i])]

    def high_vol(o):
        past = [v for oo, v in vol_hist if oo <= o]
        if len(past) < 36 or not math.isfinite(feats(o)[vol_i]):
            return None
        return feats(o)[vol_i] > float(np.median(past))

    crisis_idx = [(pidx(a), pidx(b)) for a, b, _ in CRISIS_WINDOWS]
    fitted, cases, train_ns, chosen_alphas = {}, [], [], []
    for pos, o in enumerate(origins):
        if pos % REFIT_EVERY == 0 or not fitted:
            odate = t.by_period[o][1]
            # عينات تدريب: هدفها متاح فعليًا <= تاريخ أصل إعادة الملاءمة
            train_o = [oo for oo in t.periods
                       if (oo + h) in t.by_period
                       and t.by_period[oo + h][1] <= odate
                       and oo + h <= o]
            if len(train_o) < MIN_TRAIN:
                continue
            X = np.array([[0.0 if not math.isfinite(v) else v
                           for v in feats(oo)] for oo in train_o])
            y = np.array([math.log(t.by_period[oo + h][0]
                                   / t.by_period[oo][0]) for oo in train_o])
            a_uni = select_alpha("ridge", X[:, own_idx], y, train_o, t, h,
                                 RIDGE_GRID, RIDGE_ALPHA)
            a_ridge = select_alpha("ridge", X, y, train_o, t, h,
                                   RIDGE_GRID, RIDGE_ALPHA)
            a_el = select_alpha("elastic", X, y, train_o, t, h,
                                ELASTIC_GRID, ELASTIC_ALPHA)
            chosen_alphas.append({"origin": pstr(o), "uni_ridge": a_uni,
                                  "multi_ridge": a_ridge,
                                  "multi_elastic": a_el})
            fitted = {
                "uni_ridge": (fit_ridge(X[:, own_idx], y, a_uni), own_idx),
                "multi_ridge": (fit_ridge(X, y, a_ridge), None),
                "multi_elastic": (fit_elastic(X, y, a_el, ELASTIC_L1), None),
                "multi_ridge_fixed_a10": (fit_ridge(X, y, RIDGE_ALPHA), None),
            }
            train_ns.append(len(train_o))
        if not fitted:
            continue
        x = np.array([0.0 if not math.isfinite(v) else v for v in feats(o)])
        y0, actual = t.by_period[o][0], t.by_period[o + h][0]
        preds, clips = {"M0_last_value": y0}, {}
        for m in MODELS[1:]:
            model, idx = fitted[m]
            raw = predict(model, x[idx] if idx is not None else x)
            clips[m] = abs(raw) > CLIP_LOG
            preds[m] = y0 * math.exp(max(-CLIP_LOG, min(CLIP_LOG, raw)))
        hv = high_vol(o)
        cases.append({
            "origin": pstr(o), "target": pstr(o + h), "origin_value": y0,
            "actual": actual, "preds": preds, "clips": clips,
            "crisis": any(a <= o + h <= b for a, b in crisis_idx),
            "high_vol_regime": hv,
        })
    # مقاييس لكل نموذج على نفس الحالات تمامًا
    models_out = {}
    m0_err = np.array([c["actual"] - c["preds"]["M0_last_value"]
                       for c in cases])
    m0_mae = float(np.mean(np.abs(m0_err)))
    for m in MODELS:
        mc = [{"actual": c["actual"], "pred": c["preds"][m],
               "m0": c["preds"]["M0_last_value"], "crisis": c["crisis"],
               "normal": not c["crisis"],
               "high_vol": c["high_vol_regime"] is True,
               "low_vol": c["high_vol_regime"] is False} for c in cases]
        err = np.array([c["actual"] - c["pred"] for c in mc])
        mae = float(np.mean(np.abs(err)))
        dir_cases = [(c["preds"][m] - c["origin_value"],
                      c["actual"] - c["origin_value"]) for c in cases]
        dir_cases = [(a, b) for a, b in dir_cases if a != 0 and b != 0]
        stat, p = (None, None) if m == "M0_last_value" else dm_test(m0_err, err, h)
        models_out[m] = {
            "n": len(cases), "mae": mae,
            "rmse": float(np.sqrt(np.mean(err ** 2))),
            "bias": float(np.mean([c["pred"] - c["actual"] for c in mc])),
            "rel_mae_vs_m0": mae / m0_mae, "beats_m0": mae < m0_mae,
            "dm_stat_vs_m0": stat, "dm_p_vs_m0": p,
            "dir_acc": (float(np.mean([(a > 0) == (b > 0)
                                       for a, b in dir_cases]))
                        if dir_cases else None),
            "dir_n": len(dir_cases),
            "conformal80": conformal(mc, 0.80),
            "conformal90": conformal(mc, 0.90),
            "crisis": subset_metrics(mc, "crisis"),
            "normal": subset_metrics(mc, "normal"),
            "high_vol_regime": subset_metrics(mc, "high_vol"),
            "low_vol_regime": subset_metrics(mc, "low_vol"),
            "clips": int(sum(c["clips"].get(m, False) for c in cases)),
        }
    return {
        "horizon_steps": h, "n_cases": len(cases),
        "target_first": cases[0]["target"], "target_last": cases[-1]["target"],
        "train_n_first_refit": train_ns[0], "train_n_last_refit": train_ns[-1],
        "chosen_alphas_nested": chosen_alphas,
        "models": models_out,
        "cases": [{"origin": c["origin"], "target": c["target"],
                   "actual": round(c["actual"], 6),
                   "crisis": c["crisis"],
                   "high_vol_regime": c["high_vol_regime"],
                   **{m: round(c["preds"][m], 6) for m in MODELS}}
                  for c in cases],
    }, names


def latest_research(series, target_id, horizons):
    """تقدير بحثي من آخر أصل (غير معتمد) + عرض كونفورمال من بقايا التقييم."""
    t = series[target_id]
    o = t.periods[-1]
    odate = t.by_period[o][1]
    names = feature_row(series, target_id, o, odate)[1]
    own_idx = own_indices(names, target_id)
    x = np.array([0.0 if not math.isfinite(v) else v
                  for v in feature_row(series, target_id, o, odate)[0]])
    out = {}
    for h in horizons:
        train_o = [oo for oo in t.periods
                   if (oo + h) in t.by_period
                   and t.by_period[oo + h][1] <= odate]
        def _feats(oo):
            key = (target_id, oo)
            if key not in FEAT_CACHE:
                FEAT_CACHE[key] = feature_row(
                    series, target_id, oo, t.by_period[oo][1])[0]
            return FEAT_CACHE[key]
        X = np.array([[0.0 if not math.isfinite(v) else v for v in _feats(oo)]
                      for oo in train_o])
        y = np.array([math.log(t.by_period[oo + h][0]
                               / t.by_period[oo][0]) for oo in train_o])
        y0 = t.by_period[o][0]
        est = {"target_period": pstr(o + h), "train_n": len(train_o),
               "M0_last_value": y0}
        a_uni = select_alpha("ridge", X[:, own_idx], y, train_o, t, h,
                             RIDGE_GRID, RIDGE_ALPHA)
        a_ridge = select_alpha("ridge", X, y, train_o, t, h,
                               RIDGE_GRID, RIDGE_ALPHA)
        a_el = select_alpha("elastic", X, y, train_o, t, h,
                            ELASTIC_GRID, ELASTIC_ALPHA)
        est["chosen_alphas_nested"] = {"uni_ridge": a_uni,
                                       "multi_ridge": a_ridge,
                                       "multi_elastic": a_el}
        for m, model, idx in (
                ("uni_ridge", fit_ridge(X[:, own_idx], y, a_uni), own_idx),
                ("multi_ridge", fit_ridge(X, y, a_ridge), None),
                ("multi_elastic", fit_elastic(X, y, a_el, ELASTIC_L1), None),
                ("multi_ridge_fixed_a10", fit_ridge(X, y, RIDGE_ALPHA), None)):
            raw = predict(model, x[idx] if idx is not None else x)
            est[m] = y0 * math.exp(max(-CLIP_LOG, min(CLIP_LOG, raw)))
        out[str(h)] = est
    return {"origin_period": pstr(o), "origin_value": t.by_period[o][0],
            "origin_available_date": odate.isoformat(),
            "status": "research_only_not_approved", "by_horizon": out}


def main():
    with open(SRC, encoding="utf-8") as f:
        core = json.load(f)
    series = {sid: Series(sid, raw) for sid, raw in core["series"].items()}
    markets, feature_names = {}, None
    for tid in TARGETS:
        horizons = HORIZONS_BASE + HORIZONS_EXTRA.get(tid, [])
        t = series[tid]
        last = t.periods[-1]
        jan27 = pidx("2027-01-01")
        steps = {"2027-01": jan27 - last, "2027-02": jan27 + 1 - last,
                 "2027-03": jan27 + 2 - last}
        hz = []
        for h in horizons:
            res, feature_names = evaluate(series, tid, h)
            res["calendar_label_ar"] = (
                {v: k for k, v in steps.items()}.get(h, ""))
            hz.append(res)
        # حكم مرشح: معايير معلنة مسبقًا على خطوات يناير/فبراير/مارس 2027
        verdict = {}
        for m in ("multi_ridge", "multi_elastic"):
            fails = []
            for label, h in steps.items():
                mm = next(x["models"][m] for x in hz
                          if x["horizon_steps"] == h)
                if not mm["beats_m0"]:
                    fails.append(f"{label}: لا يتفوق MAE على M0")
                if mm["dm_p_vs_m0"] is None or mm["dm_p_vs_m0"] >= 0.05:
                    fails.append(f"{label}: DM p>=0.05 أو غير محسوب")
                cr = mm["crisis"]["rel_mae"]
                if cr is None or cr > 1.10:
                    fails.append(f"{label}: MAE الأزمة أسوأ من M0 بأكثر من 10%")
                if mm["dir_acc"] is None or mm["dir_acc"] < 0.55:
                    fails.append(f"{label}: دقة اتجاه <55%")
            verdict[m] = {"candidate_by_criteria": not fails,
                          "failed_criteria_ar": fails}
        markets[tid] = {
            "label_ar": t.raw.get("label_ar"), "label_en": t.raw.get("label_en"),
            "unit": t.raw.get("unit"), "source": t.raw.get("source"),
            "licence": t.raw.get("licence"),
            "last_period": pstr(last), "last_value": t.by_period[last][0],
            "last_available_date": t.by_period[last][1].isoformat(),
            "jan_feb_mar_2027_steps": steps,
            "horizons": hz, "verdict": verdict,
            "latest_research_estimate": latest_research(
                series, tid, sorted(set(steps.values()))),
        }
    candidates = [f"{tid}:{m}" for tid in TARGETS
                  for m, v in markets[tid]["verdict"].items()
                  if v["candidate_by_criteria"]]
    result = {
        "schema": "multivariate-v91-trackC",
        "as_of": core.get("as_of"),
        "source_file": "data/forecast-core.json",
        "source_schema": core.get("schema"),
        "approved_forecasts": 0,
        "adoption": "frozen_research_only_no_operational_or_government_approval",
        "candidates_by_predeclared_criteria": candidates,
        "method": {
            "walk_forward": "expanding, refit every 6 origins, test origins from 2014-01",
            "availability": ("origin_date = availability date of target origin "
                             "observation; driver obs only if period<=origin "
                             "and available_date<=origin_date and fresh<=3m; "
                             "training targets must be available by refit "
                             "origin date (purge)"),
            "same_cases_vs_m0": True,
            "target_transform": "log(y_{o+h}/y_o), pred=y_o*exp(clip(.,-0.7,0.7))",
            "drivers": DRIVERS, "features": feature_names,
            "feature_note_ar": ("تغير شهر و3 أشهر لكل محرك (لوغاريتمي، وللأسعار/"
                                "التضخم فروق نقاط/100) + مؤشر فقد + تقلب ذاتي "
                                "6 أشهر وانحراف عن متوسط 12 وتغير 12 شهرًا؛ "
                                "المفقود يُحل صفرًا (لا تغير) قبل التقييس"),
            "hyperparameters": {
                "selection": ("nested inside training only at each refit: "
                              "last-36 validation, inner train purged by "
                              "first validation origin availability; test "
                              "cases never used for selection"),
                "ridge_grid": RIDGE_GRID, "elastic_grid": ELASTIC_GRID,
                "elastic_l1_ratio": ELASTIC_L1,
                "fixed_sensitivity_model": "multi_ridge_fixed_a10 (alpha=10)",
                "min_train": MIN_TRAIN,
                "refit_every_origins": REFIT_EVERY},
            "conformal": ("sequential split-conformal on prior cases only, "
                          "abs log residuals, min calibration 30; overlapping "
                          "horizons break exchangeability so coverage is "
                          "descriptive, not guaranteed"),
            "crisis_windows_ex_post_descriptive": [
                {"from": a, "to": b, "label_ar": c}
                for a, b, c in CRISIS_WINDOWS],
            "regime_indicator_ex_ante": ("own vol6 at origin > expanding "
                                         "median of vol6 up to origin"),
            "dm_test": "abs-error loss, Newey-West lag=h, normal approx",
            "candidate_criteria_ar": ("يتفوق MAE على M0 وDM p<0.05 وMAE أزمة "
                                      "لا أسوأ من M0 بأكثر من 10% واتجاه >=55% "
                                      "عند خطوات يناير وفبراير ومارس 2027 كلها؛ "
                                      "وحتى المرشح يبقى غير معتمد بلا قرار بشري/حكومي"),
            "libraries": f"numpy {np.__version__} only (sklearn unavailable; "
                         "ridge closed-form, elastic coordinate descent)",
        },
        "python_mirror_parity_ar": (
            "لا توجد مرآة لهذا التقييم متعدد المتغيرات في "
            "python/economic_compass.py (فيه Ridge أحادي lag فقط) ولا في "
            "assets/app.js (لم يُلمس — ملك المنسق)؛ لا ادعاء تكافؤ JS/Python "
            "لهذا المسار. الحالات الفردية في هذا الملف متجهات ذهبية لأي نقل "
            "لاحق: يجب أن يعيد النقل إنتاج preds حالةً بحالة قبل ادعاء التكافؤ."),
        "limitations_ar": [
            "بيانات شهرية فقط وآخر دولار/جنيه 2026-08 (يناير 2027 = خطوة 5) بينما برنت/ذهب/غاز حتى 2026-11 (يناير = خطوة 2) — لا مقارنة مباشرة لخطوة واحدة عبر الأسواق.",
            "الغاز الأوروبي وHenry Hub بديلان عالميان لا تكلفة استيراد مصرية (محظورة المصدر)، والدولار شهري IMF لا يومي مركزي.",
            "تقسيم الأزمة وصفي ex-post؛ مؤشر التقلب ex-ante لكنه بسيط وغير مضبوط.",
            "شبكة alpha محدودة وتحقق داخلي 36 عينة متداخلة الأهداف؛ نتيجة سلبية لا تنفي كل صيغة متعددة، وإيجابية لا تعتمد توقعًا.",
            "أهداف متداخلة عند h>1: أخطاء مترابطة، وDM/كونفورمال تقريبيان وصفيان.",
        ],
        "markets": markets,
    }
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=1)
    write_md(result)
    print(f"wrote {OUT_JSON} and {OUT_MD}; candidates={candidates}; "
          f"approved=0")
    for tid in TARGETS:
        mk = markets[tid]
        for hz in mk["horizons"]:
            cells = " ".join(
                f"{m}={hz['models'][m]['mae']:.4g}"
                f"({hz['models'][m]['rel_mae_vs_m0']:.3f})"
                for m in MODELS)
            print(tid, "h", hz["horizon_steps"], "n", hz["n_cases"], cells)


def fmt(v, nd=4):
    return "—" if v is None else f"{v:.{nd}g}"


def write_md(r):
    L = ["# V91 — تقييم متعدد المتغيرات (مسار C) — بحثي فقط",
         "",
         f"المصدر: `data/forecast-core.json` (as_of {r['as_of']}) · "
         f"**توقعات معتمدة: {r['approved_forecasts']}** · الاعتماد مجمد، "
         "لا اعتماد تشغيلي/حكومي.",
         "",
         "## الطريقة باختصار",
         "",
         "- Walk-forward متسع، إعادة ملاءمة كل 6 أصول، أصول اختبار من "
         "2014-01، نفس الحالات لكل النماذج مقابل M0 (آخر قيمة).",
         "- واعٍ بالإتاحة: تاريخ الأصل = تاريخ إتاحة قيمة الهدف؛ المحرك يدخل "
         "فقط إذا كانت فترته ≤ الأصل وإتاحته ≤ تاريخ الأصل وحديثًا ≤3 أشهر؛ "
         "أهداف التدريب يجب أن تكون متاحة فعليًا قبل أصل إعادة الملاءمة "
         "(purge) — لا تسرب مستقبلي.",
         "- نماذج: M0، Ridge أحادي (عزل مكسب التعدد)، Ridge متعدد، "
         "ElasticNet متعدد (alpha مختار nested داخل التدريب فقط) + "
         "Ridge ثابت alpha=10 كحساسية في JSON؛ محركات مبطأة عبر-سوقية (برنت/WTI/ذهب/Henry "
         "Hub/غاز أوروبي/دولار-جنيه/تضخم/احتياطي/سعر سياسة/أذون) بتغير "
         "شهر و3 أشهر + مؤشر فقد + تقلب/انحراف ذاتي. فرط-معلمات ثابتة "
         "داخل التدريب فقط، لا على الاختبار.",
         "- يناير/فبراير/مارس 2027 ليست خطوة واحدة لكل سوق: برنت/ذهب/غاز "
         "آخرها 2026-11 فهي خطوات 2/3/4، والدولار/جنيه آخره 2026-08 فهي "
         "5/6/7 — الجداول تعرض h=1..4 للجميع و5..7 للدولار.",
         "- كونفورمال تتابعي (معايرة بسابق الحالات فقط) وصفي لا مضمون "
         "لتداخل الآفاق؛ أزمة = نوافذ مسماة ex-post، ونظام تقلب ex-ante "
         "بسيط (vol6 فوق وسيطه المتسع).",
         ""]
    for tid, mk in r["markets"].items():
        steps = mk["jan_feb_mar_2027_steps"]
        L += [f"## {mk['label_ar']} ({tid}، {mk['unit']})",
              "",
              f"آخر قيمة {fmt(mk['last_value'], 6)} عند {mk['last_period'][:7]} "
              f"(متاحة {mk['last_available_date']}) · خطوات 2027: "
              + "، ".join(f"{k}={v}" for k, v in steps.items()),
              "",
              "| h | شهر تقويمي | n | MAE M0 | MAE أحادي (نسبي) | "
              "MAE Ridge متعدد (نسبي، DM p، اتجاه) | MAE Elastic (نسبي، DM p، اتجاه) | "
              "تغطية 80% Ridge/Elastic | MAE أزمة نسبي Ridge/Elastic |",
              "|---|---|---|---|---|---|---|---|---|"]
        for hz in mk["horizons"]:
            m = hz["models"]
            def cell(name):
                x = m[name]
                return (f"{fmt(x['mae'])} ({fmt(x['rel_mae_vs_m0'],3)}، "
                        f"p={fmt(x['dm_p_vs_m0'],3)}، {fmt(x['dir_acc'],3)})")
            L.append(
                f"| {hz['horizon_steps']} | {hz['calendar_label_ar'] or '—'} "
                f"| {hz['n_cases']} | {fmt(m['M0_last_value']['mae'])} "
                f"| {fmt(m['uni_ridge']['mae'])} ({fmt(m['uni_ridge']['rel_mae_vs_m0'],3)}) "
                f"| {cell('multi_ridge')} | {cell('multi_elastic')} "
                f"| {fmt(m['multi_ridge']['conformal80']['coverage_pct'],4)}%/"
                f"{fmt(m['multi_elastic']['conformal80']['coverage_pct'],4)}% "
                f"| {fmt(m['multi_ridge']['crisis']['rel_mae'],3)}/"
                f"{fmt(m['multi_elastic']['crisis']['rel_mae'],3)} |")
        est = mk["latest_research_estimate"]
        L += ["",
              f"تقدير بحثي غير معتمد من أصل {est['origin_period'][:7]} "
              f"({fmt(est['origin_value'],6)}): "
              + "؛ ".join(
                  f"{v['target_period'][:7]} M0={fmt(v['M0_last_value'],6)} "
                  f"Ridge={fmt(v['multi_ridge'],6)} "
                  f"Elastic={fmt(v['multi_elastic'],6)}"
                  for v in est["by_horizon"].values()) + ".",
              ""]
        for name, v in mk["verdict"].items():
            L.append(f"- حكم {name}: مرشح بالمعايير المعلنة = "
                     f"{'نعم' if v['candidate_by_criteria'] else 'لا'}"
                     + ("" if not v["failed_criteria_ar"] else
                        " — أخفق: " + "؛ ".join(v["failed_criteria_ar"])))
        L.append("")
    L += ["## الحكم العام", "",
          f"مرشحون بالمعايير المعلنة مسبقًا: "
          f"{r['candidates_by_predeclared_criteria'] or 'لا أحد'} · "
          f"**توقعات معتمدة: {r['approved_forecasts']}** مهما كانت النتيجة "
          "حتى قرار بشري/حكومي ومراجعة مستقلة.",
          "",
          "## تكافؤ مرآة Python", "", r["python_mirror_parity_ar"], "",
          "## حدود", ""] + [f"- {x}" for x in r["limitations_ar"]] + [
          "", "التفاصيل والحالات الفردية: `data/multivariate-v91.json` · "
          "المشغّل: `tools/multivariate_v91.py` (numpy فقط، حتمي).", ""]
    with open(OUT_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(L))


if __name__ == "__main__":
    main()
