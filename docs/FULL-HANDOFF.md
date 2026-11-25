# Orarito — everything from the first Claude chat (24–25 Nov 2026)

This is the complete record of the chat where the brief, the images, the market research and the first build were done. Read it fully before doing anything. `CLAUDE.md` is the short version; this file is the long one.

Files that go with it:
- `docs/01-website-build-prompt.md`: the brief (source of truth, with the founder's edits).
- `docs/image-prompts-used.md`: every image prompt that was used, verbatim, with Magnific creation IDs.
- `docs/kuwait-market-research-2026-11-25.csv`: 98 products, 13 stores.
- `docs/references/`: her close-up references, plus her own hijabi photo.
- `README.md`: what the code does, env vars, legal checklist.

---

## 1. Who the founder is and how to work with her

- Dr. Yumna (Yumi): orthodontist and aesthetic dentist in Kuwait. She writes in English and Egyptian Arabic.
- **How to reply:** in simple Egyptian Arabic, short, with numbered steps. Be direct and don't soften things. Don't ask unnecessary questions, and don't invent anything.
- **When you don't know:** say "I don't know" and ask her. Never fill the gap with a guess or a substitute design.
- **Approved copy and brand direction:** never change them without asking.
- **References:** when she gives a reference (photo, video, design), follow its STYLE exactly:
  1. Do a full inventory of the reference.
  2. Make a reference-vs-ours table.
  3. List proposed changes as proposals only.
  4. Ask her, and wait for her answer.
- **Paid tools (DEALBREAKER):** Magnific, Higgsfield, ElevenLabs, Efham or any paid tool.
  - Never spend credits without her explicit yes.
  - State the model, the number of outputs and the exact credits first (use `simulate_cost`).
  - When she asks for one output, generate exactly one.
- **Her prompt structure:** prompts written for her use her XML structure, in this order:
  1. persona (specialty, years of experience, market, tone)
  2. context
  3. task (one clear verb)
  4. constraints (including "if you don't know a number, say you don't know")
  5. output_format
  6. example
- **Image prompts with people** must read like a professional photographer's brief (her words, turn 24 of the chat):
  - where the light falls and where the shadows go;
  - very natural, real eyes, and not everyone looking away;
  - for teeth close-ups, detailed natural-teeth description so they look completely natural.

## 2. Timeline of the chat and every decision

1. **First request:** build the website from the brief, use Magnific for images, and show prompts before generating anything.
2. **First hero idea:** a still life (travertine, ribbed glass, olive sprig, a quiet sage toothbrush at the edge). The founder pointed out there were no smiling women with healthy teeth, so a smile close-up was added.
3. **"Visualization for the photos in this dynamic website":** I proposed one shared light and one set of surfaces across the whole site:
   - travertine, linen, ribbed glass, ivory ceramic, olive sprigs;
   - soft side light, no logos.

   Dynamic ideas proposed (NOT built yet, NOT rejected):
   - **Time-of-day hero:** a bright morning counter, and in the evening the same counter lit by a warm lamp with the evening-step tools laid out. Ties into "tonight's step".
   - **"Tonight's story" still life:** a floss strand casting a fine shadow on ivory ceramic.
   - **My routine:** one bathroom shelf split into a morning side and an evening side.
   - **My shelf:** a flat-lay of unbranded tools on a linen shelf.
   - **Guide categories:** tools shot like serums on stone pedestals.
   - **Library articles:** fine-line illustrations, not photos.
4. **Name:** at first the name wasn't chosen and I suggested Bayn, Khutwa, Thaghr and Al-Layla. Superseded: the founder's updated brief sets the name as **Orarito** (always Latin letters). English is the default (/en), with full Arabic RTL (/ar).
5. **SAMA Oral Health** (samaoralhealth.com) is the lead visual reference. Take from it:
   - sculpted curved cream plaster and arched niches;
   - rounded furniture, travertine, a big olive tree in the corner;
   - soft warm daylight;
   - a serif headline centred ON the hero photo;
   - sage panels with a faint marbled texture (to do as a CSS texture, not built yet).

   Never take their content, logo or clinical shots.
6. **Brief v3, casting:** mostly women without hijab, with some hijabi women; all ages, from young women to women in their 70s. Older women are confident and elegant, never frail.
7. **The founder added a 15-year-old girl** with long curly hair and braces. She asked:
   - for the right model, the right girl and the right illustration in each section;
   - for a group photo of everyone, because the mission is **longevity and unity**.
8. **Casting per section (agreed plan):**

| Section | Image |
|---|---|
| Home hero | Woman, early 30s, no hijab, laughing in the SAMA-style spa interior |
| Home "Tonight's story" | Still life: floss strand and its shadow on ivory ceramic (NOT generated yet) |
| Home concern chip "Braces & aligners" | Teen, 15, long curly hair, smiling with braces |
| "Show me how" step pages | Hands only, with a pearl-finish dental model (no faces, so the video is the focus) |
| 21-day challenge | Life moments: late 30s in hijab with morning coffee (the founder supplies this one), 40s at the mirror |
| Braces & aligners hub | Teen, 15: opener photo plus fine-line illustrations for every problem |
| My routine | Woman, early 30s, profile, holding a brush like a serum |
| My shelf / Guide | Tools only, shot like serums on stone (no faces) |
| Longevity article | Woman, 60s, silver hair, elegant, laughing |
| "Keep your teeth as you age" | Woman, 70s, hijab, confident and warm |
| GLP-1 article | Woman, 40s, no hijab, a ribbed glass of water in morning light (about dry mouth, never body or weight) |
| Gums & diabetes, microbiome, dry mouth | Fine-line illustrations (everyday scene, then one labelled drawing, Seed style) |
| About + Home closing section | Group photo "Every age. One ritual." (all of them together) |

9. **Menopause:** the founder doesn't want it at launch, so it moved to "Later". Diabetes, GLP-1 and weight loss are at launch instead. The brief was edited in §1, §3.6 and §5:
   - launch topics: GLP-1 (featured), diabetes, bleeding gums, microbiome, longevity;
   - Home dark section links: GLP-1 · diabetes · microbiome.
10. **Model choice:** GPT 2.6 in Magnific.
    - Medium = 135 credits per image, High = 175.
    - She chose the cheapest option (Medium).
    - GPT 2.6 has no 4:5 ratio; it snaps to 3:4.
11. **Parent consent:** too expensive to build, so sign-up is **18+ only** (a required checkbox). Teens can read everything. Brief §3.1b was edited.
12. **Hero + group generated** (270 credits): Bh6BdPsoQR and EbWEfnJuuO.
13. **Prompts must be photographer briefs** (her rule, see §1). A shared "master" block was written (see §4).
14. **The founder has her own hijabi photo,** so no hijabi image was to be generated, to save credits. She sent TWO photos on 25 Nov. They are now in `public/img/hijabi-lounge-01.jpg` and `public/img/hijabi-closeup-01.jpg`; placement is still to be decided with her.
15. **Tools and products:**
    - Real product photos are never AI-generated and never copied from brand or store websites (copyright + brief §2/§5).
    - Product images come only from official media kits with written permission, or from her own standardised shoot.
    - AI is used only for unbranded category "mood" images (KÖPPEN style: the tool shot like a serum).
    - Offered, not done yet: (a) a standardised product-photography brief for her shoot, which is free; (b) a ready email to brands (Oral-B, Philips, TePe, Curaprox and their Kuwait agents) asking for media kits; (c) Magnific licensed stock photos for generic categories.
16. **"Go to the websites and download the photos":** I refused (copyright). She clarified it was only to picture the products, so I showed web image-search results as an internal reference only, never to publish. Products shown:
    - Dyson CameraJet, Oral-B iO 10, Sonicare Prestige 9900;
    - Curaprox CS 5460 Ortho, TePe Original, Waterpik Cordless Advanced 2.0;
    - Gengigel, TePe Compact Tuft;
    - manual brushes: Curaprox CS 5460, TePe Supreme, Oral-B Pro-Expert / Pro-Flex, Colgate SlimSoft.
17. **Manual brushes in the Guide** are compared only on verifiable differences:
    - bristle softness, head size, bristle profile (flat or multi-level);
    - special designs (V-trim, single-tuft);
    - price in KWD;
    - a link to the "manual vs electric" difference page.
18. **Kuwait market research,** first pass: see §6.
19. **"Focus on building the site and finish it":** the build was done (see §7). The founder approved the remaining images. Step posters were made with Nano Banana 2.1 (her choice: "the posters don't have to be GPT 2.6"). 20 images, 2,350 credits.
20. **Close-up rejected:** "not energetic, not catchy to the eye". She sent 3 references (`docs/references/closeup-ref-1..3.jpg`), then said **"Don't generate, I will do it."** Do not generate it.
    - Later she said the close-up prompts I wrote were "very bad".
    - Lesson: my versions changed the references too much (cream background, high neckline, toned-down light), which killed the energy. Follow the reference style exactly and offer swaps only as optional lines.
21. **Claude Code:** she asked if it's better to build in Claude Code. Yes: real accounts (Supabase, Vercel, GitHub, Resend), running locally, and server work.
22. **Her final request:** write down every single thing so nothing is forgotten. That is this file.

## 3. Image status (24 so far)

All are image_source = **Temporary** until approved or replaced. Every image with teeth or gums needs her anatomical check before launch.

| File | Use | Status |
|---|---|---|
| hero-smile-01 | Home hero | OK |
| group-every-age-01 | About + Home closing | Check the teen's braces, hands and teeth |
| smile-closeup-01 | Stories / article openers | **REJECTED**; she makes the replacement |
| teen-braces-01 | Braces hub | Check brackets |
| mirror-morning-01 | 21-day challenge | Check the reflection logic |
| profile-routine-01 | My routine / Guide | OK |
| longevity-60s-01 | Longevity article | OK |
| keep-teeth-70s-01 | Keep your teeth article | OK |
| glp1-water-01 | GLP-1 article | OK |
| tools-brushes / heads / between / waterflosser / tongue / toothpaste / mouthwash / ortho -01 | Guide categories | OK (unbranded) |
| poster-brushing-technique | Step 1 video poster | **Reshoot**: brush is on the chewing surface, not the gum line |
| poster-between-the-teeth / tongue / spit-dont-rinse / replace-brush-head | Step video posters | OK |
| hijabi-lounge-01 | Founder's own photo (wide, room for a headline) | Placement to decide; ask for 2K+ |
| hijabi-closeup-01 | Founder's own photo (laugh, eyes open) | Placement to decide; ask for 2K+ |

Placements I suggested (she has NOT confirmed):
- hijabi-lounge: About or Founding Members hero;
- hijabi-closeup: Home "Every age" card, or in place of the rejected close-up.

## 4. Photographer prompt system (agreed)

Each prompt = MASTER block + SHOT block, in her XML order. The master block that was agreed:

```xml
<persona>Senior editorial beauty photographer, 15+ years shooting luxury skincare campaigns for GCC and European brands. Calm, refined, natural-light specialist.</persona>
<context>Orarito, a dentist-led oral-care platform in Kuwait. One shared look across all images: a calm morning spa, soft natural light, cream/linen/sage palette.</context>
<lighting>Single large window as key light, camera-left, about 45° to the subject and slightly above eye level, diffused through sheer linen curtains. Soft cream-coloured bounce camera-right lifts the shadows gently (about 1.5 stops darker than the lit side, never black). Shadows fall softly down and to the right with a gradual edge. Warm morning colour temperature (about 5000K). No flash look, no ring light, no beauty dish.</lighting>
<eyes>Real human eyes: one clear window-shaped catchlight in each eye at 10 o'clock, visible iris texture and limbal ring, natural moisture on the lower waterline, slight natural asymmetry between the eyes, relaxed lower lids that lift with a genuine (Duchenne) smile and light crow's feet when laughing. Pupils are sharp and in focus. No glassy, doll-like or over-sharpened eyes, no empty thousand-yard stare.</eyes>
<skin>Real skin texture: visible pores, fine vellus hair in side light, natural tone variation. No airbrushed, plastic or waxy skin.</skin>
<constraints>[SUPERSEDED 25 Nov: clinic, tools and disease imagery are allowed when the content needs them; see brief §5] No dental clinic, instruments, retractors, x-rays or disease. No text, logos or watermarks. No suggestive poses. Do not invent details that are not described; if something is not specified, keep it natural and understated.</constraints>
```

Teeth block for close-ups (dentist language):
- VITA A1–A2 warm ivory, not bleached.
- Translucency and a blue-grey halo at the incisal edges; perikymata.
- Laterals slightly smaller and warmer than the centrals; canines a little more saturated.
- Natural incisal embrasures; a light saliva sheen with one specular highlight per tooth.
- Smile line following the lower lip; buccal corridors in soft shadow.
- Coral-pink stippled gingiva, scalloped margin, papillae filling the embrasures (no black triangles), 1–2 mm of gum showing.
- Avoid: veneer look, flat white, identical shapes, extra or merged teeth.

Group-photo gaze rule: the teen and the woman in her 60s look into the camera; the others look at each other mid-laugh; nobody stares into empty space.

Every prompt actually used is in `docs/image-prompts-used.md`.

## 5. Images and illustrations still MISSING (the brief asks for them)

### A. Fine-line illustrations in brand colours (free, can be built as SVG in code; none built yet)
1. Braces problems (5):
   - gum swelling around brackets;
   - white spots (early demineralisation);
   - food impaction and bad breath;
   - ulcers from brackets/wires;
   - aligner issues (plaque under trays, dry mouth, stained trays, cleaning attachments).
2. One labelled science illustration per article (5), Seed style:
   - GLP-1 and saliva / dry mouth;
   - the two-way link between diabetes and the gums;
   - bleeding gums / gingivitis;
   - the microbiome;
   - keeping your teeth with age.
3. One technique diagram per step (5), e.g. the 45° brush angle at the gum line.
4. One comparison illustration per difference page (4).

### B. Photos not generated yet (each needs her yes and an exact cost; GPT 2.6 Medium = 135 credits each)
5. Ingredient macro textures, Susanne Kaufmann style (5): fluoride, nano-hydroxyapatite, hyaluronic acid, xylitol, CPC.
6. Life moments (brief §5 type 3): morning coffee (her hijabi photo may cover this), before a meeting, before bed.
7. Hands preparing a routine, SURI style (1–2).
8. Spa-space still life with no people (1). Also the "Tonight's story" floss-shadow still life.
9. Close smile crops for article openers (up to 5). Brief type 2: lower face, natural lips, real skin.
10. Morning/evening versions of the hero, if the time-of-day hero is built.
11. Braces routine step posters (morning, after meals, evening) and the individual ortho tools: V-trim brush, single-tuft brush, threaders, wax, aligner tray cleaning.
12. Reshoot of poster-brushing-technique.

### C. Not AI
- Standardised product review photos come from her own shoot (same background, light and scale every time):
  - toothpaste: texture on the same surface;
  - floss: strands side by side;
  - brushes: one full silhouette + one head close-up;
  - mouthwash: the same glass, with the alcohol content noted.
- Short step demo videos (≈45 s, her hands + dental model + her voice-over). The player and poster states are built; the videos come later.

## 6. Kuwait market research (first pass, 25 Nov 2026)

The data is in `docs/kuwait-market-research-2026-11-25.csv`. Prices were taken from store listings in search results; open every link to confirm before publishing.

**Findings:**
- **Dyson CameraJet:** NOT sold in Kuwait (launched in UAE and KSA, Sep 2026, Dh1,949). Keep the story without a buy link.
- **Hyaluronic acid:** only Gengigel was found. The Al Sultan Pharmacy rinse is 5.500 KWD and was sold out at check. Its listing claims "clinically proven to heal", which is exactly the kind of claim Orarito avoids.
- **Chlorhexidine 0.2%:** sold over the counter (Pharmazone, Al Sultan). The dentist note in the mouthwash guide is essential.
- **Big price gaps for the same product:** e.g. Waterpik Cordless Express 24.900 vs 12.000, Oral-B Pro 1000 16.5 vs 25.97. That argues for a "where to buy in Kuwait" comparison.
- **Nano-HA toothpaste and Biotene:** found only on import marketplaces (Tilga, Desertcart). Tilga electronics come with US plugs.
- **FLAG rows (prices look wrong, verify):**
  - Blink Sonicare bundle 9.900
  - Tilga Waterpik 12.000
  - Cosmetis chlorhexidine 2.550
  - Desertcart Polident 1.570
  - Care to Beauty Curaprox Aligner Foam is priced in USD

**Next pass:**
- the brief's seed stores Boutiqaat, Sephora ME, Namshi and Noon;
- the tool-hygiene, lip-care and breath-product categories;
- which stores have affiliate programmes.

## 7. Build status

Stack: Next.js 15 App Router, TypeScript, Tailwind v4 tokens, `[locale]` routes en/ar, content as bilingual `{en, ar}` objects.

**Built (front end, with draft content):**
- Home with the reveal.
- "Show me how": 5 steps with tool variants, a video slot, "I did it tonight" and "add to routine".
- 21-day ritual with the Day-21 Smile Report Card (canvas, 1080×1920 and 1080×1080).
- Routine quiz; My shelf.
- Guide: 12 categories, 15 SAMPLE products, offers with the 60-day stale rule, a `/go/[id]` tracked redirect, 4 difference pages, 5 ingredient pages, a mouthwash helper, a hyaluronic-acid page.
- Health library: 5 articles with an evidence meter.
- Braces hub.
- Legal and About drafts.
- Lama icon ("coming soon" + notify-me).
- Consent banner and a `track()` analytics stub with every §4 event.
- Founding members form and magic-link form with the 18+ checkbox.
- Prototype Mode (basic auth, noindex), launch checklist at `/en/admin`, Supabase schema + RLS in `supabase/schema.sql`.

**Not built:**
- Supabase connection (magic link, saving routine/shelf/challenge).
- Real admin CRUD (AR/EN side by side, stale-data queue, image-source counts, measurement dashboard, CSV export, user data export/delete).
- Resend double opt-in, an analytics provider, Vercel deploy.

**Tech debt:**
- Fonts are loaded via a Google CSS link; switch to `next/font` with subsetting.
- Plain `<img>` is used; switch to `next/image`.
- No Lighthouse (target ≥ 90, LCP < 2.5 s), WCAG AA or RTL visual pass has been run yet.

**Preview:** https://claude.ai/artifact/YRSj9U7ssHn4Z8fzejXXFK (Home EN/AR only). `scripts/build-preview.sh` makes a static export.

**Concept-design canvas:** https://claude.ai/artifact/68CMKQfWyFoxh7JZfiqtew. It's claude.ai only, and the `concept-screens/` folder named in the brief was never provided. Ask her for screenshots.

## 8. Open questions for the founder

1. Where do her two hijabi photos go? Can she send 2K+ versions? Do we have the licence/origin for them?
2. When is her new close-up coming?
3. Which missing images from §5B does she approve (exact count and credits)?
4. Start the free fine-line illustrations (§5A)?
5. The 3 optional close-up swaps: natural A1 teeth, modest neckline, cream background.
6. Domain (orarito.com is taken). How does her name/title appear on the site?
7. Shoot vs AI photos. Write the product-photography brief? The media-kit email to brands?
8. Which stores and affiliates are confirmed. Kuwait legal review items (see README).
9. Build the time-of-day hero and the SAMA marbled sage texture?

## 9. Money spent

- **Magnific:** 270 (hero + group) + 2,350 (20 images) = **2,620 credits**. Balance after ≈ 12,770.
- **Prices:**
  - GPT 2.6 Medium 2K = 135, High = 175;
  - Magnific One 2K = 180;
  - Nano Banana 2.1 2K = 65 (1K = 50).
