# HuggingFace.co teardown

- **Source:** https://huggingface.co (scrape: `firecrawl-hf/dom/`, 7 dumps)
- **Rebuild:** `hf-rebuild/` — http://localhost:8445 (serve.js)
- **Pages (6):** index (5,986px), pricing (5,882), blog, docs, tasks, enterprise (6,069)
  - `/join` = AWS WAF challenge shell (12KB) — dropped.
- **Stack:** custom "kube" frontend — `/front/build/kube-[hash]/{style,katex}.css` + `/front/assets/` + `/js/script.js`. NOT Next/Gatsby — plain server-rendered templates + vanilla JS. Tailwind v4 utilities in css.
- **Assets:** 42 phase1 + 109 phase2 (css url() → fonts/images) = 151 files, 0 failures. Phase2 needed because all fonts/images are referenced via css `url()`, not DOM.
- **Type:** Source Sans Pro 48px/700 h1 (white on dark hero) + IBM Plex Mono + Charter + KaTeX. See `hf-type-system`.
- **Color:** white marketing + navy `#0b0f19/#101623/#141c2e` dark + `#f99c00` HF yellow + categorical model brights. See `hf-palette`.
- **Verify:** 6 pages × {1440,390} — desktop heights match dumps EXACTLY, scrollWidth exact, zero 404s (after copying `_reveal.js` into rebuild dir — inject adds the tag, file must exist).
- **Cards mined:** `hf-type-system`, `hf-palette`.
