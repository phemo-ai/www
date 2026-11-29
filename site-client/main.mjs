// Website behaviour: the animated Echo marks, the home hero (Watch → iPhone → your iCloud → agent), copy buttons,
// the agent prompt dialog and the header backdrop on scroll. Bundled into dist/site.js by build.mjs (mark geometry from brand/phemo-mark.mjs).
import { frame } from "../brand/phemo-mark.mjs";
document.documentElement.classList.remove("no-js");

const NS = "http://www.w3.org/2000/svg";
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

/* The home hero, drawn after the code: the watch saves each stretch of speech straight to iCloud; the iPhone fetches
   it, turns it into text on the device, syncs the text and writes the day's Markdown; the agent reads that folder,
   read-only. Each press plays one finite run; the markup is
   rendered in its final state, so without JavaScript (or with reduced motion) it reads complete. */
for (const el of document.querySelectorAll("[data-journey]")) {
  const { cases, agents, join, copy } = JSON.parse(el.querySelector("[data-journey-data]").textContent);
  const q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
  const zh = document.documentElement.lang.startsWith("zh");
  const stage = q(".stage"), packets = q("[data-packets]");
  const watch = q("[data-watch]"), face = q(".wface"), app = q(".wapp"), crownBtn = q(".crown");
  const fin = q("[data-phone-final]");
  const FLAGS = ["s-heard", "s-saved", "s-asked", "s-done"];
  const markOf = (role) => marks.find((m) => m.svg === q(`[data-role="${role}"]`));
  const watchMark = markOf("watch-mark");
  const setMark = (m, state) => { if (!m) return; m.state = state; m.start = now(); m.drawn = false; m.draw(now()); };
  let index = 0, agent = cases[0].agent, picked = null, timers = [], started = false, inView = false, playing = false;
  const running = new Set();
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => {
    timers.forEach(clearTimeout); timers = [];
    running.forEach((a) => a.cancel()); running.clear();
    packets.replaceChildren();
    el.classList.remove("hit-a", "hit-b");
  };

  const showWatch = (state) => {
    const refocus = el.contains(document.activeElement) && (face.contains(document.activeElement) || app.contains(document.activeElement));
    watch.dataset.state = state;
    face.inert = state !== "face"; app.inert = state !== "app";
    face.setAttribute("aria-hidden", String(state !== "face"));
    app.setAttribute("aria-hidden", String(state !== "app"));
    if (refocus) (state === "app" ? app : face).querySelector("button")?.focus({ preventScroll: true });
  };

  /* Five rails, measured from the anchors so they follow any layout:
     0 audio up (watch → iCloud), 1 audio down (iCloud → iPhone), 2 text (iPhone → iCloud),
     3 Markdown (iPhone → the iCloud Drive folder), 4 read-only (folder → agent). */
  const rails = [0, 1, 2, 3, 4].map((i) => [q(`[data-rail="${i}"]`), q(`[data-rail-on="${i}"]`), q(`[data-tag="${i}"]`)]);
  const layout = () => {
    const base = stage.getBoundingClientRect();
    const rect = (node) => {
      const r = node.getBoundingClientRect();
      return { l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2, w: r.width, h: r.height };
    };
    const box = (name) => rect(q(`[data-anchor="${name}"]`));
    const w = box("watch"), p = box("phone"), g = box("agent"), a = box("a"), b = box("b"), c = box("c");
    const band = rect(q(".band-bg")), tagBox = rails.map(([, , tag]) => rect(tag));
    const d = [], at = [];
    const zone = (band.b + Math.min(p.t, rect(q(".st-watch")).t)) / 2;       // the middle of the lane under iCloud
    const y0 = Math.min(Math.max(w.cy, p.t + 40), p.b - 40);                 // the height of the watch's screen
    // 0: out of the watch's left side, up a free lane into the recordings in iCloud.
    const lane = a.l + Math.min(13, Math.max(7, w.l - a.l - 12));
    d[0] = `M${w.l - 3},${y0} L${lane + 14},${y0} Q${lane},${y0} ${lane},${y0 - 14} L${lane},${a.b + 3}`;
    at[0] = [lane + 9, zone - tagBox[0].h / 2];
    // 1: out of the recordings, down the gap beside them and into the iPhone's side.
    const x1 = (a.r + b.l) / 2, r1 = Math.max(2, Math.min(12, x1 - a.r - 2, p.l - x1 - 2));
    d[1] = `M${a.r + 1},${a.cy} L${x1 - r1},${a.cy} Q${x1},${a.cy} ${x1},${a.cy + r1} L${x1},${y0 - r1} Q${x1},${y0} ${x1 + r1},${y0} L${p.l - 1},${y0}`;
    at[1] = [x1 + 9, zone - tagBox[1].h / 2];
    // 2: straight up from the iPhone into the synced text.
    d[2] = `M${p.cx},${p.t - 2} L${p.cx},${b.b + 3}`;
    at[2] = [p.cx + 9, zone - tagBox[2].h / 2];
    if (c.t < p.b) {
      // 3: out of the iPhone's side, up the gap and into the Markdown folder. 4: down from the folder to the agent.
      const x = (p.r + c.l) / 2, y = p.t + Math.min(64, p.h * .14), r = Math.min(12, (c.l - p.r) / 2 - 2);
      d[3] = `M${p.r + 1},${y} L${x - r},${y} Q${x},${y} ${x},${y - r} L${x},${c.cy + r} Q${x},${c.cy} ${x + r},${c.cy} L${c.l - 3},${c.cy}`;
      at[3] = [x + 9, zone - tagBox[3].h / 2];
      const x4 = g.l + g.w * .62;
      d[4] = `M${x4},${c.b + 3} L${x4},${g.t - 2}`;
      at[4] = [x4 + 9, zone - tagBox[4].h / 2];
    } else {
      d[3] = `M${p.cx},${p.b + 2} L${p.cx},${c.t - 3}`;
      at[3] = [p.cx + 9, (p.b + c.t) / 2 - tagBox[3].h / 2];
      d[4] = `M${c.cx},${c.b + 3} L${c.cx},${g.t - 2}`;
      at[4] = [c.cx + 9, (c.b + g.t) / 2 - tagBox[4].h / 2];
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
    const u = cases[index], a = agents[agent];
    const set = (sel, text) => qa(sel).forEach((n) => { n.textContent = text; });
    set("[data-active-agent]", a.name);
    q("[data-active-mark]").innerHTML = a.mark;
    set("[data-case-title]", u.title);
    set("[data-spoken-time]", u.at); set("[data-spoken-ctx]", u.ctx);
    set("[data-day-total]", u.total); set("[data-day-segs]", u.segs);
    q("[data-day-now]").style.left = `${u.now}%`;
    q("[data-day-past]").style.clipPath = `inset(-4px ${100 - u.now}% -4px 0)`;
    set("[data-clock]", u.at); set("[data-watch-timer]", u.timer);
    set("[data-phone-sub]", u.sub); set("[data-phone-time]", u.at);
    set("[data-phone-before]", u.before); set("[data-phone-before-time]", u.beforeTime);
    set("[data-reads]", u.reads); set("[data-prompt-task]", u.task);
    q("[data-prompt-copy]").dataset.copy = u.prompt;
    el.dataset.case = u.id; // the dialog opens on the outcome being shown
    q("[data-deliverable]").innerHTML = u.deliverable;
    qa("[data-play-case]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.playCase === index)));
    qa("[data-pick-agent]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pickAgent === agent)));
    const pill = q(`[data-play-case="${index}"]`);
    if (pill.parentElement.scrollWidth > pill.parentElement.clientWidth) pill.parentElement.scrollTo({ left: pill.offsetLeft - 12, behavior: reduce ? "auto" : "smooth" });
  };
  const finish = () => {
    playing = false;
    el.classList.add(...FLAGS); el.dataset.stage = "done";
    rails.forEach((_, i) => light(i, true));
    fin.textContent = cases[index].sentences.join(join);
    q("[data-cloud-status]").textContent = copy.synced;
    q("[data-agent-status]").textContent = copy.done;
    q("[data-simulate-label]").textContent = copy.again;
    setMark(watchMark, "idle");
  };
  const play = (i) => {
    stop(); started = true; index = i; agent = picked ?? cases[i].agent; meta();
    watch.dataset.rec = "1"; showWatch("app");
    if (reduce) { finish(); return; }
    const u = cases[index];
    playing = true;
    el.classList.remove(...FLAGS); el.dataset.stage = "recording";
    rails.forEach(([, solid]) => { solid.style.transition = "none"; solid.classList.remove("is-on"); });
    void stage.offsetWidth;
    rails.forEach(([, solid]) => { solid.style.transition = ""; });
    fin.textContent = "";
    q("[data-cloud-status]").textContent = copy.syncing;
    q("[data-agent-status]").textContent = copy.wait;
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
        light(2, true); packet(2, 520); later(() => hit("b"), 440);
      }, saved + 980);
      t += d + 240;
    });
    t += 1400;
    const heard = t + 380;
    // The stretch is done: the iPhone writes the day's Markdown into the iCloud Drive folder.
    later(() => { el.classList.add("s-heard"); el.dataset.stage = "saving"; setMark(watchMark, "idle"); light(3, true); packet(3, 760); }, heard);
    later(() => { el.classList.add("s-saved"); q("[data-cloud-status]").textContent = copy.synced; }, heard + 760);
    // You ask; the agent reads the folder, then works.
    later(() => {
      el.classList.add("s-asked"); el.dataset.stage = "reading";
      q("[data-agent-status]").textContent = copy.reading;
      light(4, true); packet(4, 520); later(() => packet(4, 520), 260); later(() => packet(4, 520), 520);
    }, heard + 1250);
    later(() => { el.dataset.stage = "working"; q("[data-agent-status]").textContent = copy.working; }, heard + 2250);
    later(finish, heard + 3350);
  };

  const pressCrown = () => {
    crownBtn.classList.add("pressed");
    showWatch(watch.dataset.state === "app" ? "face" : "app");
    if (reduce) return;
    // A finger pushes the crown: the whole watch gives way to the left with a slight tilt, holds for a moment and
    // springs back past its place; the crown travels into the case on top of that, and a ring leaves the contact.
    // Easing is set per keyframe, so the push (130 ms), the hold (100 ms) and the spring back keep their own pace.
    const IN = "cubic-bezier(.2,.8,.3,1)", BACK = "cubic-bezier(.35,0,.25,1)";
    const frames = (rest, pressed, over, settle) => [
      { transform: rest, easing: IN },
      { transform: pressed, offset: .2, easing: "linear" },
      { transform: pressed, offset: .36, easing: BACK },
      { transform: over, offset: .66, easing: "ease-in-out" },
      { transform: settle, offset: .84, easing: "ease-out" },
      { transform: rest },
    ];
    watch.getAnimations().forEach((a) => { if (a.id === "crown-press") a.cancel(); });
    const give = watch.animate(frames("translateX(0) rotate(0)", "translateX(-4.4%) rotate(-1.7deg)", "translateX(1.1%) rotate(.45deg)", "translateX(-.3%) rotate(-.12deg)"), 640);
    give.id = "crown-press";
    q(".cimg").animate(frames("translateX(0) scaleX(1)", "translateX(-40%) scaleX(.8)", "translateX(7%) scaleX(1)", "translateX(-1%) scaleX(1)"), 640);
    crownBtn.animate([{ opacity: .9, transform: "scale(.35)" }, { opacity: 0, transform: "scale(1.9)" }], { duration: 560, easing: "ease-out", pseudoElement: "::after" });
  };

  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.matches("[data-copy]")) return;
    if (b.matches("[data-simulate]") || b.dataset.act === "screen" || b.dataset.act === "comp") play(started ? (index + 1) % cases.length : 0);
    else if (b.matches("[data-play-case]")) play(+b.dataset.playCase);
    else if (b.matches("[data-pick-agent]")) { picked = agent = b.dataset.pickAgent; meta(); openConnect(agents[agent].send, cases[index].id); }
    else if (b.dataset.act === "crown") pressCrown();
  });
  q("[data-agent-status]").setAttribute("role", "status");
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
  if (reduce) { showWatch("app"); watch.dataset.rec = "1"; }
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
    const text = b.parentElement.querySelector("p, code, pre");
    if (text) {
      const range = document.createRange(); range.selectNodeContents(text);
      const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      try { copied = document.execCommand("copy"); } catch { /* Leave the text selected for manual copy. */ }
      if (copied) selection.removeAllRanges();
    }
  }
  b.textContent = copied ? (zh ? "已复制" : "Copied") : (zh ? "已选中" : "Selected");
  b.setAttribute("aria-label", copied ? (zh ? "已复制" : "Copied") : (zh ? "复制失败，文字已选中，请手动复制" : "Copy failed. Text selected; copy it manually."));
  b.classList.toggle("done", copied);
  setTimeout(() => {
    b.textContent = label; b.classList.remove("done");
    if (ariaLabel) b.setAttribute("aria-label", ariaLabel); else b.removeAttribute("aria-label");
  }, 1600);
});

