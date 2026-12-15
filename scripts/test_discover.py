"""数据集收录流程的离线测试。"""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import build
import discover
from atlas_yaml import dump, load


FEED = """<feed xmlns="http://www.w3.org/2005/Atom">
<entry><id>http://arxiv.org/abs/2612.00001v2</id><published>2026-12-01T00:00:00Z</published>
<title>Example Dataset</title><summary>Dataset available at https://example.org/slam.</summary>
</entry></feed>"""
RESULT = dict(name="Example Dataset", url="https://example.org/slam", platform="hand",
              sensor_tags=["LiDAR"], directions=["lio"], platform_label=["手持", "Handheld"],
              sensors=["三维激光", "3D LiDAR"], scenes=["长廊测试", "Corridor test"],
              ground_truth=["未注明", "Unspecified"], why=["评估漂移", "Evaluate drift"],
              tagline=["长廊定位", "Corridor localization"], tip=["检查时间", "Check timing."])


class DiscoveryTest(unittest.TestCase):
    def setUp(self):
        self.src = dict(datasets=[], site={"updated": "2026-12", "sensor_tags": ["LiDAR"], "platforms": {"hand": "手持"},
                                         "saturation_labels": ["已饱和", "常用", "空间较大"], "tour": []},
                        directions=[{"id": "lio", "name": "LiDAR"}], frameworks=[], en={"手持": "Handheld"})
        self.item = next(discover.papers(FEED))

    def test_preview(self):
        with patch.object(discover, "extract") as api:
            report = []
            added, _ = discover.discover(self.src, [self.item, self.item], [], 2, True, report)
            self.assertFalse(added)
            self.assertEqual(len(report), 1)
            api.assert_not_called()

    def test_candidate_and_duplicates(self):
        with patch.object(discover, "extract", return_value=RESULT) as api:
            added, en = discover.discover(self.src, [self.item], [], 1, False, [])
            self.assertEqual(len(added), 1)
            path, d = added[0]
            self.assertEqual(path.name, "example-dataset.yml")
            self.assertEqual(d["detail"]["paper"], "https://arxiv.org/abs/2612.00001v2")
            self.assertNotIn("手持", en)
            self.src["datasets"] = added
            self.src["en"].update(en)
            site = build.to_site_json(self.src)
            self.assertEqual(site["EN"][site["D"][0]["sc"]], "Corridor test")
            revision = dict(self.item, source=self.item["source"][:-1] + "3")
            self.assertFalse(discover.discover(self.src, [revision], [], 1, False, [])[0])
            self.assertEqual(api.call_count, 1)
            self.src["datasets"] = []
            self.assertFalse(discover.discover(self.src, [self.item], ["data/datasets/example.yml"], 1, False, [])[0])

    def test_reject_invalid_entries(self):
        for change in (dict(url="https://invented.example"), dict(scenes=["无译文"]),
                       dict(sensor_tags=["unknown"]), dict(platform="unknown")):
            with self.subTest(change=change), patch.object(discover, "extract", return_value=dict(RESULT, **change)):
                with self.assertRaises(ValueError):
                    discover.discover(self.src, [self.item], [], 1, False, [])

    def test_github_import(self):
        repo = dict(fork=False, archived=False, full_name="example/project", created_at="2026-12-01",
                    html_url="https://github.com/example/project")
        result = dict(RESULT, url=repo["html_url"])
        answer = json.dumps({"choices": [{"message": {"content": json.dumps(result)}}]})
        with TemporaryDirectory() as tmp, patch.object(discover, "ROOT", Path(tmp)), \
                patch.object(discover, "load_all", return_value=self.src), \
                patch.object(discover, "collect", return_value=discover.repositories({"items": [repo]})), \
                patch.object(discover, "request", side_effect=["Example README", answer]), \
                patch.dict("os.environ", DEEPSEEK_API_KEY="test"), patch("sys.argv", ["discover.py"]), \
                patch("builtins.print"):
            data = Path(tmp) / "data"
            (data / "datasets").mkdir(parents=True)
            (data / "en.yml").write_text(dump(self.src["en"]))
            discover.main()
            entry = load(data / "datasets/example-dataset.yml")
            self.assertEqual(entry["repo"], "example/project")
            self.assertEqual(load(data / "en.yml")[entry["detail"]["tips"][0]], "Check timing.")
            self.assertEqual(load(data / "site.yml")["updated"], self.src["site"]["updated"])


if __name__ == "__main__":
    unittest.main()
