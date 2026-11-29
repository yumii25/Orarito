# Home · SAMA transitions BETWEEN sections · gap + plan · 29 Nov 2026
PROPOSAL. Nothing is built. Waits her yes, block by block.
Owner: visual identity director. Sources: `docs/research/sama/SAMA-motion-instructions.md` (measured), `SAMA-full-analysis.md` §4/§6, `docs/research/desktop-comparison/evidence/shots/sama-home-1440-full.jpg` + `text/sama-home-1440.json` (colours), `docs/06-design/motion-plan-29nov.md`, code: `src/app/[locale]/page.tsx`, `src/app/globals.css`, `public/js/sama.js`.

**Her words:** "the motions between the page and the transitions are very many, you made none of them."

**What I found, in one line:** the motion INSIDE our blocks is now SAMA (fade-up, the 10 motion-plan items, all in code). The motion BETWEEN blocks is not. SAMA's main between-block move is the photo curtain (a still photo, the page slides over it, a card slides onto its bottom, a khaki strip bridges to the next photo). SAMA does this 6 times, top to bottom. We do it 3 times, all in the top third, then never again across 14 boundaries.

---

## 1 · SAMA inventory: every between-section and scroll motion, in page order (desktop 1440)
"Measured" = from code or timed readings in the research files. "Seen" = screenshots only. Anything else = not measured.

| # | Where on SAMA | Transition / motion | Values | Status |
|---|---|---|---|---|
| 1 | Header (whole page) | Fixed at the top, no change on scroll | none | seen |
| 2 | Hero | Silent background video, cuts every 2–3 s, words still on top; phones = still photo | overlay `rgb(42,35,27)` 40%; cuts likely hard (not 100% proven) | measured / seen |
| 3 | Hero → Signature Services | Plain edge onto the cream page `#FEFCF4` | gap not measured | seen |
| 4 | Signature Services | 4-card carousel drifts left | 73 px/s linear, rewind ~5 s, pause on hover/touch, dots | measured |
| 5 | Signature → **Our Philosophy** | **Curtain wipe #1**: fixed-background photo, the page scrolls over it | `background-attachment: fixed`, cover, ~727 px, black 20–25% overlay; text scrolls up over the still photo | measured |
| 6 | Philosophy → **Cosmetic Dentistry** | "The white edge pulls up and the Cosmetic photo is revealed" = **curtain wipe #2** | edge height not measured | seen (scroll 1300–3400 px) |
| 7 | Cosmetic banner → its card | **Rounded sage card slides up and overlaps the bottom of the photo**, half over the photo, half over the white | sage `#969D7D` marbled; overlap px not measured; card arrives with fade-up 68 px / 1.25 s; accordions inside 0.4–0.5 s | seen + measured (accordion) |
| 8 | Card → white gap → **khaki strip** | Full-width khaki band, one centred italic press quote (Bustle) | khaki `#D2CEAB`; Cormorant italic; strip itself: no motion seen; gap not measured | seen |
| 9 | Strip → **General Dentistry** | **Curtain wipe #3** + sage card + khaki strip (Marie Claire) | same values as 5–8 | seen |
| 10 | → **Surgical Dentistry** | **Curtain wipe #4** + sage card + khaki strip (Who What Wear) | same | seen |
| 11 | → **Aesthetics & Wellness** | **Curtain wipe #5** + card (this one is cream, not sage) | same | seen |
| 12 | → Comparison "Normal visit VS. Gateway" | Hard edge to cream; inside: VS. rings + goal-bar sheen | rings to 1.75×, 3.2 s, 2nd ring 1.1 s late; sheen 12°, every 9 s after 1.5 s | measured |
| 13 | → Invisalign | Full-width photo, text column on its empty left side | fixed or not: not measured | seen |
| 14 | → Welcome to SAMA | Text left, founder video right, logos under | not measured | seen |
| 15 | → Meet Dr. Jaskaren | Full-width photo + stone `#F1EFE4` text card | fixed or not: not measured | seen |
| 16 | → The SAMA Experience | One-slide carousel; looks full width in the 1440 screenshot | 2 s hold + 0.5 s slide, loops, pauses, arrows + dots; width/height not measured | measured (timing) / seen (width) |
| 17 | → As Seen In | Khaki band; tablet GIF swaps covers | ~3–4 s per cover (inside the GIF) | seen |
| 18 | → What our clients say | **Curtain wipe #6**: review cards sit STILL on a fixed-background photo; only the heading fades up | 0 of 60 cards animated | measured |
| 19 | → Let's stay in touch → Instagram → footer | Photo left, form right; floating bottom pill always visible, no motion | none | seen |
| all | Every block | fadeInUp 68 px, 1.25 s ease, once; plain fadeIn on ~5 elements; stagger 150 ms, some headings 500 ms; nothing bounces, zooms or slides from the side | | measured |
| phones | Whole page | Curtain likely OFF (normal scroll); hero video off | | seen (recordings) |

