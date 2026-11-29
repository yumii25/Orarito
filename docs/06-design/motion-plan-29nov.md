# Home · motion plan · 29 Nov 2026 · PROPOSAL (nothing built, waits her yes)
Owner: visual identity director. Sources: `docs/research/sama/SAMA-motion-instructions.md` (measured), `SAMA-full-analysis.md` §4/§6, `src/app/[locale]/page.tsx`, `globals.css`, `public/js/sama.js`, `Reveal.tsx`, `SignatureCarousel.tsx`, `SensationMap.tsx`.
Her brief: the Home feels monotonous; our content is longer than SAMA's, so it needs more life from SAMA's own kinds of motion, stretched to fit our content. No GSAP. CSS + IntersectionObserver only.

> **Conflict, said once:** CLAUDE.md "29 Nov LATER" (her order "get back all the emotions and all the protocols") lists Seen and Pink in the sink as two sections, and the ChatGPT review file marks the merge "NOT applied". Job 1 is therefore a proposal for her yes, not a build order.

---

## JOB 1 · "Seen" + "Pink in the sink" as ONE section

**The idea in one line:** the jolt stops her on one sign she can see in her own sink; the sensation map then widens it to every sign she might notice tonight, and each chip leads to its guide.

**Why this order (banner first, chips second):**
- Story: one vivid sign (pink in the sink) → the honest line → "what else does your mouth tell you?" → she taps her own sign.
- Colour: the page before is the name block (cream) and the page after is 1 billion (`tex-dark` mocha). With chips last, a cream block sits between the terracotta card and the mocha 1B block, so the two rich surfaces never touch. Chips first would push the terracotta card right against the mocha 1B block.

