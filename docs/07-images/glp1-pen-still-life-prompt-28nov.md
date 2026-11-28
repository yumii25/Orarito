# GLP-1 article · image that shows the medicine (her order 28 Nov: "not everyone knows GLP-1, put a photo that shows these medicines")
Status: PROMPT for her to generate (Gemini / Flow). No credits spent. No brand, no label, no logo (no medicine brand names on the site).
Story link: the article opens on "the morning coffee tastes different", so the pen sits beside the morning coffee.

```xml
<persona>
You are a senior still-life photographer with 15 years shooting editorial health and beauty stories for Vogue and luxury wellness brands in the Gulf. Your pictures look like real photographs, calm and warm, never clinical stock.
</persona>

<context>
Brand: Orarito, an oral-care platform guided by a dentist. Palette: cream #FEFCF4, linen #F1EFE4, travertine, mocha brown #6B4E37, muted sage #969D7D, soft terracotta #7F4726. The photo opens an article about weekly weight-loss and diabetes injections (GLP-1 medicines) and their quiet effects on the mouth (taste change, dry mouth). The reader must recognise the object at once: a weekly injection pen.
</context>

<task>
Photograph a weekly injection pen lying on a travertine vanity beside a cup of morning coffee and a glass of water.
</task>

<shot>
- 50 mm lens, f/4, camera at about 35 degrees above the surface, landscape frame.
- The pen: a generic, unbranded, matte off-white pre-filled injection pen (the slim kind used once a week), cap on, lying diagonally in the lower-left third, clearly recognisable.
- Beside it: a cream ceramic cup of black coffee (a thin wisp of steam), a clear ribbed glass of water, a small folded linen napkin, one olive sprig.
- Background: soft cream plaster wall, out of focus.
</shot>

<lighting>
- Warm low morning sun from a window on the LEFT (about 4000 K).
- Light falls across the pen and the rim of the cup; soft shadows fall to the RIGHT; olive-leaf shadow pattern on the travertine.
- Gentle highlights on the glass and the pen's matte body, no glare.
</lighting>

<constraints>
- NO text, NO labels, NO logos, NO brand names, NO dose numbers, NO packaging anywhere (the pen body is plain).
- No needle visible, no blood, no syringe, nothing clinical or frightening; no hands.
- Real photography, fine film grain, natural imperfection; keep the palette.
- If you cannot keep the pen unbranded and plain, simplify it rather than inventing markings.
</constraints>

<output_format>
One photorealistic image, landscape 16:9, at least 2752 x 1536 px. Keep the right half calm (wall and travertine), because the article title may sit there.
</output_format>
```

---
# Option B · her reference 28 Nov: injection pen wrapped by a measuring tape
Reference: docs/07-images/references/glp1-pen-tape-reference-28nov.jpg (found online; reference only, not for the site).
Reverse engineering: one injection pen floating on a diagonal from lower-left to upper-right; a cloth measuring tape spirals around the pen and runs off both frame edges; plain flat warm-grey seamless background; soft, even, shadowless studio light; minimal, graphic, lots of negative space in the centre (the headline sits there in the reference). Change for Orarito: our palette (sage tape, cream pen, linen ground), soft window light, NO brand, NO text except the tape's own numbers.

```xml
<persona>
You are a senior still-life photographer with 15 years shooting minimal, graphic editorial images for Vogue health pages and luxury wellness brands. Your images are real photographs with calm light, never 3D renders.
</persona>
<context>
Brand: Orarito, an oral-care platform guided by a dentist. Palette: cream #FEFCF4, linen #F1EFE4, muted sage #969D7D, SAMA olive #606A4D, mocha #6B4E37. The image opens an article about GLP-1 medicines (the weekly weight-loss and diabetes injections) and what they can change in the mouth. Recreate the composition of the attached reference in Orarito's palette.
</context>
<task>
Photograph one weekly injection pen wrapped in a spiralling cloth measuring tape, floating on a diagonal against a calm linen background.
</task>
<shot>
- Keep the reference composition: the pen runs on a diagonal from the lower-left corner towards the upper-right; a soft cloth measuring tape spirals around the pen and flows out of the frame at the top and at the bottom.
- The pen: a generic, unbranded, matte cream pre-filled pen, cap on at the lower end; no label, no window text, no dose numbers.
- The tape: muted sage green (#969D7D) cloth tape with fine dark olive tick marks and plain numbers (the tape's own markings are the only numbers allowed).
- 100 mm lens, f/8, everything sharp; large calm empty space in the centre-left for a headline.
- Background: smooth seamless warm linen (#F1EFE4) with a very subtle paper texture, no horizon line.
</shot>
<lighting>
- Large soft window light from the upper LEFT, diffused; a white bounce card on the right.
- Light falls along the left edge of the pen and the tape's curves; very soft, short shadows fall down and to the RIGHT of the tape's loops.
- Warm tone (about 4500 K), low contrast, matte, no glare.
</lighting>
<constraints>
- NO text, NO logos, NO brand names, NO dose numbers on the pen; the only numbers are the tape markings.
- No needle, no blood, no hands, nothing clinical or frightening.
- Real photography, fine grain; keep the palette (no bright green tape, no grey background).
- If you cannot keep the pen unbranded, simplify it rather than inventing markings.
</constraints>
<output_format>
One photorealistic image, 4:5 portrait, at least 2000 x 2500 px (also make a 16:9 landscape crop-safe version if possible), centre-left kept calm for a headline.
</output_format>
<example>
The attached reference is the composition to follow (pen on a diagonal, measuring tape spiralling around it and out of frame, plain background). Change only the colours to the Orarito palette, the light to soft window light, and remove all branding.
</example>
```
