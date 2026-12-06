// Website behaviour: the animated Echo marks, the home hero (Watch → iPhone → your iCloud → agent) with the small
// app in its iPhone, copy buttons, the dialogs (the policy, the terms, what's new) and the header backdrop on scroll.
// Bundled into dist/site.js by build.mjs (mark geometry from brand/phemo-mark.mjs).
import { frame } from "../brand/phemo-mark.mjs";
document.documentElement.classList.remove("no-js");

const NS = "http://www.w3.org/2000/svg";
const traditional = document.documentElement.lang === "zh-Hant";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const now = () => performance.now() / 1000;

/** One animated mark per <svg data-mark>. data-cycle="idle:3,speak:4.5,saved:1.4" loops through states (seconds each). */
class Mark {
  constructor(svg) {
    this.svg = svg;
    this.g = document.createElementNS(NS, "g");
    this.g.setAttribute("fill", "currentColor");
    svg.appendChild(this.g);
    this.paths = [];
    this.weight = Number(svg.dataset.weight || 1);
    this.cycle = (svg.dataset.cycle || "").split(",").filter(Boolean).map((p) => {
      const [s, d] = p.split(":");
      return [s, Number(d)];
    });
    this.state = svg.dataset.state || "idle";
    this.start = now();
  }
  draw(t) {
    if (this.drawn && this.state === "still" && !this.cycle.length) return;
    this.drawn = true;
    let state = this.state, since = t - this.start;
    if (this.cycle.length) {
      const total = this.cycle.reduce((a, [, d]) => a + d, 0);
      let x = since % total;
      for (const [s, d] of this.cycle) { if (x < d) { state = s; since = x; break; } x -= d; }
    }
    if (reduce) { state = "still"; since = 1; }
    const level = Math.max(0, 0.55 + 0.45 * Math.sin(t * 5.3) * Math.sin(t * 1.7 + 1));
    const f = frame({ state, t, level, since, weight: this.weight });
    while (this.paths.length < f.paths.length) {
      const p = document.createElementNS(NS, "path");
      this.g.appendChild(p);
      this.paths.push(p);
    }
    this.paths.forEach((p, i) => {
      const src = f.paths[i];
      p.setAttribute("d", src ? src.d : "");
      if (src) p.setAttribute("fill-opacity", src.opacity.toFixed(3));
    });
    this.g.setAttribute("transform", f.scale === 1 ? "" : `translate(60 60) scale(${f.scale.toFixed(4)}) translate(-60 -60)`);
  }
}

const marks = [...document.querySelectorAll("svg[data-mark]")].map((s) => new Mark(s));
const visible = new Set();
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const m = marks.find((x) => x.svg === e.target);
    if (m) e.isIntersecting ? visible.add(m) : visible.delete(m);
  }
});
marks.forEach((m) => { io.observe(m.svg); m.draw(now()); });
(function loop() {
  if (!document.hidden) for (const m of visible) m.draw(now());
  if (!reduce) requestAnimationFrame(loop);
})();

