"""Inspect project theme bindings and compare with a private, reviewed baseline."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile

BASE = Path(__file__).resolve().parents[1]
LAKE_NAV = BASE / "assets/references/qingshan-lake/navigation"
NAV_SHEET = "qingshan-navigation.css"
LANDING_SHEET = "qingshan-landing.css"
STORE = Path(os.environ.get("JOYALLY_THEME_HOME", Path.home() / ".local/share/joyally-design/themes"))
ALIASES = {
    "sparse-grove": "qingshan-lake", "qingshan": "qingshan-lake",
    "long-bridge": "west-lake", "westlake": "west-lake",
    "framed-court": "suzhou-gardens", "coral-atoll": "maldives",
    "alpine-snow": "alpine-snow-mountains", "fashion-tweed": "xiaoxiang",
    "orbital-horizon": "space", "paper-notebook": "hand-drawn",
}
SKIP = {"node_modules", "vendor", "dist", "out", "build", "coverage", "target",
        "private", "scripts", "fixtures", "tests", "__tests__", "docs", "examples", "samples"}
SOURCE = {".css", ".scss", ".less", ".js", ".mjs", ".ts", ".tsx", ".jsx", ".vue",
          ".svelte", ".html", ".swift", ".kt"}
BINDING = re.compile(r"""(?:\bdata-(?:scene|theme|joyally-theme)|\bdataset\.(?:scene|theme|joyallyTheme))\s*=\s*\{?\s*['"]([a-z][a-z0-9-]*)['"]""")
CSS_BINDING = re.compile(r"""\[data-(?:scene|theme|joyally-theme)\s*=\s*([a-z][a-z0-9-]*)\s*\]""")
NAME = re.compile(r"[a-z][a-z0-9-]*")
FINISH = re.compile(r"""(?:data-(?:joyally-material|finish)\s*=\s*['"]?|['"])(celadon-glaze|clear-glass|glass|matte-stone)['"\]]""")
OTHER_AXES = {"light", "dark", "system", "auto", "default", "summer", "autumn",
              "spring", "winter", "celadon-glaze", "glass", "clear-glass", "matte-stone"}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def canonical(value):
    return ALIASES.get(value, value)


def sources(root):
    for directory, folders, files in os.walk(root):
        folders[:] = sorted(name for name in folders if name not in SKIP and not name.startswith("."))
        static = "public" in Path(directory).relative_to(root).parts
        for name in sorted(files):
            if static and name not in {"qingshan-lake.css", NAV_SHEET, LANDING_SHEET}:
                continue
            path = Path(directory) / name
            if path.suffix not in SOURCE or path.is_symlink() or path.stat().st_size > 2_000_000:
                continue
            if re.search(r"\.(test|spec|min)\.", name):
                continue
            yield path.relative_to(root).as_posix(), path.read_text(errors="replace")


def inspect(root):
    bindings = {}
    finishes = set()
    tracked = {}
    issues = []
    default = None
    declared = []
    overrides = root / ".joyally-themes.json"
    if overrides.exists():
        config = json.loads(overrides.read_text())
        declared = config["themes"]
        if not isinstance(declared, list) or not declared:
            raise ValueError("themes must be a nonempty list")
        for name in declared:
            if not isinstance(name, str) or not NAME.fullmatch(name) or name in OTHER_AXES:
                raise ValueError("invalid theme id")
            bindings.setdefault(canonical(name), set()).add(overrides.name)
        if "default" in config:
            if config["default"] not in declared:
                raise ValueError("default must belong to themes")
            default = canonical(config["default"])
    shared = (BASE / "assets/qingshan-lake.css").read_bytes()
    lake_landing = False
    landing_copies = []
    for path, source in sources(root):
        # A public distribution is a shared copy. Applications can also have
        # a local, page-specific stylesheet with this name in their source tree.
        if Path(path).name == LANDING_SHEET and "public" in Path(path).parts:
            landing_copies.append(path)
            continue
        source = re.sub(r"/\*.*?\*/|<!--.*?-->", "", source, flags=re.S)
        source = re.sub(r"(?m)^\s*//.*$", "", source)
        ids = (set(BINDING.findall(source)) | set(CSS_BINDING.findall(source))) - OTHER_AXES
        # Dynamic theme menus often bind a variable rather than a literal attribute.
        theme_source = re.search(r"(?:theme|appearance)", Path(path).stem, re.I)
        for options in re.findall(r"\b\w*(?:themes|scenes|themeOptions)\s*=\s*\[((?:[^\[\]]|\[[^\[\]]*\])*)\]", source, re.I):
            ids.update(re.findall(r"""\b(?:id|value):\s*['"]([a-z][a-z0-9-]*)['"]""", options))
            if "{" not in options:
                ids.update(re.findall(r"""['"]([a-z][a-z0-9-]*)['"]""", options))
            ids -= OTHER_AXES
        if "qingshan-lake.css" in source or "qingshan-primary-action" in source or "/qingshan/" in source:
            ids.add("qingshan-lake")
        if re.search(r"""\bdata-lake-layout\s*=\s*\{?\s*['"]landing['"]""", source):
            lake_landing = True
            ids.add("qingshan-lake")
        if Path(path).name == NAV_SHEET:
            ids.add("qingshan-lake")
            for asset in sorted(LAKE_NAV.iterdir()):
                if asset.suffix not in {".webp", ".css"}:
                    continue
                copy = Path(path).with_name(asset.name)
                target = root / copy
                if target.is_symlink() or not target.is_file() or target.stat().st_size != asset.stat().st_size or target.read_bytes() != asset.read_bytes():
                    issues.append(f"missing or outdated lake navigation asset: {copy}")
        if Path(path).name == "qingshan-lake.css":
            ids.add("qingshan-lake")
            if (root / path).read_bytes() != shared:
                issues.append(f"outdated shared stylesheet: {path}")
        for name in ids:
            bindings.setdefault(canonical(name), set()).add(path)
        if ids or theme_source or re.search(r"data-(?:joyally-material|finish|lake|theme|scene|joyally-theme)\b|dataset\.(?:theme|scene|joyallyTheme|joyallyMaterial)\b|--(?:lake|qingshan)-|celadon-glaze|clear-glass|matte-stone", source):
            finishes.update(FINISH.findall(source))
            tracked[path] = digest(source.encode())
    candidates = sorted(name for name, paths in bindings.items()
                        if all(Path(path).suffix in {".css", ".less", ".scss"} for path in paths))
    themes = sorted(set(bindings) - set(candidates))
    if declared:
        themes = sorted({canonical(name) for name in declared})
        candidates = sorted(set(bindings) - set(themes))
    if len(themes) == 1:
        default = themes[0]
    contracts = {}
    for theme in themes:
        files = [BASE / "assets" / f"{theme}-theme.tokens.json"]
        if theme == "qingshan-lake":
            files = [BASE / "assets/joyally-design.tokens.json", BASE / "assets/qingshan-lake.css"]
            if lake_landing:
                layout = BASE / "assets" / LANDING_SHEET
                files.append(layout)
                expected = layout.read_bytes()
                for copy in landing_copies:
                    content = (root / copy).read_bytes()
                    if content != expected:
                        issues.append(f"outdated shared stylesheet: {copy}")
                    tracked[copy] = digest(content)
        if theme in {"west-lake", "suzhou-gardens", "maldives", "alpine-snow-mountains", "qingshan-lake"}:
            files.append(BASE / "references/visual-language.md")
        for path in files:
            if path.is_file():
                contracts[path.name] = digest(path.read_bytes())
    return {"root": str(root), "themes": themes, "default": default, "materials": sorted(finishes),
            "candidates": candidates, "bindings": {key: sorted(bindings[key]) for key in sorted(bindings)},
            "sources": tracked, "contracts": contracts, "issues": issues}


def record(snapshot, target):
    STORE.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=STORE, mode="w", delete=False) as tmp:
        json.dump(snapshot, tmp, indent=2, ensure_ascii=False)
    os.replace(tmp.name, target)


