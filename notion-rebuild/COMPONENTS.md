# Notion.com teardown

Source: `firecrawl-notion/dom/*.dom.html` (10 pages) + `assets/` (`/_next/static/chunks/*.css` ×80 ~2.6MB, `/_next/static/media|chunks fonts`, `/front-static/*`, `/media/*`).
Rebuild: `notion-rebuild/` on http://localhost:8432 — **production lift**.

## Stack

- Next.js, **no basePath** — `/_next/static/chunks/*.css` (80 css files! per-route splitting)
- Fonts live in TWO places: `/_next/static/media/*.woff2` (DieGrotesk, LyonText, NotionHand) + `/front-static/fonts/` (NotionInter R/M/SB/B, TermoliWeb VF, noto-sans-arabic/hebrew) — css `url()` refs needed a second pass (`_fetch-cssurls.js`)
- Images: `images.ctfassets.net` (Contentful, absolute) + `/front-static/pages/*` + `/media/*`
- Content is heavily SVG-illustration driven (42 inline svgs on index) — lifts perfectly since they're DOM

## Design system

- **"Warm paper" palette**: text `#37352f` (warm near-black, NOT #000), bg `#fff`/`#f6f5f4`/`#f8f8f7`, borders `#e9e9e7`, secondary `#787774`, accent blue `#2383e2`, callout pastels `#ffe2dd`/`#fdecc8`/`#fdebec`/`#fbf3db`, `#ffb110` highlight, `#151515` dark sections
- **Font stack**: NotionInter (UI workhorse R/M/SB/B), DieGrotesk-Var (display grotesk), TermoliWeb-VF upright+italic (editorial serif), LyonText R/B/italics (longform), NotionHand (handwritten accents), iA Writer Mono
- Type: h1 64–80px/500–700; body Inter; the vibe is "document", not "dashboard"
- New positioning: "A shared brain for your team and agents" + Notetaker launch banner

## Verified

10 pages × {1440, 390}px: scrollWidth exact, zero broken images, zero JS errors. Fixes applied: `/front-static/`+`/media/` asset roots, css `url()` font backfill (74 files), enterprise carousel controls hidden ≤820px (JS-positioned prev/next overflowed mobile — matches live behavior).

## Cards mined

`notion-palette`, `notion-font-stack`.
