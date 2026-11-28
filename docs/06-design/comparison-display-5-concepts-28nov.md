Words revised by the voice guardian (28 Nov)

# How to show the comparisons · 5 concepts · 28 Nov 2026
Visual identity director · PROPOSAL, waits her yes (idea + words first; nothing built, no code touched).
Her verdict tonight: the toothpaste / mouthwash / floss pages "read like a research paper, not Vogue style and SAMA style". "The Edit" v1 (chips + text cards + evidence pill) was weak: no benefit, no pictures.
Diagnosis in one line: v1 asked her to READ a comparison. Every concept below lets her SEE it, then TAP once and get a decision.
All five follow `docs/06-design/VISUAL-RULES.md` (colours, 60-word limit, SAMA motion). Content = only lines from core-01..03, shortened for delivery, facts unchanged; [FOUNDER]/[VERIFY] lines left out.
Icons, numbered steps and tap-to-reveal terms (her request after the Dr. Saliva articles): rules in VISUAL-RULES §5b–5d; every icon is a DRAFT shown to her before it goes on the site.
Card shape everywhere: 1 her question · 2 honest answer · 3 Is this you? · 4 On the label · 5 Tonight · 6 See a dentist if · 7 Your decision. Front = 1, 2, 7 + photo; "Open" = 3–6.

Photos that exist today (`public/img/`): `tools-toothpaste-01` (white cream swirl on travertine) · `tools-between-01` (floss strand + green interdental brush on a cream tray) · `tools-mouthwash-01` (ribbed glass, pale green rinse, window shadows on travertine) · `tools-waterflosser-01` · `tools-ortho-01` · `poster-between-the-teeth` · `poster-spit-dont-rinse` · `banner-stone-sink`. Texture Portrait prompts (8 toothpaste types): `docs/07-images/the-edit-texture-portrait-prompts-28nov.md`.

---

## CONCEPT 1 · "Turn it over" (the back of the tube)
**Idea:** the label IS the interface: she taps the line on the back of the pack and the line tells her what it means for her.

**Desktop (1440):**
1. `c-sage` header, 420 px: caps "THE EDIT · TOOTHPASTE", title 56 px "The promise is on the front. The *answer* is on the back."
2. `tex-cream` stage, 900 px, 12-col grid. Left 6 cols: ONE large photo 4:5 (640 × 800) of an unlabelled tube lying face-down, back panel in sharp focus, with 4 fine hairline hotspots (12 px terracotta dots + thin leader lines) on: "ppm F" · "Sensitive" actives · "Whitening" · "fluoride-free". Right 5 cols: the benefit card for the active hotspot (`c-stone`, 28 px radius, 520 px wide), card photo strip 160 px high at top.
3. Under the stage, a quiet row of 4 caps labels (the same 4 hotspots) as a keyboard/phone fallback.
4. `band-khaki` bridge, 160 px: "Turn the tube over. Find the ppm. Spit, and do *not* rinse."
5. `tex-cream`, then `c-sage` closing: "Bring your tube to The Edit" → next chapter.

**Phone (390):** header 300 px · photo full-width 4:5 with the 4 dots (44 px tap targets) · the card slides up under the photo (not a modal) · fallback labels as a 2×2 grid above the photo · khaki band · closer.

**Colours:** header + closer `c-sage` (cream text, blush key word) · stage `tex-cream` · card `c-stone` (ink, terracotta key word; sits beside the photo, never alone on cream) · bridge `band-khaki`. No moment block here (the photo is the rich moment of this section).

**Photos:** (a) **needs photo**: back of a plain white tube, no brand, a generic printed panel with "Fluoride … ppm F" and an ingredient line, 45° morning light from the left, on travertine (same set as the Texture Portraits; text on pack must be generic, she approves the wording). (b) Card strips: `tools-toothpaste-01` for ppm; Texture Portrait #2 (ice water) for sensitivity; #4 (espresso cup) for whitening; #7 for fluoride-free.

