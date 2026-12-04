# Mistral.ai teardown

- **Source:** https://mistral.ai (scrape: `firecrawl-mistral/dom/`, 8 full-scroll dumps)
- **Rebuild:** `mistral-rebuild/` — http://localhost:8446 (serve.js)
- **Pages (8):** index (6,274px), products, pricing (5,915), customers (13,147), blog, careers (9,231), contact, solutions (11,368)
- **Stack:** **Astro** (`/_astro/*.css|js`, ClientRouter view-transitions) + Axeptio consent + `/cms-media/api/media/file/` CMS assets + Google Fonts via axept.io proxy.
- **Assets:** 160 phase1 + 25 phase2 = 185 files, 0 failures.
- **Script-strip bug (fixed):** a site-wide inline `<script>` contains the literal string `</script>` — the lift's non-greedy regex ended the match early, leaving ~3,750 chars of orphaned JS rendering as visible text (+384px height, +2,960 chars). Fixed by excising the orphan block + stray `</script>` on all 8 pages. Post-fix every page matches dumps **exactly** (h AND t). → see `site-rebuild-debugging`.
- **Type:** ALTMistral custom display at **96px/500** (headings are `<p class="text-display">`), Inter body, DM Mono + Space Mono. See `mistral-type-system`.
- **Color:** warm paper `#f5f4ef` + green `#3aa475` + product brights. See `mistral-palette`.
- **Verify:** 8 pages × {1440,390} — scrollWidth exact, heights/text match dumps exactly, zero errors.
- **Cards mined:** `mistral-type-system`, `mistral-palette`.
