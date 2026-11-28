# Home page · founder decisions audit (28 Nov 2026)
Read-only audit. Every founder decision that touches the HOME page, checked against what is built.
Built = `src/app/[locale]/page.tsx` (sections 1–10 + the film block + 4 older blocks at the bottom: dark evidence section, "Every age. One ritual.", trust strip, FoundingMembers), `src/components/Shell.tsx`, `src/content/images.ts`, `src/app/globals.css` (+ the components they call: SensationMap, WhisperMock, FilmLoop, HeroMedia, Forms).
Only items she made or approved ("her words", "HER CHOICE", "her yes", "APPROVED", "her decision/pick/order") are in the table. Proposals waiting her yes are in "Pending". Newer date wins; the older one is marked ↩️.
Abbreviations: CL = `CLAUDE.md` · BS = `BRAND-SOURCE.md` · SCRIPT = `docs/05-content/voice-reverse-engineering-and-english-script-27nov.md` · MAP2 = `docs/stage-04-site-map-v2-audit.md` · S1 = `docs/stage-04-site-structure-v1.md` · ADD = `docs/proposals/structure-additions-from-studies-26nov.md` · RAW = `docs/05-content/founder-raw-lines-27nov.md` · AUDIT = `docs/05-content/audit-english-script-27nov.md` · BUILD = `docs/08-build/BUILD-AGENT-PROMPT-27nov.md` · G03 = `docs/stage-03-brand-guide-v1.md` (approved per CL:9) · PAGE = `src/app/[locale]/page.tsx`.
Status: ✅ built · ❌ missing · ⚠️ partly · 🕓 belongs to a section not built yet (11–14) or to "later" · ↩️ superseded by a newer decision.

## Table