def differences(saved, current):
    changes = list(current["issues"])
    if not saved:
        return changes + ["no reviewed baseline"]
    for key in ("themes", "materials", "default", "candidates"):
        if saved[key] != current[key]:
            changes.append(f"{key}: {saved[key]} -> {current[key]}")
    for key in ("bindings", "sources", "contracts"):
        for name in sorted(set(saved[key]) | set(current[key])):
            if saved[key].get(name) != current[key].get(name):
                changes.append(f"{key}: {name}")
    return changes


def check_registered(theme):
    found = False
    failed = False
    for file in sorted(STORE.glob("*.json")):
        saved = json.loads(file.read_text())
        if canonical(theme) not in saved["themes"]:
            continue
        found = True
        root = Path(saved["root"])
        try:
            current = inspect(root.resolve(strict=True))
            if current["default"] is None and saved["default"] in current["themes"]:
                current["default"] = saved["default"]
            changes = differences(saved, current)
        except (ValueError, KeyError, OSError) as error:
            changes = [str(error)]
        failed |= bool(changes)
        print(json.dumps({"root": str(root), "changes": changes}, ensure_ascii=False))
    if not found:
        print("No registered projects for this theme")
    return int(failed or not found)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", nargs="?", default=".")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--record", action="store_true", help="Accept reviewed source bindings locally")
    mode.add_argument("--check", action="store_true", help="Exit nonzero on missing baseline or drift")
    mode.add_argument("--list", action="store_true", help="List local records, optionally by theme")
    parser.add_argument("--theme", help="Filter --list or --check all records by theme ID or alias")
    parser.add_argument("--default", help="Reviewed project default for --record")
    args = parser.parse_args()
    if args.theme and not (args.list or args.check) or args.default and not args.record:
        parser.error("--theme requires --list or --check; --default requires --record")
    if args.check and args.theme:
        return check_registered(args.theme)
    if args.list:
        for file in sorted(STORE.glob("*.json")):
            saved = json.loads(file.read_text())
            if not args.theme or canonical(args.theme) in saved["themes"]:
                print(json.dumps({key: saved[key] for key in ("root", "themes", "default", "materials")}))
        return 0
    root = Path(args.project).resolve(strict=True)
    if not root.is_dir():
        parser.error("project must be a directory")
    target = STORE / (digest(os.fsencode(root)) + ".json")
    saved = json.loads(target.read_text()) if target.exists() else None
    snapshot = inspect(root)
    if args.default:
        value = canonical(args.default)
        if value not in snapshot["themes"] or snapshot["default"] not in (None, value):
            parser.error("default conflicts with the project themes")
        snapshot["default"] = value
    elif snapshot["default"] is None and saved and saved["default"] in snapshot["themes"]:
        snapshot["default"] = saved["default"]
    changes = differences(saved, snapshot)
    if args.record:
        if not snapshot["themes"] or snapshot["issues"] or snapshot["default"] is None:
            parser.error(f"resolve unknown themes or stylesheet drift before recording: {snapshot['issues']}")
        record(snapshot, target)
    result = {key: snapshot[key] for key in ("root", "themes", "default", "materials", "candidates", "bindings")}
    result["changes"] = changes
    result["recorded"] = args.record
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return int(args.check and bool(changes))


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError) as error:
        raise SystemExit(f"Theme inspection failed: {error}") from error