/* The links to /agents (header, footer, the home demo, the FAQ) open the prompt dialog instead. Its chips swap the
   task of the one sentence: the default and the eight use cases; from the home demo it opens on the outcome being
   shown. A modified click, a browser without <dialog>, and no JavaScript all follow the link to /agents. */
const connectDialog = document.querySelector("[data-connect-dialog]");
function pickTask(id) {
  const chips = [...connectDialog.querySelectorAll("[data-cn-case]")];
  const chip = chips.find((c) => c.dataset.cnCase === id) ?? chips[0];
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  const box = connectDialog.querySelector("[data-cn-prompt]");
  box.querySelector("[data-cn-task]").textContent = chip.dataset.task;
  box.querySelector("[data-copy]").dataset.copy = box.dataset.prefix + chip.dataset.task;
}
function openConnect(title, caseId) {
  if (!connectDialog?.showModal) return false;
  const heading = connectDialog.querySelector("[data-connect-title]");
  heading.textContent = title || heading.dataset.default;
  pickTask(caseId);
  if (!connectDialog.open) connectDialog.showModal();
  return true;
}
document.addEventListener("click", (e) => {
  if (e.target === connectDialog) { connectDialog.close(); return; } // the backdrop
  const chip = e.target.closest?.("[data-cn-case]");
  if (chip) { pickTask(chip.dataset.cnCase); return; }
  const link = e.target.closest?.("[data-connect-open]");
  if (link && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && openConnect(undefined, link.closest("[data-journey]")?.dataset.case)) e.preventDefault();
});
