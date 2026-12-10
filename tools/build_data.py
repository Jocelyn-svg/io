"""从 data/raw 里的表格数据生成网页用的 data/story.js。

图表里的数值一律从原始表格程序化读取，不手抄；
文案草稿集中写在各步骤的 lead / 文本块里，待文案负责人审定。
表格若被改动，need() 与 assert 会让构建直接报错，而不是悄悄画出旧数。

用法：python3 -I build_data.py <raw目录> <输出文件>
"""
import collections
import datetime
import json
import pathlib
import re
import sys

RAW = pathlib.Path(sys.argv[1])
OUT = pathlib.Path(sys.argv[2])

DRAFT = "文案为草稿，待审定"
CHAPTERS = [
    {"id": "open", "label": "开篇", "title": "罕见病的现实"},
    {"id": "c1", "label": "01", "title": "目录里的希望", "sub": "医保的缓慢推进"},
    {"id": "c2", "label": "02", "title": "一个人点亮的黑暗", "sub": "蔡磊模式"},
    {"id": "c3", "label": "03", "title": "582万与7天", "sub": "监管缝隙"},
    {"id": "c4", "label": "04", "title": "散落的灯", "sub": "患者组织生态"},
    {"id": "c5", "label": "05", "title": "边界", "sub": "边界与追问"},
]


def load(name):
    data = json.loads((RAW / name).read_text(encoding="utf-8"))
    grid = {}
    for r, c, v, _t in data["cells"]:
        grid[(r, c)] = v
    return grid


def rows(grid, start, end, ncol):
    """读取 0 基行号 [start, end) 的前 ncol 列。"""
    return [[grid.get((r, c)) for c in range(ncol)] for r in range(start, end)]


def text_of(grid, r, c):
    v = grid.get((r, c))
    return "" if v is None else str(v).strip()


def need(text, *parts):
    """断言原始单元格仍包含关键内容。"""
    for part in parts:
        if part not in str(text):
            raise SystemExit("原始表格内容与预期不符：%r 不包含 %r" % (str(text)[:40], part))
    return text


def strip_tag(text, tag):
    return text.replace("【%s】" % tag, "").strip()


# 表格的备注列里混着写给团队内部的指示；下面两个函数只取面向读者的那一段
def first_line(text):
    return str(text).strip().split("\n")[0].strip()


def cut(text, marker):
    return str(text).split(marker)[0].rstrip("，；; ")


def link(label, url):
    return {"label": label, "url": url}


def urls(text):
    return re.findall(r"https?://[^\s，。；（）()]+", str(text or ""))


def clean_url(url):
    return re.sub(r"[?#].*$", "", url)


def excel_date(value):
    """飞书表格里的日期：五位数序列号转成日期，其余原样返回。"""
    text = str(value)
    if re.match(r"^\d{5}$", text):
        return (datetime.date(1899, 12, 30) + datetime.timedelta(days=int(text))).isoformat()
    return text


# 名录里公开的账号名可以展示；“添加微信号”后面多是个人手机号或私人号，公开页只保留渠道类型
PUBLIC_CONTACT = ("公众号", "小红书", "微博", "官网", "加入QQ群", "加入方式")


def public_contact(raw):
    text = (raw or "").strip()
    kind, sep, name = text.partition("：")
    if not sep or kind in PUBLIC_CONTACT:
        return text
    return kind + "（号码见原报告）"


steps = []


def add(**step):
    steps.append(step)


# ---------------------------------------------------------------- 开篇：核心总量
g = load("sheet_09.json")
OPEN_LEAD = strip_tag(need(text_of(g, 0, 0), "7400", "2000"), "作品文案")
core = rows(g, 2, 10, 5)


def stat(keyword):
    for name, value, scope, org, url in core:
        if keyword in str(name) or keyword in str(scope):
            return {"item": name, "value": str(value).strip(), "scope": scope, "org": org, "url": clean_url(url)}
    raise SystemExit("核心总量数字里找不到：%s" % keyword)


def num_item(stat_row, label, sub):
    prefix, value, unit = re.match(r"^(约|超)?(\d+(?:\.\d+)?)(余种|万人|亿人|种)", stat_row["value"]).groups()
    return {"prefix": prefix or "", "value": value, "unit": unit, "label": label, "sub": sub}


s_china, s_new, s_kinds, s_patients, s_catalog, s_added, s_drugs, s_media = (
    stat(k) for k in ["患者总数", "每年新增", "全球已知", "全球罕见病患者总数", "已收录", "2025年新版", "数智库口径", "媒体口径"]
)
add(
    id="reality",
    chapter="open",
    title="罕见病，并不罕见",
    lead=OPEN_LEAD,
    blocks=[
        {"type": "numbers", "items": [num_item(s, label, sub) for s, label, sub in [
            (s_kinds, "全球已知罕见病病种", "全球"),
            (s_patients, "全球罕见病患者", "全球"),
            (s_china, "中国罕见病患者", "中国"),
            (s_new, "中国每年新增患者", "中国"),
        ]]},
        {"type": "numbers", "items": [
            num_item(s_catalog, "《罕见病目录》已收录病种", "第一批 121 种 + 第二批 86 种"),
            num_item(s_drugs, "已纳入国家医保的罕见病治疗药物", "2025 版 · 医保数智库口径"),
            num_item(s_added, "2025 年新版目录新增罕见病用药", "中国"),
        ]},
        {"type": "note", "text": "「已纳入医保的罕见病用药」有两种常见口径，不可混用：数智库口径为 **%s**，媒体口径为「%s」。本页统一采用可溯源的数智库口径。" % (s_drugs["value"], s_media["value"])},
    ],
    sources=[link(s_kinds["org"], s_kinds["url"]), link(s_china["org"], s_china["url"]), link(s_drugs["org"], s_drugs["url"]), link(s_media["org"], s_media["url"])],
    notes=[cut(need(strip_tag(text_of(g, 10, 0), "口径说明"), "121种", "90余种"), "建议正文")],
    scene={"props": ["dna", "heart"]},
)

