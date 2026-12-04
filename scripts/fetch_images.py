#!/usr/bin/env python3
"""把数据集 YAML 里外链的图片下载到 images/<文件名>/，并把 src 改成仓库内路径。

外链图片可能失效、在国内加载慢，放进仓库后 GitHub Pages 和离线版都更稳定。
只处理 http(s) 链接；下载失败的保留原链接，可以重跑。

用法：
  python scripts/fetch_images.py              # 处理全部数据集
  python scripts/fetch_images.py hercules     # 只处理 data/datasets/hercules.yml
  python scripts/fetch_images.py --dry-run    # 只列出要下载的图片
"""
import argparse
import sys
import time
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from atlas_yaml import dump, load  # noqa: E402

UA = "Mozilla/5.0 (slam-dataset-atlas image fetcher)"
EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}
CTYPE_EXT = {"image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif", "image/webp": ".webp",
             "image/svg+xml": ".svg"}


def download(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        ctype = r.headers.get("Content-Type", "").split(";")[0].strip()
        body = r.read()
    if ctype == "application/octet-stream" and body.startswith(b"\x89PNG\r\n\x1a\n"):
        ctype = "image/png"
    if not ctype.startswith("image/"):
        raise ValueError(f"返回的不是图片（{ctype or '未知类型'}）")
    return body, ctype


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("only", nargs="*", help="只处理这些文件名（不含 .yml）")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    files = sorted((ROOT / "data/datasets").glob("[!_]*.yml"))
    if args.only:
        files = [f for f in files if f.stem in args.only]
    ok = fail = 0
    for path in files:
        d = load(path)
        changed = False
        for i, fig in enumerate(d.get("figures") or [], 1):
            url = fig.get("src", "")
            if not url.startswith(("http://", "https://")):
                continue
            if args.dry_run:
                print(f"{path.stem}: {url}")
                continue
            try:
                body, ctype = download(url)
            except Exception as e:  # noqa: BLE001
                print(f"  失败 {path.stem} #{i}: {url}\n       {e}")
                fail += 1
                continue
            ext = Path(urlparse(url).path).suffix.lower()
            if ext not in EXTS:
                ext = CTYPE_EXT.get(ctype, ".img")
            rel = Path("images") / path.stem / f"{i:02d}{ext}"
            (ROOT / rel).parent.mkdir(parents=True, exist_ok=True)
            (ROOT / rel).write_bytes(body)
            fig.setdefault("original", url)
            fig["src"] = rel.as_posix()
            changed = True
            ok += 1
            print(f"  已下载 {rel}  ({len(body) // 1024} KB)")
            time.sleep(0.5)
        if changed:
            path.write_text(dump(d), encoding="utf-8")
    if not args.dry_run:
        print(f"完成：成功 {ok}，失败 {fail}")


if __name__ == "__main__":
    main()
