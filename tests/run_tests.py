#!/usr/bin/env python3
"""Checks lint.py against fixtures: good/ must pass; bad/ must raise every expected rule."""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).parent
LINT = HERE.parent / "skills" / "site-builder" / "scripts" / "lint.py"
EXPECT_BAD = {"COD-01", "COD-02", "COD-04", "L1", "L4", "L6", "L7", "L8", "LAY-01", "LAY-03",
              "CPY-01", "CPY-02", "CPY-03", "CPY-04", "CPY-10", "VIS-01", "VIS-02", "VIS-03", "VIS-04",
              "L11", "MOT-02", "MOT-03", "MOT-05", "MOT-06", "MOT-07", "L12", "L13", "FAM", "IMP", "MOB-01", "MOB-02"}


def run(site):
    out = subprocess.run([sys.executable, str(LINT), str(site), "--json"], capture_output=True, text=True)
    return out.returncode, json.loads(out.stdout or "[]")


fails = 0
code, items = run(HERE / "fixtures" / "good")
errs = [i for i in items if i["level"] == "error"]
if code != 0 or errs:
    fails += 1
    print("FAIL good fixture should pass:", errs)
else:
    print("ok   good fixture passes")

code, items = run(HERE / "fixtures" / "bad")
seen = {i["rule"] for i in items if i["level"] in ("error", "warn")}
missing = EXPECT_BAD - seen
if code == 0 or missing:
    fails += 1
    print("FAIL bad fixture missed:", sorted(missing))
else:
    print(f"ok   bad fixture raises all {len(EXPECT_BAD)} expected rules")
sys.exit(1 if fails else 0)
