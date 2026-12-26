#!/usr/bin/env python3
"""V102 offline freshness gate: ledger must match forecast-core exactly.
Fail-closed; no network, no invented newer data."""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
fresh = json.loads((root/"data/freshness-v102.json").read_text())
core = json.loads((root/"data/forecast-core.json").read_text())
errs = []
if fresh["forecast_issue_date"] != core["forecast_issue_date"]:
    errs.append("issue date mismatch")
latest = {k: v["history"][-1] for k, v in core["series"].items()}
checks = [("brent", "2026-11-01", 95.3), ("gold", "2026-11-01", 3821.0),
          ("usd_egp_monthly", "2026-08-01", 50.3017),
          ("egypt_cpi_yoy_monthly", "2026-10-01", None),
          ("egypt_policy_rate_related_monthly", "2025-08-01", None)]
for sid, period, value in checks:
    p, v, _ = latest[sid]
    if p != period or (value is not None and abs(v-value) > 1e-9):
        errs.append(f"{sid} latest {p}={v}, ledger expects {period}={value}")
if fresh["newer_licensed_data_found"] is not False:
    errs.append("ledger claims newer data without core update")
if fresh["scheduled_update"]["activated"] is not False:
    errs.append("scheduled update claimed active without owner proof")
if fresh["approved_forecasts"] != 0:
    errs.append("approved forecasts must stay 0")
reg = json.loads((root/"data/forecast-registry.json").read_text())
if len(reg["entries"]) != 12 or any(e["approved"] for e in reg["entries"]):
    errs.append("registry must hold 12 unapproved entries")
print("FAIL " + "; ".join(errs) if errs else
      "PASS freshness ledger = forecast-core; no newer licensed data; "
      "scheduled update prepared-not-activated; zero approved")
sys.exit(1 if errs else 0)