**Motion:** title fade-up 68 px / 1.25 s (heading 500 ms); hotspot dots carry the SAMA pulse ring (3.2 s, ease-out) until the first tap, then stop; card text fades up, lines stagger 150 ms; "Open" = 0.45 s height slide.

**Interaction:** tap a dot = that card's front (question, answer, decision). "Open" = the 4 practical lines. Benefit of each tap: she learns to read her OWN tube tonight.

**Filled example (toothpaste, 2 hotspots):**
*Hotspot "ppm F"*
1. "Is an ordinary toothpaste enough?"
2. For most adults, yes. The rest of the tube is extras.
3. Is this you? No twinge, no stain worry, nothing in particular.
4. On the label: "ppm F", between 1,350 and 1,500.
5. Tonight: two minutes. Spit, and do not rinse.
6. See a dentist within a week for a brown or black spot, a hole, or toothache.
7. **If you** have no specific problem, **choose** plain fluoride at 1,350–1,500 ppm, **because** no "extra" is better proven against decay. · ESTABLISHED

*Hotspot "Sensitive"*
1. "Cold water makes my teeth jump."
2. A sensitivity paste can calm it over weeks. It cannot tell you why it started.
3. Is this you? A short, sharp twinge, gone in a second, in several teeth near the gum line.
4. On the label: potassium salts, stannous fluoride, arginine or bioactive glass, plus a "ppm F" line.
5. Tonight: make it your only paste, with a soft brush, spit, no rinse. Give it two to eight weeks before you judge it.
6. See a dentist within a week if it is one tooth, the pain lingers, or biting hurts. Today if there is swelling or throbbing.
7. **If** cold brings a quick twinge in several teeth, **choose** a sensitivity paste with fluoride, **because** it calms the symptom and keeps your decay protection; for one tooth, book instead. · MODERATE
(Gulf adult strength 1,350–1,500 vs WHO 1,000–1,500 is still her open question #1 in core-01; the number stays as above until she rules.)

**Icons · steps · terms (VISUAL-RULES 5b–5d, drafts for her yes):** the khaki bridge becomes 3 step markers: ① Turn the tube over · ② Find the ppm · ③ Spit, do not rinse. Terms to tap inside the cards: *ppm F* ("the strength line on the back of your tube"), *potassium salts* and *stannous fluoride* on the sensitivity card (one line each, from core-01). Opened card labels carry the eye / tag / moon / tooth icons.

**Why not boring:** it turns a lecture into a tactile object she already owns; the "aha" is physical (she flips her own tube at the sink).
**Best for:** Boutique · Toothpaste chapter opener. Also works for Mouthwash (hotspots: "active ingredient", "alcohol-free", "fluoride").

---

## CONCEPT 2 · "The Texture Portraits" (a gallery, not a list)
**Idea:** each toothpaste type is a magazine still-life; she walks a gallery and each portrait answers one question.

**Desktop:**
1. `c-sage` header 380 px: "Seven tubes. Seven *textures*. One question each."
2. `tex-cream` gallery, 720 px: full-bleed drifting row of 4:5 portraits (345 × 430, 20 px gaps, 4 visible), each with its question in Cormorant 26 px cream on a soft bottom gradient (20–25% dark) and a caps tag ("STAIN", "TWINGE", "MINERAL"…).
3. On tap: the row pauses, the chosen portrait grows into a 2-column spread below the row (photo 7 cols 560 × 700 | card 5 cols): `c-sage` for odd types, `c-stone` for even (checkerboard through the gallery).
4. `band-khaki` bridge: "The brush does the cleaning. The paste has *one* main job."
5. `moment-terra` (the page's one moment, 520 px): the charcoal portrait full-bleed, line "A natural whitener? *Not proven.*" + decision.
6. `tex-cream` → `c-sage` closer.

**Phone:** one portrait per screen (85vw), swipe; tap opens the card directly under the photo (photo stays visible on top, 60vh). Moment block = full-width charcoal photo, line under it on the dark surface.

**Colours:** header/closer `c-sage` · gallery `tex-cream` · spread cards alternate `c-sage`/`c-stone` · bridge `band-khaki` · ONE `moment-terra` (always with cream above and below, never touching sage).

**Photos:** 7 Texture Portraits (prompts ready, she generates and picks; no credits spent by me). Stannous fluoride tile stays OUT until she answers "name it or not". Today only #1 exists (`tools-toothpaste-01`); the rest **need photo** per the prompt file.

**Motion:** row drift 73 px/s linear, rewind 5 s, pause on hover/touch (SAMA Signature Services); spread opens with 0.45 s height slide; card lines fade up, 150 ms stagger; portrait hover zoom 1.06 / 0.9 s.

**Interaction:** tap a portrait = its decision; "Open" = signs, label, tonight, dentist. Each tap ends on "If you… choose… because…".

**Filled example (toothpaste):**
*Whitening (full card)*
1. "Does whitening toothpaste whiten?"
2. It lifts surface stain. It cannot change the colour inside the tooth.
3. Is this you? Coffee stain that keeps coming back where the brush misses. Not you: one dark or grey tooth.
4. On the label: a whitening claim and 1,350–1,500 ppm fluoride.
5. Tonight: normal pressure. Pressing harder does not lift more stain.
6. See a dentist within a week if one tooth has changed colour.
7. **If** coffee stain is your worry, **choose** a whitening paste with 1,350–1,500 ppm fluoride, **because** the whitening is the bonus and the fluoride is the protection. · MODERATE
*Nano-hydroxyapatite (front)*
1. "Is it the new fluoride?" 2. Not yet. Promising for sensitivity, but for decay it has a handful of trials, and fluoride about a hundred. 7. **If** you love the idea, **choose** it as an addition, not a replacement, **because** fluoride's proof against decay is far larger.
*Charcoal (the moment)*
1. "A natural whitener?" 2. No good evidence it whitens, and lab studies suggest it is abrasive. Many have no fluoride at all. 7. **If** you want whiter teeth, **skip** charcoal and **choose** a fluoride whitening paste, **because** charcoal has no proven benefit and a lab warning on abrasion.

**Icons · steps · terms:** each portrait tag gets no icon (photo does the work); inside the spread, the 4 open-panel labels carry their icons. Tap terms: *nano-hydroxyapatite* ("a mineral like the one in enamel, in very tiny particles"), *fluoride-free*. No step markers here.

**Why not boring:** it is a beauty editorial (Aesop/Vogue Beauty still-life), each type has a face, and the one dark charcoal portrait is the page's turn.
**Best for:** Boutique · Toothpaste chapter main body (after Concept 1).

---

## CONCEPT 3 · "The Space Between, fitted" (tap the space, get the tool)
**Idea:** she doesn't choose a tool; she chooses her SPACE, and the tool that fits appears beside it.

**Desktop:**
1. `c-sage` header 380 px: caps "THE SPACE BETWEEN", title "The tool doesn't matter. The *fit* does."
2. `tex-cream`, 120 words max split in 2 lines + numeral: big "1" and caps "ONCE A DAY, EVERY DAY".
3. `tex-cream` stage 820 px: three tall photo tiles side by side (each 400 × 560), each a macro of one KIND of space: **Tight** · **A visible gap** · **Under a wire, bridge or implant**. Caps label on each tile. Under the tiles, one line: "Which one looks like yours?"
4. Tap a tile: the other two dim to 40%, and a card slides in UNDER the row, full width, 2 columns: left the tool photo (480 × 600), right the benefit card. Card colour: tight `c-stone`, gap `c-sage`, wire `c-stone` (checkerboard with the tile row).
5. `band-khaki` bridge: "Bleeding is the sign to keep going, *not* to stop."
6. Photo-text split (Pattern B): `poster-between-the-teeth` left, 2 lines right + "Show me how" → Ritual (method lives there).
7. `c-sage` closer.

**Phone:** the three tiles become a vertical stack of 3 wide strips (100% × 220 px) with labels; tap expands the strip into tool photo + card in place (accordion 0.45 s), others collapse.

**Colours:** header/closer `c-sage` · stage `tex-cream` · cards alternate `c-stone`/`c-sage` · bridge `band-khaki` · no moment needed (or the bridge photo).

**Photos:** **needs photo ×3** (one series, same light as Texture Portraits, no faces): (a) tight healthy contacts, macro of two front teeth with pink papilla filling the space; (b) a visible gap / slightly receded gum between two teeth; (c) a fixed retainer wire behind lower front teeth. All need her anatomical check. Tool photos: floss = `tools-between-01` (crop on the strand); interdental brush = `tools-between-01` (crop on the brush); water flosser = `tools-waterflosser-01`.

**Motion:** tiles fade up with 150 ms stagger; dim to 40% over 0.3 s; card height slide 0.45 s; text fade-up 68 px / 1.25 s; no side slide.

**Interaction:** each tap = "this is your tool, here is why, here is tonight". Benefit: she leaves knowing exactly what to buy and what to stop forcing.

**Filled example (between the teeth):**
*Tight*
1. "Floss, a little brush or a water flosser: which one is mine?"
2. Floss where teeth are tight. A little brush only where it slides in without force.
3. Is this you? Healthy gums, tight contacts, nothing slides in.
4. On the pack: floss or tape (tape is the wider strand).
5. Tonight: curve it into a "C" around each tooth and slide gently under the gum edge. One pass, every pair.
6. See a dentist today if your gums are very sore and swollen, or a tooth feels loose.
7. **If you** have tight, healthy contacts, **choose** floss or tape, **because** a brush forced into a narrow, healthy space can injure the gum. · ESTABLISHED (guidance)
*A visible gap*
2. Where it fits, a little brush removes more plaque than floss. · 3. Visible gaps, gums pulled back, teeth that look longer. · 4. It should fit snugly. Coated wire if you have implants. · 5. Gently, no force. If it bends or hurts, go smaller. · 7. **If you** have visible gaps, receding gums or treated gum disease, **choose** interdental brushes in your sizes, **because** where they fit, they remove more plaque than floss. · MODERATE
*Under a wire, bridge or implant*
2. An extra, never instead of the brush. · 3. Braces, a bridge, implants, or you stopped flossing because it bled. · 5. Water flosser after brushing and cleaning between your teeth. · 7. **If you** wear braces, have a bridge or implants, or stopped because it bled, **choose** a water flosser as an addition, **because** in short studies it eased bleeding and people kept using it. It never replaces the brush. · MODERATE

**Icons · steps · terms:** block 2 becomes 3 step markers for tonight: ① One pass between every pair · ② Gently, no force · ③ Then brush, spit, do not rinse. Tap terms: *papilla* ("the small triangle of gum that fills the space between two teeth"), *interdental* ("between the teeth"), *PTFE* ("a smooth, non-stick plastic floss"). Card labels with icons.

**Why not boring:** she looks at a mirror-like close-up and recognises herself; the decision comes from her own mouth, not a spec sheet.
**Best for:** Boutique · Between the teeth (floss, interdental brushes, water flossers).

---

## CONCEPT 4 · "The day, re-timed" (when matters more than which)
**Idea:** a calm horizontal day (morning → midday → night); each rinse lives at its hour, and the wrong hour is gently corrected.

**Desktop:**
1. `c-sage` header 380 px: "Brush. Spit. Do *not* rinse."
2. `tex-cream` the day strip, 640 px: three wide photo panels in one row, 4:3 each (440 × 330), labelled in caps MORNING · MIDDAY · NIGHT, a fine 1 px divider line running under all three like a timeline, small numerals above (7 · 13 · 22) in Cormorant 48 px. Below the strip, 4 rinse "chips" as small photo pills (64 px photo + name): Fluoride rinse · Daily gum rinse · Chlorhexidine · Freshness rinse.
3. Tap a rinse: a soft terracotta ring settles on its right hour, and its card opens under the strip (2 columns: photo 5 cols | card 7 cols, `c-stone`). The night panel always carries the line "The night belongs to your toothpaste's fluoride."
4. `moment-mocha` (the one moment, 520 px): big numeral "30" (120 px) + "minutes. No food, no drink, after a fluoride rinse."
5. `tex-cream` → `band-khaki` bridge "Comfort and protection are *two* different jobs." → `tex-cream` → `c-sage` closer.

**Phone:** the day becomes a vertical timeline (3 photo strips 100% × 200 px, numeral left); rinse chips in a horizontal scroll row on top; tap scrolls to the right hour and opens the card there.

**Colours:** header/closer `c-sage` · strip `tex-cream` · cards `c-stone` (photo fills its left half, so it never sits bare on cream) · ONE `moment-mocha` with cream above and below · bridge `band-khaki` after cream, never next to stone.

**Photos:** MORNING `poster-spit-dont-rinse` (check fit) · MIDDAY `tools-mouthwash-01` · NIGHT **needs photo**: a toothbrush resting on the travertine sink edge, evening lamp light from the left, no rinse cup in frame. Rinse pills: crops of `tools-mouthwash-01`; others **need photo** (one clear rinse in the same ribbed glass, different liquid tones: clear, pale amber; no labels).

**Motion:** strip fades up 150 ms stagger; the ring travels with a 0.45 s ease (opacity + position only, no bounce); card height slide 0.45 s; moment numeral fades up with heading delay 500 ms.

**Interaction:** tapping a rinse = where it belongs in her day + the decision. Tapping it onto NIGHT (drag on desktop) gives the correction: "Not straight after brushing. It washes your toothpaste's fluoride away."

**Filled example (mouthwash):**
*Fluoride rinse*
1. "My toothpaste already has fluoride. Does a fluoride rinse add anything?"
2. For people at higher risk of decay, it can.
3. Is this you? New white, brown or black spots, decay at check-ups, chalky marks around brackets, or a mouth that is always dry.
4. On the label: fluoride. The daily strength is 0.05% sodium fluoride.
5. Tonight: nothing new. Use it after lunch, then 30 minutes without food or drink.
6. See a dentist within a week for a new brown or black spot, or a hole.
7. **If you** get new decay at check-ups or your mouth is often dry, **choose** a fluoride rinse at midday, **because** it is the only rinse with evidence for preventing decay, and it works only away from brushing. · MODERATE
*The night rinse habit (correction card)*
1. "I always finish with mouthwash." 2. The NHS says no mouthwash, "even a fluoride one", straight after brushing. 7. **If you** end your night with mouthwash, **choose** to move it to midday, **because** the night belongs to the fluoride your toothpaste just left on your teeth. · ESTABLISHED (guidance)
*Daily gum rinse (front)*
2. The best-studied are cetylpyridinium chloride and essential oils. The benefit is real, but small. 7. **If you** want a daily rinse for your gums, **choose** an alcohol-free one, once a day, away from brushing. · MODERATE
(Hyaluronic acid's slot waits her clinical wording; not shown.)

**Icons · steps · terms:** the day strip itself is the step sequence; the three hour numerals sit inside 32 px step circles (7 · 13 · 22). Tap terms: *cetylpyridinium chloride* ("an antiseptic, often written CPC, that brings plaque and gum inflammation down a little more"), *0.05% sodium fluoride* ("the everyday strength for a fluoride rinse"). The moon icon marks the NIGHT panel line.

**Why not boring:** it reframes the whole category in one picture: it's not which bottle, it's which hour. Very screenshot-able.
**Best for:** Boutique · Mouthwash chapter; also Ritual (timing of the whole routine).

---

## CONCEPT 5 · "The promise · The answer" (SAMA's VS, used for honesty)
**Idea:** SAMA's measured "Normal visit vs SAMA" layout, reused as what the shelf promises vs what is actually true, one pair at a time.

**Desktop:**
1. `c-sage` header 380 px: "What the bottle *promises*. What it really does."
2. `tex-cream` stage 640 px: two cards side by side (each 560 × 480), left `c-stone` "THE PROMISE" with a photo top half, right `c-sage` "THE ANSWER" with a photo top half; the `.vs-badge` (64 px, mocha) centred on the seam with two pulsing rings (1.75×, 3.2 s, second ring 1.1 s late). Under both, the `.goal-bar--shine` holding YOUR DECISION (sheen 12°, every 9 s after 1.5 s).
3. Pair switcher below: 4 small caps tabs + arrows (slider: 2 s hold idea not used; changes only on tap).
4. `band-khaki` bridge: "The burn is the carrier, *not* the cure."
5. `tex-cream` → `c-sage` closer "Find the rinse for your reason".

**Phone:** promise card full width, VS badge on the bottom edge, answer card under it, goal bar under both; swipe left/right for the next pair (dots).

**Colours:** header/closer `c-sage` · stage `tex-cream` · promise `c-stone` + answer `c-sage` side by side (light next to dark) · VS badge mocha #6B4E37 (badge only, not a surface) · goal bar cream 70% · bridge `band-khaki`.

**Photos:** promise side **needs photo**: the blue cosmetic-looking rinse in the ribbed glass with a few droplets ("the sting" look), same travertine set; answer side `tools-mouthwash-01` (calm pale rinse, daylight). Whitening pair: promise **needs photo** (espresso cup + rinse glass), answer = Texture Portrait #4.

**Motion:** VS rings + goal sheen (measured values above); on pair change both cards cross-fade 0.5 s and text fades up 68 px; nothing slides from the side.

**Interaction:** each tap = one myth corrected + a decision in the goal bar. "Open" on the answer card reveals 3–6.

**Filled example (mouthwash, 2 pairs):**
*Pair 1 · The sting*
Promise: "If it burns, it must be working."
Answer: The burn usually comes from the alcohol that carries the ingredients. Tested on its own in essential-oil rinses, that alcohol did no better than the comparison.
Goal bar: **If you** have a dry, sore or sensitive mouth, or prefer no alcohol, **choose** alcohol-free, **because** the burn adds nothing to the effect and dries a mouth that is already dry. · MODERATE
*Pair 2 · Whitening rinse (full card)*
1. "Will a whitening mouthwash whiten my teeth?"
2. Not in any way the evidence can confirm.
3. Is this you? Coffee or tea stain on the surface. One tooth darker than the rest is not a job for a rinse.
4. On the label: low hydrogen peroxide, 1.5% to 2%, on the teeth for under a minute.
5. Tonight: fluoride toothpaste, gentle brushing. If you try a rinse, stop if teeth turn sensitive or gums sting.
6. See a dentist within a week if one tooth has darkened.
7. **If you** want whiter teeth, **choose** a conversation with your dentist, not a rinse, **because** the evidence for whitening rinses is still weak and uncertain. · STILL BEING STUDIED
*Pair 3 (toothpaste, same layout):* Promise "Rinse well after brushing." · Answer "Spit, do not rinse." · Goal bar: **If you** use any rinse, **choose** a different time from brushing, **because** your toothpaste's fluoride is the stronger layer and a rinse washes it off.

**Icons · steps · terms:** no step markers (one pair at a time); the check-in-circle icon leads the goal-bar decision; tap terms on the answer card: *hydrogen peroxide* ("the whitening ingredient; in rinses it is low, 1.5% to 2%, for under a minute"), *essential oils* ("thymol, eucalyptol, menthol and methyl salicylate").

**Why not boring:** it is SAMA's own most persuasive block, recognisable and calm, but it delivers a correction she will repeat to a friend.
**Best for:** Boutique · Mouthwash ("Myths"), and the myths part of every chapter; Oral Lab myths later.

---

## RECOMMENDATION
1. **Toothpaste:** Concept 1 "Turn it over" as the opener, Concept 2 "Texture Portraits" as the body (charcoal = the one moment).
2. **Between the teeth:** Concept 3 "The Space Between, fitted"; the method link goes to Ritual.
3. **Mouthwash:** Concept 4 "The day, re-timed" as the body, Concept 5 "The promise · The answer" for its myths (and reused for myths in every chapter).

Waits her: yes per concept · the 3 macro "space" photos and the night/rinse photos (briefs above, nothing generated) · her anatomical check on any teeth photo · her open clinical questions (adult ppm for the Gulf, stannous, hyaluronic acid wording).
