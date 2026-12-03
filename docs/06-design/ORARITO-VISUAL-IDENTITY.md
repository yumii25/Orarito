# ORARITO · Visual Identity (web)
Version 1 · 3 Dec 2026 · Source: the live site code (read by Claude Code, 3 Dec) + the founder's colour rules (2 Dec).
Rule: when this file and a brief disagree, ask the founder. When a value says NOT FOUND, do not invent one: say so.

---

## 1. Logo
Header and footer: `public/brand/orarito-logo-main-mocha.svg` (ORARITO + ORAL SKINCARE · LONGEVITY). Header 26px high (desktop and phone), footer 40px. Never type the word "Orarito" in a font as the logo.

## 1b. Fonts
All fonts are self-hosted (next/font/local, `src/lib/fonts.ts`). No Google Fonts link on the site.

| Font | Use | Files |
|---|---|---|
| Cormorant Garamond (variable 300–700) | titles, caps labels, italic lines, big numbers | `src/fonts/cormorant/cormorant-400-normal.woff2`, `cormorant-400-italic.woff2` |
| Source Sans 3 (variable 200–900) | body text, small text, buttons | `src/fonts/source-sans/source-sans-var.woff2` |
| Markazi (400/500/600) | Arabic serif | `src/fonts/markazi/` |
| IBM Plex Arabic (300/400/500) | Arabic sans | `src/fonts/plex-ar/` |
| Signature script (400) | signature only | `src/fonts/signature/` |

Confirmed 3 Dec: the "cormorant" files are Cormorant Garamond (`src/lib/fonts.ts` line 5). Outside design tools: use Cormorant Garamond.

## 2. Type scale (desktop / phone)

| Element | Font · weight | Size | Line height | Letter spacing |
|---|---|---|---|---|
| Article hero title (Oral Lab) | Cormorant 300 | 58 / 34 | 1.08 | 0 |
| Ritual hero title | Cormorant 300 | 64 / 36 | 1.06 | 0 |
| Hero dek (line under the title) | Cormorant 300 | 23 / 18 | 1.375 | 0 |
| Section title (h2), articles and Ritual | Cormorant 300 | 46 / 32 | 1.1 | 0 |
| Italic key word in a title | same size as its line, italic, key-word colour | — | — | — |
| Small caps label | Cormorant 600, UPPERCASE | 15 / 15 | 1.3 | .14em |
| Question line above an h2 | Cormorant 300 italic | 22 / 20 | NOT FOUND | — |
| Pull line / striking line | Cormorant 300 italic | 38 / 26 | 1.2 | — |
| Line on a colour bar (bridge, question) | Cormorant 300 italic | 28 / 21 | 1.375 | — |
| Big number on a colour bar ("01") | Cormorant 300 | 72 / 48 | 1 | — |
| Big stat in a card | Cormorant 300 | 68 / 48 | 1.02 | — |
| Body text | Source Sans 300 | 19 / 17 | 1.625 | — |
| Small text, sources | Source Sans | 13 / 13 | NOT FOUND | — |
| Button text | Source Sans 600, UPPERCASE | 14 / 14 | — | .16em |

"Scene" lines (short italic pictures in articles): NOT FOUND in the code. Use the question-line style (22 / 20, italic).

## 3. Colours
All colours are CSS variables named `--color-<name>`.

| Name | Hex | | Name | Hex |
|---|---|---|---|---|
| cream (page base) | #FEFCF4 | | ivory | #E7D5C3 |
| linen / stone | #F1EFE4 | | sandlight | #D4BBA4 |
| khaki | #D2CEAB | | sand | #B18D6C |
| sage | #8B9974 | | sagegreen | #969D7D |
| samaolive | #606A4D | | palesage | #E3E6D6 |
| mocha | #6B4E37 | | olive-dark | #5E4234 |
| terracotta | #7F4726 | | oliveaccent | #6F6B57 |
| rose | #AF837A | | taupe | #765744 |
| ink (text) | #2A231B | | muted | #6B6058 |
| divider | #E6E3D3 | | on-olive-muted | #F1EFE4 |

Extra values used in the founder's chapter system (not variables): #F6EBE6, #E8CFC4, #D3AFA6, #8A5F57, #F3E9DE, #BE9F86, #E3DFC4, #EFE6DA, #DCCFC0, light sand key word #E6D9B0.

### Colour rules
1. The page base is cream #FEFCF4 with the paper texture, everywhere.
2. Not a green page: sage/green appears once per page at most.
3. Each chapter or section has its own family of 3 close light tones: very light base + main + accent + a key-word colour. Never one flat colour for a whole chapter. Never a pink family next to a dark green.
4. Chapters are divided by wide textured colour bars: chapter number + caps label (or a bridge line), in the chapter's main tone.
5. One rich "moment" per page only (mocha or terracotta). Never two.
6. Emphasis comes from the key-word colour, a big number or a photo, never from an extra loud background.
7. Key word rule: in every title one word is italic and in a different colour from its line.
8. Rose #AF837A: thin icons and small details only (site: `.sense-chip` icons, the hyaluronic-acid bar).
9. Taupe #765744: thin lines, small numbers, `.band-taupe` and key words on `.band-leaf` / `.band-onyx`. Never body text.
10. Every light cream surface carries the paper texture. Form fields stay plain.
11. No exclamation marks.

