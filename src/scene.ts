/**
 * The home hero: one figure for the whole product, drawn after the code.
 * Your iCloud spans the top with its three stores: the audio the watch uploads (CloudKit), the synced text
 * (CloudKit), and the Markdown folder in iCloud Drive. Under it the Apple Watch hears sound (the bubble shows the
 * day's audio, no text) and saves it straight to iCloud; the iPhone fetches it from there and turns it into text a
 * stretch at a time; the agent reads the Markdown through the skill or MCP. Five measured rails carry the three
 * kinds of data: audio (up from the watch, down to the iPhone), text, read-only access.
 * Rendered in its final state (works without JavaScript); site-client/main.mjs replays it on demand.
 */
import { AGENTS, CONNECT_PROMPT, agentMark } from "./agents";
import { liveWatch } from "./live";
import { USE_CASES, preview } from "./usecases";

type Lang = "zh" | "en";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FILE = "2026-11-28.md";

const COPY = {
  zh: {
    h1: ["一日万言，", "句句有着落。"],
    sub: "Apple Watch 从早录到晚，iPhone 本地转写，只存进你自己的 iCloud；你已经在用的 agent 读得到每一天，把事办完。",
    soon: "即将上架 App Store", fine: "无 Phemo 服务器 · 无账号 · 免费",
    label: "演示：手表把声音直接存进你的 iCloud，iPhone 取回转成文字，再由你的 agent 读取并完成工作",
    cloud: "你的 iCloud", account: "只在你的账户里，全程同步", syncing: "同步中…", synced: "已同步",
    a: ["录音", "手表直传"], b: ["文字 · 标记 · 待办", "同步到你的每台设备"],
    c: ["iCloud 云盘 › Phemo", "每天一份 Markdown"], readonly: "只读",
    tags: ["录音", "取回转写", "文字", "Markdown", "只读"],
    recorded: "今天已录", segs: (n: number) => `${n} 段对话 · 只录人声`, ctx: (label: string, n: number) => `${label} · 已录 ${n} 分钟`,
    simulate: "模拟说一段话", again: "换一段再说", hint: "轻点表盘也能开始 · 表冠可以按",
    today: "今天", date: "11月28日 周六", dur: (h: number, m: number) => `${h}小时${m}分钟`, marks: "2 个标记", min: (n: number) => `${n}分钟`,
    transcript: "转写", allDays: "所有日期", settings: "设置", agentBtn: "Agent",
    old: ["08:40", 6, "08:42", "记得给车续保险，保单这个月底到期，顺便问问能不能加上划痕险。"] as const,
    tabs: ["今天", "待办", "搜索"],
    how: "连接方法", ask: "你对它说", sample: "示意", read: "读了",
    wait: "等你说完…", reading: "正在通过 Phemo 读取…", working: "正在完成工作…", done: "交付已备好",
    copy: "复制", cases: "场景", wall: "国内外主流 agent 都用同一句话接上，点一个看看", pick: "连接",
    send: (name: string) => `把这句话发给 ${name}`, close: "关闭",
    steps: ["它读取 Phemo 的 skill", "加上只读的 Phemo MCP，或直接读文件", "读到你电脑上 iCloud 云盘里的 Phemo 文件夹"],
    connectFine: "每个 agent 都是这一句。需要 Mac 上开着 iCloud 云盘。", manual: "手动配置",
  },
  en: {
    h1: ["Every word you say, ", "put to work."],
    sub: "Apple Watch records morning to night. iPhone transcribes on device, into your own iCloud. Your own agent does the rest.",
    soon: "Coming to the App Store", fine: "No Phemo server · No account · Free",
    label: "Demo: the watch saves sound straight to your iCloud, the iPhone fetches it and turns it into text, and your agent reads it and does the work",
    cloud: "Your iCloud", account: "Only in your account, in sync all the way", syncing: "Syncing…", synced: "In sync",
    a: ["Audio", "From the watch"], b: ["Text · marks · to-dos", "Synced to all your devices"],
    c: ["iCloud Drive › Phemo", "a file a day"], readonly: "Read-only",
    tags: ["audio", "to transcribe", "text", "Markdown", "read-only"],
    recorded: "Recorded today", segs: (n: number) => `${n} conversations · speech only`, ctx: (label: string, n: number) => `${label} · ${n} min in`,
    simulate: "Try speaking", again: "Say another", hint: "Tap the watch · Press the crown",
    today: "Today", date: "Sat, Nov 28", dur: (h: number, m: number) => `${h} hr, ${m} min`, marks: "2 marks", min: (n: number) => `${n} min`,
    transcript: "Transcript", allDays: "All days", settings: "Settings", agentBtn: "Agent",
    old: ["08:40", 6, "08:42", "Remember to renew the car insurance, the policy runs out this month. Ask if scratch cover can be added."] as const,
    tabs: ["Today", "To-dos", "Search"],
    how: "How to connect", ask: "You ask", sample: "Example", read: "Read",
    wait: "Waiting for you…", reading: "Reading through Phemo…", working: "Working…", done: "Ready for review",
    copy: "Copy", cases: "Scenarios", wall: "Every agent connects with the same sentence. Tap one.", pick: "Connect",
    send: (name: string) => `Send this to ${name}`, close: "Close",
    steps: ["It reads the Phemo skill", "Adds the read-only Phemo MCP, or reads the files directly", "Reads the Phemo folder in iCloud Drive on your computer"],
    connectFine: "The same sentence for every agent. Needs iCloud Drive on your Mac.", manual: "Set up by hand",
  },
};

