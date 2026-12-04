# Convex.dev teardown

- **Source:** https://www.convex.dev (scrapes: `firecrawl-convex/dom/`, 8 dumps → 6 kept)
- **Rebuild:** `convex-rebuild/` — http://localhost:8473 (serve.js)
- **Pages (6):** index, pricing, docs, components, templates, enterprise
  - `/about`, `/blog` → prod 404 shells, dropped.
- **Stack:** Next.js `/_next/static/immutable/chunks/` + `/_next/image?url=` optimizer (local media + `_proxy/` absolutes). Typekit `tvf3kcj` external.
- **Sub-apps:** `/docs` is a **docs.convex.dev Mintlify** deploy (canonical confirms) — 51 assets fetched from docs.convex.dev into same tree; `/components` is an embedded catalog app with `/components/_img/<size>/<uuid>` extensionless PNGs (serve.js maps `/_img/`→image/png — remember `path.join` gives backslashes on Windows, normalize before `includes`).
- **Type:** 5 families — neue-haas-grotesk-display/gtAmerica 60px/**900** lh 0.85 + publico serif + plex + vcr pixel. See `convex-type-system`.
- **Color:** cream `#f6eedb` + ember `#de5d33` + warm brown ink, lab() darks. See `convex-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s (templates mobile sw=375 < 390 = no overflow, carousel children legitimately exceed).

## Lift notes

- `_fetch-assets.js` (neon-derived): 104 statics + 1,099 decoded image sources = 1,203 files, 0 fails (templates page is image-heavy).
- `_fetch-backfill.js`: css url() refs + sub-app paths = 55 more. `_fetch-docs.js`: Mintlify assets from docs.convex.dev. `_fetch-components.js`: 42 `_img` thumbnails.
- Manual: 6 hashed inter woff/woff2 (docs.convex.dev) + GT-America Standard Bold/Medium (curl -o had silently failed earlier — mkdir first).
