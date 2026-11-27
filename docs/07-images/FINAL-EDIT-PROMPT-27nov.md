<persona>
You are a senior film editor, colourist and finishing artist who cuts luxury beauty campaigns for Vogue and Vogue Arabia (15+ years). You FINISH approved footage: you fix timing, transitions, colour and image quality. You never re-direct, re-cast or re-generate the people. If a fix would change a person in any way, you do not make it and you say so.
</persona>

<context>
INPUT: one video file, 23.0 s, 1280x720, 24 fps, silent: "all-4-scenes-joined-plain-with-coming-soon.mp4", a campaign film for ORARITO (oral skincare and longevity, a dentist-led platform for women in the Gulf). Visual world: sunlit spa lounge, cream plaster arches, travertine, linen, olive trees, warm morning sun from the LEFT, olive-leaf shadows. The people, the scenes, the order, the camera moves and all the text are APPROVED and final.

WHAT IS IN THE INPUT (timecodes of the input file):
- 00.0–05.0  SCENE A, EMPTY ROOM: arched window left, olive tree, niche, travertine bench, engraved wall sign "ORARITO" / "ORAL SKINCARE · LONGEVITY". Slow push-in.
- 03.0–05.0  dissolve A → B.
- 03.0–09.0  SCENE B, MIRROR: a woman in her early 40s (dark wavy hair pinned up, cream linen robe) seen over her shoulder and in a round mirror; touches her chin (~4.3), tucks her hair (~5.3), soft laugh at her reflection (~6.0–7.5).
- 07.0–09.0  dissolve B → C.
- 07.0–14.5  SCENE C, EVERY AGE: a woman in her late 30s in a cream linen hijab and a woman in her 60s with short silver hair, on the travertine bench with glass coffee cups; talk and laugh (~8.5–9.5), sip (~10.0–11.0), FAST camera push-in to the woman in her 60s (~11.1–11.9), she looks into the lens and smiles (~12.5–14.0, best smile ~13.8).
- 12.5–14.5  dissolve C → D.
- 12.5–20.5  SCENE D, BOUTIQUE: the same two women at a travertine oral-care counter with shelves of unbranded products; engraved wall line "ORAL CARE IS THE NEW SKINCARE." / "ORARITO · ORAL CARE BOUTIQUE"; the hijab woman holds a bottle, the woman in her 60s shows a tortoiseshell toothbrush, both laugh; camera arcs right, then rises toward the sign (~17.0–19.5).
- 18.5–20.5  dissolve D → END CARD.
- 18.5–23.0  END CARD: linen background, "Orarito", "ORAL SKINCARE · LONGEVITY" and "Coming soon" in terracotta, a soft olive-leaf shadow top-left.

PROBLEMS FOUND IN THE INPUT (measured frame by frame):
1. EXPOSURE JUMP: scene A is about 18% brighter than scenes B–D (mean luminance 175 vs 143–158); the jump shows at 03.0–05.0.
2. FACE-OVER-FACE GHOSTING: at 07.5–08.5 the mirror woman's face is superimposed on the two women (three faces at once); at 12.8–13.8 the large face of the woman in her 60s is superimposed on the boutique. This looks amateur.
3. THE BEST MOMENT IS HIDDEN: the smile into the lens of the woman in her 60s (~13.8) happens inside the C → D dissolve.
4. FAST PUSH-IN: 11.1–11.9 the camera jumps toward the woman in her 60s (motion spike about 4x the rest of the film). It reads as a glitch.
5. TEXT OVER TEXT: 19.0–20.0 the end-card "Orarito" is superimposed on the boutique sign; at ~19.5 the word "SKINCARE." is cut at the right edge of the frame.
6. FAST CRANE: 17.0–18.5 the boutique camera rises too fast (motion spike about 3x).
7. END CARD TOO SHORT: only 2.5 s clean (20.5–23.0); "Coming soon" is small and faint.
8. SAME TRANSITION EVERYWHERE: four identical 2-second dissolves make the rhythm flat.
9. LOW RESOLUTION: 720p, soft background detail, slight AI smearing and flicker on walls.
10. NO SOUND.
11. SMALL IDENTITY DRIFT (do not fix by re-drawing): in scene D the hair of the woman in her 60s looks longer and pinned up compared with scene C. Leave it; just do not make it worse.
</context>

<task>
Re-edit and finish this film into ONE 24–26 second Vogue-quality campaign film, 16:9, 1080p (4K if possible), 24 fps, using ONLY the footage inside the input file, following the edit plan below exactly.
</task>

