# Atlassian.com teardown

- **Source:** https://www.atlassian.com (scrapes: `firecrawl-atlassian/dom/`, 8 dumps → 8 kept)
- **Rebuild:** `atlassian-rebuild/` — http://localhost:8487 (serve.js)
- **Pages (8):** index, software-jira, software-confluence, pricing, company, blog, customers, enterprise
- **Stack:** **Adobe Experience Manager** — assets on `wac-web/wac-cdn.atlassian.com` + `dam-cdn.atl.orangelogic.com` (DAM CDNLink/AssetLink IDs), `atlaskit-tokens_{light,spacing,typography}.css`. Pricing page h=1150 matches live exactly (pricing UI is interaction-gated).
- **Type:** Charlie Display 64px/**500** + Charlie Text body + Atlassian Sans/Mono legacy. See `atlassian-type-system`.
- **Color:** white canvas + categorical product spectrum (blue/purple/orange/green + washes). See `atlassian-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, **0 unexpected 404s** all pages. Gotchas: DAM `CDNLink/<id>` extensionless links serve fonts (wOF2 magic) — `_fetch-extless.js` sniffs+stores `<rel>.<ext>` and serve.js probes exts; `dam/jcr:<uuid>/` paths illegal on Windows — stored as `jcr_<uuid>` with serve-side `:`→`_` candidate.