const onScroll = () => document.documentElement.classList.toggle("scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* The sample iPhone keeps Today behind the Info, Calendar, Ask and To-dos sheets. */
function phoneUI(ph, data) {
  const q = (s) => ph.querySelector(s), qa = (s) => [...ph.querySelectorAll(s)];
  const views = qa("[data-pview]"), list = q("[data-phone-list]"), player = q("[data-player]");
  let audio = null;


  const setPaused = (paused) => {
    player.classList.toggle("paused", paused);
    q("[data-play-toggle]").setAttribute("aria-label", paused ? data.resume : data.pause);
    if (audio) paused ? audio.pause() : audio.play();
  };
  const stopAudio = () => {
    const a = audio; audio = null; a?.cancel();
    player.hidden = true; player.classList.remove("paused");
    delete ph.dataset.playing;
    qa(".pui-para.playing").forEach((p) => p.classList.remove("playing"));
  };
  const hear = (para) => {
    if (para.classList.contains("playing")) { setPaused(!player.classList.contains("paused")); return; }
    stopAudio();
    para.classList.add("playing"); ph.dataset.playing = "1";
    q("[data-play-text]").textContent = para.querySelector(".pui-p").textContent;
    q("[data-play-time]").textContent = para.querySelector("time").textContent;
    player.hidden = false; setPaused(false);
    const bar = q("[data-play-bar]");
    bar.style.transform = reduce ? "scaleX(.35)" : "";
    if (reduce) return;
    const mine = audio = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 8000, easing: "linear", fill: "forwards" });
    mine.onfinish = () => { if (audio === mine) stopAudio(); };
  };

  const go = (name, flash) => {
    const moved = ph.contains(document.activeElement);
    const view = views.find((v) => v.dataset.pview === name);
    for (const v of views) {
      v.hidden = v !== view && v.dataset.pview !== "today";
      v.inert = v.dataset.pview === "today" && name !== "today";
    }
    q("[data-sheet-backdrop]").hidden = name === "today";
    ph.dataset.view = name;
    view.querySelector(".pv-body")?.scrollTo(0, 0);
    const para = name === "today" && flash ? q(`[data-para="${flash}"]`) : null;
    if (name === "today") list.scrollTop = para ? -list.scrollHeight : 0;   // column-reverse: 0 is the latest text
    else stopAudio();
    if (para) {
      para.classList.remove("flash"); void para.offsetWidth; para.classList.add("flash");
      para.addEventListener("animationend", () => para.classList.remove("flash"), { once: true });
    }
    if (moved) (para || view.querySelector("button, a"))?.focus({ preventScroll: true });
  };
  ph.addEventListener("keydown", e => { if(e.key === "Escape" && ph.dataset.view !== "today") { e.stopPropagation(); go("today"); } });
  let imageURL;
  const search = (submit = false) => {
    const field = q("[data-search-q]");
    const query = field.value.trim().toLowerCase();
    const isReview = query === data.example.toLowerCase();
    const matches = (data.old[1].toLowerCase().includes(query) || isReview) && query.length > 0;
    q("[data-example]").hidden = !!query;
    if (imageURL) {
      q("[data-demo-answer]").hidden = true;
      q("[data-demo-review]").hidden = true;
      q("[data-search-hits]").hidden = true;
      q("[data-search-empty]").hidden = true;
      return;
    }
    q("[data-search-hits]").hidden = !matches;
    q("[data-search-empty]").hidden = matches || !query;
    q("[data-demo-answer]").hidden = !submit || !matches;
    q("[data-demo-review]").hidden = !submit || !isReview;
    if (isReview) q("[data-demo-answer]").hidden = true;
  };
  q("[data-example]").addEventListener("click", () => {
    q("[data-search-q]").value = data.example;
    q("[data-look-back]").value = "1";
    search();
  });
  q("[data-add-image]").addEventListener("click", () => q("[data-image-file]").click());
  const clearImage = () => {
    if (imageURL) URL.revokeObjectURL(imageURL);
    imageURL = null;
    q("[data-attached-image]").removeAttribute("src");
    q("[data-image-preview]").hidden = true;
    q("[data-image-hint]").hidden = true;
    q("[data-image-file]").value = "";
  };
  q("[data-image-file]").addEventListener("change", e => {
    const file = e.target.files[0];
    clearImage();
    if (file && file.type.startsWith("image/") && file.size <= 25 * 1024 * 1024) {
      imageURL = URL.createObjectURL(file);
      q("[data-attached-image]").src = imageURL;
      q("[data-image-preview]").hidden = false;
      q("[data-image-hint]").hidden = false;
    }
    search();
  });
  q("[data-remove-image]").addEventListener("click", () => { clearImage(); search(); });
  window.addEventListener("pagehide", clearImage);
  q("[data-search-q]").addEventListener("input", () => search());
  q("[data-demo-ask]").addEventListener("submit", e => { e.preventDefault(); search(true); });

  ph.addEventListener("click", (e) => {
    const b = e.target.closest("button, a");
    if (!b || !ph.contains(b)) return;
    ph.classList.add("used");
    if (b.dataset.go) go(b.dataset.go, b.dataset.flash);
    else if (b.matches("[data-todo]")) b.setAttribute("aria-pressed", String(b.closest(".pt-row").classList.toggle("done")));
    else if (b.matches("[data-search-fill]")) { q("[data-search-q]").value = data.old[1].split(" ")[0]; search(); }
    else if (b.matches("[data-para]")) hear(b);
    else if (b.matches("[data-play-toggle]")) setPaused(!player.classList.contains("paused"));
    else if (b.matches("[data-play-close]")) stopAudio();
  });
  return {
    /** Back to Today with nothing playing: a new stretch of speech is about to arrive there. */
    demo(name) { go(name === "playback" ? "today" : name); if (name === "today") list.scrollTop = -list.scrollHeight; if (name === "playback") hear(q('[data-para="now"]')); if (name === "search") search(true); },
    home() { stopAudio(); if (ph.dataset.view !== "today") go("today"); else list.scrollTop = 0; },
  };
}