/** Short names for the eight outcomes (USE_CASES order). */
const SHORT: Record<string, [string, string]> = {
  proposal: ["方案报价", "Proposal"], bugfix: ["修 bug", "Bug fix"], crm: ["更新 CRM", "CRM"], research: ["研究报告", "Research"],
  doctor: ["就诊清单", "Care plan"], lecture: ["课堂笔记", "Study kit"], family: ["家庭安排", "Family"], weekly: ["周报", "Weekly"],
};
/** The agent that performs each outcome by default, per language. */
const CASE_AGENT: Record<Lang, string[]> = {
  zh: ["workbuddy", "trae", "workbuddy", "kimi-code", "qwen-code", "kimi-code", "workbuddy", "qoder"],
  en: ["claude-code", "cursor", "claude-code", "codex", "gemini-cli", "claude-code", "gemini-cli", "codex"],
};
/** A handful of mainstream agents, each product once. Every agent connects the same way, so the list stays short. */
const WALL = ["workbuddy", "trae", "qoder", "kimi-code", "qwen-code", "claude-code", "codex", "cursor", "gemini-cli", "vscode"];

/**
 * Where each outcome sits in a long day: the time the passage is said (`at`), when its conversation began
 * (`start`), what the conversation is, the paragraph said just before it (`before`, already transcribed on the
 * iPhone), and what the agent later reads for the outcome.
 */
