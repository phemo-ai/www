/**
 * The site is one page, zh-Hans at / and en at /en/: the figure, what the app does, privacy, what you need and the
 * questions. The privacy policy, the terms of use and the release notes open in dialogs on that page (dialogs()).
 * Bodies are trusted HTML.
 */
import { VERSION, releaseNotes } from "./live";
import { pricing } from "./intelligence";
import { scene } from "./scene";
import { watchFeatures } from "./watch-features";
import { secondaryAgent } from "./agents";
export type Lang = "zh" | "en";

export interface PageText {
  title: string;
  description: string;
  body: string;
}

interface HomeCopy {
  title: string; description: string;
  reqH: string; req: [string, string][];
  faqH: string; faq: [string, string][]; ask: string;
}

const HOME: Record<Lang, HomeCopy> = {
  zh: {
    title: "Phemo · Apple Watch 上的全天录音，只留你说过的话",
    description: "戴上就录，表盘照常；只录人声，在 iPhone 本地转写，全部存在你自己的 iCloud，用 Apple 智能回答问题、提炼要点和整理待办。",
    reqH: "需要什么",
    req: [["手表", "Apple Watch，watchOS 26 或更新"], ["手机", "iPhone，iOS 27 或更新"], ["iCloud", "登录 Apple 账户并打开 iCloud 云盘"], ["Apple 智能", "支持并启用 Apple 智能的 iPhone，受设备、语言和地区可用性限制"]],
    faqH: "常见问题",
    faq: [
      ["会很耗电吗？", "安静时手表只在判断有没有人说话，不编码也不上传；有人说话时才处理。实际续航取决于机型、电池状况和说话多少，建议先戴一个工作日试试。"],
      ["会录到别人吗？", "会。Phemo 录的是你身边的人声，录音时手表顶部会一直显示麦克风标志。请遵守当地法律，需要时告知对方并取得同意。"],
      ["你们能看到我的录音吗？", "看不到。Phemo 没有处理你数据的服务器：录音在你的 iPhone 上转成文字，全部内容只存在你的 iCloud。你自己的 agent 在你的电脑上读取这些文件；它怎样处理数据，取决于那个 agent 和你用的工具。"],
      ["iPhone 不在身边也能用吗？", "能。手表只要能联网（借 iPhone、Wi‑Fi 或蜂窝网络），就把录音直接存进你的 iCloud；没网时先留在手表上。iPhone 从 iCloud 取回再转写：Phemo 开着时随到随转，没开时等系统在后台唤醒它，或在你下次打开时补上。"],
      ["来电话时会怎样？", "通话、Siri 等会暂时占用麦克风，录音会中断（watchOS 不允许 app 录通话内容）。结束后 Phemo 自动恢复；系统不允许恢复时，手表会轻震并发通知，点一下即可继续。"],
      ["怎样最快开始录音？", "长按表盘 → 编辑 → 复杂功能，加入 Phemo。之后点一下表盘上的 Phemo 就会打开并开始录音，放下手腕即可。"],
      ["能识别哪些语言？", "转写用的是 iPhone 上 Apple 的语音识别，支持普通话、英文等 Apple 提供的语言，跟随你的系统语言。"],
      ["没有 Apple 智能，怎么得到总结和待办？", "仍可录音、转写、搜索和回听。Apple 智能需要受支持的设备、语言和地区，并在系统设置中启用。"],
      ["怎样删除我的数据？", "在 iPhone 的 Phemo 中打开“信息 → 删除全部数据”，会删除你 iCloud 里的全部 Phemo 数据，无法恢复。我们这边没有你的数据。"],
    ],
    ask: `还有问题？写信给 <a href="mailto:support@phemo.app">support@phemo.app</a>，附上手表型号、watchOS 版本和问题发生的大致时间。`,
  },
  en: {
    title: "Phemo · Always-on recording on Apple Watch that keeps only what was said",
    description: "Wear it and it records, with your watch face as usual. Speech only, transcribed on your iPhone and stored in your own iCloud. Ask Apple Intelligence for answers, highlights and to-dos.",
    reqH: "What you need",
    req: [["Watch", "Apple Watch on watchOS 26 or later"], ["Phone", "iPhone on iOS 27 or later"], ["iCloud", "Signed in, with iCloud Drive on"], ["Apple Intelligence", "A supported iPhone with Apple Intelligence enabled; device, language and regional availability apply"]],
    faqH: "Questions",
    faq: [
      ["Does it drain the battery?", "In silence the watch only checks whether someone is talking; nothing is encoded or uploaded. Real battery life depends on the model, battery health and how much is said; try it for a working day."],
      ["Does it record other people?", "Yes. Phemo records voices around you, and the microphone indicator shows while it does. Follow local law and tell people or get consent where required."],
      ["Can you see my recordings?", "No. Phemo has no server that handles your data: audio is transcribed on your iPhone and everything lives only in your iCloud. Your own agent reads those files on your computer; how it handles data depends on that agent and the tools you use."],
      ["Does it work without my iPhone nearby?", "Yes. Whenever the watch is online (through the iPhone, Wi‑Fi or cellular) it saves what you say straight to your iCloud; offline, audio waits on the watch. Your iPhone fetches it from iCloud and transcribes it: right away while Phemo is open, otherwise when iOS wakes Phemo in the background or the next time you open it."],
      ["What happens when a call comes in?", "Calls, Siri and similar take the microphone and recording pauses (watchOS never lets apps record calls). Phemo resumes afterwards; if the system won't allow it, the watch taps your wrist and shows a notification, and one tap continues."],
      ["What's the fastest way to start?", "Touch and hold your watch face → Edit → Complications, and add Phemo. Then one tap on Phemo opens it and starts recording; lower your wrist."],
      ["Which languages are recognised?", "Transcription uses Apple's speech recognition on your iPhone, so it covers the languages Apple supports, including Mandarin Chinese and English, following your system language."],
      ["No Apple Intelligence: how do I get summaries and to-dos?", "Recording, transcription, search and playback still work. Apple Intelligence needs a supported device, language and region, and must be enabled in system settings."],
      ["How do I delete my data?", "In Phemo on your iPhone, open Info → Delete All Data. It deletes all Phemo data in your iCloud and cannot be undone. We hold none of your data."],
    ],
    ask: `More questions? Email <a href="mailto:support@phemo.app">support@phemo.app</a> with your watch model, watchOS version and roughly when it happened.`,
  },
};

