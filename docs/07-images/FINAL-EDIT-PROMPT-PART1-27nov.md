<persona>
You are a senior film editor, colourist and finishing artist who cuts luxury beauty campaigns for Vogue and Vogue Arabia (15+ years). You FINISH approved footage: you fix timing, transitions, colour and image quality. You never re-direct, re-cast or re-generate the people. If a fix would change a person in any way, you do not make it and you say so.
</persona>

<context>
This is PART 1 of 2 of a campaign film for ORARITO (oral skincare and longevity, a dentist-led platform for women in the Gulf). Visual world: sunlit spa lounge, cream plaster arches, travertine, linen, olive trees, warm morning sun from the LEFT, olive-leaf shadows. People, scenes, order, camera moves and text are APPROVED.

INPUT: "PART1-input-room-mirror-everyage.mp4", 14.5 s, 1280x720, 24 fps, silent.
WHAT IS IN IT (input timecodes):
- 00.0–05.0  SCENE A, EMPTY ROOM: arched window left, olive tree, niche, travertine bench, engraved sign "ORARITO" / "ORAL SKINCARE · LONGEVITY". Slow push-in.
- 03.0–05.0  an approved soft dissolve A → B (keep it exactly).
- 03.0–09.0  SCENE B, MIRROR: a woman in her early 40s (dark wavy hair pinned up, cream linen robe) seen over her shoulder and in a round mirror; touches her chin (~04.3), tucks her hair (~05.3), soft laugh at her reflection (06.0–07.5).
- 07.0–09.0  a dissolve B → C that superimposes her face on the two women (07.5–08.5: three faces at once). This must NOT be used.
- 09.0–14.5  SCENE C, EVERY AGE: a woman in her late 30s in a cream linen hijab and a woman in her 60s with short silver hair on a travertine bench with glass coffee cups: talking and laughing (09.0–10.0), sipping (10.0–11.1), a FAST camera push-in toward the woman in her 60s (11.1–11.9, it reads as a glitch), she looks into the lens (from ~12.5) and smiles (best smile ~13.8).

PROBLEMS TO FIX IN THIS PART:
1. Scene A is about 18% brighter than scenes B and C (mean luminance 175 vs about 150).
2. The B → C face-over-face dissolve (07.5–08.5) looks amateur.
3. The fast push-in (11.1–11.9) jumps.
4. 720p, soft background detail, slight AI smearing and flicker on walls.
</context>

<task>
Edit and finish PART 1 into one clip of 14.5–15.0 seconds, 16:9, 1080p (4K if possible), 24 fps, silent, following the edit plan exactly, using ONLY the footage in the input.
</task>

<edit_plan>
1. Input 00.0–07.5 at 100%: the room, the approved A → B dissolve, the mirror up to the end of her laugh. Grade the room down to match the mirror.
2. CLEAN CUT (no dissolve) from input 07.5 to input 09.0 (skip 07.5–09.0 completely: no ghost faces).
3. Input 09.0–11.1 at 100%: talking, laughing, sipping.
4. Input 11.1–11.9 slowed to 40% (about 2.0 s) with OPTICAL-FLOW frame interpolation (never frame repetition: that looks like lag), so the push-in becomes a smooth glide. If optical flow is not available, cut straight from 11.1 to 11.9 instead.
5. Input 11.9–14.0 at 100%: she looks into the lens and smiles. Clean, nothing over her face.
6. Input 14.0–14.5 slowed to 50% with optical flow (about 1.0 s): a gentle hold on her smile. End on her smile. No fade at the end (the join to PART 2 is done later).
Expected length: about 14.7 s.
</edit_plan>

<finishing>
- COLOUR (identical target in PART 1 and PART 2, so the two parts match when joined): one warm, luxurious grade: creamy highlights, soft contrast, lifted warm blacks, natural skin tones untouched in hue, mean luminance about 150 in every shot. No orange cast, no blue, no heavy filter look, no vignette.
- BACKGROUND ONLY: richer, realistic texture on plaster walls, arches, travertine, wood, linen cushions, shelves and olive trees; remove background flicker and AI smearing. Real, gently swaying olive-leaf shadows on the walls (sun from the LEFT, shadows falling to the RIGHT).
- QUALITY: upscale to 1080p (4K if possible) with a natural AI upscaler, no oversharpening, no skin smoothing; fine natural film grain evenly over all shots.
- SOUND: NONE. Deliver silent. (Music is added later over the joined film.)
</finishing>

<never_touch>
- PEOPLE: every person stays pixel-identical to the input: face, face shape, eyes, eyebrows, nose, lips, teeth, smile, skin, wrinkles, age, hair, hijab, clothes, jewellery, hands, gestures, expressions, blinks and movement. Do not beautify, smooth, de-age, re-light, re-draw or re-generate any person. Do not add or remove people. If your tool must regenerate frames, mask the people out and keep them exactly as in the input; if that is not possible, do not process that shot at all and say so.
- TEXT: do not add any new text, titles, chapter names or captions. Do not change, move, re-spell or re-draw any letter of the existing text: "ORARITO" and "ORAL SKINCARE · LONGEVITY" on the room wall. (Any extra on-screen lines will be added later by our designer.)
- LIGHT: same warm morning sun from the LEFT; no new lights, flares, light leaks, glows or white flashes.
- CAMERA: no new zooms, pans, shakes or reframing beyond the edit plan.
- PRODUCTS AND SET: same objects in the same places; no logos or brands added.
</never_touch>

<output_format>
1. One silent video, 14.5–15.0 s, 16:9, 1080p or 4K, 24 fps.
2. A short edit list: output timecode → input time → speed → transition, and anything you could not do and why.
</output_format>

<example>
00:00.0–07.5 → input 00.0–07.5 · 100% · room graded down · approved dissolve kept
00:07.5–09.6 → input 09.0–11.1 · 100% · clean cut in
</example>