| # | Decision (her words where they exist) | Source file:line + date | Home section | Status | Note |
|---|---|---|---|---|---|
| **GLOBAL · NAV · HEADER · FOOTER** ||||||
| 1 | 4 tabs: Home · Ritual · Oral care boutique · Oral Lab | CL:9 (27 Nov); BS:65 (27 Nov); MAP2:109, :111 | nav | ✅ | Shell.tsx:48, :74; i18n.ts:11–15 |
| 2 | Tab 3 label "Oral boutique"; page title stays "Oral care boutique" | CL:16 (28 Nov) | nav | ✅ | i18n.ts:14. AR label still open (shows "Boutique") |
| 3 | Tab 2 Arabic label «الروتين» APPROVED | MAP2:105 (27 Nov) | nav | ✅ | i18n.ts:12 |
| 4 | Tab icons: arch · toothbrush + drop · storefront · flask + olive leaf | CL:16 (28 Nov) | nav | ✅ | Shell.tsx:10–16 |
| 5 | Header CREAM with paper texture B on every page, never transparent | CL:16 (28 Nov); Shell.tsx:23 (her decision 27 Nov) | global | ✅ | globals.css:128 |
| 6 | STANDING RULE: every light cream surface carries texture B (cards, footer, tab bar, dialogs); form fields stay plain | CL:18 (28 Nov) | global | ✅ | globals.css:149–154; BottomNav `tex-cream`; textarea `bg-white` (WhisperMock.tsx:10) |
| 7 | Ask LAMA styled L A M A, smaller, Home only, first slide (hero) only | CL:16, :17 (28 Nov) | global (1) | ✅ | Shell.tsx:119–140; globals.css:112 |
| 8 | Approved green for textured cards = #969D7D (her sage plaster image re-toned) | CL:16 (28 Nov) | 3, 5 | ✅ | globals.css:145; PAGE:100, :165 |
| 9 | Colours: main mocha #6B4E37, hover #5E4234, pop SAMA sage #8B9974, supporting #969D7D / #606A4D, terracotta #7F4726, sand #B18D6C (never text) | BS:230–231 (27 Nov) | global | ⚠️ | Tokens correct (globals.css:5–19). Old olive #5F6B4B still hard-coded: trust-strip icons PAGE:386, FoundingMembers checkbox Forms.tsx:23 |
| 10 | Arabic uses «روتين», NEVER «طقس» («خليها روتينك») | BS:53 (27 Nov) | global (old block) | ❌ | /ar shows «كل الأعمار. طقس واحد.» PAGE:372 (old "Every age" block) |
| 11 | "a dentist" is never written plain: always "a dentist + a descriptor" | BS:56 (27 Nov) | global | ⚠️ | Hero has the descriptor ✅. Old trust strip "reviewed by a dentist" PAGE:381 ✗. Section 10 approved lines ("A dentist *answers*", "ANSWERED BY A DENTIST") come from her approved script (SCRIPT:101–102, same date) [UNSURE] which wins |
| 12 | Every medical link carries a source + association language | BS:49 (26 Nov, confirmed by her) | 3, 7, 8 | ⚠️ | Sec 7 has its source line (PAGE:241) ✅. Sec 8 ("can be linked to", PAGE:266) and sec 3 (PAGE:102) show no source. [UNSURE] whether the approved script waived a visible source there |
| 13 | No exclamation marks; one italic key word per headline | docs/voice-founder-rules-26nov.md:56, :60 (26 Nov); SCRIPT:47 | global | ✅ | Every new headline has one `<em>`; no "!" on Home |
| 14 | Motion: text fade-up (68 px, 1.25 s, once, 150 ms stagger), curtain wipe on Home, nothing bounces/zooms, reduced motion respected | G03:101 (approved); BUILD:101 | global | ✅ | Reveal.tsx:10–25; globals.css:92–94, :139–143 |
| 15 | No new drawing or icon goes in without her draft yes | CL:24 (28 Nov) | global | ✅ | Lips drawing removed (sec 8); sec 9 no drawing |
| 16 | Light pages + ONE dark section per page | G03:82 [O]; BS:253 | global | ✅ | Only the old evidence block is dark (PAGE:344) |
| 17 | Arabic Home NOT approved: no Arabic written; placeholder "Arabic copy pending approval" | CL:10 (27 Nov); BUILD:97 | global | ⚠️ | Sections 1–10 ✅. The 4 old bottom blocks still show older, unapproved Arabic (PAGE:347–389, Forms.tsx:13–26) |
| 18 | Instead of "Prototype · content under medical review": a Doctor Saliva-style educational note on medical pages + footer | ADD:42 (27 Nov); MAP2:70 (her choice 27 Nov) | footer | ✅ | Shell.tsx:106 + i18n.ts:24–26. Header banner "Prototype · draft content · not for public use" (i18n.ts:28–30) is a different text [UNSURE] if she wants it |
| 19 | Trust pages come back "in their places": Who writes and reviews · Medical review · Sources & updates | MAP2:69, :104 (27 Nov later); S1:175 | footer | ❌ | Footer list Shell.tsx:92–98 has none of them; no such pages in src/content/pages.ts |
| 20 | Search comes back in its place (top) | MAP2:66, :104 (27 Nov later); S1:127 | nav | ❌ | No search in Shell.tsx |
| 21 | About comes back in its place | MAP2:67, :104 (27 Nov later) | footer | ✅ | Shell.tsx:93 (+ header menu Shell.tsx:29) |
| 22 | Explain the name once: Orarito = oral + ritual (Home or About) | ADD:13 + ADD:39 "Extras 1–9: YES" (27 Nov); MAP2:68 | Home or About | ❌ | Not on Home, not on About (pages.ts:7–14) |
| 23 | Trust = "Written and reviewed by a dentist" + "Medically reviewed · Updated [date]" (no founder face) | BS:45 (26 Nov) | global | ⚠️ | Old trust strip PAGE:381 says "Every piece reviewed by a dentist, with sources and dates." Her two phrases not used |
| 24 | "Oral care boutique" is the tab name only: not in the hero, not in the name line, not in the footer | docs/05-content/creative-director-v1-27nov.md:362 (her correction, confirmed "Yes", 27 Nov) | global | ✅ | Not in hero or footer |
| 25 | Rejected as hero: five-steps line, "Cleanse. Balance. Hydrate. Protect.", riddle heroes | BS:46–47 (25–26 Nov); docs/REFERENCES-SYNTHESIS.md:8–9 | 1 | ✅ | None on Home |
| 26 | "Longevity starts at your bathroom sink": only as a reworded caption on the routine-steps image | BS:59 (27 Nov) | global | ✅ | Not used on Home |
| 27 | Longevity: never "adds years", never «طول العمر» | BS:114; BS:62 | 7 | ✅ | "Not more years. More years *smiling*." |
| 28 | ↩️ Pill buttons | BS:252; BUILD:100 (27 Nov) | global | ↩️ | Replaced by the rectangular SAMA button, CL:16, :20 (28 Nov); globals.css:115, :156 |
| 29 | Sticky top: "Bottom bar…, nothing else fixed on top" | S1:121 (26 Nov, v1) | nav | ⚠️ | Header is `sticky top-0` (Shell.tsx:36). [UNSURE] whether v1 still binds after v2 |
| **SECTION 1 · HERO** ||||||
| 30 | Hero = SAMA style (NOT Mouth Loob): full photo, centred serif headline, one-line promise, one button | MAP2:9 (her correction 27 Nov «الهيرو يبقى عامل زي سما») | 1 | ✅ | PAGE:26–54 |
| 31 | SECTION 1 APPROVED: headline + ONE serif line (first sentence of the promise) + rectangular button; SAMA proportions (mobile ~40%, desktop ~76%) | CL:16 (28 Nov) | 1 | ✅ | PAGE:26 (h-[480px] / 76vh), :40–45; globals.css:115–126 |
| 32 | Headline "The new beauty ritual is happening in your *mouth*." | SCRIPT:56 (approved 27 Nov) | 1 | ✅ | PAGE:36 |
| 33 | Promise "Oral skincare, guided by a dentist who sees your smile as the heart of your longevity." ("as the heart", her fix) | SCRIPT:57; AUDIT:32 (27 Nov) | 1 | ✅ | PAGE:41 |
| 34 | Button "Start tonight's step" | SCRIPT:59 (27 Nov) | 1 | ✅ | PAGE:45 → /ritual (target never decided, [UNSURE]) |
| 35 | Hero has NO video ("never change the hero"); still = her HQ room image hero-room-hq.jpg | CL:18 (28 Nov) | 1 | ✅ | PAGE:30 (no `video` prop); images.ts:14 |
| 36 | ↩️ Video on desktop / still on mobile | CL:16; MAP2:9; BUILD:103 | 1 | ↩️ | Superseded by CL:18 (28 Nov, no hero video) |
| 37 | ↩️ Tiny caps "ORAL SKINCARE · LONGEVITY" | SCRIPT:55 (27 Nov) | 1 | ↩️ | Superseded by CL:16 (28 Nov: headline + one line + button). Code note PAGE:28 says it is engraved in the photo |
| 38 | "THE AESTHETIC AND WELLNESS DUO" (her line, brand signature): PARKED for a later section (her choice) | RAW:2; SCRIPT:58 (27 Nov); CL:16 (28 Nov) | unassigned (11–14?) | 🕓 | No section named for it yet. At risk of being lost |
| 39 | "One step tonight. Years of it to come.": PARKED for a later section (her choice) | SCRIPT:57; AUDIT:34; CL:16 (28 Nov) | unassigned (11–14?) | 🕓 | No section named for it yet. At risk of being lost |
| 40 | ↩️ Two hero doors "find my routine" · "I have a problem" | MAP2:10 (27 Nov); S1:132 | 1 | ↩️ | Superseded by ONE button (SCRIPT:59, CL:16). [UNSURE] whether they should reappear lower on the page |
| **SECTION 2 · SEEN + SENSATION MAP** ||||||
| 41 | SECTION 2 APPROVED. Headline "…your sleep, your steps and your skincare routine. Your mouth keeps a *record* too." ("your cycle" → "your skincare routine", her change) | CL:17; SCRIPT:62 (28 Nov) | 2 | ✅ | PAGE:62 |
| 42 | Line "Tap what you notice today. We'll tell you what it may mean, and what to do tonight." | SCRIPT:63 | 2 | ✅ | PAGE:67 |
| 43 | Sensation map incl. metallic taste (her idea, her yes); 7 chips, "Fresh" → "Feels fresh" (her change) | ADD:30–35, :39 (27 Nov "Sensation map: YES"); MAP2:20; SCRIPT:64 (28 Nov) | 2 | ✅ | SensationMap.tsx:20–23 |
| 44 | Icons (her picks): drop · drop + lightning · spoon + sparkle · wilted leaf · tooth + lightning · breath lines · sprout + sparkle; terracotta icons, sand borders | CL:17 (28 Nov) | 2 | ✅ | SensationMap.tsx:12–18; globals.css:130–138 |
| 45 | Chip result text ("may mean / tonight") needed, via orarito-evidence-writer + her clinical review | CL:17, :23 (28 Nov) | 2 | ⚠️ | Chips toggle but show nothing, while the line promises an answer. Draft: docs/content/medical/sensation-map-7-chips-draft-28nov.md |
| 46 | ↩️ "What's bothering you?" concern chips block | MAP2:12 (27 Nov) | 2 | ↩️ | Replaced by the sensation map; BUILD:114 removes the concern chips. [UNSURE] her explicit yes on the removal |
| **SECTION 3 · THE JOLT** ||||||
| 47 | SECTION 3 APPROVED: shadow-wall banner (her upscaled image, floor cut) + SAMA curtain wipe on desktop, normal scroll on phones | CL:18 (28 Nov) | 3 | ✅ | PAGE:81; globals.css:141–143; images.ts:15 |
| 48 | Overlapping sage card #969D7D with her plaster image | CL:17, :18 (28 Nov) | 3 | ✅ | PAGE:98–106 |
| 49 | Copy: "Pink in the sink is common. It isn't *normal.*" + line (audit fix 3) + GUM CARE, CORRECTED | SCRIPT:67–69; AUDIT:36 | 3 | ✅ | PAGE:89, :102, :104 |
| **THE FILM** ||||||
| 50 | ONE video on the site = campaign film, lines-free base, NO pop-up text, NO music, intro shortened (room ~1.4 s), end card cut, 17.5 s; shown the SAMA way (silent autoplay loop, no controls); never the hero | CL:13, :18 (28 Nov) | film | ✅ | PAGE:331–341; FilmLoop.tsx; public/video/orarito-ad-1080p-silent.mp4 |
| 51 | The film sits in its own block AFTER SECTION 3 | CL:18 (28 Nov) | film | ⚠️ | Built after section 10 (PAGE:328). It was placed after sec 3 (commit 2706299) and drifted down as sections 4–10 were inserted above it. CL:24 "dont touch the film" [UNSURE] whether that covers its position. Stale code comment PAGE:330 says the film has burned-in lines and a "Coming soon" end card (contradicts CL:13) |
| 52 | Old `orarito-ad-1080p.mp4` (lines burned in) and `hero-loop.mp4` REMOVED | CL:13 (28 Nov) | film | ✅ | public/video holds only the silent film + posters (old `orarito-ad-poster.jpg` still there, unused) |
| **SECTION 4 · TONIGHT'S STEP** ||||||
| 53 | SECTION 4 APPROVED: SAMA photo + text column; rectangular "Show me how" → /show-me-how/between-the-teeth | CL:20 (28 Nov) | 4 | ✅ | PAGE:113–140 |
| 54 | Image = a woman brushing at the mirror (her correction), not the floss image | CL:20; PAGE:112 (28 Nov) | 4 | ✅ | img.mirror |
| 55 | ↩️ Floss image (BUILD) · floss inset (approved, then REMOVED by her: "too busy") | BUILD:104; CL:20 | 4 | ↩️ | Superseded by 54 |
| 56 | Copy "Brushed your teeth? *Not quite.*" + "can't fully reach" (audit fix 4) + "Show me how" | SCRIPT:72–74; AUDIT:37 | 4 | ✅ | PAGE:124, :129, :133 |
| 57 | REPLACE `mirror-morning-01.jpg` (reflection wrong, pen grip, 600×800); new image from her (Flow); offer the prompt | CL:26 (her order 28 Nov: bring it up at the END of the Home build) | 4 | ⚠️ | Deliberately deferred by her order; old image still live |
| **SECTION 5 · THE CONTRAST** ||||||
| 58 | SECTION 5 APPROVED: cream "A usual routine" vs sage "The Orarito Ritual", VS. badge (2 rings 1.75×, 3.2 s, 1.1 s lag), goal-bar sheen (12°, 9 s, 1.5 s delay) | CL:21 (28 Nov); MAP2:14 (her yes) | 5 | ✅ | PAGE:145–178; globals.css:164–185 |
| 59 | Copy "Same brush. A very different *routine.*" + table lines | SCRIPT:77–78 | 5 | ✅ | PAGE:150–170 |
| **SECTION 6 · WORTH** ||||||
| 60 | SECTION 6 APPROVED: text left + vanity tray photo right, no button | CL:22 (28 Nov) | 6 | ✅ | PAGE:182–204 |
| 61 | "Time for yourself" (her line): "Oral care was never a chore. It's *time for yourself.*" + "Two minutes, every night, that are only yours." | RAW:4; SCRIPT:81–82 | 6 | ✅ | PAGE:188, :192 |
| 62 | Luxury non-dental brands allowed in still lifes (the tray keeps its candle) | BS:66 (27 Nov) | 6 | ✅ | images.ts:17 |
| **SECTION 7 · LONGEVITY** ||||||
| 63 | SECTION 7 APPROVED: stone-sink curtain banner showing toothpaste + brush; card overlaps only 36/60 px ("never cover the photo idea") | CL:23 (28 Nov) | 7 | ✅ | PAGE:210, :231 |
| 64 | Copy: headline, subtitle 30 → 70 (moved down at her request), gum-health line, her Alzheimer's line, LONGEVITY STARTS TONIGHT, source line | SCRIPT:85–89 (27 Nov); CL:23 | 7 | ✅ | PAGE:218–241 |
| **SECTION 8 · THE MOUTH SPEAKS FIRST** ||||||
| 65 | SECTION 8 APPROVED: her image lips-metal-brush (2000 px), photo left + text; lips drawing REMOVED | CL:24 (28 Nov) | 8 | ✅ | PAGE:250–274; images.ts:19 |
| 66 | Copy "Sometimes the mouth is the first place a *change* shows." + line | SCRIPT:92–93 | 8 | ✅ | PAGE:261, :266 |
| **SECTION 9 · PROTOCOL** ||||||
| 67 | SECTION 9 APPROVED: tiny caps + title + 3 numbered beats, no drawing | CL:25 (28 Nov) | 9 | ✅ | PAGE:278–301 |
| 68 | Her own protocol named after the project ("this is what we follow"): "The Orarito Ritual *Protocol.*", WHAT WE FOLLOW, EVERY DAY, 3 beats | RAW:5 (27 Nov); SCRIPT:96–98 | 9 | ✅ | PAGE:281–288 |
| **SECTION 10 · WHISPER IT** ||||||
| 69 | Section NAME «اهمسي بسؤالكِ» / **Whisper It** = HER CHOICE | ADD:55 (27 Nov); MAP2:59 ("HER PICK"); SCRIPT:100 (section title) | 10 | ❌ | Name is only in a code comment (PAGE:303). Visible: tiny caps + headline + form, no name |
| 70 | Headline "The questions we never ask out loud. A dentist *answers* them here." + NO NAME · NO LOGIN · ANSWERED BY A DENTIST + button "Ask without your name" | SCRIPT:101–103 (27 Nov) | 10 | ✅ | PAGE:309–315; WhisperMock.tsx:11 |
| 71 | Mock form only, no backend | BUILD:113 | 10 | ✅ | WhisperMock.tsx:3. Privacy line is true only if the real form stores no IP/email (ADD:28) |
| 72 | Image: her hijabi close-up; hijabi photos are placed by the team | BS:64 (27 Nov); BUILD:107 | 10 | ✅ | PAGE:322. images.ts:22 note still says "placement waits her yes" (stale) |
| **SECTIONS 11–14 (not built yet)** ||||||
| 73 | 11 · Oral care boutique teaser: lockup LONGEVITY (curved) · Orarito · ORAL CARE BOUTIQUE (her SÓL idea) + "Not every product suits every woman…" | SCRIPT:106–107; ADD:57 (27 Nov) | 11 | 🕓 | Lockup only a mock (docs/proposals/boutique-lockup-longevity-27nov.png) |
| 74 | 12 · Every age: "For you. For her. For *us.*" (her message) + "Guided by a dentist who cares how your smile ages." (her liked line C) | RAW:6; SCRIPT:110–111 | 12 | 🕓 | Old "Every age. One ritual." block still at PAGE:367–376 (with an eating line and «طقس» on /ar) |
| 75 | Group photo "Every age. One ritual." on Home + About | BS:261; CL:80; MAP2:16 | 12 | ⚠️ | Present only in the old bottom block; section 12 (BUILD:109) plans the engraved-wall image instead. Decide when building 12 |
| 76 | 13 · "My storyline" = eyebrow label above the who-I-am section (her line); title in her own words; story; placeholder frame for her real photo + signature (no AI face) | RAW:3; SCRIPT:113–116; BUILD:110 | 13 | 🕓 | Supersedes BS:45 "no founder as face" (her newer decision, RAW:3) |
| 77 | "My storyline" sits NEAR THE END: after Every age, before membership / newsletter / closing line | RAW:16 (her correction 27 Nov) | 13 | 🕓 | Order to respect when 11–14 are built |
| 78 | 14 · Closing: "One small step tonight. A vision we complete *together.*" + BUILT FOR THE LONG RUN | SCRIPT:118–120 | 14 | 🕓 | |
| **APPROVED HOME ELEMENTS THAT ARE NOT IN THE 14-SECTION SCRIPT** ||||||
| 79 | Signature rituals cards (SAMA "Signature Services" carousel: the whole system at a glance) | MAP2:13 "✅ (her yes)"; ADD:9 + ADD:39 "Extras 1–9: YES" (27 Nov); docs/stage-07-sama-visual-reverse-engineering-27nov.md:37 | unassigned | ❌ | Not built; no slot in the 14 sections |
| 80 | ONE action repeated 3×: "Start tonight's step" in the hero, mid-page, and a slim sticky bar on mobile | MAP2:19 "✅ (her yes)"; ADD:11, :39 (27 Nov) | global | ❌ | Hero only (PAGE:45). No mid-page repeat, no sticky bar |
| 81 | Founding Members shown as a MEMBERSHIP: what's inside (Lama, Ask a dentist, the kit, early access), no price, no date | MAP2:17 "✅ (her yes)"; ADD:7, :39 (27 Nov) | old block (after 13) | ⚠️ | Built (PAGE:392–394, Forms.tsx:7–31) as a plain opt-in: "what's inside" missing; pill button + old olive accent |
| 82 | Newsletter with a signature name, a SEPARATE opt-in from Founding Members | MAP2:18 "✅ (her yes)"; ADD:17, :39; BS:322 | unassigned (after 13) | ❌ | No newsletter on Home. Name: stage 05 |
| 83 | The one dark section = a window to 3 questions on conditions / life situations (she picks the 3; pregnancy = new article), rewritten "more twisted", SAMA + Doctor Saliva way | MAP2:15 (her OK 26 Nov); docs/proposals/mimo-parked-proposals-26nov.md:100–103; S1:137 | unassigned | ⚠️ | Old block with old wording and the old 3 (GLP-1, diabetes, microbiome) at PAGE:343–365; not in the 14 sections |
| 84 | FAQ of real objections (Home or About) | MAP2:93 "YES" (27 Nov); ADD:15 ("after demo") | Home or About | 🕓 | Later (after the demo); place not decided [UNSURE] |
| 85 | "Keep reading": max 3 links at the end of every page | ADD:16 + ADD:39 "Extras 1–9: YES" (27 Nov) | end of Home | ❌ | Not on Home. [UNSURE] whether "every page" includes Home |