### Chapter tones (as on the Ritual pages)

| Use | Base | Main | Accent | Key word |
|---|---|---|---|---|
| Toothpaste / intro (cream family) | #FEFCF4 | #E7D5C3 | #D4BBA4 | #7F4726 |
| Blush family | #F6EBE6 | #E8CFC4 | #D3AFA6 | #8A5F57 |
| Sand family | #F3E9DE | #D4BBA4 | #BE9F86 | #7F4726 |
| Linen / khaki family | #F1EFE4 | #E3DFC4 | #D2CEAB | #6F6B57 |
| Warm ivory family | #FEFCF4 | #EFE6DA | #DCCFC0 | #7F4726 |

## 4. Surfaces (cards and moments)

| Surface | Background | Key word on it |
|---|---|---|
| Sage card `.c-sage` | #7C8466 + layer rgba(84,94,66,.52) + sage plaster texture, cream text | #F0E6DB |
| Stone card `.c-stone` | #F1EFE4 | #7F4726 |
| Khaki band | #D2CEAB | — |
| Mocha moment | #6B4E37 + mocha paper texture, cream text | #E6D9B0 |
| Terracotta moment | layer rgba(58,28,12,.28) over terra-shadow texture | #F0D9B5 |

## 5. Textures
No blend mode anywhere: plain background-image layers.

| Texture | File | Size | How |
|---|---|---|---|
| Paper (page + header) | `public/img/texture-paper-cream.jpg` (704×704) | 352px | repeat |
| Paper shade (cream/linen surfaces) | `public/img/shade-paper.webp` (352×352) + wash rgba(255,170,0,.03) | 352px | repeat |
| Linen shade | `public/img/shade-linen.webp` (512×512) | 512px · Ritual cards 420px | repeat |
| Sage plaster | `public/img/texture-sage-plaster.jpg` (720×1200) | cover | under rgba(84,94,66,.52) |
| Mocha paper | `public/img/texture-paper-mocha.jpg` (704×704) | 352px | repeat |
| Terracotta shadow | `public/img/texture-terra-shadow.jpg` (639×789) | cover | under rgba(58,28,12,.28) |
| Others (cover) | terra-deep, terra-clay, sand-sage, canvas-olive, onyx-pale (`public/img`) · green-onyx.webp, leaf-shadow-wall.webp (`public/textures`) | cover | — |

Copies of all textures: `export-for-design/` on the founder's computer (ignore the 3 duplicate `pvd-*` files). The originals are in `public/img/` in this repo.

## 6. Layout (desktop / phone)

| Item | Value |
|---|---|
| Space between sections | none: each section's own padding does the spacing |
| Max width | article blocks 1024px · article hero text 896px · Ritual blocks 896px · pull line 768px |
| Side padding | 24px desktop and phone |
| Article block padding (top/bottom) | 96px / 64px |
| Ritual header padding | 112px / 80px |
| Ritual block body padding | 80px / 56px |
| Pull-line band padding | 64px / 48px |
| Colour bar | min height 150px / 120px · 24px sides · 24px top/bottom inside · gap number → line 32px / 20px |
| Card corner radius | 28px |
| Photo corner radius | 28px |
| Card padding | stat cards 32px / 24px · Tonight cards 24px · routine steps 20px · compare cards 28px / 24px |
| Card shadow | 0 10px 30px rgba(42,35,27,.10) |

## 7. Buttons
All rectangular: no rounded corners.

| Button | Look | Size | Text | Hover |
|---|---|---|---|---|
| `.btn-closing` (end of articles + Ritual) | bg #FEFCF4, text #2A231B, no border | min height 54px, padding 0 40px | Source Sans 600 14px, .16em, UPPERCASE | bg #D2CEAB |
| `.btn-rect` (light sections) | transparent, text + 1px border #2A231B | min height 46px, padding 0 28px | 600 13px, .14em | #6B4E37 |
| `.btn-sama` | adds a pulse ring (every 3.2s) and a shine sweep (every 4.5s) | — | — | — |

## 8. Motion (SAMA)

| Item | Value |
|---|---|
| Text | fades up from 68px · 1.25s · ease · once |
| Stagger | 150ms steps (Tonight cards 100ms) |
| Headings | the 500ms delay applies only to headings with delay 0; article h2s use 150ms |
| Photos | fade only, no rise |
| Curtain wipe | background-attachment fixed + cover · desktop only (≥768px), off on phones · used on the Home page only |
| Reduced motion | everything shows at once |

## 9. Photos
- Only approved photos: no stock, no invented people.
- Never place text over a face. Faces stay clear.
- Photos fade in only, corner radius 28px.
- No new illustrations, drawings, charts or icons that are not already on the site.

## 10. Prototype banner (not part of the design)
- The mocha bar above the menu ("Prototype · draft content · not for public use", #6B4E37, cream 12px text, `src/components/Shell.tsx`) shows only while `NEXT_PUBLIC_PROTOTYPE_MODE` is not "off".
- Never copy it into a design.
- Status 3 Dec: reported removed on www.orarito.app (not verified), still shown on orarito.vercel.app.