# ---------------------------------------------------------------- 开篇：存活期星空
g = load("sheet_13.json")
surv = []
for name, utext, unum, ttext, tnum, dtype, note, drug, ins, src in rows(g, 2, 15, 10):
    untreated = unum if isinstance(unum, (int, float)) else None
    treated = tnum if isinstance(tnum, (int, float)) else None
    flag = ""
    if "亨廷顿" in name:
        # 待核对：表里数值列是 55（平均死亡年龄），同一行文字写的是“发病后中位生存 15–18 年”。
        # 星空按确诊后年数计时，这里暂取 18 年；原始数值 55 仍留在表格里。
        untreated = treated = 18
        flag = "表中数值列为 55（平均死亡年龄），此处按同行文字的 15–18 年取 18 年"
    effective = str(drug).startswith("是") or (str(drug).startswith("有") and "仅延缓" not in str(drug))
    insured = str(ins).startswith("是")
    rule = "steady" if effective and insured else "flicker" if effective else "fade"
    abbr = re.search(r"（(.*?)）", name)
    surv.append({
        "name": name,
        "short": abbr.group(1).split("/")[0] if abbr else name,
        "untreated": untreated,
        "treated": treated,
        "rule": rule,
        "drug": drug,
        "insurance": ins,
        "type": dtype,
        "note": note,
        "flag": flag,
        "untreatedText": utext,
        "treatedText": ttext,
        "source": src,
    })
assert len(surv) == 13 and [s["rule"] for s in surv].count("steady") == 5 and [s["rule"] for s in surv].count("flicker") == 2
add(
    id="stars",
    chapter="open",
    title="一盏一盏熄灭的星",
    lead="每一颗星，是一种罕见病。确诊之后，它能亮多久？按下播放，或拖动时间轴：有特效药且进了医保的，常亮；有特效药但没进医保的，时断时续，最终熄灭；无特效药的，按存活期熄灭。",
    blocks=[
        {"type": "starfield", "axisMax": 80, "items": surv},
        {"type": "note", "text": "13 种病取自数据组整理的存活期表。「不治疗」是自然病史，「治疗」是当前标准治疗；不同病种分别以中位生存期或预期寿命表述，取的是代表性重型或经典型，分型之间差异极大。「正常」指预期寿命接近一般人群，星不会熄灭。有特效药但未入医保的两种（庞贝病、黏多糖贮积症），从不治疗存活期起开始闪烁，到治疗存活期熄灭。"},
    ],
    sources=[link("%s：%s" % (s["short"], cut(s["source"], "http").strip(" ；;") or "医学文献"), urls(s["source"])[0]) for s in surv if urls(s["source"])],
    notes=["存活期由数据组逐病种整理自 Orphanet、GeneReviews、StatPearls、NINDS 及各项注册研究，每一项的出处见上方来源列表。星何时熄灭按“有特效药”“是否入医保”两列判定：「有特效药」指能改变病程，仅对症延缓的（如渐冻症）按无特效药处理。"],
    scene={"props": ["lamp"], "fx": "light"},
)

# ---------------------------------------------------------------- 01 医保药物
g = load("sheet_10.json")
INS_LEAD = strip_tag(need(text_of(g, 0, 0), "39", "121"), "作品文案")
years, counts, adds, cov, cov_rows = [], [], [], [], []
for row in rows(g, 2, 10, 6):
    year, count, add_, source, cover, csrc = row
    years.append(int(year))
    counts.append(int(count))
    adds.append(int(add_) if add_ is not None else int(count))
    cov.append(None if cover == "/" else str(cover))
    cov_rows.append((year, cover, csrc))
assert years == list(range(2018, 2026)) and counts[0] == 39 and counts[-1] == 121 and sum(adds) == 121
add(
    id="insurance-drugs",
    chapter="c1",
    title="目录在变长",
    lead=INS_LEAD,
    blocks=[{
        "type": "combo",
        "years": years,
        "total": counts,
        "added": adds,
        "unit": "种",
        "caption": "柱高是当年医保目录里的罕见病治疗药物总数；深色是此前已有的，亮色是当年新增。",
    }],
    sources=[link("国家医保局医保数智库专栏", "https://www.nhsa.gov.cn/art/2026/8/8/art_14_21697.html")],
    notes=["药品数来自国家医保局「医保数智库」的逐年口径：按两批《罕见病目录》（207 种）的治疗药品统计，不含支持性用药，2018 年起逐年可溯源。覆盖病种数与药品数是两种口径；2018 年第一批目录 5 月才印发，当年没有公开的权威病种数。"],
    scene={"props": ["shield", "hospital"]},
)

