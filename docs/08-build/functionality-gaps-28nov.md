# Functionality still missing (saved at her order 28 Nov: "finish building the site first, then all the technicalities; save it so we don't forget")
Status: PARKED until the site build is finished. Checked from the code + README "Not built yet" on 28 Nov.

## 1. Works only as a look (nothing is saved or sent)
| Item | Now | Needs |
|---|---|---|
| Whisper It form | fills, sends nowhere | database + a page for her to read and answer |
| Ask LAMA | "coming soon" sheet + email field, no AI | her decision: when and with which tool |
| Sign-up / login (magic link) | none | Supabase |
| Saving routine, shelf, 21-day challenge | browser only (lost on a new phone) | Supabase |
| Emails (double opt-in, brush-replacement reminder, newsletter) | none | Resend |
| Analytics | code hook ready (src/lib/track.ts), no provider | Plausible or PostHog |
| Admin (edit copy/products, AR beside EN, stale-data queue, export/delete user data) | launch checklist only | admin CRUD |
| Affiliate links (/go/[id]) | redirect to the store, no affiliate deals | her decision on stores |

## 2. Content / pages
- Arabic: every page shows "Arabic copy pending approval".
- Ritual + Oral boutique pages: old design; Ritual copy v1 written (docs/05-content/ritual-pages-VOGUE-v1-28nov.md), not built.
- Oral Lab: §0–§2 built on the build branch; rest waits her choice of structure (A old / B story / C three doors).
- "Show me how" videos: poster slots only; brushing video prompt ready (docs/content/medical/routine-02-toothbrushes-technique-28nov.md Part C).
- Site search: none. Newsletter, Founding Members, footer: decisions open. Products: 15 samples, prices to verify.

## 3. Technical
- No real URL: deploy to Vercel in Prototype Mode with a password (needs her account).
- Speed: /ritual, /routine, /shelf slow first paint (client components; server-render the static shell).
- Domain: orarito.com taken, decision open.

## Proposed order once the build is done
1 Vercel with password · 2 Supabase (login, saving, Whisper It inbox) · 3 Resend + analytics · 4 Arabic.
None of 1–3 costs credits, but each needs her account or keys.
