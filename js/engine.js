/* 步骤引擎：封面、章节面板、叙事气泡、来源抽屉、目录、键盘与 hash 路由 */
(function () {
  const RD = window.RD;
  const data = window.STORY_DATA;
  const $ = (id) => document.getElementById(id);
  const fmt = RD.fmt;
  const esc = RD.esc;

  if (!data || !Array.isArray(data.steps) || !data.steps.length || !Array.isArray(data.perspectives) || !data.perspectives.length) {
    document.body.innerHTML = '<p style="padding:40px">data/story.js 里缺少 steps 或 perspectives，无法启动。</p>';
    return;
  }

  // 系统设置了“减少动效”时，镜头与入场都不做动画
  RD.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const N = data.steps.length;
  // 世界里最多铺两条路：左、右各一条
  const persps = data.perspectives.slice(0, 2);
  const single = persps.length < 2;
  const chapters = data.meta.chapters || [];
  const isDraft = !!data.meta.draft;
  const state = { mode: "intro", step: 0, persp: 0, deep: null, trigger: null, toc: false };
  let timers = [];
  let storyWorld = null;
  let introWorld = null;

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  const lookOf = (p, i) => p.look || (i ? "family" : "patient");
  const chapterOf = (step) => chapters.find((c) => c.id === step.chapter) || {};
  const kindOf = (step) => step.kind || (step.text ? "text" : "panel");
  const current = () => data.steps[state.step];
  const draftTag = () => (isDraft ? '<p><span class="sample">文案为草稿 · 待审定</span></p>' : "");

  const el = {
    brand: $("brand"),
    toplink: $("toplink"),
    intro: $("intro"),
    introWorld: $("introWorld"),
    title: $("title"),
    dek: $("dek"),
    byline: $("byline"),
    prompt: $("prompt"),
    choices: $("choices"),
    selectHint: $("selectHint"),
    introSample: $("introSample"),
    stage: $("stage"),
    storyWorld: $("storyWorld"),
    bubbles: $("bubbles"),
    panel: $("panel"),
    hud: $("hud"),
    badge: $("badge"),
    switch: $("switch"),
    switchLabel: $("switchLabel"),
    switchBtn: $("switchBtn"),
    navbar: $("navbar"),
    prevBtn: $("prevBtn"),
    nextBtn: $("nextBtn"),
    nextLabel: $("nextLabel"),
    counters: [$("counterLeft"), $("counterMid"), $("counterRight")],
    tocBtn: $("tocBtn"),
    toc: $("toc"),
    tocList: $("tocList"),
    tocClose: $("tocClose"),
    deep: $("deep"),
    deepBody: $("deepBody"),
    deepClose: $("deepClose"),
    live: $("live"),
    outro: $("outro"),
  };

  /* ---------- 封面 ---------- */
  function renderIntro() {
    const m = data.meta;
    document.title = m.title.replace(/\n/g, "");
    el.brand.textContent = m.brand || "";
    el.brand.hidden = !m.brand;
    // 标题里的换行符用来手动断行
    el.title.innerHTML = esc(m.title).replace(/\n/g, "<br>");
    el.dek.textContent = m.dek || "";
    el.byline.textContent = m.byline || "";
    el.prompt.innerHTML = fmt(m.prompt || "");
    el.selectHint.textContent = single ? "" : m.selectHint || "选择一个视角开始";
    el.introSample.hidden = !isDraft;
    // 只有一条路时，按钮上直接写“开始阅读”
    el.choices.innerHTML = persps
      .map((p, i) => `${i ? '<span class="and">和</span>' : ""}<button class="btn" type="button" data-persp="${i}">${single ? "" : RD.iso.avatar(lookOf(p, i))}${esc(single ? m.selectHint || "开始阅读" : p.label)}</button>`)
      .join("");
  }

  /* ---------- 片尾 ---------- */
  function renderOutro() {
    const o = data.outro || {};
    const ps = (arr) => (arr || []).map((p) => `<p>${fmt(p)}</p>`).join("");
    const list = (arr) => (arr || []).map((s) => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>` : esc(s.label)}</li>`).join("");
    el.outro.innerHTML =
      `<h2 id="outroTitle">${esc(o.title || "写在后面")}</h2>` +
      ps(o.summary) +
      draftTag() +
      (o.methodology && o.methodology.length ? `<h2>关于这组数据</h2>${ps(o.methodology)}` : "") +
      (o.sources && o.sources.length ? `<h2>数据来源</h2><ul>${list(o.sources)}</ul>` : "") +
      (o.credits ? `<h2>制作</h2>${ps(o.credits)}` : "") +
      '<button class="btn back" type="button" id="backBtn">回到故事</button>';
    $("backBtn").addEventListener("click", () => start(state.persp, { step: state.step, jump: true }));
  }

  /* ---------- 进入故事 ---------- */
  function start(k, opts) {
    opts = opts || {};
    state.mode = "story";
    state.persp = k;
    document.body.classList.add("locked", "story");
    el.intro.hidden = true;
    el.stage.hidden = false;
    // 只有一条路时，不显示视角徽章与切换按钮
    el.hud.hidden = single;
    el.navbar.hidden = false;
    window.scrollTo(0, 0);
    go(opts.step || 0, { animate: !opts.jump });
  }

  function go(i, o) {
    o = o || {};
    const idx = Math.max(0, Math.min(N - 1, i));
    const step = data.steps[idx];
    const animate = !!o.animate;
    const changed = idx !== state.step;
    const isPanel = kindOf(step) === "panel";
    state.step = idx;
    if (isPanel) renderPanel(step);
    else {
      el.panel.hidden = true;
      renderBubbles(animate);
    }
    storyWorld.story(idx, state.persp, animate, changed, camera(kindOf(step)));
    updateHud();
    writeHash();
    announce();
  }

  // 镜头：数据面板占据右侧时，把当前的落脚平台留在面板左侧的窄条里
  function camera(kind) {
    const W = window.innerWidth;
    if (W < 900) return kind === "panel" ? { s: 0.9, ax: 0.5, ay: 0.2 } : { s: 0.78, ax: 0.5, ay: 0.26 };
    if (kind !== "panel") return { s: 0.62, ax: 0.27, ay: 0.47 };
    const strip = el.panel.getBoundingClientRect().left - 8;
    return { s: Math.max(0.62, Math.min(1.05, 192 / (0.5 * strip))), ax: strip / 2 / W, ay: 0.52 };
  }

  // 换步时收起抽屉
  function navigate(step) {
    closeDeep();
    go(step, { animate: true });
  }

  function next() {
    if (state.mode !== "story") return;
    if (state.step >= N - 1) return showOutro();
    navigate(state.step + 1);
  }

  function prev() {
    if (state.mode !== "story" || state.step === 0) return;
    navigate(state.step - 1);
  }

  function setPersp(k) {
    if (k === state.persp) return;
    state.persp = k;
    go(state.step, { animate: true });
  }

  /* ---------- 界面：叙事气泡 ---------- */
  function renderBubbles(animate) {
    clearTimers();
    // text 可以直接是段落数组（单一叙述者），也可以按视角分组
    const t = current().text || [];
    const arr = Array.isArray(t) ? t : t[persps[state.persp].id] || t[persps[0].id] || [];
    el.bubbles.innerHTML = arr.map((s) => `<p class="bubble">${fmt(s)}</p>`).join("");
    const nodes = el.bubbles.querySelectorAll(".bubble");
    if (!animate || RD.reduce) {
      nodes.forEach((b) => b.classList.add("in"));
      return;
    }
    // 等镜头落定后，气泡逐条浮现
    nodes.forEach((b, i) => later(() => b.classList.add("in"), 650 + i * 380));
  }

  /* ---------- 界面：数据面板 ---------- */
  function renderPanel(step) {
    clearTimers();
    el.bubbles.innerHTML = "";
    const ch = chapterOf(step);
    const kicker = [ch.label, ch.title].filter(Boolean).join("　") + (ch.sub ? "　·　" + ch.sub : "");
    const hasNotes = (step.sources && step.sources.length) || (step.notes && step.notes.length);
    el.panel.className = "panel" + (step.wide ? " wide" : "");
    el.panel.innerHTML =
      `<header class="panel-head"><p class="kicker">${esc(kicker)}</p><h2 id="panelTitle">${esc(step.title || "")}</h2>${step.lead ? `<p class="lead">${fmt(step.lead)}</p>` : ""}</header>` +
      `<div class="panel-body" id="panelBody">${RD.render(step.blocks)}</div>` +
      (hasNotes ? '<footer class="panel-foot"><button class="btn ghost small" type="button" id="srcBtn">数据来源与口径</button></footer>' : "");
    el.panel.hidden = false;
    el.panel.scrollTop = 0;
    // 重新触发一次入场动画
    void el.panel.offsetWidth;
    el.panel.classList.add("enter");
    RD.mount($("panelBody"), step.blocks || []);
    if (hasNotes) $("srcBtn").addEventListener("click", (e) => openSources(step, e.currentTarget));
  }

  function updateHud() {
    const p = persps[state.persp];
    el.badge.innerHTML = RD.iso.avatar(lookOf(p, state.persp)) + esc(p.label);
    el.stage.dataset.side = state.persp % 2 === 0 ? "right" : "left";
    if (!single) {
      const q = persps[(state.persp + 1) % persps.length];
      const name = `切换到${q.label}`;
      el.switch.hidden = false;
      el.switchLabel.textContent = name;
      el.switchBtn.innerHTML = RD.iso.avatar(lookOf(q, (state.persp + 1) % persps.length)) + esc(q.label);
      el.switchBtn.setAttribute("aria-label", `${name}视角`);
    } else {
      el.switch.hidden = true;
    }
    const c = `${state.step + 1} / ${N}`;
    el.counters.forEach((x) => (x.textContent = c));
    el.prevBtn.disabled = state.step === 0;
    el.nextLabel.textContent = state.step === N - 1 ? "看总结" : "下一步";
  }

  function announce() {
    const step = current();
    el.live.textContent = `第 ${state.step + 1} 步，共 ${N} 步：${step.title || chapterOf(step).title || ""}`;
  }

  /* ---------- 抽屉：某一页的数据来源与口径 ---------- */
  function openSources(step, trigger) {
    state.trigger = trigger || null;
    const list = (arr) => (arr && arr.length ? `<ul class="src-list">${arr.map((s) => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>` : esc(s.label)}</li>`).join("")}</ul>` : "<p>这一页暂无来源条目。</p>");
    el.deepBody.innerHTML =
      `<p class="kicker">数据来源与口径</p><h2 id="deepTitle">${esc(step.title || "")}</h2><h3>来源</h3>${list(step.sources)}` +
      (step.notes && step.notes.length ? `<h3>口径与说明</h3>${step.notes.map((x) => `<p>${fmt(x)}</p>`).join("")}` : "");
    openDrawer();
  }

  // 文字里 [[文字|id]] 引用的深潜面板
  function openDeep(id, trigger) {
    const d = data.deep && data.deep[id];
    if (!d) return;
    state.trigger = trigger || null;
    el.deepBody.innerHTML = `<h2 id="deepTitle">${esc(d.title)}</h2>` + (d.blocks || []).map((b) => RD.render([b])).join("") + (d.source ? `<p class="src">数据来源：${esc(d.source)}</p>` : "");
    openDrawer();
  }

  function openDrawer() {
    RD.mount(el.deepBody, []);
    el.deep.classList.add("open");
    el.deep.setAttribute("aria-hidden", "false");
    el.deep.scrollTop = 0;
    state.deep = true;
    el.deepClose.focus();
  }

  function closeDeep() {
    if (!state.deep) return;
    state.deep = null;
    el.deep.classList.remove("open");
    el.deep.setAttribute("aria-hidden", "true");
    if (state.trigger && document.contains(state.trigger)) state.trigger.focus();
  }

  // 焦点留在抽屉或目录里
  function trap(e, box) {
    const f = [...box.querySelectorAll("button, a[href]")].filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- 目录 ---------- */
  function renderToc() {
    el.tocList.innerHTML = chapters
      .map((c) => {
        const items = data.steps.map((s, i) => [s, i]).filter(([s]) => chapterOf(s).id === c.id);
        if (!items.length) return "";
        return `<li><p class="toc-ch"><span class="no">${esc(c.label)}</span>${esc(c.title)}</p><ol>${items
          .map(([s, i]) => `<li><button type="button" data-step="${i}"><span class="no">${i + 1}</span>${esc(s.title || "")}</button></li>`)
          .join("")}</ol></li>`;
      })
      .join("");
  }

  function setToc(open) {
    state.toc = open;
    el.toc.hidden = !open;
    el.tocBtn.setAttribute("aria-expanded", String(open));
    if (!open) return;
    el.tocList.querySelectorAll("[data-step]").forEach((b) => b.classList.toggle("cur", Number(b.getAttribute("data-step")) === state.step));
    const cur = el.tocList.querySelector(".cur");
    (cur || el.tocClose).focus({ preventScroll: true });
  }

  /* ---------- 片尾 ---------- */
  function showOutro() {
    closeDeep();
    clearTimers();
    state.mode = "outro";
    document.body.classList.remove("locked", "story");
    el.stage.hidden = true;
    el.hud.hidden = true;
    el.navbar.hidden = true;
    el.outro.scrollIntoView();
    el.outro.focus({ preventScroll: true });
  }

  /* ---------- 地址栏记录进度，刷新后停在原处 ---------- */
  function writeHash() {
    const h = `#${state.step + 1}-${persps[state.persp].id}`;
    if (location.hash === h) return;
    try {
      history.replaceState(null, "", h);
    } catch (err) {
      /* 个别环境不允许改写地址，忽略即可 */
    }
  }

  function readHash() {
    const m = /^#(\d+)(?:-([\w-]+))?$/.exec(location.hash);
    if (!m) return null;
    const step = Number(m[1]) - 1;
    const k = m[2] ? persps.findIndex((p) => p.id === m[2]) : 0;
    return step >= 0 && step < N && k >= 0 ? { step, k } : null;
  }

  /* ---------- 启动 ---------- */
  function init() {
    renderIntro();
    renderOutro();
    renderToc();
    el.introWorld.innerHTML = RD.worldMarkup(data, "i");
    el.storyWorld.innerHTML = RD.worldMarkup(data, "s");
    introWorld = RD.createWorld(el.introWorld, data);
    storyWorld = RD.createWorld(el.storyWorld, data);
    introWorld.intro();

    el.choices.addEventListener("click", (e) => {
      const b = e.target.closest("[data-persp]");
      if (b) start(Number(b.getAttribute("data-persp")));
    });
    el.prevBtn.addEventListener("click", prev);
    el.nextBtn.addEventListener("click", next);
    el.switchBtn.addEventListener("click", () => setPersp((state.persp + 1) % persps.length));
    el.toplink.addEventListener("click", () => {
      if (state.mode === "story") showOutro();
      else el.outro.scrollIntoView();
    });
    el.bubbles.addEventListener("click", (e) => {
      const b = e.target.closest(".hl");
      if (b) openDeep(b.getAttribute("data-deep"), b);
    });
    el.deepBody.addEventListener("click", (e) => {
      const b = e.target.closest(".hl");
      if (b) openDeep(b.getAttribute("data-deep"), state.trigger);
    });
    el.deepClose.addEventListener("click", closeDeep);
    el.tocBtn.addEventListener("click", () => setToc(!state.toc));
    el.tocClose.addEventListener("click", () => {
      setToc(false);
      el.tocBtn.focus();
    });
    el.toc.addEventListener("click", (e) => {
      if (e.target !== el.toc) return;
      setToc(false);
      el.tocBtn.focus();
    });
    el.tocList.addEventListener("click", (e) => {
      const b = e.target.closest("[data-step]");
      if (!b) return;
      setToc(false);
      navigate(Number(b.getAttribute("data-step")));
    });

    document.addEventListener("keydown", (e) => {
      if (state.deep !== null) {
        if (e.key === "Escape") closeDeep();
        else if (e.key === "Tab") trap(e, el.deep);
        return;
      }
      if (state.toc) {
        if (e.key === "Escape") {
          setToc(false);
          el.tocBtn.focus();
        } else if (e.key === "Tab") trap(e, el.toc);
        return;
      }
      if (state.mode !== "story") return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      // 焦点在输入框或滑块上时，方向键归它们自己用
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prev();
      }
    });

    let rt = 0;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        storyWorld.resize(state.mode === "story" ? state : null);
        introWorld.resize(null);
      }, 120);
    });

    const h = readHash();
    if (h) start(h.k, { step: h.step, jump: true });
  }

  init();
})();