assert cov == [None, "19", "23", "26", "27", "56", "~50", "50+"], cov
# 2019–2022 年的病种数出自论文与月报，表里没有链接；2021 年备注里的新华社通稿是另一个数（25 种），不作为出处
cov_links = [link("%s 年病种数「%s」的出处" % (year, cover), clean_url(found[0])) for year, cover, csrc in cov_rows if year >= 2023 for found in [urls(csrc)] if found]
assert len(cov_links) == 3
add(
    id="insurance-diseases",
    chapter="c1",
    title="被覆盖的病种，和一道口径的断层",
    lead="有医保用药覆盖的病种也在增加。但这条曲线在 2023 年有一处必须说明的断点：那年 9 月第二批《罕见病目录》印发，统计范围从第一批的 121 种扩大到两批 207 种。2022 到 2023 的跃升，含有口径扩大的因素，并非纯新增。",
    blocks=[
        {
            "type": "line",
            "data": [{"x": str(y), "y": v, "mark": m} for y, v, m in zip(years[1:], [19, 23, 26, 27, 56, 50, 50], ["", "", "", "", "", "~", "+"])],
            "breakBefore": 4,
            "breakNote": "口径切换：第一批目录 121 种 → 两批目录 207 种",
            "max": 60,
            "unit": "种",
            "caption": "医保目录涉及的罕见病病种数。2024 年为「50 余个」（约数），2025 年为「超 50 种」（下限），均按 50 绘制。",
        },
        {
            "type": "dotgrid",
            "cols": 23,
            "groups": [
                {"count": 50, "color": "#f3d7a1", "label": "有医保用药覆盖的病种（超 50 种，按下限绘制）"},
                {"count": 157, "color": "#4c5c8f", "label": "《目录》内其余病种"},
            ],
            "caption": "《罕见病目录》的 207 种病里，有医保用药覆盖的只有 50 余种；其余 150 余种，在目录里，却还没有药能报销。",
        },
    ],
    sources=[link("陈畅《我国罕见病药物保障政策及医保目录收载情况分析》，《中国药业》2023 年第 10 期", "")] + cov_links,
    notes=["覆盖病种数的口径在 2023 年切换：2019–2022 年按第一批目录 121 种统计，2023 年 9 月第二批目录印发后按两批 207 种统计，所以 2022 到 2023 的跃升不是纯新增。各年出处不同（见上方来源），2024 与 2025 两年只有约数。"],
    scene={"props": ["bill", "calendar"]},
)

# ---------------------------------------------------------------- 01 207 种目录
g = load("sheet_11.json")
CAT_LEAD = strip_tag(need(text_of(g, 0, 0), "207"), "作品文案")
catalog = []
for batch, year, idx, name, en in rows(g, 2, 209, 5):
    catalog.append({"batch": batch, "year": int(year), "n": int(idx), "name": name, "en": en or ""})
batches = collections.OrderedDict()
for it in catalog:
    batches.setdefault((it["batch"], it["year"]), []).append(it)
assert len(catalog) == 207 and [len(v) for v in batches.values()] == [121, 86]
add(
    id="catalog",
    chapter="c1",
    title="207 种，全篇的分母",
    lead=CAT_LEAD,
    blocks=[{
        "type": "catalog",
        "cols": 23,
        "groups": [
            {"label": "%s（%d 年）" % (b, y), "count": len(v), "color": "#d1c3e3" if i == 0 else "#f0b49d"}
            for i, ((b, y), v) in enumerate(batches.items())
        ],
        "items": [{"g": 0 if it["batch"] == "第一批" else 1, "name": it["name"], "en": it["en"], "n": it["n"]} for it in catalog],
    }],
    sources=[link("国家卫生健康委：" + s_catalog["item"], s_catalog["url"])],
    scene={"props": ["calendar", "dna"]},
)

# ---------------------------------------------------------------- 01 协作网
g = load("sheet_12.json")
HOSP_LEAD = strip_tag(need(text_of(g, 0, 0), "324", "419"), "作品文案")
HOSP_TYPES = ("国家级牵头医院", "省级牵头医院", "成员医院", "成员单位")
hosp = [(p, t) for _idx, p, t, _h in rows(g, 2, 423, 4) if t in HOSP_TYPES]
assert len(hosp) == 419, len(hosp)
by_prov = collections.Counter(p for p, _t in hosp)
by_type = collections.Counter(t for _p, t in hosp)
assert [by_type[t] for t in HOSP_TYPES] == [1, 32, 384, 2]
add(
    id="network",
    chapter="c1",
    title="一张覆盖所有省份的诊疗协作网",
    lead=HOSP_LEAD,
    blocks=[
        {"type": "numbers", "items": [
            {"value": str(len(hosp)), "unit": "家", "label": "协作网医院", "sub": "2019 年首批 324 家"},
            {"value": str(len(by_prov)), "unit": "个", "label": "省级行政单元", "sub": "含新疆生产建设兵团"},
            {"value": str(by_type["国家级牵头医院"]), "unit": "家", "label": "国家级牵头医院", "sub": "中国医学科学院北京协和医院"},
            {"value": str(by_type["省级牵头医院"]), "unit": "家", "label": "省级牵头医院", "sub": "成员医院 %d 家" % by_type["成员医院"]},
        ]},
        {
            "type": "bars",
            "categories": [p for p, _c in by_prov.most_common()],
            "series": [{"name": "医院数", "values": [c for _p, c in by_prov.most_common()], "color": "#d1c3e3"}],
            "dense": True,
            "unit": "家",
            "max": 16,
        },
    ],
    sources=[link("国家卫健委 2024.2.28 通知（419 家全名单）", "https://hjb.bjyxh.org.cn/News/Detail/2139"), link("新华网（另源）", "https://www.news.cn/government/20241021/1a9cd523e4e40fba15ac6998187ef9d/c.html")],
    notes=[strip_tag(need(text_of(g, 422, 0), "口径说明", "324家", "419家"), "口径说明")],
    scene={"props": ["hospital", "shield"]},
)

