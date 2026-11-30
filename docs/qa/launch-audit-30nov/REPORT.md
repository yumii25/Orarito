# Launch QA audit #1 · live site www.orarito.app · 30 Nov 2026 (orarito-launch-qa-editor)
Audit only. Nothing on the site was changed.

## Verdict
NOT YET. The site is healthy (no errors, no broken links, no layout jumps) but photos and cards arrive late. 4 fixes keep the exact look; 1 changes timing and needs her yes.

## How it was measured (Observed)
- Live site, after the 393d1bc deploy. Lighthouse 12 mobile (simulated 4G + 4x slower CPU), 10 pages.
- Scroll test (scroll.js): phone 390 px (4x slower CPU) and desktop 1440 px, network 150 ms / 1.6 Mbps. One screen every 1.6 s. For every photo: time from "enters the screen" to "loaded and fully visible".
- Link crawl: every /en page reachable from Home (70 pages).
- Limits: the test machine reaches the site through a proxy, so the numbers are lab numbers, not a real phone in Kuwait.

## Speed (Lighthouse mobile, live)
| Page | Score | LCP | Blocking time | CLS | Weight |
|---|---|---|---|---|---|
| Home /en | 75 | 6.2 s | 178 ms | 0 | 1.54 MB |
| About | 92 | 3.3 s | 69 ms | 0 | 0.57 MB |
| Ritual hub /en/rituals | 92 | 3.3 s | 121 ms | 0 | 0.71 MB |
| Ritual chapter /en/rituals/toothpaste | 88 | 3.2 s | 254 ms | 0 | 1.06 MB |
| Daily Ritual | 93 | 3.2 s | 81 ms | 0 | 0.95 MB |
| Oral boutique /en/guide | 95 | 2.7 s | 150 ms | 0 | 0.76 MB |
| Boutique chapters /en/boutique | 91 | 3.3 s | 126 ms | 0 | 0.55 MB |
| Boutique chapter /en/boutique/toothpaste-fluoride | 91 | 3.4 s | 116 ms | 0 | 0.69 MB |
| Oral Lab /en/health | 93 | 2.9 s | 151 ms | 0 | 0.97 MB |
| Oral Lab topic /en/health/bleeding-gums | 95 | 2.7 s | 138 ms | 0 | 0.42 MB |
Before (local, 30 Nov, from the brief): Home 80 / LCP 3.8 s, About 89. The live numbers are from a different machine, so this is not a clean before/after.

## Findings
| # | Page | Problem (real spot) | Cause | Fix | Risk to the look |
|---|---|---|---|---|---|
| 1 | Ritual hub, Boutique chapters, toothpaste chapter | Observed: the chapter cards ("Chapter 2 · Between the teeth & brushes", "01 · Your Toothpaste") move up TWICE. At 0.1 s after scrolling the screen is empty, the cards are pale at 0.6 s, and settle at 1.2 s (strip-boutique.png) | Two systems animate the same card: SiteMotion marks the list item (li) and the Reveal box inside it also rises 68 px (double animation, 3+7+10 cards counted) | SiteMotion skips any element that already holds a Reveal (.fx) | none (one SAMA rise stays) |
| 2 | Oral boutique (/en/guide), all pages | Observed: every photo waits 1.5–1.7 s after it enters the screen (6 of 12 on the phone, e.g. tools-electric-01, tools-heads-01); worst cases: Daily Ritual ritual-lineup-wide 3.6 s, Home vanity-tray-candle 2.8 s, Ritual hub tools-mouthwash-amber 3.0 s | Photos start to fade only when 12% is on screen, then fade over 1.25 s (SiteMotion). SAMA does not fade its photos (§1: banners are still; only text fades up) | Photos show at once, no fade (like SAMA); keep the text fade-up | needs her yes (timing she can see) |
| 3 | Daily Ritual + Boutique chapters (desktop) | Observed: the wide line-up photo (ritual-lineup-wide.jpg) is 3.6 s late; it has no set size | Plain image tag that waits for lazy loading, full-size file, no compressed version | Serve the compressed, right-size version and load it early | none |
| 4 | Home | Observed: at page start the phone downloads the boutique-wall photo at full size (328 KB) and the film poster (193 KB), both far below the first screen | Background photos (data-bg) skip the compressed versions; the film poster always loads | Compressed versions for background photos; poster loads when near | none |
| 5 | Every page with Reveal | Inferred: page titles stay invisible until the page code has loaded, then fade 1.25 s; this is most of the LCP 2.7–3.4 s | Reveal boxes start at opacity 0 and wait for the JavaScript | Show first-screen text without waiting for the JavaScript, keep the fade below | needs her yes (first screen appears without the rise) |

## Healthy (Observed)
- 70 pages: all answer 200. No missing photo, video or font (0 file errors).
- 0 console errors on the 10 pages, phone and desktop.
- Layout jumps (CLS): 0 to 0.028 (good is under 0.1).
- Fonts load on every page. Phone tab bar shows on every page.
- Videos play on their own on the phone when on screen (Home film, rinse loop, Oral Lab drop).
- Motion values match SAMA: fade-up 1.25 s, pulse 3.2 s, shine 4.5 s, VS rings 3.2 s, sheen 9 s. Header items use 0.8 s.
- Oral Lab hub: 0 late photos in this test; the Oral Lab topic page had 1 (1.6 s). Her report about Oral Lab is not reproduced beyond finding 2.
- Not checked yet: /en/routine (known: no motion), Arabic pages (hidden), keyboard.

## Files
strip-guide.png · strip-boutique.png · strip-rituals.png (phone frames 0.1 / 0.6 / 1.2 / 2.0 / 3.0 s after scrolling). Scripts: scroll.js, frames.js, lh.sh, sum.js (need the password file, kept outside the repo).
