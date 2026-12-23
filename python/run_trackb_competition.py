"""مشغّل منافسة مسار B بالمكتبات الحقيقية (V88) — اختياري وخارجي.

يشغّل SARIMA/SARIMAX (statsmodels)، XGBoost، LightGBM، CatBoost،
RandomForest وQuantileGB (scikit-learn)، VAR/ARDL (statsmodels)،
GARCH (arch) على نفس حالات walk-forward الواعية بالإتاحة في المحرك
(competition_v88)، بجانب الـ11 القائمة و11 تقريبًا موسومًا. إن غابت
مكتبة سُجّلت غير متاحة بلا ادعاء ولم يُستبدل بها تقريب باسمها.

كادنس إعادة الملاءمة المعلنة: تقريبات المحرك والأشجار الحقيقية كل 6
أصول؛ نماذج المكتبات البطيئة (SARIMA/SARIMAX/VAR/ARDL/GARCH) كل 12
أصلًا مع تحديث الحالة عند كل أصل (apply/ترشيح). المتغيرات الخارجية
مبطأة فقط؛ فروقها المستقبلية صفر معلنة. صفر توقعات معتمدة مهما كانت
النتيجة؛ الاعتماد مجمد بمعايير معلنة مسبقًا.

تشغيل:  python3 python/run_trackb_competition.py
يكتب:   data/trackb-model-competition.json
        TRACKB-MODEL-COMPETITION-AR.md
"""
import json, math, os, sys, warnings

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import economic_compass as ec

warnings.filterwarnings("ignore")

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def _lib_versions():
    out = {}
    for mod, name in [("statsmodels", "statsmodels"), ("sklearn", "scikit-learn"),
                      ("xgboost", "xgboost"), ("lightgbm", "lightgbm"),
                      ("catboost", "catboost"), ("arch", "arch"),
                      ("numpy", "numpy")]:
        try:
            m = __import__(mod)
            out[name] = getattr(m, "__version__", "unknown")
        except Exception as exc:
            out[name] = f"unavailable:{type(exc).__name__}"
    return out


class _SlowRefit:
    """إعادة ملاءمة مكتبة بطيئة كل ثاني نداء fit (المحرك ينادي كل 6
    أصول => كل 12) لكل سلسلة على حدة؛ بينها يُعاد استخدام النموذج مع
    تحديث الحالة عند التنبؤ."""

    def __init__(self, fit_fn):
        self.fit_fn = fit_fn
        self.cache = {}

    def __call__(self, hist, ctx):
        key = hash(tuple(round(v, 10) for v in hist[:60]))
        entry = self.cache.get(key)
        if entry is None or entry[0] % 2 == 0:
            pred_fn, reason = self.fit_fn(hist, ctx)
            self.cache[key] = [1, pred_fn, reason]
            return pred_fn, reason
        entry[0] += 1
        return entry[1], entry[2]


def _exog_matrix(hist, exog, stds):
    """صف t = فروق خارجية مبطأة موحدة (dx_{t-1})؛ الصف الأول صفر معلن."""
    rows = [[0.0] * len(exog)]
    for t in range(1, len(hist)):
        rows.append([(s[t - 1] - s[t - 2]) / stds[j] if t >= 2 else 0.0
                     for j, s in enumerate(exog)])
    return rows


def _future_exog(horizon, exog, stds):
    last = [(s[-1] - s[-2]) / stds[j] if len(s) >= 2 else 0.0
            for j, s in enumerate(exog)]
    return [last] + [[0.0] * len(exog)] * (horizon - 1)


