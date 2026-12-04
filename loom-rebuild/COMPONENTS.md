# Loom.com teardown

- **Source:** https://www.loom.com (scrapes: `firecrawl-loom/dom/`, 5 dumps)
- **Rebuild:** `loom-rebuild/` — http://localhost:8468 (serve.js)
- **Pages (5):** index, pricing, video-hosting, security, blog
  - `/solutions`, `/about` → easter-egg 404 pages ("You weren't supposed to see this"); real IA discovered from nav → /solutions/video-hosting + /security.
- **Stack:** Next.js classic `/_next/static/css/` + chunks; heavy Sanity CMS (`cdn.sanity.io` 221 absolute refs — left as-is) + `cdn.loom.com`. Phase2 css url() all external → 0 local.
- **Type:** Charlie Display 63px/700 + Charlie Text body (Atlassian family). See `loom-type-system`.
- **Color:** blue ramp `#3860be/#0050d3/#1a73e8` + amber `#ffab00` on `#101214`. See `loom-palette`.
- **Verify:** 5 pages × {1440,390}px — scrollWidth exact; 0 unexpected 404s after manual backfill of 2 encoded `%5Bpage%5D`/`%5Bslug%5D` js chunks; only Bing pixel "broken".
- **Cards mined:** `loom-type-system`, `loom-palette`.
