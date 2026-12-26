"""اختبارات Python: python3 -m pytest python/ أو python3 python/test_economic_compass.py"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from economic_compass import (oil_ref, gas_ref, fx_ref, rank_alternatives, ml_backtest,
    ml_backtest_avail, whatif, min_financing, delay_loss, common_rebase,
    transform_series, parse_import_number, ridge_lag, decompose,
    ml_backtest_horizons, series_backtest, forecast_models,
    model_cards_73, hybrid_lab_74, adoption_criteria_74,
    update_cycle_75, rollback_update_75, data_ledger_76, additions_ledger_77,
    sections_ledger_77, plain_term_78, executive_report_79, decision_room_80,
    acceptance_80, scenario_result_81, executive_sheets_81,
    executive_slides_81, parse_question_81, scenario_question_812,
    question_for_state_812, forecast_board_812, market_board_82, acceptance_87,
    market_engine_84, hybrid_markets_85, forecast_registry_86, data_base_83,
    trackb_models_v88, model_cards_v88, competition_v88, _tb_cases,
    _tb_metrics)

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
    assert len(res)==11 and all(r["n"]==140 and r["mae"] is not None for r in res)
    assert res==sorted(res,key=lambda r:r["mae"])
def test_ml_avail_and_zero_cost():
    pts=[(f"{2016+i//12}-{i%12+1:02d}-01",80+i*0.1,f"{2016+i//12}-{i%12+1:02d}-28") for i in range(120)]
    res=ml_backtest_avail(pts)
    assert len(res)==11 and all(r["n"]>0 for r in res)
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


def test_v20_v29_labs():
    from economic_compass import (nowcast, early_warning, stress_grid,
        digital_twin, policy_sim, reverse_solve, sourced_answer,
        auto_eda, anomalies, root_cause)
    pts=[(f"{2023+i//12}-{i%12+1:02d}-01",100+i,f"{2023+i//12}-{i%12+1:02d}-28")
         for i in range(36)]
    nc=nowcast(pts, as_of="2025-12-31")
    assert nc["ok"] and nc["estimate"]==136 and nc["next_period"]=="2026-01-01"
    assert nc["approved"] is False
    assert nowcast(pts[:12])["abstained"]
    poison=pts+[("2025-12-01",99999,"2026-06-01")]
    assert nowcast(poison, as_of="2025-12-31")["estimate"]==136
    ew=early_warning([dict(id="o",value=96,threshold=95),
                      dict(id="r",value=3.1,threshold=3,direction="below"),
                      dict(id="x",value=None,threshold=1)])
    assert ew["level"]=="red" and ew["counts"]["grey"]==1
    st=stress_grid()
    assert st["combos"]==36 and approx(st["worst"]["residual"],1.578)
    tw=digital_twin(demand_cut_pct=10, export_boost_bn=0.5, fin_month=2)
    assert approx(tw["base"]["residual"],0.594) and tw["twin"]["residual"]==0
    pol=policy_sim(None,[dict(name="late",fin=2,fin_month=5,cost_rate=0.05),
                         dict(name="early",fin=2,fin_month=1,cost_rate=0.05)])
    assert pol["choice"]["name"]=="early"
    rv=reverse_solve(peak_target=5, fin_month=2, residual_target=0.594)
    assert rv["feasible"] and approx(rv["amount"],2) and approx(rv["max_oil_shock_pct"],20)
    assert not reverse_solve(peak_target=5, fin_month=5)["feasible"]
    a=sourced_answer("هل توجد توقعات معتمدة؟")
    assert not a["abstained"] and a["citations"]
    assert sourced_answer("zzzz unknown", series={})["abstained"]
    eda=auto_eda(pts)
    assert eda["ok"] and approx(eda["slope_per_step"],1)
    an=anomalies(pts[:30]+[("2025-07-01",500,"2025-07-28")], window=12)
    assert an["flag_count"]==1
    rc=root_cause(None, dict(oil_shock=60, fin=1, fin_month=2))
    assert abs(rc["unexplained"])<1e-9 and approx(rc["total_change"],1.9)

def test_v30_v39_labs():
    from economic_compass import (news_intel, explain_ridge, model_monitor,
        auto_research, peer_compare, governorate_map, sector_dashboard,
        trade_exposure, food_energy_water, labor_wages, V30_V39)
    pts=[(f"{2023+i//12}-{i%12+1:02d}-01",100+i,f"{2023+i//12}-{i%12+1:02d}-28")
         for i in range(48)]
    series=dict(series_id="gdelt_x",label_ar="حجم أخبار",label_en="news volume",
                source="GDELT DOC 2.0 API",licence="GDELT open data",
                unit="value",history=pts)
    ni=news_intel([series,dict(series_id="y",history=pts)])
    assert ni["ok"] and ni["evaluated"]==1 and ni["dropped_unsourced"]==1
    assert ni["headlines"]==[] and ni["sentiment"] is None
    assert news_intel([])["abstained"]
    xi=explain_ridge(pts)
    assert xi["ok"] and abs(xi["unexplained"])<1e-9 and len(xi["parts"])==3
    assert explain_ridge(pts[:10])["abstained"]
    mm=model_monitor(pts)
    assert mm["ok"] and mm["status"]=="green" and mm["mae_drift"]<1e-9
    assert model_monitor(pts[:20])["abstained"]
    ar=auto_research([series])
    assert ar["ok"] and ar["claims"][0]["source"]=="GDELT DOC 2.0 API"
    assert auto_research([series],keyword="zzz-no-match")["abstained"]
    pc=peer_compare([
        dict(country="TUR",indicator="inflation",value=34.9,unit="pct",
             period="2025-01-01",source="World Bank"),
        dict(country="ZAF",indicator="inflation",value=3.2,unit="pct",
             period="2025-01-01",source="World Bank"),
        dict(country="IDN",indicator="inflation",value=1.9,unit="pct",
             period="2025-01-01",source="World Bank"),
        dict(country="PAK",indicator="inflation",value=3.5,unit="pct",
             period="2025-01-01",source="World Bank")])
    assert pc["ok"] and pc["indicators"][0]["peer_count"]==4
    assert pc["indicators"][0]["egypt"] is None
    assert peer_compare([dict(country="EGY",indicator="x",value=1,
                              unit="%",source="s")])["abstained"]
    gm=governorate_map({"cairo":10,"giza":0,"atlantis":5})
    assert len(gm["tiles"])==27 and gm["with_data"]==2
    assert gm["licensed_boundaries"] is False and "atlantis" in gm["rejected"]
    assert governorate_map({})["no_data"]==27
    sec=sector_dashboard([
        dict(id="energy",label_ar="طاقة",indicators=[series],gaps=[]),
        dict(id="water",label_ar="مياه",indicators=[],gaps=["gap"])],
        as_of="2026-12-21")
    assert sec["ok"] and sec["gap_sectors"]==1
    tr=trade_exposure(20,4,current_account_pct_gdp=-3.8,
                      fuel_price_shock_pct=50)
    assert tr["ok"] and approx(tr["new_fuel_share_pct"],27.27272727272727)
    assert approx(tr["stressed_reserves_months"],3.636363636363636)
    assert trade_exposure(reserves_months=4)["abstained"]
    few=food_energy_water(
        food_series=dict(label_ar="عدس",source="WFP",licence="CC BY-IGO",
                         unit="KG",history=pts),
        gas_series=dict(source="Ember",licence="CC BY 4.0",history=pts),
        total_generation_series=dict(source="Ember",licence="CC BY 4.0",
                                     history=[(p[0],p[1]*2,p[2]) for p in pts]))
    assert few["ok"] and approx(few["energy"]["gas_share_pct"],50)
    assert few["water_gap"] and few["water"] is None
    assert food_energy_water()["abstained"]
    lb=labor_wages(employment_series=dict(label_ar="تشغيل",source="ILOSTAT",
                                          licence="ILO",unit="thousand",
                                          history=pts))
    assert lb["ok"] and lb["wage_gap"] and lb["wages"] is None
    lb2=labor_wages(wage_now=110,wage_prev=100,inflation_pct=10)
    assert approx(lb2["wages"]["nominal_change_pct"],10)
    assert approx(lb2["wages"]["real_change_pct"],0)
    assert lb2["wages"]["provenance"]=="user_entered_not_official"
    assert labor_wages()["abstained"]
    assert len(V30_V39)==10

def test_v40_v49_labs():
    from economic_compass import (debt_sustainability, fdi_analysis,
        geo_climate_risk, report_builder_op, render_built_report,
        offline_report, pptx_editable_chart, excel_formulas, power_query_m,
        powerbi_pack, sdmx_json, json_export, parquet_export,
        bilingual_report, V40_V49)
    import io, json, zipfile
    pts=[(f"{2020+i//12}-{i%12+1:02d}-01", 100.0+i, f"{2020+i//12}-{i%12+1:02d}-28")
         for i in range(24)]
    ser=lambda v: dict(label_ar="مؤشر", label_en="Indicator", source="World Bank",
                       licence="CC BY 4.0", unit="pct",
                       history=[(p[0], v, p[2]) for p in pts])
    rows=[dict(id="a", label_ar="أ", label_en="A", value=2.0, unit="pct",
               period_start="2025-01-01", source="World Bank", licence="CC BY 4.0"),
          dict(id="b", label_ar="ب", label_en="B", value=3.0, unit="pct",
               period_start="2025-01-01", source="World Bank", licence="CC BY 4.0")]
    ctx=dict(snapshot="v-test", as_of="2026-12-21", lang="ar",
             fx=dict(gap=2.744, fin=2, residual=0.744, peak=7.014, peak_month=3),
             items=["عنصر"], rows=rows)
    db=debt_sustainability(external_debt_series=ser(47.0),
        debt_service_series=ser(29.8), short_term_series=ser(70.4),
        reserves_series=ser(4.36), debt0_pct_gdp=90, interest_pct=10,
        growth_pct=5, primary_balance_pct=2, years=5)
    assert db["ok"] and db["sourced_indicators"]==4 and len(db["flags"])==4
    assert approx(db["path"][1]["debt_pct_gdp"], 90*1.10/1.05-2)
    assert approx(db["pb_star"], 90*0.05/1.05)
    assert debt_sustainability()["abstained"]
    fd=fdi_analysis(fdi_series=ser(4.23), remittances_series=ser(11.37),
                    current_account_series=ser(-3.82), shock_pp=-2)
    assert fd["ok"] and approx(fd["shock"]["stressed_pct_gdp"], 2.23)
    assert fdi_analysis()["abstained"]
    gr=geo_climate_risk(wgi_series=ser(-0.89))
    assert gr["ok"] and gr["composite_score"] is None and gr["climate_gap"]
    gr2=geo_climate_risk(climate=dict(heat_anomaly_c=2.5))
    assert gr2["counts"]["red"]==1
    assert gr2["signals"][0]["provenance"]=="user_entered_not_official"
    assert geo_climate_risk()["abstained"]
    bd=report_builder_op(["title","summary","gaps"],
                         dict(type="move", id="gaps", dir="up"))
    assert bd["blocks"]==["title","gaps","summary"]
    rep=render_built_report(bd["blocks"], ctx, "md")
    assert rep["ok"] and rep["text"].index("الفجوات") < rep["text"].index("ملخص")
    assert render_built_report([], ctx)["abstained"]
    of=offline_report(rows, ctx)
    assert of["ok"] and of["external_refs"] is False
    assert "addEventListener" in of["html"]
    assert offline_report([], ctx)["abstained"]
    pp=pptx_editable_chart(rows, ctx)
    z=zipfile.ZipFile(io.BytesIO(pp["bytes"]))
    assert "ppt/charts/chart1.xml" in z.namelist()
    assert "ppt/embeddings/Microsoft_Excel_Worksheet1.xlsx" in z.namelist()
    assert b"c:barChart" in z.read("ppt/charts/chart1.xml")
    assert pptx_editable_chart(rows[:1], ctx)["abstained"]
    xl=excel_formulas(rows, ctx)
    z=zipfile.ZipFile(io.BytesIO(xl["bytes"]))
    sheet=z.read("xl/worksheets/sheet1.xml").decode()
    assert "<f>COUNT(B2:B" in sheet and "COUNTIF($D$2:$D$" in sheet and "AVERAGE(B2:B" not in sheet
    assert "Csv.Document" in power_query_m(ctx)
    assert excel_formulas([], ctx)["abstained"]
    pb=powerbi_pack(rows, ctx)
    assert pb["ok"] and len(pb["files"])==5
    assert pb["live_connector"] is False and pb["pbix"] is False
    assert "ليس ملف PBIX" in pb["instructions"]
    assert powerbi_pack([], ctx)["abstained"]
    pq=parquet_export([dict(name="label", type="string"),
                       dict(name="value", type="double")],
                      [["a", 1.5], ["ب", 2.25]])
    assert pq["ok"] and pq["bytes"][:4]==b"PAR1" and pq["bytes"][-4:]==b"PAR1"
    assert parquet_export([dict(name="v", type="double")], [[None]])["abstained"]
    sd=sdmx_json(rows, ctx)
    assert sd["ok"] and json.loads(sd["text"])["data"]["dataSets"]
    js=json_export(rows, ctx)
    assert js["ok"] and json.loads(js["text"])["approved_forecasts"]==0
    bi=bilingual_report(ctx)
    assert bi["ok"] and bi["parity"]["ok"]
    assert "الفجوة المتبقية" in bi["md"] and "Residual gap" in bi["md"]
    assert bilingual_report(dict(fx=dict(gap=1)))["abstained"]
    assert len(V40_V49)==10

def test_v50_v59_labs():
    from economic_compass import (sha256_hex, qr_matrix, qr_svg,
        report_fingerprint, verify_fingerprint, schedule_next, schedule_due,
        schedule_op, archive_op, archive_search, archive_compare,
        openapi_static, workspace_op, comment_op, approval_op, health_check,
        recovery_plan, recovery_restore, fallback_select,
        fallback_chains_from_sources, V50_V59)
    import json
    assert sha256_hex("abc") == \
        "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    ctx = dict(snapshot="v-test", as_of="2026-12-21",
               fx=dict(gap=2.744, fin=2, residual=0.744, peak=7.014,
                       peak_month=3), items=["عنصر"])
    fp = report_fingerprint(ctx)
    assert fp["ok"] and fp["signature_authority"] is False
    assert fp["qr"]["ok"] and "<svg" in fp["qr"]["svg"]
    assert verify_fingerprint(ctx, fp["hash"])["ok"]
    bad = dict(ctx, fx=dict(ctx["fx"], residual=9.999))
    assert not verify_fingerprint(bad, fp["hash"])["ok"]
    assert report_fingerprint(dict(fx=dict(gap=1)))["abstained"]
    q = qr_matrix("HELLO WORLD")
    assert q["ok"] and q["version"] == 1 and q["size"] == 21
    assert qr_matrix("x" * 107)["abstained"]
    assert qr_svg(fp["payload"])["version"] == fp["qr"]["version"]
    nx = schedule_next(dict(freq="weekly", weekday=1, time="09:00"),
                       "2026-12-22T10:00:00")
    assert nx["ok"] and nx["next"].startswith("2026-12-28")
    weekly = dict(id="s1", title="أسبوعي", freq="weekly", weekday=1,
                  time="09:00", enabled=True, last_run="")
    due = schedule_due(weekly, "2026-12-28T10:00:00")
    assert due["due"]
    assert not schedule_due(dict(weekly, last_run=due["due_at"]),
                            "2026-12-28T10:00:00")["due"]
    sl = schedule_op([], dict(type="add", title="تقرير", freq="daily"))
    assert sl["ok"] and len(sl["list"]) == 1
    assert schedule_op([], dict(type="add", title=""))["abstained"]
    ar = archive_op([], dict(type="add", entry=dict(
        title="تقرير أول", at="2026-12-22", snapshot="v-test",
        hash=fp["hash"], gap=2.744, residual=0.744, peak=7.014,
        items=["أ"])))
    ar = archive_op(ar["list"], dict(type="add", entry=dict(
        title="تقرير ثانٍ", at="2026-12-23", snapshot="v-test",
        hash="0" * 64, gap=3.744, residual=1.744, peak=8.014, items=["ب"])))
    assert len(ar["list"]) == 2
    assert len(archive_search(ar["list"], "أول")["hits"]) == 1
    cmp_ = archive_compare(ar["list"][0], ar["list"][1])
    assert cmp_["ok"] and approx(cmp_["gap_diff"], 1.0)
    assert cmp_["same_snapshot"] and not cmp_["same_hash"]
    assert archive_compare(ar["list"][0], None)["abstained"]
    oa = openapi_static(ctx)
    assert oa["ok"] and oa["live_api"] is False
    assert json.loads(oa["json"])["openapi"] == "3.1.0"
    assert oa["openapi"]["info"]["version"] == "V101"
    assert len(oa["openapi"]["paths"]) == 2
    assert len(oa["openapi"]["x-local-engines"]["engines"]) == 51
    assert "no live API server" in oa["markdown"]
    ws = workspace_op([], dict(type="save", name="أزمة", scenario=dict(
        oil_shock=40, gas_shock=40, fx_shock=10, fin=2, fin_month=5),
        report_items=["x"]))
    loaded = workspace_op(ws["list"], dict(type="load", id=ws["item"]["id"]))
    assert loaded["ok"] and loaded["scenario"]["oil_shock"] == 40
    assert workspace_op(ws["list"], dict(type="load", id="no"))["abstained"]
    cm = comment_op([], dict(type="add", author="ريم", text="راجع الرقم"))
    cm = comment_op(cm["list"], dict(type="resolve",
                                     id=cm["list"][0]["id"]))
    assert cm["list"][0]["status"] == "resolved"
    assert comment_op(cm["list"])["summary"]["resolved"] == 1
    assert comment_op([], dict(type="add", text=""))["abstained"]
    imp = comment_op(cm["list"], dict(type="import", comments=[
        dict(id="c-ext", author="أحمد", text="خارجي"), dict(text="")]))
    assert imp["imported"] == 1 and len(imp["list"]) == 2
    ap = approval_op(dict(status="draft", history=[]),
                     dict(to="approved_local", actor="أحمد"))
    assert ap["abstained"]
    ap = approval_op(dict(status="draft", history=[]),
                     dict(to="in_review", actor="أحمد",
                          at="2026-12-22T09:00:00", title="تقرير"))
    ap = approval_op(ap["state"], dict(to="approved_local", actor="ريم",
                                       at="2026-12-22T10:00:00"))
    assert ap["ok"] and ap["official_approval"] is False
    assert ap["approved_forecasts"] == 0
    assert approval_op(ap["state"], dict(type="verify"))["ok"]
    tampered = json.loads(json.dumps(ap["state"]))
    tampered["history"][0]["actor"] = "مزور"
    assert not approval_op(tampered, dict(type="verify"))["ok"]
    st_c = dict(status="draft", history=[])
    for _ in range(105):
        to = "in_review" if st_c["status"] == "draft" else "draft"
        st_c = approval_op(st_c, dict(to=to, actor="a",
                                      at="2026-12-22"))["state"]
    assert len(st_c["history"]) == 100
    assert approval_op(st_c, dict(type="verify"))["ok"]
    hl = health_check(series_count=33, licence_coverage_pct=100,
                      snapshot_age_days=1, storage_bytes=1000,
                      engine_ms=2, recent_errors=0)
    assert hl["ok"] and hl["counts"]["pass"] == 6
    assert hl["composite_score"] is None
    assert not health_check(series_count=0, licence_coverage_pct=10,
                            snapshot_age_days=90)["ok"]
    rp = recovery_plan(failures=2, has_backup=True)
    assert rp["action"] == "retry_with_backoff" and rp["delay_ms"] == 2000
    assert rp["schedule"] == [1000, 2000, 4000, 8000, 16000]
    assert recovery_plan(failures=5, has_backup=True)["action"] == \
        "restore_last_good_backup"
    assert recovery_plan(failures=5, has_backup=False)["abstained"]
    backup = json.dumps(dict(schema="economic-compass-workspace/1",
                             state=dict(scenario=dict(oilShock=33))))
    assert recovery_restore(backup)["ok"]
    assert recovery_restore("{bad")["abstained"]
    assert recovery_restore('{"random": 1}')["abstained"]
    chains = fallback_chains_from_sources([
        dict(source="A", licence="CC BY", series_count=3),
        dict(source="B", licence="CC BY", series_count=2)])
    assert len(chains) == 1
    assert chains[0]["sources"][-1]["name"] == "local_snapshot_labelled"
    chain = dict(id="c", sources=[dict(name="A"), dict(name="B")])
    assert fallback_select(chain, dict(A="available"))["chosen"]["name"] == "A"
    assert fallback_select(chain, dict(A="unavailable",
                                       B="available"))["used_fallback"]
    assert fallback_select(chain, {})["abstained"]
    assert fallback_select(chain, dict(A="unavailable",
                                       B="unavailable"))["abstained"]
    assert len(V50_V59) == 10


def test_v60_v64_labs():
    from economic_compass import (load_stress_simulation,
        disaster_recovery_plan, dr_backup_bundle, dr_backup_verify,
        pwa_readiness, notification_plan, onprem_pack, quality_audit,
        V60_V64)
    import json, os
    ld = load_stress_simulation(users=1000, requests_per_user=20,
                                service_ms=5, think_ms=1000, workers=8)
    assert ld["ok"] and ld["total_requests"] == 20000
    assert approx(ld["offered_rps"], 995.025)
    assert ld["capacity_rps"] == 1600
    assert approx(ld["utilization"], 0.622)
    assert approx(ld["est_response_ms"], 13.224)
    assert ld["verdict"] == "stable_declared_model"
    assert ld["server_claim"] is False and ld["real_users_tested"] == 0
    sat = load_stress_simulation(users=10000, requests_per_user=10,
                                 service_ms=10, think_ms=100, workers=4)
    assert sat["saturated"] and sat["est_response_ms"] is None
    assert sat["queue_growth_per_sec"] > 0
    assert load_stress_simulation(users=0)["abstained"]
    assert load_stress_simulation(users=10, service_ms=0)["abstained"]
    dr = disaster_recovery_plan(backup_age_hours=12, copies=3,
                                offsite_copy=True,
                                restore_tested_days_ago=30,
                                restore_minutes=60, rpo_hours=24,
                                rto_hours=4)
    assert dr["ok"] and dr["counts"]["pass"] == 6
    assert dr["composite_score"] is None
    assert "RPO: 24h" in dr["plan_markdown"]
    bad = disaster_recovery_plan(backup_age_hours=200, copies=1)
    assert not bad["ok"] and bad["counts"]["fail"] >= 3
    assert disaster_recovery_plan(rpo_hours=0)["abstained"]
    bundle = dr_backup_bundle({"b": 1, "a": "x", "n": 2.5}, snapshot="s")
    assert bundle["hash"] == \
        "a30a56512d00734aa81d64abf1171437d7ac8a528ca7141d761e676dad8ee6ae"
    assert dr_backup_verify(bundle["text"])["ok"]
    assert not dr_backup_verify(
        bundle["text"].replace('"b": 1', '"b": 9'))["ok"]
    assert dr_backup_verify("{bad")["abstained"]
    pwa = pwa_readiness(has_manifest=True, service_worker="registered",
                        secure_context=True, has_icons=True,
                        display_standalone=True,
                        notification_permission="granted", online=True)
    assert pwa["ok"] and pwa["counts"]["pass"] == 7
    assert pwa["native_app"] is False and pwa["push_server"] is False
    assert not pwa_readiness(notification_permission="denied")["ok"]
    assert notification_plan(permission="granted", title="تنبيه")["ok"]
    assert notification_plan(permission="denied", title="x")["abstained"]
    assert notification_plan(permission="granted", title=" ")["abstained"]
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(root, "data", "data.json"),
              encoding="utf-8") as fh:
        snap = json.load(fh)["snapshot_id"]
    pack = onprem_pack(port=8080, host="localhost", snapshot=snap)
    assert pack["ok"] and len(pack["file_names"]) == 6
    assert pack["deployed"] is False
    assert pack["tested_on_operator_infra"] is False
    for name, content in pack["files"].items():
        with open(os.path.join(root, name), encoding="utf-8") as fh:
            assert fh.read() == content
    assert onprem_pack(port=0)["abstained"]
    assert onprem_pack(host="bad host!")["host"] == "localhost"
    qa = quality_audit(snapshot=snap, approved_forecasts=0,
                       licence_coverage_pct=100, series_count=33,
                       hypothetical_labelled=True, snapshot_age_days=1,
                       tests_run=506, tests_dom=189, tests_python=16,
                       csp_present=True, external_scripts=0,
                       secrets_found=0, eval_used=False,
                       secure_context=True, local_data_only=True,
                       no_tracking_declared=True)
    assert qa["ok"] and qa["counts"]["pass"] == 13
    assert qa["composite_score"] is None
    assert qa["certification_claimed"] is False
    assert qa["by_category"]["security"]["pass"] == 5
    assert "صفر توقعات معتمدة" in qa["report_markdown"]
    assert not quality_audit(approved_forecasts=3, eval_used=True)["ok"]
    assert not quality_audit()["ok"]
    assert len(V60_V64) == 5



def test_v65_v70_labs():
    from economic_compass import (composite_index, cost_of_inaction,
        policy_conflict, decision_evaluation, economic_memory,
        operations_room, V65_V70)
    comps = [dict(id="energy", score=70, weight=30),
             dict(id="fx", score=65, weight=25),
             dict(id="debt", score=60, weight=20),
             dict(id="food", score=55, weight=15),
             dict(id="external", score=50, weight=10)]
    ci = composite_index(comps)
    assert ci["ok"] and ci["index"] == 62.5
    assert ci["band"] == "elevated_declared_band"
    assert ci["coverage_pct"] == 100 and ci["equal_weight_index"] == 60
    assert ci["contributions"][0]["contribution"] == 21
    assert approx(sum(c["contribution"] for c in ci["contributions"]),
                  62.5)
    assert ci["sensitivity_range"] == [59.5, 65.5]
    assert ci["max_leave_one_out_swing"] == 3.214
    low = composite_index([dict(c, score=None)
                           if c["id"] in ("energy", "fx") else c
                           for c in comps])
    assert low["abstained"] and low["index"] is None
    assert low["coverage_pct"] == 45
    renorm = composite_index(
        [dict(c, score=None) if c["id"] in ("energy", "fx") else c
         for c in comps], min_coverage_pct=40)
    assert renorm["ok"] and approx(renorm["index"], 56.111)
    assert composite_index([dict(id="a", score=101, weight=1),
                            dict(id="b", score=1, weight=1)])["abstained"]
    ia = cost_of_inaction(monthly_exposure_bn=0.5,
                          escalation_pct_per_month=2,
                          action_cost_now_bn=2, uncertainty_pct=30)
    assert [r["months"] for r in ia["rows"]] == [1, 3, 6]
    assert [r["total_delay_cost"] for r in ia["rows"]] == \
        [0.05, 0.183, 0.469]
    assert ia["rows"][2]["uncertainty_low"] == 0.329
    assert ia["rows"][2]["uncertainty_high"] == 0.61
    assert cost_of_inaction(1, 10, 0, 0)["rows"][2][
        "cumulative_extra"] == 2.487
    assert cost_of_inaction(1, 0)["verdict"] == \
        "zero_delay_cost_under_declared_assumptions"
    assert cost_of_inaction(-1, 2)["abstained"]
    assert cost_of_inaction(1, None)["abstained"]
    pc = policy_conflict(
        ["fx", "inflation", "growth", "fiscal"],
        [dict(id="tightening",
              effects=dict(fx=40, inflation=50, growth=-30, fiscal=10)),
         dict(id="support",
              effects=dict(fx=-35, inflation=-40, growth=45, fiscal=-25)),
         dict(id="subsidy",
              effects=dict(fx=-10, inflation=-15, growth=20,
                           fiscal=-40))])
    assert pc["ok"] and pc["pairs_with_conflict"] == 2
    assert pc["pairs"][0]["conflict_intensity"] == 28.75
    assert pc["pairs"][2]["alignment_intensity"] == 17.5
    assert pc["recommendation"] is None and pc["winner"] is None
    assert all(s["internal_tradeoff"] and s["pareto"]
               for s in pc["summaries"])
    assert policy_conflict(["a", "b"],
                           [dict(id="x", effects=dict(a=101, b=1)),
                            dict(id="y", effects=dict(a=1, b=1))])[
        "abstained"]
    ev = decision_evaluation([
        dict(id="residual_gap", target=0.744, actual=0.594,
             direction="lower_better", tolerance_pct=10),
        dict(id="peak", target=3, actual=3.2,
             direction="lower_better", tolerance_pct=10),
        dict(id="coverage", target=90, actual=85,
             direction="higher_better", tolerance_pct=5),
        dict(id="response_days", target=30, actual=None,
             direction="lower_better", tolerance_pct=10)])
    assert ev["counts"] == dict(exceeded=1, met=1, missed=1, missing=1)
    assert ev["coverage_pct"] == 75
    assert ev["weighted_met_share_pct"] == 66.667
    assert ev["composite_score"] is None
    assert ev["verdict"] == "incomplete_missing_actuals"
    assert decision_evaluation([
        dict(id="z", target=0, actual=None,
             direction="lower_better")])["abstained"]
    mem = economic_memory([
        dict(id="a", label="Brent licensed", kind="licensed",
             source="World Bank CC BY 4.0", date="2026-11-01"),
        dict(id="b", label="FX hypothetical", kind="hypothetical",
             source="fx_ref (hypothetical)", date="2026-12-21"),
        dict(id="c", label="Unsourced", kind="licensed", source="",
             date="2026-01-01")])
    assert mem["matched"] == 2 and len(mem["rejected"]) == 1
    assert mem["entries"][0]["id"] == "b"
    assert economic_memory(mem["entries"], query="brent")["matched"] == 1
    assert economic_memory(mem["entries"],
                           query="no-such-thing")["abstained"]
    ops = operations_room(
        index=dict(value=62.5, coverage_pct=100),
        delay=dict(total6=0.469),
        conflict=dict(pairs_with_conflict=2, total_pairs=3),
        evaluation=dict(missed=1, missing=1, total=4),
        memory=dict(entries=37, licensed=34),
        approved_forecasts=0, snapshot_age_days=1)
    assert ops["ok"] and ops["counts"] == {"pass": 5, "warn": 2,
                                           "fail": 0}
    assert ops["verdict"] == "discuss_with_declared_gaps"
    assert ops["recommendation"] is None
    assert ops["composite_score"] is None
    assert "صفر توقعات معتمدة" in ops["brief_markdown"]
    assert not operations_room(approved_forecasts=2)["ok"]
    assert len(V65_V70) == 6

def test_v71_proven_gaps():
    from economic_compass import whatif, nowcast, gap_ledger_v71
    golden=[(20,40,10,2,5,2.994,2.594,0.594,6.939),(0,0,0,0,1,2.46,2.06,2.06,6.672),
      (-99,-99,-99,-3,99,0.0246,-0.3754,0,5.4543),(100,120,60,5,6,4.962,4.562,0,7.923),
      (-50,-50,-30,0,3,1.23,0.83,0.83,6.057)]
    for g in golden:
        r=whatif(*g[:5])
        got=(r["bill_usd"],r["fx"]["gap"],r["fx"]["residual"],r["fx"]["peak"])
        assert all(abs(a-b)<1e-6 for a,b in zip(got,g[5:])), (g,got)
    pts=[[f"2024-{m:02d}-01",100+m,f"2024-{m:02d}-15"] for m in range(1,13)]+\
        [[f"2025-{m:02d}-01",112+m,f"2025-{m:02d}-15"] for m in range(1,7)]
    revised=pts+[["2024-06-01",9999,"2025-06-01"]]
    a,b=nowcast(pts),nowcast(revised)
    assert a["backtest_mae"]==b["backtest_mae"]==0.0  # later revision must not leak into origins
    gl=gap_ledger_v71()
    assert len(gl)==10 and sum(x["status"]=="closed" for x in gl)==3

def test_v719_financing_transfer():
    from economic_compass import (whatif, fx_ref, financing_lines,
                                  bilingual_report, report_fingerprint)
    f = whatif(20, 40, 10, 2, 2)["fx"]  # حالة المراجعة
    assert approx(f["gap"], 2.594) and approx(f["final_gap"], 0.594)
    assert approx(f["peak_before"], 6.939) and approx(f["peak_after"], 4.939)
    assert approx(f["peak_improvement"], 2.0)
    assert f["peak_month_before"] == 3 and f["peak_month_after"] == 3
    assert f["intervention_cost"] is None  # مجهولة بلا معدل، ليست صفرًا
    assert approx(whatif(20, 40, 10, 2, 2, cost_rate=0.05)["fx"]
                  ["intervention_cost"], 0.1)
    assert approx(f["cost_of_inaction_gap"], 2.594)
    assert approx(f["delay1_effect"], 0.0) and approx(f["delay3_effect"], 2.0)
    assert approx(f["delay6_final_gap"], 2.594)
    ref = fx_ref(fin=2, fin_month=5)
    assert approx(ref["gap"], 2.744) and approx(ref["residual"], 0.744)
    assert approx(ref["peak_before"], 7.014)
    for lang in ("ar", "en"):
        lines = financing_lines(f, lang, "scenario")
        assert any("4.939" in l for l in lines)
        assert any("6.939" in l for l in lines)
    bi = bilingual_report(dict(snapshot="S", as_of="2026-12-22", fx=f, items=[]))
    assert bi["ok"] and "4.939" in bi["md"]
    fp = report_fingerprint(dict(snapshot="S", as_of="2026-12-22", fx=f, items=[]))
    assert "peak_after=4.939" in fp["canonical"]
    assert "intervention_cost=unknown" in fp["canonical"]

def test_v72_horizon_and_personal():
    import json, os
    from economic_compass import (ml_backtest_avail, ml_backtest_horizons,
                                  series_backtest)
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    D = json.load(open(os.path.join(root, "data", "data.json"), encoding="utf-8"))
    dubai = [s for s in D["series"].values()
             if "dubai_usd_bbl" in s["series_id"]][0]
    eff = ml_backtest_avail(dubai["history"], 40)
    drift = [r for r in eff if r["model"] == "Drift"][0]
    assert drift["horizon_steps"] == 2
    assert abs(drift["mae"] - 7.0807) < 0.00005  # واعٍ بالأفق، لا 7.0171
    hz = ml_backtest_horizons(dubai["history"], 40, (1, 3, 6, 12))
    assert [h["n"] for h in hz["horizons"]] == [200, 198, 195, 189]
    assert all(m["n"] == h["n"] for h in hz["horizons"] for m in h["models"])
    # V73: 11 models — ARMA-approx H1, M0 H3, ETS H6, tie H12
    assert hz["horizons"][0]["best"] == "ARMA11_approx_OLS"
    assert hz["horizons"][1]["best"] == "M0_last_value"
    assert hz["horizons"][2]["best"] == "ETS_ANN"
    assert hz["horizons"][3]["best"] is None and hz["horizons"][3]["tie"]
    pers = dict(series_id="p", personal=True,
                history=[[f"2025-{i+1:02d}-01", 100 + i*3, None]
                         for i in range(12)])
    pr = series_backtest(pers)
    assert pr["horizons"][0]["n"] == 6 and pr["min_train"] == 6
    ridge = [m for m in pr["horizons"][0]["models"]
             if m["model"] == "Ridge_lag3"][0]
    m0 = [m for m in pr["horizons"][0]["models"]
          if m["model"] == "M0_last_value"][0]
    assert ridge["status"] == "fallback_last_value_insufficient_training"
    assert ridge["trained"] == 0 and ridge["fallback"] == 6
    assert approx(ridge["mae"], m0["mae"])
    assert pr["horizons"][2]["status"] == "insufficient_data"
    assert pr["horizons"][3]["status"] == "insufficient_data"


def test_v73_competition():
    import json as _json, os as _os
    dub = None
    for cand in ("data/data.json", "../data/data.json"):
        if _os.path.exists(cand):
            D = _json.load(open(cand))
            dub = [x for x in D["series"].values()
                   if "dubai_usd_bbl" in x["series_id"]][0]
            break
    assert dub is not None
    r = ml_backtest_horizons(dub["history"], min_train=40,
                             horizons=(1, 3, 6, 12))
    assert [h["n"] for h in r["horizons"]] == [200, 198, 195, 189]
    assert all(len(h["models"]) == 11 for h in r["horizons"])
    mae = lambda hi, mid: [m["mae"] for m in r["horizons"][hi]["models"]
                           if m["model"] == mid][0]
    assert abs(mae(0, "ARMA11_approx_OLS") - 4.4801) < 5e-5
    assert abs(mae(0, "GBT_stumps") - 4.6565) < 5e-5
    assert abs(mae(0, "ETS_ANN") - 4.6304) < 5e-5
    assert r["horizons"][3]["tie"] and r["horizons"][3]["best"] is None
    cards = {c["id"]: c["status"] for c in model_cards_73()}
    # V88: SARIMA/XGBoost ركضا بالمكتبات خارجيًا ومسجلان بملف نتائج
    assert cards["SARIMA"] == "offline_library_run_recorded_in_results_file_not_browser"
    assert cards["XGBoost"] == "offline_library_run_recorded_in_results_file_not_browser"
    assert cards["LSTM_GRU"] == "not_run_unavailable"
    assert sum(1 for v in cards.values() if v.startswith("run")) == 11
    fm = forecast_models()
    short = [100.0 + i for i in range(10)]
    assert fm["GBT_stumps"](short, 1)[1].startswith("fallback")
    assert "36" in fm["GBT_stumps"](short, 1)[2]
    assert fm["SeasonalNaive"](short, 1, {})[2].endswith("unavailable_for_frequency") or "unavailable" in fm["SeasonalNaive"](short, 1, {})[2]

def test_v74_hybrid():
    import json as _json, os as _os
    dub = None
    for cand in ("data/data.json", "../data/data.json"):
        if _os.path.exists(cand):
            D = _json.load(open(cand))
            dub = [x for x in D["series"].values()
                   if "dubai_usd_bbl" in x["series_id"]][0]
            break
    assert dub is not None
    hy = hybrid_lab_74(series_backtest(dub))
    assert len(hy["horizons"]) == 4
    assert all(len(h["methods"]) == 5 for h in hy["horizons"])
    dyn = [m for m in hy["horizons"][0]["methods"]
           if m["method"] == "DynamicInverseMAE2"][0]
    assert abs(dyn["mae"] - 4.5256) < 5e-5 and dyn["beats_m0"]
    assert dyn["dm_p"] > 0.05 and dyn["placebo_p"] > 0.05
    assert hy["adoption"] == "frozen_criteria_not_met_on_this_series"
    assert hy["approved_forecasts"] == 0
    cal = hy["horizons"][0]["calibration"]["M0_last_value"]
    assert abs(cal["level80"]["actual"] - 79.27) < 0.05
    assert abs(cal["level90"]["actual"] - 89.02) < 0.05
    assert len(adoption_criteria_74()["criteria"]) == 5
    assert len(hy["registry"]) == 8

def test_v75_v80_review_closure():
    import json as _json
    D = _json.load(open("data/data.json"))
    cur = [{"series_id":"x","period_start":"2025-01-01","value":1,"unit":"u",
            "source":"s","licence":"CC BY 4.0","available_date":"2025-02-01"}]
    cand = [dict(cur[0], value=2)]
    assert update_cycle_75(cur, cand)["status"] == "staged_awaiting_human_approval"
    pub = update_cycle_75(cur, cand, human_approved=True)
    assert pub["publishable"] and pub["diff"]["revisions"][0]["delta"] == 1
    assert rollback_update_75(pub["published_rows"], pub["rollback_rows"])["rows"][0]["value"] == 1
    bad = update_cycle_75(cur, [dict(cur[0], value=None)], human_approved=True)
    assert bad["status"] == "empty_candidate_refused_previous_kept" and bad["quarantine"]
    assert data_ledger_76(D)["unexplained_difference"] == 264
    assert additions_ledger_77(D)["counts"] == {"total":58,"computed":12,"abstention":7,"explanation":39,"computed_elsewhere_in_labs":32}
    assert sections_ledger_77(D)["counts"]["partial"] == 9
    assert plain_term_78("MAE")["known"]
    rep = executive_report_79(fx_ref(2, 2, -0.15))
    assert len(rep["sheets"]) == 7 and len(rep["slides"]) == 6
    dr = decision_room_80(20, 40, 10, 2, 2)
    assert abs(dr["result"]["gap"] - 2.594) < 1e-9
    assert abs(dr["result"]["residual"] - 0.594) < 1e-9
    assert dr["result"]["peak_before"] == 6.939 and dr["result"]["peak_after"] == 4.939
    assert decision_room_80(oil_shock=20)["abstained"]
    acc = acceptance_80(D, {"update_cycle": True})
    assert acc["verdict"] == "VERIFIED WITH LIMITATIONS"
    assert "real_users_tested" in acc["open"]

def test_v81_audit_fixes():
    import json as _json
    D = _json.load(open("data/data.json"))
    cur = [{"series_id":"x","period_start":"2025-01-01","value":1,"unit":"u",
            "source":"s","licence":"CC BY 4.0","available_date":"2025-02-01"}]
    assert update_cycle_75(cur, [], human_approved=True)["status"] == "empty_candidate_refused_previous_kept"
    dl = data_ledger_76(D)
    assert dl["usable_ok_rows"] == 12169 and dl["quarantined_fragment_rows"] == 3
    assert dl["gdelt_attention_rows"] == 6086 and dl["gdelt_zero_rows"] == 5932
    assert len(dl["blocked_candidates"]) == 8
    assert plain_term_78("clean")["known"] and plain_term_78("Ridge λ")["meaning_ar"]
    rep = executive_report_79(fx_ref(2, 2, -0.15))
    keys = [r[0] for r in rep["rows"]]
    assert "peak_month_after" in keys and "foregone_peak_reduction" in keys
    assert executive_report_79(None)["ok"] is False
    assert decision_room_80(-60, 40, 10, 2, 2)["abstained"]
    assert decision_room_80(20, 40, 10, 2, 2, delay_months="x")["abstained"]
    assert decision_room_80(20, 40, 10, 200, 2)["abstained"]


def test_v811_review_fixes():
    dr = decision_room_80(40, 40, 10, 2, 1, 0)
    assert abs(dr["result"]["gap"] - 3.044) < 1e-9
    assert abs(dr["result"]["residual"] - 1.044) < 1e-9
    assert abs(dr["result"]["peak_before"] - 7.164) < 1e-9
    assert abs(dr["result"]["peak_after"] - 5.164) < 1e-9
    r = scenario_result_81(dr["scenario"])
    assert abs(r["fx"]["gap"] - 3.044) < 1e-9
    assert abs(r["fx"]["peak_after"] - 5.164) < 1e-9
    assert len(executive_sheets_81(r)) == 7
    assert len(executive_slides_81(r)) == 6
    pq = parse_question_81("ماذا لو ارتفع النفط 50% وتأخر التمويل 3 أشهر؟")
    assert pq["extracted"]["oilShock"] == 50
    assert pq["extracted"]["delayMonths"] == 3
    assert "gasShock" in pq["missing"] and pq["needs_confirmation"]
    assert parse_question_81("النفط 50% والنفط 20%")["conflicts"]
    def mk(rev):
        pts, y, mo = [], 2012, 1
        for i in range(120):
            ay, am = (y + 1, 1) if mo == 12 else (y, mo + 1)
            pts.append([f"{y}-{mo:02d}-01", 100 + i * 0.5 + ((i * 7) % 5),
                        f"{ay}-{am:02d}-01"])
            y, mo = (y + 1, 1) if mo == 12 else (y, mo + 1)
        for x in pts:
            if x[0] == "2018-06-01":
                x[1] = 107
        if rev:
            pts.append(["2018-06-01", 999, "2030-03-01"])
        return pts
    a = hybrid_lab_74(ml_backtest_horizons(mk(False), min_train=24, horizons=(1,)))
    b = hybrid_lab_74(ml_backtest_horizons(mk(True), min_train=24, horizons=(1,)))
    assert a["horizons"][0]["predictions"] == b["horizons"][0]["predictions"]
    assert a["horizons"][0]["weight_history"] == b["horizons"][0]["weight_history"]

def test_v812_review_fixes():
    import json as _json
    D = _json.load(open("data/data.json"))
    sc40 = {"oilShock": 40, "gasShock": 40, "fxShock": 10, "fin": 2,
            "finMonth": 1, "delayMonths": 0}
    st = {"scenario": sc40, "decisionQuestion": "سؤالي المؤكد",
          "decisionQuestionScenario": dict(sc40)}
    assert question_for_state_812(st) == "سؤالي المؤكد"
    st2 = {"scenario": dict(sc40, oilShock=20, finMonth=2),
           "decisionQuestion": "سؤال قديم 40%",
           "decisionQuestionScenario": dict(sc40)}
    q2 = question_for_state_812(st2)
    assert "النفط 20%" in q2 and "الشهر 2" in q2 and "النفط 40%" not in q2
    assert "النفط 40%" in scenario_question_812(sc40)
    pq = parse_question_81("النفط 50%")
    assert "صدمة الغاز" in pq["message_ar"]
    assert "gasShock" not in pq["message_ar"]
    dr = decision_room_80(40, 40, 10, 2, 1, 0)
    assert "بيانات قطاعية مرخصة" in " ".join(dr["gaps"])
    assert "sector_impacts" not in " ".join(dr["gaps"])
    b = forecast_board_812(D)
    assert abs(b["rows"][0]["estimate"] - 92.15) < 1e-9
    assert abs(b["rows"][1]["estimate"] - 16.83) < 1e-9
    assert b["rows"][0]["backtest_n"] == 227
    assert abs(b["rows"][0]["backtest_mae"] - 5.107048458149779) < 1e-9
    assert b["rows"][2]["abstained"] and b["rows"][2]["estimate"] is None
    assert b["rows"][3]["abstained"] and b["rows"][3]["estimate"] is None
    assert b["approved_forecasts"] == 0 and b["issued_at"] == D["as_of"]

    # audit fixes (mirror JS): revision timing, fail-closed board,
    # data-driven gold/USD abstention, hybrid common-case ranking
    def mk14():
        out = []
        for i in range(14):
            y, m = 2025 + i // 12, i % 12 + 1
            nm, ny = (1, y + 1) if m == 12 else (m + 1, y)
            out.append([f"{y}-{m:02d}-01", 100 + i, f"{ny}-{nm:02d}-10"])
        return out
    from economic_compass import nowcast as _nc, hybrid_lab_74 as _hy, \
        series_backtest as _sb
    assert _nc(mk14(), as_of="2026-04-01")["backtest_mae"] == 0
    rev14 = mk14() + [["2026-01-01", 10000, "2026-03-15"]]
    r14 = _nc(rev14, as_of="2026-04-01")
    assert r14["backtest_mae"] == 0 and r14["backtest_n"] == 1
    import copy as _copy
    Dno = _copy.deepcopy(D); del Dno["as_of"]
    dk = [k for k in Dno["series"] if "dubai_usd_bbl" in k][0]
    Dno["series"][dk]["history"].append(["2026-12-01", 999, "2027-01-10"])
    bno = forecast_board_812(Dno)
    assert bno["issued_at"] is None
    assert all(r["abstained"] and r["estimate"] is None
               for r in bno["rows"])
    Dg = _copy.deepcopy(D)
    hist30 = []
    for i in range(30):
        y, m = 2024 + i // 12, i % 12 + 1
        nm, ny = (1, y + 1) if m == 12 else (m + 1, y)
        hist30.append([f"{y}-{m:02d}-01", 2000 + i, f"{ny}-{nm:02d}-10"])
    Dg["series"]["gold_direct_licensed"] = {
        "series_id": "gold_direct_licensed", "unit": "$/troy oz",
        "source": "X", "licence": "CC BY 4.0", "history": hist30}
    Dg["series"]["usd_egp_annual_official"] = {
        "series_id": "usd_egp_annual_official", "unit": "EGP",
        "source": "X", "licence": "CC BY 4.0", "history": hist30}
    bg = forecast_board_812(Dg)
    assert bg["rows"][2]["ok"] and bg["rows"][2]["estimate"] is not None
    assert bg["rows"][3]["abstained"] and bg["rows"][3]["estimate"] is None
    assert "annual" in bg["rows"][3]["reason_en"]
    Dshort = _copy.deepcopy(D)
    Dshort["series"][dk]["history"] = Dshort["series"][dk]["history"][-5:]
    assert "Insufficient" in forecast_board_812(Dshort)["rows"][0]["reason_en"]
    assert all(r["abstained"] for r in forecast_board_812(
        {"as_of": "2026-12-21",
         "series": {"a": {"history": []}}})["rows"])
    assert b["rows"][0]["next_period_started"] is True
    assert b["rows"][1]["next_period_started"] is True
    dub_h = [x for x in D["series"].values()
             if "dubai_usd_bbl" in x["series_id"]][0]
    hy_h = _hy(_sb(dub_h))
    for h in hy_h["horizons"]:
        assert h["common_cases"] > 0
        assert all(m["n_common_cases"] == h["common_cases"]
                   and m["mae_common_cases"] is not None
                   for m in h["methods"])
        assert h["methods"][0]["method"] == h["best_descriptive"]
        assert all(h["methods"][0]["mae_common_cases"]
                   <= m["mae_common_cases"] + 1e-12
                   for m in h["methods"])



def test_v812_persistence_audit():
    sc40 = {"oilShock": 40, "gasShock": 40, "fxShock": 10, "fin": 2,
            "finMonth": 1, "delayMonths": 0}
    st = {"scenario": sc40,
          "decisionQuestion": scenario_question_812(sc40, "ar"),
          "decisionQuestionScenario": dict(sc40)}
    assert question_for_state_812(st, "en").startswith("What if oil rises 40%")
    assert "النفط 40%" in question_for_state_812(st, "ar")
    st2 = {"scenario": sc40, "decisionQuestion": "سؤالي المؤكد نفط 40% شهر 1",
           "decisionQuestionScenario": dict(sc40)}
    assert question_for_state_812(st2, "en") == "سؤالي المؤكد نفط 40% شهر 1"
    r = scenario_result_81(sc40)
    q = "سؤالي المؤكد نفط 40% شهر 1"
    assert q in str(executive_sheets_81(r, question=q))
    assert q in str(executive_slides_81(r, question=q))

def test_v82_v87_refocus():
    import json as _json
    core=_json.load(open("data/forecast-core.json"))
    data=_json.load(open("data/data.json"))
    b=market_board_82(core,data)
    assert len(b["cards"])==4 and b["approved_forecasts"]==0
    assert b["cards"][0]["last_value"]==95.3
    assert b["cards"][1]["last_value"]==3821.0
    assert b["cards"][2]["last_value"]==16.66
    assert b["cards"][3]["last_value"]==50.3017
    assert b["cards"][3]["last_period"]=="2026-08-01"
    a=acceptance_87(core,data)
    assert a["verdict"]=="VERIFIED WITH LIMITATIONS"
    assert "usd_egp_monthly_licensed_daily_blocked" in a["passed"]



def test_v871_track_a_engines():
    import json as _json
    core=_json.load(open("data/forecast-core.json"))
    data=_json.load(open("data/data.json"))
    e=market_engine_84(core,data,"brent")
    h=e["horizons"][0]
    assert h["unstable"] and h["point"]==95.3 and h["point_model"]=="M0_last_value"
    assert h["rejected_model"]=="Ridge_lag3" and abs(h["raw_point"]-77.71)<0.01
    assert abs(h["lo"]-87.5)<1e-9 and abs(h["hi"]-103.1)<1e-9
    assert abs(h["best_mae"]-4.933398736585038)<1e-9
    assert abs(h["m0_mae"]-5.194444444444443)<1e-9 and h["n"]==180
    g=market_engine_84(core,data,"gold")["horizons"][0]
    assert abs(g["point"]-3710.37)<0.01 and abs(g["best_mae"]-55.6192)<1e-3
    lng=market_engine_84(core,data,"lng_japan")["horizons"][0]
    assert abs(lng["point"]-16.53)<0.01 and abs(lng["best_mae"]-0.6121)<1e-3
    assert market_engine_84(core,data,"usd_egp")["state"]=="insufficient"
    usd=market_engine_84(core,data,"usd_egp_monthly")
    assert usd["ok"] and usd["last_value"]==50.3017 and len(usd["horizons"])==4
    g21=market_engine_84(core,data,"gold_gram21_theoretical")
    assert g21["ok"] and abs(g21["last_value"]-6241.9292)<1e-9
    cpi=market_engine_84(core,data,"egypt_cpi_yoy_monthly")
    assert cpi["ok"] and cpi["last_period"]=="2026-10-01"
    pol=market_engine_84(core,data,"egypt_policy_rate_related_monthly")
    assert pol["ok"] and pol["last_value"]==22.5 and pol["last_period"]=="2025-08-01"
    db=data_base_83(core,data)
    assert db["markets"][3]["status"]=="licensed_monthly_imf_annual_wdi_daily_blocked"
    assert "usd_egp_monthly" in db["markets"][3]["series"] and len(db["markets"])==5
    b=market_board_82(core,data)
    assert b["cards"][0]["state"]=="reference" and b["cards"][0]["next"]["point"]==95.3
    assert b["cards"][1]["state"]=="reference"  # V89 Jan target: M0 best and b["cards"][3]["last_value"]==50.3017
    r1=forecast_registry_86(core,data)
    r2=forecast_registry_86(core,data,issued=r1["entries"])
    assert len(r2["entries"])==12 and r2["persisted"] is False
    hy=hybrid_markets_85(core,data)
    assert hy["verdict"]=="frozen_not_approved" and hy["approved_forecasts"]==0
    assert hy["replicated_markets"]==0


def test_v88_trackb_models():
    # قيم ذهبية مكافئة بتًا لمرآة JS على سلسلة حسابية حتمية
    hist=[80+i*0.02+((i*37)%11-5)*0.3+((i*13)%7-3)*0.17 for i in range(180)]
    exog=[[50+i*0.01+((i*17)%9-4)*0.2 for i in range(180)],
          [20+((i*7)%5-2)*0.4 for i in range(180)]]
    ctx=dict(seasonal_period=12,exog=exog)
    golden={"SARIMA_approx_HR_seasonal":83.1810858530981,
      "SARIMAX_approx_OLS_exog":83.190223105838,
      "ARDL_diff_OLS":82.29074300134315,"VAR2_diff_OLS":82.90923367045383,
      "RandomForest_pure_python":83.05556734099234,
      "GBDT_d2_approx_not_xgboost":82.84815619099929,
      "GBDT_leafwise_approx_not_lightgbm":82.5487353413119,
      "GBDT_oblivious_approx_not_catboost":82.55380686088039,
      "QuantileGBDT_approx":82.27877691370672,
      "QuantileLinear_pinball_IRLS":82.22984840287145,
      "GARCH11_QMLE_pure_python":82.4535754189944}
    models=trackb_models_v88()
    assert set(models)==set(golden) and len(models)==11
    for name,fn in models.items():
        pred,status,label=fn(hist,3,ctx)
        assert status=="trained", (name,status,label)
        assert abs(pred-golden[name])<1e-9, (name,pred,golden[name])
    # تسميات صادقة: لا ادعاء مكتبة في التقريبات
    cards={c["id"]:c["status"] for c in model_cards_v88()}
    assert cards["SARIMA_statsmodels"].startswith("offline_library_run")
    assert cards["XGBoost_lib"].startswith("offline_library_run")
    assert cards["LSTM_GRU"]=="not_run_unavailable"
    assert "not_xgboost" in cards["GBDT_d2_approx_not_xgboost"]
    assert "not_sarima" in cards["SARIMA_approx_HR_seasonal"]
    # امتناع معلن بلا خارجي / تاريخ قصير، لا رقم مخترع
    for name in ("SARIMAX_approx_OLS_exog","ARDL_diff_OLS","VAR2_diff_OLS"):
        pred,status,reason=models[name](hist,1,dict(seasonal_period=12))
        assert status.startswith("fallback") and "exogenous" in reason
    pred,status,reason=models["GARCH11_QMLE_pure_python"](hist[:30],1,ctx)
    assert status.startswith("fallback") and "60" in reason

def test_v88_trackb_cases_leakage_metrics():
    import json as _json
    core=_json.load(open("data/forecast-core.json"))
    data=_json.load(open("data/data.json"))
    brent=core["series"]["brent"]["history"]
    exog=[core["series"][k]["history"]
          for k in ("wti","gold","henryhub","europe_gas")]
    bt=ml_backtest_horizons(brent,min_train=60,as_of=data["as_of"])
    for hz in bt["horizons"]:
        cases=_tb_cases(brent,exog,60,hz["horizon"],as_of=data["as_of"])
        assert [(c["target"],c["actual"],c["origin"]) for c in cases]==\
            [(r["target"],r["actual"],r["origin"]) for r in hz["oos"]]
        assert all(c["exog"] and len(c["exog"])==4 for c in cases)
        # لا تسرب: كل خارجي محاذى طوله = طول التاريخ وينتهي عند الأصل
        assert all(len(e)==len(c["hist"]) for c in cases for e in c["exog"])
    # مراجعة 107 -> 999 متاحة 2030 لا تغير الحالات/MAE قبل إتاحتها
    pts=[[f"{2015+i//12}-{i%12+1:02d}-01",100.0+i,
          f"{2015+i//12}-{i%12+1:02d}-28"] for i in range(120)]
    rev=[list(p) for p in pts]
    rev.append([pts[70][0],999.0,"2030-01-01"])
    rev[70]=[pts[70][0],107.0,pts[70][2]]
    base=[list(p) for p in pts]; base[70]=[pts[70][0],107.0,pts[70][2]]
    c1=_tb_cases(base,[],40,1,as_of="2026-12-23")
    c2=_tb_cases(rev,[],40,1,as_of="2026-12-23")
    assert [(c["target"],c["actual"]) for c in c1]==\
        [(c["target"],c["actual"]) for c in c2]
    assert all(c["actual"]!=999.0 for c in c2)
    # مقاييس كاملة على OOS اصطناعي
    oos=[]
    for i in range(80):
        oos.append(dict(actual=100.0+i*0.1+((i*7)%5-2)*0.05,last_known=99.0+i*0.1,
            horizon=1,target=f"20{10+i//12}-{i%12+1:02d}-01",
            origin_moment=f"20{10+i//12}-{i%12+1:02d}-10",
            actual_first_available=f"20{10+i//12}-{i%12+1:02d}-10",
            actual_vintages=[[f"20{10+i//12}-{i%12+1:02d}-10",100.0+i*0.1]],
            mase_denom=2.0,
            preds=dict(M0_last_value=99.0+i*0.1,
                       GARCH11_QMLE_pure_python=99.5+i*0.1+((i*3)%4)*0.07),
            statuses=dict(M0_last_value="baseline_last_value",
                          GARCH11_QMLE_pure_python="trained"),
            intervals=dict(GARCH11_QMLE_pure_python=
                           [97.5+i*0.1,101.5+i*0.1])))
    m=_tb_metrics(oos,"GARCH11_QMLE_pure_python")
    assert 0.3<m["mae"]<0.7 and abs(m["mase"]-m["mae"]/2)<1e-12
    assert m["beats_m0"] and m["dir_acc"]==1.0
    assert m["conformal"]["level80"]["n"]>0
    assert m["native_interval"]["coverage_pct"]==100.0
    assert m["native_interval"]["qlike_vs_squared_change_proxy"] is not None
    assert m["regimes"]["named_crisis"]["n"]>=0
    assert m["stability"]["half_ratio"] is not None
    assert m["dm_p"] is not None and m["placebo_p"] is not None
def test_trackd_public_update_validator():
    from economic_compass import (validate_public_update_88,
        public_update_report_88)
    doc = dict(
        indicator="NY.GDP.MKTP.KD.ZG",
        indicator_name="GDP growth (annual %)", country="EGY",
        country_name="Egypt", unit="percent per year",
        source="World Bank WDI API",
        licence="CC BY 4.0 (World Bank open data)",
        status="public reference series; not an approved forecast",
        observations=[dict(year=y, value_percent=3.0)
                      for y in range(2000, 2025)])
    v = validate_public_update_88(doc, current_year=2026)
    assert v["ok"] and v["latest_year"] == 2024
    assert v["scheduling_proven"] is False
    assert v["approved_forecasts"] == 0
    trunc = dict(doc, observations=doc["observations"][:3])
    assert not validate_public_update_88(trunc, 2026)["ok"]
    assert validate_public_update_88(doc, 2030)["reason"] == "stale_latest_year"
    r = public_update_report_88(doc, "en", 2026)
    assert r["ok"] and "2024" in r["text"] and "Zero approved" in r["text"]


def test_v881_regressions():
    import json as _j
    from economic_compass import (market_engine_84, scenario_result_81,
        decompose, forecast_registry_86, acceptance_87, data_base_83)
    core=_j.load(open("../data/forecast-core.json",encoding="utf-8")) if False else None
    import os
    root=os.path.join(os.path.dirname(__file__),"..")
    core=_j.load(open(os.path.join(root,"data/forecast-core.json"),encoding="utf-8"))
    data=_j.load(open(os.path.join(root,"data/data.json"),encoding="utf-8"))
    e=market_engine_84(core,data,"brent")
    assert e["last_value"]==95.3 and e["horizons"][0]["point"]==95.3
    core2=_j.loads(_j.dumps(core))
    core2["series"]["brent"]["history"].append(["2026-12-01",999,"2027-01-10"])
    import economic_compass as _ec; _ec._ENGINE_CACHE_84.clear()
    assert market_engine_84(core2,data,"brent")["last_value"]==95.3
    for bad in ({"finMonth":"x"},{"fin":None},{"fin":-2},{"delayMonths":-3}):
        try: scenario_result_81(bad); assert False,bad
        except ValueError: pass
    try: decompose(1e308,1e308,1,1,1,1); assert False
    except ValueError: pass
    reg=forecast_registry_86(core,data,issued=[{"market":"x","target_period":"2027-01-01","point":999999},{"x":1}])
    assert all(x.get("point")!=999999 for x in reg["entries"])
    assert "four_market_cards" not in acceptance_87({},{})["passed"]
    assert "7133" not in str(data_base_83({},{}))

def test_v89_calendar_unified():
    import json as _j, os
    from economic_compass import (calendar_targets_89, calendar_forecast_89,
        unified_board_89, registry_89, acceptance_89)
    root=os.path.join(os.path.dirname(__file__),"..")
    core=_j.load(open(os.path.join(root,"data/forecast-core.json"),encoding="utf-8"))
    data=_j.load(open(os.path.join(root,"data/data.json"),encoding="utf-8"))
    cal=calendar_targets_89(data)
    assert cal["issue_date"]=="2026-12-21"
    assert [x["target_period"] for x in cal["future"]]==["2027-01-01","2027-02-01","2027-03-01"]
    assert calendar_forecast_89(core,data,"usd_egp_monthly","2026-09-01")["abstained"]
    u=unified_board_89(core,data)
    assert all(c["next"]["target_period"]=="2027-01-01" for c in u["cards"])
    assert u["cards"][0]["next"]["effective_steps"]==2
    assert u["cards"][3]["next"]["effective_steps"]==5
    assert u["cards"][3]["age"]["age_days"]==82
    feb=unified_board_89(core,data,"2027-02-01")
    assert abs(feb["cards"][0]["next"]["point"]-106.1851851851852)<1e-9
    assert feb["cards"][0]["next"]["point_model"]=="MA3"
    assert len(registry_89(core,data)["entries"])==12
    assert acceptance_89(core,data)["approved_forecasts"]==0
    # V91 A6/A7 parity: duplicate/future vintage injection is inert,
    # acceptance guards null current month, Arabic model label
    from economic_compass import model_label_90, _dedupe_hist_901
    assert model_label_90("M0_last_value","ar")=="آخر قيمة (خط أساس)"
    _h=_dedupe_hist_901([["2026-11-01",95.3,"2026-12-10"],
        ["2026-11-01",999,"2030-01-01"],["2026-12-01",999,"2030-01-01"]],
        "2026-12-21")
    assert _h==[["2026-11-01",95.3,"2026-12-10"]]
    assert acceptance_89({},{})["approved_forecasts"]==0
    _core2=_j.loads(_j.dumps(core))
    _core2["series"]["brent"]["history"].append(["2026-11-01",999,"2030-01-01"])
    _core2["series"]["brent"]["history"].append(["2026-12-01",999,"2030-01-01"])
    assert calendar_forecast_89(_core2,data,"brent","2027-01-01")["point"]==\
        calendar_forecast_89(core,data,"brent","2027-01-01")["point"]

def test_v91_report_pack_selected_month():
    import json as _j
    from economic_compass import report_pack_91, date_contract_91
    core=_j.load(open("data/forecast-core.json"))
    data=_j.load(open("data/data.json"))
    expect={"2027-01-01":[95.3,3821.0,16.66,50.3017],
            "2027-02-01":[106.19,3861.05,16.13,50.3017],
            "2027-03-01":[96.76,3736.27,16.66,50.3017]}
    for t,pts in expect.items():
        pack=report_pack_91(core,data,t)
        assert pack["selected_target"]==t
        assert pack["issue_date"]=="2026-12-21"
        j=_j.loads(pack["json"])
        assert j["selected_target"]==t and len(j["markets"])==4
        for m,pt in zip(j["markets"],pts):
            assert m["next"]["target_period"]==t
            assert abs(m["next"]["point"]-pt)<0.01
        for text in [pack["one_page"],pack["csv"],pack["comparison"],
                     pack["json"],str(pack["sheets"]),str(pack["slides"])]:
            assert t in text and "2026-12-21" in text
    assert date_contract_91(data)["forecast_core_file_assembled"]=="2026-12-23"

if __name__=="__main__":
    for name,fn in sorted(list(globals().items())):
        if name.startswith("test_"): fn(); print("✓",name)
    print("python tests passed")
