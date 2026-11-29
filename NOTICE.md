# Third-party material on phemo.app

## Apple product bezels
`public/bezels/` — Apple Watch Series 11 46 mm and iPhone 17 Pro
product images from Apple Design Resources (https://developer.apple.com/design/resources/), used as is under the
App Store marketing guidelines (https://developer.apple.com/app-store/marketing/guidelines/): no rotation, cropping,
shadows or animation of the devices; correct relative scale when shown together; nothing enters or leaves a screen.
Apple, Apple Watch, iPhone, iPad, MacBook Air, iCloud and Mac are trademarks of Apple Inc.

## Phemo app screenshots — refreshed 2026-11-28

`public/screens/iphone-today2-{zh,en}.{png,webp}` and `watch-rec-nomark-{zh,en}.{png,webp}`
derive from the app's 2026-11-28 CI screenshots. The iPhone sample-data capsule is removed, retaining
the native calendar-only button frame and the new CI calendar glyph. All remaining text and controls
are the actual CI pixels, downsampled to 540 × 1173. The watch images preserve aspect ratio at 416 px
wide, trimming only black padding to 496 px tall; the complete central mark is removed for the site's
animated vector overlay. Edits are confined to those regions; device artwork is unchanged.
WebP versions of the refreshed screenshots are lossless. The watch-face images remain unchanged:
neither language has the removed information button or AI-service configuration.

## Home interaction artwork — 2026-11-28

The hero is an interactive illustration, with Phemo's actual recording-screen pixels on the Watch,
a live HTML Today transcript on iPhone, and illustrative results produced by the user's own agent.
The iPad and MacBook have been removed from the home page. The Watch and iPhone bezels are used
at every viewport size, at their correct relative scale; the day timeline, the iCloud node, the
iCloud Drive › Phemo library card and the agent panel are drawn HTML. The numbers in the figure
(hours recorded, days kept, what the agent read) are illustrative.

The iCloud glyph (`src/scene.ts`) is the Simple Icons 16.38.1 drawing `icloud` (CC0-1.0 for the drawing),
filled with iCloud's blue, at the owner's request. iCloud is a trademark of Apple Inc.; it marks where
the data is stored, and no affiliation or endorsement is claimed.

The settings gear in the phone figure (`src/scene.ts`) is the Lucide `settings` icon (ISC licence,
https://lucide.dev/license).

## Wordmark

`src/wordmark.ts` — the first letter is a lowercase Greek φ drawn for Phemo as a single pen stroke of even
weight (our own drawing); "hemo" is set in Borel by Rosalie Wagner (Copyright 2023 The Borel Project Authors,
SIL Open Font License 1.1, https://github.com/google/fonts/tree/main/ofl/borel), shaped with its joining
alternates, converted to outlines and merged with the φ into filled paths. No font file is served. The OFL
permits commercial use of the outlines; the font itself is not redistributed.

At the owner's explicit request, the hero restores the separate crown and crownless-watch assets
from 2235e6a. Only the separate crown and screen feedback animate. This crown edit is a conscious
exception to the unmodified-device marketing rule above, not a claim of Apple approval.

## Agent marks — sources refreshed 2026-11-28

All 22 listed agents now have a local mark, as explicitly requested by the site owner. This supersedes
the previous conservative name-only display. It does not grant trademark permission or change the
published restrictions identified in the earlier review. Marks identify compatibility only; no affiliation,
endorsement or partnership is claimed. Marks are shown in each owner's official colours, unmodified apart
from scaling. Names and marks remain the property of their respective owners.

`@lobehub/icons-static-svg` **1.106.0** (MIT) colour SVGs are cited as **lobe-icons** below.
https://unpkg.com/@lobehub/icons-static-svg@1.106.0/ . Other files are official vendor brand kits,
favicons or app symbols, saved under `public/agent-marks/`. Date: **2026-11-28**.

| Agent | Local file | Artwork source |
| --- | --- | --- |
| Claude Code | claude.svg | lobe-icons `claude-color`; brand https://claude.ai |
| Claude Desktop | claude.svg | lobe-icons `claude-color`; brand https://claude.ai |
| Codex | codex.svg | lobe-icons `codex-color`; https://openai.com/codex/ |
| Cursor | cursor.svg | favicon https://cursor.com/favicon.svg (brand https://cursor.com/brand) |
| VS Code · GitHub Copilot | vscode.svg | lobe-icons `copilot-color`; https://primer.style/foundations/icons/copilot-24 |
| Windsurf | windsurf.svg | favicon https://windsurf.com/favicon.svg (brand https://windsurf.com/brand) |
| Gemini CLI | gemini-cli.svg | lobe-icons `geminicli-color`; https://gemini.google.com |
| Zed | zed.svg | brand kit `logo_96.svg` fill #000; https://github.com/zed-industries/zed/blob/ccc939124fa2f366b3029926447fd0a0c46a85c7/assets/icons/logo_96.svg |
| Cline | cline.png | app icon https://github.com/cline/cline/blob/main/assets/icons/icon.png |
| Kiro | kiro.svg | lobe-icons `kiro-color`; favicon https://kiro.dev/icon.svg |
| Goose | goose.svg | official repo https://raw.githubusercontent.com/aaif-goose/goose/main/documentation/static/img/goose.svg |
| LM Studio | lm-studio.svg | brand kit https://lmstudio.ai/assets/marketing/brand/download/logos/lm-studio-icon-color.svg |
| JetBrains AI Assistant | jetbrains.svg | brand kit https://resources.jetbrains.com/storage/products/company/brand/logos/jb_beam.svg |
| WorkBuddy | workbuddy.svg | lobe-icons `workbuddy-color`; https://www.codebuddy.cn/work/ |
| CodeBuddy | codebuddy.svg | lobe-icons `codebuddy-color`; https://www.codebuddy.cn |
| Trae | trae.svg | lobe-icons `trae-color`; https://www.trae.ai |
| Qoder · 通义灵码 | qoder.svg | lobe-icons `qoder-color`; https://qoder.com |
| Kimi Code | kimi-code.svg | lobe-icons `kimi-color`; https://moonshotai.github.io/Branding-Guide |
| Qwen Code | qwen-code.svg | lobe-icons `qwen-color`; https://qwen.ai |
| iFlow CLI | iflow.png | favicon https://cli.iflow.cn/img/favicon.ico (PNG, 2026-11-28) |
| Cherry Studio | cherry-studio.svg | lobe-icons `cherrystudio-color`; https://www.cherry-ai.com |
| 文心快码 Comate | comate.svg | lobe-icons `baidu-color` (Baidu vendor mark); https://comate.baidu.com |

Previously identified restrictions remain relevant: Anthropic requires permission
(https://www.anthropic.com/legal/trademark-guidelines), GitHub restricts Copilot icon usage
(https://brand.github.com/foundations/logo), Google requires brand approval
(https://about.google/brand-resource-center/brand-terms/), Tencent reserves brand rights
(https://www.codebuddy.ai/document/enterprise-agreement), Qwen prohibits unauthorized mark publication
(https://qwen.ai/termsservice), and Baidu prohibits unauthorized use
(https://abc.baidu.com/duty/copyright.html). Public artwork availability is not a trademark license.
No vendor was contacted in this task. The owner's requested display overrides the earlier site policy,
not these owners' legal terms.

## Fonts
`public/fonts/inter-latin-wght.woff2` — Inter, SIL Open Font License 1.1 (`public/fonts/LICENSE.txt`).
