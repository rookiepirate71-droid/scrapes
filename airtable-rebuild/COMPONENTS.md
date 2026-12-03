# Airtable.com teardown

- **Source:** https://www.airtable.com (scrape: `firecrawl-airtable/dom/`, full-scroll dumps)
- **Rebuild:** `airtable-rebuild/` — http://localhost:8442 (serve.js)
- **Pages (10):** index, pricing, platform, enterprise, about, careers, blog, solutions, templates (18.5k px template gallery, 39k chars), use-cases
  - `/customers` + `/customer-stories` are 404s on prod — substituted `/use-cases`.
- **Stack:** Next.js `/_next/static/immutable/chunks/` — **www vs apex matters**: `airtable.com` 404s all assets, `www.airtable.com` serves them. `_fetch-assets.js`/`serve.js` proxy base = www.
- **Type:** Inter Display 44.8px/**475** marketing + Haas Grotesk body + ATSeasonSansVF brand + Archivo hero. See `airtable-type-system`.
- **Color:** white canvas + blue ramp (#2d7ff9/#0768f8/#1b61c9) + categorical pink #ff00a8/purple #7c37ef for product UI. See `airtable-palette`.
- **Lift:** `_lift.js` (raycast-derived), `_fetch-assets.js` (60 css+media, www base), `_inject-reveal.js`, `overflow-x:clip`.
- **Verify:** 10 pages × {1440,390} — scrollWidth exact, heights match dumps, zero errors.
- **Cards mined:** `airtable-type-system`, `airtable-palette`.
