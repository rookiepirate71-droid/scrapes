# Neon.com teardown

- **Source:** https://neon.com (scrapes: `firecrawl-neon/dom/`, 9 dumps → 8 kept)
- **Rebuild:** `neon-rebuild/` — http://localhost:8471 (serve.js)
- **Pages (8):** index, pricing, docs, about, blog, security, enterprise, changelog
  - `/lp/database` → prod 404, dropped. `/enterprise` keeps odd "Back Button" title but real 1.1MB content.
- **Stack:** Next.js `/_next/static/immutable/chunks/` (Vercel/Resend/Attio family), Turbopack chunks, `?dpl=` params.
- **Images:** `/_next/image?url=` optimizer — sources are BOTH local `/_next/static/immutable/media/*` AND absolute `https://cdn.neonapi.io/public/*` → serve.js decodes to local assets or `/_proxy/`.
- **Type:** Inter 56px/400 display + GeistMono + IBM Plex Sans (docs-only). Dark-first. See `neon-type-system`.
- **Color:** `#00e599` neon green on `#000`/`#18191b`/`#242628` surfaces, 6-step cool gray ramp. See `neon-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s.
  - Exception: enterprise references `/en-website-assets/*` (old-site bundle) which 404s **on prod too** — faithfully reproduced dead refs (3 broken images, same as live).
  - Footer social icons (`/images/footer/*.svg`) + misc icons live only in css `url()`/runtime — backfilled manually (9 files).

## Lift notes

- `_fetch-neon.js`: 470 statics + 300 decoded image sources = 770 files, 0 fails. `_fetch-backfill.js` (looser regex) added 85 more.
- blog (4.4MB) + changelog (3.1MB) dumps are huge but lift cleanly.
- `/docs` + `/changelog` appear to be Mintlify-style sub-apps inside the same Next deploy — assets shared the `/_next/static` tree.
