/**
 * Who the one sentence works with. Every agent takes the same kind of sentence: "Read and install
 * https://phemo.app/skill.md, then <task>". An agent that works on the user's Mac reads the skill, sets itself up the
 * first time (the read-only MCP server `npx -y @phemo/mcp@latest`, or the files directly) and does the task in the
 * same turn. An assistant app on a phone cannot open the iCloud Drive folder, so there the Phemo app's Agent page
 * copies the task together with what was said. Either way nothing has to be connected first, so the site shows the
 * sentence once (the agent panel of the home figure, scene.ts) and names the agents by their marks.
 */
import { AGENT_MARKS } from "./icons";

type Lang = "zh" | "en";

interface Agent { id: string; name: [zh: string, en: string]; group: "cn" | "intl" }

/**
 * Each product once, in order of use within its market (sources and dates in NOTICE.md):
 * the assistants first, by monthly users; then the agents that work on a computer, by developer-survey share.
 * One mark stands for a vendor's assistant and its coding agent (Claude and Claude Code, Kimi and Kimi Code,
 * Qwen and Qwen Code); Cue is Manus's personal-agent app.
 */
export const AGENTS: Agent[] = [
  { id: "doubao", name: ["豆包", "Doubao"], group: "cn" },
  { id: "qwen", name: ["千问", "Qwen"], group: "cn" },
  { id: "deepseek", name: ["DeepSeek", "DeepSeek"], group: "cn" },
  { id: "yuanbao", name: ["腾讯元宝", "Yuanbao"], group: "cn" },
  { id: "kimi", name: ["Kimi", "Kimi"], group: "cn" },
  { id: "wenxin", name: ["文小言", "Ernie"], group: "cn" },
  { id: "qingyan", name: ["智谱清言", "ChatGLM"], group: "cn" },
  { id: "coze", name: ["扣子", "Coze"], group: "cn" },
  { id: "spark", name: ["讯飞星火", "iFlytek Spark"], group: "cn" },
  { id: "workbuddy", name: ["WorkBuddy", "WorkBuddy"], group: "cn" },
  { id: "qoder", name: ["Qoder", "Qoder"], group: "cn" },
  { id: "trae", name: ["Trae", "Trae"], group: "cn" },
  { id: "chatgpt", name: ["ChatGPT", "ChatGPT"], group: "intl" },
  { id: "gemini", name: ["Gemini", "Gemini"], group: "intl" },
  { id: "claude", name: ["Claude", "Claude"], group: "intl" },
  { id: "meta-ai", name: ["Meta AI", "Meta AI"], group: "intl" },
  { id: "grok", name: ["Grok", "Grok"], group: "intl" },
  { id: "copilot", name: ["Copilot", "Copilot"], group: "intl" },
  { id: "perplexity", name: ["Perplexity", "Perplexity"], group: "intl" },
  { id: "muse", name: ["Muse", "Muse"], group: "intl" },
  { id: "manus", name: ["Manus · Cue", "Manus · Cue"], group: "intl" },
  { id: "grok-bot", name: ["Grok Bot", "Grok Bot"], group: "intl" },
  { id: "github-copilot", name: ["GitHub Copilot", "GitHub Copilot"], group: "intl" },
  { id: "codex", name: ["Codex", "Codex"], group: "intl" },
  { id: "cursor", name: ["Cursor", "Cursor"], group: "intl" },
  { id: "openclaw", name: ["OpenClaw", "OpenClaw"], group: "intl" },
  { id: "antigravity", name: ["Antigravity", "Antigravity"], group: "intl" },
  { id: "windsurf", name: ["Windsurf", "Windsurf"], group: "intl" },
];

export const AGENT_COPY = {
  zh: { title: "一句话，交给你的 agent", copy: "复制", tasks: "换一件事", works: "适用的 agent", groups: { cn: "国内", intl: "海外" } },
  en: { title: "One prompt for your agent", copy: "Copy", tasks: "Other tasks", works: "Agents it works with", groups: { cn: "China", intl: "Global" } },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Factual compatibility marks. Vendor ownership and the source of every asset are in NOTICE.md. */
export function agentMark(id: string, size = 20) {
  const file = AGENT_MARKS[id];
  return file ? `<img class="amark vendor-mark" src="/agent-marks/${file}" width="${size}" height="${size}" alt="" aria-hidden="true">` : "";
}

/**
 * The agents as two rows of marks, the reader's own market first, each in order of use: a picture of who the
 * sentence works with, nothing to press. The name shows on hover and is the accessible name.
 */
export function agentMarks(lang: Lang, size = 22) {
  const c = AGENT_COPY[lang], l = lang === "zh" ? 0 : 1;
  const order: Agent["group"][] = lang === "zh" ? ["cn", "intl"] : ["intl", "cn"];
  return order.map((g) => `<div class="wall-row"><span class="wall-label">${c.groups[g]}</span><div class="wall" role="list" aria-label="${c.works} · ${c.groups[g]}">${AGENTS.filter((a) => a.group === g).map((a) => `<span class="tile" role="listitem" aria-label="${esc(a.name[l])}" data-name="${esc(a.name[l])}">${agentMark(a.id, size)}</span>`).join("")}</div></div>`).join("");
}

/** Optional handoff, secondary to the native intelligence walkthrough. */
export function secondaryAgent(lang: Lang): string {
  const zh = lang === "zh";
  const title = zh ? "也可以交给你的 agent…" : "Or hand it to your agent…";
  const note = zh ? "需要能访问 iCloud 云盘中的 Phemo 文件夹。" : "Requires access to Phemo in iCloud Drive.";
  const prompt = zh ? "阅读 https://phemo.app/skill.md，然后告诉我今天说了什么。" : "Read https://phemo.app/skill.md, then tell me what I said today.";
  const ids = ["claude", "codex", "cursor", "workbuddy", "qwen", "kimi"];
  const marks = ids.map(id => { const agent = AGENTS.find(a => a.id === id)!; return `<span class="tile" role="listitem" aria-label="${esc(agent.name[zh ? 0 : 1])}" data-name="${esc(agent.name[zh ? 0 : 1])}">${agentMark(id, 18)}</span>`; }).join("");
  return `<section class="agent-secondary" id="agent" data-anchor="external-agent"><div><div class="agent-heading"><h2>${title}</h2><div class="wall" role="list" aria-label="${AGENT_COPY[lang].works}">${marks}</div></div><p class="agent-note">${note}</p></div><div class="pa-prompt"><p>${esc(prompt)}</p><button class="copy" type="button" data-copy="${esc(prompt)}">${AGENT_COPY[lang].copy}</button></div></section>`;
}