const DEPTH: Record<string, { at: string; start: string; label: [string, string]; before: [string, string]; reads: [string, string] }> = {
  proposal: { at: "14:32", start: "14:05", label: ["客户会", "Meeting"], before: ["我们三个仓现在都是纸质单据加 Excel，月底盘点要关仓两天，差异率一直在百分之三上下。", "All three warehouses still run on paper slips and Excel. The month-end count closes us for two days, and the variance stays around three percent."], reads: ["今天 52 分钟的客户会全文 · 此前 3 次相关对话", "Today's 52-min client meeting · 3 earlier talks"] },
  bugfix: { at: "09:41", start: "09:30", label: ["站会", "Standup"], before: ["支付回调的重试已经合进主干了，今天灰度到百分之十，我盯一下错误率。", "The payment callback retry is merged. It goes to ten percent today, and I'll watch the error rate."], reads: ["今天 18 分钟的站会 · 上周两次提到同一问题", "Today's 18-min standup · 2 earlier mentions"] },
  crm: { at: "11:05", start: "10:41", label: ["销售电话", "Sales call"], before: ["我们一共两百多个账号，财务、仓储、销售三个部门都在用，最怕的就是月底对不上账。", "We have a bit over two hundred seats across finance, warehousing and sales. What we dread most is the books not matching at month end."], reads: ["今天 37 分钟的销售电话 · 这位客户的 4 次通话", "Today's 37-min sales call · 4 earlier calls"] },
  research: { at: "17:30", start: "17:02", label: ["用户访谈", "Interview"], before: ["我是做运营的，每天第一件事就是看昨天的数据，看板上没有的就得自己导出来算。", "I'm in operations. The first thing I do every day is check yesterday's numbers, and whatever the dashboard lacks I export and work out myself."], reads: ["本周 8 场访谈的全文 · 共 6 小时 40 分", "All 8 interviews this week · 6 h 40 min"] },
  doctor: { at: "16:20", start: "16:11", label: ["门诊", "Clinic"], before: ["最近睡得怎么样？上次说的每天走半小时，坚持下来了吗？", "How have you been sleeping? And the half-hour walk every day we talked about, have you kept it up?"], reads: ["今天 14 分钟的门诊对话 · 上次复诊的医嘱", "Today's 14-min visit · notes from the last one"] },
  lecture: { at: "10:15", start: "09:40", label: ["线性代数", "Lecture"], before: ["先回顾一下上节课：特征向量就是被矩阵作用以后方向不变的向量，只是长度乘了一个倍数。", "A quick recap of last time: an eigenvector keeps its direction when the matrix acts on it; only its length is scaled."], reads: ["今天 90 分钟的整堂课 · 本学期前 11 讲", "Today's 90-min lecture · 11 earlier lectures"] },
  family: { at: "20:10", start: "19:58", label: ["晚饭后", "After dinner"], before: ["下周末大家都在家吗？小姨说她周六一早到，住一晚再走。", "Is everyone home next weekend? Auntie says she'll arrive early on Saturday and stay one night."], reads: ["这周家里的 5 段对话 · 3 件待办", "5 talks at home this week · 3 to-dos"] },
  weekly: { at: "18:00", start: "17:41", label: ["周会", "Weekly sync"], before: ["先过一下各组的进展，每组两分钟，卡住的事情单独拿出来说。", "Let's go through each team's progress, two minutes each, and take anything blocked separately."], reads: ["本周 5 天的录音 · 31 小时 · 12 场会议", "This week's 5 days · 31 h · 12 meetings"] },
};
/** The day runs 07:00–23:00; recording started at 07:05. Speech comes in stretches; silence is not recorded. */
const DAY = [7 * 60, 23 * 60] as const;
const STARTED = 7 * 60 + 5;
const TALK = [[7.3, 7.7], [8.4, 9.1], [9.5, 9.95], [10.05, 11.8], [12.2, 12.9], [13.7, 15.1], [15.6, 16.6], [17.1, 18.2], [19, 19.5], [19.9, 20.7], [21.4, 21.9]];
const minutes = (hm: string) => { const [h, m] = hm.split(":").map(Number); return h! * 60 + m!; };
const hm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const span = (min: number, zh: boolean) => { const h = Math.floor(min / 60), m = min % 60; return zh ? `${h} 小时 ${m} 分` : `${h} h ${m} min`; };
const BARS = 72;
function wave(talk: boolean) {
  let d = "";
  for (let i = 0; i < BARS; i++) {
    const t = (DAY[0] + (i + .5) * (DAY[1] - DAY[0]) / BARS) / 60;
    const on = talk && TALK.some(([a, b]) => t >= a! - .1 && t <= b! + .1);
    const h = on ? 6 + Math.round(30 * Math.abs(Math.sin(i * 12.9898)) ** 1.6 * (.55 + .45 * Math.abs(Math.cos(i * .37)))) : .01;
    d += `M${i + .5},${(20 - h / 2).toFixed(2)}v${h}`;
  }
  return `<svg viewBox="0 0 ${BARS} 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
}
/** The iCloud glyph (drawing: Simple Icons 16.38.1, CC0), in iCloud's blue. See NOTICE.md. */
let cloudId = 0;
const icloud = () => { const id = `icg${++cloudId}`; return `<svg class="icloud" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc5fb"/><stop offset="1" stop-color="#1c7ff5"/></linearGradient></defs><path fill="url(#${id})" d="M13.762 4.29a6.51 6.51 0 0 0-5.669 3.332 3.571 3.571 0 0 0-1.558-.36 3.571 3.571 0 0 0-3.516 3A4.918 4.918 0 0 0 0 14.796a4.918 4.918 0 0 0 4.92 4.914 4.93 4.93 0 0 0 .617-.045h14.42c2.305-.272 4.041-2.258 4.043-4.589v-.009a4.594 4.594 0 0 0-3.727-4.508 6.51 6.51 0 0 0-6.511-6.27z"/></svg>`; };
const svg = (body: string, box = 24) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
/** The marked-moment flag of the app's transcript (SF Symbols `flag.fill`, redrawn). */
const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.2a1 1 0 0 1 1 1v.5c1.5-.7 3-.9 4.600-.5 1.200.3 2.200.9 3.300 1.200 1.300.4 2.600.3 4.100-.3a.75.75 0 0 1 1 .7v8.200a.75.75 0 0 1-.45.69c-2 .87-3.700 1-5.300.5-1.100-.34-2.100-.9-3.200-1.200-1.300-.3-2.600-.1-4.050.6V20a1 1 0 0 1-2 0V4.200a1 1 0 0 1 1-1z"/></svg>';
const ICON = {
  audio: svg('<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>'),
  text: svg('<path d="M5 7h14M5 12h14M5 17h9"/>'),
  folder: svg('<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>'),
  calendar: svg('<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"/>'),
  wave: svg('<path d="M5 10v4M9 7v10M13 4v16M17 8v8M21 11v2"/>', 26),
  todo: svg('<circle cx="5" cy="7" r="1.6"/><circle cx="5" cy="17" r="1.6"/><path d="M10 7h10M10 17h10"/>'),
  gear: svg('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
  search: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 4.8 4.8"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
};
const bars = (n: number) => Array.from({ length: n }, (_, i) => `<i style="--i:${i};--h:${35 + ((i * 37) % 65)}%"></i>`).join("");

export function scene(lang: Lang) {
  const c = COPY[lang], l = lang === "zh" ? 0 : 1, zh = lang === "zh";
  const agentsHref = zh ? "/agents" : "/en/agents";
  const name = (id: string) => AGENTS.find((a) => a.id === id)!.name;
  cloudId = 0;
  const cases = USE_CASES.map((u, i) => {
    const x = DEPTH[u.id]!, at = minutes(x.at), since = at - DAY[0], total = Math.round(since * .62), conv = at - minutes(x.start);
    const elapsed = at - STARTED;
    return {
      id: u.id, title: u.title[l]!, short: SHORT[u.id]![l]!, prompt: u.prompt[l]!, agent: CASE_AGENT[lang][i]!, deliverable: preview(u.id, lang),
      at: x.at, now: +(since / (DAY[1] - DAY[0]) * 100).toFixed(2), ctx: c.ctx(x.label[l]!, conv), total: span(total, zh), segs: c.segs(Math.round(since / 11)),
      sub: `${c.date} · ${c.dur(Math.floor(total / 60), total % 60)} · ${c.marks}`,
      sentences: u.speech[l]!, before: x.before[l]!, beforeTime: hm(at - 3), timer: `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}:14`, reads: x.reads[l]!,
    };
  });
  const first = cases[0]!;
  const full = (u: typeof first) => u.sentences.join(zh ? "" : " ");
  // The reader's own market first.
  const wall = WALL.map((id) => AGENTS.find((a) => a.id === id)!).sort((a, b) => Number(a.group !== (zh ? "cn" : "intl")) - Number(b.group !== (zh ? "cn" : "intl")));
  const data = {
    cases,
    agents: Object.fromEntries(wall.map((a) => [a.id, { name: a.name, mark: agentMark(a.id, 24), send: c.send(a.name) }])),
    href: agentsHref, join: zh ? "" : " ",
    copy: { simulate: c.simulate, again: c.again, syncing: c.syncing, synced: c.synced, wait: c.wait, reading: c.reading, working: c.working, done: c.done },
  };
  const slot = (key: "a" | "b", icon: string, text: string[]) => `<div class="slot slot-${key}" data-anchor="${key}"><span class="slot-ico">${icon}</span><p><b>${text[0]}</b><small>${text[1]}</small></p></div>`;
  const prompt = CONNECT_PROMPT[lang];

  return `<section class="journey s-heard s-saved s-asked s-done" data-journey data-stage="done" aria-label="${c.label}">
<div class="j-head">
<div><h1>${c.h1.map((p) => `<span>${p}</span>`).join("")}</h1><p class="j-sub">${c.sub}</p></div>
<div class="j-cta"><span class="pill store">${c.soon}</span><small>${c.fine}</small></div>
</div>
<div class="stage">
<div class="band-bg" aria-hidden="true"></div>
<svg class="rails" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<path class="rail r${i}" data-rail="${i}"/><path class="rail-on r${i} is-on" data-rail-on="${i}" pathLength="1"/>`).join("")}<g data-packets></g></svg>
<div class="rail-tags" aria-hidden="true">${c.tags.map((t, i) => `<span class="rail-tag r${i}" data-tag="${i}">${t}</span>`).join("")}</div>

<div class="band-head">${icloud()}<b>${c.cloud}</b><small>${c.account}</small><span class="band-sync" data-cloud-status>${c.synced}</span></div>
${slot("a", ICON.audio, c.a)}
${slot("b", ICON.text, c.b)}
<div class="slot slot-c" data-anchor="c"><span class="slot-ico">${ICON.folder}</span>
<p><b>${c.c[0]}</b><small><code>${FILE}</code><span>${c.c[1]}</span></small></p>
<span class="slot-via"><b>Skill</b><b>MCP</b><i>${c.readonly}</i></span></div>

<div class="st st-watch">
<div class="bubble">
<div class="bub-top"><p><b>${c.recorded} <span data-day-total>${first.total}</span></b><small data-day-segs>${first.segs}</small></p><span class="bars" aria-hidden="true">${bars(7)}</span></div>
<div class="bub-track"><div class="bub-wave rest">${wave(false)}</div><div class="bub-wave past" data-day-past style="clip-path:inset(-4px ${100 - first.now}% -4px 0)">${wave(true)}</div><span class="bub-now" data-day-now style="left:${first.now}%"></span></div>
<p class="bub-ctx"><time data-spoken-time>${first.at}</time><span data-spoken-ctx>${esc(first.ctx)}</span></p>
</div>
<div class="wdev"><div data-anchor="watch">${liveWatch(lang, { interactive: true, clock: first.at, timer: first.timer })}</div>
<button class="simulate" type="button" data-simulate>${MIC}<span data-simulate-label>${c.simulate}</span></button>
<p class="st-hint">${c.hint}</p></div>
</div>

<div class="st st-phone">
<figure class="dev iphone" data-anchor="phone"><div class="scr"><div class="pui">
<div class="pui-status" aria-hidden="true"><span data-clock>${first.at}</span><span class="pui-batt"></span></div>
<header class="pui-nav"><span class="pui-round" title="${c.settings}">${ICON.gear}</span><p><b>${c.today}</b><small data-phone-sub>${first.sub}</small></p><span class="pui-round" title="${c.allDays}">${ICON.calendar}</span></header>
<div class="pui-list">
<p class="pui-label">${c.transcript}</p>
<div class="pui-card">
<div class="pui-para pui-now"><time data-phone-time>${first.at}</time><p data-phone-final>${esc(full(first))}</p></div>
<div class="pui-para"><time data-phone-before-time>${first.beforeTime}</time><p data-phone-before>${esc(first.before)}</p></div>
<p class="pui-mark">${FLAG}<time data-phone-before-time>${first.beforeTime}</time></p>
<div class="pui-para"><time>${c.old[2]}</time><p>${esc(c.old[3])}</p></div>
</div>
</div>
<nav class="pui-tabs" aria-hidden="true"><span class="pui-tabset"><span class="on">${ICON.wave}<i>${c.tabs[0]}</i></span><span>${ICON.todo}<i>${c.tabs[1]}</i></span><span>${ICON.search}<i>${c.tabs[2]}</i></span></span><span class="pui-round pui-agent" title="${c.agentBtn}"><svg data-mark data-role="phone-mark" data-state="still" data-weight="1.3" viewBox="0 0 120 120" aria-hidden="true"></svg></span></nav>
</div></div><picture class="bez"><source type="image/webp" srcset="/bezels/iphone-17-pro-silver.webp"><img src="/bezels/iphone-17-pro-silver.png" alt="" width="600" height="1227" decoding="async"></picture></figure>
</div>

<div class="st st-agent">
<div class="panel" data-anchor="agent">
<nav class="pa-cases" aria-label="${c.cases}">${cases.map((u, i) => `<button type="button" data-play-case="${i}" title="${esc(u.title)}" aria-pressed="${i === 0}">${esc(u.short)}</button>`).join("")}</nav>
<header class="pa-head"><span class="tile" data-active-mark>${agentMark(first.agent, 24)}</span><div><b data-active-agent>${esc(name(first.agent))}</b><span class="pa-status" data-agent-status>${c.done}</span></div><button type="button" class="pa-how" data-connect-open aria-expanded="false">${c.how}</button></header>
<div class="pa-run" data-run>
<div class="pa-ask"><button class="copy" type="button" data-copy="${esc(first.prompt)}" data-prompt-copy>${c.copy}</button><p><span class="pa-tag">${c.ask}</span><span data-prompt-text>${esc(first.prompt)}</span></p></div>
<p class="pa-trace"><svg data-mark data-state="still" data-weight="1.3" viewBox="0 0 120 120" aria-hidden="true"></svg><span>${c.read}</span><span data-reads>${esc(first.reads)}</span></p>
<div class="pa-result"><div class="pa-result-top"><h2 data-case-title>${esc(first.title)}</h2><span>${c.sample}</span></div><div class="pa-skel" aria-hidden="true"><i></i><i></i><i></i></div><div class="pa-result-body" data-deliverable>${first.deliverable}</div></div>
</div>
<div class="pa-connect" data-connect hidden>
<div class="pc-top"><b data-connect-title>${esc(c.send(name(first.agent)))}</b><button type="button" class="pc-close" data-connect-close aria-label="${c.close}">${ICON.close}</button></div>
<div class="pc-prompt"><p>${esc(prompt)}</p><button class="copy" type="button" data-copy="${esc(prompt)}">${c.copy}</button></div>
<ol class="pc-steps">${c.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
<p class="pc-fine">${c.connectFine} <a href="${agentsHref}#${first.agent}" data-active-link>${c.manual} <span aria-hidden="true">↗</span></a></p>
</div>
<div class="pa-wall"><p>${c.wall}</p><div class="wall">${wall.map((a) => `<button type="button" class="tile" data-pick-agent="${a.id}" title="${esc(a.name)}" aria-label="${c.pick} ${esc(a.name)}" aria-pressed="${a.id === first.agent}">${agentMark(a.id, 24)}</button>`).join("")}</div></div>
</div>
</div>
</div>
<script type="application/json" data-journey-data>${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</section>`;
}
