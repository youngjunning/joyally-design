#!/usr/bin/env python3
"""Update reviewed Git subtrees without running upstream code or changing local edits."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from contextlib import nullcontext
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Upstream path -> destination within vendor/<name>. Never take URLs from the lock.
SOURCES = {
    "shadcn": ("shadcn-ui/ui", {"skills/shadcn": "", "LICENSE.md": "LICENSE.md"}),
    "magic-ui": ("magicuidesign/magicui", {"skills/magic-ui": "", "LICENSE.md": "LICENSE.md"}),
    "motion": ("motiondivision/ai-kit", {
        "plugins/motion/skills/motion": "",
        "skills/animate": "animate",
        "plugins/motion/.cursor-plugin/plugin.json": "plugin.json",
    }),
}


def git(cwd, *args):
    return subprocess.check_output(
        ["git", "-c", "core.hooksPath=/dev/null", "-c", "core.autocrlf=false", *args],
        cwd=cwd, env={**os.environ, "GIT_TERMINAL_PROMPT": "0"}, timeout=120,
    )


def download(name, target, tmp):
    repo, paths = SOURCES[name]
    url = f"https://github.com/{repo}"
    git(tmp, "clone", "-q", "--template=", "--no-tags", "--no-checkout", "--depth=1",
        "--filter=blob:none", "--branch=main", url + ".git", "source")
    src = tmp / "source"
    commit = git(src, "rev-parse", "HEAD").decode().strip()
    entries = git(src, "ls-tree", "-rz", "HEAD", "--", *paths)
    files = {}
    for row in entries.rstrip(b"\0").split(b"\0"):
        meta, raw = row.split(b"\t", 1)
        mode, kind, oid = meta.split()
        path = raw.decode()
        if mode != b"100644" or kind != b"blob":
            raise ValueError(f"Review non-regular or executable entry: {path}")
        base = next(p for p in paths if path == p or path.startswith(p + "/"))
        relative = Path(paths[base]) / Path(path).relative_to(base)
        if (not relative.parts or relative.is_absolute() or any(p.startswith(".") for p in relative.parts)
                or "\\" in path or relative in files):
            raise ValueError(f"Review unexpected path: {path}")
        files[relative] = oid.decode()
    # Prefetch only selected blobs. Read Git objects so attributes never rewrite the copy.
    git(src, "sparse-checkout", "set", "--no-cone", *("/" + p for p in paths))
    git(src, "read-tree", "-mu", "HEAD")
    for relative, oid in files.items():
        out = target / relative
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(git(src, "cat-file", "blob", oid))
    return {"repository": url, "commit": commit, "paths": paths}


def inventory(directory):
    files = {}
    for p in sorted(directory.rglob("*")):
        if p.is_symlink() or not (p.is_dir() or p.is_file()):
            raise ValueError(f"Unexpected file: {p}")
        if p.is_file():
            files[p.relative_to(directory).as_posix()] = hashlib.sha256(p.read_bytes()).hexdigest()
    return files


def validate(name, directory):
    required = ["SKILL.md"]
    if name == "motion":
        required += ["animate/SKILL.md", "animate/css-or-motion.md", "animate/react.md"]
        if json.loads((directory / "plugin.json").read_text())["license"] != "MIT":
            raise ValueError("Review Motion license")
    elif not (directory / "LICENSE.md").read_text().startswith("MIT License"):
        raise ValueError(f"Review {name} license")
    for path in required:
        if not (directory / path).read_bytes().strip():
            raise ValueError(f"Empty {name}/{path}")


def check_local(dest, old):
    if dest.is_symlink() or (not old and dest.exists()):
        raise ValueError(f"Unmanaged destination: {dest}")
    if old and inventory(dest) != old["files"]:
        raise ValueError(f"Local changes in {dest}. Review before syncing.")


def sync(root, names, *, apply=False, offline=False):
    vendor, lock = root / "vendor", root / "upstream.lock.json"
    if vendor.is_symlink() or lock.is_symlink():
        raise ValueError("Refusing symlinked vendor or lock")
    original = lock.read_bytes() if lock.exists() else b"{}"
    records = json.loads(original)
    changed = []
    with (nullcontext(root) if offline else tempfile.TemporaryDirectory(dir=root if apply else None)) as work:
        stage = Path(work)
        for name in names:
            dest = vendor / name
            old = records.get(name)
            check_local(dest, old)
            if old:
                validate(name, dest)
            if offline:
                if not old:
                    raise ValueError(f"Missing lock entry for {name}")
                repo, paths = SOURCES[name]
                if old["repository"] != f"https://github.com/{repo}" or old["paths"] != paths:
                    raise ValueError(f"Source mismatch for {name}")
                print(f"{name}: verified {old['commit'][:12]} ({len(old['files'])} files)")
                continue
            tmp = stage / name
            tmp.mkdir()
            new = tmp / "new"
            record = download(name, new, tmp)
            validate(name, new)
            record["files"] = inventory(new)
            if old and all(old[k] == record[k] for k in ("repository", "paths", "files")):
                print(f"{name}: up to date ({old['commit'][:12]})")
                continue
            previous = old["files"] if old else {}
            delta = sorted(k for k in previous.keys() | record["files"].keys()
                           if previous.get(k) != record["files"].get(k))
            print(f"{name}: {record['commit'][:12]} ({len(delta)} changes)")
            for path in delta:
                print(" ", "+" if path not in previous else "-" if path not in record["files"] else "M", path)
            if old and "LICENSE.md" in delta:
                raise ValueError(f"Review {name} license before updating")
            if old and name == "motion" and "plugin.json" in delta:
                authors = [json.loads((p / "plugin.json").read_text())["author"] for p in (dest, new)]
                if authors[0] != authors[1]:
                    raise ValueError("Review Motion attribution before updating")
            records[name] = record
            changed.append(name)

        if apply and changed:
            if (lock.read_bytes() if lock.exists() else b"{}") != original:
                raise ValueError("Lock changed during sync")
            before = json.loads(original)
            vendor.mkdir(exist_ok=True)
            next_lock = stage / lock.name
            next_lock.write_text(json.dumps(records, indent=2, sort_keys=True) + "\n")
            # Stage every source before swapping anything. Restore earlier swaps on I/O errors.
            swapped = []
            try:
                for name in changed:
                    dest, tmp = vendor / name, stage / name
                    check_local(dest, before.get(name))
                    if dest.exists():
                        dest.rename(tmp / "old")
                    swapped.append((dest, tmp))
                    (tmp / "new").rename(dest)
                next_lock.replace(lock)
            except OSError:
                for dest, tmp in reversed(swapped):
                    if dest.exists():
                        dest.rename(tmp / "new")
                    if (tmp / "old").exists():
                        (tmp / "old").rename(dest)
                raise
    return changed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true", help="show upstream changes without writing")
    mode.add_argument("--verify", action="store_true", help="check bundled files offline")
    mode.add_argument("--update", choices=SOURCES)
    mode.add_argument("--update-all", action="store_true")
    args = parser.parse_args()
    try:
        changed = sync(ROOT, [args.update] if args.update else SOURCES,
                       apply=args.update_all or bool(args.update), offline=args.verify)
        return 2 if args.check and changed else 0
    except (OSError, ValueError, KeyError, subprocess.SubprocessError) as error:
        print(error, file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