def _fit_sarima(hist, ctx, with_exog):
    try:
        from statsmodels.tsa.statespace.sarimax import SARIMAX
        import numpy as np
    except Exception as exc:
        return None, f"statsmodels_unavailable:{type(exc).__name__}"
    exog = (ctx or {}).get("exog") if with_exog else None
    if with_exog and not exog:
        return None, "sarimax_needs_exogenous_series_none_available"
    if len(hist) < 48:
        return None, f"sarima_needs_at_least_48_points_got_{len(hist)}"
    stds = ec._tb_exog_std(exog) if exog else []
    try:
        mod = SARIMAX(
            hist, exog=_exog_matrix(hist, exog, stds) if exog else None,
            order=(1, 1, 1), seasonal_order=(1, 0, 0, 12), trend="c",
            enforce_stationarity=False, enforce_invertibility=False,
            concentrate_scale=True)
        res = mod.fit(disp=False, maxiter=50)
    except Exception as exc:
        return None, f"sarima_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def predict(h, horizon, ctx2=None):
        ex2 = (ctx2 or {}).get("exog") if with_exog else None
        try:
            if len(h) == len(hist) and h[-1] == hist[-1]:
                r = res
            else:
                r = res.apply(
                    h, exog=_exog_matrix(h, ex2, stds) if ex2 else None)
            fc = r.forecast(
                horizon,
                exog=_future_exog(horizon, ex2, stds) if ex2 else None)
            v = float(np.asarray(fc, dtype=float)[-1])
            return v if math.isfinite(v) else None
        except Exception:
            return None
    return predict, None


def _fit_var(hist, ctx):
    try:
        from statsmodels.tsa.api import VAR
        import numpy as np
    except Exception as exc:
        return None, f"statsmodels_unavailable:{type(exc).__name__}"
    exog = (ctx or {}).get("exog")
    if not exog:
        return None, "var_needs_exogenous_system_none_available"
    series = [hist] + list(exog)
    diffs = [[s[i] - s[i - 1] for i in range(1, len(s))] for s in series]
    stds = []
    for d in diffs:
        mu = sum(d) / len(d)
        sd = math.sqrt(sum((v - mu) ** 2 for v in d) / len(d))
        stds.append(sd if sd > 1e-12 else 1.0)
    z = np.array([[v / stds[j] for v in diffs[j]]
                  for j in range(len(series))]).T
    try:
        res = VAR(z).fit(2)
    except Exception as exc:
        return None, f"var_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def predict(h, horizon, ctx2=None):
        ex2 = (ctx2 or {}).get("exog") or []
        cur = [h] + list(ex2[:len(series) - 1])
        if len(cur) < len(series):
            return None
        zz = np.array([[(s[i] - s[i - 1]) / stds[j]
                        for i in range(1, len(s))]
                       for j, s in enumerate(cur)]).T
        try:
            fc = res.forecast(zz[-2:], horizon)
            v = h[-1] + float(np.sum(fc[:, 0])) * stds[0]
            return v if math.isfinite(v) else None
        except Exception:
            return None
    return predict, None


def _fit_ardl(hist, ctx):
    try:
        from statsmodels.tsa.ardl import ARDL
        import numpy as np
    except Exception as exc:
        return None, f"statsmodels_unavailable:{type(exc).__name__}"
    exog = (ctx or {}).get("exog")
    if not exog:
        return None, "ardl_needs_exogenous_series_none_available"
    stds = ec._tb_exog_std(exog)
    d = [hist[i] - hist[i - 1] for i in range(1, len(hist))]
    # exog عند t = dx_{t-1} محاذاة مع d[t] (t من 1..len-1 => dx عند t-2..)
    X = []
    for t in range(1, len(hist)):
        X.append([(s[t - 1] - s[t - 2]) / stds[j] if t >= 2 else 0.0
                  for j, s in enumerate(exog)])
    try:
        res = ARDL(d, lags=2, exog=X, order=1, trend="c").fit()
    except Exception as exc:
        return None, f"ardl_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def predict(h, horizon, ctx2=None):
        ex2 = (ctx2 or {}).get("exog") or []
        # إعادة بناء التاريخ الكامل للفروق مع معاملات ثابتة عبر predict
        # داخل العينة الممتدة: نستخدم forecast بمتغيرات مستقبلية معلنة
        # وحالة أصل محدثة بتقدير يدوي من المعاملات إن لزم.
        try:
            fut = _future_exog(horizon, ex2, stds) if ex2 else None
            # forecast من نهاية عينة الملاءمة لا يكفي بعد تقدم الأصل؛
            # نطبق المعاملات يدويًا على فروق محدثة (ARDL خطي).
            params = [float(v) for v in res.params]
            # ترتيب statsmodels: const, y.L1, y.L2, x0.L0, x0.L1, x1.L0..
            dd = [h[i] - h[i - 1] for i in range(1, len(h))]
            last_dx = [(s[-1] - s[-2]) / stds[j] if len(s) >= 2 else 0.0
                       for j, s in enumerate(ex2[:len(stds)])]
            prev_dx = [(s[-2] - s[-3]) / stds[j] if len(s) >= 3 else 0.0
                       for j, s in enumerate(ex2[:len(stds)])]
            k = len(stds)
            level = h[-1]
            cur_dx, old_dx = last_dx, prev_dx
            for _step in range(horizon):
                dn = params[0] + params[1] * dd[-1] + params[2] * dd[-2]
                for j in range(k):
                    dn += params[3 + 2 * j] * cur_dx[j]
                    dn += params[4 + 2 * j] * old_dx[j]
                if not math.isfinite(dn):
                    return None
                level += dn
                dd.append(dn)
                old_dx, cur_dx = cur_dx, [0.0] * k
            return level
        except Exception:
            return None
    return predict, None


