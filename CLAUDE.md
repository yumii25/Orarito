# Orarito — project memory for Claude Code

**MAIN BRAND SOURCE: read `BRAND-SOURCE.md` FIRST — it merges everything and wins over every other file; update it first when anything changes.** Then this file, then `docs/parts/` (11 separate parts from MIMO, saved verbatim; later overrides listed in docs/parts/00-README.md), `docs/02-decisions-log.md` (decisions log from the MIMO strategist session; where it conflicts with this file, this file wins: conflicts listed at its top), `docs/FULL-HANDOFF.md` (EVERYTHING from the first chat: timeline, casting per section, missing images, open questions), `docs/image-prompts-used.md` (all 22 prompts verbatim), then `docs/01-website-build-prompt.md` (the full brief, the source of truth) and `README.md` (what is built / not built). Where FULL-HANDOFF and this file differ, this file is newer (it holds the 25 Nov cloud-session decisions).
Everything below was decided with the founder (Dr. Yumna, orthodontist & aesthetic dentist, Kuwait) in a previous Claude chat (24–25 Nov 2026).

Map of every document: docs/INDEX.md (add any new file there).

## STATUS 27 Nov 2026 (read first in a new session)
- 03 brand guide + 04 structure APPROVED (BRAND-SOURCE §0 items 15–30, docs/stage-04-site-map-v2-audit.md). Nav: Home · Ritual · Oral care boutique · Oral Lab.
- 05: Home ENGLISH script APPROVED (docs/05-content/voice-reverse-engineering-and-english-script-27nov.md). Arabic: ChatGPT prompt given (docs/05-content/CHATGPT-PROMPT-arabic-home-27nov.txt), her Arabic reply pending.
- 06: colours applied in code (mocha #6B4E37 main, SAMA sage pop), 4-tab bar done.
- 07: images in progress, she generates in Google Flow; approved files in docs/07-images/generated/. Hero video: 3 clips, prompts in docs/07-images/hero-video-prompt-v3-cinematography-27nov.md (clip 1 start frame = space-room-engraved-sign-v1-flow.jpg).
- 08 build NEXT: the site already exists (Next.js). Do NOT re-run docs/01-website-build-prompt.md from scratch: it is the original brief; newer decisions (BRAND-SOURCE.md, this file) win. Stage 08 = apply approved copy, images, structure to the existing code.

- 28 Nov: stage 08 Home rebuild started (prompt docs/08-build/BUILD-AGENT-PROMPT-27nov.md). SECTION 1 HERO APPROVED: SAMA proportions checked against SAMA's own 390/1440 screenshots (docs/research/desktop-comparison/evidence/shots/): headline + ONE serif line (first sentence of the promise) + rectangular button; video desktop / still mobile; header cream with paper texture B (her image, licence to confirm) on every page; new tab icons (arch · toothbrush+drop · storefront · flask+olive leaf); tab 3 label "Oral boutique" (page title stays "Oral care boutique"); Ask LAMA styled L A M A, smaller, Home only. PARKED for a later section: "THE AESTHETIC AND WELLNESS DUO" and "One step tonight. Years of it to come." Approved green for textured cards = #969D7D (her sage plaster image re-toned). NEXT: section 2.

## Stage order (founder rule, 26 Nov) — every session, cloud and desktop
Her words: «لازم نمشي بالترتيب مهما كنا فين. لازم توقفيني لو طلعنا بالترتيب.»
- Stages: 00 Brief → 01 Research → 02 References → 03 Brand guide (voice + visual) → 04 Strategy → 05 Content → 06 Design → 07 Images → 08 Build → 09 QA.
- Each stage: inputs → plan → founder approval → execute → review. The next stage starts only after she approves the current one.
- If she or any agent asks for work from a later stage: STOP, say which stage we are in and what is still open, park the request in `docs/proposals/`. Do it only if she explicitly says to skip.
- Current stage (26 Nov): 02 References CLOSED (SAMA, Mouth Loob, desktop research, Odontyn, Doctor Saliva deep study in docs/research/doctorsaliva/). NEXT: 03 Brand guide, voice v1. Hero/About copy parked for 05.
- **26 Nov — TWO DECISIONS (her, via MIMO):**
  1. **RESEARCH IS FROZEN.** No new references or research. A site she likes = one line in `docs/proposals/`, no analysis. The heritage/systemic research prompt is NOT run unless stage 04 puts those sections in scope.
  2. **NEW GOAL: in 2 days, a complete polished prototype for her INVESTOR** (not a small MVP: every page already built is finished to the brand), on Vercel behind a password, no domain yet.
     - Day 1: 03 + 04 in a new MIMO session (voice + visual guide v1, the investor demo path, image keep/redo/new list with costs) → 07 images (no generation without her yes and the price) → 05 content (Arabic marketing copywriter + editor).
     - Day 2: 06–08 (apply guide, copy and images to all pages; deploy with password) → 09 QA (she is the last step) → a 5-minute demo script.
     - Unreviewed medical pages carry "Prototype · content under medical review". AI images never shown as real results.
     - Build sessions WAIT for the approved 03/04 guide before restyling pages.
- 26 Nov (later): stage 03 guide v1, stage 04 demo path v1 and the image list written (docs/stage-0*-v1.md). WAITING her approval; nothing on the site changed, no credits spent.
- REMINDER (founder, 26 Nov): as soon as she approves stage 03 (Brand guide), remind her to (1) write a one-page PLAYBOOK of lessons (what cost time and how to avoid it), and (2) create a TEMPLATE repo/structure for future projects. Details: docs/method/organizer-prompt.md.

## How to work with the founder
- Reply in simple Egyptian Arabic, short, numbered steps. Direct, no softening.
- Never change her approved copy or brand direction without asking.
- Once she decides, execute. Do NOT re-argue settled decisions or repeat cautions (her words, 25 Nov: "don't argue with me on things that aren't up for discussion"). A real risk is said once, in one line, then dropped. She owns the marketing strategy and picks the references (Mouthloob now; another strong-marketing brand coming).
- If you don't know something or can't match a reference: say "I don't know" and ask. Never fill gaps with a guess.
- When she gives a visual reference: full inventory → reference-vs-ours table → list proposed changes → ask → wait. Follow the reference's STYLE exactly.
- PAID TOOLS (Magnific, Higgsfield, ElevenLabs…): NEVER spend credits without her explicit yes. Always state model, cost and number of outputs first. One output asked = exactly one generated.
- Image prompts with people are written as a professional photographer's brief, in her XML structure: persona → context/task → shot (lens, framing) → lighting (where light falls, where shadows go) → eyes (real catchlights, not everyone staring away) → teeth (natural VITA A1–A2, translucency, papillae, not veneers) → skin → constraints → output_format.

## Team
- Copy craft and names from the decisions log (to use): SAMA way = rename the ordinary into signature rituals; "new model" framing instead of "first"; "finally" as a feeling; calm contrast "A usual routine · The Orarito Ritual"; no exclamation marks. Signature names: The Morning/Evening Ritual · The Space Between · Your Smile Profile · The 21-Day Smile Ritual · Your Ritual Shelf · The Oral Index · The Edit · Lama, your personal guide. SAMA = main reference incl. writing style and the marketing idea; Mouthloob = idea origin + explanation structure (problem → feeling → step → comparison → life moments → proof → founder note → invitation). Her verbatim words from the first session: `docs/strategy/founder-words-first-session.md`. SAMA analysis DONE 26 Nov: `docs/research/sama/` (LENS prompt kept in `docs/03-video-analyst-prompt.md` for future videos).
- Arabic MARKETING copywriter (transcreation): agent `orarito-arabic-marketing-copywriter`, hired 25 Nov after she rejected the literal Arabic of Mouthloob lines ("very wrong, not marketing"). Owns every Arabic marketing line from now on. Hard rule after her last warning (25 Nov, "last time I say it"): every Arabic line must be LOGICAL and connected (no «لا يرتاح يومكِ», no «يثق به فمكِ»).
- Lead editor EN + AR (rhythm, voice, final word on copy): agent `orarito-creative-editor` (hired at her request 25 Nov). House rhythm rules: `docs/voice-and-rhythm.md` (DRAFT until her yes).
- Arabic copywriter + creative writer: agent `orarito-arabic-copywriter`, upgraded 25 Nov when she hired the role "in this conversation" (works live in the chat; owns the idea, then the words).
- (earlier note) Arabic copy: agent `orarito-arabic-copywriter` (repo `.claude/agents/`, hired at her request 25 Nov). Every Arabic line on Orarito passes it before she sees it. Website Arabic = simplified MSA; her Instagram `arabic-editor` rules do NOT apply to Orarito.
- Hero intro: she REJECTED «روتين بشرتك فيه خمس خطوات… / وفمك؟ خطوة واحدة؟» (does not deliver "oral care as skincare"). 26 Nov (her decision via MIMO): «تنظيف. توازن. ترطيب. حماية.» / «…هذه المرة، لفمكِ.» is NOT the hero; may be used inside the site (not the first screen), placement decided in stage 05. Hero OPEN, parked for stage 05.
- «رفّي» rejected by her. Editor proposes the nav family EN "Home · My routine · My tools · My guide · My health" / AR «الرئيسية · روتيني · أدواتي · دليلي · صحتي»; SHE CHOSE the 5th label "My oral health" → AR «صحة فمي» (editor), H1 same; fits one line at 360px (mock docs/proposals/nav-*.png); full set waits her yes. Also proposed (waits): CTA → "Start tonight's step" «ابدئي خطوة الليلة» + "Day 1 of 21"; Dyson card shorter, no unsourced "six years"; "every age" line shorter. Her promise line untouched (kasra inconsistency in بشرتك/بلغتك flagged).

## Decisions taken (beyond the brief)
- 26 Nov: HER OWN VOICE RULES `docs/voice-founder-rules-26nov.md` win over all earlier voice drafts; every copy agent reads it first (BRAND-SOURCE §0 item 15).
- 26 Nov (via MIMO): five-steps line and "Cleanse. Balance…" may be used INSIDE the site (not the hero; stage 05 places them); lines may be taken from ANY reference (legal-review list before launch); fear/concern-based messages ALLOWED, medical links always with source + association language. BRAND-SOURCE §0 items 12–14; consolidated in docs/REFERENCES-SYNTHESIS.md.
- 26 Nov (via MIMO): Orarito is an app, not a clinic ad: voice is "WE" (one of them), not a founder-centred "I"; no founder-as-face (portraits, talking heads, credentials up front, press about her) — parked for her personal brand. Trust = "Written and reviewed by a dentist" + "Medically reviewed · Updated [date]". BRAND-SOURCE.md §0 item 10.
- 26 Nov voice (her words via MIMO): «سما كانت بعيدة عنهم، انا عايزاها تبقى كأني واحدة منهم». First person ("I" / "we" as women who already care for their skin), peer moments and honest confessions, then the dentist's knowledge. Take SAMA's calm, short, fact-first, one italic word, no "!", soft close; leave its third-person, clinic-to-patient, prestige-first stance. Details: BRAND-SOURCE.md §0 item 9.
- 26 Nov (her answers in the MIMO session, relayed): see BRAND-SOURCE.md §0 — description to work like SAMA's press-line idea in our own words (final line OPEN); voice = close + SAMA + Mouthloob oral-skincare tone; Arabic marketing copywriter owns all Arabic; Mouthloob lines only adapted in context; clinic/tools/disease imagery only in the SAMA style; no price comparison and menopause Later confirmed. Five-steps hero stays rejected (her own words here, 25 Nov), hero OPEN.
- 25 Nov (her correction): imagery DOES include a dental clinic (SAMA-style, re-engineered, for check-up/exam content), oral-care tools and instruments, teeth, gums and disease photos. The old brief "Never show" list and AI negative list were removed (brief §3.5d, §5 rewritten; FULL-HANDOFF master prompt block marked superseded).
- 25 Nov (her words): English and Arabic have the SAME importance (no "primary" language); both written natively by the editor and the Arabic marketing copywriter. /en stays the default URL until she says otherwise.
- 25 Nov (her words): "I want to be close to the audience, one of them." Voice = a woman who shares their routine and happens to be a dentist; replaces the brief's "NOT a friend" (brief §1, agents and identity summary updated).
- 25 Nov (her words): LATER all products will be on Orarito and sold through her (Orarito Store; brief "Later" updated). Marketing benefit language such as "fresh, hydrated mouth" is marketing, not a claim: allowed in copy. Still kept apart (my note to her, she decides): medical claims (treats, heals, prevents disease, "needs it most") need evidence; time claims like "for hours" need the product's own data.
- 25 Nov (her words): "I decide." She MAY take Mouthloob's strong lines and terms (e.g. "oral" wording) for the Arab world; brief §1 rewritten. Still not taken: their name/logo, visuals, unsupported claims, innuendo. Borrowed lines go on the legal-review list before launch.
- 25 Nov (her words, corrected): NO PRICE comparisons only. Every other comparison stays (side-by-side spec table, "what's the difference?" pages, How we compare, shelf "compare it with what I have"). Removed only the "Lowest price seen (KWD)" row from the Guide comparison table. Prices and stores on product/availability lists stay as built ("leave what's in the app"). Marvis: only functional variants kept (Sensitive Gums Gentle Mint, Whitening Mint); flavour-only Ginger Mint and Osmanthus removed from the site (still in the CSV).
- 25 Nov PRODUCT SELECTION RULE (her words): add only products with a REAL use (sensitive teeth, sensitive gums, stains, braces…) and VERY HIGH ratings. For each: record the rating source, score, number of reviews and date; if not found, write [VERIFY], never guess. Flavour/lifestyle variants are not added.
- 25 Nov (her words): do NOT present her as "a dentist in Kuwait"; say "a dentist" and talk about her vision. Kuwait stays only in practical market lines (KWD prices, where to buy). About line 1 changed accordingly (overrides brief §3.7 "from Kuwait"). Also her order: never describe Orarito as "independent" / «مستقلة» (removed; the comparison-independence principle and "no company can pay" lines stay). "Our vision" block (from brief §1 only) proposed by the creative editor, waits her yes.
- Brand: Orarito, always in Latin letters. English is the default homepage (/en), full Arabic RTL (/ar), Arabic touch on the English home.
- Launch library topics: GLP-1/weight-loss injections & the mouth (featured), gums & diabetes, bleeding gums, microbiome, keep your teeth as you age. MENOPAUSE moved to "Later". (Already updated in the brief.)
- Sign-up is 18+ only (checkbox). No parent-consent flow in the MVP. Teens can read everything. (In the brief §3.1b.)
- Visual reference: SAMA Oral Health (sculpted cream plaster, arches, travertine, olive trees, soft window light, centred serif headline on the hero photo). Take the pattern, never their content/logo/clinical photos.
- Casting across the site: mostly no hijab, some hijabi women; all ages incl. a 15-year-old with braces (braces hub only) and women in their 60s/70s (longevity), confident, never frail. Group photo "Every age. One ritual." on Home + About.
- The founder has her own photo of a hijabi woman (late 30s) — use it instead of generating one.
- Product photos: NEVER downloaded/copied from brand or store sites (copyright + brief). Use official media kits with permission or her own standardised shoot. Brand photos may be viewed for reference only.
- Image models chosen: GPT 2.6 (Magnific) Medium for people and tool still lifes; Nano Banana 2.1 for step video posters.

## Session log
- 25 Nov 2026 (cloud session, repo yumii25/Yummi-brand-, folder `orarito-website/`): project imported from the zip. Done: fonts now via `next/font` (self-hosted, Arabic families not preloaded on EN); all photos via `next/image` (optimised on Vercel, unoptimised only in the static preview); canvas Report Card uses the loaded brand fonts + Arabic fonts/RTL on /ar; per-page canonical + hreflang (absolute, from `SITE_URL` / `NEXT_PUBLIC_SITE_URL`); `on-olive-muted` text token set to linen #F1EFE4 (was #E1E4D2, failed AA 4.4:1 → now 4.9:1). Her 3 photos received: close-up laugh replaced `smile-closeup-01` (now `smile-closeup-02`, live on /health); two hijabi photos registered as `hijabi` (`hijabi-lounge-01.jpg`, wide) and `hijabiClose` (`hijabi-closeup-01.jpg`), names as in FULL-HANDOFF, NOT placed. Placement ideas, none confirmed (full list: BRAND-SOURCE.md §12 item 6): mine (docs/proposals/: lounge = desktop home hero — WITHDRAWN, conflicts with the agreed casting; closeup = About) and the first chat's (lounge = About or Founding Members; closeup = Home "Every age" card).
- Lighthouse mobile (local `next start`, 13 pages EN+AR): Accessibility 96–100, Best practices 100, SEO 66–69 (only because Prototype Mode blocks indexing, intended). Performance 86–95 on content pages; 69–73 on /ritual, /routine, /shelf (client components render nothing until localStorage is read → late LCP; fix next: server-render the static shell). LCP 2.8–4.0 s (target < 2.5 s): hero/preview images are 600×800 previews; recheck on Vercel with the 2K originals.

## Images (22, all AI, all image_source = Temporary)
Registry with Magnific creation IDs: `src/content/images.ts`. `/public/img` has preview-size copies (600–1024 px) — download the 2K originals from her Magnific Personal project before launch.
Known issues:
- `smile-closeup-01`: REJECTED by the founder; REPLACED 25 Nov by her own file `smile-closeup-02.jpg` (origin/licence to record; teeth need her anatomical OK).
- Her hijabi photos arrived 25 Nov (`hijabi-lounge-01.jpg` 1672×941, `hijabi-closeup-01.jpg` 1536×1024; original in docs/references/founder-hijabi-original.jpg): registered, ask for 2K+, placement waits her yes (see Session log).
- Magnific credits spent so far: 2,620 (270 tests + 2,350 for the 20 approved images). Balance at the time ≈ 12,770. Prices seen: GPT 2.6 Medium 2K = 135, High = 175; Nano Banana 2.1 2K = 65 (1K = 50). GPT 2.6 has no 4:5 (snaps to 3:4).
- Magnific previews can't be downloaded from the CDN inside the cloud sandbox (proxy blocks pikaso.cdnpk.net); she downloads the 2K originals from her Magnific project.
- `poster-brushing-technique`: brush is on the chewing surface, not the gum line → reshoot.
- `mirror-morning-01`: reflection logic to check.
- `group-every-age-01`: check the teen's braces are visible.
- Every teeth/gum image needs her anatomical check.

## Kuwait market research (first pass, 25 Nov 2026)
Full data as CSV (98 rows, use this): `docs/kuwait-market-research-2026-11-25.csv`. Original Sheet artifact (claude.ai only, you can't open it): https://claude.ai/artifact/35oMMnpZuX95xz9Uq4X15m.
Rows flagged "FLAG" (Blink Sonicare 9.900, Tilga Waterpik 12.000, Cosmetis CHX 2.550, Polident 1.570) look wrong — verify before use. Big same-product gaps between stores (e.g. Oral-B Pro 1000: 16.5 vs 25.97) = a "where to buy" feature opportunity.
Prices came from store listings in search results — each must be opened and confirmed. Findings: Dyson CameraJet not sold in Kuwait (UAE/KSA only); hyaluronic acid only Gengigel (Al Sultan, sold out at check); chlorhexidine 0.2% sold OTC; nano-HA and Biotene only via import marketplaces (Tilga, Desertcart).
NEXT PASS: Boutiqaat, Sephora ME, Namshi, Noon; tool hygiene, lip care, breath products; which stores have affiliate programmes.
`src/content/guide.ts` holds 15 SAMPLE products from this pass.

## Where the build stands
- Built: everything listed in README "What is built" (front end for all MVP pages, bilingual content drafts, 21-day ritual, quiz, shelf, guide, library, braces hub, legal drafts, Prototype Mode, launch checklist at /en/admin, Supabase schema in `supabase/schema.sql`).
- Static preview (home pages only so far): https://claude.ai/artifact/YRSj9U7ssHn4Z8fzejXXFK
- NEXT (brief §11 build order from step 2): connect Supabase (magic link, save routine/shelf/challenge), admin CRUD with AR/EN side-by-side + stale-data queue + measurement dashboard + CSV export + user data export/delete, Resend double opt-in, analytics provider, deploy to Vercel in Prototype Mode (set PROTOTYPE_PASSWORD).
- Technical debt: fonts → `next/font` DONE; `<img>` → `next/image` DONE; Lighthouse first pass DONE (see Session log). Still open: perf on /ritual /routine /shelf, LCP < 2.5 s, a full page-by-page /ar visual pass, keyboard pass.
- Static preview build: `scripts/build-preview.sh` (moves middleware aside, `STATIC_EXPORT=1`). The claude.ai artifact needed `_next` etc. renamed because `_` paths are reserved there — not needed on Vercel.
- Ideas discussed but NOT built (ask before building): time-of-day hero (morning/evening image + copy), SAMA-style marbled sage panel texture, a standard product-photography brief for her own shoot.
- Concept screens: FOUND 25 Nov in her design canvas (artifact 68CMKQfWyFoxh7JZfiqtew) and saved as `docs/concept-screens/` (6 screens + 3 colour directions, PNG renders + source). See its README.
- Open decisions (ask her): domain (orarito.com is taken), how her name/title appears, confirmed stores/affiliates, Kuwait legal review items, shoot vs AI photos.
