# PostHog.com teardown

- **Source:** https://posthog.com (scrape: `firecrawl-posthog/dom/`, 8 full-scroll dumps)
- **Rebuild:** `posthog-rebuild/` — http://localhost:8444 (serve.js)
- **Pages (8):** index, pricing, docs, blog, careers, handbook, about, customers
- **Stack:** **Gatsby** (not Next) — 984KB global css **inlined** in `<style data-href="/styles.[hash].css">` blocks in `<head>`; zero stylesheet links needed. `/styles.hash.css` also exists as a file (fetched anyway, unlinked). Webpack chunk JS all stripped.
- **Scroll model:** `body.scrollHeight = 900` on prod AND local — the page scrolls inside `.app-scroll-viewport` div, not the window. `_verify-site.js` height metric is meaningless here; verified instead via inner-viewport scrollHeight (**6,594px — identical live vs local**), element counts, text length, computed h1.
- **Fonts:** RoundHog 8 cuts (all fetched to `/static/`), Charter serif + Source Code Pro (Cloudinary + base64-inline), joke fonts (Fairytale, ReenieBeanie, cmunti) fetched via `/fonts/`.
- **Assets:** 342 phase1 + 26 phase2 (css url()) = **368 files, 0 failures** — includes page-component JS chunks referenced in DOM (harmless, unlinked).
- **Type:** RoundHog **800** h1 36px/-0.9px — heavy rounded display, opposite of thin-display cluster. See `posthog-type-system`.
- **Color:** sage `#EEEFE9` canvas + `#F54E00` orange ramp + categorical event brights. See `posthog-palette`.
- **Verify:** 8 pages × {1440,390} — scrollWidth exact, e/t counts match dumps, inner scroll height = live.
- **Cards mined:** `posthog-type-system`, `posthog-palette`.