def _fit_garch(hist, ctx):
    try:
        from arch import arch_model
        import numpy as np
    except Exception as exc:
        return None, f"arch_unavailable:{type(exc).__name__}"
    d = [hist[i] - hist[i - 1] for i in range(1, len(hist))]
    mu0 = sum(d) / len(d)
    sd = math.sqrt(sum((v - mu0) ** 2 for v in d) / len(d))
    if sd <= 1e-12:
        return None, "garch_zero_variance_series"
    z = [(v - mu0) / sd for v in d]
    try:
        res = arch_model(z, mean="Constant", vol="GARCH", p=1, q=1).fit(
            disp="off")
        mu, omega, alpha, beta = [float(v) for v in res.params.values]
    except Exception as exc:
        return None, f"garch_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def predict(h, horizon, ctx2=None):
        return h[-1] + (mu0 + mu * sd) * horizon

    def interval(h, horizon, ctx2=None):
        dd = [(h[i] - h[i - 1] - mu0) / sd - mu
              for i in range(1, len(h))]
        s2 = 1.0
        for v in dd:
            s2 = omega + alpha * v * v + beta * s2
        total, cur = 0.0, s2
        for _ in range(horizon):
            total += cur
            cur = omega + (alpha + beta) * cur
        sig = sd * math.sqrt(max(total, 0.0))
        point = predict(h, horizon, ctx2)
        return (point - 1.2815515655446004 * sig,
                point + 1.2815515655446004 * sig)
    predict.interval = interval
    return predict, None


def _tree_rows(hist):
    return ec._tb_train_rows(hist)


def _recursive(step, h, horizon):
    w = list(h)
    for _ in range(horizon):
        dn = step(w)
        if dn is None or not math.isfinite(dn):
            return None
        w.append(w[-1] + dn)
    return w[-1]


def _fit_tree_lib(hist, ctx, kind):
    X, y = _tree_rows(hist)
    if len(X) < 32:
        return None, f"{kind}_insufficient_training_rows"
    try:
        if kind == "xgboost":
            from xgboost import XGBRegressor
            model = XGBRegressor(n_estimators=200, max_depth=3,
                                 learning_rate=0.05, subsample=0.8,
                                 colsample_bytree=0.8, reg_lambda=1.0,
                                 random_state=20261223, n_jobs=1)
        elif kind == "lightgbm":
            from lightgbm import LGBMRegressor
            model = LGBMRegressor(n_estimators=200, num_leaves=15,
                                  learning_rate=0.05, subsample=0.8,
                                  colsample_bytree=0.8, reg_lambda=1.0,
                                  random_state=20261223, n_jobs=1,
                                  verbose=-1)
        elif kind == "catboost":
            from catboost import CatBoostRegressor
            model = CatBoostRegressor(iterations=200, depth=6,
                                      learning_rate=0.05, l2_leaf_reg=3.0,
                                      random_seed=20261223,
                                      thread_count=1, verbose=False,
                                      allow_writing_files=False)
        elif kind == "rf_sklearn":
            from sklearn.ensemble import RandomForestRegressor
            model = RandomForestRegressor(n_estimators=300, min_samples_leaf=2,
                                          max_features=1.0 / 3.0,
                                          random_state=20261223, n_jobs=1)
        else:
            return None, f"unknown_tree_lib_{kind}"
        model.fit(X, y)
    except Exception as exc:
        return None, f"{kind}_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def predict(h, horizon, ctx2=None):
        return _recursive(
            lambda w: float(model.predict([ec._tb_features(w)])[0]),
            h, horizon)
    return predict, None


