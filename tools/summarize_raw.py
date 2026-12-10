"""对 data/raw 里的大表做汇总统计，供设计图表时参考。

用法：python3 -I summarize_raw.py <raw目录>
"""
import collections
import json
import pathlib
import sys


def load(path):
    data = json.loads(path.read_text(encoding="utf-8"))
    grid = {}
    for r, c, v, _t in data["cells"]:
        grid[(r, c)] = v
    return data, grid


def col(grid, c, start):
    r = start
    out = []
    while (r, c) in grid or (r + 1, c) in grid:
        if (r, c) in grid:
            out.append(grid[(r, c)])
        r += 1
    return out


def main():
    raw = pathlib.Path(sys.argv[1])

    # 207 种目录
    data, grid = load(raw / "sheet_11.json")
    print("=== %s ===" % data["name"])
    print("说明：", grid.get((0, 0)))
    rows = [(grid.get((r, 0)), grid.get((r, 1)), grid.get((r, 3))) for r in range(2, data["maxRow"]) if (r, 3) in grid]
    print("病种总数：", len(rows))
    print("按批次：", dict(collections.Counter(str(b) + "年" for b, _y, _n in rows if b)))
    print("按年份：", dict(collections.Counter(y for _b, y, _n in rows)))
    names = [n for _b, _y, n in rows]
    print("重名：", [n for n, k in collections.Counter(names).items() if k > 1])

    # 协作网医院
    data, grid = load(raw / "sheet_12.json")
    print("\n=== %s ===" % data["name"])
    print("说明：", grid.get((0, 0)))
    rows = [(grid.get((r, 1)), grid.get((r, 2)), grid.get((r, 3))) for r in range(2, data["maxRow"]) if (r, 3) in grid]
    print("医院总数：", len(rows))
    print("按类型：", dict(collections.Counter(t for _p, t, _h in rows)))
    by_prov = collections.Counter(p for p, _t, _h in rows)
    print("省份数：", len(by_prov))
    print("按省份（降序）：", by_prov.most_common())
    leads = [(p, t, h) for p, t, h in rows if t != "成员医院"]
    print("牵头医院：", leads)

    # 患者社群名录
    data, grid = load(raw / "sheet_18.json")
    print("\n=== %s ===" % data["name"])
    for r in range(data["maxRow"]):
        for c in range(data["maxCol"]):
            if (r, c) in grid and isinstance(grid[(r, c)], str) and len(grid[(r, c)]) > 40 and c >= 4 and r < 8:
                print("注(%d,%s)：%s" % (r + 1, chr(65 + c), grid[(r, c)]))
    rows = [(grid.get((r, 1)), grid.get((r, 2)), grid.get((r, 3)), grid.get((r, 4))) for r in range(1, data["maxRow"]) if (r, 1) in grid]
    print("社群总数：", len(rows))
    print("民政注册状态：", dict(collections.Counter(str(x[2]) for x in rows)))
    kinds = collections.Counter()
    for _n, _d, _s, contact in rows:
        if contact is None:
            kinds["（空）"] += 1
        elif "公众号" in str(contact):
            kinds["公众号"] += 1
        else:
            kinds["其他：" + str(contact)[:12]] += 1
    print("联系入口类型：", kinds.most_common(20))
    print("其他联系入口示例：", sorted({str(x[3]) for x in rows if x[3] and "公众号" not in str(x[3])})[:20])
    multi = sum(1 for _n, d, _s, _c in rows if d and ("；" in str(d) or ";" in str(d)))
    print("服务多个病种的社群数：", multi)
    print("前 12 行：", rows[:12])


if __name__ == "__main__":
    main()
