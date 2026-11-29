# Reverse engineering · her Pinterest reference "oral-care lineup on marble" · 29 Nov 2026
Reference saved: docs/07-images/references/ref-oralcare-flatlay-marble-29nov.jpg (848×1264, low-res, AI-made: fake brand text).
Colours below are measured from the pixels (median of an area); ≈ = shadow/texture mixes the value.

## 1 · Inventory (left → right, back → front)
| Object | Where | Material / colour |
|---|---|---|
| Glass bud vase, white lisianthus + baby's breath + eucalyptus | back left, on the table | blush glass ≈ #E4DED7; flowers ≈ #DDDDD1; eucalyptus ≈ #ACAB98 |
| Toothpaste tube, standing on its cap | front of the lineup, left | white tube, mint band ≈ #A4BCAE, rose drawing |
| Electric toothbrush on its charger | centre left | blush pink ≈ #C5A99F (lit side lighter) |
| Water flosser (cordless) | centre right | glossy white ≈ #C3C1C0 |
| Small jar with bamboo lid ("charcoal powder") | right | clear glass, black powder, bamboo ≈ #EED9C1 |
| Floss container (round) | front left | white + mint label |
| 7 floss picks in a row | front centre | white plastic |
| Wooden tongue scraper | front right, diagonal | pale wood ≈ #EFE1D4 |
| Ceramic dish | left, on linen | off-white stoneware |
| Linen napkin, folded loosely | left edge, under the dish | oatmeal ≈ #AFA497 |
| Rolled towel | back right | greige terry ≈ #B8AA9E |
| Marble board (white, grey veins) | carries all the products | ≈ #E3E3E7 (cool) |
| Wall + window | background | warm greige wall ≈ #BBB3A8, bright window at the right edge |

## 2 · Composition
- Product lineup on ONE plane: tall objects in a back row (paste, brush, flosser, jar), small objects in a front row (floss, picks, scraper). Two rows = depth without clutter.
- Height rhythm: tall–taller–tall–short (tube → brush → flosser → jar). The brush is the tallest, slightly left of centre.
- Props frame the lineup: soft things (flowers, linen) at the left, the towel at the right; nothing touches the products.
- Generous empty wall above (about 40% of the frame): space for a headline.
- The marble board sits square to the camera; its front edge runs parallel to the bottom of the frame.

## 3 · Camera
- Eye level just above the counter, about 15–20° downward, NOT a flat lay.
- About a 50 mm look (little distortion, the vertical objects stay straight).
- Aperture about f/5.6–f/8: all products sharp, background wall and window soft.
- Vertical 2:3.

## 4 · Light
- One big soft source: a window at the RIGHT, behind and to the side (bright at the right edge).
- Very low contrast: soft, short shadows falling to the left and slightly forward; no hard shadow edges.
- Slight overexposure (high-key): whites close to clipping, everything airy.
- Cool-neutral overall: the marble reads cool white (#E3E3E7 to #E8E8EA) against the warm wall.

## 5 · What makes it work (keep)
High-key airy light · two rows of objects · one tall hero in the middle · soft props at the edges · one pastel accent (blush) · a calm empty top for words.

## 6 · What is wrong for Orarito (change)
1. AI tells: every label is gibberish ("Brightening Whitening Toothpste", "Nature Presh", "GLOW") and a brand-like word on the brush ("sonicare"). Our rule: no brands, no text.
2. A blank cream band at the top of the image (crop or collage leftover).
3. Cold white marble + mint = generic Instagram spa. Our house look is WARM: travertine, cream plaster, olive, light from the LEFT.
4. Charcoal whitening powder: [her clinical call] it is in the frame as a product; usually left out of a dentist-led lineup.
5. Floss picks lined up like soldiers: looks fake. One pick or a short loose group reads more real.
6. Pink + mint pastels: pink fits the NEW palette (rose #AF837A) but mint does not.

## 7 · Orarito version (prompt, her XML order)
Use: Daily Ritual P1 (page opener) OR the Oral boutique opener. Objects follow HER routine order (brush + paste first → between the teeth → tongue → hyaluronic rinse at another time).

```xml
<persona>Senior still-life photographer, 15 years shooting skincare and oral-care campaigns for luxury houses in the Gulf (Aesop, Le Labo calm); natural light, travertine, objects placed with intention.</persona>
<context_task>Hero still life for a dentist-led oral-care brand: the full daily oral-care ritual lined up like a skincare shelf, in the order it is used. On a honed travertine board on a travertine counter, two rows. BACK ROW, left to right: a matte cream toothpaste tube standing on its cap, printed with the single word "Orarito" in a thin, elegant high-contrast serif (like Cormorant Garamond Light), in warm mocha brown #6B4E37, centred vertically along the tube, small and calm, nothing else printed on it; a soft manual toothbrush with a matte cream handle and a full rounded bristle head, standing in a small travertine cup (the tallest object, just left of centre); a small frosted-glass bottle of pale clear hyaluronic rinse with a rose-tinted (#AF837A) stopper; a cordless water flosser in matte ivory. FRONT ROW, left to right: a round ivory floss container with a short loose strand; three small interdental brushes in a loose fan; a polished copper tongue scraper lying on a diagonal. Props at the edges only: at the left a hand-thrown cream stoneware dish on a loosely folded oatmeal linen napkin and a slim glass vase with one olive branch and two white lisianthus; at the right a rolled greige linen towel.</context_task>
<shot>50 mm lens, eye level just above the counter, 15–20 degrees downward (not a flat lay), f/8 so every object is sharp, background softly out of focus. Vertical 2:3 (or 16:9 for a banner: same layout, wider counter). The upper 40% of the frame is calm cream lime-plaster wall, empty, for a headline. The board's front edge runs parallel to the bottom of the frame.</shot>
<lighting>One large soft window at the LEFT, slightly behind, late-morning light: high-key and airy, whites bright but not clipped; soft short shadows falling to the right and slightly forward; a warm highlight on the copper scraper and on the glass bottle; no hard edges, no flash.</lighting>
<eyes>No people.</eyes>
<teeth>No people.</teeth>
<skin>No people.</skin>
<constraints>The ONLY text in the image is the word "Orarito" on the toothpaste tube, spelled exactly O-r-a-r-i-t-o, one line, no tagline, no other letters. No other text, labels, logos or brand-like words on any object. No charcoal products. No mint or blue colours. No plastic floss picks in a row. No electric toothbrush. Warm palette only: travertine ivory to honey, cream #FEFCF4, oatmeal linen, olive, copper, one rose accent #AF837A. No blank bands, no borders, no collage edges. Photographic, real travertine pores, sharp at full size.</constraints>
<output_format>One photorealistic editorial photograph, vertical 2:3 at least 2000 × 3000 px (or 16:9 at least 2880 px wide for the banner version). If you can't reach that size, say so.</output_format>
```


**29 Nov (her order):** the toothpaste carries the word "Orarito". AI often misspells words: check the spelling letter by letter; if it is wrong, keep the photo and we put the wordmark on in retouch.