## Pending (never decided)
- Arabic Home copy: her ChatGPT reply pending (CL:10); every Arabic signature name, tab 3 and tab 4 Arabic labels (i18n.ts:14–15; G03:61).
- Section 10 itself: built "for review" (commit bdec347); no "SECTION 10 APPROVED" line in CL. Field label "Your question" and the missing success text (WhisperMock.tsx:4).
- Whisper It beyond the Home block: its own page in Oral Lab, the answer library, link from symptom pages (ADD:23–25, proposal; MAP2:59 places it in tab 4).
- Sensation-map chip result texts (draft for her clinical review, docs/content/medical/sensation-map-7-chips-draft-28nov.md).
- Where "THE AESTHETIC AND WELLNESS DUO" and "One step tonight. Years of it to come." go (parked, CL:16).
- Film position on the page (code comment PAGE:330 "her call" vs CL:18 "after section 3").
- Naming family: "The Oral Ritual" (tab) vs "The Orarito Ritual" (contrast) vs "The Orarito Ritual Protocol" (AUDIT:38, "her call").
- 10-second check-in in the hero (MAP2:21 ❓; MAP2:78 view: the sensation map can be it).
- Which 3 questions in the dark section, and its new wording (mimo-parked:102).
- Newsletter name (ADD:17, stage 05). Treatment comparison scope (MAP2:90).
- Section 11 image (BUILD:108 pouch vs her boutique-wall image "ask", CL:18); section 12 image (BUILD:109 engraved wall vs group photo).
- "My storyline" Arabic eyebrow «حكايتي» and her signature for it (creative-director-v1:209; stage-07:68).
- Stage-07 E proposals: calm ticker of moments, two-friends photo, microbiome Oral Lab banner (stage-07:64–72).
- Section 4 replacement image prompt (CL:26).
- SAMA main-button pulse ring + shine (globals.css:96–103 exists as `.btn-sama`, not used by the approved rectangular hero button).
- Business page / investor one-pager: PARKED for later (BS:55).
- "Our vision" block; kasra in the promise line (BS §12 items 7, 20).

