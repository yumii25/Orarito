# Logo vs photos that show "Orarito" (visual director, 30 Nov 2026)

## Short answer: does it matter?
Mostly no. A visitor notices two things only: a name **typed on top of a photo** (looks like a cheap watermark) and a **header that is not the logo**. Writing on a tube or a box is read as "packaging", not as the logo; real beauty brands do this all the time. Fix two things before launch, the rest later.

Reference logo: ORARITO, Cormorant Garamond Light, all caps, narrowed, tight + small line "ORAL SKINCARE · LONGEVITY" (Jost) with thin rules. (OBSERVED: orarito-logo-main-mocha.png, orarito-logo-on-plaster-B-engraved.jpg.)

## 1. Every photo with the name

| # | File | Where on the site | How the name looks | Match? | Seen |
|---|---|---|---|---|---|
| 1 | hero-room-hq.jpg | Home hero; About hero | Engraved in plaster, caps + tagline with rules | YES (it is the source) | OBSERVED |
| 2 | space-room-sign.jpg | Home: Experience card "The Ritual Room"; My storyline | Engraved caps + tagline, letters a little wider and thinner | CLOSE | OBSERVED |
| 3 | booth-boutique-wall.jpg | Home: Our Philosophy; Experience card "The Boutique" | Engraved line "ORARITO · ORAL CARE BOUTIQUE" in small sans caps under the big headline | CLOSE (reads like the logo's small line) | OBSERVED |
| 4 | ritual-miswak.jpg | Ritual: Miswak page; Rituals hub card | "ORARITO" **typed flat on top** of the stone, top right; plus a faint ghost mark left of the sticks | Letters CLOSE, treatment NO | OBSERVED |
| 5 | pouch-orarito.jpg | Home: boutique teaser | Embossed caps serif on the tube | CLOSE | OBSERVED |
| 6 | orarito-box-vanity.jpg | Boutique: Mouthwash, "The story" | Printed cream caps serif on a taupe box | CLOSE | OBSERVED |
| 7 | banner-pink-sink.jpg | Home: Pink in the sink; Ritual: The Space Between | "Orarito" small letters (not caps), heavier serif, on tube AND engraved on gold brush | NO | OBSERVED |
| 8 | ritual-lineup-wide.jpg | Boutique hub banner; Daily Ritual | "Orarito" small letters, vertical, heavier serif on tube | NO | OBSERVED |
| 9 | ritual-lineup-vertical.jpg | Home: Protocol; Ritual: Toothpaste | same as 8 | NO | OBSERVED |
| 10 | tools-manual-orarito.jpg | Ritual: Toothbrush page | Tiny "Orarito" small letters on the handle | NO (too small to notice) | OBSERVED |
| 11 | orarito-mouthwash.gif | Not placed (kept for later) | "ORARITO Mouthwash" caps on amber bottle | unknown | FROM NOTES (could not open the GIF) |

No name: engraved-wall-longevity, tools-mouthwash-amber ("MOUTHWASH"), vanity-tray-candle ("tooth paste"), space-empty-room (OBSERVED).

Site header today: the name is **typed text** in the Cormorant font, not the logo file (src/components/Shell.tsx line 45-46, OBSERVED). Favicon + share picture already use the approved set (layout.tsx, OBSERVED).

## 2. Opinion, ranked by what a visitor notices
1. **Header not the logo**: seen on every page, first thing. Must be the logo.
2. **Miswak (b, typed over the photo)**: looks like a stock watermark. Remove it, never add typed names to photos.
3. **Pink sink + lineup (c, product labels in small letters)**: noticed only by a designer, and only because Pink in the sink is big on Home. Fine for launch; next time she regenerates, ask for caps.
4. **Room sign, boutique wall, pouch, box (a + close)**: fine, leave them.

Risk said once: tubes, brushes and a box named "Orarito" suggest Orarito sells its own products, which the 30 Nov decision says it does not.

## 3. Where the logo lives
- Header: mocha main logo on desktop, short (name only) on phone. Replaces the typed name.
- Footer: cream main logo with the small line.
- About: no extra logo; the hero (room sign) already carries it.
- Loading screen: none (SAMA has none; it only adds waiting).
- Share picture + browser icon: already done.
- Engraved plaster picture, big: (1) the password page the investor sees first, full screen behind the password box; (2) the "page not found" page, with one line and a button home.

## 4. Priority
Before launch: 1. logo files in header + footer. 2. Crop or retouch the word (and ghost mark) off ritual-miswak.jpg (free, no generation).
Later: re-label tube/brush in pink sink and both lineups in caps; manual brush; check the mouthwash GIF before placing it.

## 5. Question for her
May I remove the word "ORARITO" from the miswak photo before launch? (yes / no)