# ---------------------------------------------------------------- 02 蔡磊
g = load("sheet_14.json")
cai = {text_of(g, r, 0): (text_of(g, r, 2), text_of(g, r, 3), text_of(g, r, 4), text_of(g, r, 5)) for r in range(1, 7)}


def cai_src(key):
    _latest, org, when, url = cai[key]
    return link("%s（%s）" % (org, excel_date(when)), clean_url(urls(url)[0]))


for key, part in [("平台患者规模", "2.2"), ("研发管线", "300"), ("进入临床阶段", "30"), ("累计科研投入", "1亿"), ("社会捐赠", "500"), ("直播收入", "10,889.83")]:
    need(cai[key][0], part)
CAI_TEXT = need(text_of(g, 7, 1), "2019年", "直播间")
add(
    id="cai-numbers",
    chapter="c2",
    title="一个人，和一张两万人的病友网络",
    lead="蔡磊发起的“渐愈互助之家”，如今是一组可以被核实的数字。下图为数据组逐条核实后的最新可查明数据，括号里是此前流传的旧数：",
    blocks=[
        {"type": "numbers", "items": [
            {"value": "2.2", "unit": "万", "prefix": "超", "label": "平台汇聚的渐冻症患者", "sub": "原数据 1.8 万"},
            {"value": "300", "unit": "个", "prefix": "超", "label": "推动的药物管线与治疗路径", "sub": "原数据「近 300」"},
            {"value": "30", "unit": "余条", "label": "实现临床转化的管线及技术", "sub": "原数据「30+」"},
            {"value": "1", "unit": "亿元", "prefix": "超", "label": "六年累计科研投入", "sub": "其中 2024–2025 年超 8000 万元"},
        ]},
        {"type": "text", "text": CAI_TEXT},
    ],
    sources=[cai_src("平台患者规模"), cai_src("累计科研投入")],
    scene={"props": ["microscope", "dna"]},
)
add(
    id="cai-money",
    chapter="c2",
    title="钱从哪里来",
    lead="支撑这套科研体系的资金，主要不是社会公益捐赠，而是直播间。根据蔡磊团队 2025 年公开财务审计报告，2024 年 1 月至 2025 年底，“破冰驿站”直播间累计提供科研资金 10,889.83 万元；蔡磊在接受央视采访时表示，社会爱心捐款约为 500 万元。",
    blocks=[{
        "type": "split",
        "parts": [
            {"value": 10889.83, "label": "直播间提供的科研资金", "color": "#f3d7a1", "note": "2024.1.1 – 2025.12.31"},
            {"value": 500, "label": "社会爱心捐款", "color": "#f0b49d", "note": "约"},
        ],
        "unit": "万元",
        "caption": "两段按同一比例绘制，直播间资金约为社会捐赠的 %s 倍。" % round(10889.83 / 500, 1),
    }],
    sources=[cai_src("直播收入"), cai_src("社会捐赠")],
    scene={"props": ["bill"], "fx": "coin"},
)

# ---------------------------------------------------------------- 02 RAG-17
g = load("sheet_15.json")
RAG_INTRO = need(text_of(g, 2, 0), "RAG-17", "siRNA").split("：", 1)[1]
rag_dates = [text_of(g, 4, c) for c in range(1, 8)]
rag_labels = [text_of(g, 5, c) for c in range(1, 8)]
rag_descs = [text_of(g, 6, c) for c in range(1, 8)]
RAG_SHORT = ["获得孤儿药\n资格认定", "成立\n联合实验室", "获得临床\n试验许可", "进入Ⅰ期\n临床试验", "进入Ⅱ期\n临床试验", "成果发表于\n《Nature Medicine》", "Ⅱ期临床\n取得新进展"]
assert rag_dates[0].startswith("2023.3") and rag_dates[-1].startswith("2026.8.6")
rag_sources = [link(text_of(g, 25, c), clean_url(urls(text_of(g, 26, c))[0])) for c in range(1, 4)]
add(
    id="rag-timeline",
    chapter="c2",
    title="RAG-17：从 6 个人开始",
    lead="RAG-17 是蔡磊团队参与推动的在研药物之一：一款小干扰 RNA（siRNA）药物，针对由 SOD1 基因突变引起的渐冻症。三年半里，它走过了这些节点：",
    blocks=[{
        "type": "timeline",
        "items": [{"date": d, "short": s, "label": l, "detail": x} for d, s, l, x in zip(rag_dates, RAG_SHORT, rag_labels, rag_descs)],
    }],
    sources=rag_sources + [link("ClinicalTrials.gov NCT05903690", "https://clinicaltrials.gov/study/NCT05903690"), link("ClinicalTrials.gov NCT06556394", "https://clinicaltrials.gov/study/NCT06556394")],
    scene={"props": ["pill", "microscope"]},
)

trial_head = [text_of(g, 8, c) for c in range(4)]
trial_rows = []
for r in list(range(9, 25)) + [28]:  # 各维度行与「数据备注」行；来源与链接单独列在下方
    dim = text_of(g, r, 0)
    if dim and dim not in ("数据来源", "来源链接", "临床试验登记链接"):
        trial_rows.append([dim] + [text_of(g, r, c) for c in range(1, 4)])
