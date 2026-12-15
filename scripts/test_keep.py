"""用临时 Git 仓库验证候选编号、译文和双语目录。"""
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from atlas_yaml import dump, load
from build import write_catalog
import keep
from review import batch, git, review


class KeepTest(unittest.TestCase):
    def test_selection(self):
        self.assertEqual(keep.selection("/keep 2 3", 4), {2, 3})
        for cmd in ("/keep", "/keep 0", "/keep 2 5", "/keep 1,3", "/keep 2\nmore", "/keep-all"):
            with self.subTest(cmd=cmd), self.assertRaises(ValueError):
                keep.selection(cmd, 4)

    def test_only_weekly_pr_in_this_repository(self):
        pr = dict(state="open", user=dict(login="github-actions[bot]"), base=dict(ref="main"),
                  head=dict(ref="datasets/weekly-123-1", repo=dict(full_name="user/atlas")))
        self.assertTrue(keep.eligible(pr, "user/atlas"))
        self.assertFalse(keep.eligible(pr, "another/atlas"))
        for change in (dict(state="closed"), dict(user=dict(login="someone")), dict(base=dict(ref="dev")),
                       dict(head=dict(pr["head"], ref="main"))):
            self.assertFalse(keep.eligible(dict(pr, **change), "user/atlas"))

    def test_read_only_comment_cannot_change_pr(self):
        event = {"issue": {"number": 5}, "comment": {"user": {"login": "reader"}, "body": "/keep 2"}}
        with patch.dict("os.environ", GITHUB_EVENT_PATH="event.json", GITHUB_REPOSITORY="user/atlas"), \
                patch.object(Path, "read_text", return_value=json.dumps(event)), \
                patch.object(keep, "api", return_value={"permission": "read"}) as api:
            keep.main()
            api.assert_called_once_with("repos/user/atlas/collaborators/reader/permission")

    def test_change_selection(self):
        with TemporaryDirectory() as directory, patch("builtins.print"):
            root = Path(directory)
            data = root / "data"
            (data / "datasets").mkdir(parents=True)
            for name in ("README.md", "README.en.md"):
                (root / name).write_text("<!-- datasets:start -->\n<!-- datasets:end -->\n")
            (data / "site.yml").write_text(dump(dict(updated="2026-12", saturation_labels=["常用"],
                                                    sensor_tags=["IMU"], platforms={"hand": "手持"}, tour=[])))
            (data / "directions.yml").write_text(dump([dict(id="lio")]))
            (data / "frameworks.yml").write_text("[]")
            (data / "en.yml").write_text('# Labels\n"手持": "Handheld"\n')
            subprocess.run(["git", "init", "-q"], cwd=root, check=True)
            git(root, "config", "user.name", "Reviewer")
            git(root, "config", "user.email", "reviewer@example.org")

            def commit():
                git(root, "add", ".")
                git(root, "commit", "-qm", "catalog")

            commit()
            git(root, "update-ref", "refs/remotes/origin/main", "HEAD")
            for name in ("Beta", "Alpha"):
                entry = dict(name=name, year=2026, venue="GitHub", directions=["lio"], platform="hand",
                             platform_label="手持", sensors="共用", sensor_tags=["IMU"], scenes="室内",
                             ground_truth="位置" + name, saturation=0, why="定位", url="https://example.org/" + name)
                (data / f"datasets/{name}.yml").write_text(dump(entry))
            with (data / "en.yml").open("a") as file:
                file.write("\n# 2026-12-15\n共用: Shared\n位置Beta: B\n位置Alpha: A\n")
            write_catalog(root)
            commit()
            first, paths = batch(root)
            keep.apply_selection(root, first, paths, {2})
            commit()
            self.assertEqual(batch(root), (first, paths))
            self.assertIn("### 1. [Alpha]", review(root, first, paths))
            self.assertEqual(load(data / "en.yml"), {"手持": "Handheld", "共用": "Shared", "位置Beta": "B"})
            site = json.loads((data / "site.json").read_text())
            self.assertEqual([d["n"] for d in site["D"]], ["Beta"])
            for name in ("README.md", "README.en.md"):
                text = (root / name).read_text()
                self.assertIn("[Beta]", text)
                self.assertNotIn("[Alpha]", text)
            keep.apply_selection(root, first, paths, {1, 2})
            git(root, "add", ".")
            self.assertEqual(git(root, "diff", "--cached", first), "")


if __name__ == "__main__":
    unittest.main()
