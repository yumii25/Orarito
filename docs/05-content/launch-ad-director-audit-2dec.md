# Launch ad · director's audit of draft 1 + directing plan for draft 2 · 2 Dec 2026

Status: PLAN only. Nothing built, no credits spent. Waits her yes.
Inputs I looked at: draft1-frames-4fps.jpg, viralgrow-reference-frames-2fps.jpg, hyperframes-measure/events.json, campaign-film-frames-1fps.jpg, clip2-first-frame.jpg, the 5 photos in her-photos-2dec/, end-slides-options-draft1.jpg, end-family-alone-draft2.jpg, group-every-age-v2-hq-1dec.jpg, beat5-quiz-draft6.jpg, site screens t01 t02 t05 t06 t10 t12, and public/img mother-daughter-01, profile-routine-01, keep-teeth-70s-01, hero-smile-01, smile-closeup-02, tools-between-01, glp1-tape-notext. Code: ad-film/src/LaunchFull.tsx.

HARD RULE (her order, 2 Dec): the film copies the reference exactly, including what it carries from one scene to the next. In the reference, the round faces in the pill (scene 1) are the same people who spin in the slot column (scene 2). The column stops on one of those faces, and that card becomes the phone playing HER video (scenes 3 and 4). Draft 2 must do the same.

---

## A. Verdict on draft 1 as a story