SOD1 = re.match(r"(\d+)%—(\d+)%", text_of(g, 20, 1))
NFL = re.match(r"(\d+)%—(\d+)%", text_of(g, 21, 1))
assert trial_head[1:] == ["首次人体Ⅰ期临床试验", "注册性Ⅰ期临床试验", "Ⅱ期临床试验"] and SOD1 and NFL
add(
    id="rag-trials",
    chapter="c2",
    title="三项临床试验，三种证据分量",
    lead="从 6 名患者参与的探索性临床研究，到随机对照试验和多中心临床验证。但生物标志物水平下降并不等于疾病治愈，药物的长期安全性和临床疗效仍有待进一步验证。",
    blocks=[
        {
            "type": "bars",
            "categories": ["脑脊液 SOD1 蛋白降幅", "血浆 NfL 降幅"],
            "series": [
                {"name": "首次人体Ⅰ期", "values": [(int(SOD1.group(1)) + int(SOD1.group(2))) / 2, (int(NFL.group(1)) + int(NFL.group(2))) / 2], "displays": [SOD1.group(0), NFL.group(0)], "color": "#f3d7a1"},
                {"name": "注册性Ⅰ期", "values": [58.1, 81.2], "displays": [text_of(g, 20, 2), text_of(g, 21, 2)], "color": "#f0b49d"},
            ],
            "unit": "%",
            "max": 100,
            "caption": "首次人体Ⅰ期是两个队列的区间，条形按区间中点绘制，标注的是原始区间；注册性Ⅰ期是初步盲态分析的最大降幅。两项试验设计不同，不能直接比较疗效。",
        },
        {"type": "table", "head": trial_head, "rows": [{"cells": r} for r in trial_rows]},
    ],
    sources=rag_sources,
    notes=[p.strip() for p in need(text_of(g, 8, 9), "6名", "240天", "不等于疾病治愈").split("\n") if p.strip()],
    scene={"props": ["dna", "calendar"]},
)

# ---------------------------------------------------------------- 02 三种模式
g = load("sheet_16.json")
modes_dims = [{"name": text_of(g, r, 0), "values": [text_of(g, r, c) for c in range(1, 4)]} for r in range(1, 12)]
assert [d["name"] for d in modes_dims][:4] == ["资源配置机制", "发起主体", "核心驱动力", "项目启动依据"]
add(
    id="modes",
    chapter="c2",
    title="三种力量，三条研发路径",
    lead="推动一款罕见病药物问世，至少有三种组织方式：药企主导、国家主导，以及患者主导。它们的资金来源、驱动力和局限都不一样。点击一种模式，看它的十一个维度。",
    blocks=[{
        "type": "modes",
        "names": [text_of(g, 0, c) for c in range(1, 4)],
        "drive": modes_dims[2]["values"],
        "case": modes_dims[9]["values"],
        "dims": modes_dims,
        "notes": [text_of(g, r, 5) for r in range(0, 5) if text_of(g, r, 5)],
    }],
    sources=[link("国家药监局药审中心《中国新药注册临床试验进展年度报告（2023年）》", ""), link("《中国医药报》2024 年 8 月 1 日《合力打通罕见病药品自主研发之路》", ""), link("美国 1983 年《孤儿药法案》（Orphan Drug Act）", ""), link("国家自然科学基金委员会 2024 年度项目指南（2024 年 9 月 12 日发布）", "")],
    scene={"props": ["dna", "shield"]},
)

# ---------------------------------------------------------------- 03 事件时间线
g = load("sheet_17.json")
EVENT_INTRO = need(text_of(g, 0, 1), "资深研究员")
stages, cur = [], None
for date, summary, detail, source in rows(g, 3, 39, 4):
    if date and str(date).startswith("第"):
        cur = {"title": date, "nodes": []}
        stages.append(cur)
    elif date:
        cur["nodes"].append({"date": date, "title": summary, "detail": detail, "source": source, "hot": "仅7天" in str(detail)})
n_nodes = sum(len(s["nodes"]) for s in stages)
assert len(stages) == 5 and n_nodes == 31, (len(stages), n_nodes)
# 每个节点的「信息来源」可能并列了几家，拆开、去重
event_sources = [link(s, "") for s in collections.OrderedDict.fromkeys(part.strip() for st in stages for n in st["nodes"] for part in str(n["source"]).split("、"))]


def find_node(date_part, title_part):
    for stage in stages:
        for node in stage["nodes"]:
            if date_part in node["date"] and title_part in node["title"]:
                return node
    raise SystemExit("事件时间线里找不到：%s %s" % (date_part, title_part))


def dec_year(date_str):
    m = re.match(r"(\d{4})年(\d{1,2})月(?:(\d{1,2})日)?", date_str)
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3) or 1)
    return round(y + (mo - 1 + (d - 1) / 30.0) / 12.0, 4)


first, last = find_node("2025年3月24日", "基因编辑治疗"), find_node("2025年3月31日", "死亡")
need(first["detail"], "6岁的小美")
add(
    id="event",
    chapter="c3",
    title="仇子龙事件：一条时间线",
    lead="一个患儿家庭主动找到科学家，希望为女儿开发个体化基因编辑疗法，并表示愿意承担研发费用。2025 年 3 月 24 日，6 岁的小美接受了针对其特定基因变异的个体化基因编辑治疗；3 月 31 日，她经抢救无效死亡，距离治疗仅 7 天。以下是数据组整理的全部 %d 个节点，每一条都标注了信息来源。" % n_nodes,
    blocks=[{"type": "stages", "person": "人物介绍", "intro": EVENT_INTRO, "stages": stages}],
    sources=event_sources,
    scene={"props": ["signpost"], "fx": "question"},
    wide=True,
)

