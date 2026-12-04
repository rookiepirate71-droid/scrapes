# Turso.tech teardown

- **Source:** https://turso.tech (scrapes: `firecrawl-turso/dom/`, 9 dumps → 6 kept)
- **Rebuild:** `turso-rebuild/` — http://localhost:8476 (serve.js)
- **Pages (6):** index, pricing, docs, blog, about, ai
  - `/customers`, `/libsql` → redirect to homepage; `/handbook` → 17KB shell. Dropped.
- **Stack:** Next.js App Router `/_next/static/` (css+chunks, next/font hashed `__Inter_d8ebd1`/`__GeistMono_46451f`). `/docs` is a **Mintlify** app whose assets live on `docs.turso.tech/_mintlify/` — root-relative `/_mintlify/` refs 404 on apex, so fetched from docs subdomain.
- **Images:** `/_next/image?url=` optimizer → decoded sources under `/images/`; serve.js decodes `url` param.
- **Type:** Inter 800 display 60px/-1.5px + Geist Mono. See `turso-type-system`.
- **Color:** `#0D1318` blue-teal dark + `#4FF8D2` mint + `#FF8F40` orange. See `turso-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s.

## Lift notes

- `_fetch-assets.js`: 89 `/_next|images|...` refs; `/_next/image` itself 400s (optimizer endpoint, handled in serve.js instead).
- `_fetch-imgs.js`: 70 decoded optimizer sources + content-dir images, 0 fails.
- `_fetch-docs.js` then `_fetch-docs2.js`: Mintlify assets — first pass hit apex 404s, second pass rewrote base to `docs.turso.tech` → 27 ok + 68 css url() phase2.