def _fit_quantile_sklearn(hist, ctx):
    X, y = _tree_rows(hist)
    if len(X) < 32:
        return None, "quantile_gb_sklearn_insufficient_training_rows"
    try:
        from sklearn.ensemble import GradientBoostingRegressor
        models = {}
        for tau in (0.1, 0.5, 0.9):
            m = GradientBoostingRegressor(
                loss="quantile", alpha=tau, n_estimators=150,
                max_depth=2, learning_rate=0.05, subsample=0.8,
                random_state=20261223)
            m.fit(X, y)
            models[tau] = m
    except Exception as exc:
        return None, f"quantile_gb_sklearn_fit_failed:{type(exc).__name__}:{exc}"[:160]

    def path(h, horizon, tau):
        return _recursive(
            lambda w: float(models[tau].predict([ec._tb_features(w)])[0]),
            h, horizon)

    def predict(h, horizon, ctx2=None):
        return path(h, horizon, 0.5)
    predict.interval = lambda h, horizon, ctx2=None: (
        path(h, horizon, 0.1), path(h, horizon, 0.9))
    return predict, None


def real_predictors():
    return {
        "SARIMA_statsmodels": _SlowRefit(
            lambda h, ctx: _fit_sarima(h, ctx, False)),
        "SARIMAX_statsmodels": _SlowRefit(
            lambda h, ctx: _fit_sarima(h, ctx, True)),
        "VAR_statsmodels": _SlowRefit(_fit_var),
        "ARDL_statsmodels": _SlowRefit(_fit_ardl),
        "GARCH_arch": _SlowRefit(_fit_garch),
        "XGBoost_lib": lambda h, ctx: _fit_tree_lib(h, ctx, "xgboost"),
        "LightGBM_lib": lambda h, ctx: _fit_tree_lib(h, ctx, "lightgbm"),
        "CatBoost_lib": lambda h, ctx: _fit_tree_lib(h, ctx, "catboost"),
        "RandomForest_sklearn": lambda h, ctx: _fit_tree_lib(
            h, ctx, "rf_sklearn"),
        "QuantileGB_sklearn": _fit_quantile_sklearn,
    }


def _fmt(v, digits=4):
    return "—" if v is None else f"{v:.{digits}f}"


