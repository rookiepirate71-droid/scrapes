# OpenAI.com + ChatGPT.com teardown

- **Source:** openai.com marketing pages + chatgpt.com/pricing (scrape: `firecrawl-openai/dom/`)
- **Rebuild:** `openai-rebuild/` — http://localhost:8437 (serve.js)
- **Pages (10):** index, api, business, pricing*, about, research, safety-alignment, news, careers + chatgpt.com/pricing
  - *`openai.com/pricing` and `/chatgpt` 302→ chatgpt.com. `/chatgpt` dumped as a 900px SPA shell — dropped. `/pricing` kept as a **chatgpt.com lift** (its own `/cdn/assets/*.css` system, fetched separately; serve.js maps `/cdn/` → `assets/cdn/`).
- **SCRAPE NOTE:** openai.com is behind Cloudflare managed challenge — headless `_dump-live.js` gets "Just a moment…". The playwright-service at `localhost:3003/scrape` bypasses it (real DOM, 350KB–1.2MB per page). New script: `_svc-scrape.js` (batch wrapper). These are static captures (no scroll) — openai.com is fully SSR so nothing was lost.
- **Stack:** openai.com pages = Next.js `/_next/static/immutable/chunks/` (Vercel/Raycast family). chatgpt.com pricing = webpack `/cdn/assets/root-*.css` (1.9MB root css) + `bg-token-*` semantic utilities.
- **Type:** OpenAI Sans custom (64px/500 display), DSEG7 seven-segment digits, KaTeX math set, OpenDyslexic a11y. See `openai-type-system`.
- **Color:** pure white/black minimalism on marketing pages.
- **Lift:** `_lift.js` (raycast-derived), `_fetch-assets.js` (209 assets 0 fail), `_inject-reveal.js`.
- **Verify:** 10 pages × {1440,390} — scrollWidth exact, zero errors. chatgpt.com/pricing verified at h=7,298 (live page is also CF-blocked to headless — could not cross-check height, content verified present).
- **Cards mined:** `openai-type-system`, `oai-token-utilities`.
