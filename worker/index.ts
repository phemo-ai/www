/**
 * Runs only for "/" and "/lang/*" (wrangler.jsonc run_worker_first); every other path is a static asset.
 * "/" follows the visitor's language: a saved choice (cookie) first, then the browser's preference.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const COOKIE = "phemo_lang";

type Lang = "zh" | "en" | "zh-Hant";

export function preferredLang(header: string | null): Lang {
  if (!header) return "en";
  const first = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.split("=")[1] ?? 1);
      return { tag: (tag ?? "").toLowerCase(), q: Number.isFinite(q) ? q : 0 };
    })
    .filter((x) => x.q > 0 && x.tag && x.tag !== "*")
    .sort((a, b) => b.q - a.q)[0];
  if (!first?.tag.startsWith("zh")) return "en";
  return /(?:hant|tw|hk|mo)/.test(first.tag) ? "zh-Hant" : "zh";
}

function cookieLang(header: string | null): Lang | null {
  const m = /(?:^|;\s*)phemo_lang=(zh-Hant|zh|en)(?:;|$)/.exec(header ?? "");
  return (m?.[1] as Lang | undefined) ?? null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const lang = /^\/lang\/(zh-Hant|zh|en)$/.exec(url.pathname)?.[1] as Lang | undefined;
    if (lang) {
      const next = url.searchParams.get("next");
      const target = next && /^\/(?!\/)[\w\-/]*$/.test(next) ? next : lang === "en" ? "/en/" : lang === "zh-Hant" ? "/zh-Hant/" : "/";
      return new Response(null, {
        status: 302,
        headers: {
          Location: target,
          "Set-Cookie": `${COOKIE}=${lang}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`,
        },
      });
    }

    if (url.pathname === "/") {
      const want = cookieLang(request.headers.get("Cookie")) ?? preferredLang(request.headers.get("Accept-Language"));
      if (want !== "zh") return new Response(null, { status: 302, headers: { Location: want === "en" ? "/en/" : "/zh-Hant/", Vary: "Accept-Language, Cookie" } });
      const res = await env.ASSETS.fetch(request);
      const out = new Response(res.body, res);
      out.headers.append("Vary", "Accept-Language, Cookie");
      return out;
    }

    return env.ASSETS.fetch(request);
  },
};
