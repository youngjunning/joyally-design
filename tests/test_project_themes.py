import json
import os
import re
from pathlib import Path
import subprocess
import tempfile
import unittest

BASE = Path(__file__).resolve().parents[1]


class ThemeChecks(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.project = self.root / "app"
        self.project.mkdir()

    def invoke(self, *args, status=0):
        result = subprocess.run(
            ["node", BASE / "scripts/design-engine.mjs", "themes", self.project, *args],
            env={**os.environ, "JOYALLY_THEME_HOME": str(self.root / "store")},
            capture_output=True, text=True,
        )
        self.assertEqual(result.returncode, status, result.stderr + result.stdout)
        return json.loads(result.stdout) if result.stdout else None

    def test_multiple_themes_and_drift(self):
        page = self.project / "page.tsx"
        page.write_text('<main data-theme="qingshan" data-finish="glass"/><aside data-scene="long-bridge"/>')
        (self.project / "extra.css").write_text('[data-theme="space"] { color: red }')
        (self.project / "appearance.ts").write_text("const season = [{ id: 'summer', label: 'Summer' }];")
        result = self.invoke("--check", status=1)
        self.assertEqual(result["themes"], ["qingshan-lake", "west-lake"])
        self.assertEqual(result["materials"], ["glass"])
        self.assertEqual(result["candidates"], ["space"])
        self.invoke("--record", "--default", "qingshan")
        self.assertEqual(self.invoke("--check")["changes"], [])
        self.assertEqual(self.invoke("--list", "--theme", "long-bridge")["default"], "qingshan-lake")
        page.write_text('<main data-theme="qingshan"/>')
        self.assertTrue(self.invoke("--check", status=1)["changes"])

    def test_shared_copy_and_explicit_mapping(self):
        (self.project / ".joyally-themes.json").write_text(
            '{"themes":["qingshan-lake","custom"],"default":"custom"}')
        css = self.project / "qingshan-lake.css"
        css.write_bytes((BASE / "assets/qingshan-lake.css").read_bytes())
        self.invoke("--record")
        self.invoke("--check")
        css.write_text("/* stale */")
        self.invoke("--record", status=2)
        self.assertIn("outdated shared stylesheet: qingshan-lake.css",
                      self.invoke("--check", status=1)["changes"])

    def test_landing_layout_only_affects_apps_using_it(self):
        entry = self.project / "home.tsx"
        entry.write_text('<main data-joyally-theme="qingshan-lake"/>')
        self.invoke("--record")
        self.assertEqual(self.invoke("--check")["changes"], [])
        entry.write_text('<main data-joyally-theme="qingshan-lake"><div data-lake-layout="landing"/></main>')
        self.assertIn("contracts: qingshan-landing.css", self.invoke("--check", status=1)["changes"])
        (self.project / "qingshan-landing.css").write_text(".page { padding: 1rem }")
        copy = self.project / "public" / "qingshan-landing.css"
        copy.parent.mkdir()
        copy.write_bytes((BASE / "assets/qingshan-landing.css").read_bytes())
        self.invoke("--record")
        self.invoke("--check")
        copy.write_text(".obsolete{}")
        self.assertIn("outdated shared stylesheet: public/qingshan-landing.css",
                      self.invoke("--check", status=1)["changes"])

    def test_theme_creation_is_bundled_with_design(self):
        skill = (BASE / "SKILL.md").read_text()
        guide = BASE / "references/theme-creation.md"
        self.assertIn("(references/theme-creation.md)", skill)
        self.assertNotIn("`joyally-theme`", skill)
        for path in re.findall(r"\]\(([^)]+)\)", guide.read_text()):
            target = (guide.parent / path).resolve()
            self.assertTrue(target.is_relative_to(BASE) and target.is_file(), path)

    def test_navigation_pack(self):
        import shutil
        source = BASE / "assets/references/qingshan-lake/navigation"
        folder = self.project / "public/qingshan/navigation"
        shutil.copytree(source, folder)
        sheet = (folder / "qingshan-navigation.css").read_text()
        self.assertEqual(len(list(folder.glob("*-active.webp"))), 12)
        self.assertEqual(len(list(folder.glob("*.webp"))), 26)
        for image in folder.glob("*.webp"):
            self.assertIn(f'url("./{image.name}")', sheet)
            if image.stem.endswith("-active"):
                self.assertNotEqual(image.read_bytes(), image.with_name(image.name.replace("-active", "")).read_bytes())
        (self.project / "app.tsx").write_text('<main data-joyally-theme="qingshan-lake"/>')
        self.invoke("--record")
        self.invoke("--check")
        (folder / "cloud-active.webp").unlink()
        (folder / "wigeon-female.webp").write_bytes(b"stale")
        changes = self.invoke("--check", status=1)["changes"]
        for name in ("cloud-active.webp", "wigeon-female.webp"):
            self.assertIn(f"missing or outdated lake navigation asset: public/qingshan/navigation/{name}", changes)

    def test_unbound_project(self):
        self.invoke("--record", status=2)
        self.assertEqual(self.invoke()["themes"], [])

    def test_static_distribution_is_checked_without_scanning_static_demos(self):
        folder = self.project / "public/assets"
        folder.mkdir(parents=True)
        (folder / "demo.html").write_text('<main data-scene="long-bridge"/>')
        (self.project / "app.html").write_text('<main data-scene="sparse-grove"/>')
        css = folder / "qingshan-lake.css"
        css.write_bytes((BASE / "assets/qingshan-lake.css").read_bytes())
        self.assertEqual(self.invoke("--record")["themes"], ["qingshan-lake"])
        css.write_text("/* outdated */")
        self.invoke("--record", status=2)
        for args in [(), ("--theme", "qingshan-lake")]:
            self.assertIn("outdated shared stylesheet: public/assets/qingshan-lake.css",
                          self.invoke("--check", *args, status=1)["changes"])

    def test_impact_and_dynamic_bindings(self):
        (self.project / "menu.ts").write_text("const themes = [{id: 'space', tags: ['a']}, {id: 'qingshan'}];")
        (self.project / "theme.ts").write_text("const tabs = [{id: 'account', label: 'Account'}];")
        (self.project / "app.tsx").write_text("root.dataset.theme = 'space';")
        sheet = self.project / "controls.css"
        sheet.write_text("[data-lake=action] { --lake-ink: navy }")
        result = self.invoke("--record", "--default", "space")
        self.assertEqual(result["themes"], ["qingshan-lake", "space"])
        self.assertFalse(self.invoke("--check", "--theme", "sparse-grove")["changes"])
        sheet.write_text("[data-lake=action] { --lake-ink: white }")
        self.assertIn("sources: controls.css", self.invoke("--check", "--theme", "qingshan", status=1)["changes"])

    def test_finish_values_follow_tokens(self):
        tokens = json.loads((BASE / "assets/joyally-design.tokens.json").read_text())
        css = (BASE / "assets/qingshan-lake.css").read_text().lower()
        for token in ("primaryAction", "primaryHover", "primaryPressed", "darkPrimary",
                      "darkPrimaryHover", "darkPrimaryPressed", "surface", "darkSurface"):
            self.assertIn(tokens["color"][token].lower(), css)
        finishes = tokens["appearanceContract"]["materialTokens"]
        self.assertEqual(tokens["architecture"]["currentAppearance"]["material"], "clear-glass")
        self.assertEqual(set(tokens["architecture"]["materialPresets"]), set(finishes))
        for name, blur in {"clear-glass": "1px", "glass": "16px",
                           "celadon-glaze": "0px", "matte-stone": "0px"}.items():
            self.assertEqual(finishes[name]["blur"], blur)
            self.assertIn(f'[data-finish="{name}"]', css)
            if "glass" in name:
                self.assertIn(f"blur({blur})", css)
                self.assertEqual(finishes[name]["borderAlpha"], 0)
        self.assertIn('[data-lake="secondary"]', css)
        self.assertIn("prefers-reduced-transparency", css)

    def test_lake_color_roles_match_web_and_native(self):
        assets = BASE / "assets"
        colors = json.loads((assets / "joyally-design.tokens.json").read_text())["color"]
        native = json.loads((assets / "joyally-native.tokens.json").read_text())["color"]
        css = (assets / "qingshan-lake.css").read_text()
        light, dark = css.split(':where([data-mode="dark"]) {', 1)
        roles = {
            "canvas": ("canvas", "darkCanvas"), "paper": ("surface", "darkSurface"),
            "ink": ("text", "mistWhite"), "muted": ("textSecondary", "cloudBelt"),
            "rule": ("border", "darkBorder"), "line": ("borderStrong", "darkBorderStrong"),
            "focus": ("focus", "darkPrimary"), "action": ("primaryAction", "darkPrimary"),
            "selected": ("primaryContainer", "darkPrimaryContainer"),
            "success": ("successStrong", "darkSuccess"), "warning": ("warningStrong", "darkWarning"),
            "error": ("errorStrong", "darkError"), "info": ("info", "darkInfo"),
        }
        for role, names in roles.items():
            for block, name in zip((light, dark.split("}", 1)[0]), names):
                self.assertIn(f"--lake-{role}: {colors[name].lower()};", block)
        for key in ("canvas", "surface", "darkCanvas", "darkSurface", "primaryContainer",
                    "mistWhite", "cloudBelt", "lakeData", "border"):
            self.assertEqual(native[key], colors[key], key)
        for key, role in {"neutralInk": "text", "secondaryInk": "textSecondary",
                          "focusTeal": "focus", "lakeAction": "primaryAction"}.items():
            self.assertEqual(native[key], colors[role], key)

    def test_clear_glass_action_pairs(self):
        assets = BASE / "assets"
        spec = json.loads((assets / "joyally-design.tokens.json").read_text())
        colors = spec["appearanceContract"]["materialTokens"]["clear-glass"]["actionColors"]
        sheet = (assets / "qingshan-lake.css").read_text()
        blocks = sheet.split("@supports", 1)[0].split('[data-finish="clear-glass"]) {')
        self.assertEqual(len(blocks), 3)
        for mode, block in zip(("light", "dark"), blocks[1:]):
            for key, role in (("fill", "action"), ("hover", "action-hover"),
                              ("pressed", "action-down"), ("label", "on-action")):
                color = colors[mode][key]
                if color.startswith("{color."):
                    color = spec["color"][color[7:-1]]
                value = block.split("}", 1)[0].replace("var(--lake-canvas)", spec["color"]["darkCanvas"].lower())
                self.assertIn(f"--lake-{role}: {color.lower()};", value)

    def test_stone_action_palette_matches_each_mode(self):
        colors = json.loads((BASE / "assets/joyally-design.tokens.json").read_text())["color"]
        sheet = (BASE / "assets/qingshan-lake.css").read_text()
        light, dark = sheet.split(':where([data-mode="dark"]) {', 1)
        for block, prefix in ((light, "stone"), (dark.split("}", 1)[0], "darkStone")):
            for state, token in (("action", "Action"), ("hover", "Hover"),
                                 ("down", "Pressed"), ("label", "Label")):
                self.assertIn(f"--lake-stone-{state}: {colors[prefix + token].lower()};", block)

    def test_lake_presets_are_materials_not_scenes(self):
        names = ["celadon-glaze", "clear-glass", "glass", "matte-stone"]
        (self.project / "theme.ts").write_text(
            'const themes = ' + json.dumps(["sparse-grove", *names]) + ';')
        result = self.invoke()
        self.assertEqual(result["themes"], ["qingshan-lake"])
        self.assertEqual(result["materials"], names)


if __name__ == "__main__":
    unittest.main()
