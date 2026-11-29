/**
 * The iPhone of the home figure: the app's pages drawn in HTML after the SwiftUI views, small enough to try.
 * Today (DayView) is where the transcript arrives; its buttons open the other pages as they do in the app:
 * Settings, the calendar, search, To-dos and the Agent page, where "This iPhone / My Mac" and Copy work as in the
 * app. A paragraph of the transcript plays when tapped (the bar of DayPlaybackBar). Everything is sample data.
 * Rendered showing Today in its final state; site-client/main.mjs switches the pages.
 */
import { VERSION } from "./live";
import { DEFAULT_TASK, PROMPT_PREFIX, USE_CASES } from "./usecases";

type Lang = "zh" | "en";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
/** The marked-moment flag of the app's transcript (SF Symbols `flag.fill`, redrawn). */
const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.2a1 1 0 0 1 1 1v.5c1.5-.7 3-.9 4.6-.5 1.2.3 2.2.9 3.3 1.2 1.3.4 2.6.3 4.1-.3a.75.75 0 0 1 1 .7v8.2a.75.75 0 0 1-.45.69c-2 .87-3.7 1-5.3.5-1.1-.34-2.1-.9-3.2-1.2-1.3-.3-2.6-.1-4.050.6V20a1 1 0 0 1-2 0V4.2a1 1 0 0 1 1-1z"/></svg>';
export const ICON = {
  audio: svg('<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>'),
  text: svg('<path d="M5 7h14M5 12h14M5 17h9"/>'),
  calendar: svg('<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"/>'),
  todo: svg('<path d="M3.5 7.3l1.7 1.7 3-3.6M3.5 16.3l1.7 1.7 3-3.6M12.5 7.2h8M12.5 16.2h8"/>'),
  gear: svg('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
  search: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 4.8 4.8"/>'),
  back: svg('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
  close: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  next: svg('<path d="M9.5 6 15.5 12l-6 6"/>'),
  clip: svg('<path d="M19.5 11.2l-7.4 7.4a4.2 4.2 0 0 1-6-6l7.7-7.7a2.8 2.8 0 0 1 4 4l-7.6 7.6a1.4 1.4 0 0 1-2-2l6.9-6.9"/>'),
  check: svg('<path d="M6.5 12.5l3.5 3.5 7.5-8"/>'),
  clear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.3v13.4a1 1 0 0 0 1.5.86l11.2-6.7a1 1 0 0 0 0-1.720L9.5 4.440A1 1 0 0 0 8 5.3z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9.5v5a1 1 0 0 0 1 1h3l4.3 3.6a.9.9 0 0 0 1.5-.7V5.6a.9.9 0 0 0-1.5-.7L7 8.5H4a1 1 0 0 0-1 1z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

const COPY = {
  zh: {
    today: "今天", transcript: "转写", settings: "设置", allDays: "日历", back: "返回", close: "关闭", agentBtn: "Agent",
    search: "搜索说过的话", todos: "待办", playHint: "点这一段回听", pause: "暂停", resume: "继续播放", stopPlay: "关闭播放栏",
    month: "2026年11月", monthTotal: "38小时12分钟", week: ["日", "一", "二", "三", "四", "五", "六"], hour: "时", openDay: (d: number) => `11月${d}日`,
    open: "未完成", done: "完成",
    openTodos: [["给车续保险", "月底"], ["把方案和报价发给客户", "周一"], ["和设计组确认新手引导文案", "周三"], ["订下周六晚七点的生日餐厅", "下周六"]],
    doneTodos: ["取干洗的衣服", "把版本发到 TestFlight"], markDone: "标为完成",
    query: "保险", clear: "清除", groupTodos: "待办", groupText: "转写", hitDate: "11月28日", emptySearch: "搜一个词，找到说到它的每一句。", tryQuery: "试试“保险”",
    todoHit: ["给车续", "保险", ""],
    place: "你的 agent 在哪里", phone: "这台 iPhone", mac: "我的 Mac",
    introPhone: "这台 iPhone 上的 agent app（比如豆包、Kimi、元宝）打不开你的 Phemo 文件夹。复制一件事，你说过的话会一起带上，粘贴进去发送就行。",
    introMac: "复制一句话，发给在你 Mac 上工作的 agent。它按链接自己装好，然后把事办完，不用先连接什么。",
    footPhone: "复制会把这件事和你说过的话一起放进剪贴板。你粘贴进去的 app 会按它自己的条款处理这些内容。",
    footMac: "适用于在你 Mac 上工作的 agent，比如 Claude Code、Codex、WorkBuddy，也可以从它们的 iPhone app 发起。它们读取 iCloud 云盘里的 Phemo 文件夹，从不改动。",
    with: "附上你今天说的话", copy: "复制", lead: "以下是我说过的话，由 Phemo 记录：",
    tasks: ["今天说了什么", "会后直接交付", "站会提到的 bug，PR 已经开好"],
    lastSaved: "最近保存", now: "刚刚", device: "设备", synced: "已同步", note: "转写在你的 iPhone 上完成。不用账号。我们不收集任何数据。",
    useAgent: "用你的 agent", about: "关于", policy: "隐私政策", terms: "使用条款", help: "帮助与支持", version: "版本",
  },
  en: {
    today: "Today", transcript: "Transcript", settings: "Settings", allDays: "Calendar", back: "Back", close: "Close", agentBtn: "Agent",
    search: "Search", todos: "To-dos", playHint: "Tap to hear this paragraph", pause: "Pause", resume: "Play", stopPlay: "Close the playback bar",
    month: "November 2026", monthTotal: "38 hr, 12 min", week: ["S", "M", "T", "W", "T", "F", "S"], hour: "h", openDay: (d: number) => `November ${d}`,
    open: "Open", done: "Done",
    openTodos: [["Renew the car insurance", "End of month"], ["Send the client the proposal and quote", "Mon"], ["Confirm the onboarding copy with design", "Wed"], ["Book the birthday dinner, next Saturday at 7", "Next Sat"]],
    doneTodos: ["Pick up the dry cleaning", "Send the build to TestFlight"], markDone: "Mark as done",
    query: "insurance", clear: "Clear", groupTodos: "To-dos", groupText: "Transcript", hitDate: "Nov 28", emptySearch: "Search for a word to find every sentence that has it.", tryQuery: "Try “insurance”",
    todoHit: ["Renew the car ", "insurance", ""],
    place: "Where your agent runs", phone: "This iPhone", mac: "My Mac",
    introPhone: "An agent app on this iPhone, such as ChatGPT, Claude or Gemini, cannot open your Phemo folder. Copy a task and what you said goes with it: paste it into the app and send.",
    introMac: "Copy a sentence and send it to an agent that works on your Mac. It sets itself up from the link and does the task, with nothing to connect first.",
    footPhone: "Copy puts the task and what you said on the clipboard. The app you paste it into handles it under its own terms.",
    footMac: "For agents that work on your Mac, such as Claude Code, Codex or WorkBuddy, including from their iPhone app. They read your Phemo folder in iCloud Drive and never change it.",
    with: "With what you said today", copy: "Copy", lead: "This is what I said, as Phemo recorded it:",
    tasks: ["What I said today", "Delivered after the meeting", "The bug from standup, with the PR open"],
    lastSaved: "Last saved", now: "Just now", device: "Device", synced: "Synced", note: "Transcription happens on your iPhone. No account. We collect no data.",
    useAgent: "Use your agent", about: "About", policy: "Privacy policy", terms: "Terms of use", help: "Help and support", version: "Version",
  },
};

/** Hours recorded on the days before today (28 November 2026, a Saturday; the 1st is a Sunday). */
const HOURS: Record<number, number> = { 19: 3.6, 20: 5.1, 21: 2.4, 23: 4.1, 24: 5.3, 25: 3.8, 26: 6, 27: 4.6 };
const TODAY = 28;

export interface PhoneDay { at: string; sub: string; text: string; before: string; beforeTime: string }

/** What site-client/main.mjs needs to switch the Agent page between the two places and to build what Copy takes. */
export function phoneData(lang: Lang, old: readonly [string, string]) {
  const c = COPY[lang];
  return { intro: { phone: c.introPhone, mac: c.introMac }, foot: { phone: c.footPhone, mac: c.footMac }, lead: c.lead, prefix: PROMPT_PREFIX[lang], old, day: "2026-11-28", pause: c.pause, resume: c.resume };
}

export function phone(lang: Lang, day: PhoneDay, old: readonly [string, string]) {
  const c = COPY[lang], l = lang === "zh" ? 0 : 1;
  const sentence = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const round = (go: string, label: string, icon: string, cls = "") => `<button type="button" class="pui-round${cls}" data-go="${go}" aria-label="${label}" title="${label}">${icon}</button>`;
  const top = (title: string) => `<header class="pui-nav">${round("today", c.back, ICON.back)}<p><b>${title}</b></p><span class="pui-gap"></span></header>`;
  const para = (key: string, time: string, text: string, attr: [string, string] | null, cls = "") =>
    `<button type="button" class="pui-para${cls}" data-para="${key}" title="${c.playHint}"><span class="pui-when"><time${attr ? ` ${attr[0]}` : ""}>${time}</time>${ICON.speaker}</span><span class="pui-p"${attr ? ` ${attr[1]}` : ""}>${esc(text)}</span></button>`;

  const todayView = `<section class="pv" data-pview="today" aria-label="${c.today}">
<header class="pui-nav">${round("settings", c.settings, ICON.gear, " tap")}<p><b>${c.today}</b><small data-phone-sub>${day.sub}</small></p>${round("calendar", c.allDays, ICON.calendar, " tap")}</header>
<div class="pui-list" data-phone-list><div class="pui-flow"><p class="pui-label">${c.transcript}</p><div class="pui-card">
${para("old", old[0], old[1], null)}
<p class="pui-mark">${FLAG}<time data-phone-before-time>${day.beforeTime}</time></p>
${para("before", day.beforeTime, day.before, ["data-phone-before-time", "data-phone-before"])}
${para("now", day.at, day.text, ["data-phone-time", "data-phone-final"], " pui-now")}
</div></div></div>
<div class="pui-play" data-player hidden>
<button type="button" class="pui-play-btn" data-play-toggle aria-label="${c.pause}">${ICON.pause}${ICON.play}</button>
<p><span data-play-text></span><time data-play-time></time></p>
<button type="button" class="pui-play-x" data-play-close aria-label="${c.stopPlay}">${ICON.close}</button>
<i class="pui-prog"><i data-play-bar></i></i>
</div>
<nav class="pui-tabs" aria-label="Phemo"><button type="button" class="pui-search" data-go="search" aria-label="${c.search}">${ICON.search}<i>${c.search}</i></button>${round("todos", c.todos, ICON.todo, " tap")}<button type="button" class="pui-round pui-agent tap" data-go="agent" aria-label="${c.agentBtn}" title="${c.agentBtn}"><svg data-mark data-role="phone-mark" data-state="still" data-weight="1.3" viewBox="0 0 120 120" aria-hidden="true"></svg></button></nav>
</section>`;

  const cells = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1, h = HOURS[d];
    if (d === TODAY) return `<button type="button" class="pc-day pc-today" data-go="today" aria-label="${c.openDay(d)}, ${c.today}"><b>${d}</b><i></i></button>`;
    return `<span class="pc-day${h ? " has" : ""}"><b>${d}</b>${h ? `<small>${h}${c.hour}</small>` : ""}</span>`;
  }).join("");
  const calendarView = `<section class="pv" data-pview="calendar" aria-label="${c.allDays}" hidden>
${top(c.allDays)}
<div class="pv-body">
<p class="pc-month"><b>${c.month}</b><small>${c.monthTotal}</small></p>
<div class="pui-card pc-grid">${c.week.map((w) => `<em aria-hidden="true">${w}</em>`).join("")}${cells}</div>
</div>
</section>`;

  const todo = (title: string, due: string | null, done: boolean) => `<div class="pt-row${done ? " done" : ""}"><button type="button" class="pt-check" data-todo aria-pressed="${done}" aria-label="${c.markDone}: ${esc(title)}">${ICON.check}</button><p><b>${esc(title)}</b>${due ? `<small>${ICON.calendar}${due}</small>` : ""}</p></div>`;
  const todosView = `<section class="pv" data-pview="todos" aria-label="${c.todos}" hidden>
${top(c.todos)}
<div class="pv-body">
<p class="pui-label">${c.open}</p>
<div class="pui-card">${c.openTodos.map(([t, due]) => todo(t!, due!, false)).join("")}</div>
<p class="pui-label">${c.done}</p>
<div class="pui-card">${c.doneTodos.map((t) => todo(t, null, true)).join("")}</div>
</div>
</section>`;

  const at = old[1].toLowerCase().indexOf(c.query.toLowerCase());
  const hit = at < 0 ? esc(old[1]) : `${esc(old[1].slice(0, at))}<b>${esc(old[1].slice(at, at + c.query.length))}</b>${esc(old[1].slice(at + c.query.length))}`;
  const searchView = `<section class="pv" data-pview="search" aria-label="${c.search}" hidden>
<div class="ps-top"><p class="ps-field">${ICON.search}<span data-search-q data-query="${c.query}" data-empty="${c.search}">${c.query}</span><button type="button" data-search-clear aria-label="${c.clear}">${ICON.clear}</button></p>${round("today", c.close, ICON.close)}</div>
<div class="pv-body">
<div class="pui-card ps-hits" data-search-hits>
<p class="ps-group">${c.groupTodos}</p>
<button type="button" class="ps-hit ps-todo" data-go="todos"><i></i><span>${c.todoHit[0]}<b>${c.todoHit[1]}</b>${c.todoHit[2]}</span></button>
<p class="ps-group">${c.groupText}</p>
<button type="button" class="ps-hit" data-go="today" data-flash="old"><time>${c.hitDate} ${old[0]}</time><span>${hit}</span></button>
</div>
<div class="ps-empty" data-search-empty hidden><p>${c.emptySearch}</p><button type="button" data-search-fill>${c.tryQuery}</button></div>
</div>
</section>`;

  const tasks = [DEFAULT_TASK[lang], USE_CASES[0]!.task[l]!, USE_CASES[1]!.task[l]!];
  const row = (title: string, task: string) => `<div class="pg-row">
<p class="pg-title"><b>${title}</b><button type="button" class="pg-copy" data-copy="${esc(sentence(task))}" data-agent-copy data-task="${esc(task)}">${c.copy}</button></p>
<p class="pg-task"><span class="pg-pre" data-place-only="mac" hidden>${esc(PROMPT_PREFIX[lang])}</span><span data-task-text>${esc(sentence(task))}</span></p>
<p class="pg-clip" data-place-only="phone">${ICON.clip}${c.with}</p>
</div>`;
  const agentView = `<section class="pv" data-pview="agent" aria-label="${c.agentBtn}" hidden>
${top(c.agentBtn)}
<div class="pv-body">
<p class="pui-label">${c.place}</p>
<div class="pui-card pg-card">
<div class="pg-seg" role="group" aria-label="${c.place}"><button type="button" data-place="phone" aria-pressed="true">${c.phone}</button><button type="button" data-place="mac" aria-pressed="false">${c.mac}</button></div>
<p class="pg-intro" data-place-intro>${c.introPhone}</p>
${tasks.map((t, i) => row(c.tasks[i]!, t)).join("")}
</div>
<p class="pg-foot" data-place-foot>${c.footPhone}</p>
</div>
</section>`;

  const line = (k: string, v: string) => `<p class="pe-row"><span>${k}</span><em>${v}</em></p>`;
  const link = (href: string, label: string, dialog = true, value = "") => `<a class="pe-row" href="${href}"${dialog ? " data-dialog" : ""}><span>${label}</span>${value ? `<em>${value}</em>` : ""}${ICON.next}</a>`;
  const settingsView = `<section class="pv" data-pview="settings" aria-label="${c.settings}" hidden>
${top(c.settings)}
<div class="pv-body">
<p class="pui-label">Apple Watch</p>
<div class="pui-card">${line(c.lastSaved, c.now)}${line(c.device, "Apple Watch")}</div>
<p class="pui-label">iCloud</p>
<div class="pui-card">${line(c.synced, c.now)}</div>
<p class="pg-foot">${c.note}</p>
<div class="pui-card"><button type="button" class="pe-row" data-go="agent"><span>${c.useAgent}</span>${ICON.next}</button></div>
<p class="pui-label">${c.about}</p>
<div class="pui-card">${link("#privacy-policy", c.policy)}${link("#terms", c.terms)}${link("#faq", c.help, false)}${link("#whats-new", c.version, true, VERSION)}</div>
</div>
</section>`;

  return `<div class="pui" data-phone data-view="today" data-place="phone">
<div class="pui-status" aria-hidden="true"><span data-clock>${day.at}</span><span class="pui-batt"></span></div>
${todayView}
${calendarView}
${todosView}
${searchView}
${agentView}
${settingsView}
</div>`;
}
