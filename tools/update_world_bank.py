#!/usr/bin/env python3
"""بوصلة الاقتصاد — دورة تحديث عامة واحدة قابلة للاختبار (مسار D).

Scheduled, reviewable refresh of ONE authorized public series:
  World Bank WDI API — Egypt (EGY), GDP growth annual % (NY.GDP.MKTP.KD.ZG)
  Licence: CC BY 4.0 (World Bank open data). No API key, no secrets.
FRED is deliberately NOT fetched: its API requires a key, and this
cycle must run with zero secrets.

This logic lived inline in .github/workflows/update-data.yml, where it
could not be dry-run or unit-tested without GitHub. It now lives here
(outside .github/workflows, so it can be pushed without the workflows
permission); the workflow is a thin caller. The repository owner must
still add/enable the two workflow files and verify a run manually —
nothing here claims the schedule is active.

Safety contract (fail-closed at every step):
  * Writes only the --out data file (plus an append-only --log entry
    when data actually changes). Never touches data/data.json.
  * Output is deterministic (sorted, no fetch timestamp inside the
    data file), so an unchanged source produces no diff/no commit.
  * Fetch is capped (2 MB), HTTPS to api.worldbank.org only, final
    redirect host checked, JSON content-type required.
  * Any invalid payload aborts BEFORE writing: the previous version
    is kept untouched and a quarantine report (reason + payload
    SHA-256/bytes, never the raw payload) is written to
    --quarantine-dir for the failure-alert artifact.
  * Publish is atomic (temp file + os.replace) and the previous
    version is copied into the quarantine dir as a rollback backup.
  * --rollback restores that backup after re-validating its identity.
    In CI the previous version also remains in git history
    (never force-pushed); revert the data commit to restore.
  * --payload-file runs the identical validate/publish logic on a
    recorded payload (dry-run evidence without network or owner
    permission). Recorded fixtures are labelled as such in tests.

Exit codes: 0 = published / no change / dry-run validated;
1 = fetch or validation failure (quarantined, previous kept);
2 = usage error.
"""
import argparse
import hashlib
import json
import math
import os
import sys
import tempfile
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

URL = ("https://api.worldbank.org/v2/country/EGY/indicator/"
       "NY.GDP.MKTP.KD.ZG?format=json&per_page=200")
ALLOWED_HOST = "api.worldbank.org"
MAX_BYTES = 2_000_000
DEFAULT_OUT = "data/public-updates/world-bank-egypt-gdp-growth.json"
DEFAULT_LOG = "data/public-updates/UPDATE-LOG.md"
DEFAULT_QUARANTINE = ".update-quarantine"


class UpdateError(Exception):
    """Validation/fetch failure: quarantine + keep previous, exit 1."""


def fetch_payload(url=URL, timeout=30):
    """Fetch the fixed public URL with size/host/content-type guards."""
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.hostname != ALLOWED_HOST:
        raise UpdateError(f"Refusing non-allowlisted fetch URL host: {url!r}")
    req = urllib.request.Request(
        url, headers={"User-Agent": "economic-compass-update-data/1.0"})
    class _GuardedRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            u = urlparse(newurl)
            if u.scheme != "https" or u.hostname != ALLOWED_HOST:
                raise UpdateError(
                    f"Redirect left allowlisted host: {newurl!r}")
            return super().redirect_request(
                req, fp, code, msg, headers, newurl)
    opener = urllib.request.build_opener(_GuardedRedirect)
    try:
        with opener.open(req, timeout=timeout) as resp:
            if resp.status != 200:
                raise UpdateError(f"World Bank API returned HTTP {resp.status}")
            final = urlparse(resp.geturl())
            if final.scheme != "https" or final.hostname != ALLOWED_HOST:
                raise UpdateError(
                    f"Redirect left allowlisted host: {resp.geturl()!r}")
            ctype = (resp.headers.get("Content-Type") or "").lower()
            if "json" not in ctype:
                raise UpdateError(f"Unexpected Content-Type: {ctype!r}")
            raw = resp.read(MAX_BYTES + 1)
    except UpdateError:
        raise
    except Exception as exc:  # network errors: keep previous data
        raise UpdateError(f"Fetch failed, previous data kept: {exc}")
    if len(raw) > MAX_BYTES:
        raise UpdateError(
            f"Payload exceeds {MAX_BYTES} bytes; previous data kept")
    try:
        return json.loads(raw.decode("utf-8")), raw
    except Exception as exc:
        raise UpdateError(f"Fetch failed, previous data kept: {exc}")


