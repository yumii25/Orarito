# Launch ad · visual direction for every scene · 2 Dec 2026

Owner: visual director. Status: PROPOSAL. Nothing built, no credits spent. Waits her yes.
Inputs: reel-app-motion-1dec.md (newest decisions win), launch-ad-director-audit-2dec.md (beat plan; her later corrections win: MAIN CHARACTER = the film's mirror woman), refused moodboards draft2-v2 + director-plan, site-screens p01–p30 / t01–t12, her-photos-2dec, beat5-quiz-draft6, src/app/[locale]/**, src/content/images.ts, ritual-guides.json.

**My verdict on draft 2 v2.** Scene 3 and scene 6 failed because they show the site as a website: grey page screenshots, a cream header, a tab bar, and body text at 6 px. A Vogue ad never shows the page. It shows the picture and the headline. So every card in this ad is a **designed card**: one photo filling the frame, plus that section's own headline from the code, overlaid. No screenshots at all. The site's UI (header, tab bar, buttons) appears only in scene 4's phones, where it belongs.

---

## 1. Background rule (all scenes)

| Item | Rule |
|---|---|
| Surface | `her-photos-2dec/02-leaf-shadow-BACKGROUND.jpg`, scaled to 1080x1920 (it is exactly 9:16, so no crop). Leaves sit top-left. |
| Continuity | **One layer under the whole film.** It is not reloaded per scene, so it never jumps on a cut. Scenes 1–6 and the Family slide all sit on it. Only scene 7 (end card) changes, to the lounge (`public/img/hero-room-hq.jpg`, as planned). |
| Scene 5 fix | Delete the cream paper and the sage glow at the bottom of draft 6. Put the approved quiz card, its tiles, marks and side words unchanged on the leaf background. Card fill `#FEFCF4` (cream) with the site shadow `0 10px 30px rgba(42,35,27,.12)`. Text stays ink `#2A231B`, "wrong?" stays terracotta `#7F4726`. |
| Glows | **No sage or khaki glow anywhere** (they are what made scene 5 look like another film). Keep ONE warm glow: sand-light `#D4BBA4`, 25 % opacity, about 900 px wide, blurred, behind the main object of each scene (the pill, the slot card, the centre phone, the quiz card, the grid centre). Same colour and size in every scene, so the eye reads one room. |
| Text on the leaves | Headlines are ink `#2A231B`, with the key word in terracotta `#7F4726` italic (her rule). Where a headline crosses the dark leaf cluster (top-left, y 0–500), move it to y ≥ 520 or centre it to the right of x 380. |

## 2. Card template (scenes 3 and 6)

- **Shape:** 3:4. Scene 3 cards are 300x400 px; scene 6 cards are 340x453 px. Radius 24 px, site shadow as above. The photo fills the card (cover) at the focal point given per card.
- **Type A (photo darker or busy):** bottom gradient ink `#2A231B`, 0 → 60 % over the lower 50 %.
  - Caps label: Cormorant 600, 15 px, tracking .18em, cream `#FEFCF4`.
  - Headline: Cormorant 300, 28 px (scene 3) / 30 px (scene 6), leading 1.1, cream, at most 3 lines, bottom-left with 24 px inset.
  - Key word: italic blush `#F3E4DF` (the colour the site uses for "floss" on the Daily Ritual hero).
- **Type B (photo light, empty top):** no gradient. Text sits in the empty top area, 24 px inset.
  - Caps label: terracotta `#7F4726`.
  - Headline: ink `#2A231B`.
  - Key word: italic terracotta `#7F4726`.
- **Fixed rules:** no buttons, no tab bar, no body text, no logo on the cards. Headline text is copied exactly from the code, and the `*word*` marks the italic key word.

## 3. Scene 3 · four cards fanned around the phone (mirror woman, film 4.0–7.6 s)

Headline above the phone: "Your skin has a daily routine. Now your smile does *too*." This is the Ritual hub h1, approved 28 Nov. It replaces "Your daily ritual deserves to feel extraordinary.", which never had her yes; that line still appears in the film, written inside her moodboard card in scene 6.

The fan shows what the ritual gives you: the method, your own routine, the 3-week programme and the step the market wants now (the tongue). There is no floss, no plain brush shot and no profile-routine-01.

| Pos (angle) | Page | Photo (exact file) | Caps · headline (exact, from code) | Type, focal | Why it is the strongest |
|---|---|---|---|---|---|
| Left top (−12°) | `/en/daily-ritual` (hero h1, daily-ritual/page.tsx:124) | `public/img/ritual-lineup-wide.jpg` | THE DAILY RITUAL · "Your evening serum has its place. Where does your *floss* belong?" | B, focal 45 % 55 % (tube, stone cup, bottle) | Oral care staged as a skincare shelf. It is the whole promise in one still life, and the line is the skincare analogy. |
| Right top (+12°) | `/en` Home, Signature card 3 (page.tsx:78) | `public/img/smile-closeup-02.jpg` | YOUR SMILE PROFILE · "No two smiles are alike. Yours deserves a routine of its *own*." | A, focal 50 % 40 % | The most Vogue photo on the site: a golden backlit laugh with real teeth, and the most personal promise. |
| Left bottom (−6°) | `/en/rituals/tongue` (ritual-guides.json:563) | `public/img/tools-tongue-01.jpg` | 04 · THE TONGUE · "Teeth feel clean. Tongue still feels *coated*?" | A, focal 50 % 50 % | Copper and silver on linen with olive: an object as beautiful as jewellery. The tongue scraper is the trend she named (29 Nov). |
| Right bottom (+6°) | `/en` Home, Signature card 4 (page.tsx:79) → `/en/ritual` | `public/img/hero-smile-01.jpg` | THE 21-DAY SMILE RITUAL · "One step a night. Twenty-one nights later, it’s simply *you*." | A, focal 45 % 22 % | The 21-day programme is the site's main product, and this is its only photo (the 21-day page itself is text, t02). |

Motion is unchanged from draft 2: the cards slide out from behind the phone and the phone stays still.

## 4. Scene 6 · tilted grid (11.3–12.8 s) · "Written and reviewed by a *dentist*."

There are 13 section cards, plus the group card (the collapse target) and one spare. Every card appears once and nothing cycles. That also removes the `GRID[(row*4+col)%12]` repeat. Faces and objects alternate like a checkerboard, so no two faces and no two similar colours touch.

| # | Page · section | Photo (exact file) | Caps · headline (exact, from code) | Type, focal |
|---|---|---|---|---|
| G1 | Her moodboard, WHOLE | `docs/references/launch-ad/her-photos-2dec/03-moodboard-grid.jpg` (1792x2400, native 3:4, no crop) | none (her script line is inside the image) | no overlay |
| G2 | `/en/p/about` hero (p/about/page.tsx:33) | Designed card on cream `#FEFCF4`: `public/img/dr-yumna-avatar.jpg` as a 160 px circle with a 2 px sand `#B18D6C` ring, centred upper third | DENTIST-LED · EVIDENCE-INFORMED · "Your smile. Your *ritual*." | B, ink text centred under the circle |
| G3 | `/en` Experience slide 3 → `/en/health` (page.tsx:504) | `public/img/oral-lab-beakers.jpg` | THE ORAL LAB · "The science of your smile, in plain words." | A, focal 50 % 40 % (her eye through the glass) |
| G4 | `/en/health/glp1-weight-loss-and-your-mouth` (tape card) | `public/img/glp1-tape-notext.jpg` | ON A GLP-1? · "The scale is not the only thing that changes. Your *mouth* can, too." | B, text top-left in the empty linen, focal 60 % 50 % |
| G5 | `/en/health` Chapter 3 (health/page.tsx:259) | `public/img/glp1-water-01.jpg` (the photo the page shows today) | CHAPTER 3 · "That sharp little *wince* at the first cold sip." | A, focal 50 % 35 % |
| G6 | `/en/health` memory (health/page.tsx:181) | `public/img/longevity-60s-01.jpg` | "Science is still writing this one: *memory*." | A, focal 50 % 35 % |
| G7 | `/en/guide/hyaluronic-acid` (h1, page.tsx:21) | `public/img/tools-mouthwash-01.jpg` | FEATURED EXPLAINER · "Hyaluronic acid in your mouth: what it can and can't do" (key word in the card: *can't*) | B, text top in the peach wall, focal 50 % 65 % |
| G8 | `/en` Whisper It (page.tsx:597–601) | `public/img/hijabi-closeup-01.jpg` | WHISPER IT · "The questions we never ask out loud. A dentist *answers* them here." | A, focal 62 % 35 % |
| G9 | `/en` section 8 (page.tsx:391) | `public/img/lips-metal-brush.jpg` (2000x1116; crop 3:4 at x 690–1527, full height) | "Sometimes the mouth is the first place a *change* shows." | A |
| G10 | `/en/rituals/toothpaste` (ritual-guides.json:175) | `public/img/tools-toothpaste-01.jpg` | 01 · YOUR TOOTHPASTE · "The front promises. The back *decides*." | A (light gradient 0 → 45 %), focal 50 % 50 % |
| G11 | `/en/rituals/natural-oils` (ritual-guides.json:1076) | `public/img/ritual-oil.jpg` | 07 · NATURAL OILS · "Oil pulling: an extra, never a *swap*." | A, focal 55 % 55 % |
| G12 | `/en/boutique` h1 (t05) + Home boutique photo (page.tsx:487) | `public/img/pouch-orarito.jpg` | ORAL BOUTIQUE · "Chosen the way you choose your skincare: by what’s *inside*." | A, focal 40 % 50 % |
| G13 | `/en` Worth (page.tsx:350) | `her-photos-2dec/04-mirror-skincare-orarito-tube.jpg`, **crop x 0–1640 px** (removes both chrome taps), then 3:4 on her reflection and the Orarito tube | "Oral care was never a chore. It’s *time for yourself.*" | A, focal 55 % 45 % |
| G14 | Collapse target | `docs/07-images/generated/group-every-age-v2-hq-1dec.jpg` | none (the words come on the Family slide) | no overlay |
| Spare | `/en/daily-ritual` Morning (page.tsx:23) | `public/img/mirror-morning-02.jpg` | THE MORNING RITUAL · "Where do your bristles *land*?" | A, focal 50 % 35 %. Use it only if a grid slot is ever on screen; otherwise leave it out. |

**Grid map (4x4, tilt and scroll as in draft 1):**
- R1: G11 oils · G8 Whisper · G1 moodboard · G3 Oral Lab
- R2: G6 memory · G7 HA · **G2 About** · G10 paste
- R3: G4 GLP-1 · G5 wince · G9 lips · G13 Worth
- R4: G12 pouch · **G14 group** · Spare · (off-screen slot, linen `#F1EFE4`)

**Timing rule:**
- G1 must be fully visible in the first 0.5 s.
- G2 (the dentist) must cross the frame centre at about 12.0 s, under the headline.
- G14 must reach the centre at about 12.5 s and the collapse starts from it.
- If draft 1's motion puts other slots there, swap cards, but keep faces and objects alternating.

## 5. Capture list (execute exactly)

All 18 cards are **built as designed cards** (photo + overlaid headline, template §2). **No site screenshots.** The screens are text-heavy and carry the header and tab bar.

| ID | Build |
|---|---|
| S3-1 | `ritual-lineup-wide.jpg` 3:4 at 45/55 + type B: "THE DAILY RITUAL" / "Your evening serum has its place. Where does your *floss* belong?" |
| S3-2 | `smile-closeup-02.jpg` at 50/40 + type A: "YOUR SMILE PROFILE" / "No two smiles are alike. Yours deserves a routine of its *own*." |
| S3-3 | `tools-tongue-01.jpg` at 50/50 + type A: "04 · THE TONGUE" / "Teeth feel clean. Tongue still feels *coated*?" |
| S3-4 | `hero-smile-01.jpg` at 45/22 + type A: "THE 21-DAY SMILE RITUAL" / "One step a night. Twenty-one nights later, it’s simply *you*." |
| G1–G14 + Spare | Exactly as in the §4 table: file, crop, caps, headline, type. |
| Scene 5 | Draft 6 content composited on the leaf background per §1. No other change. |

Before rendering: open each file at full size and check that the focal point holds the face or object inside a 340x453 card. Check that no tap, sink or other-brand label sits inside the crop.

## 6. Risks (once each)

1. **The moodboard WHOLE contains the water-pouring glass** (middle-left tile = running water, on her NEVER list). Her two orders conflict: "whole, never cut" and "no running water". **Needed from her:** keep it whole (my default), or replace that one tile with a plain travertine tile.
2. **`glp1-tape-notext.jpg` licence is UNKNOWN.** images.ts says it was found online and is demo-only until licensed or regenerated. A public ad is not a demo.
3. **The Chapter 3 image does not match.** images.ts records her 1 Dec yes for `sensitivity-cold-glass.jpg` as the Chapter 3 opener, but health/page.tsx:259 still shows `glp1-water-01.jpg`. I used what the page shows (eye contact). If the site is corrected, the card follows it.
4. **I don't know if section 8 (lips) is live on Home.** It is in page.tsx but not in the p01–p30 renders. Check `/en` before using G9.
5. **`dr-yumna-avatar.jpg` is only 240 px.** Never show it larger than the 160 px circle.
6. **Three women look alike.** `hero-smile-01` (scene 3) and `glp1-water-01` (scene 6) both have dark hair and an updo, like the mirror woman. In scene 3, S3-4 sits next to her phone and may read as "her again". If she sees it that way, move S3-4 to the grid and use the Spare (mirror-morning-02) in the fan instead. That puts two mirrors side by side, which is weaker, so I kept my choice.
7. **The leaf background is 736x1308**, upscaled 1.47x. Fine as a soft surface. A larger original from her would sharpen the leaf edges.
8. **Scene 3 headline change** ("Your skin has a daily routine…") needs her yes. It is an approved site line, but a new placement.
