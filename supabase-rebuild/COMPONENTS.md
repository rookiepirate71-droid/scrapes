# Supabase.com teardown

- **Source:** https://supabase.com (scrape: `firecrawl-supabase/dom/`, full-scroll dumps via `_dump-live.js`)
- **Rebuild:** `supabase-rebuild/` — http://localhost:8434 (serve.js)
- **Pages (9):** index, pricing, docs, customers, blog, careers, open-source, security, partners
  - `launch-week` dump was a 5KB SPA shell — dropped.
- **Stack:** Next.js, classic `/_next/static/css/*.css` + `/chunks/` (NOT immutable — older Next structure). 9 css files, ~4 per page. CSS-in-JS-free: all styles static, no runtime.css dump needed.
- **Deploy pinning:** css urls carry `?dpl=` (Vercel skew protection). Fetch strips query — bare hashed paths work. One css (`4e001e85c6560472`) genuinely 404s (stale deploy ref inside a subpage DOM) — harmless.
- **Type:** Manrope display 46px/500 · Inter body · Source Code Pro mono (`--font-source-code-pro`).
- **Color:** OKLCH-native palette, dark-first, signature green accent. See cards `supabase-color-system`, `supabase-type-system`.
- **Lift:** `supabase-rebuild/_lift.js` (adapted from resend — preserves `<html>`+`<head>`, strips scripts), `_fetch-assets.js` (/_next/static/* + css url() phase 2), `_inject-reveal.js` post-pass.
- **Verify:** 9 pages × {1440,390} — scrollWidth exact, heights match dumps, zero errors. Type check: h1 `46px/Manrope/500`, bg `oklch(0.995 0 337.5)`.
- **Assets:** 87 ok phase1 + 20 phase2 css url() refs; 22 failures = stale `?dpl` chunks + old deploy css — all benign.
- **Cards mined:** `supabase-color-system`, `supabase-type-system`.