def validate_payload(payload, current_year):
    """Strict identity/value validation. Returns sorted rows.

    Raises UpdateError on any defect; nothing is written by callers
    when this raises (fail-closed, previous version kept)."""
    if not (isinstance(payload, list) and len(payload) == 2
            and isinstance(payload[0], dict)
            and isinstance(payload[1], list)):
        raise UpdateError("Unexpected World Bank payload shape")
    meta = payload[0]
    if any(isinstance(meta.get(k), bool)
           for k in ("page", "pages", "per_page", "total")):
        raise UpdateError("World Bank pagination metadata missing or invalid")
    try:
        page, pages = int(meta["page"]), int(meta["pages"])
        per_page, total = int(meta["per_page"]), int(meta["total"])
    except Exception:
        raise UpdateError("World Bank pagination metadata missing or invalid")
    if page != 1 or pages != 1 or per_page < total or total != len(payload[1]):
        raise UpdateError(
            f"Incomplete World Bank payload: page={page} pages={pages} "
            f"per_page={per_page} total={total} rows={len(payload[1])}")
    rows = []
    for item in payload[1]:
        if not isinstance(item, dict):
            raise UpdateError("Payload row is not an object")
        indicator = item.get("indicator")
        country = item.get("country")
        if not isinstance(indicator, dict) or not isinstance(country, dict):
            raise UpdateError(
                "Payload indicator/country is not an object")
        if indicator.get("id") != "NY.GDP.MKTP.KD.ZG":
            raise UpdateError("Indicator id mismatch")
        if indicator.get("value") != "GDP growth (annual %)":
            raise UpdateError("Indicator name mismatch")
        if item.get("countryiso3code") != "EGY" or country.get("id") != "EG":
            raise UpdateError("Country mismatch (expected EGY/EG)")
        if country.get("value") != "Egypt":
            raise UpdateError("Country name mismatch (expected Egypt)")
        if item.get("value") is None:
            continue  # unpublished year: skip, do not invent a value
        year, value = item.get("date"), item["value"]
        if not (isinstance(year, str) and year.isdigit()
                and 1960 <= int(year) <= current_year):
            raise UpdateError(f"Bad year: {year!r}")
        if isinstance(value, bool) or not (
                isinstance(value, (int, float)) and math.isfinite(value)):
            raise UpdateError(f"Non-numeric value for {year}: {value!r}")
        if not -30.0 <= float(value) <= 30.0:
            raise UpdateError(f"Implausible GDP growth for {year}: {value}")
        rows.append({"year": int(year),
                     "value_percent": round(float(value), 6)})
    rows.sort(key=lambda r: r["year"])
    years = [r["year"] for r in rows]
    if len(rows) < 20:
        raise UpdateError(f"Too few observations: {len(rows)} (< 20)")
    if len(set(years)) != len(years):
        raise UpdateError("Duplicate years in payload")
    if years != list(range(years[0], years[-1] + 1)):
        raise UpdateError("Missing years in annual GDP-growth payload")
    # Annual WDI normally lags about a year; allow a declared
    # three-year lag, but do not accept indefinitely stale data.
    if years[-1] < current_year - 3:
        raise UpdateError(
            f"Latest year {years[-1]} is implausibly stale "
            f"(current year {current_year}, allowed lag 3)")
    return rows