**SAMA's between-block grammar, counted:** 6 fixed-photo curtains · 5 cards sliding onto a photo's bottom · 4 khaki bands (3 quote strips + As Seen In) · the colour changes block to block, never the same colour twice in a row.

---

## 2 · Our Home, boundary by boundary: now vs SAMA
Colours: cream `#FEFCF4` + paper B · linen `#F1EFE4` · khaki `#D2CEAB` · `c-sage` marbled `#969D7D` · mocha `surface-dark tex-dark` · blush `#F0E6DB` · terra `moment-terra`.

| # | Boundary | Now (code) | SAMA at this kind of boundary | Gap |
|---|---|---|---|---|
| 1 | Hero → Rituals | Hero (video on desktop) → cream, plain edge | #3 same | none |
| 2 | Rituals → Philosophy | cream → fixed-photo curtain (boutique wall), overlay .52 | #5 same | none (our overlay is heavier than 20–25%, kept for the sign) |
| 3 | Philosophy → Longevity | photo curtain → photo curtain, touching | #6: a white edge between the two photos | small: no cream edge; still reads as a wipe. Keep. |
| 4 | Longevity → Name | linen card overlaps the banner by 36 / 60 px (her order) → cream name block | #7 then #8: card → white gap → **khaki strip** → next photo | **the khaki bridge is missing**; the name block sits on plain cream |
| 5 | Name → Pink in the sink | cream → photo curtain (shadow wall) | #8 → #9: khaki strip → curtain | same gap as 4 |
| 6 | Pink → Seen | terra card overlaps 130 px → cream chips | #7 → #8 | none (Home colours approved) |
| 7 | Seen → 1 billion | cream → mocha, hard edge | hard colour change (#12/#13) | none |
| 8 | 1B → Tonight's step | mocha → linen band, touching | hard colour change | none |
| 9 | Tonight's step → Contrast | linen band, 112 px cream gap, sage band | colour changes, clear edges | small: linen next to cream = two near colours, the band's lower edge disappears |
| 10 | Contrast → Quiz link | sage band → link on cream (pulled up 40 px) | – | none |
| 11 | Quiz → Worth | cream → khaki band | – | none |
| 12 | Worth → Quote strip | khaki band, 112 px cream, khaki strip | #8: a khaki strip never follows khaki | **khaki · cream · khaki stutter** |
| 13 | Quote → The mouth speaks first | khaki strip → cream 2-column (photo panel + text) | #8 → #9: the strip is ALWAYS followed by a photo curtain | **no curtain after the strip** (the strip bridges to nothing) |
| 14 | Mouth speaks → Protocol | cream → mocha band | card on photo, then a colour change | **no card-on-photo** from here to the end of the page |
| 15 | Protocol → Film | mocha → cream; film opens like a frame (clip 10% → 0) | (SAMA has no film block) | none |
| 16 | Film → Boutique | cream → `c-sage` band, lockup card + pouch panel side by side | #9–#11: curtain + card | **no curtain**; ground colour = her pick |
| 17 | Boutique → Experience | band → cream; carousel inset (max 1152 px, rounded panel) | #16: carousel looks full width | **inset, not edge to edge** |
| 18 | Experience → Storyline | cream → khaki band, room photo + linen card side by side | #15: photo + stone card | small; ground colour = her pick. Note: the same room photo is slide 1 of the Experience, just above (already approved repeat? ask) |
| 19 | Storyline → Every age | khaki → cream, title then group photo panel | – | none |
| 20 | Every age → Whisper It | cream → blush band (form left, photo right) | #19: photo + form | small: cream and blush are close colours; the edge is soft |

**Count after Pink in the sink (boundaries 6–20):** 0 curtains, 0 cards on a photo, 1 khaki strip that leads nowhere. That is what she sees on desktop: the page "stops moving" halfway.

---

## 3 · Proposal, boundary by boundary
Only her approved photos, words and palette. No new words. Text never sits on a face or on the idea of a photo. Phones: curtain = normal-scroll photo (as SAMA, as our current `.curtain`), cards still overlap, strips unchanged. Reduced motion: fixed backgrounds become normal scroll (already in CSS).

| # | Boundary | SAMA transition to use | Desktop | Phone |
|---|---|---|---|---|
| 1 | Hero → Rituals | keep (#3) | as now | as now |
| 2 | Rituals → Philosophy | keep curtain #1 | as now | as now (whole photo, dark ground) |
| 3 | Philosophy → Longevity | keep curtain #2 | as now | as now |
| 4–5 | Longevity → **Name** → Pink | **Khaki bridge (#8)**: the name block becomes a full-width `bg-khaki` `#D2CEAB` strip, same two lines, same type; terracotta key word "now" stays (terracotta on khaki = her rule) | banner + linen card → cream gap → khaki name strip → Pink curtain. Exactly SAMA's trio. | full-width strip, same |
| 6 | Pink → Seen | keep | as now | as now |
| 7 | Seen → 1B | keep (hard colour change) | as now | as now |
| 8 | 1B → Tonight's step | keep | as now | as now |
| 9 | Tonight's step → Contrast | colour edge (SAMA changes colour at a clean edge) | remove the 112 px cream gap: linen meets sage directly | remove the 80 px gap |
| 10–11 | Contrast → Quiz → Worth | keep | as now | as now |
| 12 | Worth → Quote | never khaki next to khaki (#8) | **Worth surface khaki → `bg-linen` `#F1EFE4`** (needs her yes: Worth was approved on khaki). The quote strip is then the only khaki here. | same |
| 13–14 | Quote → **The mouth speaks first** → Protocol | **Curtain + card (#8 → #9 → #7)**: her lips + metal brush photo (`lips-metal-brush.jpg`, 2000 px) becomes a full-width fixed-background banner, 727 px, NO text on the photo (it is a face: no overlay needed). Her approved title + line move into a `c-sage` card (marbled `#969D7D`, cream text, key word "change" in blush) that slides up and overlaps the banner's bottom by 60 px (the chin, never the lips). Then Protocol (mocha). | khaki strip → lips curtain → sage card → Protocol | normal-scroll photo, 460 px, crop `50% 55%` (lips centred); card overlaps 36 px |
| 15 | Protocol → Film | keep (frame opens) | as now | as now |
| 16 | Film → **Boutique** | **Curtain + card (#9 → #7)**: her pouch photo (`pouch-orarito.jpg`, 2000 px, not used anywhere else) becomes a fixed-background banner, 727 px, no text on it. The approved mocha lockup card (LONGEVITY · Orarito · ORAL CARE BOUTIQUE + the approved line) slides up and overlaps the bottom by 60 px (the pouch's lower edge, never the tools inside). Ground under the card: **her pick**. | film → pouch curtain → mocha lockup card | normal-scroll photo, 460 px, crop `45% 50%`; card overlaps 36 px |
| 17 | Boutique → **Experience** | **Full-width carousel (#16)** | the slider runs edge to edge (no side margins, no rounded corners), 560 px tall, arrows at the screen edges, dots under; timing unchanged (2 s + 0.5 s) | already almost full width; drop the 16 px side margin |
| 18 | Experience → Storyline | keep the SAMA "Meet the doctor" pair (photo + text card, #15) | as now; ground colour: **her pick** | as now |
| 19 | Storyline → Every age | keep | as now | as now |
| 20 | Every age → Whisper It | keep (SAMA ends on photo + form) | as now; cream → blush edge is soft: her call whether that is fine | as now |

**After this:** 5 photo curtains (Philosophy, Longevity, Pink, Lips, Pouch), spread over the whole page like SAMA's 6 · 4 cards sliding onto a photo · 2 khaki bridges each leading into a curtain · a full-width Experience. All with photos and words she already approved.

**One honest note (said once):** on a fixed-background photo the card passes over different parts of the photo as she scrolls; that passing is the SAMA move itself. At rest the card sits on the chin / the pouch's edge, never on the lips or the tools. I will check it at 1440×900 and 1280×800 before she sees it.

---

## 4 · Top 5 changes, biggest visible difference on desktop first
1. **The mouth speaks first → lips curtain + sage card, bridged by the khaki quote strip.** Brings SAMA's signature move into the empty second half, and makes the quote strip do its SAMA job (lead into a photo).
2. **Boutique → pouch curtain + the mocha lockup card sliding onto it.** A second curtain low on the page; the boutique gets its "shop window" moment. Ground colour: her pick.
3. **Name block → khaki bridge strip** between the Longevity and Pink curtains. Turns two loose banners into SAMA's exact banner · card · strip · banner rhythm. Words unchanged.
4. **Experience carousel edge to edge.** SAMA's slider fills the screen; ours sits in a box. Same timing, same slides.
5. **Worth off khaki (→ linen `#F1EFE4`)** so the khaki quote strip is never next to another khaki block. Needs her yes (Worth was approved on khaki).

Small, low-risk extra: boundary 9, drop the cream gap so linen meets sage cleanly.

---

## 5 · Waiting on her / checks before any build
- Yes / no for each of the 5 changes (layout changes to approved sections 4–5, 6, 8, 11 and the Experience).
- Boutique and Storyline ground colours: her pick.
- Room photo appears in Experience slide 1 and Storyline one block apart: is this repeat approved?
- Code passes a desktop video (`/video/hero-montage.mp4`) to the hero, while CLAUDE.md (28 Nov) says "the hero has NO video". I did not touch it; which one is current?
- Lips and pouch files are 2000 px wide: fine for a 1440 banner; a 2K+ master is better for large screens.
