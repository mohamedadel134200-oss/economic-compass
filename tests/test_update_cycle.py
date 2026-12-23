#!/usr/bin/env python3
"""Track D: dry-run the full update cycle on recorded-shape payloads.

fetch(substitute) -> validate -> quarantine | publish -> rollback,
plus failure-alert evidence. No network, no owner permission needed.
Fixture values are synthetic (see tests/fixtures/README.md) and are
written only into temp dirs, never into data/public-updates/.
"""
import copy
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import update_world_bank as uwb  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FIX = ROOT / "tests" / "fixtures"
YEAR = 2026  # deterministic: fixture latest 2024, allowed lag 3


def load(name):
    raw = (FIX / name).read_bytes()
    return json.loads(raw), raw


def expect_fail(payload, raw, td, needle):
    out, log, q = td / "out.json", td / "UPDATE-LOG.md", td / "quar"
    before = out.read_text() if out.exists() else None
    try:
        uwb.run_update(payload, raw, out, log, q, current_year=YEAR)
    except uwb.UpdateError as exc:
        assert needle in str(exc), (needle, exc)
        after = out.read_text() if out.exists() else None
        assert after == before, "previous version must be kept untouched"
        reports = list(q.glob("quarantine-*.json"))
        assert reports, "quarantine report must be written on failure"
        rep = json.loads(reports[-1].read_text())
        assert rep["previous_kept_untouched"] is True
        assert rep["payload_sha256"] and rep["approved_forecasts"] == 0
        assert "value_percent" not in json.dumps(rep), "no raw payload stored"
        return
    raise AssertionError(f"expected failure containing {needle!r}")


def test_publish_unchanged_revision_rollback():
    payload, raw = load("wb-gdp-growth-recorded-shape.json")
    with tempfile.TemporaryDirectory() as t:
        td = Path(t)
        out, log, q = td / "out.json", td / "UPDATE-LOG.md", td / "quar"
        r = uwb.run_update(payload, raw, out, log, q, current_year=YEAR)
        assert r["published"] and r["changed"] and r["observations"] == 25
        assert r["latest_year"] == 2024 and r["approved_forecasts"] == 0
        doc = json.loads(out.read_text())
        assert doc["indicator"] == "NY.GDP.MKTP.KD.ZG"
        assert doc["licence"].startswith("CC BY 4.0")
        assert doc["status"] == "public reference series; not an approved forecast"
        assert log.exists() and "NY.GDP.MKTP.KD.ZG" in log.read_text()
        first_text = out.read_text()
        # unchanged source -> no diff, no republish
        r2 = uwb.run_update(payload, raw, out, log, q, current_year=YEAR)
        assert not r2["changed"] and not r2["published"]
        assert out.read_text() == first_text
        # dry-run validates but writes nothing
        out2 = td / "dry.json"
        r3 = uwb.run_update(payload, raw, out2, log, q, dry_run=True,
                            current_year=YEAR)
        assert r3["changed"] and not r3["published"] and not out2.exists()
        # revised payload: 2 historical revisions counted, backup kept
        rev, rev_raw = load("wb-gdp-growth-revised.json")
        r4 = uwb.run_update(rev, rev_raw, out, log, q, current_year=YEAR)
        assert r4["published"] and r4["revisions"] == 2
        assert out.read_text() != first_text
        assert (q / "previous-world-bank-egypt-gdp-growth.json").exists()
        # rollback restores the exact previous version
        rb = uwb.rollback(out, q)
        assert rb["rolled_back"] and out.read_text() == first_text


def test_invalid_payloads_quarantined_previous_kept():
    payload, raw = load("wb-gdp-growth-recorded-shape.json")
    with tempfile.TemporaryDirectory() as t:
        td = Path(t)
        out, log, q = td / "out.json", td / "UPDATE-LOG.md", td / "quar"
        uwb.run_update(payload, raw, out, log, q, current_year=YEAR)

        def mutated(fn):
            p = copy.deepcopy(payload)
            fn(p)
            return p, json.dumps(p).encode()

        cases = [
            (lambda p: p[0].update(pages=2), "Incomplete World Bank payload"),
            (lambda p: p[1][0]["indicator"].update(id="XX.OTHER"),
             "Indicator id mismatch"),
            (lambda p: p[1][0].update(countryiso3code="FRA"),
             "Country mismatch"),
            (lambda p: p[1][0].update(value=True), "Non-numeric value"),
            (lambda p: p[1][0].update(value=99.0), "Implausible GDP growth"),
            (lambda p: p[1][0].update(date="1800"), "Bad year"),
            (lambda p: p[1].pop(3), "Missing years"),
            (lambda p: p[1].append(copy.deepcopy(p[1][0])),
             "Duplicate years"),
        ]
        for fn, needle in cases:
            p, praw = mutated(fn)
            if needle == "Missing years":
                p[0]["total"] = len(p[1])
                praw = json.dumps(p).encode()
            if needle == "Duplicate years":
                p[0]["total"] = len(p[1])
                praw = json.dumps(p).encode()
            expect_fail(p, praw, td, needle)
        # stale: latest 2024 judged in 2030 exceeds allowed lag 3
        out_s, log_s, q_s = td / "s.json", td / "s.md", td / "qs"
        try:
            uwb.run_update(payload, raw, out_s, log_s, q_s,
                           current_year=2030)
            raise AssertionError("stale payload must fail")
        except uwb.UpdateError as exc:
            assert "allowed lag 3" in str(exc)
            assert not out_s.exists()
        # too few observations
        p, praw = mutated(lambda p: p.__setitem__(
            1, [r for r in p[1] if r["value"] is not None][:5]))
        p[0]["total"] = len(p[1])
        expect_fail(p, json.dumps(p).encode(), td, "Too few observations")
        # corrupt previous version: fail closed, kept untouched
        out.write_text("{not json")
        expect_fail(payload, raw, td,
                    "Previous committed update is unreadable/invalid; "
                    "kept untouched")