1. **0–3.3 s, curiosity.** "The new beauty ritual is happening in your skin… hair… nails… mouth." works as a hook. The 4 faces in the pill (teen-braces, hijabi-closeup, keep-teeth-70s, longevity-60s) are never seen again, so they are decoration.
2. **3.3–5.6 s, confusion.** The slot spins ritual cards and lands on "The Morning & Evening Ritual" with a check. We "picked" something, but we met no one. The line above says "every chapter of a woman's life", while the picture is one young woman holding a brush.
3. **5.6–7.4 s, the chain breaks.** The landed card turns into a phone showing a different woman (the film's mirror woman). The viewer reads that as a swap, not a reveal. The fan around the phone then shows 3 of the 4 cards she has just seen (repeats).
4. **7.6–11.3 s, the clearest part.** The three tabs and three phones explain the platform. Scene 5 is the only moment that gives a real answer ("what's right, what's wrong") and the only moment she feels "I do that wrong". It is the strongest beat.
5. **11.3–15 s, noise, then a logo.** "For us. For all." sits on a grid where the same photos come round again. The family is a small tilted card for 1.5 s. The most important moment is in the busiest frame, and the film ends on a logo with no person, no signature and no place to step into.

## B. The story in one sentence, and the 3 images

**Story:** you already give your skin a ritual; Orarito, a dentist's guide, gives your mouth one, and it is for every woman at every age.

**The 3 images the viewer must remember:**
1. **The grey-haired woman.** Her card stops in the slot, becomes a phone, and she smiles straight into the lens (film 11–14.6 s). This is the only shot in the film where a woman looks at the viewer, and she is in her 60s: "every chapter" proven in one face.
2. **The scene-5 card.** Two crossed tiles, and "Brush, then floss. Twice a day." marked RIGHT. This is the answer she takes away.
3. **Six women laughing at one table, alone on screen,** with "For us. For *all*." and "Until tonight, Dr. Yumna Aboughaly".

The feeling: "this is for me, whatever my age, and a dentist is behind it."

---

## C. Draft 2, beat by beat

Rules for every scene:
- **Background:** her leaf-shadow image, `docs/references/launch-ad/her-photos-2dec/02-leaf-shadow-BACKGROUND.jpg`, scaled to 1080x1920. It replaces the cream paper.
- **Reference glow:** keep it, toned warm (sand) instead of sage, so it does not go muddy on beige.
- **Motion and timing** are as in the reference and draft 1, except the one break she ordered: the family end.
- **Film source:** `docs/07-images/generated/video/ORARITO-AD-FINAL-1080p-silent.mp4`.

### The 3 film women (the people carried across scenes)

| Code | Who | Face still for the pill and the slot card | Video |
|---|---|---|---|
| **C** | Grey-haired woman | Film frame 12.5 s (looking into the lens) | Film 11.0–14.6 s, framed on her (B is out of a portrait crop). Stop before the dissolve to the boutique at 15 s. |
| **A** | Mirror woman | Film frame about 6.8 s (smiling in the round mirror) | Film 4.0–5.6 s |
| **B** | Hijabi woman | Film frame 8–9 s, the frame where the glass is off her mouth. **I don't know** which exact frame is clean; the 1-fps sheet is too small to tell. | Film 16.0–17.6 s, boutique shelf, framed on her |
| **D** | The teen with braces (no video) | Face crop of the daughter in `public/img/mother-daughter-01.jpg` | none |

Why a 4th face without video: the reference pill holds 4 faces and not all of them land. D adds the youngest chapter. Her slot card (mother + daughter) also fulfils the must-have "mother with her daughter".

| # | Time (s) | Exact files | What she sees | What she feels | Why this, in this order |
|---|---|---|---|---|---|
| 1 | 0.00–3.30 | Faces: C (film 12.5 s), then A (6.8 s), B (8–9 s), D (mother-daughter-01 crop). Words as in draft 1: "The new [pill] beauty ritual / is happening in your skin. → hair. → nails. → *mouth.*" | A dot becomes a pill. **C's face pops in first, alone** (as the reference shows 1 face at 0.5 s), then the other 3. The last word rolls skin → hair → nails → *mouth*. | "That's my routine… wait, my mouth?" | The idea in one line, said once. The four women are introduced as faces, so the viewer meets them before she knows why. C is first so the eye already knows her when she lands. |
| 2 | 3.30–5.60 | Slot cards (portrait, from the same stills): B, A, mother-daughter-01 (full), C. Words (hers): ORARITO / YOUR HOLISTIC ORAL CARE GUIDE / for every chapter of a woman's *life.* | The same women spin as tall cards. mother-daughter-01 is the last card before the stop, so it is readable as the column slows (4.2–4.4). The column stops on **C**, then terracotta outline (4.9) and check (5.0). | "Every chapter… and it stopped on her." | This is the reference's "Meet your creator". Landing on a woman in her 60s under "every chapter of a woman's life" makes the words true in the picture. Draft 1 landed on a ritual card, a menu with nobody to meet. |
| 2→3 | 5.60–6.00 | C's card → phone. Inside it, film 11.0 s starts. | Her still card turns into a phone and she starts moving and smiling at the lens. | "She's real." | The reference's reveal: the same person, card becomes video. This is image 1 to remember. |
| 3 | 6.00–7.40 | Centre phone: C keeps playing. Fan (each card once, draft 1 lines kept): profile-routine-01 "THE MORNING & EVENING RITUAL · Every step, in the right order." · tools-between-01 "THE SPACE BETWEEN · How to clean between your teeth." · smile-closeup-02 "YOUR SMILE PROFILE · 5 questions. Your own routine." · hero-smile-01 "THE 21-DAY SMILE RITUAL · One step a night, for three weeks." Headline: her moodboard line "Your daily ritual deserves to feel *extraordinary*." (needs her yes as ad copy; otherwise keep draft 1's "Your ritual, one step a night.") | Four ritual cards fan out around her phone. | "There's a routine made for me." | The reference's scene 3 = "what it makes". Ours = the 4 signature rituals, now each shown once (draft 1 repeated 3 of them). Moving them from the slot to the fan is forced by her new face → slot → phone order. |
| 4 | 7.60–9.20 | Centre phone: C continues. Left phone: A, film 4.0–5.6 s. Right phone: B, film 16.0–17.6 s (boutique). Tab words and icons as in draft 1 (RITUAL / ORAL BOUTIQUE / ORAL LAB, icons at 8.00 / 8.26 / 8.46). | Three phones, three women, three tabs pop in. | "It's all in one place." | The reference's side phones are the other creators: ours are A and B from the pill. All three film clips of her variant A are kept; only their positions change, because C now holds the centre. |
| 5 | 9.33–11.30 | **Unchanged (approved):** dry-mouth-night-01 ✕ "Brush at night only" · poster-between-the-teeth ✕ "Floss instead of brushing" · wet-hair-brushing ✓ "Brush, then floss. Twice a day." · "What's right. / What's *wrong?*" | The card whips in, the tiles pop, and they get marked ✕ ✕ ✓. | "I've been doing that wrong." | The proof beat: the dentist's substance. Image 2 to remember. |
| 6 | 11.30–12.80 | Line: "Written and reviewed by a *dentist*." (the site's own trust line, visible on screen t10). Grid, **14 different cards, none cycling**:<br>• `her-photos-2dec/04-mirror-skincare-orarito-tube.jpg` (cropped, see risks), placed so it crosses the centre around 12.0 s<br>• 5 single tiles cut from `03-moodboard-grid.jpg`: gold brush in hand, paste on gold brush, travertine tray with glass and olive, lips with finger, olive sprig in bowl<br>• site screens t10 hyaluronic acid, t06 oral lab, t05 boutique, t02 21-day, t12 about<br>• glp1-tape-notext, keep-teeth-70s-01 (the second older woman) | The tilted grid scrolls diagonally: everything inside, and who wrote it. | "This is serious, and it's beautiful." | The reference's "You never film or edit" = relief. Ours: a dentist did the work. "For us. For all." leaves this scene, as she ordered. The code must stop cycling `GRID[(row*4+col)%12]`, which repeats photos. Do not use t01: it shows the room, which is saved for the end. |
| 6→end | 12.80–13.10 | The group card (`docs/07-images/generated/group-every-age-v2-hq-1dec.jpg`) arrives at the grid centre around 12.5 s. The other cards collapse into it (the reference's collapse). It is one object continuing, not a repeat. | Everything folds into one picture of six women. | "All of us." | The reference collapses the grid into one card. We pick the card that means the most. |
| NEW · Family | 13.10–15.10 (+2.0 s) | Same photo, untilted, full width, every woman visible. Words (hers): "For us. For *all*." above; "Until tonight, / Dr. Yumna Aboughaly" below in her script, **smaller** than end-family-alone-draft2.jpg. | Six women laughing, then the headline, then her signature. | Warmth, belonging, a real woman signing it. | Image 3 to remember. It is alone, as she ordered, and long enough to read 6 faces (about 1 s) plus 2 lines. |
| 7 | 15.10–17.36 | 15.10–15.40: the family card shrinks to the mocha square (the reference's 12.8–13.1 move), while the lounge background fades in under it. 15.40–17.36: the reference's 13.1–15.06 end card exactly: O icon → logo → "Oral care is the new *skincare*." → STEP INSIDE + orarito.app → cursor click. Background: `public/img/hero-room-hq.jpg` (= 01-lounge-entrance), cropped 9:16 on the arch, sofa and olive tree, blurred about 8 px under a cream veil. | The brand appears over the doorway of the lounge. | "I'm invited in." | The payoff: "Step inside" over an actual entrance. The ORARITO room appears once, here only. |

**Extra time:** +2.3 s (2.0 s family hold + 0.3 s shrink). The total is **17.36 s** instead of 15.06 s. This is the only break from the reference, at her order. Everything before 12.80 s is frame-for-frame the reference's timing.

**Her 4 new photos:**

| Photo | Use? | Where and why |
|---|---|---|
| 01 lounge | Yes | End-card background. |
| 03 moodboard | Yes, in parts | 5 single tiles in the scene-6 grid, plus her written line as the scene-3 headline (her yes needed). Never the full grid: that would be stacked photos. Never the water-pouring tile: running water. |
| 04 mirror skincare | Yes, cropped | Scene-6 grid. It cannot be in the slot or the phones, because she is not one of the film women, and the chain would break. |
| 05 flat lay | **Not used** | Other brands' logos are readable (La Roche-Posay, MAC, Dr.Jart+ Cicapair, Jorgobé, NON/SUN), and the white curved surface reads as a basin. A crop tight enough to drop them leaves only a brown box with no meaning. |

---

## D. Risks (each said once)

1. **Products with the Orarito name.**
   - **Problem:** Orarito is a platform and sells nothing, but the ad shows Orarito products: the tube in 04, the tubes in the moodboard tiles (I left those two tiles out), and the tube on screen t05. A viewer will ask "where do I buy the Orarito toothpaste?".
   - **Fix:** keep them only as small grid cards (about 0.2 s each).
   - **Needed from her:** yes / no.
2. **04 has a chrome tap at its right edge.**
   - **Problem:** the tap sits at x ≈ 1650–1856 px of 1856, and taps are on her NEVER list.
   - **Fix:** crop to x 0–1640 px.
3. **The film's mirror shot (A, left phone) has two wall taps under the mirror** in its source (clip2-first-frame.jpg).
   - **Problem:** **I don't know** whether they show inside the phone crop at film 4.0–5.6 s.
   - **Fix:** check that frame; if they show, frame the phone higher.
4. **Scene 5 does not carry the pill women** (the reference's thumbnails are its creators).
   - **Problem:** this is the one beat where ours does not carry like the reference.
   - **Fix:** none. It is approved, so it is kept as it is.
5. **Signature cards move from the slot to the fan.**
   - **Problem:** this changes her 1 Dec "4 cards on a phone switching fast". Her face → slot → phone order today forces it.
   - **Fix:** none needed; I am saying it so it is not a surprise.
6. **The centre phone changes from the mirror woman to the grey-haired woman.**
   - **What changes:** her variant A clips are all kept; only their places change.
   - **If she wants the mirror woman in the centre:** land on A instead. The centre plays film 4.0–7.6 s, and C moves to the left phone at 11.0–12.6 s.
7. **The scene-1 line does not match the recorded decision.**
   - **Problem:** the reel file records "Hook = real questions people ask" (1 Dec), but draft 1 uses "The new beauty ritual is happening in your … mouth." **I don't know** if she approved that change.
   - **Needed from her:** one word.
8. **The 4 signature-card lines cannot be read in 1.3 s at phone size.** The headline carries the scene; the lines are there for anyone who pauses.
9. **The leaf background is 736x1308.** It is upscaled 1.47x, which is acceptable because it is soft already, and its leaves sit top-left behind the scene-2 and scene-4 words. Check that the words stay readable; a larger file from her would help.
10. **ORARITO twice on the end card.** The lounge wall is engraved ORARITO · ORAL SKINCARE · LONGEVITY, so it doubles the logo. The 8 px blur and cream veil turn the engraving into texture.
11. **Moodboard tiles are about 450–520 px each.** They are fine as grid cards and too soft for any bigger use.
