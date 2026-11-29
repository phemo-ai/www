/** Site stylesheet (inlined into every page). Echo brand: paper, ink, light grotesk, lots of air. */
export const SITE_CSS = String.raw`
@font-face{font-family:"Inter";font-style:normal;font-weight:300 500;font-display:swap;src:url(/fonts/inter-latin-wght.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--paper:#F1EEE9;--card:#F7F5F1;--ink:#1B2B2C;--ink2:#3E4B4B;--mute:#8A8F8A;--faint:#B8B5AE;--line:#D9D4CB;
--sans:"Inter",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif;
--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;--pad:clamp(22px,5vw,72px)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.7 var(--sans);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-feature-settings:"ss01","cv11"}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--faint)}
a:hover{text-decoration-color:var(--ink)}
img{display:block;max-width:100%}
h1,h2,h3{font-weight:300;letter-spacing:-.022em;margin:0}
:lang(zh-Hans) h1,:lang(zh-Hans) h2{letter-spacing:.01em}
p{margin:0}
.mute{color:var(--mute)}
.wrap{max-width:1240px;margin:0 auto;padding:0 var(--pad)}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:3px;border-radius:4px}

/* header */
.top{position:fixed;inset:0 0 auto;z-index:40;transition:background .5s,backdrop-filter .5s}
.scrolled .top{background:rgba(241,238,233,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
.brand{display:flex;align-items:center;gap:8px;text-decoration:none;font-weight:400;font-size:19px;letter-spacing:-.01em}
.brand svg{width:26px;height:26px;color:var(--ink)}
.brand .wordmark{width:auto;height:36px;margin:2px 0 0 -3px;fill:currentColor;overflow:visible}
.nav{display:flex;align-items:center;gap:clamp(14px,2.4vw,30px);font-size:14px}
.nav a{text-decoration:none;color:var(--ink2)}
.nav a:hover,.nav a[aria-current]{color:var(--ink)}
.lang{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:12.5px;letter-spacing:.02em}
@media (max-width:640px){.nav .opt{display:none}}

/* buttons */
.pill{display:inline-flex;align-items:center;gap:8px;background:var(--ink);color:var(--paper);border-radius:999px;padding:11px 20px;font-size:14px;text-decoration:none;letter-spacing:.01em}
.pill svg{width:15px;height:15px}
.pill.soft{background:transparent;color:var(--ink);border:1px solid var(--line)}
a.pill:hover{opacity:.88}

/* home: hero */
.home main{padding-top:68px}
.nb{white-space:nowrap}
.hero{padding:clamp(36px,6vw,84px) 0 clamp(48px,6vw,84px)}
.hero-grid{display:grid;grid-template-columns:1fr auto;gap:clamp(28px,5vw,80px);align-items:center}
.hero h1{font-size:clamp(34px,4.2vw,58px);line-height:1.14}
:lang(zh-Hans) .hero h1{line-height:1.28}
.hero .sub{margin-top:22px;max-width:30em;font-size:clamp(16px,1.35vw,19px);line-height:1.75;color:var(--ink2)}
.actions{margin-top:30px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.req-line{margin-top:16px;font-size:13.5px;color:var(--mute)}

/* Apple product bezels, used as is; the screen sits in the bezel's transparent screen area */
.dev{position:relative;margin:0;flex:none}
.dev picture,.dev img{display:block;width:100%;height:auto}
.dev .bez{position:relative;z-index:1}
.dev .scr,.dev .scrwrap{position:absolute;z-index:0;overflow:hidden}
.iphone{width:var(--pw,290px)}
.iphone .scr{left:5.3333%;top:2.5%;width:89.3333%;height:95%}
.iphone .scr img{width:100%;height:100%}
.watch{width:var(--ww,170px)}
.watch .scrwrap{left:12.8571%;top:21.8182%;width:74.2857%;height:56.3636%;background:#000}
.watch .scrwrap .scr{position:static}
.watch .scrwrap img{width:100%;height:100%}
.wmark{position:absolute;left:50%;top:33.87%;width:34.6%;height:auto;aspect-ratio:1;transform:translate(-50%,-50%);color:#F1EEE9}
/* Both products at the same physical scale: watch width = 0.5853 × phone width (460 vs 326 ppi screens). */
.duo{--pw:290px;--ww:calc(var(--pw) * .5853);display:flex;align-items:flex-end;gap:clamp(16px,2.4vw,34px)}
@media (max-width:900px){.hero-grid{grid-template-columns:1fr}.duo{justify-content:center}}
.hero-grid>*{min-width:0}
/* Phones: the watch would fall below Apple's 200 px minimum next to the phone, so the hero shows the phone alone (the watch is in the first feature). */
@media (max-width:600px){.hero h1 br{display:none}.duo{--pw:min(64vw,250px)}.duo .watch{display:none}}

/* features */
.features,.more{padding:clamp(56px,7vw,100px) 0;border-top:1px solid var(--line)}
.home h2{font-size:clamp(26px,2.6vw,36px);line-height:1.2;margin-bottom:clamp(24px,3vw,40px)}
.fgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,2vw,28px)}
.feat{background:var(--card);border-radius:22px;padding:18px 18px 24px;display:flex;flex-direction:column}
.feat .vis{min-height:300px;flex:1;display:grid;place-items:center;margin-bottom:18px;border-radius:14px}
.feat>h3{font-size:18px;font-weight:400;line-height:1.4;padding:0 4px}
.feat>p{margin-top:6px;font-size:14.5px;line-height:1.7;color:var(--ink2);padding:0 4px}
.feat .watch{--ww:200px}
@media (max-width:1060px){.fgrid{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.fgrid{grid-template-columns:1fr}.feat .vis{min-height:220px;padding:8px 0}}

.viz{width:100%;padding:6px 8px;font-size:13px;color:var(--ink2)}
.viz small{display:block;font-size:12px;color:var(--mute)}
.legend{margin-top:14px;font-size:12px;color:var(--mute);line-height:1.5}
.legend span{display:flex;align-items:center;gap:8px}
.legend span+span{margin-top:4px}
.sw{display:inline-block;width:14px;height:8px;border-radius:2px}
.sw.ink{background:var(--ink)}.sw.quiet{background:#D6D1C8}

.viz-day .kv{display:flex;gap:28px;margin-bottom:18px}
.viz-day .kv b{display:block;font-weight:300;font-size:26px;letter-spacing:-.01em;color:var(--mute)}
.viz-day .kv b.ink{color:var(--ink)}
.viz-day .track{width:100%;height:48px;display:block}
.viz-day .quiet{fill:#D6D1C8}.viz-day .speech{fill:var(--ink)}
.viz-day .ticks{position:relative;height:18px;margin-top:4px}
.viz-day .ticks span{position:absolute;transform:translateX(-50%);font-size:10.5px;color:var(--mute)}
.viz-day .ticks span:first-child{transform:none}.viz-day .ticks span:last-child{transform:translateX(-100%)}

.viz-call ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}
.viz-call li{display:flex;flex-direction:column;align-items:center;gap:6px}
.viz-call li b{font-weight:400;font-size:13px;color:var(--ink);line-height:1.3}
.viz-call .m{width:44px;height:44px;color:var(--ink)}
.viz-call .ph{width:44px;height:44px;border-radius:22px;display:grid;place-items:center;background:#E4DED4;color:var(--ink2)}
.viz-call .ph.end{background:transparent;border:1px dashed var(--faint);color:var(--mute)}
.viz-call .ph.end svg{transform:rotate(135deg)}
.viz-call .wave{width:100%;height:28px;margin-top:16px;display:block}
.viz-call .w{fill:none;stroke:var(--ink);stroke-width:1.6;vector-effect:non-scaling-stroke}
.viz-call .gap{fill:#D6D1C8}


.viz-todos .ui{background:#fff;border-radius:18px;padding:14px 16px;max-width:330px;margin:0 auto;box-shadow:0 1px 0 rgba(0,0,0,.03)}
.ui-h{font-size:11.5px;font-weight:500;color:var(--mute);margin:2px 0 6px}
.ui-sum{font-size:13.5px;line-height:1.6;color:var(--ink);padding-bottom:10px;border-bottom:1px solid #ECE8E1;margin-bottom:8px}
.ui-todo{display:flex;gap:10px;align-items:flex-start;padding:7px 0;font-size:13.5px;color:var(--ink);line-height:1.45}
.ui-todo+.ui-todo{border-top:1px solid #ECE8E1}
.ui-todo i{flex:none;width:16px;height:16px;border:1.4px solid #A8ABA6;border-radius:50%;margin-top:1px}

.ui-more{color:var(--mute);white-space:nowrap}
.ui-all{margin-top:6px;padding-top:9px;border-top:1px solid #ECE8E1;font-size:14px;color:var(--ink2)}
.viz-play .ui{background:#fff;border-radius:18px;padding:14px 16px 12px;max-width:330px;margin:0 auto;box-shadow:0 1px 0 rgba(0,0,0,.03)}
.ui-para{font-size:14px;line-height:1.55;padding:7px 0;color:var(--ink)}
.ui-para time{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--mute);font-variant-numeric:tabular-nums}
.ui-para.quiet{color:var(--mute)}
.ui-para.on time{color:var(--ink)}
.ui-para.on{color:var(--mute)}
.ui-para.on b{font-weight:400;color:var(--ink)}
.ui-para .spk{display:inline-flex;width:14px;height:14px}
.ui-para .spk svg{width:100%;height:100%}
.ui-player{display:flex;align-items:center;gap:10px;margin-top:6px;background:var(--card);border-radius:999px;padding:6px 14px 6px 6px}
.ui-player .pp{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--paper)}
.ui-player .pp svg{width:14px;height:14px}
.ui-player .bar{flex:1;height:3px;border-radius:2px;background:#DDD8CF;overflow:hidden}
.ui-player .bar i{display:block;width:38%;height:100%;background:var(--ink)}
.ui-player small{flex:none;margin:0;font:12px var(--mono);color:var(--ink2)}

.more-grid{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(28px,6vw,96px)}
.req{margin:0;border-top:1px solid var(--line)}
.req div{display:grid;grid-template-columns:5em 1fr;gap:14px;padding:13px 0;border-bottom:1px solid var(--line);font-size:15px}
.req dt{color:var(--mute)}.req dd{margin:0}
.faq details p{color:var(--ink2);font-size:15px;line-height:1.8}
.faq summary{font-size:16px;padding:14px 34px 14px 0}
@media (max-width:760px){.more-grid{grid-template-columns:1fr}}
.legal{flex-basis:100%;font-size:11.5px;color:var(--faint)}

/* footer */
footer{padding:34px 0 46px;font-size:13px;color:var(--mute);background:#E9E4DC}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between}
footer nav{display:flex;flex-wrap:wrap;gap:8px 22px}
footer a{text-decoration:none}footer a:hover{color:var(--ink)}
.doc~footer,.page footer{background:transparent;border-top:1px solid var(--line)}
.home footer{background:transparent;border-top:1px solid var(--line)}

/* documents: privacy, terms, support, agents */
.doc{padding:clamp(130px,14vw,190px) var(--pad) clamp(80px,10vw,140px)}
.narrow{max-width:700px;margin:0 auto}
.doc h1{font-size:clamp(36px,5vw,60px);line-height:1.15}
.doc .updated{margin:18px 0 44px;color:var(--mute);font-size:15px;line-height:1.75}
.doc h2{font-size:clamp(21px,2.1vw,26px);font-weight:400;margin:56px 0 16px;padding-top:26px;border-top:1px solid var(--line)}
.doc p,.doc li{font-size:16.5px;line-height:1.85;color:var(--ink2)}
.doc p+p{margin-top:14px}
.doc strong{font-weight:500;color:var(--ink)}
.doc ul,.doc ol{padding-left:1.3em;margin:12px 0}
.doc li{margin:8px 0}
.doc li::marker{color:var(--mute)}
.tablewrap{overflow-x:auto;margin:18px 0}
.doc table{border-collapse:collapse;width:100%;font-size:14.5px;line-height:1.65}
.doc th{text-align:left;font-weight:400;color:var(--mute);font-size:12.5px;letter-spacing:.04em;padding:10px 14px 10px 0;border-bottom:1px solid var(--ink2)}
.doc td{vertical-align:top;padding:13px 14px 13px 0;border-bottom:1px solid var(--line);color:var(--ink2)}
.doc td:first-child{color:var(--ink);white-space:nowrap}
@media (max-width:640px){
  .doc table,.doc tbody,.doc tr,.doc td{display:block;width:100%}
  .doc tr:first-child{display:none}
  .doc tr{padding:14px 0;border-bottom:1px solid var(--line)}
  .doc td{border:0;padding:2px 0}
  .doc td:first-child{font-weight:500;white-space:normal}
}
.doc td .inline{white-space:nowrap;word-break:normal}
.inline{font-family:var(--mono);font-size:.86em;background:#E8E3DB;border-radius:5px;padding:2px 6px;color:var(--ink);word-break:normal;overflow-wrap:anywhere}
.code{font-family:var(--mono);font-size:13.5px;line-height:1.7;background:#1B2B2C;color:#E9E4DC;border-radius:10px;padding:16px 18px;margin:12px 0;white-space:pre-wrap;word-break:break-all}
.note{margin:22px 0;padding:4px 0 4px 18px;border-left:2px solid var(--ink);color:var(--ink2);font-size:15.5px;line-height:1.8}
details{border-bottom:1px solid var(--line)}
details:first-of-type{border-top:1px solid var(--line)}
summary{cursor:pointer;list-style:none;padding:18px 34px 18px 0;font-size:17px;position:relative}
summary::-webkit-details-marker{display:none}
summary::after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;border-right:1px solid var(--ink2);border-bottom:1px solid var(--ink2);transform:translateY(-70%) rotate(45deg);transition:transform .3s}
details[open] summary::after{transform:translateY(-30%) rotate(-135deg)}
details p{padding:0 0 20px}

/* The bezel's opening is rounded (about 120 px on 416×496) and its ring is ~24 px thick at the corners. A 70 px radius
   keeps the screen wholly under the ring: no page colour inside the opening, no black tip outside the case. */
.watch .scrwrap{border-radius:16.8%/14.1%;container-type:inline-size}
/* Live watch: real recording screen with the animated mark, or the watch face (data-state). */
.live .wapp,.live .wface{position:absolute;inset:0}
.live .wapp{transition:transform .5s cubic-bezier(.3,.75,.25,1),opacity .35s ease;transform-origin:50% 42%}
.wui{position:absolute;inset:0;background:#000;color:#fff;font-family:-apple-system,"SF Pro Rounded","SF Pro Text",var(--sans);text-align:center;line-height:1.2}
.wui-top{position:absolute;left:9cqw;right:10cqw;top:6cqw;display:flex;align-items:center;justify-content:space-between}
.wui-logo{display:flex}
.wui-logo .wordmark{display:block;width:auto;height:13.5cqw;fill:#fff;overflow:visible}
.wui-clock{font-size:8.4cqw;font-weight:500;font-variant-numeric:tabular-nums}
.wmark2{position:absolute;left:50%;top:44%;width:42cqw;height:auto;aspect-ratio:1;transform:translate(-50%,-50%);color:#fff}
.wui-cap,.wui-meta,.wui-hint{position:absolute;left:4cqw;right:4cqw;white-space:nowrap}
.wui-cap{top:66%;font-size:7.2cqw;font-weight:500}
.wui-meta{top:76.5%;display:flex;justify-content:center;align-items:center;gap:3.2cqw;font-size:6.4cqw;color:rgba(235,235,245,.62)}
.wui-meta b{font-weight:400;font-family:var(--mono);font-variant-numeric:tabular-nums}
.wui-meta i{font-style:normal;display:inline-flex;align-items:center;gap:1cqw;color:#FF9F0A}
.wui-meta svg{width:5.6cqw;height:5.6cqw}
.wui-hint{top:87.5%;font-size:5.5cqw;color:rgba(235,235,245,.5)}
.wface{background:#000;color:#fff;font-family:-apple-system,"SF Pro Rounded","Inter",sans-serif;opacity:0;transform:scale(1.06);transition:opacity .45s ease .12s,transform .55s cubic-bezier(.3,.75,.25,1) .08s}
.live[data-rec="0"] .wmic{display:none}
.fcap .rec,.live[data-rec="0"] .fcap .idle{display:inline}
.fcap .idle,.live[data-rec="0"] .fcap .rec{display:none}
.fcap i{font-style:normal}
.live[data-rec="0"] .fcomp svg{opacity:.85}
.wmic{position:absolute;top:4.5%;left:50%;transform:translateX(-50%);width:7.5cqw;height:7.5cqw;border-radius:50%;background:#FF9F0A;color:#000;display:grid;place-items:center}
.wmic svg{width:72%;height:72%}
.fdate{position:absolute;top:15%;left:11%;font-size:7.4cqw;font-weight:600;color:#FF9F0A;letter-spacing:.02em}
.ftime{position:absolute;top:22%;left:9%;font-size:27cqw;font-weight:200;line-height:1;letter-spacing:-.02em}
.fcomp{position:absolute;bottom:13%;left:50%;width:30cqw;height:30cqw;transform:translateX(-50%);border-radius:50%;border:0;padding:0;background:#1C1C1E;display:grid;place-items:center;color:#fff;cursor:pointer}
.fcomp:active{transform:translateX(-50%) scale(.94)}
.fcomp svg{width:74%;height:74%}
.fcap{position:absolute;bottom:5%;left:0;right:0;text-align:center;font-size:6cqw;color:#9A9A9F}
.live[data-state=face] .wapp{transform:scale(.18);opacity:0}
.live[data-state=face] .wface{opacity:1;transform:none}

/* Changelog */
.releases{margin-top:8px}
.rel{padding:26px 0 22px;border-top:1px solid var(--line)}
.rel header{display:flex;align-items:baseline;gap:12px;margin-bottom:10px}
.rel .tag{font-size:12.5px;border:1px solid var(--ink);border-radius:999px;padding:2px 10px;color:var(--ink)}
.rel.next .tag{border-style:dashed;border-color:var(--faint);color:var(--ink2)}
.rel time{font-size:14px;color:var(--mute)}
.rel ul{margin:0;padding-left:1.15em}
.rel li{margin:5px 0}

/* Agents directory */
.agents-dir{max-width:1120px;margin:8px auto 0}
.agents-dir>h2{font-size:clamp(21px,2.1vw,26px);font-weight:400;margin:24px 0 10px}
.agents-dir>p{max-width:760px;color:var(--ink2);font-size:15.5px;line-height:1.8}
.agents-dir .grp{margin:34px 0 14px;font-size:13px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
.agent-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;align-items:start}
.agent-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px 16px 14px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:96px;transition:box-shadow .3s,border-color .3s}
.agent-card:target{border-color:var(--ink);box-shadow:0 0 0 3px rgba(27,43,44,.12)}
.agent-card header{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.agent-card h3{font-size:16px;font-weight:500;margin:0}
.agent-card .form{flex:none;font-size:11.5px;color:var(--mute);border:1px solid var(--line);border-radius:999px;padding:1px 8px}
.agent-card .pill.go{align-self:flex-start;padding:9px 16px;font-size:13.5px}
.agent-card .how{margin:0;font-size:13.5px;line-height:1.6;color:var(--ink2)}
.cmdline,.cfg{position:relative;display:flex;align-items:flex-start;gap:8px;background:#1B2B2C;color:#E9E4DC;border-radius:10px;padding:10px 10px 10px 12px}
.cmdline code{flex:1;min-width:0;font:12.5px/1.6 var(--mono);white-space:pre-wrap;overflow-wrap:break-word}
.cfg pre{flex:1;min-width:0;margin:0;font:12px/1.55 var(--mono);white-space:pre-wrap;overflow-wrap:break-word}
.copy{flex:none;border:1px solid #4A5856;background:transparent;color:#E9E4DC;border-radius:7px;padding:3px 9px;font:inherit;font-size:12px;cursor:pointer}
.copy.done{background:#E9E4DC;color:#1B2B2C}
.agent-card details summary{font-size:12.5px;color:var(--mute);padding:2px 0 8px;cursor:pointer}
.agent-card details summary::after{display:none}
.agent-card details p{padding:0}
.agents-dir .fine{margin-top:22px;font-size:13px;color:var(--mute)}
.doc.wide .agents-dir{padding:0}
/* One sentence connects every agent; the per-agent cards below are the manual route. */
.connect-one{background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px 24px 20px;margin:0 0 34px}
.doc .connect-one h2{font-size:clamp(21px,2.1vw,26px);font-weight:400;margin:0 0 6px;padding:0;border:0}
.connect-one>p{max-width:760px;color:var(--ink2);font-size:15.5px;line-height:1.7;margin:0}
.cmdline.big{margin:14px 0 4px;border-radius:14px;padding:14px 12px 14px 16px;align-items:center}
.cmdline.big code{font:15px/1.6 var(--sans);white-space:normal}
.cmdline.big .copy{font-size:14px;padding:6px 14px;border-radius:999px}
.connect-one ol{margin:14px 0 0;padding-left:1.3em;font-size:15px;line-height:1.75;color:var(--ink)}
.connect-one .fine{margin-top:12px;font-size:14px;color:var(--mute)}
@media(max-width:760px){.connect-one{padding:16px 16px 14px;border-radius:18px}.cmdline.big{flex-direction:column;align-items:stretch}}

/* Fixed Apple artwork; screen-only, touch and keyboard controls. */
.dev .bez{pointer-events:none}
.live .wapp{transition:opacity .25s ease;transform:none}
.live[data-state=face] .wapp{transform:none;opacity:0;pointer-events:none}
.wface{transform:none;transition:opacity .25s ease}
.live[data-state=app] .wface{pointer-events:none}
.crown{position:absolute;z-index:3;left:92%;top:30%;width:10%;height:16%;min-width:44px;min-height:44px;padding:0;border:0;background:transparent;cursor:pointer}
.crown:focus-visible{outline:2px solid var(--ink);outline-offset:5px}
.tapscr:focus-visible{outline:2px solid #fff;outline-offset:-5px}
.tapscr{position:absolute;inset:0;border:0;background:transparent;cursor:pointer;border-radius:22%}

.amark{flex:none;color:#000}
.agent-card h3 .amark{margin-right:10px;vertical-align:-3px}

/* Outcome cards share their exact prompts with /agents. */
.outcomes{padding:88px 0;border-top:1px solid var(--line);background:#e9e6df}
.outcomes-head{max-width:760px;margin-bottom:40px}
.eyebrow{font-size:14px;color:var(--ink2);margin-bottom:12px}
.home .outcomes h2,.outcomes h2{font-size:clamp(32px,3.5vw,48px);line-height:1.2;margin:0 0 20px}
.outcomes-head>p:not(.eyebrow){font-size:17px;line-height:1.7;color:var(--ink2)}
.outcomes-head .outcomes-tools{margin-top:18px;font-size:14px!important}
.outcomes-head small{display:block;font-size:14px;color:var(--ink2);margin-top:10px}
.outcome-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.outcome{min-width:0;display:flex;flex-direction:column;background:var(--card);border:1px solid #fff9;border-radius:24px;padding:28px}
.outcome header{display:flex;align-items:baseline;gap:14px}
.case-number{font:14px var(--mono);color:var(--ink2)}
.outcome h3{font-size:22px;font-weight:400;line-height:1.4;letter-spacing:-.02em}
.outcome blockquote{margin:24px 0 18px;padding:0 0 0 16px;border-left:2px solid #bcb9b1}
.outcome time{display:block;font:14px var(--mono);color:var(--ink2);margin-bottom:6px}
.outcome blockquote p{font-size:19px;line-height:1.6}
.outcome .agent-action{font-size:15px;line-height:1.8;color:var(--ink2);margin-bottom:20px}
.deliverable{border:1px solid var(--line);border-radius:14px;padding:20px;background:#fff;min-height:154px;margin-top:auto;display:flex;flex-direction:column;justify-content:center;gap:16px}
.result-files{display:flex;flex-wrap:wrap;gap:10px}
.file-chip{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;font:14px var(--mono);color:var(--ink);overflow-wrap:anywhere;max-width:100%}
.file-chip i{display:grid;place-items:center;font:500 14px var(--sans);font-style:normal;width:32px;height:38px;background:#edf1ed;border:1px solid #dbe3dc;border-radius:4px;color:#436650;flex:none}
.result-row{display:flex;align-items:flex-start;gap:12px}
.result-check{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#e9f0e8;color:#436650;flex:none}
.result-row b{display:block;font-size:16px;font-weight:500;line-height:1.5}
.result-row div>span,.result-note{display:block;font-size:14px;line-height:1.6;color:var(--ink2);margin-top:4px}
.pr-preview{display:flex;flex-direction:column;gap:10px}
.pr-badge{align-self:flex-start;background:#e7f1e9;color:#386246;padding:3px 9px;border-radius:999px;font-size:14px}
.pr-preview b{font-size:17px;font-weight:500}
.pr-preview code{font:14px var(--mono);overflow-wrap:anywhere}
.pr-preview code span{color:var(--mute)}
.prompt{display:flex;align-items:flex-start;gap:16px;padding-top:20px;margin-top:20px;border-top:1px solid var(--line)}
.prompt p{min-width:0;flex:1;font-size:14px;line-height:1.8;color:var(--ink2);margin:0}
.prompt .copy{font-size:14px;line-height:1.5;min-height:44px;min-width:60px;padding:9px 12px;border:1px solid var(--line);border-radius:999px;color:var(--ink);background:transparent}
.prompt .copy:hover{background:#e9e6df}
.prompt .copy.done{background:var(--ink);color:var(--paper)}
.outcomes>.wrap>.pill{margin-top:32px}
.outcomes.compact{padding:0 0 48px;background:none;border:0}
.doc .outcomes h2{border:0;padding:0;margin:0 0 16px}
.compact .outcomes-head{margin-bottom:24px}
.compact .outcome{padding:20px;border:1px solid var(--line);border-radius:16px}
.compact .outcome h3{font-size:18px}
.compact .outcome p{font-size:14px}
.compact .outcome header{justify-content:flex-start}
.compact .prompt{margin-top:auto;padding-top:16px;border:0}
.compact .outcomes-tools,.compact .outcomes-head small{display:none}
@media(max-width:760px){
.outcomes{padding:56px 0}.outcome-grid{grid-template-columns:1fr;gap:18px}
.outcomes-head{margin-bottom:28px}.outcome{padding:22px}.outcome h3{font-size:21px}
.outcome blockquote p{font-size:18px}.deliverable{padding:16px;min-height:148px}
.prompt{gap:12px}.agent-files{gap:8px}.agent-files>span{font-size:14px;padding:8px}
/* Page copy stays legible; the small type inside device illustrations is their UI at scale. */
.lang,.sc-intro .pill,.scene .fine,.req-line,footer,.legal,.req div,.feat p,.feat h3,.viz small,.legend,.viz-call li b,.ui-h,.ui-sum,.ui-todo,.agent-card .form,.agent-card .how,.agent-card .pill.go,.copy,.agent-card details summary,.agents-dir .grp,.agents-dir .fine,.cmdline code,.cfg pre,.doc th,.code{font-size:14px}
.feat .watch{--ww:200px}.feat .vis{min-height:330px}
.req div{grid-template-columns:6em 1fr}
}
@media(prefers-reduced-motion:reduce){
*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
/* Home hero: one figure drawn after the code. Your iCloud spans the top with its three stores (audio backup, synced
   text, the Markdown folder); under it the Apple Watch (sound), the iPhone (text) and the agent. Rails are measured
   by site-client/main.mjs: amber = audio, sage = text, blue = Markdown and the agent's read-only access.
   Device sizes follow the viewport height (--ph is the phone's height) so the figure fits the first screen. */
.vendor-mark{display:inline-block;object-fit:contain;vertical-align:middle}
.journey{--reserve:432px;--ph:min(clamp(400px,calc(100vh - var(--reserve)),540px),40vw);--pw:calc(var(--ph) * .489);--ww:calc(var(--pw) * .8);--sage:#4f7462;--sage2:#a9bbaf;--tint:#e4ece5;--audio:#d97a00;--blue:#2f7fe6;--band:#e7eff7;--band-line:#d3e1ef;max-width:1240px;margin:0 auto;padding:14px var(--pad) 30px}
@supports (height:100svh){.journey{--ph:min(clamp(400px,calc(100svh - var(--reserve)),540px),40vw)}}
.j-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:16px}
.j-head h1{font-size:clamp(30px,3.2vw,46px);line-height:1.15;letter-spacing:-.03em}
:lang(zh-Hans) .j-head h1{letter-spacing:.01em}
.j-head h1 span{display:inline-block;white-space:pre}
.j-sub{margin-top:6px;max-width:46em;font-size:16px;line-height:1.6;color:var(--ink2)}
.j-cta{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:8px;padding-bottom:4px}
.j-cta small{font-size:14px;color:var(--ink2);white-space:nowrap}
.j-cta .pill{padding:9px 18px;white-space:nowrap}

.stage{--gap:clamp(52px,5.6vw,80px);--zone:42px;position:relative;display:grid;grid-template-columns:calc(var(--ww) + 100px) var(--pw) minmax(0,1fr);grid-template-areas:"head head head" "a b c" "watch phone agent";column-gap:var(--gap)}
.band-bg{grid-area:1/1/3/-1;margin:0 -14px;border-radius:22px;background:var(--band);border:1px solid var(--band-line)}
.rails{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:0}
.rail{fill:none;stroke-width:1.5;stroke-linecap:round;opacity:.38}
.rail-on{fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .6s ease}
.rail-on.is-on{stroke-dashoffset:0}
.r0,.r1{stroke:var(--audio);--c:var(--audio)}.r2{stroke:var(--sage);--c:var(--sage)}.r3,.r4{stroke:var(--blue);--c:var(--blue)}
.rail.r4{stroke-dasharray:2 5}
.rails circle{stroke:#fff;stroke-width:1.5}
.rail-tags{position:absolute;inset:0;z-index:1;pointer-events:none}
.rail-tag{position:absolute;left:0;top:0;display:flex;align-items:center;gap:5px;font-size:12.5px;line-height:1;color:var(--ink2);white-space:nowrap;stroke:none;visibility:hidden}
.rail-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--c)}
.no-js .rail-tags,.no-js .rails,.no-js .simulate,.no-js .copy{display:none}
.icloud{display:block}

/* Your iCloud, across the top: audio backup · synced text · the Markdown folder the agent reads. */
.band-head{grid-area:head;position:relative;z-index:1;display:flex;align-items:center;gap:8px;padding:9px 4px 8px;font-size:14px;line-height:1.3;color:var(--ink2);white-space:nowrap}
.band-head .icloud{width:24px;flex:none}
.band-head b{font-size:15px;font-weight:500;color:var(--ink)}
.band-head small{font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis}
.band-sync{margin-left:auto;display:flex;align-items:center;gap:6px;color:var(--blue)}
.band-sync::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.journey[data-stage=recording] .band-sync::before,.journey[data-stage=saving] .band-sync::before{animation:pulse .6s ease-in-out infinite alternate}
.slot{position:relative;z-index:1;min-width:0;display:flex;align-items:center;gap:10px;margin-bottom:12px;background:#fff;border:1px solid var(--band-line);border-radius:14px;padding:9px 12px;transition:border-color .3s,box-shadow .3s}
.slot-a{grid-area:a;--c:var(--audio)}.slot-b{grid-area:b;--c:var(--sage)}.slot-c{grid-area:c;--c:var(--blue)}
.slot-ico{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;color:var(--c);background:color-mix(in srgb,var(--c) 12%,#fff)}
.slot-ico svg{width:18px;height:18px}
.slot p{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.slot b{font-size:14px;font-weight:500;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.slot small{font-size:12.5px;line-height:1.35;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.slot-c small{display:flex;align-items:center;gap:7px;white-space:nowrap;min-width:0}
.slot-c small span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.slot code{flex:none;font:12px/1.2 var(--mono);color:var(--ink);background:var(--card);border-radius:5px;padding:2px 6px}
.slot-via{flex:none;display:flex;align-items:center;gap:5px;font-size:12.5px;color:var(--ink2)}
.slot-via b{font:500 12px/1 var(--mono);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:4px 6px}
.slot-via i{font-style:normal}
.journey.hit-a .slot-a,.journey.hit-b .slot-b,.journey[data-stage=saving] .slot-c,.journey[data-stage=reading] .slot-c{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 16%,transparent)}

.st{position:relative;z-index:1;display:flex;flex-direction:column;min-width:0;margin-top:var(--zone)}
.st-watch{grid-area:watch;align-items:center;justify-content:center;padding-left:30px}
.st-phone{grid-area:phone;align-items:center;justify-content:center}
.st-agent{grid-area:agent}

/* Watch: what it hears is sound. The bubble is the day's audio so far, never text. */
.bubble{position:relative;width:100%;background:#fff;border:1px solid var(--line);border-radius:16px;padding:9px 12px 9px;margin-bottom:14px}
.bubble::after{content:"";position:absolute;left:50%;bottom:-7px;width:12px;height:12px;background:#fff;border-right:1px solid var(--line);border-bottom:1px solid var(--line);transform:translateX(-50%) rotate(45deg)}
.bub-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.bub-top p{min-width:0;display:flex;flex-direction:column}
.bub-top b{font-size:15px;font-weight:500;line-height:1.35;white-space:nowrap}
.bub-top b span{font-variant-numeric:tabular-nums}
.bub-top small{font-size:12.5px;line-height:1.35;color:var(--ink2);white-space:nowrap}
.bub-track{position:relative;height:30px;margin:7px 0 6px}
.bub-wave{position:absolute;inset:0}
.bub-wave svg{display:block;width:100%;height:100%;overflow:visible}
.bub-wave path{fill:none;stroke-width:1.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.bub-wave.rest path{stroke:var(--sage2);opacity:.7}
.bub-wave.past{transition:clip-path .7s cubic-bezier(.3,.7,.2,1)}
.bub-wave.past path{stroke:var(--ink)}
.bub-now{position:absolute;top:-3px;bottom:-3px;width:0;border-left:1.5px solid var(--audio);transition:left .7s cubic-bezier(.3,.7,.2,1)}
.bub-now::after{content:"";position:absolute;left:-4.5px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--audio);box-shadow:0 0 0 2.5px #fff}
.journey[data-stage=recording] .bub-now::after{animation:pulse .6s ease-in-out infinite alternate}
.bub-ctx{display:flex;align-items:baseline;gap:7px;font-size:13px;line-height:1.35;color:var(--ink2);white-space:nowrap}
.bub-ctx time{flex:none;font:12.5px var(--mono);color:var(--audio)}
.bub-ctx span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.bars{flex:none;display:flex;align-items:center;gap:2px;height:18px;margin-top:2px}
.bars i{width:2px;height:var(--h);border-radius:2px;background:var(--audio);transform:scaleY(.2);opacity:.4}
.journey[data-stage=recording] .bars i{opacity:1;animation:bar .48s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -83ms)}
@keyframes bar{to{transform:scaleY(1)}}
@keyframes pulse{to{transform:scale(1.7);opacity:.5}}
.wdev{display:flex;flex-direction:column;align-items:center}
.journey .watch{margin:0 auto}
.journey .crown{left:93.93%;top:31.82%;width:6.07%;height:11.82%;min-width:0;min-height:0;z-index:3;overflow:visible}
.journey .crown::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%)}
.journey .crown::after{content:"";position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px;border-radius:50%;border:1.5px solid var(--sage);opacity:0;pointer-events:none;animation:crown-hint 3.6s ease-out 2.4s infinite}
.journey .crown.pressed::after{animation:none}
@keyframes crown-hint{0%{opacity:.75;transform:scale(.5)}35%,100%{opacity:0;transform:scale(1.5)}}
.journey .crown picture,.journey .crown img{width:100%;height:100%;object-fit:contain}
.journey .fcomp::before{content:"";position:absolute;inset:-8px;min-width:44px;min-height:44px}
.simulate{display:inline-flex;align-items:center;gap:8px;margin-top:10px;border:0;border-radius:999px;background:var(--ink);color:var(--paper);font:500 15px/1.3 var(--sans);padding:11px 20px 11px 16px;min-height:44px;cursor:pointer;box-shadow:0 6px 18px rgba(27,43,44,.18);transition:transform .15s;white-space:nowrap}
.simulate svg{width:18px;height:18px;transition:color .2s}
.simulate:hover{transform:translateY(-1px)}
.simulate:active{transform:scale(.97)}
.journey[data-stage=recording] .simulate svg{color:#FF9F0A}
.st-hint{margin-top:7px;font-size:13px;line-height:1.4;color:var(--mute);text-align:center}

/* iPhone: the app's Today screen (DayView), drawn in em so it scales with the screen (1em ≈ 17 pt). */
.st-phone .iphone{width:var(--pw)}
.journey .iphone .scr{border-radius:13%/6.2%;background:#f2f2f7;container-type:inline-size}
.pui{position:relative;height:100%;display:flex;flex-direction:column;font-size:5.1cqw;line-height:1.3;color:#000;font-family:-apple-system,BlinkMacSystemFont,var(--sans)}
.pui-status{flex:none;display:flex;justify-content:space-between;align-items:center;height:3.3em;padding:1em 2em 0 2.3em;font-weight:600}
.pui-batt{width:1.6em;height:.75em;border-radius:.25em;background:#000}
.pui-nav{flex:none;display:flex;align-items:center;gap:.25em;padding:.45em .85em .7em}
.pui-nav p{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.pui-nav b{font-size:1.05em;font-weight:600;line-height:1.2}
.pui-nav small{max-width:100%;font-size:.63em;letter-spacing:-.01em;color:#6d6d72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.pui-round{flex:none;display:grid;place-items:center;width:2.6em;height:2.6em;border-radius:50%;background:#fff;box-shadow:0 .1em .7em rgba(0,0,0,.09);color:#000}
.pui-round svg{width:1.3em;height:1.3em}
.pui-list{flex:1;min-height:0;overflow:hidden;padding:0 1em}
.pui-card{background:#fff;border-radius:1.5em;padding:0 .95em}
.pui-tabs .pui-agent svg{width:1.9em;height:1.9em;color:#000}
.pui-label{margin:.8em .95em .5em;font-size:.86em;font-weight:600;color:#8a8a8e}
.pui-para{padding:.75em 0 .7em}
.pui-para+.pui-para,.pui-mark+.pui-para{padding-top:.5em}
.pui-mark{display:flex;align-items:center;gap:.7em;padding:.35em 0 .3em;font-size:.76em;font-variant-numeric:tabular-nums;color:#000}
.pui-mark svg{width:1.25em;height:1.25em}
.pui-para time{display:block;font-size:.72em;color:#8a8a8e;font-variant-numeric:tabular-nums;margin-bottom:.1em}
.pui-para p{font-size:.94em;line-height:1.36}
.pui-now p{min-height:2.72em}
.pui-para .seg-in{animation:seg-in .7s ease-out both}
@keyframes seg-in{from{opacity:0;color:#8a8a8e}to{opacity:1}}
@keyframes caret{50%{opacity:0}}
.pui-tabs{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:.7em;padding:2.2em 1.3em 1.5em;background:linear-gradient(to bottom,rgba(242,242,247,0),#f2f2f7 42%)}
.pui-tabset{flex:1;display:flex;justify-content:space-between;background:rgba(255,255,255,.92);border-radius:2em;padding:.25em;box-shadow:0 .1em .9em rgba(0,0,0,.1)}
.pui-tabset span{flex:1;display:flex;flex-direction:column;align-items:center;gap:.05em;padding:.35em 0 .3em;border-radius:1.7em;color:#3c3c43}
.pui-tabset span.on{background:#ededf0;color:#000}
.pui-tabset svg{width:1.35em;height:1.35em}
.pui-tabset i{font-style:normal;font-size:.62em;font-weight:500}
.pui-tabs .pui-round{width:3.3em;height:3.3em}

/* The agent: the scenarios on top, who does it, what you ask, what comes back; or how to connect it. */
.panel{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid var(--line);border-radius:22px;padding:14px;box-shadow:0 14px 40px rgba(27,43,44,.06)}
.tile{display:grid;place-items:center;aspect-ratio:1;padding:0;border-radius:26%;background:#fff;border:1px solid var(--line);overflow:hidden}
.tile img{width:66%;height:66%}
.pa-cases{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.pa-cases button{appearance:none;height:30px;padding:0 4px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--ink2);font:14px/1 var(--sans);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.pa-cases button:hover{border-color:var(--ink2)}
.pa-cases button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.pa-head{display:flex;align-items:center;gap:10px}
.pa-head .tile{flex:none;width:40px}
.pa-head>div{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.35}
.pa-head b{font-size:16px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pa-status{display:flex;align-items:center;gap:7px;font-size:14px;color:var(--sage);white-space:nowrap}
.pa-status::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:currentColor}
.journey[data-stage=reading] .pa-status::before,.journey[data-stage=working] .pa-status::before{animation:pulse .6s ease-in-out infinite alternate}
.journey:not(.s-asked) .pa-status{color:var(--mute)}
.pa-how{flex:none;appearance:none;font:14px/1.3 var(--sans);color:var(--ink);background:transparent;border:1px solid var(--line);border-radius:999px;padding:6px 12px;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.pa-how:hover{border-color:var(--ink)}
.pa-how[aria-expanded=true]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.pa-run{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}
.pa-ask{display:flex;align-items:flex-end;justify-content:flex-end;gap:8px}
.pa-ask p{min-width:0;background:var(--ink);color:var(--paper);border-radius:16px 16px 4px 16px;padding:8px 13px 9px;font-size:14px;line-height:1.5;transition:background .35s,color .35s,box-shadow .35s}
.pa-ask .copy{transition:opacity .35s}
.journey:not(.s-asked) .pa-ask p{background:transparent;color:transparent;box-shadow:inset 0 0 0 1px var(--line)}
.journey:not(.s-asked) .pa-ask .copy{opacity:0;pointer-events:none}
.pa-tag{display:block;font-size:12px;opacity:.62}
.pa-ask [data-prompt-text]{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.panel .copy{flex:none;border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:999px;font:14px/1.3 var(--sans);padding:6px 12px;min-height:32px;cursor:pointer}
.panel .copy:hover{border-color:var(--ink)}
.panel .copy.done{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.pa-trace{display:flex;align-items:center;gap:6px;font-size:14px;line-height:1.35;color:var(--ink2);white-space:nowrap;transition:opacity .35s}
.pa-trace svg{flex:none;width:18px;height:18px;color:var(--blue)}
.pa-trace span:first-of-type{flex:none;color:var(--blue)}
.pa-trace [data-reads]{min-width:0;overflow:hidden;text-overflow:ellipsis}
.journey:not(.s-asked) .pa-trace{opacity:0}
.pa-result{position:relative;flex:1;display:flex;flex-direction:column;min-height:132px;background:var(--card);border-radius:16px;padding:12px 15px 13px}
.pa-result-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.home .pa-result h2{flex:1;min-width:0;font-size:17px;font-weight:500;line-height:1.35;letter-spacing:0;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pa-result-top span{flex:none;font-size:12px;color:var(--mute)}
.pa-result-body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:9px;padding-top:9px;transition:opacity .4s,transform .4s}
.journey:not(.s-done) .pa-result-body{opacity:0;transform:translateY(8px)}
.pa-skel{position:absolute;left:15px;right:15px;top:52px;display:grid;gap:11px;opacity:0;pointer-events:none;transition:opacity .25s}
.pa-skel i{height:12px;border-radius:6px;background:linear-gradient(90deg,#e9e5dd 25%,#f4f1eb 50%,#e9e5dd 75%);background-size:200% 100%}
.pa-skel i:nth-child(2){width:72%}
.pa-skel i:nth-child(3){width:46%}
.journey:not(.s-done) .pa-skel{opacity:1}
.journey[data-stage=working] .pa-skel i{animation:shimmer 1s linear infinite}
@keyframes shimmer{to{background-position:-200% 0}}
.file-chip i.k-w{background:#e6edf8;border-color:#cfdcf0;color:#2b579a}
.file-chip i.k-x{background:#e4f1e8;border-color:#cde3d4;color:#1e7145}
.pa-result .result-files{gap:8px}
.pa-result .file-chip{gap:8px;font-size:13.5px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:5px 11px 5px 5px}
.pa-result .file-chip i{width:24px;height:28px;font-size:12px;border-radius:5px}
.pa-result .result-row{gap:10px;align-items:center}
.pa-result .result-row b{font-size:15px;line-height:1.4}
.pa-result .result-row div>span,.pa-result .result-note{font-size:14px;line-height:1.45;margin-top:1px}
.pa-result .result-check{width:26px;height:26px}
.pa-result .pr-preview{gap:6px}
.pa-result .pr-preview b{font-size:16px}
/* How to connect: one sentence for every agent. Takes the place of the run. */
.pa-connect{flex:1;min-height:0;display:flex;flex-direction:column;gap:9px;background:color-mix(in srgb,var(--blue) 7%,#fff);border:1px solid color-mix(in srgb,var(--blue) 22%,#fff);border-radius:16px;padding:12px 14px 12px}
.pa-connect[hidden]{display:none}
.no-js .pa-connect[hidden]{display:flex}
.panel.connecting .pa-run{display:none}
.pc-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pc-top b{min-width:0;font-size:15px;font-weight:500;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc-close{flex:none;appearance:none;display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:var(--ink2);cursor:pointer}
.pc-close:hover{background:rgba(27,43,44,.08)}
.pc-close svg{width:15px;height:15px}
.no-js .pc-close{display:none}
.pc-prompt{display:flex;align-items:flex-end;gap:8px}
.pc-prompt p{flex:1;min-width:0;background:var(--ink);color:var(--paper);border-radius:14px;padding:9px 13px 10px;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.pc-steps{list-style:none;counter-reset:s;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.4;color:var(--ink)}
.pc-steps li{counter-increment:s;display:flex;align-items:baseline;gap:8px}
.pc-steps li::before{content:counter(s);flex:none;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--blue);color:#fff;font:500 11px/1 var(--sans);transform:translateY(-1px)}
.pc-fine{margin-top:auto;font-size:13px;line-height:1.45;color:var(--ink2)}
.pc-fine a{color:var(--ink);white-space:nowrap}
.pa-wall p{font-size:13.5px;line-height:1.4;color:var(--ink2);margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wall{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}
.wall .tile{width:100%;cursor:pointer;transition:transform .15s,border-color .2s,box-shadow .2s}
.wall .tile:hover{transform:translateY(-2px);border-color:var(--ink2)}
.wall .tile[aria-pressed=true]{border-color:var(--ink);box-shadow:0 0 0 1.5px var(--ink)}

/* Short screens (laptops): a lower header and tighter chrome leave the height to the devices. */
@media (max-height:880px) and (min-width:1200px){
.home .top .wrap{height:56px}.home main{padding-top:56px}
.journey{--reserve:380px;padding-top:6px;padding-bottom:16px}
.j-head{margin-bottom:10px}.j-head h1{font-size:clamp(26px,2.7vw,38px)}.j-sub{margin-top:3px;font-size:15px}
.stage{--zone:36px}
.band-head{padding:7px 4px 6px}
.slot{padding:7px 11px;margin-bottom:10px}
.st-hint{display:none}
.panel{gap:8px;padding:12px}
.pa-tag,.pa-wall p{display:none}
.pa-ask [data-prompt-text]{-webkit-line-clamp:2}
.pa-run{gap:8px}
.pa-result{min-height:112px;padding:10px 14px 11px}
.pa-result-body{gap:7px;padding-top:7px}
.pa-skel{top:46px;left:14px;right:14px}
.pa-result .file-chip{padding:3px 10px 3px 4px}
.pa-cases button{height:28px}
.pc-steps{font-size:13.5px;gap:3px}
}
@media (max-height:720px) and (min-width:1200px){
.journey{--reserve:318px;padding-bottom:8px}
.j-sub{display:none}
.j-cta{flex-direction:row-reverse;align-items:center;gap:14px;padding:0}
.bub-ctx{display:none}
.bubble{margin-bottom:11px}
}
/* Narrow: iCloud's audio and text stores over the watch and the phone; the Markdown folder and the agent below. */
@media (max-width:1199px){
.journey{--ph:440px;max-width:720px}
.j-head{flex-direction:column;align-items:flex-start;gap:12px}
.j-cta{flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:0}
.stage{--gap:20px;--zone:40px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"head head" "a b" "watch phone" "c c" "agent agent"}
.st-hint{display:none}
.st-watch{padding-left:26px}
.slot-c{margin:var(--zone) 0 0;background:var(--band);border-color:var(--band-line);padding:12px}
.slot-c .slot-ico{background:#fff}
.slot-c code{background:#fff}
.pa-trace{white-space:normal;align-items:flex-start}
.pa-result{min-height:120px}
.wall{grid-template-columns:repeat(10,minmax(0,48px));justify-content:space-between}
.home .pa-result h2{white-space:normal}
.pa-ask [data-prompt-text]{-webkit-line-clamp:4}
}
@media (max-width:760px){
.home .top .wrap{height:52px}.home main{padding-top:52px}
.journey{--ph:400px;--ww:102px;padding:6px 14px 18px}
.j-head{gap:8px;margin-bottom:10px}
.j-head h1{font-size:25px;line-height:1.25}
.j-sub{display:none}
.j-cta .pill{padding:5px 12px;font-size:14px}
.brand .wordmark{height:30px}
.stage{--gap:10px;--zone:34px;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}
.band-bg{margin:0 -8px;border-radius:18px}
.band-head{padding:7px 2px 6px;gap:6px}
.band-head small,.band-sync{font-size:13px}
.band-head small{display:none}
.slot{align-items:flex-start;gap:7px;padding:7px 8px;border-radius:12px;margin-bottom:8px}
.slot-ico{width:24px;height:24px;border-radius:7px}.slot-ico svg{width:15px;height:15px}
.slot b{font-size:13px;white-space:normal}
.slot small{font-size:12px;white-space:normal}
.slot-c{flex-wrap:wrap;margin-top:var(--zone)}
.slot-c small{flex-wrap:wrap;gap:3px 6px;white-space:normal}
.slot-via{flex-basis:100%;padding-left:31px}
.st-watch{padding-left:14px}
.bubble{border-radius:14px;padding:7px 9px 8px;margin-bottom:12px}
.bub-top b{font-size:13.5px;white-space:normal}
.bub-top b span{display:block}
.bub-top small{white-space:normal}
.bub-top .bars{display:none}
.bub-track{height:22px;margin:5px 0}
.bub-ctx{font-size:12px;white-space:normal;flex-wrap:wrap;gap:0 6px}
.simulate{min-height:40px;gap:6px;padding:8px 13px 8px 9px;font-size:13.5px}
.simulate svg{width:16px;height:16px}
.rail-tag{font-size:11.5px;gap:4px}
.panel{gap:8px;padding:12px;border-radius:18px}
.pa-head .tile{width:36px}
.pa-head b{font-size:15px}
.pa-how{padding:4px 10px}
.pa-tag{display:none}
.pa-ask p{padding:7px 11px 8px;line-height:1.4}
.pa-result{padding:10px 12px}
.pa-result-body{min-height:84px;padding-top:8px;gap:6px}
.pa-skel{left:12px;right:12px;top:44px;gap:9px}
.pa-cases{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:0 12px}
.pa-cases::-webkit-scrollbar{display:none}
.pa-cases button{flex:none;padding:0 12px}
.wall{grid-template-columns:repeat(5,44px);gap:8px 4px;justify-content:space-between}
}
@media (prefers-reduced-motion:reduce){.journey *,.journey *::before,.journey *::after{animation:none!important;transition:none!important}}
`;
