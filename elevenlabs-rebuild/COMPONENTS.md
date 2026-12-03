# ElevenLabs.io teardown

- **Source:** https://elevenlabs.io (scrape: `firecrawl-elevenlabs/dom/`, full-scroll dumps)
- **Rebuild:** `elevenlabs-rebuild/` — http://localhost:8439 (serve.js — pure static, no local assets)
- **Pages (10):** index, pricing, agents, text-to-speech, speech-to-text, voice-cloning, ai-voice-generator, about, careers, blog
  - `/speech-synthesis` → auth wall (sign-in redirect); `/customers` → redirected to `/blog`. Substituted `/ai-voice-generator` + `/text-to-speech`.
- **Stack:** Next.js but ALL assets absolute on `eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/` (+ `storage.googleapis.com` payload uploads). Zero local fetching — lift = strip scripts only. Waldenburg fonts via next/font classes on `<html>`.
- **Type:** Waldenburg editorial serif display **44px/300** + Inter body + Geist Mono code + Spectral/GoudyMediaeval/antoine drop-cap suite. See `elevenlabs-type-system`.
- **Color:** `rgb(253,252,252)` warm paper + true black. See `elevenlabs-palette`.
- **LIFT BUG FIXED — Cookiebot DOM:** dumps contained the full Cookiebot consent subtree (`#cookiebanner`, ~90KB, ~27k chars of cookie tables) that prod JS keeps collapsed. Rendered locally it inflated pages to ~2x height / 3.5x text. Fix: balanced-div excision of `#cookiebanner` in all 10 pages + removed `/_reveal.js` tag + `overflow-x:clip` for rail bleeds. Post-fix index h=11,259 vs live 10,959 (3%), t=10,492 vs 10,829.
- **Verify:** 10 pages × {1440,390} — scrollWidth exact except agents.html sw:401 at 390px (11px logo-rail bleed, cosmetic).
- **Cards mined:** `elevenlabs-type-system`, `elevenlabs-palette`.
