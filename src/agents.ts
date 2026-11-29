/**
 * Using Phemo with an agent. Every agent takes the same kind of sentence: "Read and install https://phemo.app/skill.md, then
 * <task>". The agent reads the skill (always the current one), sets itself up the first time (it adds the read-only
 * local MCP server `npx -y @phemo/mcp@latest`, the newest release at every start, or reads the files directly) and
 * does the task in the same turn. So the site never asks anyone to connect first: it shows complete prompts and
 * names a few mainstream agents by their marks. The prompt has one place per page: the agent panel of the home
 * figure (scene.ts), the card on /agents, and a dialog on the remaining pages.
 */
import { AGENT_MARKS } from "./icons";
import { DEFAULT_SHORT, DEFAULT_TASK, USE_CASES, fullPrompt, promptHtml, useCases } from "./usecases";

type Lang = "zh" | "en";

/** `@latest` makes npx ask the registry at every start, so a new release is picked up without any step. */
const MCP_JSON = `{\n  "mcpServers": {\n    "phemo": { "command": "npx", "args": ["-y", "@phemo/mcp@latest"] }\n  }\n}`;

interface Agent { id: string; name: string; group: "intl" | "cn" }

/** A handful of mainstream agents, each product once: the marks in the dialog and the home demo. */
export const AGENTS: Agent[] = [
  { id: "workbuddy", name: "WorkBuddy", group: "cn" },
  { id: "trae", name: "Trae", group: "cn" },
  { id: "qoder", name: "Qoder", group: "cn" },
  { id: "kimi-code", name: "Kimi Code", group: "cn" },
  { id: "qwen-code", name: "Qwen Code", group: "cn" },
  { id: "claude-code", name: "Claude Code", group: "intl" },
  { id: "codex", name: "Codex", group: "intl" },
  { id: "cursor", name: "Cursor", group: "intl" },
  { id: "gemini-cli", name: "Gemini CLI", group: "intl" },
  { id: "vscode", name: "GitHub Copilot", group: "intl" },
];

/** The reader's own market first. */
const agentsFor = (lang: Lang) => {
  const home = lang === "zh" ? "cn" : "intl";
  return [...AGENTS].sort((a, b) => Number(a.group !== home) - Number(b.group !== home));
};

