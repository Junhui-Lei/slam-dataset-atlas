#!/usr/bin/env python3
"""检查 data/ 下的 YAML 是否完整、拼写是否正确。build.py 会先调用它，也可以单独运行：

  python scripts/validate.py
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

REQUIRED = {
    "name": str, "year": int, "venue": str, "directions": list, "platform": str, "platform_label": str,
    "sensors": str, "sensor_tags": list, "scenes": str, "ground_truth": str, "saturation": int,
    "why": str, "url": str,
}
OPTIONAL = {
    "institution": str, "citations": (int, str), "citations_note": str, "repo": str, "stars": int,
    "applications": list, "openalex": str, "detail": dict, "figures_page": str, "figures": list,
}
DETAIL = {
    "tagline": str, "motivation": str, "rig": str, "sensors": list, "scale": list, "scenes": str,
    "ground_truth": list, "metric": str, "format": str, "findings": list, "tips": list,
    "first_try": str, "citation": str, "paper": str,
}
# detail 里的表格：每行应有的列数
TABLE_COLS = {"sensors": 3, "scale": 2, "ground_truth": 2}
FRAMEWORK_REQUIRED = {"n": str, "org": str, "gt": bool, "url": str, "data": list, "sensor": str, "use": str, "note": str}
URL = re.compile(r"^https?://\S+$")
REPO = re.compile(r"^[\w.-]+/[\w.-]+$")
CITES = re.compile(r"^\d+( \+ \d+)*$")


def _types(t):
    return t if isinstance(t, tuple) else (t,)


def _type_ok(v, t):
    # YAML 里的 true/false 也是 int 的子类，这里排除掉
    return isinstance(v, _types(t)) and not (isinstance(v, bool) and bool not in _types(t))


def check_dataset(where, d, dir_ids, sensor_tags, platforms, sat_max):
    errs = []
    if not isinstance(d, dict):
        return [f"{where}: 文件内容应为键值对"]
    for k, t in REQUIRED.items():
        if k not in d:
            errs.append(f"{where}: 缺少必填字段 {k}")
        elif not _type_ok(d[k], t):
            errs.append(f"{where}: {k} 类型应为 {t.__name__}")
    for k in d:
        if k in OPTIONAL and not _type_ok(d[k], OPTIONAL[k]):
            errs.append(f"{where}: {k} 类型不对")
    if errs:
        return errs
    for k in d:
        if k not in REQUIRED and k not in OPTIONAL:
            errs.append(f"{where}: 未知字段 {k}（拼写错误？）")

    if not 1990 <= d["year"] <= 2100:
        errs.append(f"{where}: year={d['year']} 不合理")
    for x in d["directions"]:
        if x not in dir_ids:
            errs.append(f"{where}: directions 里的 {x} 不存在，可选 {sorted(dir_ids)}")
    for x in d["sensor_tags"]:
        if x not in sensor_tags:
            errs.append(f"{where}: sensor_tags 里的 {x} 不在 site.yml 的 sensor_tags 中")
    if d["platform"] not in platforms:
        errs.append(f"{where}: platform={d['platform']}，可选 {sorted(platforms)}")
    if not 0 <= d["saturation"] <= sat_max:
        errs.append(f"{where}: saturation 应为 0–{sat_max}")
    for k in ("url", "figures_page"):
        if k in d and not URL.match(d[k]):
            errs.append(f"{where}: {k} 不是有效链接")
    if "repo" in d and not REPO.match(d["repo"]):
        errs.append(f"{where}: repo 应写成 owner/name")
    if "stars" in d and "repo" not in d:
        errs.append(f"{where}: 有 stars 但没有 repo")
    if isinstance(d.get("citations"), str) and not CITES.match(d["citations"]):
        errs.append(f"{where}: citations 应为数字，或 '160 + 144' 这种写法")

    det = d.get("detail") or {}
    for k, v in det.items():
        if k not in DETAIL:
            errs.append(f"{where}: detail 下有未知字段 {k}")
        elif not _type_ok(v, DETAIL[k]):
            errs.append(f"{where}: detail.{k} 类型不对")
        elif k in TABLE_COLS:
            for i, row in enumerate(v):
                if not isinstance(row, list) or len(row) != TABLE_COLS[k]:
                    errs.append(f"{where}: detail.{k} 第 {i + 1} 行应有 {TABLE_COLS[k]} 列")
    if "paper" in det and not URL.match(det["paper"]):
        errs.append(f"{where}: detail.paper 不是有效链接")

    for i, f in enumerate(d.get("figures") or []):
        if not isinstance(f, dict) or not f.get("src"):
            errs.append(f"{where}: figures 第 {i + 1} 项缺少 src")
        elif not URL.match(f["src"]) and not (Path(__file__).resolve().parent.parent / f["src"]).is_file():
            errs.append(f"{where}: 图片 {f['src']} 既不是链接，也不在仓库里")
    return errs


def validate(src):
    errs = []
    site = src["site"]
    dir_ids = {x["id"] for x in src["directions"]}
    sensor_tags = set(site["sensor_tags"])
    platforms = set(site["platforms"])
    sat_max = len(site["saturation_labels"]) - 1

    names = {}
    for path, d in src["datasets"]:
        where = path.name
        errs += check_dataset(where, d, dir_ids, sensor_tags, platforms, sat_max)
        n = d.get("name") if isinstance(d, dict) else None
        if n in names:
            errs.append(f"{where}: name '{n}' 与 {names[n]} 重复")
        elif n:
            names[n] = where

    for n in site["tour"]:
        if n not in names:
            errs.append(f"site.yml: tour 里的 {n} 没有对应的数据集文件")
    for i, f in enumerate(src["frameworks"]):
        where = f"frameworks.yml 第 {i + 1} 项（{f.get('n', '?')}）"
        for k, t in FRAMEWORK_REQUIRED.items():
            if k not in f:
                errs.append(f"{where}: 缺少 {k}")
            elif not _type_ok(f[k], t):
                errs.append(f"{where}: {k} 类型应为 {t.__name__}")
        if f.get("open") and f["open"] not in names:
            errs.append(f"{where}: open 指向的数据集 {f['open']} 不存在")
    return errs


if __name__ == "__main__":
    from build import load_all
    errors = validate(load_all())
    if errors:
        print(f"发现 {len(errors)} 个问题：", *errors, sep="\n  - ")
        sys.exit(1)
    print("数据校验通过")
