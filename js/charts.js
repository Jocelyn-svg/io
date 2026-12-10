/* 面板里的图表模板：纯 SVG 与 CSS，无第三方库 */
(function () {
  const RD = window.RD;
  const n = RD.iso.n;
  const C = {
    y: "#f3d7a1",
    o: "#f0b49d",
    p: "#d6a3b0",
    l: "#d1c3e3",
    m: "#8b7e9c",
    b: "#6f83c9",
    d: "#4c5c8f",
    ink: "#f9f4ff",
    bg: "#090d2e",
  };
  let uid = 0;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // 极简行内标记：**加粗**、[[文字|深潜id]]、{y|黄色强调}、{o|橙色强调}、[文字](链接)
  function fmt(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\[\[(.+?)\|([\w-]+)\]\]/g, '<button class="hl" type="button" data-deep="$2">$1</button>')
      .replace(/\{y\|(.+?)\}/g, '<b class="y">$1</b>')
      .replace(/\{o\|(.+?)\}/g, '<b class="o">$1</b>');
  }
  RD.fmt = fmt;
  RD.esc = esc;

  function num(v) {
    if (typeof v !== "number") return String(v);
    return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }

  /* ---------- 小工具 ---------- */
  const MID = 'text-anchor="middle"';
  const END = 'text-anchor="end"';
  const DIM = `font-size="11" fill="${C.m}"`;
  const BOLD = `font-size="13" font-weight="700" fill="${C.ink}"`;
  const T = (x, y, str, attrs) => `<text x="${n(x)}" y="${n(y)}" ${attrs || ""}>${esc(str)}</text>`;
  const unit = (u) => (u ? `<i class="i">${esc(u)}</i>` : "");
  const cap = (b) => (b.caption ? `<figcaption class="cap">${fmt(b.caption)}</figcaption>` : "");
  const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(label || "")}">${inner}</svg>`;
  const wrap = (b, inner, cls) => `<figure class="chart${cls ? " " + cls : ""}">${inner}${cap(b)}</figure>`;
  const legend = (items) => `<ul class="legend">${items.map(([color, text]) => `<li><i style="background:${color}"></i><span>${fmt(text)}</span></li>`).join("")}</ul>`;
  const SEARCH = (ph) => `<label class="search"><span class="sr-only">搜索</span><input type="search" placeholder="${esc(ph)}"></label>`;

  // 横向网格线与纵轴刻度
  function hgrid(W, H, pl, pr, pt, pb, max, ticks) {
    let s = "";
    ticks.forEach((v, i) => {
      const y = pt + (1 - v / max) * (H - pt - pb);
      s += `<line x1="${pl}" x2="${W - pr}" y1="${n(y)}" y2="${n(y)}" stroke="${C.d}" stroke-width="0.6"${i ? ' stroke-dasharray="3 4"' : ""}/>`;
      s += T(pl - 8, y + 4, num(v), `${END} ${DIM}`);
    });
    return s;
  }

  /* ---------- 文字与数字 ---------- */
  function text(b) {
    return `<p class="prose">${fmt(b.text)}</p>`;
  }

  function note(b) {
    return `<p class="note">${fmt(b.text)}</p>`;
  }

  function reasons(b) {
    const items = (b.items || []).map((s) => {
      const i = s.indexOf("：");
      const head = i > 0 ? s.slice(0, i) : "";
      return `<details>${head ? `<summary>${esc(head)}</summary>` : ""}<p>${esc(head ? s.slice(i + 1) : s)}</p></details>`;
    });
    return `<div class="reasons"><h4>${esc(b.title || "")}${b.sub ? `<small>${esc(b.sub)}</small>` : ""}</h4>${items.join("")}</div>`;
  }

  // 大数字墙
  function numbers(b) {
    return `<div class="nums">${b.items
      .map(
        (it) => `<div class="num"><div class="big">${it.prefix ? `<span class="pre">${esc(it.prefix)}</span>` : ""}${fmt(it.value)}<span class="unit">${esc(it.unit || "")}</span></div><div class="lab">${fmt(it.label)}</div>${it.sub ? `<div class="sub">${fmt(it.sub)}</div>` : ""}</div>`
      )
      .join("")}</div>`;
  }

  function table(b) {
    return `<div class="tbl-wrap"><table class="tbl"><thead><tr>${b.head.map((h) => `<th scope="col">${fmt(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
      .map((r) => `<tr>${r.cells.map((c, i) => (i === 0 ? `<th scope="row">${fmt(c)}</th>` : `<td>${fmt(c)}</td>`)).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
  }

  /* ---------- 条形 ---------- */
  // 横向条形：单组或多组；dense 用于条目很多的排行
  function bars(b) {
    const cats = b.categories || (b.data || []).map((x) => x.label);
    const series = b.series || [{ name: b.name || "", values: b.data.map((x) => x.value), displays: b.data.map((x) => x.display), color: b.color || C.l }];
    const palette = [C.l, C.o, C.y];
    const max = b.max || Math.max.apply(null, series.flatMap((x) => x.values)) || 1;
    const rows = cats
      .map((c, i) => {
        const tracks = series
          .map((x, j) => `<span class="track"><span class="fill" data-w="${((x.values[i] / max) * 100).toFixed(1)}" style="background:${x.color || palette[j % 3]}"></span></span>`)
          .join("");
        const vals = series.map((x, j) => `<span class="val" style="color:${x.color || palette[j % 3]}">${fmt(x.displays ? x.displays[i] : x.values[i])}${unit(b.unit)}</span>`).join("");
        return `<div class="row"><span class="lab" title="${esc(c)}">${fmt(c)}</span><span class="tracks">${tracks}</span><span class="vals">${vals}</span></div>`;
      })
      .join("");
    const head = series.length > 1 ? legend(series.map((x, j) => [x.color || palette[j % 3], x.name])) : "";
    return `<figure class="chart bars${b.dense ? " dense" : ""}${series.length > 1 ? " multi" : ""}">${head}${rows}${cap(b)}</figure>`;
  }

  // 累积柱：每根柱分成“此前已有”与“当年新增”两段
  function combo(b) {
    const W = 760;
    const H = 300;
    const pl = 46;
    const pr = 16;
    const pt = 40;
    const pb = 40;
    const max = b.max || Math.ceil(Math.max.apply(null, b.total) / 20) * 20;
    const band = (W - pl - pr) / b.years.length;
    const bw = Math.min(58, band * 0.56);
    const X = (i) => pl + band * (i + 0.5);
    const Y = (v) => pt + (1 - v / max) * (H - pt - pb);
    let s = hgrid(W, H, pl, pr, pt, pb, max, [0, max / 2, max]);
    s += T(W - pr, 18, "单位：" + b.unit, `text-anchor="end" ${DIM}`);
    b.years.forEach((year, i) => {
      const base = b.total[i] - b.added[i];
      const x = X(i) - bw / 2;
      const tip = `<b>${year} 年</b><br>共 ${b.total[i]} ${esc(b.unit)}，当年新增 ${b.added[i]} ${esc(b.unit)}`;
      if (base > 0) s += `<rect data-tip="${esc(tip)}" x="${n(x)}" y="${n(Y(base))}" width="${n(bw)}" height="${n(Y(0) - Y(base))}" fill="${C.b}"/>`;
      const hAdd = Y(base) - Y(b.total[i]);
      s += `<rect data-tip="${esc(tip)}" x="${n(x)}" y="${n(Y(b.total[i]))}" width="${n(bw)}" height="${n(hAdd)}" fill="${C.y}"/>`;
      // 新增的一段够高就把数字写在里面，否则写到柱子右侧
      if (hAdd >= 15) s += T(X(i), Y(b.total[i]) + hAdd / 2 + 4, "+" + b.added[i], `${MID} font-size="12" font-weight="700" fill="${C.bg}"`);
      else s += T(X(i) + bw / 2 + 5, Y(b.total[i]) + hAdd / 2 + 4, "+" + b.added[i], `font-size="11" font-weight="700" fill="${C.y}"`);
      s += T(X(i), Y(b.total[i]) - 9, b.total[i], MID + " " + BOLD);
      s += T(X(i), H - 12, year + " 年", `${MID} font-size="12" fill="${C.l}"`);
    });
    return wrap(b, svg(W, H, s, b.caption) + legend([[C.b, "此前已有的药物"], [C.y, "当年新增"]]));
  }

  // 按同一比例分段的长条：各段宽度之和为 100%
  function split(b) {
    const total = b.parts.reduce((a, p) => a + p.value, 0);
    const bar = b.parts
      .map((p) => `<span class="part" style="width:${((p.value / total) * 100).toFixed(2)}%;background:${p.color}" data-tip="${esc(`<b>${num(p.value)}</b> ${esc(b.unit)}<br>${esc(p.label)}`)}"></span>`)
      .join("");
    const key = legend(b.parts.map((p) => [p.color, `**${num(p.value)}** ${b.unit}　${p.label}${p.note ? "（" + p.note + "）" : ""}`]));
    return wrap(b, `<div class="split">${bar}</div>${key}`);
  }

  /* ---------- 折线与点阵 ---------- */
  // 折线：breakBefore 之前与之后用不同颜色，中间标出统计口径的切换
  function line(b) {
    const W = 760;
    const H = 300;
    const pl = 46;
    const pr = 24;
    const pt = 74;
    const pb = 44;
    const d = b.data;
    const k = b.breakBefore == null ? d.length : b.breakBefore;
    const ymax = b.max || Math.ceil(Math.max.apply(null, d.map((p) => p.y)) / 5) * 5 || 1;
    const X = (i) => pl + (i / (d.length - 1)) * (W - pl - pr);
    const Y = (v) => pt + (1 - v / ymax) * (H - pt - pb);
    let s = hgrid(W, H, pl, pr, pt, pb, ymax, [0, ymax / 2, ymax]);
    s += T(W - pr, 18, "单位：" + b.unit, `text-anchor="end" ${DIM}`);
    const seg = (a, z, color) => {
      if (z - a < 1) return "";
      const pts = [];
      for (let i = a; i < z; i++) pts.push([X(i), Y(d[i].y)]);
      const path = "M" + pts.map((p) => `${n(p[0])} ${n(p[1])}`).join(" L");
      const area = `${path} L${n(pts[pts.length - 1][0])} ${n(Y(0))} L${n(pts[0][0])} ${n(Y(0))} Z`;
      return `<path d="${area}" fill="${color}" opacity="0.1"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
    };
    if (k < d.length) {
      const x0 = X(k - 1);
      const x1 = X(k);
      const xm = (x0 + x1) / 2;
      s += `<rect x="${n(x0)}" y="${pt - 30}" width="${n(x1 - x0)}" height="${n(H - pt - pb + 30)}" fill="${C.o}" opacity="0.09"/>`;
      s += `<line x1="${n(xm)}" x2="${n(xm)}" y1="${pt - 30}" y2="${n(Y(0))}" stroke="${C.o}" stroke-width="1" stroke-dasharray="4 4"/>`;
      s += T(xm, pt - 40, b.breakNote, `${MID} font-size="12.5" font-weight="700" fill="${C.ink}"`);
    }
    s += seg(0, k, C.l) + seg(k, d.length, C.y);
    d.forEach((p, i) => {
      const color = i < k ? C.l : C.y;
      s += `<circle cx="${n(X(i))}" cy="${n(Y(p.y))}" r="4.5" fill="${C.bg}" stroke="${color}" stroke-width="2.2"/>`;
      s += T(X(i), Y(p.y) - 12, (p.mark === "~" ? "~" : "") + p.y + (p.mark === "+" ? "+" : ""), MID + " " + BOLD);
      s += T(X(i), H - 12, p.x + " 年", `${MID} font-size="12" fill="${C.l}"`);
    });
    return wrap(b, svg(W, H, s, b.caption) + legend([[C.l, "按第一批目录（121 种）统计"], [C.y, "按两批目录（207 种）统计"]]));
  }

  // 点阵：每个格子代表一个单位，按组依次排列
  function dotgrid(b) {
    const cols = b.cols;
    const gap = 15;
    let i = 0;
    let s = "";
    b.groups.forEach((g, gi) => {
      for (let k = 0; k < g.count; k++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        s += `<rect x="${c * gap}" y="${r * gap}" width="10.5" height="10.5" rx="2.5" fill="${g.color}" data-g="${gi}"/>`;
        i++;
      }
    });
    const rows = Math.ceil(i / cols);
    const key = legend(b.groups.map((g) => [g.color, `**${g.count}**　${g.label}`]));
    return wrap(b, svg(cols * gap - 4, rows * gap - 4, s, b.caption) + key);
  }

  /* ---------- 时间轴 ---------- */
  // 横向时间轴：节点等距排列，标签上下交错；点击节点在下方显示说明
  function timeline(b) {
    const W = 760;
    const H = 200;
    const pl = 84;
    const pr = 84;
    const y = 100;
    const band = (W - pl - pr) / b.items.length;
    const X = (i) => pl + band * (i + 0.5);
    let s = `<line x1="${pl - band * 0.5}" x2="${W - pr + band * 0.5}" y1="${y}" y2="${y}" stroke="${C.d}" stroke-width="1.5"/>`;
    b.items.forEach((it, i) => {
      const up = i % 2 === 0;
      const x = X(i);
      const ls = it.short.split("\n");
      s += `<g class="tl-node" role="button" tabindex="0" data-i="${i}" aria-label="${esc(it.date + "，" + it.label)}">`;
      s += `<circle cx="${n(x)}" cy="${y}" r="14" fill="transparent"/>`;
      s += `<circle class="dot" cx="${n(x)}" cy="${y}" r="6.5" fill="${C.bg}" stroke="${C.y}" stroke-width="2"/>`;
      if (up) {
        s += T(x, y + 24, it.date, `${MID} font-size="12" font-weight="700" fill="${C.y}"`);
        s += T(x, y - 30, ls[0], `${MID} font-size="12.5" fill="${C.ink}"`) + T(x, y - 16, ls[1] || "", `${MID} font-size="12.5" fill="${C.ink}"`);
      } else {
        s += T(x, y - 18, it.date, `${MID} font-size="12" font-weight="700" fill="${C.y}"`);
        s += T(x, y + 32, ls[0], `${MID} font-size="12.5" fill="${C.ink}"`) + T(x, y + 46, ls[1] || "", `${MID} font-size="12.5" fill="${C.ink}"`);
      }
      s += `</g>`;
    });
    return wrap(b, svg(W, H, s, b.caption) + '<div class="tl-detail" aria-live="polite"><b class="d"></b><p class="x"></p></div>');
  }

  // 分阶段的纵向事件轴：每个节点可展开详情，标注来源
  function stages(b) {
    const list = b.stages
      .map(
        (st) => `<li><h4>${esc(st.title)}</h4><ul>${st.nodes
          .map(
            (nd) => `<li class="node${nd.hot ? " hot" : ""}"><button class="node-btn" type="button" aria-expanded="${nd.hot ? "true" : "false"}"><span class="date">${esc(nd.date)}</span><span class="t">${esc(nd.title)}</span>${nd.hot ? '<span class="tag">关键</span>' : ""}</button><div class="det"${nd.hot ? "" : " hidden"}><p>${esc(nd.detail)}</p><p class="from">来源：${esc(nd.source)}</p></div></li>`
          )
          .join("")}</ul></li>`
      )
      .join("");
    return `<div class="stages">${b.intro ? `<p class="person"><b>${esc(b.person || "人物介绍")}</b>${esc(b.intro)}</p>` : ""}<div class="tools"><button class="pill" type="button" data-act="toggle">全部展开</button><span class="hint">点击节点查看详情与来源</span></div><ol class="stl">${list}</ol></div>`;
  }

  // 双轨时间线：几条轨道共用一条按真实时间比例的横轴；level 决定标签放在点的上方（负）还是下方（正）第几行
  function track(b) {
    const W = 760;
    const H = 260;
    const pl = 58;
    const pr = 24;
    const X = (t) => pl + ((t - b.from) / (b.to - b.from)) * (W - pl - pr);
    const YS = [118, 196];
    const id = "hatch" + uid++;
    let s = `<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${C.o}" stroke-width="1" opacity="0.24"/></pattern></defs>`;
    for (let yr = Math.ceil(b.from); yr < b.to; yr++) {
      s += `<line x1="${n(X(yr))}" x2="${n(X(yr))}" y1="26" y2="246" stroke="${C.d}" stroke-width="0.6"/>`;
      s += T(X(yr) + 5, 18, yr + " 年", DIM);
    }
    if (b.shade) {
      s += `<rect x="${n(X(b.shade.from))}" y="30" width="${n(X(b.shade.to) - X(b.shade.from))}" height="214" fill="url(#${id})"/>`;
      s += T(X(b.shade.from) + 10, 50, b.shade.label, `font-size="12" font-weight="700" fill="${C.o}"`);
      s += T(X(b.shade.to) + 8, 50, "此后施行", `font-size="12" fill="${C.l}"`);
      s += `<line x1="${n(X(b.shade.to))}" x2="${n(X(b.shade.to))}" y1="30" y2="244" stroke="${C.l}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    }
    b.lanes.forEach((lane, li) => {
      const y = YS[li];
      s += `<line x1="${pl - 6}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="${C.d}" stroke-width="1.5"/>`;
      s += T(pl - 12, y + 4, lane.name, `text-anchor="end" font-size="12" font-weight="700" fill="${lane.color}"`);
      lane.events.forEach((ev) => {
        const x = X(ev.t);
        const ly = ev.level < 0 ? y + ev.level * 20 : y + ev.level * 20 + 4;
        const tip = `<b>${esc(ev.date)}</b><br>${esc(ev.detail || ev.label)}`;
        s += `<circle data-tip="${esc(tip)}" cx="${n(x)}" cy="${y}" r="${ev.hot ? 6 : 4.5}" fill="${ev.hot ? C.o : C.bg}" stroke="${lane.color}" stroke-width="${ev.hot ? 0 : 2}"/>`;
        if (ev.hot) return;
        s += `<line x1="${n(x)}" x2="${n(x)}" y1="${y + (ev.level < 0 ? -7 : 7)}" y2="${n(ly + (ev.level < 0 ? 5 : -9))}" stroke="${lane.color}" stroke-width="0.8" opacity="0.45"/>`;
        s += T(x, ly, ev.label, `${MID} font-size="12" fill="${C.ink}"`);
      });
    });
    if (b.span) {
      const x0 = X(b.span.from);
      const x1 = X(b.span.to);
      const y = YS[0];
      s += `<line x1="${n(x0)}" x2="${n(x1)}" y1="${y}" y2="${y}" stroke="${C.o}" stroke-width="6" stroke-linecap="round"/>`;
      s += `<line x1="${n((x0 + x1) / 2)}" x2="${n((x0 + x1) / 2)}" y1="${y + 7}" y2="${y + 15}" stroke="${C.o}" stroke-width="0.8" opacity="0.6"/>`;
      s += T((x0 + x1) / 2, y + 32, b.span.label, `${MID} font-size="12.5" font-weight="700" fill="${C.o}"`);
    }
    return wrap(b, svg(W, H, s, b.caption));
  }

  /* ---------- 散点 ---------- */
  function scatter(b) {
    const W = 760;
    const H = 400;
    const pl = 54;
    const pr = 24;
    const pt = 28;
    const pb = 50;
    const X = (v) => pl + (v / b.maxX) * (W - pl - pr);
    const Y = (v) => pt + (1 - (v + 0.5) / (b.maxY + 0.5)) * (H - pt - pb);
    let s = "";
    for (let v = 0; v <= b.maxX; v += 10) {
      s += `<line x1="${n(X(v))}" x2="${n(X(v))}" y1="${pt}" y2="${n(Y(-0.5))}" stroke="${C.d}" stroke-width="0.6"${v ? ' stroke-dasharray="3 4"' : ""}/>`;
      s += T(X(v), H - 26, v, `${MID} ${DIM}`);
    }
    for (let v = 0; v <= b.maxY; v += 2) s += T(pl - 8, Y(v) + 4, v, `text-anchor="end" ${DIM}`);
    s += `<line x1="${n(X(0))}" x2="${n(X(b.maxY))}" y1="${n(Y(0))}" y2="${n(Y(b.maxY))}" stroke="${C.m}" stroke-width="1" stroke-dasharray="4 4"/>`;
    s += `<line x1="${pl}" x2="${W - pr}" y1="${n(Y(-0.5))}" y2="${n(Y(-0.5))}" stroke="${C.d}" stroke-width="1"/>`;
    s += T(pl - 8, 14, "ChiCTR 登记数（项）", `font-size="11" fill="${C.m}"`);
    s += T(W - pr, H - 8, "CDE 登记数（项）", `text-anchor="end" font-size="11" fill="${C.m}"`);
    const labeled = new Set(b.label || []);
    const left = new Set(b.left || []);
    b.items.forEach((it, i) => {
      const g = b.groups.find((x) => x.id === it.group) || { color: C.m, label: "" };
      const tip = `<b>${esc(it.abbr)}</b>　${esc(it.name)}<br>CDE ${it.cde} 项 · ChiCTR ${it.chictr} 项<br>${esc(g.label)}`;
      s += `<circle data-tip="${esc(tip)}" data-i="${i}" cx="${n(X(it.cde))}" cy="${n(Y(it.chictr))}" r="6.5" fill="${g.color}" stroke="${C.bg}" stroke-width="2"/>`;
      if (labeled.has(it.abbr)) {
        const isLeft = left.has(it.abbr);
        s += `<text class="pt-lab" x="${n(X(it.cde) + (isLeft ? -11 : 11))}" y="${n(Y(it.chictr) + 4)}" text-anchor="${isLeft ? "end" : "start"}" font-size="12" font-weight="700" fill="${C.ink}">${esc(it.abbr)}</text>`;
      }
    });
    return wrap(b, svg(W, H, s, b.caption) + legend(b.groups.map((g) => [g.color, g.label])));
  }

  /* ---------- 多种研发模式：点一张卡，看它的全部维度 ---------- */
  function modes(b) {
    const cards = b.names
      .map(
        (name, i) => `<button class="mode-card" type="button" role="tab" aria-selected="${i === 0}" data-i="${i}"><span class="k">${esc(name)}</span><span class="d">${esc(b.drive[i])}</span><span class="c">典型案例：${esc(b.case[i])}</span></button>`
      )
      .join("");
    const matrix = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">对比维度</th>${b.names.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${b.dims
      .map((d) => `<tr><th scope="row">${esc(d.name)}</th>${d.values.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
    const notes = b.notes && b.notes.length ? `<ul class="notes">${b.notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    return `<div class="modes"><div class="mode-cards" role="tablist">${cards}</div><dl class="mode-detail" aria-live="polite"></dl><details class="more"><summary>逐项对比三种模式</summary>${matrix}</details>${notes}</div>`;
  }

  /* ---------- 名录类 ---------- */
  function gridBox(cols, count, cell) {
    const gap = 15;
    const rows = Math.ceil(count / cols);
    let s = "";
    for (let i = 0; i < count; i++) s += cell(i, (i % cols) * gap, Math.floor(i / cols) * gap);
    return svg(cols * gap - 4, rows * gap - 4, s, "名录");
  }

  // 方格名录：按批次着色，可搜索、可筛选，点击查看病种
  function catalog(b) {
    const groups = b.groups;
    const cells = gridBox(b.cols, b.items.length, (i, x, y) => `<rect class="cell" data-i="${i}" data-g="${b.items[i].g}" x="${x + 1.5}" y="${y + 1.5}" width="11" height="11" rx="2.5" fill="${groups[b.items[i].g].color}"/>`);
    const pills = [`<button class="pill on" type="button" data-g="">全部 ${b.items.length}</button>`]
      .concat(groups.map((g, i) => `<button class="pill" type="button" data-g="${i}">${esc(g.label)} · ${g.count}</button>`))
      .join("");
    return `<div class="listing catalog">${SEARCH("搜索中文名或英文名，如「脊髓」或「SMA」")}<div class="filters" role="group" aria-label="按批次筛选">${pills}</div>${cells}<p class="spot" aria-live="polite">点击任意一格查看病种，或输入关键字检索。</p></div>`;
  }

  // 灯阵：每个社群是一盏灯，悬停或点击看它服务的疾病
  function lamps(b) {
    const cells = gridBox(b.cols, b.items.length, (i, x, y) => {
      // 位置加一点固定的错落，让灯阵不像表格
      const dx = ((i * 37) % 7) - 3;
      const dy = ((i * 53) % 7) - 3;
      const reg = /^(社会服务机构|社会团体)$/.test(b.items[i].status);
      return `<g class="lamp${reg ? " reg" : ""}" data-i="${i}" style="--i:${i}"><circle cx="${x + 7 + dx}" cy="${y + 7 + dy}" r="7" class="halo"/><circle cx="${x + 7 + dx}" cy="${y + 7 + dy}" r="3.4" class="bulb"/></g>`;
    });
    return `<div class="listing lamps">${SEARCH("搜索社群名称或病种")}<div class="filters" role="group" aria-label="按注册状态筛选"></div>${cells}<p class="spot" aria-live="polite">把光标移到任意一盏灯上，看它服务于哪种病。</p></div>`;
  }

  // 存活期星空：每颗星是一种病，按确诊后的年数熄灭
  function starfield(b) {
    const W = 760;
    const H = 330;
    // 十三颗星的手排位置：行距留出下方标签的空间
    const POS = [
      [76, 66],
      [232, 44],
      [390, 76],
      [548, 46],
      [686, 70],
      [120, 160],
      [286, 178],
      [450, 150],
      [614, 182],
      [80, 258],
      [246, 236],
      [412, 268],
      [580, 238],
    ];
    const gid = "glow" + uid++;
    let s = `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="#f7e3bd" stop-opacity="0.75"/><stop offset="0.45" stop-color="#f3d7a1" stop-opacity="0.22"/><stop offset="1" stop-color="#f3d7a1" stop-opacity="0"/></radialGradient></defs>`;
    b.items.forEach((it, i) => {
      const p = POS[i % POS.length];
      s += `<g class="star" data-i="${i}" transform="translate(${p[0]} ${p[1]})"><g class="light"><circle class="glow" r="26" fill="url(#${gid})"/><circle class="core" r="4"/><g class="rays"><line x1="-14" x2="-7" y1="0" y2="0"/><line x1="7" x2="14" y1="0" y2="0"/><line y1="-14" y2="-7" x1="0" x2="0"/><line y1="7" y2="14" x1="0" x2="0"/></g></g><text class="lab" y="28">${esc(it.short)}</text></g>`;
    });
    const key = legend([
      [C.y, "有特效药且已入医保：常亮"],
      [C.o, "有特效药但未入医保：时断时续，最终熄灭"],
      [C.b, "无特效药：按存活期熄灭"],
    ]);
    const rows = b.items
      .map((it, i) => {
        const yr = (v) => (v == null ? "接近正常" : v + " 年");
        return `<tr data-i="${i}"><th scope="row">${esc(it.short)}</th><td>${yr(it.untreated)}</td><td>${yr(it.treated)}</td><td>${esc(it.drug)}</td><td>${esc(it.insurance)}</td></tr>`;
      })
      .join("");
    const flags = b.items.filter((it) => it.flag).map((it) => `${esc(it.short)}：${esc(it.flag)}`).join("；");
    return `<div class="starfield"><div class="star-ctl"><button class="btn ghost small play" type="button">播放</button><input type="range" min="0" max="${b.axisMax}" step="0.1" value="0" aria-label="确诊后的年数"><output>确诊</output></div>${svg(W, H, s, "各病种按存活期熄灭的星空")}${key}<details class="more"><summary>查看 ${b.items.length} 种病的数据</summary><div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">病种</th><th scope="col">不治疗</th><th scope="col">治疗</th><th scope="col">有特效药</th><th scope="col">是否入医保</th></tr></thead><tbody>${rows}</tbody></table></div>${flags ? `<p class="note">${flags}</p>` : ""}</details></div>`;
  }

  /* ---------- 兼容旧数据的模板 ---------- */
  function compare(b) {
    const max = Math.max(b.a.value, b.b.value);
    const side = (x, color) => `<div><div class="big">${num(x.value)}${unit(b.unit)}</div><div class="who">${fmt(x.label)}</div><span class="track"><span class="fill" data-w="${((x.value / max) * 100).toFixed(1)}" style="background:${color}"></span></span></div>`;
    return `<figure class="chart"><div class="compare">${side(b.a, C.l)}${side(b.b, C.o)}</div>${cap(b)}</figure>`;
  }

  function bignum(b) {
    return `<figure class="chart bignum"><div class="big">${fmt(b.value)}${unit(b.unit)}</div>${cap(b)}</figure>`;
  }

  function pictograph(b) {
    const per = b.perIcon || 1;
    const total = b.value / per;
    const full = Math.floor(total + 1e-6);
    const frac = total - full;
    const perRow = b.perRow || 20;
    const gap = 5;
    const size = 16;
    const count = full + (frac > 0.02 ? 1 : 0);
    const color = b.color || C.o;
    const person = `<circle cx="8" cy="4.8" r="3.1" fill="${color}"/><path d="M1.8 16q.4-6.2 6.2-6.2T14.2 16z" fill="${color}"/>`;
    let s = "";
    for (let i = 0; i < count; i++) {
      const part = i === count - 1 && frac > 0.02 ? ` opacity="${Math.max(0.15, Math.min(1, frac)).toFixed(2)}"` : "";
      s += `<g transform="translate(${(i % perRow) * (size + gap)} ${Math.floor(i / perRow) * (size + gap)})"${part}>${person}</g>`;
    }
    const rows = Math.max(1, Math.ceil(count / perRow));
    return `<figure class="chart">${svg(perRow * (size + gap) - gap, rows * (size + gap) - gap, s, b.caption)}${cap(b)}</figure>`;
  }

  const TYPES = { text, note, reasons, numbers, table, bars, combo, split, line, dotgrid, timeline, stages, track, scatter, modes, catalog, lamps, starfield, compare, bignum, pictograph };

  // 把一组数据块渲染成 HTML；需要交互的块由 mount 绑定
  RD.render = function (blocks) {
    return (blocks || [])
      .map((b, i) => {
        const make = b && TYPES[b.type];
        return `<div class="block" data-bid="${i}">${make ? make(b) : `<p class="src">未知图表类型：${esc(b && b.type)}</p>`}</div>`;
      })
      .join("");
  };

  /* ---------- 交互 ---------- */
  const MOUNT = {};
  const on = (type, fn) => (MOUNT[type] = fn);
  const pickOne = (list, i, cls) => list.forEach((x, j) => x.classList.toggle(cls, j === i));

  // 悬浮提示：跟随指针。提示框放在滚动容器里，要算上滚动距离
  function tipify(root) {
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.hidden = true;
    tip.setAttribute("aria-hidden", "true");
    root.appendChild(tip);
    const scroller = () => root.closest(".panel, .deep") || root;
    const move = (e) => {
      const r = root.getBoundingClientRect();
      const sc = scroller();
      let x = e.clientX - r.left + 14;
      let y = e.clientY - r.top + 14;
      if (x + tip.offsetWidth > r.width - 8) x -= tip.offsetWidth + 28;
      if (y + tip.offsetHeight > r.height - 8) y -= tip.offsetHeight + 28;
      tip.style.transform = `translate(${Math.round(x + sc.scrollLeft)}px, ${Math.round(y + sc.scrollTop)}px)`;
    };
    root.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-tip]");
      if (!t) return (tip.hidden = true);
      tip.innerHTML = t.getAttribute("data-tip");
      tip.hidden = false;
      move(e);
    });
    root.addEventListener("pointermove", (e) => {
      if (!tip.hidden) move(e);
    });
    root.addEventListener("pointerleave", () => (tip.hidden = true));
    scroller().addEventListener("scroll", () => (tip.hidden = true));
  }

  // 横向时间轴：点节点，在下方显示说明
  on("timeline", function (el, b) {
    const nodes = [...el.querySelectorAll(".tl-node")];
    const d = el.querySelector(".tl-detail .d");
    const x = el.querySelector(".tl-detail .x");
    const pick = (i) => {
      pickOne(nodes, i, "on");
      d.textContent = b.items[i].date + "　" + b.items[i].label;
      x.textContent = b.items[i].detail;
    };
    nodes.forEach((g) => {
      g.addEventListener("click", () => pick(Number(g.getAttribute("data-i"))));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          g.click();
        }
      });
    });
    pick(0);
  });

  // 分阶段事件轴：点节点展开，或一键全部展开
  on("stages", function (el) {
    el.addEventListener("click", (e) => {
      const btn = e.target.closest(".node-btn");
      if (btn) {
        const det = btn.nextElementSibling;
        const open = det.hidden;
        det.hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        return;
      }
      if (!e.target.closest('[data-act="toggle"]')) return;
      const all = [...el.querySelectorAll(".node .det")];
      const open = all.some((d) => d.hidden);
      all.forEach((d) => (d.hidden = !open));
      el.querySelectorAll(".node-btn").forEach((x) => x.setAttribute("aria-expanded", String(open)));
      el.querySelector('[data-act="toggle"]').textContent = open ? "全部收起" : "全部展开";
    });
  });

  // 研发模式：点一张卡，下面换成这种模式的全部维度
  on("modes", function (el, b) {
    const cards = [...el.querySelectorAll(".mode-card")];
    const out = el.querySelector(".mode-detail");
    const pick = (i) => {
      cards.forEach((c, j) => {
        c.classList.toggle("on", j === i);
        c.setAttribute("aria-selected", String(j === i));
      });
      out.innerHTML = b.dims.map((d) => `<div><dt>${esc(d.name)}</dt><dd>${esc(d.values[i])}</dd></div>`).join("");
    };
    cards.forEach((c) => c.addEventListener("click", () => pick(Number(c.getAttribute("data-i")))));
    pick(0);
  });

  // 方格名录：搜索、按批次筛选、点击查看
  on("catalog", function (el, b) {
    const input = el.querySelector("input");
    const pills = [...el.querySelectorAll(".pill")];
    const cells = [...el.querySelectorAll(".cell")];
    const spot = el.querySelector(".spot");
    const HINT = "点击任意一格查看病种，或输入关键字检索。";
    let g = "";
    const run = () => {
      const q = input.value.trim().toLowerCase();
      const hits = [];
      cells.forEach((c) => {
        const it = b.items[Number(c.getAttribute("data-i"))];
        const ok = (!g || String(it.g) === g) && (!q || (it.name + " " + it.en).toLowerCase().includes(q));
        c.classList.toggle("dim", !ok);
        if (ok) hits.push(it);
      });
      spot.innerHTML =
        q || g
          ? `找到 <b>${hits.length}</b> 种` + (hits.length ? "：" + hits.slice(0, 24).map((x) => esc(x.name)).join("、") + (hits.length > 24 ? " 等" : "") : "")
          : esc(HINT);
    };
    input.addEventListener("input", run);
    pills.forEach((p) =>
      p.addEventListener("click", () => {
        g = p.getAttribute("data-g");
        pickOne(pills, pills.indexOf(p), "on");
        run();
      })
    );
    cells.forEach((c) =>
      c.addEventListener("click", () => {
        const it = b.items[Number(c.getAttribute("data-i"))];
        pickOne(cells, cells.indexOf(c), "sel");
        spot.innerHTML = `<b>No.${it.n}</b>　${esc(it.name)}　<span class="en">${esc(it.en)}</span>　${esc(b.groups[it.g].label)}`;
      })
    );
  });

  // 灯阵：搜索、按注册状态筛选，悬停或点击看它服务的疾病
  on("lamps", function (el, b) {
    const input = el.querySelector("input");
    const bar = el.querySelector(".filters");
    const lamps = [...el.querySelectorAll(".lamp")];
    const spot = el.querySelector(".spot");
    const HINT = "把光标移到任意一盏灯上，看它服务于哪种病。";
    const isReg = (s) => /^(社会服务机构|社会团体)$/.test(s);
    const FILTERS = [["", "全部", b.items.length], ["reg", "已注册", b.items.filter((it) => isReg(it.status)).length]];
    [...new Set(b.items.map((it) => it.status))].forEach((s) => {
      if (s && !isReg(s)) FILTERS.push(["s:" + s, s, b.items.filter((it) => it.status === s).length]);
    });
    bar.innerHTML = FILTERS.map(([v, label, c], i) => `<button class="pill${i ? "" : " on"}" type="button" data-f="${esc(v)}">${esc(label)} ${c}</button>`).join("");
    const pills = [...bar.querySelectorAll(".pill")];
    let f = "";
    const run = () => {
      const q = input.value.trim().toLowerCase();
      let hits = 0;
      lamps.forEach((g) => {
        const it = b.items[Number(g.getAttribute("data-i"))];
        const ok = (!f || (f === "reg" ? isReg(it.status) : it.status === f.slice(2))) && (!q || (it.name + " " + it.disease).toLowerCase().includes(q));
        g.classList.toggle("dim", !ok);
        if (ok) hits++;
      });
      spot.innerHTML = q || f ? `亮着 <b>${hits}</b> 盏灯` : esc(HINT);
    };
    const show = (g) => {
      const it = b.items[Number(g.getAttribute("data-i"))];
      pickOne(lamps, lamps.indexOf(g), "sel");
      spot.innerHTML = `<b>${esc(it.name)}</b>　${esc(it.disease) || "未标注服务疾病"}　<span class="en">${esc(it.contact)}</span>`;
    };
    input.addEventListener("input", run);
    pills.forEach((p) =>
      p.addEventListener("click", () => {
        f = p.getAttribute("data-f");
        pickOne(pills, pills.indexOf(p), "on");
        run();
      })
    );
    lamps.forEach((g) => {
      g.addEventListener("pointerenter", () => show(g));
      g.addEventListener("click", () => show(g));
    });
  });

  // 存活期星空：拖动时间轴或播放，星按规则熄灭
  on("starfield", function (el, b) {
    const input = el.querySelector("input");
    const out = el.querySelector("output");
    const play = el.querySelector(".play");
    const stars = [...el.querySelectorAll(".star")];
    const rows = [...el.querySelectorAll("tr[data-i]")];
    // 每颗星的熄灭时刻：常亮的永不熄灭；“正常”的预期寿命视为不熄灭
    const endOf = (it) => (it.rule === "steady" ? Infinity : it.rule === "flicker" ? it.treated : it.untreated == null ? Infinity : it.untreated);
    let raf = 0;

    function draw(t) {
      b.items.forEach((it, i) => {
        const end = endOf(it);
        let o = 1;
        if (t >= end) o = 0;
        else if (it.rule === "fade" && isFinite(end)) o = Math.min(1, (end - t) / 1.5);
        const g = stars[i];
        g.querySelector(".light").setAttribute("opacity", n(Math.max(0, o)));
        g.classList.toggle("flick", it.rule === "flicker" && t >= (it.untreated || 0) && t < end);
        g.classList.toggle("out", t >= end);
        if (rows[i]) rows[i].classList.toggle("out", t >= end);
      });
      input.value = t;
      out.textContent = t < 0.05 ? "确诊" : `确诊后第 ${Math.floor(t)} 年`;
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      play.textContent = "播放";
    }

    play.addEventListener("click", () => {
      if (raf) return stop();
      play.textContent = "暂停";
      // 前几年死得最多，时间轴前段放慢：按平方推进
      const dur = 16000;
      const t0 = performance.now();
      const tick = (now) => {
        const p = RD.reduce ? 1 : Math.min(1, (now - t0) / dur);
        draw(b.axisMax * p * p);
        raf = p < 1 ? requestAnimationFrame(tick) : 0;
        if (p >= 1) play.textContent = "重播";
      };
      raf = requestAnimationFrame(tick);
    });
    input.addEventListener("input", () => {
      stop();
      draw(Number(input.value));
    });
    const link = (a, b, cls) => {
      a.addEventListener("pointerenter", () => b.classList.add(cls));
      a.addEventListener("pointerleave", () => b.classList.remove(cls));
    };
    stars.forEach((g, i) => {
      if (!rows[i]) return;
      link(g, rows[i], "on");
      link(rows[i], g, "on");
    });
    draw(0);
  });

  // 把一块内容里的交互都绑定上，并让条形从零长到位
  RD.mount = function (root, blocks) {
    root.querySelectorAll("[data-bid]").forEach((node) => {
      const blk = (blocks || [])[Number(node.getAttribute("data-bid"))];
      if (blk && MOUNT[blk.type]) MOUNT[blk.type](node, blk, root);
    });
    if (root.querySelector("[data-tip]")) tipify(root);
    const fills = [...root.querySelectorAll(".fill")];
    const run = () => fills.forEach((f) => (f.style.width = f.getAttribute("data-w") + "%"));
    if (RD.reduce) return run();
    requestAnimationFrame(() => requestAnimationFrame(run));
  };

  // 兼容旧接口
  RD.chart = (b) => RD.render([b]);
  RD.mountCharts = (root) => RD.mount(root, []);
})();