/* The home hero, drawn after the code: the watch saves each stretch of speech straight to iCloud; the iPhone fetches
   it, turns it into text on the device and writes it to iCloud (synced text and the day's Markdown in iCloud Drive);
   the agent reads that folder through the skill or MCP, read-only. Each press plays one finite run and puts that outcome's task into the prompt; the markup is rendered
   in its final state, so without JavaScript (or with reduced motion) it reads complete. */
for (const el of document.querySelectorAll("[data-journey]")) {
  const { cases, join, copy, phone } = JSON.parse(el.querySelector("[data-journey-data]").textContent);
  const q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
  const zh = document.documentElement.lang.startsWith("zh");
  const stage = q(".stage"), packets = q("[data-packets]");
  const watch = q("[data-watch]"), face = q(".wface"), app = q(".wapp"), crownBtn = q(".crown");
  const fin = q("[data-phone-final]");
  const app5 = phoneUI(q("[data-phone]"), phone);
  const markOf = (role) => marks.find((m) => m.svg === q(`[data-role="${role}"]`));
  const watchMark = markOf("watch-mark");
  const setMark = (m, state) => { if (!m) return; m.state = state; m.start = now(); m.drawn = false; m.draw(now()); };
  let index = 0, timers = [], started = false, inView = false, playing = false;
  const running = new Set();
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => {
    timers.forEach(clearTimeout); timers = [];
    running.forEach((a) => a.cancel()); running.clear();
    packets.replaceChildren();
    el.classList.remove("hit-a", "hit-bc");
  };

  const showWatch = (state) => {
    const refocus = el.contains(document.activeElement) && (face.contains(document.activeElement) || app.contains(document.activeElement));
    watch.dataset.state = state;
    face.inert = state !== "face"; app.inert = state !== "app";
    face.setAttribute("aria-hidden", String(state !== "face"));
    app.setAttribute("aria-hidden", String(state !== "app"));
    if (refocus) (state === "app" ? app : face).querySelector("button")?.focus({ preventScroll: true });
  };

  /* Five routes: watch→iCloud, iCloud→iPhone, iPhone→iCloud text,
     iPhone→native intelligence, and optional iCloud Drive→personal agent. */
  const rails = [0, 1, 2, 3, 4].map((i) => [q(`[data-rail="${i}"]`), q(`[data-rail-on="${i}"]`), q(`[data-tag="${i}"]`)]);
  const layout = () => {
    const base = stage.getBoundingClientRect();
    const rect = (node) => {
      const r = node.getBoundingClientRect();
      return { l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2, w: r.width, h: r.height };
    };
    const box = (name) => rect(q(`[data-anchor="${name}"]`));
    const w = box("watch"), p = box("phone"), g = box("agent"), a = box("a"), bc = box("bc");
    const band = rect(q(".band-bg")), ws = rect(q(".st-watch")), bub = rect(q(".st-watch .bubble")), tagBox = rails.map(([, , tag]) => rect(tag));
    const d = [], at = [];
    const zone = (band.b + Math.min(p.t, ws.t)) / 2;                         // the middle of the lane under iCloud
    const y0 = Math.min(Math.max(w.cy, p.t + 40), p.b - 40);                 // the height of the watch's screen
    // 0: out of the watch's left side, up a free lane clear of the speech bubble into the recordings in iCloud.
    const lane = Math.max(a.l + 4, Math.min(a.l + 12, bub.l - 7, w.l - 12));
    const r0 = Math.max(4, Math.min(14, w.l - lane - 4));
    d[0] = `M${w.l - 3},${y0} L${lane + r0},${y0} Q${lane},${y0} ${lane},${y0 - r0} L${lane},${a.b + 3}`;
    at[0] = [lane + 9, zone - tagBox[0].h / 2];
    // 1: out of the recordings, down the gap beside them and into the iPhone's side.
    const x1 = (a.r + bc.l) / 2, r1 = Math.max(2, Math.min(12, x1 - a.r - 2, p.l - x1 - 2));
    d[1] = `M${a.r + 1},${a.cy} L${x1 - r1},${a.cy} Q${x1},${a.cy} ${x1},${a.cy + r1} L${x1},${y0 - r1} Q${x1},${y0} ${x1 + r1},${y0} L${p.l - 1},${y0}`;
    at[1] = [x1 + 9, zone - tagBox[1].h / 2];
    // 2: straight up from the iPhone into the text and its Markdown folder.
    d[2] = `M${p.cx},${p.t - 2} L${p.cx},${bc.b + 3}`;
    at[2] = [p.cx + 9, zone - tagBox[2].h / 2];
    // Native intelligence runs on the iPhone; the panel expands that device's capabilities.
    if (g.t < p.b) {
      const y = Math.max(p.t + 35, Math.min(g.cy, p.b - 35));
      d[3] = `M${p.r + 2},${y} L${g.l - 2},${y}`;
      at[3] = [(p.r + g.l - tagBox[3].w) / 2, y - tagBox[3].h - 8];
    } else {
      d[3] = `M${p.cx},${p.b + 2} L${p.cx},${g.t - 2}`;
      at[3] = [p.cx + 8, (p.b + g.t - tagBox[3].h) / 2];
    }
    // 4: iCloud Drive connects directly from the text/Markdown store into the Apple Intelligence panel.
    if (g.t < p.b) {
      const x4 = Math.max(bc.l + 16, Math.min(bc.r - 16, g.cx));
      d[4] = `M${x4},${bc.b + 3} L${x4},${g.t - 2}`;
      const rightX = x4 + 9;
      at[4] = [rightX + tagBox[4].w <= base.width - 4 ? rightX : x4 - tagBox[4].w - 9, zone - tagBox[4].h / 2];
    } else {
      const drop4 = bc.r - 8;
      const lane4 = Math.min(base.width - 2, Math.max(bc.r, g.r) + 10);
      d[4] = `M${drop4},${bc.b + 3} L${drop4},${zone} L${lane4},${zone} L${lane4},${g.cy} L${g.r + 2},${g.cy}`;
      const tag4TopX = drop4 - tagBox[4].w - 8;
      if (tag4TopX >= at[2][0] + tagBox[2].w + 12) {
        at[4] = [tag4TopX, zone - tagBox[4].h / 2];
      } else {
        const tag4X = lane4 - tagBox[4].w - 8;
        if (at[3][0] + tagBox[3].w + 10 > tag4X) {
          at[3] = [Math.max(4, p.cx - tagBox[3].w - 8), at[3][1]];
        }
        at[4] = [tag4X, (p.b + g.t - tagBox[4].h) / 2];
      }
    }
    rails.forEach(([dotted, solid, tag], i) => {
      dotted.setAttribute("d", d[i]); solid.setAttribute("d", d[i]);
      tag.style.transform = `translate(${Math.round(at[i][0])}px,${Math.round(at[i][1])}px)`;
      tag.style.visibility = "visible";
    });
  };
  const light = (i, on) => rails[i][1].classList.toggle("is-on", on);
  const packet = (i, ms) => {
    if (reduce || !inView || document.hidden) return;
    const path = rails[i][0], length = path.getTotalLength();
    if (!length) return;
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("r", "3.5");
    dot.style.fill = getComputedStyle(path).stroke;
    packets.appendChild(dot);
    const n = 24;
    const frames = Array.from({ length: n + 1 }, (_, k) => {
      const pt = path.getPointAtLength(length * k / n);
      return { transform: `translate(${pt.x}px,${pt.y}px)`, opacity: k === 0 || k === n ? 0 : 1 };
    });
    const a = dot.animate(frames, { duration: ms, easing: "ease-in-out" });
    running.add(a);
    a.onfinish = a.oncancel = () => { running.delete(a); dot.remove(); };
  };
  const hit = (name) => { el.classList.add(`hit-${name}`); later(() => el.classList.remove(`hit-${name}`), 520); };

  const parts = (text) => (zh ? Array.from(text) : text.match(/\S+\s*/g) || [text]);

  const meta = () => {
    const u = cases[index];
    const set = (sel, text) => qa(sel).forEach((n) => { n.textContent = text; });
    set("[data-spoken-time]", u.at); set("[data-spoken-ctx]", u.ctx);
    set("[data-day-total]", u.total); set("[data-day-segs]", u.segs);
    q("[data-day-now]").style.left = `${u.now}%`;
    q("[data-day-past]").style.clipPath = `inset(-4px ${100 - u.now}% -4px 0)`;
    set("[data-clock]", u.at); set("[data-watch-timer]", u.timer);
    set("[data-phone-sub]", u.sub); set("[data-phone-time]", u.at);
    set("[data-phone-before]", u.before); set("[data-phone-before-time]", u.beforeTime);
    set("[data-phone-summary]", u.summary);
    qa("[data-play-case]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.playCase === index)));
    const pill = q(`[data-play-case="${index}"]`);
    if (pill && pill.parentElement.scrollWidth > pill.parentElement.clientWidth) pill.parentElement.scrollTo({ left: pill.offsetLeft - 12, behavior: reduce ? "auto" : "smooth" });
  };
  const demo = (name) => {
    app5.demo(name);
    qa("[data-demo-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.demoView === name)));
  };
  const finish = () => {
    playing = false;
    el.dataset.stage = "done";
    rails.forEach((_, i) => light(i, true));
    fin.textContent = cases[index].sentences.join(join);
    q("[data-cloud-status]").textContent = copy.synced;
    q("[data-simulate-label]").textContent = copy.again;
    setMark(watchMark, "idle");
  };
  const play = (i) => {
    stop(); started = true; index = i; meta(); app5.home();
    watch.dataset.rec = "1"; showWatch("app");
    if (reduce) { finish(); return; }
    const u = cases[index];
    playing = true;
    el.dataset.stage = "recording";
    rails.forEach(([, solid]) => { solid.style.transition = "none"; solid.classList.remove("is-on"); });
    void stage.offsetWidth;
    rails.forEach(([, solid]) => { solid.style.transition = ""; });
    fin.textContent = "";
    q("[data-cloud-status]").textContent = copy.syncing;
    q("[data-simulate-label]").textContent = copy.again;
    setMark(watchMark, "speak");

    // Speaking: each stretch of speech goes up to iCloud as it is said. When it is saved the iPhone fetches it,
    // transcribes it and syncs the text, while the next stretch is already on its way up.
    light(0, true);
    let t = 200;
    u.sentences.forEach((text, k) => {
      const d = Math.max(900, parts(text).length * (zh ? 46 : 96));
      for (let x = 0; x < d; x += 260) later(() => packet(0, 640), t + x);
      const saved = t + d + 420;
      later(() => { hit("a"); light(1, true); packet(1, 700); }, saved);
      later(() => {
        const seg = document.createElement("span");
        seg.className = "seg-in"; seg.textContent = (k ? join : "") + text;
        fin.appendChild(seg);
        light(2, true); packet(2, 520); later(() => hit("bc"), 440);
      }, saved + 980);
      t += d + 240;
    });
    t += 1400;
    const heard = t + 380;
    // The stretch is done: the iPhone writes the day's Markdown into the iCloud Drive folder.
    later(() => { el.dataset.stage = "saving"; setMark(watchMark, "idle"); packet(2, 760); }, heard);
    later(() => { q("[data-cloud-status]").textContent = copy.synced; }, heard + 760);
    // Native intelligence works on the iPhone; the optional agent reads the synced folder.
    later(() => {
      el.dataset.stage = "reading";
      light(3, true); packet(3, 520); later(() => packet(3, 520), 260); later(() => packet(3, 520), 520);
    }, heard + 1250);
    later(() => { light(4, true); packet(4, 700); }, heard + 1750);
    later(finish, heard + 2450);
    later(() => demo("today"), heard + 2500);
    later(() => demo("playback"), heard + 5000);
    later(() => demo("search"), heard + 8500);
    later(() => demo("todos"), heard + 12000);
  };

  const pressCrown = () => {
    crownBtn.classList.add("pressed");
    showWatch(watch.dataset.state === "app" ? "face" : "app");
    if (reduce) return;
    // Only the crown moves; the watch stays put. It travels into the case (130 ms), holds for a moment and comes
    // back out, and a ring leaves the contact. Easing is set per keyframe, so each part keeps its own pace.
    const pressed = "translateX(-40%) scaleX(.8)";
    q(".cimg").animate([
      { transform: "none", easing: "cubic-bezier(.2,.8,.3,1)" },
      { transform: pressed, offset: .28, easing: "linear" },
      { transform: pressed, offset: .5, easing: "cubic-bezier(.35,0,.25,1)" },
      { transform: "none" },
    ], 460);
    crownBtn.animate([{ opacity: .9, transform: "scale(.35)" }, { opacity: 0, transform: "scale(1.9)" }], { duration: 560, easing: "ease-out", pseudoElement: "::after" });
  };

  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.matches("[data-copy]") || b.closest("[data-phone]")) return;
    if (b.matches("[data-simulate]") || b.dataset.act === "screen") play(started ? (index + 1) % cases.length : 0);
    else if (b.matches("[data-play-case]")) play(+b.dataset.playCase);
    else if (b.matches("[data-demo-view]")) { stop(); finish(); demo(b.dataset.demoView); }
    else if (b.dataset.act === "crown") pressCrown();
  });
  q(".tapscr").setAttribute("aria-label", copy.simulate);
  crownBtn.setAttribute("aria-label", zh ? "按下表冠" : "Press the Digital Crown");

  layout();
  new ResizeObserver(layout).observe(stage);
  document.fonts?.ready.then(layout);
  const settle = () => { if (playing) { stop(); finish(); } else running.forEach((a) => a.cancel()); };
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (!inView) settle();
    else if (!started && !reduce && !document.hidden) play(0);
  }, { threshold: .3 }).observe(stage);
  document.addEventListener("visibilitychange", () => { if (document.hidden) settle(); });
  showWatch("app");
}

