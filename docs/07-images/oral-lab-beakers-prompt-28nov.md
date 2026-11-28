# The Oral Lab slide · "behind the glass" image · prompt for Gemini (28 Nov)
Status: PROMPT for the founder to generate herself in Gemini. No credits spent by Claude.
Reference (hers): docs/07-images/references/oral-lab-beakers-reference-28nov.jpg (girl resting her chin behind lab glass; the beaker magnifies her eye).
Identity reference to upload WITH the prompt: public/img/teen-braces-01.jpg (our teen model).
Use: Home "The Orarito Experience" carousel, slide 3 "The Oral Lab" (wide slide, text sits at the bottom).

## Reverse engineering of her reference
- Shot: straight-on, eye level with the table; she rests her chin/arms on the table, only her eyes and the top of her face show above the glass.
- Glass: a tall graduated beaker with clear water in front of her left eye (the water magnifies and shifts the eye), a large conical flask on the right partly in front of her face, a clear glass sphere low in the front, clear glass discs under the beaker.
- Light: high-key, very soft and even from the front (large diffused source), almost no shadows on the face; bright glass edges.
- Surface: glossy pale table that reflects the glass and her arms.
- Mood: calm, curious, editorial science; her gaze looks straight into the lens.
- To change for Orarito: cream/travertine instead of pure white, warm window light, NO brand text on the glass (the reference shows a brand name), liquid can be a very pale sage (like a rinse).

```xml
<persona>
You are a senior beauty and science editorial photographer with 15 years shooting campaigns for luxury skincare labs and longevity clinics in the Gulf and Europe (the calm, warm look of Vogue beauty pages and SAMA Oral Health). You photograph real-looking people, never stock faces.
</persona>

<context>
Brand: Orarito, an oral-skincare platform guided by a dentist, for women in the Gulf. Visual world: cream plaster, travertine, soft natural light, warm neutrals (cream #FEFCF4, linen #F1EFE4, mocha brown #6B4E37, muted sage #969D7D). This image is for a slide called "The Oral Lab" with the line "The science of your smile, in plain words." It recreates the composition of the attached reference photo, with the girl from the attached identity photo.
</context>

<task>
Create one photograph of the girl from the identity photo looking at the camera from behind clear laboratory glassware, in the exact composition of the reference photo.
</task>

<shot>
- Keep the reference composition: camera straight-on at table height; she rests her chin on her folded arms on the table, so only her eyes, nose bridge and top of her head show above the glass line; her lips are relaxed and closed, just visible behind the glass.
- Foreground left: a tall graduated glass beaker with clear water standing in front of her right eye (viewer's left); the water magnifies and slightly shifts that eye, exactly like the reference.
- Right: a large clear conical flask, partly in front of her face. Front centre: a clear glass sphere. Under the beaker: two clear glass discs.
- Measurement lines on the glass are allowed; NO brand name, logo or model number anywhere on the glass.
- 100 mm macro lens, f/8 so the glass edges and her eye are both sharp; she is in the centre with calm empty space on both sides (landscape frame).
- Background: smooth warm cream wall (#F1EFE4), a soft travertine table top that reflects the glass.
</shot>

<lighting>
- Large soft window light from the LEFT and slightly in front, diffused through linen; a white bounce card on the right fills the face.
- Light falls evenly on her forehead, eyes and the glass edges; bright clean highlights run down the left edge of each glass piece.
- Only a very soft shadow falls to the right of the flask and under the sphere on the table; no hard shadows on her face.
- Warm tone (about 4800 K), high-key, low contrast, like the reference but warmer.
</lighting>

<eyes>
- Her eyes look straight into the lens: calm, curious, a little playful, not serious and not staring blankly.
- Real, natural eyes: a clear catchlight from the window in both eyes, natural brown irises with fine detail, natural lashes, relaxed lids.
- The eye seen through the water is magnified and slightly distorted by the glass, physically correct (refraction), the same eye as her real one.
</eyes>

<face_and_identity>
- Same girl as the identity photo: same face shape, eyebrows, eye shape, skin tone and long dark curly hair (hair may fall around her arms and shoulders).
- Lips natural and softly moisturised, closed; no lipstick. Teeth are not shown (if any teeth show, they must be completely natural: VITA A1–A2 shade, slight translucency at the edges, natural papillae, not veneers).
</face_and_identity>

<skin>
- Real skin texture with visible pores and fine natural detail, a soft natural glow, no airbrushing, no heavy makeup.
- Cream linen top, only the sleeves and arms visible.
</skin>

<constraints>
- No text, no logos, no brand names, no numbers other than measurement lines on the glass.
- Glass must be physically correct: refraction, reflections on the table, no melted or fused shapes.
- Nothing clinical or frightening: no blood, no tools, no lab coat.
- Keep the colour palette: cream, linen, warm brown, muted sage; no cold blue-white lab look.
- If you cannot keep her identity from the identity photo, say so rather than inventing a different face.
</constraints>

<output_format>
One photorealistic image, landscape 16:9, at least 2752 × 1536 px, editorial beauty-campaign quality. Keep the lower third of the frame calm (table and glass only), because the slide's title and line sit there.
</output_format>

<example>
The attached reference photo is the composition to follow (eye behind a water beaker, flask on the right, glass sphere in front, chin resting on the table). Change only: the girl (from the identity photo), the warm cream palette, the warm window light, and no brand text on the glass.
</example>
```

