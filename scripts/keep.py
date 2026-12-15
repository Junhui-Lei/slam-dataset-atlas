"""处理每周候选 PR 的 /keep 评论。始终使用默认分支的代码处理候选数据。"""
import json
import os
from pathlib import Path
import re
import subprocess

import yaml

from atlas_yaml import dump, load
from build import ROOT, write_catalog
from review import batch, git, review


def selection(body, count):
    words = body.strip().split()
    if (len(words) < 2 or words[0] != "/keep" or
            not set(words[1:]) <= {str(i) for i in range(1, count + 1)}):
        raise ValueError(f"请用空格列出 1 到 {count} 之间要保留的编号，例如 `/keep 1`。")
    return {int(n) for n in words[1:]}


def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, (list, dict)):
        for item in value.values() if isinstance(value, dict) else value:
            yield from strings(item)


def apply_selection(root, first, paths, keep):
    removed, restored = set(), set()
    for i, path in enumerate(paths, 1):
        file = root / path
        if i in keep and not file.exists():
            file.write_text(git(root, "show", f"{first}:{path}"), encoding="utf-8")
            restored.update(strings(load(file)))
        elif i not in keep and file.exists():
            removed.update(strings(load(file)))
            file.unlink()

    # 只筛选本批追加的译文。保留原目录的排版及其他条目共用的译文。
    base = git(root, "merge-base", "origin/main", "HEAD").strip()
    prefix = git(root, "show", f"{base}:data/en.yml")
    translations = root / "data/en.yml"
    text = translations.read_text(encoding="utf-8")
    if not text.startswith(prefix):
        raise ValueError("候选分支修改了原目录的译文，请先核对 data/en.yml。")
    suffix = text[len(prefix):]
    extra = yaml.safe_load(suffix) or {}
    used = {s for file in (root / "data/datasets").glob("*.yml")
            if not file.name.startswith("_") for s in strings(load(file))}
    for key in removed - used:
        extra.pop(key, None)
    if restored:
        original = yaml.safe_load(git(root, "show", f"{first}:data/en.yml"))
        existing = yaml.safe_load(prefix)
        ordered = {key: value for key, value in original.items()
                   if key in extra or (key in restored and key not in existing)}
        ordered.update(extra)
        extra = ordered
    header = re.match(r"(?:[ \t]*(?:#[^\n]*)?\n)*", suffix).group()
    translations.write_text(prefix + (header + dump(extra) if extra else ""), encoding="utf-8")
    write_catalog(root)


def eligible(pr, repo):
    return (pr["state"] == "open" and pr["user"]["login"] == "github-actions[bot]"
            and pr["base"]["ref"] == "main" and pr["head"]["repo"]["full_name"] == repo
            and re.fullmatch(r"datasets/weekly-[0-9]+-[0-9]+", pr["head"]["ref"]) is not None)


def api(endpoint, *args):
    return json.loads(subprocess.check_output(["gh", "api", endpoint, *args], text=True))


def main():
    event = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())
    repo = os.environ["GITHUB_REPOSITORY"]
    number = str(event["issue"]["number"])
    author = event["comment"]["user"]["login"]
    permission = api(f"repos/{repo}/collaborators/{author}/permission")
    if permission["permission"] not in ("admin", "write"):
        return
    endpoint = f"repos/{repo}/pulls/{number}"
    pr = api(endpoint)
    if not eligible(pr, repo):
        return

    root = Path(os.environ["RUNNER_TEMP"]) / "candidates"
    git(ROOT, "worktree", "add", "--detach", str(root), pr["head"]["sha"])
    first, paths = batch(root)
    try:
        keep = selection(event["comment"]["body"], len(paths))
    except ValueError as exc:
        subprocess.run(["gh", "pr", "comment", number, "--body", f"{exc} 本次未修改候选。"], check=True)
        return

    numbers = " ".join(str(i) for i in sorted(keep))
    if keep != {i for i, path in enumerate(paths, 1) if (root / path).exists()}:
        apply_selection(root, first, paths, keep)
        git(root, "add", "--", "data/datasets", "data/en.yml", "data/site.json", "README.md", "README.en.md")
        git(root, "-c", "user.name=github-actions[bot]",
            "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
            "commit", "-m", f"按审阅意见保留数据集 {numbers}")
        commit = git(root, "rev-parse", "HEAD").strip()
        git(ROOT, "push", "origin", f"{commit}:refs/heads/{pr['head']['ref']}")

    api(endpoint, "-X", "PATCH", "-f", "body=" + review(root, first, paths))
    message = f"已保留编号 **{numbers}**，共 {len(keep)} 个数据集。请核对 Files changed 后再合并。"
    subprocess.run(["gh", "pr", "comment", number, "--body", message], check=True)


if __name__ == "__main__":
    main()
