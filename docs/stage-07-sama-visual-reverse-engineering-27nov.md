# Stage 07 · SAMA visuals and motion, reverse engineered → our photos: usable / missing / videos (27 Nov)
Sources: `research/sama/SAMA-full-analysis.md` §4–6, `research/sama/SAMA-motion-instructions.md`, `research/sama/SAMA-instagram-analysis.md`. Our images: `public/img` (24 files) + `stage-07-image-list-v1.md`. Nothing generated; no credits spent.
Labels: [Seen/Measured] from the SAMA study · [Don't know] not studied.

## A. What SAMA's homepage uses (≈ 28 visuals + 1 founder video) [Seen]
| # | SAMA slot | Type | Count |
|---|---|---|---|
| 1 | Hero | silent background VIDEO, 6 scenes, hard cuts every 2–3 s; on MOBILE a still photo instead | 1 video + 1 still |
| 2 | Signature Services carousel | photo cards, dark overlay, calm woman or clinical-as-lifestyle shot | 8 |
| 3 | Philosophy | full-bleed SPACE photo (arched windows, no person) | 1 |
| 4 | Service group banners | full-bleed wide photos, "curtain wipe" | 4 |
| 5 | Invisalign | full photo + text column | 1 |
| 6 | Welcome | FOUNDER VIDEO (talking) | 1 video |
| 7 | Meet the doctor | full-bleed founder portrait | 1 |
| 8 | The SAMA Experience | carousel of photo slides | 6 |
| 9 | As Seen In | tablet GIF with magazine covers | 1 GIF |
| 10 | Reviews wall | still photo background + some video cards | 1 + videos |
| 11 | Contact | photo + form | 1 |
| 12 | Instagram grid | tiles | 4 |
Photo style [Seen]: warm soft natural light, beige + green; a calm real woman per service (eyes closed, smiling, chin on hand, never in pain); clinical shots treated as lifestyle (gloved hands, a tool near lips); the SPACE as hero (arches, plant, bouclé, curved desk, lit niche); one macro nature image (leaf with drops); dark overlay 20–25% (hero: warm brown 40%) under white serif text; many ages and skin tones.
[Don't know]: SAMA camera angles, lenses, crop ratios, editing (not studied).

## B. Motion and transitions to copy (all free, built in code) [Measured]
1. Curtain wipe: fixed-background photo banners, the page scrolls over them (~727 px tall, overlay 20–25%). [Don't know] whether it works on phones (their mobile recordings looked like normal scrolling).
2. Text fade-up: opacity 0 → 1, rises 68 px, 1.25 s ease, once; stagger 150 ms (headings 500 ms). Nothing bounces, zooms or slides from the side.
3. Signature carousel: linear drift ~73 px/s, rewinds in ~5 s, pauses on touch; 4 cards desktop / 1 mobile.
4. Experience carousel: 1 slide, 2 s hold + 0.5 s slide, loops.
5. Main button: pulse ring every 3.2 s + shine sweep every 4.5 s.
6. "VS." badge: 2 pulsing rings, 3.2 s loop. "Goal" bar: light sheen every 9 s.
7. Accordions: height slide 0.4–0.5 s. Reviews: no animation.
8. Page rhythm: photo banner + centred serif title → rounded card overlapping the bottom of the photo → white gap → cream strip with a quote → next banner.

## C. Our Home (14 sections) mapped to SAMA slots: usable now / missing
| Our section | SAMA slot it mirrors | Usable NOW from our 24 | Missing |
|---|---|---|---|
| Hero | 1 | mobile still: `hero-smile-01` | DESKTOP HERO VIDEO (6 scenes) |
| Signature rituals cards (Ritual, Space Between, Smile Profile, 21-Day, Boutique, Oral Lab, Whisper It) | 2 | `profile-routine-01`, `poster-between-the-teeth`, `mirror-morning-01`, `group-every-age-01`, `tools-brushes-01`, `longevity-60s-01`, `hijabi-closeup-01` (dark overlay added in code) | 1 card image for Oral Lab if she prefers a lab/clinic look |
| Philosophy / "The aesthetic and wellness duo" | 3 | none (all ours have people or tools) | 1 SPACE photo: SAMA-style room, arches, olive tree, travertine, no person |
| Curtain banners (Seen, The jolt, Longevity, Oral Lab) | 4 | wide crops possible: `group-every-age-01`, `hijabi-lounge-01`; portrait photos crop badly to wide | 2–3 WIDE banners: vanity/sink still life ("longevity starts at the sink" caption), SAMA-style clinic room (Oral Lab), evening lamp moment |
| Tonight's step | 5 | `poster-between-the-teeth` | none |
| Contrast table / Protocol | 7, 8 | none needed (graphic) | none |
| My storyline | 6, 7 | none | HER real photo or short video (not AI) [her call] |
| Boutique teaser | — | `tools-*` (8 still lifes) + the lockup | none |
| Longevity | 4 | `longevity-60s-01`, `keep-teeth-70s-01` | none |
| Mouth speaks first / sensation map | — | fine-line drawing (code) | none |
| Whisper It | — | `hijabi-closeup-01` | none |
| Every age | 4 | `group-every-age-01` | none |
| Macro nature / ingredients | 12-style macro | `tools-toothpaste-01` (texture) | 1–5 ingredient macros (optional) |
| Press / reviews / Instagram | 9, 10, 12 | — | LATER (no press, no real users yet) |

## D. What would need generating (prices NOT checked; nothing generated without her yes)
| Item | What | Count | Price |
|---|---|---|---|
| Desktop hero video | 6 scenes × 2–3 s, hard cuts, silent: morning window light on travertine · hands with floss · a woman laughing (our casting) · tools like serums on stone · olive tree in an arched window · evening lamp at the vanity | 6 short clips (or 1 montage) | [Don't know] until checked in the tool |
| Space photo | SAMA-style room, no person | 1 | last seen 135 credits (GPT 2.6 Medium 2K), to recheck |
| Wide banners | sink/vanity still life · clinic room · evening lamp | 2–3 | ~135 each, to recheck |
| Her founder photo/video | real, not AI | — | her own |
Total photos if all: 3–4 × ~135 ≈ 405–540 credits + the hero video (unknown).

## E. Her correction (27 Nov) + what Doctor Saliva and Mouth Loob add
- NO clinic photo in the Oral Lab. A clinic photo is used ONLY in the "when you need to see a dentist" blocks. SAMA is a clinic; our concept is a platform, so for these parts our visual references are Doctor Saliva and Mouth Loob, softened for the Arab world (Mouth Loob's lips/tongue focus is too bold).
| From | What they use [Seen in our studies] | Orarito version (softened) | Status |
|---|---|---|---|
| Mouth Loob | product on the bathroom sink, "counter-worthy" | morning vanity still life (metal brush + serums) | prompt to write (also the Longevity banner) |
| Mouth Loob | two women laughing in a bathroom, one with a tool at her mouth | two friends at a vanity, modest clothes, one holding a floss pick, laughing ("for you, for her") | NEW photo |
| Mouth Loob | at home + on the go ("wherever you are") | a small linen pouch in a handbag: travel brush, floss, lip balm ("after coffee · before a meeting") | NEW photo |
| Mouth Loob | speech-bubble ingredient callouts | numbered fine-line annotations (code, free) | build |
| Mouth Loob | handwritten signature under the founder story | her signature under My storyline (with the doctor's-hands image) | her signature needed |
| Mouth Loob | marquee ticker | a calm ticker of moments: after coffee · before a meeting · before bed · on GLP-1 · with braces (code, free) | build |
| Doctor Saliva | a microscopic image | Oral Lab banner: a soft macro/abstract "microbiome" visual in our palette (science-lab mind), instead of a clinic | NEW image |
| Doctor Saliva | a pregnant woman, family in soft light | pregnancy guide image: an expecting woman, calm, modest, window light | NEW photo |
| Doctor Saliva | line icons | fine-line icons for the sensation map (code, free) | build |
LEAVE: tongue and lips macros, humour, testimonials as results, bright pink/fuchsia.
