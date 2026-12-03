# Oral Lab · "The Oral Hormone Gateway" · Claude Design · v1.3 · 3 Dec 2026

STATUS: v1.3 APPROVED by the founder on 3 Dec ("Yes"). NEXT: build it EXACTLY in the site code on a branch (CLAUDE.md work loop rule 7), then before/after screenshots, then her yes before main.

- Canvas (Claude Design, open in claude.ai): https://claude.ai/artifact/K6fu3qHL1qi9SdjVaHMW6r (Desktop 1440 + Phone 390)
- Design source: `design-source.dc.html` (the canvas's main artboard). Its `/_blob/...` links are canvas uploads; map them to the repo files below.
- Text: the founder's brief text, word for word (source: claude.ai Project doc `claude/orarito-topic-hormones-draft-2dec.md` → final brief of 2 Dec). Never change a word.
- Visual rules: `docs/06-design/ORARITO-VISUAL-IDENTITY.md`.

## MOTION: EXACTLY the site's (her order 3 Dec: "I want the exact same motions")
Build it as an Oral Lab article page like the GLP-1 and Sensitivity pages (`src/app/[locale]/health/[slug]/`), and use ONLY the motion those pages already use. No new animation, no new timing.
- Site-wide reveal: `src/components/SiteMotion.tsx` (text rises 68px and fades in over 1.25s, ease, once, 150ms apart; photos fade only; photos already on the first screen stay still; reduced motion = everything shows at once).
- Blocks that need their own timing: `src/components/Reveal.tsx` (`.fx`), with the same values as the GLP-1 page.
- Article h2: 150ms (not 500ms). No curtain wipe on this page (the site uses it on Home only, desktop only).
- Colour bars, bridge lines, the cycle line, the pull card, the mocha quote and the Whisper It card: the same reveal as the matching blocks on the GLP-1 / Sensitivity / Ritual pages.
- Check before showing her: the page's motion side by side with the GLP-1 page (same timing, same order).

## Images (in `images/`)
| File | Where | Notes |
|---|---|---|
| cover-hormones-gauge.jpg | Cover, full width under the title band, 16:9 | founder's image, 3 Dec |
| block5-pregnancy-4x5.jpg | Block 5 Pregnancy, right column, 4:5 | cropped around the hands and belly |
| block6-menopause-tea.jpg | Block 6 Menopause, left column, 3:4 | no text over the face |

## Canvas uploads → repo files
| In the design source | Repo file |
|---|---|
| texture-paper-cream (`.pp`, page) | public/img/texture-paper-cream.jpg |
| shade-paper + rgba(255,170,0,.03) (`.tx`) | public/img/shade-paper.webp |
| shade-linen (`.ln`, Block 7 card) | public/img/shade-linen.webp |
| sage plaster under rgba(84,94,66,.52) (`.sg`) | public/img/texture-sage-plaster.jpg |
| mocha paper (`.mo`, Block 8) | public/img/texture-paper-mocha.jpg |
| fonts | src/fonts/cormorant/*, src/fonts/source-sans/source-sans-var.woff2 |
| logo | public/brand/orarito-logo-main-mocha.svg |

## Layout v1.3 (each chapter its own shape; max 2 pull cards; never the same layout twice in a row)
| Block | Layout |
|---|---|
| 0 Cover | title band, full-width HORMONES photo, sand strip (as v1.2) |
| 1 What we hear | one column, rule, striking line (as v1.2) |
| 2 Two hormones | title left / body right; striking line large centred italic on cream, NO card |
| 3 Puberty | ONE centred column (~760px): title, scene, body; thin short rule + big centred italic striking line, NO card |
| 4 Your cycle | editorial moment: striking line very large (54 / 33), full width on #D4BBA4 right under the bar; then title + scene left / body right |
| 5 Pregnancy | photo LARGE LEFT (half width, 4:5); right: title, scene, the ONLY pull card (#E3DFC4); body in 2 columns below |
| 6 Menopause | mirror: text LEFT, tea photo RIGHT; dry-mouth tips one per line with small rose #AF837A dots; striking line as a slim full-width #DCCFC0 band |
| 7–9 | as v1.2 |
Phone 390: one column; photos come right after their chapter bar.

## Surfaces
| Block | Surface | Photo | Motion |
|---|---|---|---|
| 0 Cover | ivory #E7D5C3 band (key word #7F4726) + photo + sand #D4BBA4 strip | HORMONES gauge | fade-up; photo fade only; no curtain (site: Home only) |
| 1 What we hear | cream; bridge on ivory bar | — | fade-up 68px / 1.25s / 150ms |
| 2 Two hormones | cream; pull card ivory | — | same |
| 3 Puberty | bar #E8CFC4 "01"; base #F6EBE6; card #E8CFC4 + accent #D3AFA6; key #8A5F57 | — | same |
| 4 Your cycle | bar #D4BBA4 "02"; base #F3E9DE; card #D4BBA4 + #BE9F86; key #7F4726 | — | same |
| 5 Pregnancy | bar #E3DFC4 "03"; base #F1EFE4; card #E3DFC4 + #D2CEAB; key #6F6B57 | pregnancy | photo fade only |
| 6 Menopause | bar #EFE6DA "04"; cream; card #EFE6DA + #DCCFC0; key #7F4726 | tea woman | photo fade only |
| 7 Your Chapter Plan | bridge on #DCCFC0 bar; stone card #F1EFE4 (linen shade), six items as a menu | — | fade-up |
| 8 Closing quote | MOCHA #6B4E37 + mocha paper, key word #E6D9B0 (the only mocha) | — | fade-up |
| 9 Whisper It | sage #7C8466 + overlay + plaster (the only green); `.btn-closing`; sources 13px | — | button: none |

## Decisions (3 Dec)
- Site code values win over the brief where they differ.
- Body text 19px desktop / 17px phone (site). Brief said 17px; founder has not chosen; site value kept.
- Bridge lines and pull lines fully italic (site); key word by colour.
- Prototype banner (mocha bar above the menu) is not part of the design.
- Cover photo added at her request (v1.1). Logo = the approved main logo SVG (v1.2; the typed word was wrong).

## Inferred (not in the code)
Scene lines 22 / 20 italic · Block 7 and Block 9 card padding 48 / 24 · mocha quote size 54 / 34.