/* Shared prompt, command and configuration copying, including a selected-text fallback. */
document.addEventListener("click", async (e) => {
  const b = e.target.closest?.("[data-copy]");
  if (!b) return;
  const zh = document.documentElement.lang.startsWith("zh");
  const label = b.textContent, ariaLabel = b.getAttribute("aria-label");
  let copied = false;
  try { await navigator.clipboard.writeText(b.dataset.copy); copied = true; }
  catch {
    const text = b.closest(".pg-row")?.querySelector(".pg-task") || b.parentElement.querySelector("p, code, pre");
    if (text) {
      const range = document.createRange(); range.selectNodeContents(text);
      const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      try { copied = document.execCommand("copy"); } catch { /* Leave the text selected for manual copy. */ }
      if (copied) selection.removeAllRanges();
    }
  }
  b.textContent = copied ? (zh ? (traditional ? "已複製" : "已复制") : "Copied") : (zh ? (traditional ? "已選取" : "已选中") : "Selected");
  b.setAttribute("aria-label", copied ? (zh ? (traditional ? "已複製" : "已复制") : "Copied") : (zh ? (traditional ? "複製失敗，文字已選取，請手動複製" : "复制失败，文字已选中，请手动复制") : "Copy failed. Text selected; copy it manually."));
  b.classList.toggle("done", copied);
  setTimeout(() => {
    b.textContent = label; b.classList.remove("done");
    if (ariaLabel) b.setAttribute("aria-label", ariaLabel); else b.removeAttribute("aria-label");
  }, 1600);
});

