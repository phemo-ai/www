# Third-party material on phemo.app

## Apple product bezels
`public/bezels/` — Apple Watch Series 11 46 mm and iPhone 17 Pro
product images from Apple Design Resources (https://developer.apple.com/design/resources/), used as is under the
App Store marketing guidelines (https://developer.apple.com/app-store/marketing/guidelines/): no rotation, cropping,
shadows or animation of the devices; correct relative scale when shown together; nothing enters or leaves a screen.
Apple, Apple Watch, iPhone, iPad, MacBook Air, iCloud and Mac are trademarks of Apple Inc.

## Phemo app screenshots — 2026-11-29

`public/screens/app-{today,playback,search,agents}-{zh,en}.webp` are pages of the iPhone app as its UI tests
captured them in the simulator on 2026-11-29 (660 × 1434, unedited), showing the app's own sample day: the
names, meetings and to-dos in them are invented. The home page shows them inside the iPhone bezel. The watch
screens (the face in the hero behind the app, the recording page and the first feature card) are drawn HTML:
an ordinary face with invented complications and nothing of Phemo on it.

## Home interaction artwork — 2026-11-29

The hero is an interactive illustration: the recording page on the Watch, the iPhone app in small, and the
sentence to send to the user's own agent. The Watch and iPhone bezels are used at every viewport size, at
their correct relative scale. Everything on the two screens is drawn HTML (`src/live.ts`, `src/phone.ts`) that
follows the app's real pages (Today, playback, Calendar, To-dos, Search, Agent, Settings) so that its buttons can
be pressed; the iCloud band with its two stores and the agent panel are drawn HTML too. What is said in the
figure, the to-dos and the numbers (hours recorded, days kept) are invented samples.

The iCloud glyph (`src/scene.ts`) is the Simple Icons 16.38.1 drawing `icloud` (CC0-1.0 for the drawing),
filled with iCloud's blue, at the owner's request. iCloud is a trademark of Apple Inc.; it marks where
the data is stored, and no affiliation or endorsement is claimed.

The settings gear in the phone figure (`src/phone.ts`) is the Lucide `settings` icon (ISC licence,
https://lucide.dev/license); the figure's other glyphs are our own drawings.

## Wordmark

`src/wordmark.ts` — the first letter is a lowercase Greek φ drawn for Phemo as a single pen stroke of even
weight (our own drawing); "hemo" is set in Borel by Rosalie Wagner (Copyright 2023 The Borel Project Authors,
SIL Open Font License 1.1, https://github.com/google/fonts/tree/main/ofl/borel), shaped with its joining
alternates, converted to outlines and merged with the φ into filled paths. The header headline uses the same Borel font, self-hosted as
`public/fonts/borel-regular.ttf` with its SIL Open Font License in `public/fonts/BOREL-LICENSE.txt`.

At the owner's explicit request, the hero restores the separate crown and crownless-watch assets
from 2235e6a. Only the separate crown and screen feedback animate. This crown edit is a conscious
exception to the unmodified-device marketing rule above, not a claim of Apple approval.

## Agent marks — list and order of 2026-11-29

Every agent takes the same sentence, so the site names agents by their marks only: 28 products in two rows,
China and the rest of the world, each ordered by how much it is used (the reader's own market comes first).
A local mark for each was explicitly requested by the site owner; this supersedes the earlier name-only
display. It does not grant trademark permission or change the published restrictions listed below. Marks
identify compatibility only; no affiliation, endorsement or partnership is claimed. Marks are shown in each
owner's official colours, unmodified apart from scaling. Names and marks remain the property of their owners.

**Order.** Assistants first, by monthly users; then the agents that work on a computer, by developer-survey
share. One mark stands for a vendor's assistant and its coding agent (Claude and Claude Code, Kimi and Kimi
Code, Qwen and Qwen Code). Figures as read on 2026-11-29:

- China, consumer apps: QuestMobile, September 2026 (Doubao, Qwen, DeepSeek, Yuanbao), and the AI产品榜 app
  ranking of June 2026 for the rest (Kimi, Ernie, ChatGLM, Coze, iFlytek Spark). Three apps that rank among
  them are left out because they are not general assistants an agent task is given to: Quark (a browser and
  search app), Ant's health assistant and Nami AI (search).
- Outside China, assistants: Similarweb's share of visits, October 2026 (ChatGPT, Gemini, Claude, DeepSeek,
  Grok, Copilot, Perplexity); Meta AI is placed by Meta's own monthly-user figure.
- Personal agents: First Page Sage, October 2026 (Meta Muse, Manus with its Cue app, Grok Bot, OpenClaw).
- Agents on a computer: Stack Overflow Developer Survey 2026 (Claude Code, GitHub Copilot, Codex, Cursor,
  Antigravity, Windsurf); for China, WorkBuddy, Qoder and Trae by Analysys (易观) desktop visits of
  September 2026 and vendor figures, where Qoder against Trae is close.

The panels disagree on absolute numbers and several figures reached us through secondary reports, so the order
is an informed ranking, firm at the top of each row and approximate from the middle down.

**Artwork.** `@lobehub/icons-static-svg` **1.106.0** (MIT), https://unpkg.com/@lobehub/icons-static-svg@1.106.0/ ,
cited as **lobe** with the icon's name; other files are vendor favicons or brand-kit symbols fetched on
2026-11-28. All are saved under `public/agent-marks/`.

| Agent | Local file | Artwork source |
| --- | --- | --- |
| Doubao 豆包 | doubao.svg | lobe `doubao-color` |
| Qwen 千问 | qwen.svg | lobe `qwen-color` |
| DeepSeek | deepseek.svg | lobe `deepseek-color` |
| Yuanbao 腾讯元宝 | yuanbao.svg | lobe `yuanbao-color` |
| Kimi | kimi.svg | lobe `kimi-color` |
| Ernie 文小言 | wenxin.svg | lobe `wenxin-color` |
| ChatGLM 智谱清言 | qingyan.svg | lobe `qingyan-color` |
| Coze 扣子 | coze.svg | lobe `coze` |
| iFlytek Spark 讯飞星火 | spark.svg | lobe `spark-color` |
| WorkBuddy | workbuddy.svg | lobe `workbuddy-color` (saved 2026-11-28); https://www.codebuddy.cn/work/ |
| Qoder | qoder.svg | lobe `qoder-color` (saved 2026-11-28); https://qoder.com |
| Trae | trae.svg | lobe `trae-color` (saved 2026-11-28); https://www.trae.ai |
| ChatGPT | chatgpt.svg | lobe `openai` |
| Gemini | gemini.svg | lobe `gemini-color` |
| Claude | claude.svg | lobe `claude-color` (saved 2026-11-28); https://claude.ai |
| Meta AI | meta-ai.svg | lobe `metaai-color` |
| Grok | grok.svg | lobe `grok` |
| Copilot | copilot.svg | lobe `copilot-color` |
| Perplexity | perplexity.svg | lobe `perplexity-color` |
| Muse | muse.svg | lobe `muse-color` |
| Manus · Cue | manus.svg | lobe `manus` (Cue has no separate mark in the pack; it is Manus's app) |
| Grok Bot | grok-bot.svg | lobe `grokbot` |
| GitHub Copilot | github-copilot.svg | lobe `githubcopilot` |
| Codex | codex.svg | lobe `codex-color` (saved 2026-11-28); https://openai.com/codex/ |
| Cursor | cursor.svg | favicon https://cursor.com/favicon.svg (brand https://cursor.com/brand) |
| OpenClaw | openclaw.svg | lobe `openclaw-color` |
| Antigravity | antigravity.svg | lobe `antigravity-color` |
| Windsurf | windsurf.svg | lobe `windsurf` |

Published restrictions that remain relevant: Anthropic requires permission
(https://www.anthropic.com/legal/trademark-guidelines), GitHub restricts Copilot icon usage
(https://brand.github.com/foundations/logo), Google requires brand approval
(https://about.google/brand-resource-center/brand-terms/), Tencent reserves brand rights
(https://www.codebuddy.ai/document/enterprise-agreement), and Qwen prohibits unauthorized mark publication
(https://qwen.ai/termsservice). The other owners' brand terms were not reviewed one by one. Public artwork
availability is not a trademark license. No vendor was contacted. The owner's requested display overrides the
earlier site policy, not these owners' legal terms.

## Fonts
`public/fonts/inter-latin-wght.woff2` — Inter, SIL Open Font License 1.1 (`public/fonts/LICENSE.txt`).