export const AGENT_COPY = {
  zh: {
    title: "一句话，交给你的 agent", lead: "把这句话发给在你 Mac 上运行的 agent。第一次它会自己装好 Phemo 的 skill 和只读 MCP，然后直接把事办完。", copy: "复制", close: "关闭",
    tasks: "换一件事",
    steps: ["它读取 Phemo 的 skill（一份说明，没有可执行代码）", "第一次，它给自己加上只读的 Phemo MCP 并存下 skill；加不了，就直接读文件", "它读到你 Mac 上 iCloud 云盘里的 Phemo 文件夹，把你交代的事办完"],
    after: "装好以后直接说事就行，不用再带链接。",
    works: "这些都行，其他支持 skill 或 MCP 的 agent 也一样",
    need: "agent 得读得到你的 iCloud 云盘，所以要在登录同一 Apple 账户、开着 iCloud 云盘的 Mac 上运行；iPhone、iPad 上的 agent app 和云端 agent 读不到。",
    fresh: "skill 和 MCP 始终是线上最新版，不用手动更新。",
    phone: "只用 iPhone：在 Phemo 里点 Agent，把当天的内容发给你常用的 agent app。",
    more: "全部示例和说明",
  },
  en: {
    title: "One prompt for your agent", lead: "Send this to an agent that runs on your Mac. The first time, it installs the Phemo skill and the read-only MCP server by itself, then does the task.", copy: "Copy", close: "Close",
    tasks: "Or another task",
    steps: ["It reads the Phemo skill (instructions only, no code to run)", "The first time, it adds the read-only Phemo MCP server to itself and saves the skill; if it can't, it reads the files directly", "It reads the Phemo folder in iCloud Drive on your Mac and does what you asked"],
    after: "Once that is done, just ask. The link is no longer needed.",
    works: "These all work, and so does any other agent with skills or MCP",
    need: "The agent has to read your iCloud Drive, so it must run on a Mac signed in to the same Apple Account with iCloud Drive on. Agent apps on iPhone or iPad and agents in the cloud can't read it.",
    fresh: "The skill and the MCP server always run the newest release.",
    phone: "iPhone only: tap Agent in Phemo and send the day to the agent app you already use.",
    more: "All examples and details",
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const copyBtn = (text: string, lang: Lang, focus = false) => `<button type="button" class="copy" data-copy="${esc(text)}"${focus ? " autofocus" : ""}>${AGENT_COPY[lang].copy}</button>`;

/** Factual compatibility marks. Vendor ownership and the source of every asset are in NOTICE.md. */
export function agentMark(id: string, size = 20) {
  const file = AGENT_MARKS[id];
  return file ? `<img class="amark vendor-mark" src="/agent-marks/${file}" width="${size}" height="${size}" alt="" aria-hidden="true">` : "";
}

/** The agents as a row of marks: a picture of who the sentence works with, nothing to press. */
export function agentMarks(lang: Lang, size = 22) {
  return agentsFor(lang).map((a) => `<span class="tile" role="img" aria-label="${esc(a.name)}" title="${esc(a.name)}">${agentMark(a.id, size)}</span>`).join("");
}

/**
 * The prompt and who it works with. In the dialog the task can be swapped (the default and the eight use cases);
 * /agents lists every prompt below, so there it says what the agent does with the sentence instead.
 */
function promptBody(lang: Lang, inDialog = false) {
  const c = AGENT_COPY[lang], l = lang === "zh" ? 0 : 1, task = DEFAULT_TASK[lang];
  const chip = (id: string, label: string, t: string, on: boolean) => `<button type="button" data-cn-case="${id}" data-task="${esc(t)}" aria-pressed="${on}">${esc(label)}</button>`;
  const chips = `<div class="cn-chips" role="group" aria-label="${c.tasks}"><span>${c.tasks}</span>${chip("today", DEFAULT_SHORT[lang], task, true)}${USE_CASES.map((u) => chip(u.id, u.short[l]!, u.task[l]!, false)).join("")}</div>`;
  return `<div class="cn-prompt" data-cn-prompt data-prefix="${esc(fullPrompt(lang, ""))}"><p>${promptHtml(lang, task, "data-cn-task")}</p>${copyBtn(fullPrompt(lang, task), lang, inDialog)}</div>
${inDialog ? chips : `<ol class="cn-steps">${c.steps.map((s) => `<li>${s}</li>`).join("")}</ol><p class="cn-fine">${c.after}</p>`}
<div class="cn-works"><div class="cn-marks">${agentMarks(lang)}</div><p>${c.works}</p></div>
<p class="cn-fine">${c.need}${lang === "zh" ? "" : " "}${c.fresh}</p>
<p class="cn-fine">${c.phone}</p>`;
}

/**
 * On the pages without the prompt of their own (not the home page, not /agents): the links to /agents open this
 * instead of leaving the page. Without JavaScript they go to /agents.
 */
export function connectDialog(lang: Lang, agentsHref: string) {
  const c = AGENT_COPY[lang];
  return `<dialog class="connect-dlg" id="connect-dialog" aria-labelledby="connect-title" data-connect-dialog><div class="cn-box">
<div class="cn-head"><h2 id="connect-title">${c.title}</h2><form method="dialog"><button class="cn-close" aria-label="${c.close}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></form></div>
<p class="cn-lead">${c.lead}</p>
${promptBody(lang, true)}
<p class="cn-more"><a href="${agentsHref}">${c.more} <span aria-hidden="true">→</span></a></p>
</div></dialog>`;
}

export function agentsDirectory(lang: Lang) {
  const zh = lang === "zh", c = AGENT_COPY[lang];
  return `<div class="agents-dir">
<section class="connect-one" id="prompt"><h2>${zh ? "一句话就够" : "One prompt is all it takes"}</h2>
<p class="cn-lead">${c.lead}</p>
${promptBody(lang)}</section>
${useCases(lang)}
<h2 id="manual">${zh ? "想自己配置" : "Set it up by hand"}</h2>
<p>${zh ? "一般用不到：上面每一句话都会让 agent 自己完成这些。agent 改不了自己的配置时，把下面的内容加进它的 MCP 配置（需要 Node 20 或更高版本）；不支持 MCP 的 agent，把 <a href=\"/skill.md\">phemo.app/skill.md</a> 存进它的 skills 目录，它就直接读文件。" : "You rarely need this: any of the prompts above has the agent do it. If your agent can't edit its own configuration, add this to its MCP configuration (Node 20 or later). For an agent without MCP, save <a href=\"/skill.md\">phemo.app/skill.md</a> into its skills folder and it reads the files directly."}</p>
<div class="cfg"><pre>${esc(MCP_JSON)}</pre>${copyBtn(MCP_JSON, lang)}</div>
<p class="fine">${zh ? "工具名称和标志归各自所有者所有，这里仅说明兼容性，不代表官方背书或合作关系。" : "Tool names and marks belong to their owners. These are compatibility references; no endorsement or partnership is implied."}</p>
</div>`;
}
