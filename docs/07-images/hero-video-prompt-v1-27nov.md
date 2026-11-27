# Orarito · Desktop HERO VIDEO · detailed prompt v1 (27 Nov 2026) — for her to generate (nothing generated here, no credits spent)
Mirrors SAMA's hero [Seen, research/sama/SAMA-motion-instructions.md §2]: silent background video, ~6 scenes, HARD CUTS every 2–3 s, loops; headline and button sit still on top; on mobile a still photo replaces it (`hero-smile-01`).
Story (our aim): the beauty routine meets the mouth: morning light → skincare and the toothbrush on the same shelf → women of different ages caring for their smile → the evening ritual → back to the light. "The aesthetic and wellness duo"; "for you, for her, for us".
Characters: reuse OUR existing faces as identity references (attach the image in the tool's reference slot): `public/img/hero-smile-01.jpg` (woman early 30s, no hijab), `public/img/hijabi-closeup-01.jpg` (her own photo, woman late 30s in a linen hijab), `public/img/longevity-60s-01.jpg` (woman in her 60s, silver hair). 2K originals are in her Magnific project.
[Don't know]: the exact metallic toothbrush from the Rhode campaign she mentioned. Send me that image and I will match it exactly; until then the prompt describes a "brushed champagne-metal toothbrush".

---

## MASTER PROMPT (paste first, or as the style/system block)
```xml
<persona>
You are an award-winning beauty and wellness film director and director of photography, 20 years shooting campaigns for luxury skincare houses and wellness clinics. Your signature: calm, editorial, warm natural light, real women, nothing staged or glossy.
</persona>

<context>
Orarito is an oral-care platform led by a dentist: "oral skincare" + longevity, for women in the GCC. The film is the silent background of the website's hero, behind the headline "The new beauty ritual is happening in your mouth." Visual world: a calm spa in morning light with the mind of a science lab, like opening a luxury magazine. Set: sculpted cream plaster walls, soft arches, travertine and honed white marble, linen, an olive tree in an arched window, ribbed glass, brushed champagne-metal accents. Palette: cream #FEFCF4, linen #F1EFE4, warm beige, bronze-mocha shadows #6B4E37, a touch of sage green #8B9974 from the olive leaves.
</context>

<task>
Create a silent 15-second loop of 6 shots joined by HARD CUTS (no crossfades, no zooms between shots), each 2–3 seconds, that tells: the beauty routine finally includes the mouth.
</task>

<look_and_light>
- One shared light for every shot: soft morning daylight from a large arched window, camera-left, low and warm (about 3500–4000K), wrapping the subject; gentle shadow falls to camera-right and slightly behind; olive-leaf shadows dappled on the walls and shelf.
- Low contrast, lifted warm blacks, no harsh highlights, no blue hospital light, no flash.
- Lens: 50 mm and 85 mm, f/2–f/2.8, shallow depth of field, creamy background; 35 mm only for the wide space shot.
- Camera: locked-off or a very slow push-in (max 3% over the shot), no handheld shake, no orbiting, no fast moves.
- 24 fps, 16:9, 1920×1080 or higher, film-like fine grain, natural skin texture.
</look_and_light>

<people>
- Real women from the Gulf/Arab world, natural and confident, never posed like stock models. Hair: dark, natural. Make-up: minimal, dewy skin, visible real skin texture and pores.
- Eyes: real catchlights from the window, natural moisture; not everyone looks at the camera: at most one person meets the lens, the others look at the mirror, the shelf or each other.
- Teeth (when visible): natural shade VITA A1–A2 (warm ivory, never paper-white), slight incisal translucency, faint perikymata, lateral incisors a little smaller than the centrals, natural saliva sheen, scalloped coral-pink gums with pointed papillae between the teeth; no veneer look, no perfect symmetry.
- Clothing: cream, linen, oatmeal, soft knit; modest necklines; the hijabi woman in a linen hijab draped naturally.
</people>

<constraints>
- No text, no logos, no brand names or labels on any bottle, tube or brush.
- No dental chair, no instruments, no blood, nothing clinical in this film.
- No exaggerated laughing, no suggestive moments, no bathrobe falling open.
- Hands: anatomically correct, 5 fingers, natural nails (short, nude polish).
- Products: unbranded frosted-glass serum bottles, a ribbed-glass cup, a brushed champagne-metal toothbrush with soft white bristles, a strand of white floss.
- If you cannot do something exactly, say so instead of inventing.
</constraints>

<output_format>
6 shots, in this order, hard cuts, total 15 s, seamless loop (shot 6 cuts back to shot 1).
</output_format>
```

## THE 6 SHOTS (generate each as its own clip of ~5 s, then trim to 2–3 s)
| # | Duration | Shot | Character / reference | Detailed prompt |
|---|---|---|---|---|
| 1 | 2.5 s | Wide, the SPACE | no person | 35 mm, locked-off. An empty cream plaster room with a tall arched window camera-left, a potted olive tree beside it, a honed marble floating shelf on the right wall. Morning sun enters low and warm; olive-leaf shadows drift very slowly across the plaster and the shelf. Calm, silent, nothing moves except the shadows. |
| 2 | 2.5 s | Close, the SHELF (the idea of the brand) | hands only | 85 mm, slow 2% push-in. On the marble shelf: three unbranded frosted-glass skincare bottles, a ribbed-glass cup, and standing among them a brushed champagne-metal toothbrush, as precious as the serums. A woman's hand (natural nude nails) enters from the right and lifts the toothbrush gently, like picking up her favourite serum. Window light rakes across the glass and the metal; soft reflections, no glare. |
| 3 | 2.5 s | Medium close, the MIRROR | woman early 30s, no hijab: `hero-smile-01` | 50 mm. She stands at a travertine vanity, seen slightly from the side and in the round mirror, cream linen top, hair loosely tied. She has just finished brushing and smiles at her reflection, a small real laugh, natural teeth (A1–A2, translucent edges). Window light from the left wraps her face; catchlights in both eyes; shadow falls softly to the right. She looks at the mirror, not the camera. |
| 4 | 2 s | Macro, THE SPACE BETWEEN | hands only | 100 mm macro, locked-off. Two hands hold a fine strand of white floss in a C-shape, backlit by the window so the strand glows; dust motes in the light; cream background out of focus. Elegant and precise, like a skincare texture shot. No teeth, no mouth. |
| 5 | 2.5 s | Medium, MORNING COFFEE | woman late 30s in a linen hijab: `hijabi-closeup-01` | 50 mm. She sits on a travertine bench by the arched window with a small ribbed-glass coffee, turns her head and laughs warmly at someone off-camera (not at the lens). Linen hijab draped naturally, soft window light on her cheek, olive-leaf shadows on the wall behind. Natural teeth visible in the laugh (A1–A2). |
| 6 | 3 s | Close-up, EVERY AGE | woman in her 60s, silver hair: `longevity-60s-01` | 85 mm, very slow 2% push-in. She looks straight into the lens (the only shot that does), then breaks into an easy, confident smile; silver hair, fine lines kept, natural teeth with realistic age (slight shade variation, gums natural), warm window light from the left, catchlights alive. Ends on her smile → hard cut back to shot 1 (loop). |

## Notes for her
- Order and timing mirror SAMA's hero (6 scenes, 2–3 s, hard cuts, loop).
- The teen with braces is NOT in this film (she belongs to the braces hub, agreed casting).
- Price: [Don't know] until checked in the tool she uses; 6 clips × the tool's price per 5 s clip. Nothing is generated without her yes.