def test_fetch_guards_and_cli():
    for bad_url in ("http://api.worldbank.org/v2/x",
                    "https://evil.example/v2/x"):
        try:
            uwb.fetch_payload(bad_url)
            raise AssertionError("non-allowlisted URL must be refused")
        except uwb.UpdateError as exc:
            assert "allowlisted" in str(exc)
    with tempfile.TemporaryDirectory() as t:
        td = Path(t)
        out, log, q = td / "o.json", td / "l.md", td / "q"
        rc = uwb.main(["--payload-file",
                       str(FIX / "wb-gdp-growth-recorded-shape.json"),
                       "--out", str(out), "--log", str(log),
                       "--quarantine-dir", str(q),
                       "--current-year", str(YEAR), "--dry-run"])
        assert rc == 0 and not out.exists()
        rc = uwb.main(["--payload-file",
                       str(FIX / "wb-gdp-growth-recorded-shape.json"),
                       "--out", str(out), "--log", str(log),
                       "--quarantine-dir", str(q),
                       "--current-year", str(YEAR)])
        assert rc == 0 and out.exists()
        bad = td / "bad.json"
        bad.write_text("{broken")
        rc = uwb.main(["--payload-file", str(bad), "--out", str(out),
                       "--log", str(log), "--quarantine-dir", str(q),
                       "--current-year", str(YEAR)])
        assert rc == 1, "failure path must exit 1 (alert step fires)"
        assert list(q.glob("quarantine-*.json"))
        # rollback without backup fails closed with the CI instruction
        try:
            uwb.rollback(out, td / "empty")
            raise AssertionError("rollback without backup must fail")
        except uwb.UpdateError as exc:
            assert "revert the data commit" in str(exc)



def test_v901_hardening():
    """V90.1 C6/C7/C8: malformed types, mass deletion, symlink, md."""
    payload, raw = load("wb-gdp-growth-recorded-shape.json")
    with tempfile.TemporaryDirectory() as t:
        td = Path(t)
        out, log, q = td / "out.json", td / "UPDATE-LOG.md", td / "quar"
        uwb.run_update(payload, raw, out, log, q, current_year=YEAR)
        # C8 malformed indicator type -> UpdateError, not AttributeError
        p = copy.deepcopy(payload)
        p[1][0]["indicator"] = ["not", "a", "dict"]
        expect_fail(p, json.dumps(p).encode(), td, "not an object")
        p = copy.deepcopy(payload)
        p[1][0]["country"] = "Egypt"
        expect_fail(p, json.dumps(p).encode(), td, "not an object")
        # C6 mass deletion: 25 -> 20 obs (drop 5 > 2) refused
        p = copy.deepcopy(payload)
        p[1] = [r for r in p[1] if int(r["date"]) >= 2005]
        p[0]["total"] = len(p[1])
        expect_fail(p, json.dumps(p).encode(), td, "mass deletion")
        # C6 latest-year regression: drop 2024 only (count drop 1)
        p = copy.deepcopy(payload)
        p[1] = [r for r in p[1] if int(r["date"]) <= 2023]
        p[0]["total"] = len(p[1])
        expect_fail(p, json.dumps(p).encode(), td,
                    "latest-year regression")
        # C8 parse_previous duplicate / absurd
        doc = json.loads(out.read_text())
        dup = copy.deepcopy(doc)
        dup["observations"].append(dict(dup["observations"][0]))
        for bad, needle in ((dup, "duplicate"),):
            try:
                uwb.parse_previous(json.dumps(bad))
                raise AssertionError("duplicate previous must fail")
            except uwb.UpdateError as exc:
                assert needle in str(exc)
        absurd = copy.deepcopy(doc)
        absurd["observations"][0]["value_percent"] = 999.0
        try:
            uwb.parse_previous(json.dumps(absurd))
            raise AssertionError("absurd previous must fail")
        except uwb.UpdateError as exc:
            assert "absurd" in str(exc)
        # C7 symlink log refused BEFORE publish (out untouched)
        real_log = td / "real-log.md"
        real_log.write_text("x\n")
        link_log = td / "link-log.md"
        link_log.symlink_to(real_log)
        before = out.read_text()
        rev, rev_raw = load("wb-gdp-growth-revised.json")
        try:
            uwb.run_update(rev, rev_raw, out, link_log, q,
                           current_year=YEAR)
            raise AssertionError("symlink log must be refused")
        except uwb.UpdateError as exc:
            assert "symlink" in str(exc)
        assert out.read_text() == before, "no publish through symlink log"
        # C7 symlink parent dir refused
        real_dir = td / "realdir"
        real_dir.mkdir()
        link_dir = td / "linkdir"
        link_dir.symlink_to(real_dir, target_is_directory=True)
        try:
            uwb.run_update(payload, raw, link_dir / "o.json", log, q,
                           current_year=YEAR)
            raise AssertionError("symlink parent must be refused")
        except uwb.UpdateError as exc:
            assert "symlink" in str(exc)
        assert not (real_dir / "o.json").exists()
        # C8 markdown sanitizer
        safe = uwb._md_safe("## [x](http://e) `code` <b>\nnext")
        assert "\n" not in safe and "[" not in safe and "`" not in safe
        assert "<" not in safe and not safe.startswith("#")


if __name__ == "__main__":
    for name, fn in sorted(list(globals().items())):
        if name.startswith("test_"):
            fn()
            print("✓", name)
    print("update-cycle tests passed")