## Top missing items (❌ and ⚠️, sections 1–10 + global), ranked
1. #69 Section 10 name «اهمسي بسؤالكِ» / Whisper It (HER CHOICE) not shown on the page.
2. #80 ONE action repeated 3× ("Start tonight's step") + sticky bar on mobile: only in the hero.
3. #79 Signature rituals cards (her yes): not built, no slot in the 14 sections.
4. #51 Film block decided "after section 3"; now sits after section 10 (drifted).
5. #45 Sensation map promises "what it may mean, what to do tonight": chips show nothing yet.
6. #10 «طقس» still on /ar ("كل الأعمار. طقس واحد.") against her «روتين» rule.
7. #19 Trust pages (Who writes and reviews · Medical review · Sources & updates) missing from the footer.
8. #20 Search missing.
9. #22 "Orarito = oral + ritual" one-line name explanation missing (Home or About).
10. #82 Newsletter (separate, signature name) missing from Home.
11. #81 Founding Members without "what's inside" (membership idea).
12. #83 Dark evidence section: old wording and old 3 topics, no slot in the 14 sections.
13. #23 / #11 Trust wording and plain "a dentist" in the old trust strip.
14. #12 Sources not shown for the medical links in sections 3 and 8 [UNSURE].
15. #17 Old bottom blocks still show unapproved Arabic.
16. #9 Old olive #5F6B4B hard-coded (trust strip icons, FoundingMembers checkbox).
17. #85 "Keep reading" (max 3 links) at the end of Home [UNSURE if Home].
18. #57 Section 4 image replacement (deferred by her order to the end of the Home build).
19. #29 Sticky header vs S1 "nothing else fixed on top" [UNSURE].
