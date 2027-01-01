"""Offline integration tests for the bundled official skills and their updater."""
import importlib.util
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("sync_skills", ROOT / "scripts/sync-skills.py")
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)


class SyncTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.dest = self.root / "vendor/shadcn"
        self.lock = self.root / "upstream.lock.json"

    def fetch(self, name, target, tmp):
        shutil.copytree(ROOT / "vendor" / name, target)
        return json.loads((ROOT / "upstream.lock.json").read_text())[name]

    def seed(self):
        with patch.object(sync, "download", self.fetch):
            sync.sync(self.root, ["shadcn"], apply=True)
        return self.lock.read_bytes()

    def test_installed_routes_and_lock(self):
        sync.sync(ROOT, sync.SOURCES, offline=True)
        guide = (ROOT / "references/official-skills.md").read_text()
        self.assertIn("references/official-skills.md", (ROOT / "SKILL.md").read_text())
        for name in [*sync.SOURCES, "motion/animate"]:
            self.assertIn(f"../vendor/{name}/SKILL.md", guide)
        for ref in re.findall(r"\]\((\.\./vendor/[^)]+)\)", guide):
            self.assertTrue((ROOT / "references" / ref).is_file(), ref)

    def test_real_git_import_and_noop(self):
        # Stand in for GitHub with a local repo. Only the configured subtree may land.
        remote = self.root / "remote"
        remote.mkdir()

        def commit():
            sync.git(remote, "add", ".")
            sync.git(remote, "-c", "user.name=test", "-c", "user.email=test@example.org",
                     "commit", "-qm", "fixture")

        sync.git(remote, "init", "-qb", "main")
        sync.git(remote, "config", "uploadpack.allowFilter", "true")
        skill = remote / "skills/shadcn"
        skill.mkdir(parents=True)
        (skill / "SKILL.md").write_bytes(b"original\r\n")
        (skill / "asset").write_bytes(b"\0\x01")
        (remote / "LICENSE.md").write_text("MIT License\n")
        commit()
        git = sync.git

        def redirect(cwd, *args):
            if args[0] == "clone":
                args = (*args[:-2], remote.as_uri(), args[-1])
            return git(cwd, *args)

        with patch.object(sync, "git", redirect):
            self.assertEqual(sync.sync(self.root, ["shadcn"]), ["shadcn"])
            self.assertFalse(self.lock.exists())
            sync.sync(self.root, ["shadcn"], apply=True)
            before = self.lock.read_bytes()
            self.assertEqual((self.dest / "SKILL.md").read_bytes(), b"original\r\n")
            self.assertEqual((self.dest / "asset").read_bytes(), b"\0\x01")
            (remote / "unrelated").write_text("ignore")
            commit()
            self.assertEqual(sync.sync(self.root, ["shadcn"], apply=True), [])
            self.assertEqual(self.lock.read_bytes(), before)
            (skill / "asset").unlink()
            (skill / "guide.md").write_text("new")
            commit()
            sync.sync(self.root, ["shadcn"], apply=True)
            self.assertFalse((self.dest / "asset").exists())
            self.assertFalse((self.dest / "unrelated").exists())
            self.assertEqual((self.dest / "guide.md").read_text(), "new")
            (skill / "link").symlink_to("guide.md")
            commit()
            with self.assertRaisesRegex(ValueError, "non-regular"):
                sync.sync(self.root, ["shadcn"], apply=True)

    def test_local_edits_and_untracked_files_survive(self):
        before = self.seed()
        for path in ["SKILL.md", "my-notes.md"]:
            file = self.dest / path
            previous = file.read_bytes() if file.exists() else None
            file.write_text("mine")
            with patch.object(sync, "download") as download:
                with self.assertRaisesRegex(ValueError, "Local changes"):
                    sync.sync(self.root, ["shadcn"], apply=True)
                download.assert_not_called()
            self.assertEqual(file.read_text(), "mine")
            self.assertEqual(self.lock.read_bytes(), before)
            if previous:
                file.write_bytes(previous)

    def test_failed_batch_leaves_old_bundle(self):
        before = self.seed()

        def fetch(name, target, tmp):
            if name == "magic-ui":
                raise subprocess.CalledProcessError(1, "git")
            record = self.fetch(name, target, tmp)
            (target / "SKILL.md").write_text("update")
            return record

        with patch.object(sync, "download", fetch), self.assertRaises(subprocess.CalledProcessError):
            sync.sync(self.root, sync.SOURCES, apply=True)
        self.assertEqual(self.lock.read_bytes(), before)
        sync.sync(self.root, ["shadcn"], offline=True)

    def test_license_change_stops_update(self):
        before = self.seed()

        def fetch(name, target, tmp):
            record = self.fetch(name, target, tmp)
            (target / "LICENSE.md").write_text("MIT License\nNew attribution")
            return record

        with patch.object(sync, "download", fetch), self.assertRaisesRegex(ValueError, "license"):
            sync.sync(self.root, ["shadcn"], apply=True)
        self.assertEqual(self.lock.read_bytes(), before)

    def test_rollback_after_failed_lock_swap(self):
        before = self.seed()
        with patch.object(sync, "download", self.fetch), patch.object(Path, "replace", side_effect=OSError):
            with self.assertRaises(OSError):
                sync.sync(self.root, ["magic-ui", "motion"], apply=True)
        self.assertFalse((self.root / "vendor/magic-ui").exists())
        self.assertFalse((self.root / "vendor/motion").exists())
        self.assertEqual(self.lock.read_bytes(), before)