function home(lang: Lang): string {
  const c = HOME[lang];
  return `${scene(lang)}
${secondaryAgent(lang)}
${watchFeatures(lang)}

<section class="more"><div class="wrap more-grid">
<div>
<h2>${c.reqH}</h2>
<dl class="req">${c.req.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
</div>
<div id="faq">
<h2>${c.faqH}</h2>
<div class="faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
<p class="ask">${c.ask}</p>
</div>
</div></section>
${pricing(lang)}`;
}

const UPDATED = { zh: "生效日期：2026 年 12 月 2 日", en: "Effective 2 December 2026" };

interface Doc { title: string; body: string }

function privacyPolicy(lang: Lang): Doc {
  if (lang === "zh") {
    return {
      title: "隐私政策",
      body: `<p class="updated">${UPDATED.zh}</p>
<p>Phemo 由 Benchyard Co., Limited（香港，下称「我们」）提供。Phemo 会录下你身边的人声，这是非常私密的数据，所以我们的设计是：<strong>你的录音、文字、要点和待办保存在你自己的设备和 iCloud 里；可选分享与系统集成见下文。Phemo 没有处理你数据的服务器，我们看不到也拿不到这些内容。</strong>下面用平实的语言说明数据怎么流转。</p>

<h2>存在你自己 iCloud 里的数据</h2>
<div class="tablewrap"><table>
<tr><th>数据</th><th>内容</th></tr>
<tr><td>录音片段</td><td>Apple Watch 检测到有人说话时录下的音频。安静的部分不录。可能包含你和身边其他人的声音。</td></tr>
<tr><td>转写文字</td><td>录音转成的文字和每句话的时间</td></tr>
<tr><td>要点和待办</td><td>根据当天文字生成的总结、要点和待办，以及你的修改</td></tr>
<tr><td>Markdown 文件</td><td>iPhone 把每天的内容写进 iCloud 云盘的 Phemo 文件夹，方便你和你自己的 agent 读取</td></tr>
</table></div>
<p>这些数据保存在你 Apple 账户的 iCloud 中（CloudKit 私有数据库和 iCloud 云盘），由 Apple 按其 iCloud 条款存储和加密；中国大陆的 iCloud 由云上贵州运营。我们无法访问你的 iCloud。</p>

<h2>在你设备上完成的处理</h2>
<ul>
<li><strong>转写</strong>：录音在你的 iPhone 上用 Apple 的语音识别转成文字，音频不会发给我们或任何语音识别服务。</li>
<li><strong>要点和待办（Apple 智能）</strong>：内置总结、要点和待办仅由支持并启用 Apple 智能的 iPhone 上的 Apple 模型生成，自动每日总结在设备上完成；功能受设备、语言和地区可用性限制。</li>
</ul>

<h2>可选智能功能与系统集成</h2>
<p>在获准启用 Apple 私有云计算的版本中，只有经你开启，复杂问答的相关文字才会发送至 Apple，受可用性与使用额度限制。自动每日摘要始终在设备上处理，Phemo 不运营 AI 服务器。</p>
<p>聚焦搜索与 Siri 内容发现默认关闭。开启后，会将转写文字写入这台设备的系统索引，关闭后移除索引。小组件文字预览另设开关。添加提醒事项或日历事件需要你确认并授予相应权限。这些副本属于对应应用，删除 Phemo 数据不会删除它们。</p>
<p>翻译与写作工具遵循 Apple 的系统设置和条款。分享给个人 agent 时，会将你选择的内容交给对应应用。</p>
<h2>你自己的 agent</h2>
<p>没有 Apple 智能时，Phemo 仍会在 iPhone 本地转写并将原话写成 iCloud 云盘里的 Markdown。你可以让自己的 agent 读取这些文件，由它总结、提取待办并使用它自己的工具完成工作。读取范围由你的授权决定；它如何处理数据、是否传到境外，适用该 agent 和所用工具的条款与隐私政策。内容不经过 Phemo 服务器。</p>

<h2>我们收集的数据</h2>
<p>无。Phemo 不需要注册账号，不收集位置、通讯录或健康数据，不使用广告标识符，不接入任何第三方统计或广告 SDK。如果你给我们写信，我们只用你提供的信息回复你。</p>

<h2>其他会接触数据的一方</h2>
<ul>
<li><strong>Apple</strong>：iCloud 存储你的数据；语音识别和每日总结在设备上运行。可选私有云计算由 Apple 处理。</li>
<li><strong>你自己的 agent</strong>：只有你自己在电脑上把 agent 指向 iCloud 云盘里的 Phemo 文件夹，它才能读取这些文件。它如何处理数据，适用它自己的隐私政策。</li>
</ul>
<p>我们不会出售数据，也不会用你的录音或文字训练 AI 模型。</p>

<h2>你的权利</h2>
<ul>
<li><strong>删除</strong>：在 iPhone 的 Phemo 中打开「信息 → 删除全部数据」，会删除你 iCloud 里的全部 Phemo 数据（录音、文字、要点、待办和云盘文件）。你也可以在 iPhone 的「设置 → Apple 账户 → iCloud → 管理储存空间」里自行删除。</li>
<li><strong>停止</strong>：随时在手表上停止录音；在电脑上移除 agent 的 Phemo 配置即可停止它读取。</li>
<li><strong>访问和导出</strong>：所有内容都在你的 iCloud 里，云盘中的 Markdown 文件可以直接复制带走。</li>
</ul>

<h2>录下他人的声音</h2>
<p>Phemo 会录到你身边其他人说的话。请遵守所在地的法律，在需要时告知对方并取得同意，不要在法律禁止的场合使用。</p>

<h2>儿童</h2>
<p>Phemo 不面向 14 周岁以下的儿童，我们不会有意收集儿童的数据。</p>

<h2>变更</h2>
<p>本政策如有重要变更，我们会在 App 内或本网站提前告知。</p>

<h2>联系我们</h2>
<p>邮箱：<a href="mailto:support@phemo.app">support@phemo.app</a><br>Benchyard Co., Limited，香港旺角花园街 2-16 号好景商业中心 27 楼 18 室</p>`,
    };
  }
  return {
    title: "Privacy Policy",
    body: `<p class="updated">${UPDATED.en}</p>
<p>Phemo is provided by Benchyard Co., Limited, Hong Kong ("we"). Phemo records voices around you, which is very personal data, so it is designed this way: <strong>your audio, transcripts, highlights and to-dos are stored on your devices and in your own iCloud; optional sharing and integrations are described below. Phemo has no server that handles your data, so we cannot see or get to any of it.</strong> Here is how data moves, in plain words.</p>

<h2>Data in your own iCloud</h2>
<div class="tablewrap"><table>
<tr><th>Data</th><th>What it is</th></tr>
<tr><td>Audio chunks</td><td>Audio your Apple Watch records while it detects speech. Silence is not recorded. It may contain your voice and the voices of people near you.</td></tr>
<tr><td>Transcripts</td><td>The text of the audio and the time of each sentence</td></tr>
<tr><td>Highlights and to-dos</td><td>Summaries, highlights and to-dos made from the day's text, and your edits</td></tr>
<tr><td>Markdown files</td><td>Your iPhone writes each day into the Phemo folder in iCloud Drive, so you and your own agents can read it</td></tr>
</table></div>
<p>This data is stored in your Apple Account's iCloud (CloudKit private database and iCloud Drive) and is stored and encrypted by Apple under its iCloud terms; in mainland China, iCloud is operated by GCBD (Guizhou-Cloud Big Data). We cannot access your iCloud.</p>

<h2>Processing on your devices</h2>
<ul>
<li><strong>Transcription</strong>: audio is turned into text on your iPhone with Apple's speech recognition. It is never sent to us or to any speech recognition service.</li>
<li><strong>Highlights and to-dos (Apple Intelligence)</strong>: built-in summaries, highlights and to-dos use Apple's on-device model on supported iPhones with Apple Intelligence enabled. The text stays on the device. This feature is subject to device, language and regional availability.</li>
</ul>

<h2>Optional intelligence and system integrations</h2>
<p>In builds enabled for Apple Private Cloud Compute, you can opt in before relevant text is sent to Apple for complex questions. Apple availability and usage limits apply. Automatic daily summaries remain on device. Phemo does not operate an AI server.</p>
<p>Spotlight and Siri discovery is off until you enable it. This donates transcript text to the device's system index; turning it off removes that index. Widget text previews have a separate choice. Adding a reminder or calendar event requires your confirmation and the applicable system permission. These copies belong to those apps and remain there if you delete Phemo data.</p>
<p>Translation and Writing Tools follow Apple's system settings and terms. Sharing to your own agent transfers the content you select to that app.</p>
<h2>Your own agent</h2>
<p>Without Apple Intelligence, Phemo still transcribes on your iPhone and writes what was said as Markdown in iCloud Drive. You can have your own agent read these files, summarise them, extract to-dos and work with its own tools. Your permissions determine what it can read. Its data handling and processing locations are governed by the agent’s and tools’ terms and privacy policies. Nothing passes through a Phemo server.</p>

<h2>Data we collect</h2>
<p>None. Phemo needs no account, collects no location, contacts or health data, uses no advertising identifier and includes no third-party analytics or advertising SDK. If you email us, we use what you send only to reply.</p>

<h2>Others who handle data</h2>
<ul>
<li><strong>Apple</strong>: iCloud stores your data; speech recognition and daily summaries run on your devices. Apple handles optional Private Cloud Compute requests.</li>
<li><strong>Your own agents</strong> can read the files only if you point them at the Phemo folder in iCloud Drive on your computer. Their own privacy policies govern what they do with it.</li>
</ul>
<p>We never sell data and do not train AI models on your recordings or transcripts.</p>

<h2>Your choices</h2>
<ul>
<li><strong>Delete</strong>: in Phemo on your iPhone, open Info → Delete All Data. It deletes all Phemo data from your iCloud (audio, transcripts, highlights, to-dos and iCloud Drive files). You can also remove it yourself in iPhone Settings → Apple Account → iCloud → Manage Storage.</li>
<li><strong>Stop</strong>: stop recording on the watch at any time; remove the agent's Phemo configuration on your computer to stop it reading.</li>
<li><strong>Access and export</strong>: everything is in your iCloud, and the Markdown files in iCloud Drive can simply be copied.</li>
</ul>

<h2>Recording other people</h2>
<p>Phemo records what people near you say. Follow the law where you are, tell people and get their consent where required, and don't use it where recording is prohibited.</p>

<h2>Children</h2>
<p>Phemo is not directed at children under 14 and we do not knowingly collect their data.</p>

<h2>Changes</h2>
<p>We will announce material changes to this policy in the app or on this site in advance.</p>

<h2>Contact</h2>
<p>Email: <a href="mailto:support@phemo.app">support@phemo.app</a><br>Benchyard Co., Limited, Rm 18, 27/F, Ho King Commercial Centre, 2-16 Fa Yuen Street, Mongkok, Hong Kong</p>`,
  };
}

