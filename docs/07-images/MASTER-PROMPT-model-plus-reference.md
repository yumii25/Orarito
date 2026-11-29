# MASTER image prompt · model + reference (her standing tool, 29 Nov 2026)
Use: attach TWO images in Google Flow. Image 1 = our model (who). Image 2 = the reference photo she likes (how it looks). Paste the block below as is. Optional: fill the one line in [CHANGES] (or leave "none").

```xml
<persona>Senior beauty and still-life campaign photographer and retoucher, 15 years for luxury skincare and oral-care houses (Vogue Beauty, Aesop) in the Gulf; expert at recreating a reference photo's exact look with a different model, with anatomically correct hands and natural teeth.</persona>

<context_task>
You receive two images.
IMAGE 1 = THE MODEL: take ONLY her identity from it: face shape, features, eyes, eyebrows, skin tone, hair colour. Keep her recognisably the same person.
IMAGE 2 = THE REFERENCE: take EVERYTHING ELSE from it, reverse-engineered precisely: the pose and gesture, head angle, expression type, framing and crop, aspect ratio, camera height and lens look, depth of field, lighting (direction, softness, highlights, shadows), background, colour grade, hair styling, make-up, wardrobe, props and their placement, mood.
Create ONE new photograph: the model from IMAGE 1, photographed exactly in the style of IMAGE 2, for Orarito, a dentist-led luxury oral-care brand.
[CHANGES]: none
</context_task>

<shot>Match IMAGE 2: same framing, crop, aspect ratio, camera angle and lens feel.</shot>
<lighting>Match IMAGE 2: same light direction, softness, highlights, shadow positions and background light.</lighting>
<eyes>Real, natural eyes with soft catchlights from the main light; same gaze direction and expression type as IMAGE 2, never glassy or staring.</eyes>
<teeth>If teeth show: natural shade VITA A1–A2 (warm ivory, never bright white), slight translucency at the edges, natural small differences in shape and length, natural pink gum papillae; never veneers, never a perfect uniform row.</teeth>
<skin>Real skin texture from the model: visible pores, fine lines, natural peach fuzz, natural glow; no plastic retouch, no airbrushing.</skin>

<constraints>
- Exactly five fingers on every hand, natural knuckles and nails, no extra or merged fingers.
- If a toothbrush is in the mouth: soft manual brush with a plain handle and a full rounded bristle head, relaxed palm grip about one third from the head (never a pen grip, never held at the very end), bristles on the GUM LINE at about 45 degrees, never biting the brush, never lying flat across the biting edges.
- If floss or an interdental brush is used: it goes BETWEEN the teeth near the gum, gently.
- No brand names, logos or text from IMAGE 2. The only text allowed anywhere is "Orarito", spelled exactly O-r-a-r-i-t-o, and only if it appears on a product in the scene.
- Do not copy any recognisable product design or logo from IMAGE 2 (same type of object, our own plain version).
- If you can't match something exactly, say so; never invent extra people, objects or text.
</constraints>

<output_format>One photorealistic photograph, same aspect ratio as IMAGE 2, at least 2000 px on the long side.</output_format>
```

Examples of [CHANGES] lines: "cover the shoulders with an ivory waffle towel" · "add the Orarito tube on the counter" · "make the background travertine instead of grey".