def build_document(rows):
    return {
        "indicator": "NY.GDP.MKTP.KD.ZG",
        "indicator_name": "GDP growth (annual %)",
        "country": "EGY",
        "country_name": "Egypt",
        "unit": "percent per year",
        "source": "World Bank WDI API",
        "source_url": URL,
        "licence": "CC BY 4.0 (World Bank open data)",
        "status": "public reference series; not an approved forecast",
        "observations": rows,
    }


def document_text(doc):
    return json.dumps(doc, ensure_ascii=False, indent=2,
                      sort_keys=True) + "\n"


def _md_safe(text):
    """Sanitize untrusted text for step-summary/log markdown (V90.1 C8):
    no newlines, headings, links, images, code fences or HTML."""
    out = str(text)
    for ch in "\r\n`<>[]()#|":
        out = out.replace(ch, " ")
    return " ".join(out.split())[:500]


def _check_no_symlink(path, what="path"):
    """Refuse if path or any existing parent component is a symlink
    (V90.1 C7) — checked BEFORE any publish write."""
    p = Path(path)
    for cand in [p, *p.parents]:
        if cand.is_symlink():
            raise UpdateError(
                f"Refusing to write through symlink ({what}): {cand}")


def parse_previous(text):
    """Validate a previously published document; return {year: value}."""
    try:
        old_doc = json.loads(text)
        if not isinstance(old_doc, dict):
            raise ValueError("previous document is not an object")
        if (old_doc.get("indicator") != "NY.GDP.MKTP.KD.ZG"
                or old_doc.get("country") != "EGY"
                or not isinstance(old_doc.get("observations"), list)):
            raise ValueError("previous identity mismatch")
        if not isinstance(old_doc, dict):
            raise ValueError("previous document is not an object")
        if not old_doc["observations"]:
            raise ValueError("previous observations empty")
        old = {}
        for r in old_doc["observations"]:
            if not isinstance(r, dict):
                raise ValueError("previous observation is not an object")
            if (isinstance(r.get("year"), bool)
                    or not isinstance(r.get("year"), int)
                    or isinstance(r.get("value_percent"), bool)
                    or not isinstance(r.get("value_percent"), (int, float))
                    or not math.isfinite(r["value_percent"])
                    or not 1960 <= r["year"] <= 2100
                    or not -30.0 <= float(r["value_percent"]) <= 30.0):
                raise ValueError("previous observation invalid/absurd")
            if r["year"] in old:
                raise ValueError("previous duplicate year")
            old[r["year"]] = r["value_percent"]
        return old
    except Exception as exc:
        raise UpdateError(
            "Previous committed update is unreadable/invalid; "
            f"kept untouched: {exc}")


MAX_COUNT_DROP = 2  # annual series: >2 lost observations = mass deletion


def check_against_previous(rows, old):
    """V90.1 C6: refuse mass deletion / latest-year regression vs the
    previously published version (fail-closed, previous kept)."""
    if not old:
        return
    if len(rows) < len(old) - MAX_COUNT_DROP:
        raise UpdateError(
            f"Refusing mass deletion: {len(old)} -> {len(rows)} "
            f"observations (allowed drop {MAX_COUNT_DROP}); "
            "previous version kept")
    if rows[-1]["year"] < max(old):
        raise UpdateError(
            f"Refusing latest-year regression: {max(old)} -> "
            f"{rows[-1]['year']}; previous version kept")
    if rows[0]["year"] > min(old) + MAX_COUNT_DROP:
        raise UpdateError(
            f"Refusing history truncation: first year {min(old)} -> "
            f"{rows[0]['year']}; previous version kept")


