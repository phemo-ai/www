import { liveWatch, watchFace } from "./live";
type Lang = "zh" | "en";
/** A day on the wrist: speech segments (start, end in hours) between 07:00 and 21:00. */
const SPEECH: [number, number][] = [[7.6, 7.8], [8.9, 9.05], [9.2, 9.55], [10.1, 10.2], [11.6, 11.75], [12.9, 13.3], [14.0, 14.1], [15.45, 15.8], [16.4, 16.5], [17.75, 17.85], [18.3, 18.55], [19.5, 19.9], [20.4, 20.5]];
function dayTimeline(zh: boolean) {
  const x = (h: number) => (((h - 7) / 14) * 100).toFixed(2);
  const segs = SPEECH.map(([a, b]) => `<rect x="${x(a)}%" y="10" width="${(((b - a) / 14) * 100).toFixed(2)}%" height="28" rx="2"/>`).join("");
  const ticks = [7, 12, 17, 21].map((h) => `<span style="left:${x(h)}%">${h}:00</span>`).join("");
  return `<div class="viz viz-day">
<div class="kv"><div><b>${zh ? "14 小时" : "14 h"}</b><small>${zh ? "戴在手上" : "on the wrist"}</small></div><div><b class="ink">${zh ? "2 小时 10 分" : "2 h 10 min"}</b><small>${zh ? "录下的人声" : "of speech kept"}</small></div></div>
<svg class="track" viewBox="0 0 100 48" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="22" width="100%" height="4" rx="2" class="quiet"/><g class="speech">${segs}</g></svg>
<div class="ticks" aria-hidden="true">${ticks}</div>
<p class="legend"><span><i class="sw ink"></i>${zh ? "有人说话：编码、转写、存好" : "Speech: encoded, transcribed, saved"}</span><span><i class="sw quiet"></i>${zh ? "安静：不编码、不存、不上传" : "Silence: not encoded, stored or uploaded"}</span></p>
</div>`;
}

function callStrip(zh: boolean) {
  const phone = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.6 3.5l2.6 3.4-1.6 2.3a12 12 0 0 0 7.2 7.2l2.3-1.6 3.4 2.6-1.4 3a3 3 0 0 1-3 1.6C9.6 21.2 2.8 14.4 2 7.9a3 3 0 0 1 1.6-3z" fill="currentColor"/></svg>';
  const steps = zh
    ? [["15:28", "录音", "speak"], ["15:30", "来电 · 暂停", "call"], ["15:36", "挂断", "end"], ["15:36", "自动续录", "speak"]]
    : [["15:28", "Recording", "speak"], ["15:30", "Call · paused", "call"], ["15:36", "Hung up", "end"], ["15:36", "Resumes by itself", "speak"]];
  const cell = ([t, label, kind]: string[]) => {
    const glyph = kind === "speak"
      ? `<svg class="m" data-mark data-state="speak" viewBox="0 0 120 120" aria-hidden="true"></svg>`
      : `<span class="ph${kind === "end" ? " end" : ""}">${phone}</span>`;
    return `<li class="${kind}">${glyph}<b>${label}</b><small>${t}</small></li>`;
  };
  return `<div class="viz viz-call"><ol>${steps.map(cell).join("")}</ol>
<svg class="wave" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 Q2 2 4 10 T8 10 T12 10 T16 10 T20 10 T24 10" class="w"/><rect x="26" y="9" width="40" height="2" class="gap"/><path d="M68 10 Q70 2 72 10 T76 10 T80 10 T84 10 T88 10 T92 10 T96 10 T100 10" class="w"/></svg>
<p class="legend">${zh ? "通话时 watchOS 占用麦克风；挂断后不用你动手" : "watchOS holds the microphone during the call; afterwards you don't lift a finger"}</p></div>`;
}


const FEATURES = {
  zh: [
      { title: "一键开始，表盘照常", text: "点一下开始录。回到表盘或放下手腕，录音在后台继续，顶部有麦克风标志。", visual: watchFace("zh") },
      { title: "轻点标记，长按停止", text: "说到要紧处轻点一下手表，iPhone 时间线上会插一面小旗，整理时优先看这一段。", visual: liveWatch("zh") },
      { title: "只录人声，撑一整天", text: "手表自己判断有没有人说话，安静时什么都不做。", visual: dayTimeline(true) },
      { title: "来电后自动续录", text: "通话、Siri 结束后自己接着录，接不上会轻震提醒。", visual: callStrip(true) },
    ],
  en: [
      { title: "One tap, your watch face stays", text: "One tap starts it. Press the crown for your watch face or lower your wrist: it keeps recording, with the microphone indicator at the top.", visual: watchFace("en") },
      { title: "Tap to mark, hold to stop", text: "Tap the watch when something matters; a flag lands on the iPhone timeline and that part is looked at first.", visual: liveWatch("en") },
      { title: "Speech only, morning to night", text: "The watch decides whether anyone is talking and does nothing in silence.", visual: dayTimeline(false) },
      { title: "Picks up again after calls", text: "After a call or Siri it resumes on its own, and taps your wrist if it can't.", visual: callStrip(false) },
    ]
};
export function watchFeatures(lang: Lang): string {
  const heading = lang === "zh" ? "手表上录，iPhone 上看" : "Record on your watch, read on your iPhone";
  return `<section class="features" id="features"><div class="wrap"><h2>${heading}</h2><p class="fgroup">Apple Watch</p><div class="fgrid">${FEATURES[lang].map(f => `<div class="feat"><div class="vis">${f.visual}</div><div class="ftxt"><h3>${f.title}</h3><p>${f.text}</p></div></div>`).join("")}</div></div></section>`;
}
