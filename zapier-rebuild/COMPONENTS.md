# Zapier.com teardown

- **Source:** https://zapier.com (scrapes: `firecrawl-zapier/dom/`, 6 dumps)
- **Rebuild:** `zapier-rebuild/` — http://localhost:8466 (serve.js)
- **Pages (6):** index, pricing, enterprise, about, blog, apps
- **Stack:** split-host Next.js — marketing pages on `marketing-site.vercel.zapier.com` (`/_next/static/css/*.css` classic chunks, `?dpl=` params), legacy `/static/chunks/` on zapier.com (mostly 404 rotated — js only, stripped anyway). `_fetch-assets.js` rewritten to keep per-URL origin for multi-host fetches.
- **Scrape notes:** pricing/enterprise/about exceeded the :3003 service's 90s nav timeout repeatedly — captured via `_dump-live.js` direct playwright instead.
- **Type:** Degular Display **164.58px/500** — largest display size in library. See `zapier-type-system`.
- **Color:** `#ff4f00`+`#3860be` on cream `#f9f7f3` + warm ink `#201515`. See `zapier-palette`.
- **Verify:** 6 pages × {1440,390}px — sw matches prod (1425 fixed container confirmed live; 375 mobile). 0 404s; only "broken" img is Bing ad pixel (dead on prod too).
- **Cards mined:** `zapier-type-system`, `zapier-palette`.