def atomic_write(path, text):
    path = Path(path)
    _check_no_symlink(path, "output")
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(
        dir=str(path.parent), prefix=path.name + ".", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(text)
        os.replace(tmp_name, path)
    except BaseException:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def write_quarantine(quarantine_dir, stage, reason, raw=None,
                     previous_kept=True):
    """Failure evidence without the raw (untrusted) payload."""
    qdir = Path(quarantine_dir)
    _check_no_symlink(qdir, "quarantine")
    qdir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    report = {
        "stage": stage,
        "reason": str(reason),
        "at_utc": datetime.now(timezone.utc).isoformat(),
        "previous_kept_untouched": previous_kept,
        "payload_sha256": (hashlib.sha256(raw).hexdigest()
                           if raw is not None else None),
        "payload_bytes": len(raw) if raw is not None else None,
        "approved_forecasts": 0,
        "note": ("Quarantine report only; raw payload is not stored. "
                 "Previous published version kept; rollback = restore "
                 "backup or revert the data commit."),
    }
    path = qdir / f"quarantine-{stamp}.json"
    path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n",
                    encoding="utf-8")
    return path


def run_update(payload, raw, out_path, log_path, quarantine_dir,
               dry_run=False, current_year=None):
    """Validate -> diff -> publish (atomic) or quarantine. Returns dict."""
    current_year = current_year or datetime.now(timezone.utc).year
    out_path, log_path = Path(out_path), Path(log_path)
    # V90.1 C7: symlink checks for out/log/quarantine BEFORE any write
    _check_no_symlink(out_path, "output")
    _check_no_symlink(log_path, "log")
    _check_no_symlink(Path(quarantine_dir), "quarantine")
    try:
        rows = validate_payload(payload, current_year)
    except UpdateError as exc:
        q = write_quarantine(quarantine_dir, "validate", exc, raw)
        raise UpdateError(f"{exc} (quarantine: {q})")
    doc = build_document(rows)
    text = document_text(doc)
    digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
    previous = (out_path.read_text(encoding="utf-8")
                if out_path.exists() else None)
    changed = previous != text
    revisions = 0
    if previous:
        try:
            old = parse_previous(previous)
        except UpdateError as exc:
            q = write_quarantine(quarantine_dir, "previous", exc, raw)
            raise UpdateError(f"{exc} (quarantine: {q})")
        try:
            check_against_previous(rows, old)
        except UpdateError as exc:
            q = write_quarantine(quarantine_dir, "mass_deletion", exc, raw)
            raise UpdateError(f"{exc} (quarantine: {q})")
        revisions = sum(1 for r in rows
                        if r["year"] in old
                        and old[r["year"]] != r["value_percent"])
    result = {
        "observations": len(rows),
        "first_year": rows[0]["year"],
        "latest_year": rows[-1]["year"],
        "latest_value_percent": rows[-1]["value_percent"],
        "sha256": digest,
        "changed": changed,
        "revisions": revisions,
        "dry_run": dry_run,
        "published": False,
        "approved_forecasts": 0,
    }
    if not changed or dry_run:
        return result
    # Rollback backup of the version being replaced (outside the
    # published tree; CI also keeps it in git history).
    if previous is not None:
        qdir = Path(quarantine_dir)
        qdir.mkdir(parents=True, exist_ok=True)
        (qdir / "previous-world-bank-egypt-gdp-growth.json").write_text(
            previous, encoding="utf-8")
    _check_no_symlink(log_path, "log")  # re-check immediately pre-publish
    atomic_write(out_path, text)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    entry = (f"- {stamp} — NY.GDP.MKTP.KD.ZG (EGY): {len(rows)} obs, "
             f"latest {rows[-1]['year']} = {rows[-1]['value_percent']}%, "
             f"sha256 `{digest}`. Previous version in git history.\n")
    if not log_path.exists():
        log_path.parent.mkdir(parents=True, exist_ok=True)
        log_path.write_text(
            "# Public-data update log\n\n"
            "Append-only. Source: World Bank WDI API, CC BY 4.0.\n\n",
            encoding="utf-8")
    try:
        _check_no_symlink(log_path, "log")
        with open(log_path, "a", encoding="utf-8") as fh:
            fh.write(entry)
    except BaseException:
        # transactional-ish: restore previous data if the log append
        # fails after the data publish, so the pair never diverges
        if previous is not None:
            atomic_write(out_path, previous)
        elif out_path.exists():
            out_path.unlink()
        raise
    result["published"] = True
    return result


