"""把 data/raw 里的表格数据打印成易读的文本，供人工核对。

用法：python3 -I show_sheet.py <sheet_XX.json> [最大行数] [单元格最长字符]
"""
import json
import pathlib
import sys


def show(value, code):
    if code and isinstance(value, (int, float)) and "%" in code:
        return "%g%%" % (value * 100)
    return str(value)


def main():
    path = pathlib.Path(sys.argv[1])
    max_rows = int(sys.argv[2]) if len(sys.argv) > 2 else 10 ** 9
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 10 ** 9
    data = json.loads(path.read_text(encoding="utf-8"))
    cells = {(r, c): v for r, c, v, _t in data["cells"]}
    codes = {(r, c): f for r, c, f in data.get("formats", [])}
    rows, cols = data["maxRow"], data["maxCol"]
    print("## %s（id=%s，%d 行 × %d 列，%d 个非空单元格）" % (data["name"], data["id"], rows, cols, len(cells)))
    for r in range(min(rows, max_rows)):
        parts = []
        for c in range(cols):
            if (r, c) not in cells:
                continue
            text = show(cells[(r, c)], codes.get((r, c))).replace("\n", " ⏎ ")
            if len(text) > width:
                text = text[:width] + "…(%d字)" % len(text)
            parts.append("%s=%s" % (chr(65 + c) if c < 26 else "C%d" % c, text))
        if parts:
            print("%3d | %s" % (r + 1, " | ".join(parts)))


if __name__ == "__main__":
    main()
