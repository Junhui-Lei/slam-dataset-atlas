"""为已有候选分支列出原始链接和使用注意，供 PR 审阅。"""
import sys

from atlas_yaml import load


def review(paths):
    entries = [load(path) for path in paths]
    print(f"本次有 {len(entries)} 个数据集候选。请核实数据是否开放、是否适合 SLAM 评测，以及真值来源、许可和译文。")
    for entry in entries:
        detail = entry.get("detail", {})
        print(f"\n### [{entry['name']}]({entry['url']})")
        if detail.get("paper"):
            print(f"\n[论文]({detail['paper']})")
        print(f"\n{entry['why']}\n")
        print(f"- **轨迹参考** · {entry['ground_truth']}")
        for tip in detail.get("tips", []):
            print(f"- {tip}")


if __name__ == "__main__":
    review(sys.stdin.read().splitlines())
