/* 等距投影与 SVG 造型工具。所有图形都是原创的程序化绘制，无外部依赖。 */
(function () {
  const RD = (window.RD = window.RD || {});
  const U = 40; // 一个网格单位在世界坐标里的长度
  RD.U = U;

  // 2:1 轴测投影：屏幕 x = (x - y)·U，屏幕 y = (x + y)/2·U - z·U
  function pt(x, y, z) {
    return [(x - y) * U, ((x + y) / 2 - (z || 0)) * U];
  }

  const n = (v) => Math.round(v * 100) / 100;
  const xy = (p) => n(p[0]) + " " + n(p[1]);
  const poly = (arr, fill, extra) =>
    `<polygon points="${arr.map((p) => n(p[0]) + "," + n(p[1])).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;

  const C = {
    path: { top: "#a9a3c0", left: "#5c6ca9", right: "#2a3192", line: "#141858" },
    stair: { top: "#c3bdd4", left: "#6d7cb6", right: "#333b9e", line: "#141858" },
    pillar: { top: "#948db2", left: "#4f5f9d", right: "#222a84", line: "#141858" },
    building: { top: "#d9d2e6", left: "#8b7e9c", right: "#5a5f9e", line: "#141858" },
    leaf: { pink: "#ecd3d9", blush: "#f5e6e7", slate: "#5f79ba", vein: "#4d6cb4", pinkVein: "#d9a3b1", stem: "#7389c8" },
    dark: "#070a2a",
  };
  const edge = (c) => `stroke="${c.line}" stroke-width="0.6" stroke-linejoin="round"`;

  // 方块：顶面、朝左下的面（+x）、朝右下的面（+y）
  function box(x, y, z, w, d, h, c) {
    c = c || C.path;
    const top = [pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)];
    const left = [pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x + w, y, z)];
    const right = [pt(x, y + d, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x, y + d, z)];
    return poly(left, c.left, edge(c)) + poly(right, c.right, edge(c)) + poly(top, c.top, edge(c));
  }

  // 沿 +x / +y 方向下行的一段台阶；(x, y, z) 是第一级台阶上表面中心线的起点
  function stairsX(x, y, z, w, count, len, drop, c) {
    let s = "",
      cx = x,
      cz = z;
    for (let i = 0; i < count; i++) {
      s += box(cx, y - w / 2, cz - drop - 0.3, len, w, drop + 0.3, c || C.stair);
      cx += len;
      cz -= drop;
    }
    return s;
  }

  function stairsY(x, y, z, w, count, len, drop, c) {
    let s = "",
      cy = y,
      cz = z;
    for (let i = 0; i < count; i++) {
      s += box(x - w / 2, cy, cz - drop - 0.3, w, len, drop + 0.3, c || C.stair);
      cy += len;
      cz -= drop;
    }
    return s;
  }

  // 在 +x 朝向的侧面上开拱门（屏幕上朝左下的面）
  function archX(X, y0, y1, z0, h, fill) {
    const r = (y1 - y0) / 2,
      cy = (y0 + y1) / 2,
      cz = z0 + h - r,
      p = [pt(X, y0, z0), pt(X, y0, cz)];
    for (let i = 1; i < 12; i++) {
      const a = Math.PI - (i / 12) * Math.PI;
      p.push(pt(X, cy + r * Math.cos(a), cz + r * Math.sin(a)));
    }
    p.push(pt(X, y1, cz), pt(X, y1, z0));
    return `<path d="M${p.map(xy).join(" L")} Z" fill="${fill}"/>`;
  }

  // 在 +y 朝向的侧面上开拱门（屏幕上朝右下的面）
  function archY(Y, x0, x1, z0, h, fill) {
    const r = (x1 - x0) / 2,
      cx = (x0 + x1) / 2,
      cz = z0 + h - r,
      p = [pt(x0, Y, z0), pt(x0, Y, cz)];
    for (let i = 1; i < 12; i++) {
      const a = Math.PI - (i / 12) * Math.PI;
      p.push(pt(cx + r * Math.cos(a), Y, cz + r * Math.sin(a)));
    }
    p.push(pt(x1, Y, cz), pt(x1, Y, z0));
    return `<path d="M${p.map(xy).join(" L")} Z" fill="${fill}"/>`;
  }

  // 贴在侧面上的矩形（用来画十字、门等）
  function faceX(X, y0, y1, z0, z1, fill) {
    return poly([pt(X, y0, z0), pt(X, y1, z0), pt(X, y1, z1), pt(X, y0, z1)], fill);
  }

  function faceY(Y, x0, x1, z0, z1, fill) {
    return poly([pt(x0, Y, z0), pt(x1, Y, z0), pt(x1, Y, z1), pt(x0, Y, z1)], fill);
  }

  // 顶面的铺装缝：把顶面分成 2×2
  function seams(x, y, z, w, d, stroke) {
    const t0 = pt(x, y, z);
    const t1 = pt(x + w, y, z);
    const t2 = pt(x + w, y + d, z);
    const t3 = pt(x, y + d, z);
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const line = (a, b) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`;
    return `<g stroke="${stroke}" stroke-width="0.6" opacity="0.55">${line(m(t0, t1), m(t3, t2))}${line(m(t0, t3), m(t1, t2))}</g>`;
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 扇形叶片（屏幕坐标）：基点 (cx, cy)，张角 a0→a1，外缘半径 r，中间带一道缺口
  function fan(cx, cy, r, a0, a1, fill, vein, notch) {
    const k = 14,
      out = [];
    for (let i = 0; i <= k; i++) {
      const t = i / k,
        a = a0 + (a1 - a0) * t,
        rr = r * (1 - (notch || 0) * Math.max(0, 1 - Math.abs(t - 0.5) * 6));
      out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    let v = "";
    for (let i = 1; i < k; i += 1) {
      v += `<line x1="${n(cx)}" y1="${n(cy)}" x2="${n(cx + (out[i][0] - cx) * 0.9)}" y2="${n(cy + (out[i][1] - cy) * 0.9)}"/>`;
    }
    return (
      `<path d="M${n(cx)} ${n(cy)} ${out.map((p) => "L" + xy(p)).join(" ")} Z" fill="${fill}" stroke="${C.dark}" stroke-width="0.8" stroke-linejoin="round"/>` +
      `<g stroke="${vein}" stroke-width="0.7" opacity="0.75">${v}</g>`
    );
  }

  // 一棵“扇叶”树：几根弯曲的枝，顶端各托着几片扇形叶片
  function tree(x, y, z, seed, scale) {
    const o = pt(x, y, z),
      r = rng(seed),
      s = scale || 1;
    const stems = [],
      leaves = [];
    const count = 2 + Math.floor(r() * 2);
    for (let b = 0; b < count; b++) {
      const a = -Math.PI / 2 + (r() - 0.5) * 2.2,
        len = (28 + r() * 20) * s,
        tx = o[0] + Math.cos(a) * len,
        ty = o[1] + Math.sin(a) * len,
        mx = o[0] + Math.cos(a) * len * 0.5 + (r() - 0.5) * 16 * s,
        my = o[1] + Math.sin(a) * len * 0.5;
      stems.push(
        `<path d="M${xy(o)} Q${n(mx)} ${n(my)} ${n(tx)} ${n(ty)}" fill="none" stroke="${C.leaf.stem}" stroke-width="${n(3 * s)}" stroke-linecap="round"/>`
      );
      const nl = 2 + Math.floor(r() * 2);
      for (let l = 0; l < nl; l++) {
        const base = a + (r() - 0.5) * 1.5,
          spread = 0.5 + r() * 0.35,
          rr = (15 + r() * 11) * s,
          pink = r() < 0.62;
        leaves.push(
          fan(tx, ty, rr, base - spread, base + spread, pink ? (r() < 0.5 ? C.leaf.pink : C.leaf.blush) : C.leaf.slate, pink ? C.leaf.vein : C.leaf.pinkVein, 0.16)
        );
      }
    }
    return `<g>${stems.join("")}${leaves.join("")}</g>`;
  }

  // 背影小人（屏幕坐标，原点在脚下）
  function person(look) {
    const family = look === "family";
    const robe = family ? "#f7e3bd" : "#fbf8ff";
    const hair = family ? "#6b4a3a" : "#2b2233";
    const shine = family ? "#8f6a57" : "#514566";
    return (
      `<g class="person">` +
      `<ellipse cx="0" cy="1.5" rx="13" ry="4.5" fill="rgba(0,0,0,0.4)"/>` +
      `<path d="M-10.5 0 Q-9 -26 -5.5 -36 L5.5 -36 Q9 -26 10.5 0 Z" fill="${robe}" stroke="#1e2978" stroke-width="0.8"/>` +
      (family ? "" : `<path d="M-6 -47 Q-7.6 -34 -6.4 -21 L6.4 -21 Q7.6 -34 6 -47 Z" fill="${hair}"/>`) +
      `<rect x="-2.6" y="-39" width="5.2" height="4.5" fill="#f2dfd3"/>` +
      `<circle cx="0" cy="-44.5" r="7" fill="${hair}"/>` +
      `<path d="M-4.6 -48.6 Q-2 -50.6 1.5 -49.8" fill="none" stroke="${shine}" stroke-width="1.4" stroke-linecap="round"/>` +
      (family ? `<circle cx="0" cy="-52.6" r="3.4" fill="${hair}"/>` : "") +
      `</g>`
    );
  }

  // 按钮上的头像
  function avatar(look) {
    const family = look === "family";
    const hair = family ? "#6b4a3a" : "#2b2233";
    const robe = family ? "#f7e3bd" : "#fbf8ff";
    return (
      `<svg class="avatar" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">` +
      `<circle cx="10" cy="10" r="9.5" fill="#d1c3e3"/>` +
      `<path d="M3 20 Q3.5 13.5 10 13.5 Q16.5 13.5 17 20 Z" fill="${robe}"/>` +
      `<circle cx="10" cy="8.4" r="4.6" fill="#f2dfd3"/>` +
      `<path d="M5.4 8.4 Q5.2 3.2 10 3.2 Q14.8 3.2 14.6 8.4 Q12.5 5.6 8.5 6 Q6.2 6.3 5.4 8.4 Z" fill="${hair}"/>` +
      (family ? `<circle cx="10" cy="3.4" r="2" fill="${hair}"/>` : "") +
      `</svg>`
    );
  }

  // 立在地上的道具（屏幕坐标，原点在脚下）
  const PROPS = {
    calendar: () =>
      `<rect x="-17" y="-50" width="34" height="36" rx="3" fill="#fbf8ff" stroke="${C.path.line}" stroke-width="1"/>` +
      `<path d="M-17 -47 a3 3 0 0 1 3 -3 h28 a3 3 0 0 1 3 3 v7 h-34 z" fill="#f0b49d"/>` +
      `<rect x="-10" y="-54" width="4" height="7" rx="2" fill="#8b7e9c"/><rect x="6" y="-54" width="4" height="7" rx="2" fill="#8b7e9c"/>` +
      [0, 1, 2]
        .map((r) => [0, 1, 2, 3].map((c) => `<rect x="${n(-13 + c * 7.2)}" y="${-34 + r * 6.5}" width="4.2" height="4.2" rx="0.8" fill="#d1c3e3"/>`).join(""))
        .join(""),
    pill: () =>
      `<rect x="-11" y="-46" width="22" height="46" rx="11" fill="#fbf8ff" stroke="${C.path.line}" stroke-width="1"/>` +
      `<path d="M-11 -23 v-12 a11 11 0 0 1 22 0 v12 z" fill="#f0b49d"/>`,
    bill: () =>
      `<path d="M-15 -58 h30 v46 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z" fill="#fbf8ff" stroke="${C.path.line}" stroke-width="1" stroke-linejoin="round"/>` +
      `<path d="M-8 -48 h16 M-8 -41 h16 M-8 -34 h8" stroke="#8b7e9c" stroke-width="1.6" stroke-linecap="round"/>` +
      `<circle cx="7" cy="-29" r="7" fill="#f7e3bd" stroke="#b8905a" stroke-width="1"/>` +
      `<text x="7" y="-25.6" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b4a1f">¥</text>`,
    microscope: () =>
      `<path d="M-20 0 h40 l-7 -7 h-26 z" fill="#5c6ca9" stroke="${C.path.line}" stroke-width="0.8" stroke-linejoin="round"/>` +
      `<path d="M12 -7 q6 -22 -4 -34" fill="none" stroke="#4c5c8f" stroke-width="6" stroke-linecap="round"/>` +
      `<rect x="-15" y="-21" width="24" height="5" rx="1" fill="#8b7e9c"/>` +
      `<path d="M-7 -27 l4 -6 h6 l4 6 z" fill="#d1c3e3"/>` +
      `<g transform="rotate(16)"><rect x="-7" y="-52" width="12" height="26" rx="2" fill="#fbf8ff" stroke="${C.path.line}" stroke-width="0.8"/><rect x="-8.5" y="-58" width="15" height="8" rx="2" fill="#f0b49d" stroke="${C.path.line}" stroke-width="0.8"/></g>`,
    dna: () => {
      const a = [],
        b = [],
        rungs = [];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30,
          y = -t * 62,
          x = Math.sin(t * Math.PI * 3) * 9;
        a.push([x, y]);
        b.push([-x, y]);
        if (Math.abs(x) > 4) rungs.push(`<line x1="${n(x)}" y1="${n(y)}" x2="${n(-x)}" y2="${n(y)}" stroke="#d1c3e3" stroke-width="1.6"/>`);
      }
      return (
        `<g>${rungs.join("")}` +
        `<path d="M${a.map(xy).join(" L")}" fill="none" stroke="#f0b49d" stroke-width="2.6" stroke-linecap="round"/>` +
        `<path d="M${b.map(xy).join(" L")}" fill="none" stroke="#fbf8ff" stroke-width="2.6" stroke-linecap="round"/></g>`
      );
    },
    lamp: (prefix) =>
      `<circle cx="0" cy="-72" r="34" fill="url(#${prefix}warm)"/>` +
      `<ellipse cx="0" cy="0" rx="11" ry="4" fill="#4c5c8f"/>` +
      `<rect x="-2" y="-60" width="4" height="60" fill="#8b7e9c"/>` +
      `<path d="M-9 -60 h18 l3 4 h-24 z" fill="#5c6ca9" stroke="${C.path.line}" stroke-width="0.8"/>` +
      `<circle cx="0" cy="-72" r="9" fill="#f7e3bd" stroke="#b8905a" stroke-width="1"/>` +
      `<path d="M-3 -83 h6" stroke="#8b7e9c" stroke-width="3" stroke-linecap="round"/>`,
    shield: () =>
      `<path d="M0 -62 l21 8 v20 q0 20 -21 30 q-21 -10 -21 -30 v-20 z" fill="#5c6ca9" stroke="${C.path.line}" stroke-width="1" stroke-linejoin="round"/>` +
      `<path d="M0 -52 l11 4 v12 q0 10 -11 16 q-11 -6 -11 -16 v-12 z" fill="#8b7e9c"/>` +
      `<path d="M-6 -33 l4.5 4.5 l9 -10" fill="none" stroke="#f7e3bd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    heart: () =>
      `<path d="M0 -8 C-22 -26 -14 -48 0 -36 C14 -48 22 -26 0 -8 Z" fill="#f0b49d" stroke="${C.path.line}" stroke-width="1" stroke-linejoin="round"/>`,
    hospital: () =>
      `<rect x="-24" y="-60" width="48" height="60" fill="#fbf8ff" stroke="${C.path.line}" stroke-width="1"/>` +
      `<rect x="-24" y="-60" width="48" height="11" fill="#d6a3b0"/>` +
      `<rect x="-9" y="-80" width="18" height="20" rx="3" fill="#f7e3bd" stroke="${C.path.line}" stroke-width="1"/>` +
      `<path d="M-3 -77 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 v-6 h5 z" fill="#e2707f"/>` +
      [0, 1]
        .map((r) => [0, 1, 2].map((c) => `<rect x="${-19 + c * 15}" y="${-43 + r * 14}" width="9" height="9" rx="1" fill="#d1c3e3"/>`).join(""))
        .join("") +
      `<rect x="-6" y="-18" width="12" height="18" rx="1" fill="#8b7e9c"/>`,
    signpost: () =>
      `<rect x="-2" y="-72" width="4" height="72" fill="#8b7e9c" stroke="${C.path.line}" stroke-width="0.6"/>` +
      `<g stroke="${C.path.line}" stroke-width="0.8" stroke-linejoin="round"><path d="M-4 -70 h34 l9 8 l-9 8 h-34 z" fill="#f7e3bd"/><path d="M4 -52 h-22 l-9 8 l9 8 h22 z" fill="#f3d7a1"/></g>` +
      `<text x="12" y="-60" text-anchor="middle" font-size="13" font-weight="700" fill="#4c5c8f">?</text>` +
      `<text x="-13" y="-42" text-anchor="middle" font-size="13" font-weight="700" fill="#4c5c8f">?</text>`,
  };

  function prop(type, x, y, z, prefix) {
    const make = PROPS[type];
    if (!make) return "";
    const o = pt(x, y, z);
    return `<g class="prop prop-${type}" transform="translate(${xy(o)})">${make(prefix)}</g>`;
  }

  // 场景特效里飘落的小图标
  const GLYPHS = {
    question: () =>
      `<text y="6" text-anchor="middle" font-size="20" font-weight="700" fill="#f0b49d" stroke="${C.dark}" stroke-width="0.5">?</text>`,
    pill: () =>
      `<g transform="rotate(-35)"><rect x="-10" y="-4.5" width="20" height="9" rx="4.5" fill="#fbf8ff" stroke="${C.dark}" stroke-width="0.6"/><path d="M0 -4.5 h5.5 a4.5 4.5 0 0 1 0 9 H0 z" fill="#f0b49d"/></g>`,
    coin: () =>
      `<circle r="8" fill="#f7e3bd" stroke="#b8905a" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9" font-weight="700" fill="#6b4a1f">¥</text>`,
  };

  RD.iso = { U, pt, n, poly, box, seams, stairsX, stairsY, archX, archY, faceX, faceY, tree, person, avatar, prop, glyph: (t) => (GLYPHS[t] ? GLYPHS[t]() : ""), C };
})();
