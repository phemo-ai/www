# phemo-www

The Phemo website: one page per language (Simplified Chinese at `/`, English at `/en/`, Traditional Chinese at `/zh-Hant/`), static on Cloudflare Workers static assets, Worker `phemo-www`.
A tiny worker (`worker/index.ts`) runs only for `/` (picks the language from the saved choice, then the browser) and `/lang/*` (remembers the choice).

Everything is on the home page. The privacy policy, the terms and the release notes are dialogs named by the fragment
(`/#privacy-policy`, `/#terms`, `/#whats-new`); `public/_redirects` sends the addresses of the pages the site used to have there.

- `src/content.ts` — page text and HTML, both languages. `src/scene.ts` — the first screen (watch, iCloud, iPhone, the prompt panel).
  `src/phone.ts` — the app in the iPhone, drawn in HTML. `src/live.ts` — the watch drawn in HTML, and the release notes. `src/agents.ts` — the agent marks and their order.
  `src/usecases.ts` — the example tasks. `src/style.ts` — CSS. `src/render.ts` — page shell, robots, sitemap.
- `site-client/main.mjs` + `brand/phemo-mark.mjs` — the demo, the phone, the dialogs and the mark motion, bundled into `site.js`.
- `public/` — assets copied as is; `_headers` (CSP) and `_redirects`. `skill.md` is the agent skill from the app repo (`skill/SKILL.md`).
- `NOTICE.md` — where the pictures and the agent marks come from.

```sh
npm ci
npm run build                         # dist/ for https://phemo.app
SITE_ORIGIN=http://localhost:8787 npm run dev
```

Deploys only through `.github/workflows/deploy.yml`: push to `main` goes live, a pull request uploads a preview version.
Needs repo secret `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit; for the custom domain also Zone: Workers Routes: Edit on phemo.app) and repo variable `CLOUDFLARE_ACCOUNT_ID`.
Custom domain: `phemo.app` (route in `wrangler.jsonc`; the zone is on the same Cloudflare account).


## Intelligence launch site

`src/intelligence.ts` adds the localized cited-answer example, confirmation interaction, six capability diagrams, privacy data paths and USD 9.90 launch pricing. Demonstrations are fictional illustrations; they are never substitutes for native App Store screenshots. PCC is described conditionally because it requires Apple's entitlement and the user's opt-in. Availability and launch state are explicit.

Traditional Chinese is generated with the pinned OpenCC dependency. The worker remembers explicit language choice, respects browser quality weights and prevents external redirect targets. Public localized privacy/support redirects are in `_redirects`.

Validation: `npm run build && npm test`, then serve `dist/` on port 8876 and run `npm run test:browser`. Browser checks cover three languages at desktop/mobile widths, interactive evidence/confirmation, dialogs and 320px no-JavaScript fallback. `CHROMIUM_PATH` may select an existing local browser and `PREVIEW_URL` may point at a CI preview. Production Worker routing is verified after preview deployment.

`npm run press` creates six localized social cards/posters in `build/press`. It uses the existing brand mark and font; it does not synthesize app UI. CI uploads these alongside browser-review screenshots before deploying. Feature-branch manual runs validate only; same-repository PRs publish preview versions and `main` pushes publish production.
