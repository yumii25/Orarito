# GLP-1 chapter · image list (her order 28 Nov: "it needs photos… a lot of studies and it's boring")
One image per block, in story order. She generates (Flow / Gemini). No credits spent by Claude. All: Orarito palette (cream, linen, travertine, sage, SAMA olive, mocha, terracotta), soft window light from the LEFT, shadows to the RIGHT, real photography, fine grain, NO text, NO brand, NO medicine packaging, nothing clinical or frightening. Format 4:5 portrait, at least 1600 x 2000 px (sits beside the text).

Shared XML head for every prompt:
<persona>Senior editorial photographer, 15 years shooting quiet, cinematic health and beauty stories for Vogue and luxury wellness brands in the Gulf; real people and real objects, never stock.</persona>
<context>Orarito, an oral-care platform guided by a dentist. This photo illustrates one moment of an article about GLP-1 medicines (weekly weight-loss and diabetes injections) and the mouth: dry mouth, acid reflux, taste, breath, teeth. Palette: cream #FEFCF4, linen #F1EFE4, travertine, sage #969D7D, SAMA olive #606A4D, mocha #6B4E37, terracotta #7F4726.</context>
<constraints>No text, no logos, no brand names, no medicine packaging or pens visible unless asked, no blood, nothing clinical, real skin texture, natural eyes with catchlights (not staring at camera unless asked), keep the palette.</constraints>

| # | Block | Image (task + shot + light) |
|---|---|---|
| 1 | The moment, "3 a.m. A dry tongue" | A woman (early 30s, Gulf, dark hair loose) sitting up in bed at night in cream linen sheets, one hand on her throat, eyes half-closed; a glass of water on a travertine bedside table catching moonlight-blue window light from the LEFT, the rest warm lamp glow; 50 mm, f/2, intimate, quiet. |
| 2 | The trend and the silence, "Twelve trials. Not one looked inside" | Still life: a neat stack of closed research journals and printed papers tied with linen ribbon on a travertine desk, a magnifying glass resting on top, NOT looking at anything; an empty space where a mouth/teeth model would be; 50 mm from 35°, morning light LEFT. (Idea: the studies, and the gap.) |
| 3 | Reflux, "A slower stomach. A sour night" | A woman lying on her side in bed, propped on two extra pillows (head raised), hand resting on her upper stomach; a half-finished late dinner plate on a tray at the edge of frame; warm low lamp light from the LEFT, deep soft shadows; 35 mm, calm, not distressed. |
| 4 | Dry mouth, "More water than ever. Still dry" | Close-up: a woman's hand reaching for the third glass of water on a linen tablecloth, two empty ribbed glasses beside it, a small dish of sugar-free gum pieces; macro 85 mm, f/2.8; bright midday window light LEFT, glass reflections. |
| 5 | Taste, "Same cup. Same beans. A different coffee" | A woman's face in profile at the morning window, eyes closed, lips just leaving a cream ceramic coffee cup, a tiny puzzled pause in her brow; steam in back-light; 85 mm, f/2; golden morning light LEFT. |
| 6 | Breath, "Same brush. Same paste. A different breath" | A woman at a travertine bathroom sink, toothbrush in hand, pausing to check her breath discreetly into a cupped hand, eyes looking at her reflection (reflection logic correct); soft diffused window light LEFT; 50 mm. |
| 7 | Teeth, "The honest worry is the acid" | Still life: a glass of sparkling water with a lemon slice and a small dish of sliced citrus on wet travertine, a single natural tooth-shaped white pebble beside them; macro 100 mm, f/5.6; crisp side light LEFT, long soft shadows RIGHT. (Acid + enamel, without showing teeth.) |
| 8 | Tonight, "close the kitchen three hours before bed" | A calm evening kitchen: a clean travertine counter, a wall clock showing 9 o'clock (hands only, no numbers), a covered dish and a glass of water, a linen towel folded, the kitchen light dimmed and a warm lamp in the next room; 35 mm, wide, peaceful. |

Priority if only three: #1 (the moment), #3 (reflux), #5 (taste).