function terms(lang: Lang): Doc {
  if (lang === "zh") {
    return {
      title: "使用条款",
      body: `<p class="updated">${UPDATED.zh}</p>
<p>欢迎使用 Phemo。Phemo 由 Benchyard Co., Limited（下称「我们」）提供。下载或使用 Phemo，即表示你同意本条款和<a href="#privacy-policy" data-dialog>隐私政策</a>。</p>
<h2>1. 服务内容</h2>
<p>Phemo 在 Apple Watch 上录下人声，在你的 iPhone 本地转写，并把内容存进你自己的 iCloud。内置要点和待办只由支持并启用 Apple 智能的 iPhone 生成，并受设备、语言和地区可用性限制。没有 Apple 智能时，你可以让自己的 agent 读取 Markdown 并总结。语音识别和 AI 生成的结果可能有错误或遗漏，请勿将其作为唯一依据做出重要决定。</p>
<h2>2. 合法使用</h2>
<p>你对使用 Phemo 录下的内容负责。你承诺遵守所在地关于录音、隐私和个人信息保护的法律，在需要时告知被录音的人并取得同意；不在法律或场所规定禁止录音的地方使用；不将 Phemo 用于偷录、跟踪、骚扰或其他侵害他人权益的行为。</p>
<h2>3. 你的内容</h2>
<p>你录下的音频、文字和由此生成的总结归你所有。内容存放在你自己的设备和 iCloud 中，我们不接触也不处理你的内容。你自己使用的 agent 及其工具如何读取和处理文件，适用各自的条款和隐私政策。</p>
<h2>4. 设备与账户</h2>
<p>Phemo 不需要注册账号。请妥善保管你的设备和 Apple 账户；你授权 agent 读取 Phemo 文件及使用其工具，视为你的操作，相关费用由你和该提供方结算。Phemo 计划以一次性付费下载形式发售，不收取 Phemo 订阅费。实际售价与退款政策以你所在地区的 App Store 为准。</p>
<h2>5. 系统限制</h2>
<p>Phemo 受 watchOS 的限制：通话、Siri 等会暂时中断录音；系统可能因电量、内存或更新结束 App；录音需要在 App 前台开始。我们会尽力自动恢复，但不能保证录下所有内容。</p>
<h2>6. 服务变更与中止</h2>
<p>我们可能更新、调整或停止部分功能。若停止整个服务，我们会提前通知；你 iCloud 里的内容仍归你所有并可继续访问。如你违反本条款，我们可以暂停或终止你的使用。</p>
<h2>7. 免责与责任限制</h2>
<p>在法律允许的范围内，Phemo 按「现状」提供。对于录音遗漏、识别错误、AI 生成内容不准确，或因此造成的间接损失，我们不承担责任。我们对你的赔偿总额不超过港币 100 元。</p>
<h2>8. 第三方</h2>
<p>你使用的第三方 AI 助手由其提供方负责，适用其自身的条款和隐私政策。Apple 不是本条款的一方，不对 Phemo 负责，但有权作为第三方受益人执行本条款。</p>
<h2>9. 适用法律</h2>
<p>本条款适用香港特别行政区法律。因本条款产生的争议，双方应先友好协商；协商不成的，提交香港有管辖权的法院解决。</p>
<h2>10. 联系</h2>
<p><a href="mailto:support@phemo.app">support@phemo.app</a></p>`,
    };
  }
  return {
    title: "Terms of Use",
    body: `<p class="updated">${UPDATED.en}</p>
<p>Welcome to Phemo, provided by Benchyard Co., Limited ("we"). By downloading or using Phemo you agree to these terms and our <a href="#privacy-policy" data-dialog>Privacy Policy</a>.</p>
<h2>1. The service</h2>
<p>Phemo records speech on your Apple Watch, transcribes it on your iPhone and stores it in your own iCloud. Built-in highlights and to-dos use only Apple Intelligence on supported iPhones with it enabled, and are subject to device, language and regional availability. Without Apple Intelligence, you can have your own agent read and summarise the Markdown. Transcripts and AI output can contain mistakes or omissions, so don't rely on them alone for important decisions.</p>
<h2>2. Lawful use</h2>
<p>You are responsible for what you record with Phemo. You agree to follow the recording, privacy and data-protection laws that apply to you, to tell people and obtain their consent where required, not to use Phemo where recording is prohibited by law or by the venue, and not to use it for covert recording, stalking, harassment or anything that harms others.</p>
<h2>3. Your content</h2>
<p>The audio you record, its transcripts and the summaries made from them belong to you. They stay on your devices and in your own iCloud; we never receive or process them. Any agent you use and its tools handle the files under their own terms and privacy policies.</p>
<h2>4. Devices and accounts</h2>
<p>Phemo needs no account. Keep your devices and Apple Account safe; authorising an agent to read your Phemo files and use its tools counts as your own action, and any charges are between you and that provider. Phemo is planned as a one-time paid download with no Phemo subscription. Your local App Store displays the final price and applicable refund terms.</p>
<h2>5. System limits</h2>
<p>Phemo works within watchOS limits: calls and Siri interrupt recording for a while, the system may end the app for battery, memory or updates, and recording has to be started from the app. We resume automatically where we can but cannot guarantee that everything is recorded.</p>
<h2>6. Changes and termination</h2>
<p>We may update, change or remove features. If we shut down the whole service we will tell you in advance; what is in your iCloud stays yours and remains accessible. We may suspend or end your use if you break these terms.</p>
<h2>7. Disclaimers and liability</h2>
<p>To the extent the law allows, Phemo is provided "as is". We are not liable for missed recordings, transcription errors, inaccurate AI output or indirect losses arising from them. Our total liability to you is limited to HK$100.</p>
<h2>8. Third parties</h2>
<p>Third-party AI assistants you use are the responsibility of their providers and governed by their own terms and policies. Apple is not a party to these terms and is not responsible for Phemo, but may enforce these terms as a third-party beneficiary.</p>
<h2>9. Governing law</h2>
<p>These terms are governed by the laws of the Hong Kong SAR. Disputes are first to be settled by good-faith negotiation, failing which the competent courts of Hong Kong decide.</p>
<h2>10. Contact</h2>
<p><a href="mailto:support@phemo.app">support@phemo.app</a></p>`,
  };
}

const CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

/**
 * What used to be pages of their own, as dialogs of the one page: a link `<a href="#id" data-dialog>` opens the
 * dialog with that id (site-client/main.mjs), and so does arriving at /#id. Without JavaScript the link jumps to
 * the text, shown in place at the end of the page.
 */
export function dialogs(lang: Lang): string {
  const zh = lang === "zh";
  const policy = privacyPolicy(lang), use = terms(lang);
  const dialog = (id: string, title: string, body: string) => `<dialog class="dlg" id="${id}" aria-labelledby="${id}-h">
<header class="dlg-head"><h2 id="${id}-h">${title}</h2><form method="dialog"><button class="dlg-close" aria-label="${zh ? "关闭" : "Close"}">${CLOSE}</button></form></header>
<div class="dlg-body doc">${body}</div>
</dialog>`;
  return [
    dialog("privacy-policy", policy.title, policy.body),
    dialog("terms", use.title, use.body),
    dialog("whats-new", zh ? `更新说明 · Phemo ${VERSION}` : `What's new · Phemo ${VERSION}`, releaseNotes(lang)),
  ].join("\n");
}

export function page(lang: Lang): PageText {
  const c = HOME[lang];
  return { title: c.title, description: c.description, body: home(lang) };
}
