#!/usr/bin/env python3
"""Coordinate the reviewed Joyally Design upstream sources."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "scripts" / "sync-skills.py"
MANIFEST = ROOT / "UPSTREAM_SYNC.json"


def run(command: list[str]) -> int:
    return subprocess.run(command, cwd=ROOT).returncode


def verify_design_source() -> int:
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    errors = 0
    reviewed = 0
    for relative, record in data.get("files", {}).items():
        path = ROOT / relative
        if not path.is_file():
            print(f"missing imported source: {relative}", file=sys.stderr)
            errors += 1
            continue
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest != record.get("local_sha256"):
            reviewed += 1
    if not errors:
        print(f"source archive: verified {len(data.get('files', {}))} files; {reviewed} local files need source review")
    return 1 if errors else 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--verify", action="store_true")
    mode.add_argument("--update-all", action="store_true")
    parser.add_argument("--archive", type=Path, help="reviewed design-source zip")
    parser.add_argument("--skills-only", action="store_true", help="update only the automatic Git sources")
    args = parser.parse_args()
    if args.update_all and not args.archive and not args.skills_only:
        print("--update-all requires --archive for the design-source package", file=sys.stderr)
        return 2
    skill_mode = "--update-all" if args.update_all else "--verify" if args.verify else "--check"
    statuses = [run([sys.executable, str(SKILLS), skill_mode])]
    if args.skills_only:
        return statuses[0]
    if args.verify:
        statuses.append(verify_design_source())
    elif args.archive:
        archive_mode = "--apply" if args.update_all else "--check"
        statuses.append(run([sys.executable, str(ROOT / "scripts/sync-upstream.py"), str(args.archive), archive_mode]))
    else:
        print("design-source package: skipped (pass --archive to inspect a zip)")
    return 1 if any(x == 1 for x in statuses) else 2 if any(x == 2 for x in statuses) else 0


if __name__ == "__main__":
    raise SystemExit(main())