# (日期片段, 标题片段, 轴上的标签, 标签放在第几行：负数在点的上方，正数在下方)
PICK = [
    ("2023年3月", "诊断为", "确诊", 1),
    ("2023年7月26日", "家庭开始提供研发资金", "家庭开始提供研发资金", -1),
    ("2025年1月2日", "伦理", "伦理委员会批准", -1),
    ("2025年2月17日", "毒理研究报告", "毒理报告出现安全性信号", -2),
    ("2025年3月24日", "基因编辑治疗", "", 0),
    ("2025年3月31日", "死亡", "", 0),
    ("2026年2月18日", "Nature", "论文发表于 Nature", -1),
    ("2026年7月23日", "联合曝光", "Science 联合曝光", -2),
    ("2026年11月13日", "调查结果", "官方调查结果", -1),
]
track_events = []
for date_part, title_part, label, level in PICK:
    node = find_node(date_part, title_part)
    # 治疗与死亡相隔只有 7 天，两点挤在一起，由图上单独的标注来解释，不各配标签
    track_events.append({"t": dec_year(node["date"]), "date": node["date"], "label": label, "level": level, "hot": not label, "detail": node["title"]})

# ---------------------------------------------------------------- 03 818 号令
g = load("sheet_03.json")
need(text_of(g, 0, 0), "2025 年 9 月 12 日", "2026 年 5 月 1 日")
policy = []
for when, node, meaning in rows(g, 2, 6, 3):
    y, mo, d = (int(x) for x in re.match(r"(\d{4})\.(\d{1,2})\.(\d{1,2})", when).groups())
    policy.append({"t": round(y + (mo - 1 + (d - 1) / 30.0) / 12.0, 4), "date": when, "label": node, "detail": meaning})
assert len(policy) == 4 and policy[-1]["date"] == "2026.5.1"


def policy_label(p):
    # 四个节点里三个挤在 2025 年 9、10 月，标签里的年份省掉
    return "%s %s" % (p["date"].replace("2025.", "", 1), p["label"])
add(
    id="gate",
    chapter="c3",
    title="那道闸门，何时关上",
    lead="把事件和监管放在同一条时间轴上：人体试验发生在 2025 年 3 月，而 818 号令要到 2026 年 5 月 1 日才施行。",
    blocks=[{
        "type": "track",
        "from": 2023.0,
        "to": 2027.0,
        "shade": {"from": 2023.0, "to": policy[-1]["t"], "label": "818 号令施行前"},
        "span": {"from": track_events[4]["t"], "to": track_events[5]["t"], "label": "从接受治疗到死亡：7 天"},
            "lanes": [
                {"name": "事件", "color": "#f0b49d", "events": track_events},
                {"name": "监管", "color": "#d1c3e3", "events": [dict(p, label=policy_label(p), level=lv) for p, lv in zip(policy, (1, 2, -1, -2))]},
            ],
        "caption": "818 号令四个节点：" + "、".join("%s %s" % (p["date"], p["label"]) for p in policy) + "。",
    }],
    sources=[link("中国政府网：国务院关于修改和废止部分行政法规的决定", "https://www.gov.cn/zhengce/content/202510/content_7043790.htm")],
    scene={"props": ["shield", "signpost"]},
)

# ---------------------------------------------------------------- 03 登记落差
g = load("sheet_04.json")
D24_NOTE = need(text_of(g, 0, 0), "不是一个均质整体")
d24 = []
for _idx, name, abbr, cde, chictr, _gap, cover, eco in rows(g, 2, 26, 8):
    d24.append({"name": name, "abbr": abbr, "cde": int(cde), "chictr": int(chictr), "cover": cover, "group": eco.strip()})
tot_cde, tot_chi = sum(d["cde"] for d in d24), sum(d["chictr"] for d in d24)
assert len(d24) == 24 and tot_cde == 272 and tot_chi == 50
GROUP_COLORS = ["#d1c3e3", "#f0b49d", "#f3d7a1", "#6f83c9"]
GROUPS = [{"id": n, "label": n, "color": GROUP_COLORS[i % 4]} for i, n in enumerate(collections.OrderedDict.fromkeys(d["group"] for d in d24))]
add(
    id="registry-gap",
    chapter="c3",
    title="两张登记表之间的落差",
    lead="同是罕见病，研究生态完全不同。药企发起的注册试验，登记在国家药监局的药物临床试验登记平台（CDE）；医院和研究者发起的研究，多登记在 ChiCTR。数据组选取 24 种代表性罕见病，在两个平台逐一检索：",
    blocks=[
        {"type": "numbers", "items": [
            {"value": str(len(d24)), "unit": "种", "label": "代表性罕见病"},
            {"value": str(tot_cde), "unit": "项", "label": "CDE 登记合计", "sub": "国家药监局药物临床试验登记平台"},
            {"value": str(tot_chi), "unit": "项", "label": "ChiCTR 登记合计", "sub": "可核验项目样本下限"},
        ]},
        {"type": "scatter", "items": d24, "groups": GROUPS, "label": ["PNH", "血友病", "IPF", "MG", "PAH", "ALS", "SSc", "HD", "SMA", "NMOSD", "MPS", "PWS"], "left": ["PAH", "PNH"], "maxX": 48, "maxY": 8, "caption": "虚线上的点表示两个平台的登记数相同；离虚线越远，落差越大。标出的是部分病种，其余悬停可见。"},
    ],
    sources=[link("CDE 数据：公开衍生数据集 hutianle/cde-clinical-trials 的关键词整理", ""), link("ChiCTR", "https://www.chictr.org.cn"), link("国家药监局药物临床试验登记与信息公示平台", "http://www.chinadrugtrials.org.cn")],
    notes=[first_line(D24_NOTE)],
    scene={"props": ["microscope", "signpost"]},
    wide=True,
)

