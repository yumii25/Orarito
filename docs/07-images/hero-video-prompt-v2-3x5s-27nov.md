# Orarito · HERO VIDEO v2 · built as 3 clips × 5 s (her request, 27 Nov) — same world as our photos, identity locked
Nothing generated here; no credits spent. [Don't know]: which video tool she will use, so field names below are generic ("start frame", "reference image", "character/element"); use the closest field in her tool.

## A. How to keep EXACTLY the same world as our photos (5 rules, strongest first)
1. **Start from our own image (image-to-video).** Use one of our generated photos as the START FRAME of each clip. The model then continues that exact room, light and palette instead of inventing a new one. This is the strongest lock.
2. **Chain the clips.** Take the LAST FRAME of clip 1 and use it as the START FRAME of clip 2 (same for 2 → 3). The world and light flow from one clip to the next with no jump.
3. **Place reference ≠ person reference.** When you add a reference image only for the room, write it in the prompt: "Use the reference image ONLY for the environment, light, colours and materials. Do NOT copy the person in it." Best: use a reference with NO person (shot 1 below) for the place.
4. **Repeat the WORLD BIBLE word for word** (block B) at the top of every clip prompt. Same words = same world.
5. **Same settings every clip:** same model, same aspect ratio (16:9), same resolution, same motion strength (low), and the same seed if the tool offers one.

## B. WORLD BIBLE (paste at the top of EVERY clip, unchanged)
```
WORLD: a calm luxury spa bathroom-lounge in morning light, with the mind of a science lab. Sculpted cream plaster walls with soft arches, a tall arched window on the LEFT, a potted olive tree beside it, honed travertine and white marble surfaces, linen textiles, ribbed glass, brushed champagne-metal accents. Palette: cream #FEFCF4, linen #F1EFE4, warm beige, bronze-mocha shadows #6B4E37, sage-green olive leaves #8B9974.
LIGHT: soft low morning sun from the arched window on the LEFT, warm (about 3500–4000K), wrapping the subject; soft shadows fall to the RIGHT and slightly behind; olive-leaf shadows dappled on the walls. Low contrast, lifted warm blacks, no harsh highlights, no blue light, no flash.
CAMERA: 24 fps, 16:9, cinematic, shallow depth of field (f/2–2.8), very slow movement only (max 3% push-in), no handheld shake, no orbit, no fast moves, film-like fine grain.
RULES: no text, no logos, no brand names or labels; no dental chair or instruments; anatomically correct hands (5 fingers, short nude nails); modest clothing in cream/linen tones. Keep the environment IDENTICAL to the start frame and reference: do not change the room, the window side, the materials or the colours.
```

## C. IDENTITY LOCK (paste in every clip that has a person)
```
IDENTITY LOCK: this is the SAME woman as in the character reference image. Keep her face, face shape, eyes, eyebrows, nose, lips, teeth, skin tone, skin texture, age, hair (colour, length, style) and clothing EXACTLY the same from the first frame to the last. Do not beautify, de-age, slim or change her features. Do not add or remove accessories. No morphing.
EYES: real catchlights from the window, natural moisture; she looks where the prompt says (not at the camera unless stated).
TEETH (when visible): natural shade VITA A1–A2 (warm ivory, never paper-white), slight translucency at the edges, faint natural texture, lateral incisors slightly smaller than the centrals, natural saliva sheen, coral-pink scalloped gums with pointed papillae; no veneer look, no perfect symmetry.
```

## D. THE 3 CLIPS (5 s each = 15 s, loops)
| Clip | Start frame | References | What happens (prompt after the WORLD BIBLE) | Last frame (keep it for the next clip) |
|---|---|---|---|---|
| **1 · 0–5 s · THE SPACE → THE SHELF** | a NEW still of the empty room (no person). If none exists yet, use `hero-smile-01.jpg` as PLACE reference only, with rule A3 | place reference only | "Open on the empty room: the arched window on the left, the olive tree, morning light. Olive-leaf shadows drift slowly across the plaster. The camera pushes in very slowly toward a honed marble floating shelf on the right wall: three unbranded frosted-glass skincare bottles, a ribbed-glass cup, and standing among them a brushed champagne-metal toothbrush with soft white bristles, as precious as the serums. In the last second a woman's hand (short nude nails) enters from the right and gently lifts the toothbrush, like picking up her favourite serum." | close-up of the hand holding the metal toothbrush by the shelf |
| **2 · 5–10 s · THE MIRROR** | last frame of clip 1, OR `hero-smile-01.jpg` | character: `hero-smile-01.jpg` (woman early 30s, no hijab) + IDENTITY LOCK | "The same hand belongs to a woman in her early 30s (character reference) standing at a travertine vanity with a round mirror, cream linen top, dark hair loosely tied. She finishes brushing, puts the metal toothbrush down, and smiles at her reflection: a small, real laugh, natural teeth. We see her slightly from the side and in the mirror. She looks at the mirror, never at the camera. Window light from the left wraps her face." | her soft smile in the mirror |
| **3 · 10–15 s · EVERY AGE (for you, for her, for us)** | `hijabi-closeup-01.jpg` (her own photo) | characters: `hijabi-closeup-01.jpg` (woman late 30s, linen hijab) + `longevity-60s-01.jpg` (woman 60s, silver hair) + IDENTITY LOCK for EACH | "Two women sit together on a travertine bench by the arched window with small ribbed-glass cups of coffee: the woman in the linen hijab (reference 1) laughs warmly toward her friend; the woman in her 60s with silver hair (reference 2) turns to the camera and breaks into an easy, confident smile, the only look into the lens in the whole film. Olive-leaf shadows on the wall behind them. Keep both identities exactly as their references." | the 60s woman smiling at camera, room behind → loops back to clip 1 |

## E. Tips
- If a clip changes a face: regenerate THAT clip only, same seed if possible, with the identity reference added again.
- Two people in one clip (clip 3) is the hardest for identity. If faces drift, split clip 3 into 3a (hijabi woman, 2.5 s) and 3b (60s woman, 2.5 s) and join them with a hard cut, like SAMA.
- SAMA cuts every 2–3 s [Seen]; inside each 5 s clip you can add one hard cut in editing to keep that rhythm.
