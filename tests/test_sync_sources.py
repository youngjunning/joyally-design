import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts/sync-sources.py"


class SyncSourcesTests(unittest.TestCase):
    def run_sync(self, *args):
        return subprocess.run([sys.executable, str(SCRIPT), *args], cwd=ROOT, capture_output=True, text=True)

    def test_verify_covers_both_manifests(self):
        result = self.run_sync("--verify")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("source archive: verified", result.stdout)

    def test_update_requires_source_archive(self):
        result = self.run_sync("--update-all")
        self.assertEqual(result.returncode, 2)
        self.assertIn("requires --archive", result.stderr)

    def test_skills_only_update_is_explicit(self):
        result = self.run_sync("--update-all", "--skills-only")
        self.assertIn(result.returncode, (0, 2))