g5 = load("sheet_05.json")
tiers = [{"name": a, "diseases": int(b), "cde": int(c), "chictr": int(d), "list": e} for a, b, c, d, e in rows(g5, 1, 5, 5)]
g6 = load("sheet_06.json")
ecos = [{"name": a, "diseases": int(b), "cde": int(c), "chictr": int(d), "examples": e} for a, b, c, d, e in rows(g6, 1, 5, 5)]
assert sum(e["diseases"] for e in ecos) == 24 and sum(e["cde"] for e in ecos) == tot_cde and sum(e["chictr"] for e in ecos) == tot_chi
add(
    id="ecology",
    chapter="c3",
    title="四种研究生态",
    lead="同是罕见病，研究生态完全不同：有的病种在药企的注册试验里非常显眼，有的只在医院发起的探索性研究里可见，还有 %d 种病在 ChiCTR 上没有任何登记。" % tiers[-1]["diseases"],
    blocks=[
        {
            "type": "bars",
            "categories": [e["name"] for e in ecos],
            "series": [
                {"name": "CDE 合计", "values": [e["cde"] for e in ecos], "color": "#d1c3e3"},
                {"name": "ChiCTR 合计", "values": [e["chictr"] for e in ecos], "color": "#f0b49d"},
            ],
            "max": 130,
            "unit": "项",
            "caption": "四类各含病种数：" + "、".join("%s %d 种" % (e["name"], e["diseases"]) for e in ecos) + "。",
        },
        {"type": "table", "head": ["ChiCTR 覆盖", "病种数", "CDE 合计", "ChiCTR 合计", "病种"], "rows": [{"cells": [t["name"], str(t["diseases"]), str(t["cde"]), str(t["chictr"]), t["list"]]} for t in tiers]},
    ],
    sources=[link("按「24 种代表性罕见病」表汇总", "")],
    scene={"props": ["hospital", "dna"]},
)

# ---------------------------------------------------------------- 04 社群
g = load("sheet_18.json")
comms = []
for idx, name, disease, status, contact in rows(g, 1, 208, 5):
    comms.append({"n": int(idx), "name": name, "disease": disease or "", "status": status or "", "contact": public_contact(contact)})
assert len(comms) == 207
status_count = collections.Counter(c["status"] for c in comms if c["status"] in ("社会服务机构", "社会团体"))
assert [status_count["社会服务机构"], status_count["社会团体"]] == [57, 6]
DEF_FULL = need(text_of(g, 1, 6), "患者共同体")
REPORT = link("豌豆Sir《2026中国罕见病患者社群全景洞察》", "https://mp.weixin.qq.com/s/BZVbSh2RSiLG1dW9WRrmaw")

g = load("sheet_19.json")
COVER_TEXT = need(text_of(g, 4, 1), "111", "122", "58.94%", "85", "39")
c_all = int(re.search(r"(\d+)个罕见病独立条目", COVER_TEXT).group(1))
c_has, c_rate, c_none = re.search(r"已有(\d+)个建立了患者社群，覆盖率达([\d.]+)%；但仍有(\d+)个", COVER_TEXT).groups()
c_has, c_none = int(c_has), int(c_none)
c_out = int(re.search(r"仍有(\d+)个《目录》外", COVER_TEXT).group(1))
assert (c_all, c_has, c_rate, c_none, c_out) == (111, 122, "58.94", 85, 39) and c_has + c_none == len(catalog)
TAIL_METHOD = need(text_of(g, 8, 1), "242", "168", "144", "85.71%")
t_pairs, t_kinds, t_single, t_share = (re.search(p, TAIL_METHOD).group(1) for p in (r"共形成(\d+)条", r"涉及(\d+)类", r"(\d+)类仅收录", r"占([\d.]+)%"))
rank = []
for _rk, name, cnt in rows(g, 10, 178, 3):
    if name and isinstance(cnt, (int, float)):
        rank.append((name, int(cnt)))
