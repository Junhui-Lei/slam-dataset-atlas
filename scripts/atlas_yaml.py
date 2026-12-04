"""YAML 读写的公共设置：中文原样输出，短列表用行内写法，长文本不折行。"""
import yaml

class _Dumper(yaml.SafeDumper):
    pass

def _str(dumper, s):
    style = "|" if "\n" in s else None
    return dumper.represent_scalar("tag:yaml.org,2002:str", s, style=style)

def _list(dumper, seq):
    flat = all(not isinstance(v, (list, dict)) for v in seq)
    short = sum(len(str(v)) for v in seq) < 90
    return dumper.represent_sequence("tag:yaml.org,2002:seq", seq, flow_style=flat and short)

_Dumper.add_representer(str, _str)
_Dumper.add_representer(list, _list)

def dump(obj):
    return yaml.dump(obj, Dumper=_Dumper, allow_unicode=True, sort_keys=False, width=10**6, indent=2)

def load(path):
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f)