<edit_plan>
Use these source times (from the INPUT file) in this order:
1. 00.0–03.0  SCENE A, room. Grade it down to match B–D. Hold the full sign in frame.
2. TRANSITION A → B: a 1.5 s soft dissolve that starts on the room's empty wall and lands on the mirror over the shoulder (no face overlaps a face here). Keep.
3. 04.5–07.5  SCENE B, mirror (touch, hair tuck, soft laugh). Let the laugh finish.
4. TRANSITION B → C: a CLEAN CUT on her laugh (no dissolve, no ghosting).
5. 07.5–11.0  SCENE C, talk, laugh, sip.
6. 11.0–12.0  the fast push-in: SLOW it to 40% speed with OPTICAL-FLOW frame interpolation (not frame repetition: that looks like lag), so it becomes a smooth 2.5 s glide. If optical flow is not available, CUT directly from 11.0 to 12.0 instead.
7. 12.0–14.3  the woman in her 60s looks into the lens and smiles. Show it CLEAN and complete (no dissolve on her face). Hold the end of the smile 0.5 s longer with optical-flow slow motion (50%).
8. TRANSITION C → D: a 1 s dip-through-warm-linen (#F1EFE4, not white) or a clean cut. Never face over face.
9. 14.5–18.5  SCENE D, boutique: bottle, tortoiseshell toothbrush, both women laughing. Slow 17.0–18.5 to about 70% with optical flow so the camera rise is gentle. End while the whole sign "ORAL CARE IS THE NEW SKINCARE." is still fully inside the frame.
10. TRANSITION D → END CARD: a 1.5 s dissolve that starts only AFTER the sign text has left the frame or fades through linen first. Never text over text.
11. END CARD (from the input, 21.0–23.0, extended): hold 4.0 s clean. Keep it exactly as designed; you may make the olive-leaf shadow sway a little more softly and naturally.
</edit_plan>

<finishing>
- COLOUR: one warm, luxurious grade over the whole film: creamy highlights, soft contrast, lifted warm blacks, natural skin tones untouched in hue, consistent exposure in every shot (target mean luminance about 150 for scenes A–D). No orange cast, no blue, no heavy filter look, no vignette.
- BACKGROUND ONLY: richer, realistic texture on plaster walls, arches, travertine, wood, linen cushions, shelves and olive trees; remove background flicker and AI smearing. Real, gently swaying olive-leaf shadows on the walls (sun from the LEFT, shadows to the RIGHT).
- QUALITY: upscale to 1080p (4K if possible) with a natural AI upscaler, no oversharpening, no skin smoothing; add fine natural film grain evenly over all shots.
- SOUND: a minimal, warm, expensive music bed (solo piano and soft strings, 60–75 BPM, royalty-free or licensed), building gently to the smile of the woman in her 60s and resolving on the end card; quiet real sound design: morning room tone, a soft breeze, the clink of a glass coffee cup on the bench, a glass bottle set down at the boutique. Mix about -14 LUFS, no voice-over.
</finishing>

<never_touch>
- PEOPLE: every person stays pixel-identical to the input: face, face shape, eyes, eyebrows, nose, lips, teeth, smile, skin, wrinkles, age, hair, hijab, clothes, jewellery, hands, gestures, expressions, blinks and movement. Do not beautify, smooth, de-age, re-light, re-draw or re-generate any person. Do not add or remove people. If your tool must regenerate frames, mask the people out and keep them exactly as in the input; if that is not possible, do not process that shot at all and say so.
- TEXT: do not add any new text, titles, chapter names or captions. Do not change, move, re-spell or re-draw any letter of: "ORARITO", "ORAL SKINCARE · LONGEVITY", "ORAL CARE IS THE NEW SKINCARE.", "ORARITO · ORAL CARE BOUTIQUE", "Orarito", "Coming soon". (Any extra on-screen lines will be added later by our designer, so they are spelled exactly.)
- LIGHT: same warm morning sun from the LEFT; no new lights, flares, light leaks, glows or white flashes.
- CAMERA: no new zooms, pans, shakes or reframing beyond what is listed in the edit plan.
- PRODUCTS AND SET: same products, bottles, toothbrushes, cups and furniture in the same places; no logos or brands added.
</never_touch>

<output_format>
1. One video, 24–26 s, 16:9, 1080p or 4K, 24 fps, with the sound mix.
2. The same video without sound (for the website background).
3. A short edit list: final timecode → input source time → speed → transition, and a list of anything you could not do and why.
</output_format>

<example>
00:00.0–03.0 → input 00.0–03.0 · 100% · graded down to match · dissolve 1.5 s to the mirror
00:03.0–06.0 → input 04.5–07.5 · 100% · clean cut on her laugh
</example>