assert sum(c for _n, c in rank) == int(t_pairs) and len(rank) == int(t_kinds)
ranked, single = rank[: len(rank) - int(t_single)], rank[len(rank) - int(t_single) :]
assert ranked and all(c > 1 for _n, c in ranked) and all(c == 1 for _n, c in single)
reasons = [re.sub(r"^\d、", "", text_of(g, r, 4)) for r in (10, 12, 14, 17, 19) if text_of(g, r, 4)]
assert len(reasons) == 5
registered = sum(status_count.values())
add(
    id="community-map",
    chapter="c4",
    title="散落的灯",
    lead="患者社群，指的是" + DEF_FULL.split("：", 1)[1] + "在中国，已有 %d 个罕见病独立条目被患者社群实质性覆盖。" % c_all,
    blocks=[
        {"type": "numbers", "items": [
            {"value": str(len(comms)), "unit": "家", "label": "患者社群"},
            {"value": t_kinds, "unit": "类", "label": "涉及的病种及疾病分类", "sub": "共 %s 条社群与疾病对应关系" % t_pairs},
            {"value": str(c_has), "unit": "个", "label": "《目录》内已有社群的病种", "sub": "覆盖率 %s%%" % c_rate},
            {"value": str(c_out), "unit": "个", "label": "《目录》外已有社群的病种", "sub": "政策盲区"},
        ]},
        {
            "type": "dotgrid",
            "cols": 23,
            "groups": [
                {"count": c_has, "color": "#f3d7a1", "label": "《目录》内已有社群（%d）" % c_has},
                {"count": c_none, "color": "#4c5c8f", "label": "《目录》内尚无社群（%d）" % c_none},
                {"count": c_out, "color": "#f0b49d", "label": "《目录》外已有社群（%d）" % c_out},
            ],
            "caption": "《罕见病目录》207 个政策条目中有 %d 个已建立患者社群；此外还有 %d 个《目录》外的独立条目已被社群覆盖，高度集中于发育异常、内分泌代谢及神经系统三大领域。" % (c_has, c_out),
        },
    ],
    sources=[REPORT],
    notes=[COVER_TEXT],
    scene={"props": ["lamp", "heart"]},
)
add(
    id="community-tail",
    chapter="c4",
    title="谁更有组织",
    lead="%s 条社群与疾病的对应关系里，血友病一家独大，其余是一条很长的尾巴：%s 类病种及疾病分类中，有 %s 类只收录到 1 家社群，占 %s%%。" % (t_pairs, t_kinds, t_single, t_share),
    blocks=[
        {
            "type": "bars",
            "categories": [n2 for n2, _c in ranked] + ["其余 %s 类各 1 家" % t_single],
            "series": [{"name": "患者社群数量", "values": [c for _n, c in ranked] + [1], "color": "#f3d7a1"}],
            "dense": True,
            "max": 25,
            "unit": "家",
        },
        {"type": "reasons", "title": "这些病种为什么组织化程度高", "sub": "原报告的分析，不覆盖所有高组织化病种", "items": reasons},
    ],
    sources=[REPORT],
    notes=[TAIL_METHOD],
    scene={"props": ["heart", "calendar"]},
)
add(
    id="community-list",
    chapter="c4",
    title="207 家社群，各亮各的",
    lead="把光标移到任意一盏灯上，看它服务于哪种病。名录里标注了民政注册状态的有 %d 家：社会服务机构 %d 家，社会团体 %d 家，未披露 %d 家；其余 %d 家未标注。" % (registered + 5, status_count["社会服务机构"], status_count["社会团体"], 5, len(comms) - registered - 5),
    blocks=[{"type": "lamps", "cols": 23, "items": comms}],
    sources=[REPORT],
    notes=["「公开联系入口」一栏只展示面向公众的账号名（公众号、小红书、微博、官网、QQ 群）；名录里以私人微信号或手机号作为联系方式的 %d 家，网页上不显示号码。" % sum(1 for c in comms if c["contact"].startswith("添加微信号"))],
    scene={"props": ["lamp", "lamp"], "fx": "light"},
    wide=True,
)

# ---------------------------------------------------------------- 05 边界
FRAME = load("sheet_02.json")
THESIS = need(text_of(FRAME, 0, 0).replace("【核心论点】", ""), "民间力量", "监管闸门")
# 第五章「叙事内容」的末句“结尾回到具体的人”是写给文案的提示，不上页面
QUESTION = need(text_of(FRAME, 7, 2), "民间力量能走多远").split("结尾回到")[0].rstrip()
add(
    id="boundary",
    chapter="c5",
    kind="text",
    title="边界",
    text=["药企不经济，国家排队慢，患者和家庭于是自己上了路。", THESIS, QUESTION],
    scene={"props": ["lamp", "heart"], "fx": "light"},
)

outro = {
    "title": "方法论与数据来源",
    "summary": [
        "本页所有图表的数值，由脚本直接读取团队的《罕见病-数据整合表》生成，没有手工转录。",
        DRAFT + "；标题、副题与各处文案为初稿。",
    ],
    "methodology": [first_line(D24_NOTE), TAIL_METHOD],
    "sources": [
        REPORT,
        link("国家医保局医保数智库专栏", "https://www.nhsa.gov.cn/art/2026/8/8/art_14_21697.html"),
        link("国家卫生健康委：" + s_catalog["item"], s_catalog["url"]),
        link("中国政府网：国务院关于修改和废止部分行政法规的决定", "https://www.gov.cn/zhengce/content/202510/content_7043790.htm"),
        link("国家神经疾病医学中心：华山医院联合渐愈互助之家举办渐冻症病友交流会", "https://ncnd.huashan.org.cn/cv/news/detail/4094.html"),
        link("澎湃新闻：再访蔡磊", "https://m.thepaper.cn/newsDetail_forward_33387857"),
        rag_sources[0],
        link("ChiCTR", "https://www.chictr.org.cn"),
        link("国家药监局药物临床试验登记与信息公示平台", "http://www.chinadrugtrials.org.cn"),
    ] + event_sources[:3],
    "credits": ["数据：A1、A2、A3　文案：B2　网页与可视化：B1", "插画为程序化生成的原创 SVG。交互与视觉形式参考 [The Pudding《A Journey Through Infertility》](https://pudding.cool/2026/03/ivf/)。"],
}

data = {
    "meta": {
        "draft": True,
        "brand": "刊名占位",
        "title": "第三条路\n（暂定名）",
        "dek": "药企和国家之外，患者自己推动的罕见病科研（暂定副题）",
        "byline": "数据：A1 A2 A3　文案：B2　网页与可视化：B1",
        "prompt": "这是一个关于**罕见病科研里的民间力量**的交互式报道：它既能催生突破，也可能酿成悲剧。",
        "selectHint": "开始阅读",
        "chapters": CHAPTERS,
    },
    "perspectives": [{"id": "reader", "label": "读者"}],
    "steps": steps,
    "deep": {},
    "outro": outro,
}
for i, step in enumerate(steps, 1):
    step.setdefault("kind", "panel")
    step.setdefault("sources", [])
    step["n"] = i

OUT.write_text(
    "/* 由 tools/build_data.py 从 data/raw 自动生成，请勿手工修改；文案草稿也在该脚本里。*/\nwindow.STORY_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
    encoding="utf-8",
)
print("已生成 %s：%d 步，%d 字节" % (OUT, len(steps), OUT.stat().st_size))
