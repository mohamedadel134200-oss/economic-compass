#!/usr/bin/env python3
"""Read-only preflight for scheduled-update activation. No writes, no network."""
import hashlib, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
need = [".github/workflows/pages.yml", ".github/workflows/update-data.yml",
        "tools/update_world_bank.py", "tests/test_update_cycle.py",
        "tests/run-trackd-audit.js", "data/public-updates/.gitkeep",
        "UPDATE-ACTIVATION-OWNER-AR.md"]
ok = True
for rel in need:
    p = root / rel
    if p.is_file():
        print(f"PASS {rel} sha256={hashlib.sha256(p.read_bytes()).hexdigest()[:16]}")
    else:
        ok = False; print(f"FAIL missing {rel}")
wf = (root / ".github/workflows/update-data.yml").read_text() if (root/".github/workflows/update-data.yml").exists() else ""
for token in ["dry_run", "schedule", "workflow_dispatch"]:
    print(("PASS " if token in wf else "FAIL ") + f"update-data.yml contains {token}")
    ok = ok and token in wf
print("Owner-only remaining: paste 2 workflow files to main, settings checks, dry-run, publish, verify first Monday schedule, <60-day re-enable check.")
sys.exit(0 if ok else 1)