def write_report(result, versions, path):
    lines = []
    lines.append("# مسار B — منافسة النماذج المتبقية (V88)\n")
    lines.append("بحثي فقط. صفر توقعات معتمدة، الاعتماد مجمد بمعايير "
                 "معلنة مسبقًا مهما كانت النتيجة. لا نشر.\n")
    lines.append("## ما ركض فعلًا\n")
    lines.append("- مكتبات حقيقية: " + ", ".join(
        f"{k} {v}" for k, v in versions.items()) + "\n")
    lines.append("- تقريبات موسومة بتنفيذ محلي حتمي (مرآة JS): "
                 "SARIMA/SARIMAX تقريب Hannan-Rissanen/OLS ليسا "
                 "SARIMA/SARIMAX؛ GBDT بثلاثة تكوينات ليست "
                 "XGBoost/LightGBM/CatBoost؛ غابة عشوائية محلية ليست "
                 "sklearn؛ VAR/ARDL OLS محلي؛ GARCH QMLE محلي ليس "
                 "مكتبة arch؛ كمّيات GBDT/خطية pinball محلية.\n")
    lines.append("- تحذير تقارب معلن: بعض إعادة ملاءمة SARIMA/SARIMAX "
                 "بلغت maxiter=50 دون تقارب كامل (ConvergenceWarning "
                 "متكررة من statsmodels أثناء التشغيل المسجل)؛ "
                 "التنبؤات صدرت من معاملات تلك الملاءمات كما هي، "
                 "وهذا قيد على نتائج SARIMA/SARIMAX لا يُخفى.\n")
    lines.append("- لم يركض: LSTM/GRU (لا بيئة تعلم عميق ولا مبرر عند "
                 "هذا الحجم) — بلا أي MAE مدّعى.\n")
    lines.append("## الطريقة\n")
    lines.append(f"- {result['method']}\n")
    lines.append("- كادنس: تقريبات وأشجار حقيقية إعادة ملاءمة كل 6 "
                 "أصول؛ SARIMA/SARIMAX/VAR/ARDL/GARCH بالمكتبات كل 12 "
                 "أصلًا مع تحديث الحالة كل أصل. خارجي مبطأ فقط، فروقه "
                 "المستقبلية صفر معلنة. أشجار/غابة/كمّيات: تنبؤ "
                 "تكراري بفرق خطوة واحدة. SARIMA(1,1,1)(1,0,0,12) "
                 "ثابت معلن قبل النتائج، بلا بحث رتب.\n")
    lines.append("- مقاييس: MAE/RMSE/sMAPE/MASE (مقام موسمي ساذج داخل "
                 "العينة)/اتجاه/تغطية وعرض conformal متوسع 80/90 + "
                 "نطاق أصلي وCQR للكمّيات وGARCH وQLIKE مقابل وكيل "
                 "(actual-last)^2 المعلن/أزمة مسماة وخمس تقلب علوي/"
                 "ثبات نصفين وrolling36/DM وplacebo مقابل M0 على نفس "
                 "الحالات. التفاصيل الكاملة في "
                 "data/trackb-model-competition.json.\n")
    lines.append(f"- معايير الاعتماد: {result['criteria']['criteria']}\n")
    lines.append(f"- ملحوظة: {result['criteria_note']}\n")
    lines.append(f"- الحكم: {result['adoption']} — "
                 f"approved_forecasts={result['approved_forecasts']}\n")
    focus_prefixes = ("SARIMA", "SARIMAX", "ARDL", "VAR", "RandomForest",
                      "GBDT", "Quantile", "GARCH", "XGBoost", "LightGBM",
                      "CatBoost")
    for sid, m in result["markets"].items():
        lines.append(f"\n## {sid} — {m.get('label_ar', '')} ({m.get('unit', '')})\n")
        if not m.get("ok"):
            lines.append("غير مقيّم: بيانات غير كافية/محجوبة.\n")
            continue
        for hz in m["horizons"]:
            rows = {r["model"]: r for r in hz["models"]}
            m0 = rows.get("M0_last_value", {})
            lines.append(f"\n### أفق {hz['horizon']} شهر — n={hz['n']} — "
                         f"M0 MAE={_fmt(m0.get('mae'))} — الأفضل وصفيًا: "
                         f"{hz['best_descriptive']}\n")
            lines.append("| نموذج | MAE | relMAE/M0 | RMSE | sMAPE% | "
                         "MASE | اتجاه | تغطية80 conformal | عرض80 | "
                         "أزمة MAE | DM p | placebo p | يهزم M0 |\n")
            lines.append("|---|---|---|---|---|---|---|---|---|---|---|---|\n")
            for r in hz["models"]:
                if not r["model"].startswith(focus_prefixes):
                    continue
                conf = (r.get("conformal") or {}).get("level80") or {}
                crisis = (r.get("regimes") or {}).get("named_crisis") or {}
                lines.append(
                    f"| {r['model']} | {_fmt(r['mae'])} | "
                    f"{_fmt(r.get('rel_mae'), 3)} | {_fmt(r.get('rmse'))} | "
                    f"{_fmt(r.get('smape_pct'), 2)} | {_fmt(r.get('mase'), 3)} | "
                    f"{_fmt(r.get('dir_acc'), 3)} | "
                    f"{_fmt(conf.get('coverage_pct'), 1)} | "
                    f"{_fmt(conf.get('mean_width'))} | "
                    f"{_fmt(crisis.get('mae'))} | {_fmt(r.get('dm_p'), 3)} | "
                    f"{_fmt(r.get('placebo_p'), 3)} | "
                    f"{'نعم' if r.get('beats_m0') else 'لا'} |\n")
        for key, title in (("hybrid_new_models", "هجين النماذج الجديدة"),
                           ("hybrid_all_models", "هجين كل النماذج")):
            hy = m.get(key) or {}
            lines.append(f"\n#### {title} — {hy.get('adoption')}\n")
            for hz in hy.get("horizons", []):
                best = next((x for x in hz["methods"]
                             if x["method"] == hz.get("best_descriptive")),
                            None)
                if best:
                    lines.append(
                        f"- أفق {hz['horizon']}: الأفضل وصفيًا "
                        f"{best['method']} MAE حالات مشتركة="
                        f"{_fmt(best.get('mae_common_cases'))} مقابل M0="
                        f"{_fmt(best.get('m0_mae_common_cases'))} "
                        f"(n مشترك={hz.get('common_cases')})\n")
    lines.append("\n## حكم النماذج عبر الأسواق (وصفي)\n")
    lines.append("| نموذج | أسواق يهزم M0 بكل الآفاق | DM دال/خلايا | "
                 "placebo دال/خلايا |\n|---|---|---|---|\n")
    for name, v in sorted(result["verdicts"].items()):
        if not name.startswith(focus_prefixes):
            continue
        lines.append(f"| {name} | {v['markets_beats_m0_all_horizons']}/"
                     f"{v['markets_evaluated']} | "
                     f"{v['dm_significant_cells']}/{v['cells']} | "
                     f"{v['placebo_significant_cells']}/{v['cells']} |\n")
    lines.append("\nالاعتماد يبقى مجمدًا وصفر توقعات معتمدة حتى لو هزم "
                 "نموذج M0؛ معيار التكرار 8/12 غير قابل للتحقق بسبعة "
                 "أسواق فقط.\n")
    with open(path, "w", encoding="utf-8") as fh:
        fh.writelines(lines)


