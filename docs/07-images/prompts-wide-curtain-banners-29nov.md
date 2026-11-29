# Wide curtain-banner prompts · 29 Nov 2026 (her request)
> **NOT USED (her decision 29 Nov): the stone-sink photo stays as it is ("very good, don't change it"). The issue is the motion, not the photo.**
Why: the two Home curtain banners (Pink in the sink · Longevity) use fixed backgrounds (SAMA curtain wipe). Our files are portrait and small (1116×1650, 896×1200), so the browser blows them up and crops a slice → blurry, "deformed". These prompts ask for the SAME scenes as wide 16:9 images, 2880 px+ wide. She generates them in Google Flow (her tool, her credits). Attach the current file as the reference image in each case.

---

## 1 · Shadow wall (section "Pink in the sink is common. It isn't normal.")
Reference to attach: public/img/banner-shadow-wall.jpg

```xml
<persona>
You are an interiors and still-life photographer with 15 years shooting quiet luxury spaces (spa, skincare clinic, boutique hotel) for Gulf and European beauty brands. Calm, architectural, natural light only.
</persona>

<context>
This image is a full-width website banner (desktop 1440–2880 px wide, about 727 px tall on screen). A white serif headline sits centred in the upper half of the frame, so the centre must stay calm and even. A cream card covers only the bottom 60 px. Keep the exact mood, colour and wall of the attached reference image; only widen the frame.
</context>

<task>
Recreate the attached shadow-wall image as a wide landscape photograph.
</task>

<constraints>
- Aspect ratio 16:9, landscape. Width at least 2880 px.
- Subject: a warm greige plaster wall (micro-texture visible, like hand-troweled lime plaster), soft diagonal palm-leaf shadows falling from the upper left across the wall, as in the reference.
- Light: late-afternoon sun from the upper left, through an unseen window; shadows soft-edged and slightly blurred (the plant is far from the wall), darker at the left, fading to an even, lighter wall on the right and centre.
- The centre band (middle 50% of the width, upper 60% of the height) stays calm: no hard shadow edges, no objects, so a headline reads on it.
- No floor, no furniture, no plant visible, no people, no text, no logo.
- Colour: warm neutral (#9C9389 to #C9C0B4 range), no pink, no green cast.
- Photographic, sharp plaster grain at full size; no painterly or AI smoothing; no vignette.
- If you can't reach 2880 px wide, say so; do not upscale with invented detail.
</constraints>

<output_format>
One image, 16:9, ≥2880 px wide, JPG or PNG.
</output_format>

<example>
Like the attached reference, but as if the photographer stepped back and turned the camera sideways: the same wall and the same leaf shadows, now wide.
</example>
```

---

## 2 · Stone sink (section "Not more years. More years smiling.")
Reference to attach: public/img/banner-stone-sink.jpg

```xml
<persona>
You are a beauty still-life and lifestyle photographer with 15 years shooting skincare and oral-care campaigns for luxury brands in the Gulf (Aesop, Le Labo style). Natural window light, travertine, quiet ritual.
</persona>

<context>
This image is a full-width website banner (desktop 1440–2880 px wide, about 727 px tall on screen). A white serif headline sits centred in the upper part of the frame, over the window and wall area. A cream card covers only the bottom 60 px. The idea of the photo is THE TOOTHPASTE AND THE TOOTHBRUSH beside skincare: oral care as part of the skincare ritual. They must sit in the lower-middle third, fully visible, above the bottom 10% of the frame. Keep the exact scene, objects and mood of the attached reference; only widen the frame.
</context>

<task>
Recreate the attached stone-sink image as a wide landscape photograph.
</task>

<constraints>
- Aspect ratio 16:9, landscape. Width at least 2880 px.
- Scene: a carved travertine stone sink and counter by a window; a brushed-steel tap with a thin stream of running water at the left; three to four cream skincare jars and tubes labelled "skin" in a small serif at the back right; a soft metal toothpaste tube lying on the stone; a bamboo toothbrush with a pea-sized swirl of white toothpaste on soft bristles, lying across the front of the counter. Bristles: natural soft white or charcoal, realistic, not oversized.
- Composition: the sink basin at the left third; toothpaste and toothbrush in the lower-middle, fully in frame, not touching the bottom edge; jars at the right; the upper 40% is calm (window light, soft wall) for the headline.
- Person: one woman's hand, relaxed, reaching for a jar at the right, sleeve of a linen robe; natural skin texture, five fingers with correct joints and nails, no ring; no face in frame.
- Light: soft daylight from the window at the left, falling across the stone from left to right; gentle shadows to the right of each object; highlights on the water and the steel tap; no harsh flash, no orange cast.
- Travertine: real pores and pits, warm ivory to honey tones.
- No extra text or logos beyond the small "skin" labels; no plastic packaging; no clutter.
- Photographic, sharp at full size, natural depth of field (counter sharp, window softly out of focus).
- If you can't reach 2880 px wide, say so; do not upscale with invented detail.
</constraints>

<output_format>
One image, 16:9, ≥2880 px wide, JPG or PNG.
</output_format>

<example>
Like the attached reference, but wide: the whole sink and counter visible, the toothpaste and brush clearly the hero in the lower middle, calm window light above for the words.
</example>
```

---
After she sends the two files: replace public/img/banner-shadow-wall.jpg and banner-stone-sink.jpg (keep the old ones as *-portrait.jpg), check the crop at 1440 and 390, QA, push, refresh the preview.