def rollback(out_path, quarantine_dir):
    """Restore the backup kept by the last publish, re-validated."""
    backup = (Path(quarantine_dir)
              / "previous-world-bank-egypt-gdp-growth.json")
    if not backup.exists():
        raise UpdateError(
            "No rollback backup found; in CI revert the data commit "
            "instead (previous version is in git history).")
    text = backup.read_text(encoding="utf-8")
    parse_previous(text)  # identity/value re-validation, fail-closed
    atomic_write(Path(out_path), text)
    return {"rolled_back": True, "approved_forecasts": 0}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true",
                    help="fetch/validate only — do not write")
    ap.add_argument("--payload-file",
                    help="recorded payload JSON instead of network fetch")
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--log", default=DEFAULT_LOG)
    ap.add_argument("--quarantine-dir", default=DEFAULT_QUARANTINE)
    ap.add_argument("--current-year", type=int,
                    help="override current year (deterministic tests)")
    ap.add_argument("--rollback", action="store_true",
                    help="restore rollback backup and exit")
    args = ap.parse_args(argv)
    dry_run = args.dry_run or os.environ.get("DRY_RUN") == "true"
    try:
        if args.rollback:
            print(json.dumps(rollback(args.out, args.quarantine_dir)))
            return 0
        if args.payload_file:
            raw = Path(args.payload_file).read_bytes()
            if len(raw) > MAX_BYTES:
                raise UpdateError(
                    f"Recorded payload exceeds {MAX_BYTES} bytes")
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception as exc:
                q = write_quarantine(args.quarantine_dir, "parse", exc, raw)
                raise UpdateError(
                    f"Recorded payload is not valid JSON: {exc} "
                    f"(quarantine: {q})")
        else:
            try:
                payload, raw = fetch_payload()
            except UpdateError as exc:
                q = write_quarantine(args.quarantine_dir, "fetch", exc)
                raise UpdateError(f"{exc} (quarantine: {q})")
        result = run_update(payload, raw, args.out, args.log,
                            args.quarantine_dir, dry_run=dry_run,
                            current_year=args.current_year)
    except UpdateError as exc:
        safe = _md_safe(exc)
        print(f"::error::{safe}")
        summary = os.environ.get("GITHUB_STEP_SUMMARY")
        if summary:
            with open(summary, "a", encoding="utf-8") as fh:
                fh.write("## Update failure alert\n"
                         f"Validation/fetch failed closed; previous "
                         f"version kept. {safe}\n")
        return 1
    lines = [
        "## World Bank Egypt GDP growth update",
        f"- Observations: {result['observations']} "
        f"({result['first_year']}–{result['latest_year']})",
        f"- Latest: {result['latest_year']} = "
        f"{result['latest_value_percent']}%",
        f"- SHA-256: `{result['sha256']}`",
        f"- Changed vs committed version: "
        f"{'yes' if result['changed'] else 'no'}",
        f"- Historical revisions vs committed: {result['revisions']}",
        "- Rollback: previous version remains in git history; "
        "revert the data commit to restore.",
        f"- Dry run: {str(dry_run).lower()}",
    ]
    print("\n".join(lines))
    if not result["changed"]:
        print("No change — nothing to commit.")
    elif dry_run:
        print("Dry run — validated, not written.")
    else:
        print("Wrote updated data + log entry.")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a",
                  encoding="utf-8") as fh:
            fh.write("\n".join(lines) + "\n")
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as fh:
            fh.write(f"changed={'true' if result['changed'] else 'false'}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
