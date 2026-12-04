# GitLab.com teardown (about.gitlab.com)

- **Source:** https://about.gitlab.com (scrapes: `firecrawl-gitlab/dom/`, 7 dumps via `_svc-scrape.js`)
- **Rebuild:** `gitlab-rebuild/` — http://localhost:8461 (serve.js)
- **Pages (7):** index, pricing (780KB DOM, 51 css links), solutions, handbook (2.4MB), blog, company, contact
- **Stack:** Nuxt — `/_nuxt/*.css` per-component stylesheets. Mixed link forms: root-relative AND absolute `https://about.gitlab.com/_nuxt/`.
- **Incident:** absolute about.gitlab.com css links hung `domcontentloaded` under headless Chromium (prod serves challenge/stalls); fixed by rewriting `https://about.gitlab.com/_nuxt/` → `/_nuxt/` in lifted pages so all assets resolve locally. `_fetch-assets.js` extended to match absolute same-host URLs in phase1.
- **Type:** GitLab Sans VF 96px/**660** + GitLab Mono. See `gitlab-type-system`.
- **Color:** `#fc6d26` orange + `#7759c2` purple on `#18171d` dark, `#fcfbfc` paper. See `gitlab-palette`.
- **Verify:** 7 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 404s, 0 errors.
- **Cards mined:** `gitlab-type-system`, `gitlab-palette`.
