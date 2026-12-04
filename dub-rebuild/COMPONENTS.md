# Dub.co teardown

- **Source:** https://dub.co (scrape: `firecrawl-dub/dom/`, 8 full-scroll dumps)
- **Rebuild:** `dub-rebuild/` — http://localhost:8447 (serve.js)
- **Pages (8):** index (12,282px), pricing (6,170), docs (Mintlify app), blog (9,019), customers (5,184), about (6,158), changelog (10,067), alternatives (946)
- **Stack:** Next.js App Router Turbopack `/_next/static/immutable/chunks/` + `/_mintlify/` docs app — same family as Resend/Attio/Raycast.
- **Assets:** 108 phase1 ok (1 dead-on-prod `docs-og.jpg` 404), phase2 css url()s all external (jsdelivr latex fonts — correctly left absolute).
- **Type:** Satoshi 48px/500 display + "satoshi Fallback" metric fallback + GeistMono. See `dub-type-system`.
- **Tokens:** `--color-fd-*` component namespace + `content-*/bg-*` RGB-triplet semantic pairs + Tailwind v4 lab() palette on #FAFAFA/#0A0A0A. See `dub-tokens`.
- **Verify:** 8 pages × {1440,390} — **all desktop heights match dumps EXACTLY** (12,282 / 6,170 / 3,221 / 9,019 / 5,184 / 6,158 / 10,067 / 946), scrollWidth exact, no lazy-css issues.
- **Cards mined:** `dub-type-system`, `dub-tokens`.
