"""اختبارات Python: python3 -m pytest python/ أو python3 python/test_economic_compass.py"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from economic_compass import (oil_ref, gas_ref, fx_ref, rank_alternatives, ml_backtest,
    ml_backtest_avail, whatif, min_financing, delay_loss, common_rebase,
    transform_series, parse_import_number, ridge_lag, decompose)

def approx(a, b): return abs(a-b) < 1e-9
def test_oil(): o=oil_ref(); assert approx(o["delta"],44.25) and approx(o["price"],30) and approx(o["fx"],11.25) and approx(o["inter"],3)
def test_gas(): assert approx(gas_ref()["delta"],5.67)
def test_fx():
    f=fx_ref(fin=2, fin_month=5)
    assert approx(f["gap"],2.744) and approx(f["residual"],0.744)
    assert approx(f["peak"],7.014) and f["peak_month"]==3
    assert f["fin"]==2 and f["fin_month"]==5  # تكافؤ مع JS buildReport
def test_rank_rename():
    for alts in ([dict(name="A",amount=2,month=5,cost=1.0),dict(name="B",amount=2,month=1,cost=0.1)],
                 [dict(name="Z",amount=2,month=5,cost=1.0),dict(name="B",amount=2,month=1,cost=0.1)],
                 [dict(name="B",amount=2,month=1,cost=0.1),dict(name="A",amount=2,month=5,cost=1.0)]):
        assert rank_alternatives(alts)["choice"]["name"]=="B"
    tie=rank_alternatives([dict(name="A",amount=2,month=1,cost=0.1),dict(name="B",amount=2,month=1,cost=0.1)])
    assert tie["choice"] is None and len(tie["tied"])==2
def test_ml():
    vals=[80+math.sin(i/9)*8+i*0.02 for i in range(200)]
    res=ml_backtest(vals)
    assert len(res)==5 and all(r["n"]==140 and r["mae"] is not None for r in res)
    assert res==sorted(res,key=lambda r:r["mae"])
def test_ml_avail_and_zero_cost():
    pts=[(f"{2016+i//12}-{i%12+1:02d}-01",80+i*0.1,f"{2016+i//12}-{i%12+1:02d}-28") for i in range(120)]
    res=ml_backtest_avail(pts)
    assert len(res)==5 and all(r["n"]>0 for r in res)
    r=rank_alternatives([dict(name="A",amount=2,month=1,cost=0.0),dict(name="B",amount=2,month=1,cost=0.1)])
    assert r["choice"]["name"]=="A"  # تكلفة صفر معروفة لا مجهولة

def test_whatif_no_double_count():
    r=whatif(oil_shock=(95/75-1)*100, gas_shock=40, fx_shock=10, fin=2, fin_month=5)
    assert approx(r["bill_usd"],3.144) and approx(r["extra_usd"],0.0)
    assert approx(r["fx"]["gap"],2.744) and approx(r["fx"]["residual"],0.744)
    d=whatif()  # الافتراضي: فاتورة 2.994، فجوة 2.594
    assert approx(d["bill_usd"],2.994) and approx(d["fx"]["gap"],2.594)
    f=whatif(fx_shock=50)  # الصرف لا يغيّر الاحتياج بالدولار
    assert approx(f["fx"]["gap"],d["fx"]["gap"]) and f["oil"]["delta"]>d["oil"]["delta"]

def test_golden_shared():
    import json
    here = os.path.dirname(os.path.abspath(__file__))
    G = json.load(open(os.path.join(here, "..", "tests", "golden.json"), encoding="utf-8"))
    o, f = oil_ref(), fx_ref(fin=2, fin_month=5)
    assert approx(o["delta"], G["oil"]["delta"]) and approx(gas_ref()["delta"], G["gas_delta"])
    assert approx(f["gap"], G["fx"]["gap"]) and approx(f["peak"], G["fx"]["peak"])
    assert f["peak_frozen_calendar"] == G["fx"]["peak_frozen_calendar"]
    assert f["peak_diff"] == G["fx"]["peak_diff"] and f["shocks"]["total"] == G["fx"]["shocks_total"]
    d = whatif()
    assert approx(d["bill_usd"], G["whatif_default"]["bill_usd"])
    assert approx(d["fx"]["residual"], G["whatif_default"]["residual"])
    r = rank_alternatives([dict(name="A", amount=2, month=5, cost=1.0),
                           dict(name="B", amount=2, month=1, cost=0.1)])
    assert r["choice"]["name"] == G["rank"]["choice"]
    assert r["scored"][1]["peak_residual"] == G["rank"]["b_peak_residual"]
    assert min_financing(2.744, 0.744) == G["min_financing"]
    assert delay_loss(dict(amount=2, month=1), 2) == G["delay_loss"]
    cr = common_rebase([["2020-01-01", 50], ["2020-02-01", 55]],
                       [["2020-01-01", 20], ["2020-02-01", 30]])
    assert all(approx(x[1], y) for x, y in zip(cr["a"], G["common_rebase"]["a"]))
    assert transform_series([["2020-01-01", 0], ["2020-02-01", 5],
                             ["2020-03-01", 10]], "growth") == G["growth_zero_gap"]

def test_validation_parity():
    for bad in ([dict(name="A", amount=1, month=1, cost=-1)],
                [dict(name="A", amount=-1, month=1, cost=0)],
                [dict(name="A", amount=1, month=0, cost=0)]):
        try:
            rank_alternatives(bad); assert False, "must reject"
        except ValueError:
            pass
    r = rank_alternatives([dict(name="Late", amount=10, month=9, cost=0.0),
                           dict(name="Now", amount=1, month=1, cost=5.0)])
    late = [x for x in r["scored"] if x["name"] == "Late"][0]
    assert late["after_horizon"] and late["residual"] == 2 and r["choice"]["name"] == "Now"
    try:
        min_financing(2.744, -1); assert False
    except ValueError:
        pass
    cr = common_rebase([["2020-02-01", 55], ["2020-01-01", 50], ["2020-01-01", 50],
                        ["2020-03-01", float("nan")], ["bad", 1]],
                       [["2020-01-01", 20], ["2020-02-01", 30]])
    assert cr["common"] == ["2020-01-01", "2020-02-01"]
    assert parse_import_number("0x10") is None
    assert parse_import_number("2026-99-99") is None
    assert parse_import_number("١٢٫٥") == 12.5
    assert parse_import_number("1,200.5") == 1200.5

def test_ml_avail_fail_closed():
    def mk(i, v, av="28"):
        y, m = 2020 + i // 12, i % 12 + 1
        return (f"{y}-{m:02d}-01", v, f"{y}-{m:02d}-{av}" if av else None)
    base = [mk(i, 100 + i) for i in range(60)]
    poison = base + [mk(10, 99999, ""), ("2020-12-01", 99999, "not-a-date")]
    r1 = [(x["model"], x["n"], x["mae"]) for x in ml_backtest_avail(base, 40)]
    r2 = [(x["model"], x["n"], x["mae"]) for x in ml_backtest_avail(poison, 40)]
    assert r1 == r2  # بلا available_date يُستبعد fail-closed
    gapped = [p for i, p in enumerate(base) if i != 30]
    assert ml_backtest_avail(gapped, 40)[0]["n"] < r1[0][1]
    assert ridge_lag([1, 2, 3]) is None
    assert ridge_lag([float("nan")] * 20) is None
    tr = [100 + i * 2 for i in range(30)]
    assert abs(ridge_lag(tr)(tr) - 160) < 1e-6  # فروق أولى، لا صفر مختلق
    nan_res = ml_backtest([1, 2, float("nan")] + list(range(100)), 10)
    assert all(x["n"] == 0 and x["mae"] is None for x in nan_res)
    short = ml_backtest([1, 2, 3], 60)
    assert all(x["n"] == 0 and x["mae"] is None for x in short)
    empty = ml_backtest_avail([], 40)
    assert all(x["mae"] is None for x in empty)  # main() يعرض «غير معرّف» بلا انهيار

def test_expert_review_validation():
    for fn in (lambda: fx_ref(fin=-1), lambda: fx_ref(fin=2, fin_month=99),
               lambda: decompose(-1,1,1,1,1,1), lambda: fx_ref(fin=float("nan"))):
        try: fn(); assert False
        except ValueError: pass
    assert abs(fx_ref(extra=1)["peak_diff"] - round(7.177-fx_ref(extra=1)["peak"],3)) < 1e-9

if __name__=="__main__":
    for name,fn in sorted(list(globals().items())):
        if name.startswith("test_"): fn(); print("✓",name)
    print("python tests passed")