/* The policy, the terms and what's new open in a dialog over the page. The address names the open dialog, so a link
   to /#terms opens it, Back closes it and it can be shared. A modified click and a browser without <dialog> follow
   the link to the same text shown in the page (dialog:target in the stylesheet); so does no JavaScript. */
const dialogs = [...document.querySelectorAll("dialog.dlg")];
if (dialogs.length && dialogs[0].showModal) {
  const sync = () => {
    const want = dialogs.find((d) => location.hash === `#${d.id}`);
    for (const d of dialogs) if (d !== want && d.open) d.close();
    if (want && !want.open) { want.showModal(); want.scrollTop = 0; }
  };
  document.addEventListener("click", (e) => {
    if (dialogs.includes(e.target)) { e.target.close(); return; }             // the backdrop
    const a = e.target.closest?.("a[data-dialog]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!dialogs.some((d) => `#${d.id}` === a.hash)) return;
    e.preventDefault();
    // From one dialog to another the entry is replaced, so closing never brings the first one back.
    if (location.hash !== a.hash) history[history.state?.dialog ? "replaceState" : "pushState"]({ dialog: true }, "", a.hash);
    sync();
  });
  for (const d of dialogs) d.addEventListener("close", () => {
    if (location.hash !== `#${d.id}`) return;                                  // Back, or another dialog took over
    if (history.state?.dialog) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
  });
  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  sync();
}

// A fictional example illustrates the confirmation boundary without writing personal data.
for (const demo of document.querySelectorAll('[data-memory-demo]')) {
  const panel = demo.querySelector('[data-memory-action]');
  const confirm = demo.querySelector('[data-memory-confirm]');
  demo.querySelector('[data-memory-next]')?.addEventListener('click', () => {
    panel.classList.add('active');
    panel.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'nearest' });
    confirm.focus({ preventScroll: true });
  });
  confirm?.addEventListener('click', () => {
    const status = demo.querySelector('[data-memory-status]');
    status.textContent = status.dataset.message;
    confirm.disabled = true;
  });
}
