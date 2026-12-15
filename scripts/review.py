"""按候选分支首次提交的文件名固定编号，供 PR 说明和 /keep 共用。"""
from pathlib import Path
import subprocess

import yaml

from atlas_yaml import load


def git(root, *args):
    return subprocess.check_output(["git", *args], cwd=root, text=True)


def batch(root):
    commits = git(root, "rev-list", "--first-parent", "--reverse", "origin/main..HEAD").splitlines()
    if not commits:
        raise ValueError("候选分支没有独立提交")
    first = commits[0]
    paths = git(root, "diff", "--name-only", "--diff-filter=A", first + "^", first,
                "--", "data/datasets/*.yml").splitlines()
    if not paths:
        raise ValueError("首次提交中没有新增数据集")
    return first, sorted(paths)


def review(root, first, paths):
    kept = [str(i) for i, path in enumerate(paths, 1) if (root / path).is_file()]
    example = "/keep 2 3" if len(paths) >= 3 else "/keep 1"
    lines = [
        f"本次共 {len(paths)} 个候选，当前保留 **{len(kept)}** 个。编号为 **{'、'.join(kept)}**。",
        f"有写入权限的维护者可在 **Conversation** 下单独发一条评论，如 `{example}`。"
        "每次列出全部要保留的编号，原编号不变。可再次评论改选。请等待机器人回复后再合并。",
        "请核对下载入口、年份、许可、传感器、真值覆盖范围、译文和饱和度。"
        "年份默认取论文首次提交年或仓库创建年，饱和度默认标为「空间较大」。",
    ]
    for i, path in enumerate(paths, 1):
        selected = (root / path).is_file()
        entry = load(root / path) if selected else yaml.safe_load(git(root, "show", f"{first}:{path}"))
        detail = entry.get("detail", {})
        status = "✅ 保留" if selected else "未选"
        lines.append(f"### {i}. [{entry['name']}]({entry['url']}) · {status}")
        if detail.get("paper"):
            lines.append(f"[论文]({detail['paper']})")
        lines.append(entry["why"])
        tips = [f"- **轨迹参考** · {entry['ground_truth']}"]
        tips.extend(f"- {tip}" for tip in detail.get("tips", []))
        lines.append("\n".join(tips))
    return "\n\n".join(lines)


if __name__ == "__main__":
    root = Path.cwd()
    print(review(root, *batch(root)))