### Exact order of elements (one `<section>`)
| # | Element | Markup to reuse (as is) | Surface | Motion (already in code) |
|---|---|---|---|---|
| 0 | `<section aria-labelledby="jolt-h" className="pb-20 md:pb-28">` | wrapper of the current SECTION 3 | page cream (paper B from `body`) | none |
| 1 | Photo banner, shadow wall | current `div.curtain relative h-[460px] md:h-[727px]` + `bg-black/25` + radial scrim, unchanged | photo, 25% black + radial `rgba(42,35,27,.38)` | curtain wipe (`.curtain`, fixed bg ≥ 768 px; normal scroll on phones) |
| 2 | Title on the photo: "Pink in the sink is common. It isn't *normal.*" | current `h2#jolt-h` inside `<Reveal>` | cream text, key word cream-inherit per the banner | fade-up 68 px / 1.25 s, +500 ms heading rule |
| 3 | Overlapping card: "Bleeding gums are often the first sign… then clean between your teeth." + caps "GUM CARE, CORRECTED" | current `div.relative z-10 -mt-[150px] md:-mt-[130px] max-w-[760px]` + `moment-terra panel` in `<Reveal delay={150}>` | `moment-terra` (terra shadow, cream text, key #F0D9B5) | fade-up, 150 ms |
| 4 | Gap | `mt-[72px] md:mt-[96px]` on item 5's wrapper | cream | – |
| 5 | Title: "You track your sleep, your steps and your skincare routine. Your mouth keeps a *record* too." | current `h2#seen-h` (`font-display title-accent text-[30px] md:text-[46px]`) in `<Reveal>`; KEEP it an `h2` so the existing 500 ms heading rule (`.fx-in[style*="animation-delay:0ms"]:has(> h2)`) still applies | cream, key word terracotta #7F4726 | fade-up, 500 ms |
| 6 | Line: "Tap what you notice today. We'll tell you what it may mean, and what to do tonight." | current `<Reveal delay={150}>` `p` (`text-muted max-w-xl`) | cream | fade-up, 150 ms |
| 7 | 7 chips | `<SensationMap />` unchanged (`.sense-chip`, sand border, terracotta icon) | cream | fade-up, 150 ms stagger per chip (0 → 900 ms) |

Wrapper for items 5–7: the current `div.mx-auto max-w-4xl px-6 text-center grid gap-6 md:gap-8 justify-items-center` (from SECTION 2), placed inside the new section after item 3. Delete the old SECTION 2 `<section>` shell only (its children move).

**Spacing summary (desktop / phone):** banner 727 / 460 px → card overlaps 130 / 150 px → 96 / 72 px → title → 32 / 24 px → line → 32 / 24 px → chips → 112 / 80 px bottom → 1 billion.

**Phone:** banner is a normal-scroll photo (`.curtain` has no fixed bg under 768 px); card full width minus 16 px; chips wrap centred, 12 px gap; nothing else changes.

**Interaction (PROPOSAL, no new words yet):** each chip becomes the entrance to its guide once the result lines exist (they are missing: `docs/content/medical/sensation-map-7-chips-draft-28nov.md`, waits her clinical review). Until then chips stay toggles. Destinations I can see in the code: Bleeding → `/health/bleeding-gums` · Dry mouth → `/guide/dry-mouth`. Bad breath and Sensitive teeth: **no page found** (needs page). Metallic taste, Not fresh, Feels fresh: no destination yet. Any link label ("Read the guide" etc.) = PROPOSAL, needs her words.

**Why it is not boring:** it opens on a photo and a shock line, turns to a rich terracotta card, then hands her the controls. Three textures in one scroll (photo, terra, cream with chips), one idea.

---

## JOB 2 · SAMA motion audit

### A. Every SAMA motion, and where Orarito uses it
| # | SAMA motion (measured) | Orarito Home | Where |
|---|---|---|---|
| 1 | Curtain wipe: fixed-bg banners ~727 px, 20–25% overlay | USED | Our Philosophy, Longevity (stone sink), Pink in the sink. Desktop only. |
| 2 | Rounded card slides up and overlaps the bottom of the banner | USED | Longevity card (−36/−60 px), Pink card (−150/−130 px) |
| 3 | Hero silent background video, hard cuts 2–3 s, still photo on phones | USED (in code) | `HeroMedia video="/video/hero-montage.mp4"`, ≥ 768 px, not with reduced motion |
| 4 | fadeInUp 68 px, 1.25 s ease, once | USED | every `<Reveal>` |
| 5 | Plain fadeIn (opacity only, ~5 elements) | NOT USED | – |
| 6 | Stagger 150 ms, headings 500 ms | USED | `Reveal delay`, CSS heading rule |
| 7 | Card drift 73 px/s linear, pause on hover/touch, dots, rewind 5 s | USED (seamless loop instead of rewind, her order 29 Nov) | Our signature rituals |
| 8 | One-slide carousel, 2 s hold + 0.5 s slide, arrows + dots | USED | The Orarito Experience (`sama.js`) |
| 9 | Book Now pulse ring 3.2 s + shine sweep 4.5 s | USED once | Our Philosophy button (`btn-sama`). Hero button has none. |
| 10 | Hover colour 0.25–0.3 s | USED | `btn-rect`, `sig-btn`, `sense-chip`, `btn-hero` |
| 11 | VS badge, 2 rings to 1.75×, 3.2 s, second 1.1 s late | USED | The contrast |
| 12 | Goal bar sheen 12°, every 9 s after 1.5 s | USED | The contrast, Orarito card |
| 13 | Accordion height 0.45 s, arrow turns | USED | Protocol beats |
| 14 | Fixed header, no change on scroll | USED (sticky) | `Shell.tsx` header |
| 15 | Floating bottom pill, no motion | DIFFERENT | phone tab bar + LAMA pill (no motion), not the SAMA pill |
| 16 | Magazine tablet, covers swap every ~3–4 s (GIF) | NOT USED | no press block on Home |
| 17 | Review wall: cards still, heading fades up | NOT APPLICABLE | no reviews block |
| 18 | Silent autoplay video block | USED | Campaign film (`FilmLoop`, plays in view at 25%) |
Orarito extras already approved: photo hover zoom 1.06 / 0.9 s (shelf), Whisper "sent" card fade-up, Edit cards rise 24 px.

**The gap, plainly:** after the Pink card, every block uses the same single move (fade-up 68 px). 1 billion, Tonight's step, Worth, The mouth speaks first, the film, Boutique, Storyline and Every age all arrive the same way, and long blocks give the eye nothing to follow. SAMA's other tools (plain fadeIn, a moving edge, pulse, sheen, a progress rhythm) stop being used halfway down the page.

### B. Ten additions (each one is a SAMA move, stretched to our content)
Shared rule for all ten: start on `.fx-in` (the existing IntersectionObserver in `Reveal`, threshold .15), play once, and under `prefers-reduced-motion: reduce` show the end state at once with no animation. Infinite loops (pulse, sheen, rings) run only while the block is on screen (`animation-play-state: paused` until in view, toggled by the same observer). Nothing covers a face or the idea of a photo; nothing bounces, zooms on scroll, flips or slides in from the side.

**1 · Photos fadeIn, words fadeUp** · Tonight's step, Worth, The mouth speaks first, Boutique (pouch), Storyline (room), Every age (group)
- SAMA source: plain `fadeIn` (#5), the one SAMA move we never use.
- Values: photo panels opacity 0 → 1, 1.25 s ease, no movement; text keeps fadeUp 68 px / 1.25 s with its 150 ms stagger.
- Build: `Reveal` gets `variant="fade"` → class `fx-fade` (`@keyframes fadeIn {from{opacity:0}to{opacity:1}}`).
- Why: big 4:5 photos rising 68 px feel heavy; a still photo with words rising beside it gives two speeds in one block, which is what SAMA does.

**2 · The curtain on the number** · 1 billion
- SAMA source: curtain wipe (#1), the hard edge moving up, used on the number itself.
- Values: "1B" `clip-path: inset(100% 0 0 0)` → `inset(0)`, 1.25 s `cubic-bezier(.25,.1,.25,1)` (CSS `ease`); the apricot "+" fades in 500 ms after (0.6 s ease); the hairline under it draws `scaleX(0 → 1)` from the start side, 0.6 s ease, at 1.4 s; the heading fades up at 1.6 s.
- Why: the biggest fact on the page is revealed by an edge, like a photo banner, not counted up like an app. It reads "a fact", not "a show".

**3 · The rings answer her tap** · merged Seen + Pink section, chips
- SAMA source: VS badge rings (#11), scaled down.
- Values: on `aria-pressed="true"`, ONE ring (`::after`, 1 px sand #B18D6C border) grows `scale(1 → 1.15)`, opacity .6 → 0, 0.9 s ease-out, plays once per tap. Background change stays 0.28 s.
- Why: the chips have no result text yet; the ring tells her the tap was heard, quietly, in the same language as the contrast badge.

**4 · The contrast waits for both sides** · A usual routine vs The Orarito Ritual
- SAMA source: plain fadeIn (#5) + goal-bar sheen (#12).
- Values: VS badge opacity 0 → 1, 0.6 s ease, delay 450 ms (after the second card at 300 ms); its rings start only after that. Sheen keeps 9 s / 12° but its 1.5 s delay counts from the moment the card enters the screen, not page load.
- Why: today the badge pulses before the two cards exist and the sheen may have played off screen. Now the badge arrives as the verdict, and the first sheen is seen.

**5 · The Protocol line draws** · The Orarito Ritual Protocol, 3 beats
- SAMA source: the moving edge of the curtain (#1), as a 1 px line; numbers keep fadeUp (#4).
- Values: each `li` bottom border becomes a `::after` line, `scaleX(0 → 1)`, origin start side (right in Arabic), 0.6 s ease, delay 450 / 600 / 750 ms (150 ms after its beat). Numerals 01/02/03 colour palesage → cream over 0.6 s when their line finishes.
- Why: three steps read as a path walked one at a time, not a list. Matches the step-marker rule already in VISUAL-RULES §5c.

**6 · The film opens like a frame** · Campaign film
- SAMA source: curtain wipe (#1), two edges at once; silent autoplay (#18).
- Values: panel `clip-path: inset(10% 0 10% 0 round 28px)` → `inset(0 round 28px)`, 1.25 s ease; `play()` is called at the end of the reveal (currently at 25% in view).
- Why: the only video on the site gets an entrance like a screening, and it starts on its first frame in full view. Her order "don't touch the film" is kept: the frame moves, the film does not change.

**7 · The shelf answers the hover** · Oral care boutique (pouch photo)
- SAMA source: hover colour timing (#10), with our approved photo hover zoom.
- Values: `.shelf-photo` on the pouch panel, `scale(1.06)` over 0.9 s `cubic-bezier(.2,.7,.2,1)`, desktop hover only (`@media (hover:hover)`).
- Why: the boutique is the one place she "picks up" something; the photo responds like a product on a shelf. No zoom on scroll, no zoom on faces.

**8 · The Experience shows its rhythm** · The Orarito Experience, dots
- SAMA source: Experience slider timing (#8).
- Values: active dot grows from a 10 px circle to a 28 px pill (width 0.5 s ease, same as the slide), and a darker inner bar fills it 0 → 100% over 2 s linear (the hold). Paused on hover/touch with the slider. Reduced motion: no fill (the slider already does not auto-advance).
- Why: she can see when the next place arrives, so the 2.5 s change no longer feels sudden; still SAMA's exact timing.

**9 · The signature writes itself** · My storyline
- SAMA source: the curtain edge (#1), moving sideways in the reading direction (a reveal, not a slide).
- Values: "Yumna Aboughaly" `clip-path: inset(0 100% 0 0)` → `inset(0)` (LTR; `inset(0 0 0 100%)` in Arabic), 1.6 s `ease-out`, delay 600 ms after the card's fade-up; "Until tonight," keeps fadeUp.
- Why: the only signed line on the site ends the founder's note the way a letter ends. No face, as she ordered.

**10 · The last call breathes** · Whisper It, submit button "Whisper it"
- SAMA source: Book Now pulse (#9), without the shine.
- Values: `samaPulse` 3.2 s ease-out infinite (mocha ring `rgba(107,78,55,.45)`, 12 px), only when the button is enabled (after she types 3 characters) and on screen. No shine.
- Why: SAMA's pulsing button is its final call; ours is the whisper. It starts breathing only when she has written something, so it reads as "send it", never as pressure.

### C. Left out on purpose
- Count-up numbers, parallax on scroll, scroll zoom, Ken Burns on photos, side slides, text typed letter by letter: none of these is in SAMA's measured set.
- A second shine sweep: the shine stays on the Philosophy button only.
- Magazine cover swap (#16): no press on Orarito yet; parked.

### D. Build note (one pass)
- New CSS only: `fx-fade`, `.num-curtain`, `.line-draw`, `.frame-open`, `.sig-write`, `.chip-ring`, `.exp-dot` progress, and a `.is-paused` toggle. Each with a `prefers-reduced-motion` block.
- `Reveal`: add `variant?: "up" | "fade"` and set `data-inview` on the wrapper so CSS can start loops and delayed parts.
- `sama.js`: add the dot progress class on `go()`, restart it per slide, pause with the slider.
- `FilmLoop`: call `play()` on `animationend` of `.frame-open` (fallback: current IntersectionObserver).
