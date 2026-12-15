#!/usr/bin/env python3
"""把 data/ 下的 YAML 合并成网页使用的数据，并生成可发布的 _site/ 目录。

用法：
  python scripts/build.py            # 生成 _site/（含 index.html、standalone.html）
  python scripts/build.py --out dist # 换输出目录
  python scripts/build.py --embed-images
                                     # standalone.html 里把本地图片转成 base64，单文件离线可用

输出：
  _site/index.html、assets/、images/、data/site.json   → GitHub Pages 发布的内容
  _site/standalone.html                                 → 数据、样式、脚本都内嵌的单文件，离线查看或分享用
"""
import argparse, base64, json, mimetypes, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from atlas_yaml import load  # noqa: E402
from validate import validate  # noqa: E402

# YAML 字段名 → 页面脚本里使用的短字段名
D_KEYS = {"name": "n", "year": "y", "venue": "v", "directions": "d", "platform": "pc", "platform_label": "p",
          "sensors": "s", "sensor_tags": "sk", "scenes": "sc", "ground_truth": "gt", "saturation": "sat",
          "why": "why", "url": "url"}
META_KEYS = {"institution": "inst", "citations": "cite", "citations_note": "citeNote", "repo": "repo",
             "stars": "stars", "applications": "apps"}
X_KEYS = {"tagline": "tag", "motivation": "mot", "rig": "rig", "sensors": "sensors", "scale": "scale",
          "scenes": "scenes", "ground_truth": "gt", "metric": "metric", "format": "fmt", "findings": "findings",
          "tips": "tips", "first_try": "try", "citation": "cite", "paper": "paper"}


def load_all(root=ROOT):
    data_dir = root / "data"
    datasets = [(p, load(p)) for p in sorted((data_dir / "datasets").glob("*.yml")) if not p.name.startswith("_")]
    return {
        "datasets": datasets,
        "directions": load(data_dir / "directions.yml"),
        "frameworks": load(data_dir / "frameworks.yml"),
        "site": load(data_dir / "site.yml"),
        "en": load(data_dir / "en.yml"),
    }


def to_site_json(src):
    ds = sorted((d for _, d in src["datasets"]), key=lambda d: (d["year"], d["name"].lower()))
    D, META, X, FIGS = [], {}, {}, {}
    for d in ds:
        n = d["name"]
        D.append({D_KEYS[k]: d[k] for k in D_KEYS if k in d})
        m = {META_KEYS[k]: d[k] for k in META_KEYS if k in d}
        if m:
            META[n] = m
        if d.get("detail"):
            X[n] = {X_KEYS[k]: v for k, v in d["detail"].items()}
        if d.get("figures"):
            FIGS[n] = {"page": d.get("figures_page") or d["url"],
                       "figs": [[f["src"], f.get("caption", ""), f.get("source", "")] for f in d["figures"]]}
    FW, FWSTARS = [], {}
    for f in src["frameworks"]:
        f = dict(f)
        if "stars" in f:
            FWSTARS[f["n"]] = f.pop("stars")
        FW.append(f)
    s = src["site"]
    return {"DIRS": src["directions"], "SAT": s["saturation_labels"], "SENS": s["sensor_tags"],
            "PLATS": s["platforms"], "TOUR": s["tour"], "D": D, "META": META, "X": X, "FIGS": FIGS,
            "FW": FW, "FWSTARS": FWSTARS, "EN": src["en"], "UPDATED": s["updated"]}


def readme_table(src, lang):
    """中英文总表共用站点的分类、译文和排序。"""
    site = src["site"]
    plats, sat = site["platforms"], site["saturation_labels"]
    translations = src["en"] if lang == "en" else {}
    header = ("| Dataset | Year | Venue | Platform | Sensors | Trajectory reference | Saturation |"
              if lang == "en" else "| 数据集 | 年份 | 出处 | 平台 | 传感器 | 轨迹参考 | 饱和度 |")
    rows = [header, "|---|---|---|---|---|---|---|"]

    def cell(text):
        return text.replace("|", "\\|").replace("\n", " ")

    for d in sorted((d for _, d in src["datasets"]), key=lambda d: (d["year"], d["name"].lower())):
        fields = [d["venue"], plats[d["platform"]], d["sensors"], d["ground_truth"], sat[d["saturation"]]]
        values = " | ".join(cell(translations.get(value, value)) for value in fields)
        rows.append(f"| [{cell(d['name'])}]({d['url']}) | {d['year']} | {values} |")
    return "\n".join(rows)


def update_readme(src, path, lang):
    text = path.read_text(encoding="utf-8")
    start, end = "<!-- datasets:start -->", "<!-- datasets:end -->"
    head, rest = text.split(start, 1)
    tail = rest.split(end, 1)[1]
    new = f"{head}{start}\n{readme_table(src, lang)}\n{end}{tail}"
    if new != text:
        path.write_text(new, encoding="utf-8")
        print(f"已更新 {path.name} 的数据集总表")


def data_uri(path):
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


def standalone(site, out, embed_images):
    if embed_images:
        for entry in site["FIGS"].values():
            for f in entry["figs"]:
                p = ROOT / f[0]
                if not f[0].startswith(("http://", "https://", "data:")) and p.is_file():
                    f[0] = data_uri(p)
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "assets/style.css").read_text(encoding="utf-8")
    js = (ROOT / "assets/app.js").read_text(encoding="utf-8")
    payload = json.dumps(site, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    html = html.replace('<link rel="stylesheet" href="assets/style.css">', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="assets/app.js"></script>',
                        f"<script>window.ATLAS_DATA={payload};</script>\n<script>\n{js}\n</script>")
    (out / "standalone.html").write_text(html, encoding="utf-8")


def write_catalog(root):
    src = load_all(root)
    errors = validate(src)
    if errors:
        print("数据校验未通过：", *errors, sep="\n  - ")
        sys.exit(1)
    site = to_site_json(src)
    update_readme(src, root / "README.md", "zh")
    update_readme(src, root / "README.en.md", "en")
    site_json = json.dumps(site, ensure_ascii=False, separators=(",", ":"))
    (root / "data/site.json").write_text(site_json, encoding="utf-8")
    return site


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default="_site")
    ap.add_argument("--embed-images", action="store_true")
    args = ap.parse_args()

    site = write_catalog(ROOT)
    out = ROOT / args.out
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    shutil.copy(ROOT / "index.html", out)
    shutil.copytree(ROOT / "assets", out / "assets")
    if (ROOT / "images").is_dir():
        shutil.copytree(ROOT / "images", out / "images")
    (out / "data").mkdir()
    shutil.copy(ROOT / "data/site.json", out / "data/site.json")
    (out / ".nojekyll").touch()
    standalone(json.loads(json.dumps(site)), out, args.embed_images)
    print(f"完成：{len(site['D'])} 个数据集，{len(site['FW'])} 个框架 → {out.relative_to(ROOT)}/")


if __name__ == "__main__":
    main()
