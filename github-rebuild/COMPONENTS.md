# Github.com teardown

- **Source:** https://github.com (scrapes: `firecrawl-github/dom/`, 8 dumps)
- **Rebuild:** `github-rebuild/` — http://localhost:8452 (serve.js)
- **Pages (8):** index (8,577px — exact match to live dump), features (7,873), pricing (15,997), enterprise (7,675), customer-stories (8,437), resources (5,436), about (3,588), security (5,892)
  - `/` and `/features` timed out on service-scrape (networkidle never settles) — captured via `_dump-live.js` scroll method instead.
- **Stack:** Primer design system; all assets absolute on `github.githubassets.com` (109 fetched + 7 css url() refs, 1 benign fail). Lift rewrites the CDN host to root-relative `/assets/...` → serve.js CDN fallback.
- **Themes:** 5 full stylesheets linked per page (light/dark/high-contrast/colorblind) — theme = stylesheet swap via media queries.
- **Type:** Mona Sans **56px/440** (fractional weight, opsz axis) + Hubot Sans display + Mona Sans Mono + "Noto Sans Backtick Fix". See `github-type-system`.
- **Color:** Primer — `#1f2328` ink on white, `#0969da` accent, `#010409`/`#161b22` dark surfaces, `--color-marketing-*` namespace. See `github-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, heights match dumps.
- **Cards mined:** `github-type-system`, `github-palette`.
