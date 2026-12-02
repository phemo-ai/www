/** Renders the site to static files: the one page, zh at / and en at /en/, plus robots.txt and sitemap.xml. */
import { Converter } from "opencc-js";
import { readFileSync } from "node:fs";
import { type Lang, dialogs, page } from "./content";
import { VERSION } from "./live";
import { MEMORY_CSS } from "./intelligence";
import { SITE_CSS } from "./style";
import { WORDMARK } from "./wordmark";

export const LANGS: Lang[] = ["zh", "en"];
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const href = (lang: Lang) => (lang === "en" ? "/en/" : "/");

/** Header mark: the still Echo mark (mark.svg geometry), drawn in the current text colour. */
function markSvg(publicDir: string) {
  const still = readFileSync(`${publicDir}/mark.svg`, "utf8").replace(/^[\s\S]*?<g /, "<g ").replace(/<\/svg>\s*$/, "");
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${still.replace(/fill="#[0-9A-Fa-f]{6}"/, 'fill="currentColor"')}</svg>`;
}

function nav(lang: Lang, mark: string) {
  const zh = lang === "zh";
  // /lang/<lang> remembers the choice in a cookie (worker/index.ts), then goes to the page in that language.
  return `<header class="top"><div class="wrap">
<a class="brand" href="${href(lang)}" aria-label="Phemo">${mark}${WORDMARK}</a>
<nav class="nav"><a href="#intelligence">${zh ? "智能" : "Intelligence"}</a><a href="#pricing">${zh ? "价格" : "Pricing"}</a><a href="/lang/en?next=/en/" lang="en">EN</a><a href="/lang/zh?next=/" lang="zh-Hans">简</a><a href="/lang/zh-Hant?next=/zh-Hant/" lang="zh-Hant">繁</a></nav>
</div></header>`;
}

function footer(lang: Lang) {
  const zh = lang === "zh";
  return `<footer><div class="wrap">
<p class="version"><span>© 2026 Phemo</span><span>Phemo ${VERSION} · ${zh ? "TestFlight 内测" : "TestFlight beta"}</span><a href="#whats-new" data-dialog>${zh ? "更新说明" : "What's new"}</a></p>
<nav><a href="#privacy-policy" data-dialog>${zh ? "隐私政策" : "Privacy policy"}</a><a href="#terms" data-dialog>${zh ? "使用条款" : "Terms of use"}</a><a href="mailto:support@phemo.app">support@phemo.app</a></nav>
<p class="legal">${zh ? "Apple、Apple Watch、iPhone、iCloud 和 Mac 是 Apple Inc. 在美国和其他国家/地区注册的商标。App Store 是 Apple Inc. 的服务商标。" : "Apple, Apple Watch, iPhone, iCloud and Mac are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc."}</p>
<p class="legal">${zh ? "各 agent 的名称与标志属于其各自所有者。无隶属或背书关系。" : "Agent names and marks belong to their owners. No affiliation or endorsement."}</p>
</div></footer>`;
}

export function renderPage(origin: string, lang: Lang, mark: string): string {
  const text = page(lang);
  const url = origin + href(lang);
  return `<!doctype html>
<html lang="${lang === "zh" ? "zh-Hans" : "en"}" class="no-js"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(text.title)}</title>
<meta name="description" content="${esc(text.description)}">
<meta name="theme-color" content="#F1EEE9">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="zh-Hans" href="${esc(origin + href("zh"))}">
<link rel="alternate" hreflang="en" href="${esc(origin + href("en"))}">
<link rel="alternate" hreflang="zh-Hant" href="${esc(origin + "/zh-Hant/")}">
<link rel="alternate" hreflang="x-default" href="${esc(origin + href("en"))}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/inter-latin-wght.woff2" as="font" type="font/woff2" crossorigin>
<script src="/site.js" defer></script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Phemo">
<meta property="og:title" content="${esc(text.title)}">
<meta property="og:description" content="${esc(text.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(origin)}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === "zh" ? "zh_CN" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<style>${SITE_CSS}${MEMORY_CSS}</style>
</head><body class="home">
${nav(lang, mark)}
<main>${text.body}</main>
${footer(lang)}
${dialogs(lang)}
</body></html>`;
}

/** Every file the site consists of, apart from the copied public/ assets: path → contents. */
export function renderSite(origin: string, publicDir: string): Map<string, string> {
  const mark = markSvg(publicDir);
  const out = new Map<string, string>();
  for (const lang of LANGS) out.set(`${href(lang)}index.html`, renderPage(origin, lang, mark));
  const traditional = Converter({ from: "cn", to: "twp" })(renderPage(origin, "zh", mark))
    .replace('<html lang="zh-Hans"', '<html lang="zh-Hant"')
    .replace('<a class="brand" href="/"', '<a class="brand" href="/zh-Hant/"')
    .replace(`<link rel="canonical" href="${esc(origin)}/">`, `<link rel="canonical" href="${esc(origin)}/zh-Hant/">`)
    .replace(`<meta property="og:url" content="${esc(origin)}/">`, `<meta property="og:url" content="${esc(origin)}/zh-Hant/">`)
    .replace('content="zh_CN"', 'content="zh_TW"');
  out.set("/zh-Hant/index.html", traditional);
  out.set("/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  const urls = ["/", "/en/", "/zh-Hant/"].map((path) => `<url><loc>${esc(origin + path)}</loc></url>`).join("");
  out.set("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  return out;
}