def main():
    with open(os.path.join(ROOT, "data", "forecast-core.json"),
              encoding="utf-8") as fh:
        core = json.load(fh)
    with open(os.path.join(ROOT, "data", "data.json"),
              encoding="utf-8") as fh:
        data = json.load(fh)
    versions = _lib_versions()
    print("libraries:", versions, flush=True)
    result = ec.competition_v88(
        core, data, extra_predictors=real_predictors(),
        progress=lambda sid: print("market:", sid, flush=True))
    result["library_versions"] = versions
    result["refit_cadence"] = {
        "approx_and_real_trees_origins": 6,
        "slow_library_models_origins": 12,
        "slow_library_models": ["SARIMA_statsmodels",
                                "SARIMAX_statsmodels", "VAR_statsmodels",
                                "ARDL_statsmodels", "GARCH_arch"],
        "state_updated_each_origin": True}
    result["not_run"] = ["LSTM_GRU"]
    for m in result["markets"].values():
        m.pop("_oos_by_horizon", None)
    out_json = os.path.join(ROOT, "data", "trackb-model-competition.json")
    with open(out_json, "w", encoding="utf-8") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=1)
    write_report(result, versions,
                 os.path.join(ROOT, "TRACKB-MODEL-COMPETITION-AR.md"))
    print("wrote", out_json)
    print("adoption:", result["adoption"],
          "approved:", result["approved_forecasts"])
    for name, v in sorted(result["verdicts"].items()):
        print(name, v)


if __name__ == "__main__":
    main()
