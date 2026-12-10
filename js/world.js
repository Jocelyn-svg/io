/* 等距世界：根据步骤列表生成两条并行的阶梯路，并负责镜头、明暗与角色 */
(function () {
  const RD = window.RD;
  const iso = RD.iso;
  const U = RD.U;
  const n = iso.n;
  const LANES = ["left", "right"];

  // 网格参数（单位：格）。两条路互为镜像：先向外走长长的一段，再折回短的一段，每两步向外漂移半格
  const S = { p1: 5.5, p2: 5, e: 3.5, size: 2.4, drop: 0.7, stairs: 5, stairLen: 0.28, w: 1.3, depth: 7 };

  // 每一步在两条路上各有一个落脚平台
  function landings(count) {
    const out = [];
    let L = { x: -S.e / 2, y: S.e / 2 };
    let R = { x: S.e / 2, y: -S.e / 2 };
    for (let i = 0; i < count; i++) {
      const z = -S.drop * i;
      out.push({ left: { x: L.x, y: L.y, z }, right: { x: R.x, y: R.y, z } });
      if (i % 2 === 0) {
        L = { x: L.x, y: L.y + S.p1 };
        R = { x: R.x + S.p1, y: R.y };
      } else {
        L = { x: L.x + S.p2, y: L.y };
        R = { x: R.x, y: R.y + S.p2 };
      }
    }
    return out;
  }

  // 平台之间的一段路：先平走，再下台阶，落到下一平台的高度
  function walkway(P, Q) {
    const axis = Math.abs(Q.x - P.x) > 0.1 ? "x" : "y";
    const half = S.size / 2;
    const w = S.w;
    const gap = (axis === "x" ? Q.x - P.x : Q.y - P.y) - S.size;
    const flat = Math.max(0, gap - S.stairs * S.stairLen);
    let s = "";
    if (axis === "x") {
      const x0 = P.x + half;
      if (flat > 0.05) s += iso.box(x0, Q.y - w / 2, P.z - 0.4, flat, w, 0.4);
      s += iso.stairsX(x0 + flat, Q.y, P.z, w, S.stairs, S.stairLen, S.drop / S.stairs);
    } else {
      const y0 = P.y + half;
      if (flat > 0.05) s += iso.box(Q.x - w / 2, y0, P.z - 0.4, w, flat, 0.4);
      s += iso.stairsY(Q.x, y0 + flat, P.z, w, S.stairs, S.stairLen, S.drop / S.stairs);
    }
    return s;
  }

  // 道具槽位（相对平台中心的网格偏移）。偶数步的来路在左后方、奇数步在右后方，槽位避开来路与去路
  const SLOTS = {
    even: [
      [-0.03, -0.78],
      [-0.5, 0.5],
      [0.2, 0.7],
      [-0.38, -0.38],
    ],
    odd: [
      [-0.78, -0.03],
      [0.5, -0.5],
      [0.7, 0.2],
      [-0.38, -0.38],
    ],
  };

  // 场景特效：围绕平台飘落的小图标，或角色身后的一团暖光
  function fxMarkup(type, step, p, prefix) {
    const c = iso.pt(p.x, p.y, p.z);
    if (type === "light") {
      return `<g class="fx" data-step="${step}" aria-hidden="true"><ellipse class="halo" cx="${n(c[0])}" cy="${n(c[1] - 24)}" rx="130" ry="86" fill="url(#${prefix}warm)"/></g>`;
    }
    const items = [];
    for (let i = 0; i < 10; i++) {
      // 用取模把图标打散在平台上方，避免排成一条线
      const x = c[0] - 105 + ((i * 67 + 13) % 210);
      const y = c[1] - 14 - ((i * 29 + 7) % 44);
      items.push(
        `<g transform="translate(${n(x)} ${n(y)})"><g class="drop" style="--d:${(-i * 0.27).toFixed(2)}s">${iso.glyph(type)}</g></g>`
      );
    }
    return `<g class="fx" data-step="${step}" aria-hidden="true">${items.join("")}</g>`;
  }

  function laneMarkup(k, data, land, prefix) {
    const key = LANES[k];
    const half = S.size / 2;
    const look = data.perspectives[k].look || (k === 0 ? "patient" : "family");
    const out = [];
    for (let i = 0; i < land.length; i++) {
      const p = land[i][key];
      const scene = data.steps[i].scene || {};
      const outer = i % 2 === 1;
      if (i > 0) out.push(walkway(land[i - 1][key], p));

      // 外后方的立柱，顶上种一棵树。第一步没有来路，也放在外侧
      const pillarOuter = outer || i === 0;
      const px = p.x - (pillarOuter === (k === 0) ? 1.3 : 0.3);
      const py = p.y - (pillarOuter === (k === 0) ? 0.3 : 1.3);
      out.push(iso.box(px - 0.7, py - 0.7, p.z - S.depth, 1.4, 1.4, S.depth + 1.1, iso.C.pillar));
      out.push(iso.tree(px, py, p.z + 1.1, i * 13 + k * 101 + 7, 1.2));

      // 落脚平台：一个高大的方块，顶面有铺装缝，没有路经过的那面侧面开拱门
      out.push(iso.box(p.x - half, p.y - half, p.z - S.depth, S.size, S.size, S.depth));
      out.push(iso.seams(p.x - half, p.y - half, p.z, S.size, S.size, "#dcd7e8"));
      const floor = p.z - 3.7;
      if ((i % 2 === 0) !== (k === 0)) out.push(iso.archX(p.x + half, p.y - 0.55, p.y + 0.55, floor, 2.5, "#2f378f"));
      else out.push(iso.archY(p.y + half, p.x - 0.55, p.x + 0.55, floor, 2.5, "#1a2178"));

      // 道具：右路把槽位左右镜像
      const slots = SLOTS[outer ? "odd" : "even"].map(([a, b]) => (k === 0 ? [a, b] : [b, a]));
      (scene.props || []).slice(0, 4).forEach((t, j) => out.push(iso.prop(t, p.x + slots[j][0], p.y + slots[j][1], p.z, prefix)));

      if (scene.fx) out.push(fxMarkup(scene.fx, i, p, prefix));
    }
    return (
      `<g class="lane" data-lane="${k}"><g class="struct">${out.join("")}</g>` +
      `<g class="walker"><g class="bob">${iso.person(look)}</g></g></g>`
    );
  }

  // 生成一整个世界的 SVG 内容。封面和舞台各挂一份，prefix 用来区分渐变 id
  RD.worldMarkup = function (data, prefix) {
    const land = landings(data.steps.length);
    const lanes = LANES.slice(0, Math.min(2, data.perspectives.length)).map((key, k) => laneMarkup(k, data, land, prefix));
    return (
      `<defs><radialGradient id="${prefix}warm">` +
      `<stop offset="0" stop-color="#f7e3bd" stop-opacity="0.85"/>` +
      `<stop offset="0.5" stop-color="#f0b49d" stop-opacity="0.35"/>` +
      `<stop offset="1" stop-color="#f0b49d" stop-opacity="0"/></radialGradient></defs>` +
      lanes.join("")
    );
  };

  // 绑定到一个 <svg> 上：镜头（viewBox）、明暗、角色
  RD.createWorld = function (svg, data) {
    const land = landings(data.steps.length);
    const lanes = [...svg.querySelectorAll(".lane")];
    const fxs = [...svg.querySelectorAll(".fx")];
    const walkers = [...svg.querySelectorAll(".walker")];
    const vb = { x: 0, y: 0, w: 100, h: 100 };
    let raf = 0;
    let walkTimer = 0;
    let lastCam = null;

    const center = (step, k) => {
      const p = land[step][LANES[k]];
      return iso.pt(p.x, p.y, p.z);
    };

    function setVB(v) {
      Object.assign(vb, v);
      svg.setAttribute("viewBox", `${n(v.x)} ${n(v.y)} ${n(v.w)} ${n(v.h)}`);
    }

    function size() {
      const r = svg.getBoundingClientRect();
      return { W: r.width || window.innerWidth, H: r.height || window.innerHeight };
    }

    // 故事镜头：默认把当前平台放在靠左（或靠右）的位置，给气泡留出另一侧；
    // 传入 cam 时按指定的缩放与锚点取景（数据面板占据右侧时用）
    function viewFor(step, k, cam) {
      const { W, H } = size();
      const mobile = W < 900;
      const c = center(step, k);
      const s = cam ? cam.s : mobile ? 0.78 : 0.62;
      const ax = cam ? cam.ax : mobile ? 0.5 : k % 2 === 0 ? 0.27 : 0.73;
      const ay = cam ? cam.ay : mobile ? 0.26 : 0.47;
      const w = W * s;
      const h = H * s;
      return { x: c[0] - ax * w, y: c[1] - ay * h, w, h };
    }

    // 封面镜头：两条路的起点落在卡片下方，树梢不碰到署名行；只有一条路时对准它
    function introView() {
      const { W, H } = size();
      const s = W < 900 ? 500 / W : 880 / W;
      const w = W * s;
      const h = H * s;
      const a = center(0, 0);
      const cx = lanes.length === 1 ? (a[0] + center(1, 0)[0]) / 2 : 0;
      return { x: cx - w / 2, y: -0.76 * h, w, h };
    }

    function fly(to, animate) {
      cancelAnimationFrame(raf);
      const dur = animate && !RD.reduce ? 1300 : 0;
      if (!dur) return setVB(to);
      const from = Object.assign({}, vb);
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setVB({
          x: from.x + (to.x - from.x) * e,
          y: from.y + (to.y - from.y) * e,
          w: from.w + (to.w - from.w) * e,
          h: from.h + (to.h - from.h) * e,
        });
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    function place(w, at) {
      w.style.transition = "none";
      w.style.transform = `translate(${n(at[0])}px, ${n(at[1])}px)`;
      w.classList.remove("walking");
    }

    // 角色走入当前平台：第一步从画面上方走进来，之后沿着来路走过来
    function walk(step, animate) {
      clearTimeout(walkTimer);
      walkers.forEach((w, k) => {
        const c = center(step, k);
        if (!animate || RD.reduce) return place(w, c);
        let from;
        if (step === 0) from = [c[0], c[1] - 2.5 * U];
        else {
          const pc = center(step - 1, k);
          from = [c[0] + (pc[0] - c[0]) * 0.55, c[1] + (pc[1] - c[1]) * 0.55];
        }
        place(w, from);
        void w.getBoundingClientRect();
        w.style.transition = "transform calc(var(--1s) * 1.25) var(--ease)";
        w.style.transform = `translate(${n(c[0])}px, ${n(c[1])}px)`;
        w.classList.add("walking");
      });
      walkTimer = setTimeout(() => walkers.forEach((w) => w.classList.remove("walking")), 1300);
    }

    return {
      center,
      viewFor,
      // 故事中的某一步：镜头移动、另一条路压暗、特效开启；换到新的一步时角色走入
      story(step, k, animate, walkIn, cam) {
        lastCam = cam || null;
        fly(viewFor(step, k, lastCam), animate);
        lanes.forEach((g, i) => g.classList.toggle("dim", i !== k));
        fxs.forEach((f) => f.classList.toggle("on", Number(f.getAttribute("data-step")) === step));
        walk(step, !!walkIn);
      },
      intro() {
        cancelAnimationFrame(raf);
        setVB(introView());
        lanes.forEach((g) => g.classList.remove("dim"));
        fxs.forEach((f) => f.classList.remove("on"));
        walkers.forEach((w, k) => place(w, center(0, k)));
      },
      // 窗口尺寸变化：镜头直接跳到位，不做动画
      resize(current) {
        cancelAnimationFrame(raf);
        if (!current) return setVB(introView());
        setVB(viewFor(current.step, current.persp, lastCam));
        walkers.forEach((w, k) => place(w, center(current.step, k)));
      },
    };
  };
})();
