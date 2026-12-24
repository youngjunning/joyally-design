import json
import os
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
        blur = tokens["appearanceContract"]["materialTokens"]["glass"]["blur"]
        self.assertIn(f"blur({blur})", css)


if __name__ == "__main__":
    unittest.main()