---
## Image 1 · FULL PROMPT (her order 28 Nov: very detailed, with one of our models; new look, not the usual reference set)
Identity reference to upload: docs/07-images/generated/dyson-story-portrait-v1-flow.jpg (her pick 28 Nov: a face not yet used on the site; use her FACE only, ignore the device in her mouth). (First choice hero-smile-01 rejected: used too often.)
```xml
<persona>
You are a senior editorial photographer with 15 years shooting quiet, cinematic night-time health and beauty stories for Vogue and luxury wellness brands in the Gulf. You light with practical lamps and window light only, and you photograph real people, never stock.
</persona>
<context>
Orarito is an oral-care platform guided by a dentist. This photo opens an article about GLP-1 medicines (the weekly weight-loss and diabetes injections) and the mouth. The first moment of the story: it is 3 a.m., she wakes with a dry tongue and a taste she cannot name. Palette: cream #FEFCF4, linen #F1EFE4, travertine, mocha #6B4E37, muted sage #969D7D, soft terracotta #7F4726. The woman is the woman in the attached identity photo.
</context>
<task>
Photograph the woman from the identity photo sitting up in bed at 3 a.m., awake, with a dry mouth.
</task>
<shot>
- She sits up against cream linen pillows, the sheet gathered at her waist, wearing a loose cream linen sleep shirt; her dark hair, pulled back, has loosened at night, a few strands across her cheek.
- One hand rests lightly at the base of her throat; her lips are slightly parted and dry; her other hand is reaching toward a glass of water on the bedside table.
- Bedside table: honed travertine, a ribbed glass of water half full, a small ceramic dish, a closed linen-bound book; nothing else.
- Composition: 4:5 portrait, 50 mm lens, f/2, camera at her eye level from the foot-corner of the bed; she sits in the left two-thirds, the glass in the right third; calm empty dark wall above her head.
- Background: a cream plaster wall with a soft arched niche, almost in darkness.
</shot>
<lighting>
- Cool moonlight-blue light falls from a tall window on the LEFT, across her face, shoulder and the sheet; it catches the rim of the water glass.
- A very low warm lamp (about 2700 K) glows from the bedside on the RIGHT, giving a faint warm edge to her cheek and the glass.
- Shadows fall to the RIGHT and down the folds of the sheet; the room stays dark and quiet, no harsh highlights.
</lighting>
<eyes>
- Her eyes are open, a little heavy with sleep, looking down toward the glass, NOT at the camera.
- Real, natural eyes: soft catchlights from the window, natural lashes, relaxed lids; the expression is quiet puzzlement, not fear or pain.
</eyes>
<face_and_skin>
- Same woman as the identity photo: same face shape, strong dark eyebrows, brown eyes, nose, skin tone and dark hair. Use ONLY her face from the identity photo; ignore the device and anything in her mouth there.
- Real skin texture with visible pores and a faint night shine; no makeup; lips natural, slightly dry; teeth not shown.
- Hands natural, short clean nails.
</face_and_skin>
<constraints>
- No text, no logos, no brand names, no medicine, no injection pen, no phone screen, nothing clinical or frightening, no blood.
- Mood: intimate and calm, a real moment many women will recognise.
- Keep the palette; the only cool tone is the moonlight.
- If you cannot keep her identity from the identity photo, say so rather than inventing a different face.
</constraints>
<output_format>
One photorealistic image, 4:5 portrait, at least 1600 x 2000 px, editorial quality, fine film grain.
</output_format>
<example>
Think of a still from a quiet European film: a woman awake in the blue hour, a glass of water catching the light, nothing explained, everything felt.
</example>
```

---
## Image 1 · v1 received 28 Nov (her generation) + her edit request
v1 shown in chat (the file has not reached the repo yet). Her note: make it more dramatic: cracked dry lips, visible dryness/dullness on the face, the water glass right beside her. Edit prompt (keep everything else):
```
Edit this exact photo. Keep the same woman, face, hair, pose, linen shirt, bed, travertine table, window, arch and the blue-moonlight + warm-lamp lighting exactly as they are.
Change only:
1. Lips: visibly dry and dehydrated: fine vertical cracks, a few flaky lifted edges, matte (no gloss), slightly paler than now, a faint dry line at the corners. Realistic, not bloody, not wounded.
2. Skin: a dehydrated night look: dull and matte (no glow), slightly paler, faint fine dryness lines on the cheeks and under the eyes, very tired eyes with a slight shadow. Keep her real skin texture and freckles. Not sick, not grey.
3. Water: move the ribbed glass closer, right beside her, on the table edge at her hand, about two-thirds full, with a few condensation drops; her fingers just touching it. A second empty glass behind it.
4. Mood: more dramatic: deepen the shadows on the RIGHT side of the room and the wall, keep the moonlight on her face and lips so the dry lips are the brightest detail; slightly cooler overall.
Do not add text, logos, medicine or a phone. Keep it 4:5, photorealistic, fine grain.
```

---
## Pen still · reverse-engineered from her reference (28 Nov): a hand pinching the belly, a syringe, warm low sun
Her reference: close-up of a hand holding an insulin-type syringe at a pinched belly, golden side light, deep shadows. Change for Orarito: GLP-1 medicines come in a prefilled PEN (not a syringe), unbranded, our palette, the needle not touching skin (calm, not clinical). Prompt in chat 28 Nov (same text below).
