# Technical setup and launch (what Orarito used and what broke)

## Stack that worked
- Next.js (App Router) + TypeScript + Tailwind, hosted on Vercel; domain bought in Vercel.
- Routes `src/app/[locale]/…` for EN/AR; `dir()` gives RTL for Arabic. A switch (`NEXT_PUBLIC_ARABIC=on`) hides Arabic and redirects `/ar/*` to `/en/*` until it is ready.
- Fonts self-hosted with `next/font/local` (Google font URLs broke the build). Variable fonts: declare a weight RANGE ("300 700"), not fixed weights, or every weight renders Light.
- Images through `next/image` (AVIF/WebP); one registry file with alt text EN/AR, source (Temporary / Owned / Licensed), expert-checked flag.
- Content as typed registries / JSON generated from the approved markdown by script (no hand copying).
- Password mode in middleware (basic auth + noindex) for the private prototype; a "coming soon" list for unfinished pages; indexing switch turned on only on announcement day.
- Forms: Supabase REST with insert-only policy (no client library needed). Full schema planned with row-level security, bilingual fields, Draft/Review/Published status.
- Analytics: Vercel Web Analytics (decide consent wording BEFORE writing the cookie banner).
- PWA: manifest + small service worker caching only fingerprinted static files (no offline promise), so updates always reach the installed app.

## Day-0 technical guards (do these before the first push)
1. `vercel.json`: `{"git":{"deploymentEnabled":{"claude/*":false}}}`.
2. Server redirect `/` → `/{default-locale}/` in `next.config` (a client refresh page gives WhatsApp/Facebook a blank preview).
3. `og:url`, title per page, a 1200×630 share picture, sitemap and robots pointing to the canonical host (www or not, the same everywhere).
4. Snapshot script (`scripts/qa/site-snapshot.js`): `--save` baseline after each approved batch, `--check` before every push.
5. No CSS blend modes on surfaces (Safari on iPhone showed blended textures white). Use colour + pre-made shade image.
6. Images: hero right-sized for phones, big banners lazy-loaded with an early margin (Orarito: 1,500 px), fade starting at the first pixel, GIF → small looping video.
7. Commits by Claude may wait for her approval in Vercel → Deployments: tell her after each merge.

## Launch checklist
- Lighthouse mobile on the live URL (target LCP < 2.5 s; Orarito Home was 75 / 6.2 s at the first audit).
- All pages return 200; 0 console errors; CLS near 0.
- Placeholder scan for every `[...]` marker.
- Share preview checked by sending the link to herself (cloud crawler requests got 403 from Vercel bot protection).
- Her phone test (iPhone Safari, Android if possible, install as app).
- Privacy page live before any form collects data.
- One merge, she confirms live.

## Free early preview (before hosting exists)
`scripts/build-preview.sh` (static export, middleware moved aside) + `scripts/demo/` (rename `_next`, inline CSS, vanilla JS for carousels/fade/quiz) → published as a claude.ai artifact she can open on her phone.

## Automations
If a task fits Make (e.g. form question → email to her), tell her plainly it needs her to open Make, with the exact steps and pictures; don't build it silently in code.
