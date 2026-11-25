# Orarito — MVP prototype

Dentist-led oral-care platform (oral skincare + longevity). Main brand source: `BRAND-SOURCE.md`. English default (`/en`), full Arabic with RTL (`/ar`).
Next.js (App Router) + TypeScript + Tailwind. Supabase schema in `supabase/schema.sql`.

## What is built (this version)
- Design tokens, fonts, RTL/LTR mirroring, language switcher on every page, hreflang, bottom navigation, Lama icon ("coming soon" sheet + notify-me, no AI).
- Home with the reveal, tonight's story (Dyson + hyaluronic acid), concern chips, shelf teaser, one dark evidence section, "every age, one ritual", trust strip, founding members.
- 5 "Show me how" steps: progress bar, video slot with poster, "with what you have at home" toggle, numbered steps, dentist note, I did it tonight, add to routine.
- 21-Day Smile Ritual: safety screen, standard/ortho track, Day 1 + Day 21 self-check, 10-second check-in, progress ring, Day 14 bleeding alert, timeline, Smile Report Card (1080×1920 and 1080×1080 PNG).
- Routine quiz (5 questions incl. braces/aligners) → priority → morning → evening → every 3 months → save via magic link.
- My shelf: save brush, compatible heads, Kuwait availability with last-checked date, 60-day stale rule, reminder opt-in, "compare a new product", privacy note.
- Guide: 12 categories, side-by-side comparison (verifiable rows only + disclosure), product pages, 4 "what's the difference?" pages, mouthwash guide + decision helper, hyaluronic-acid explainer, 5 ingredient pages, browse by brand, tracked `/go/[id]` redirect.
- Mouth & health library: 5 articles (GLP-1, diabetes, bleeding gums, microbiome, longevity) + 3 placeholders, evidence meter, sources, review byline.
- Braces & aligners hub. About, How we compare, Privacy, Terms, Commission disclosure, Medical disclaimer, Cookies, Contact (all DRAFT).
- Prototype Mode banner, noindex, robots disallow, basic-auth middleware, `/en/admin` launch checklist + image-source tracking.
- Consent-gated analytics hook with all §4 event names (`src/lib/track.ts`).

## Not built yet (next phase)
- Supabase wiring: magic-link auth, saving routine/shelf/challenge server-side (prototype stores in the browser).
- Admin CRUD with AR/EN side-by-side editing, stale-data queue UI, measurement dashboard, CSV export, user data export/delete.
- Resend double opt-in emails and reminders; PostHog/Plausible provider hook.
- Kuwait market research: Boutiqaat, Sephora ME, Namshi, Noon; tool-hygiene and lip/breath categories; affiliate programmes.

## Run
```bash
npm install
npm run dev                       # http://localhost:3000/en
STATIC_EXPORT=1 npx next build    # static preview in ./out
```

## Environment variables (Vercel)
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_PROTOTYPE_MODE` | `off` only after the launch checklist passes |
| `PROTOTYPE_PASSWORD` | basic-auth password while in Prototype Mode |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | database + magic link |
| `RESEND_API_KEY` | emails (double opt-in) |
| `NEXT_PUBLIC_ANALYTICS_HOST`, `NEXT_PUBLIC_ANALYTICS_KEY` | PostHog or Plausible |

## Editing content (until the admin exists)
All copy lives in `src/content/*.ts` as `{ en, ar }` pairs: `steps.ts`, `articles.ts`, `guide.ts` (categories, products, availability, compatible heads, ingredients, differences), `quiz.ts`, `challenge.ts`, `pages.ts`, `images.ts`.
- Add a product: append to `products` in `guide.ts` with specs from the label/manufacturer only, offers with `verifiedAt`.
- Add a store or price: add an `offers` entry (store, priceKWD, url, verifiedAt, stock). Older than 60 days shows "check price at store".
- Compatibility: set `heads` on the handle and the head to the same family key in `headFamilies`.

## Images
22 AI images (Magnific: GPT 2.6 + Nano Banana 2.1). `/public/img` holds preview-size copies; download the 2K originals from Magnific and replace them before launch. All are `Temporary`; teeth/gum images need the dentist's anatomical check. Known issues: brushing poster shows the brush on the chewing surface (reshoot); mirror image reflection logic; group photo braces to verify.

## Launch checklist (blocks going public)
No Temporary images · no [PLACEHOLDER]/[CITATION NEEDED]/[VERIFY] · legal pages out of draft · no stale availability · no sample products. See `/en/admin`.

## Kuwait legal review needed
Marketing lines/terms taken from Mouthloob (founder decision 25 Nov) · Use of brand names/images and promotional content · commissions/affiliate disclosure · health-content advertising rules and rules for licensed practitioners promoting products · social-media advertiser licensing · personal-data protection (health data, consent) · email/WhatsApp consent · 18+ sign-up.

## Open decisions
Domain (orarito.com is taken) · how the founder's name appears · confirmed stores/affiliate programmes · photography: shoot vs AI.
