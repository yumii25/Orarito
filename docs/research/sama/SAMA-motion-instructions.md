# SAMA Oral Health: Motion Instructions

Source: samaoralhealth.com, watched live in Chrome on desktop (26 Nov 2026) and measured from the site's code.
Values marked (measured) come from the code or timed readings. Values marked (seen) come from screenshots only.

---

## 1. The signature scroll effect: the curtain wipe (measured + seen)

- The big photo banners use `background-attachment: fixed` with `cover`.
  Banners: Philosophy, Cosmetic Dentistry, General Dentistry, Surgical Dentistry, Aesthetics & Wellness, and the testimonial wall.
- The photo does NOT move. The page scrolls over it.
- A hard horizontal edge slides up the screen and reveals the next photo, like a curtain.
- Each banner is about 727 px tall.
- Dark overlay on each banner: black at 20-25% opacity, so white serif titles stay readable.
- Hero overlay: warm brown `rgb(42,35,27)` at 40%.

### Rhythm of the page (repeat this order)
1. Photo banner with a centered serif title
2. A rounded sage-green card slides up and overlaps the bottom of the photo
   (half over the photo, half over the white)
3. White gap
4. Cream watercolor strip with a press quote
5. Next photo banner

Sequence captured at scroll 1300 to 3400 px:
- Philosophy (arched windows) with its text scrolling up over the still photo
- the white edge pulls up and the Cosmetic photo is revealed
- the title scrolls up over it
- the green card covers the bottom of the photo
- the page turns cream and the press quote appears

---

## 2. Hero video (seen)

- Silent autoplay montage. A cut about every 2-3 seconds:
  1. Street crossing (yellow taxi, Flatiron)
  2. Lounge plus the exterior SAMA sign
  3. Doctor walking into the office, seen from behind
  4. Hallway
  5. Doctor on a Flatiron street
  6. Treatment room
- Headline, subtitle and button stay still over the video.
- Not confirmed: whether the cuts are hard cuts or quick crossfades.

---

## 3. Text reveal: fade-up (measured)

- Animation: `fadeInUp`, used on about 28 elements. A plain `fadeIn` is used on about 5.
- Start: opacity 0, about 68 px below its final position.
- End: opacity 1, at its position.
- Duration: 1.25 s, ease.
- Timeline (measured): about 0.2 opacity at 0.45 s, 0.6 at 0.7 s, 0.9 at 1.05 s, 1.0 at 1.25 s.
- Plays once, when the element enters the screen.
- Stagger: some items wait 150 ms, some headings 500 ms.
- Nothing bounces, zooms or slides in from the side.

---

## 4. Carousels (measured)

### Signature Services (8 cards)
- 4 cards visible on desktop, 1 on mobile.
- Drifts left continuously, about 73 px per second, linear (no easing), like a slow ticker.
- At the end it rewinds in about 5 seconds and starts again.
- Pauses on hover or touch.
- Dots under the carousel.

### The SAMA Experience (6 slides)
- 1 slide at a time.
- A new slide every 2.5 s (2 s hold plus a 0.5 s slide).
- Loops forever. Pauses on hover or touch.
- Side arrows and dots.
- Each slide: a photo with a dark overlay, a centered serif title and one line of sans text.

---

## 5. Repeating accents (measured)

### Book Now button
- Pulse ring (`samaPulse`): an olive glow `rgba(95,107,75,.45)` spreads 12 px and fades.
  Every 3.2 s, ease-out, infinite.
- Shine sweep (`samaShine`): a light streak crosses left to right.
  Every 4.5 s, rests for the first 70% of the loop, infinite.
- Hover color change: 0.25-0.3 s.

### "VS." badge in the comparison section
- Two rings pulse outward to 1.75x size and fade (`sgPulse`).
- Second ring is 1.1 s behind the first. 3.2 s loop.

### "Goal: Optimize your health." bar
- A tilted light sheen (`sgSheen`, skewed 12 degrees) crosses the bar every 9 s, starting after 1.5 s.

---

## 6. Fixed elements (seen)

- Header: fixed at the top. No change as you scroll.
- Floating pill at the bottom: CALL US (212) 575-7740 | BOOK NOW. Always visible. No animation of its own.

---

## 7. Checked in Chrome on 26 Nov 2026

- **Hero video:** it is a Vimeo background video (an embedded player). It is hidden on mobile
  (`elementor-hidden-mobile`), so phones show a still photo with the "Oral Health, Redefined" headline instead.
- **Hero cuts:** in 4 consecutive screenshots taken within about a second of each other, each frame
  showed one clean scene, with no blended frame between scenes. So the cuts look like hard cuts, not crossfades.
  This is likely but not 100% proven. The video loops: it returned to the treatment-room scene.
- **Magazine tablet swap ("As Seen In"):** the tablet and the logos are ONE animated GIF (1524 x 781 px).
  The covers change inside the GIF, so there is no code timing to read. From the screenshots taken
  2 seconds apart, each cover stays about 3-4 seconds (approximate). Order seen: Bazaar, WWD, Bustle, Vogue.
- **Accordion:** opens and closes with a height slide of about 0.4-0.5 seconds (measured by clicking one
  item and sampling its height). It is the standard Elementor toggle: the content grows from 0 to full height
  with a soft ease, and the arrow turns.
- **Review wall:** the review cards have NO animation (0 of 60 elements measured). Only the section heading
  fades up. The cards sit still on top of the fixed background photo, in a 3-column staggered layout,
  and some cards are videos.

## 8. Still not confirmed

- Mobile: your recordings show normal scrolling, so the curtain wipe may not happen on phones
  (the hero video is also off on mobile).
- The exact timing of each magazine cover (it is inside the GIF).

---

## 9. How to use this in a reel (suggestion, not built)

- Keep one photo still and slide a color band or card up over it, then reveal the next photo the same way.
- Text: slow fade-up, about 1.25 s, rising from about 68 px below.
- One repeating accent only: a glowing call-to-action at the end (pulse every 3.2 s).
- Dark overlay of 20-25% under any white serif text.