---
# Option B · petri dishes flat lay (her second reference, 28 Nov)
Reference: docs/07-images/references/oral-lab-petri-reference-28nov.jpg (found online, "Discover more" mark = a Pinterest save; source and licence UNKNOWN, so it is a reference only, not for the site).
Reverse engineering: top-down flat lay; overlapping glass petri dishes of different sizes filled with pale liquids (blush pink, sage green, taupe); small clear and golden oil droplets; one glass pipette entering diagonally from the top right, its tip touching the centre dish; soft even top light, almost no shadow, glossy rims; pale warm-white ground; no people, no text.

```xml
<persona>
You are a senior still-life photographer with 15 years shooting ingredient and laboratory campaigns for luxury skincare brands (the calm, warm look of Vogue beauty pages). Your images look like real photographs of real glass, never 3D renders.
</persona>

<context>
Brand: Orarito, an oral-skincare platform guided by a dentist, for women in the Gulf. Palette: cream #FEFCF4, linen #F1EFE4, mocha brown #6B4E37, muted sage #969D7D, a soft blush pink. The image is for a slide called "The Oral Lab" with the line "The science of your smile, in plain words." Recreate the style and composition of the attached reference, in Orarito's palette.
</context>

<task>
Create one top-down still-life photograph of overlapping glass petri dishes holding pale liquids, with a glass pipette dropping into the centre dish.
</task>

<shot>
- Camera exactly overhead (flat lay), 100 mm macro lens, f/8, every rim sharp.
- 7 to 8 clear glass petri dishes of different sizes, overlapping and cut off at the frame edges, like the reference.
- Liquids: very pale sage green (the centre dish and two others), soft blush pink (two dishes), warm taupe/mocha (one dish), one almost clear.
- Inside the liquids: small clear bubbles and a few golden oil droplets with bright highlights.
- One slim clear glass pipette enters diagonally from the top right; its tip just touches the liquid in the centre dish, making a tiny ripple.
- Ground: warm linen-white surface (#F1EFE4), smooth, no texture pattern.
</shot>

<lighting>
- Large soft light from directly above and slightly from the LEFT, diffused; a second soft light from below through the surface glows gently through the liquids.
- Light falls on the rims as thin bright highlights; very soft, short shadows fall to the lower right of each dish.
- Warm tone (about 4800 K), high-key, low contrast, gentle colour glow through the liquids.
</lighting>

<constraints>
- No people, no hands, no text, no labels, no logos, no numbers.
- Glass must be physically correct: real refraction, overlapping rims seen through each other, no melted or fused shapes.
- Nothing that looks like blood, bacteria colonies, mould or a medical sample; the liquids look like clean skincare serums.
- Keep the palette: sage, blush, taupe, cream; no bright or cold blue colours.
</constraints>

<output_format>
One photorealistic image, landscape 16:9, at least 2752 × 1536 px. Keep the lower third calm (fewer droplets, softer detail), because the slide's title and line sit there.
</output_format>

<example>
The attached reference is the composition and mood to follow (overlapping petri dishes, pipette from the top right, golden droplets). Change only the colours to the Orarito palette and the frame to landscape 16:9.
</example>
```
