# ORARITO · Visual rules for every inner page · v1 · 28 Nov 2026
Owner: visual identity director. Applies to every page except Home (Home stays as approved). Classes and hex come from `src/app/globals.css` (SAMA COLOUR SYSTEM + OPTION C). Motion values: `docs/research/sama/SAMA-motion-instructions.md` (measured).
The test for every page: it must read like a magazine spread, never like a document.

## 1 · Colour rhythm (full-width blocks, top to bottom)
Allowed surfaces only:
| Role | Class | Colour | Text · key word |
|---|---|---|---|
| Page base | `tex-cream` | #FEFCF4 + paper texture B | ink #2A231B · terracotta #7F4726 |
| Card A (dark) | `c-sage` | #7C8466 marbled plaster | cream #FEFCF4 · blush #F0E6DB |
| Card B (light) | `c-stone` | linen #F1EFE4 + hairline | ink · terracotta |
| Bridge line | `band-khaki` | #D2CEAB | ink · terracotta |
| ONE moment per page | `moment-terra` OR `moment-mocha` | terra shadow / #6B4E37 | cream · #F0D9B5 / #E6D9B0 |
| Photo banner | `curtain` | photo + 20–25% black overlay | cream |

**The allowed sequence (repeat 4–8 as needed):**
1 `c-sage` page header → 2 `tex-cream` intro → 3 photo banner (`curtain`) → 4 `tex-cream` with a card row (`c-sage`/`c-stone` checkerboard) → 5 `band-khaki` bridge line → 6 `tex-cream` content → 7 the ONE `moment-*` → 8 `tex-cream` → 9 `c-sage` closing call.

**Forbidden neighbours (too close):** cream ↔ stone as full-width bands (stone exists only as a card) · khaki ↔ stone · khaki ↔ khaki · sage ↔ moment (both dark: always cream between them) · sage card ↔ sage card side by side · two moments on one page · any brown, mocha or terracotta card. Emphasis = key word colour, a big number or a photo, never a new background.
**Cards on cream:** a `c-stone` card is never alone on cream; it always has a `c-sage` neighbour (checkerboard) or carries a photo filling ≥ 50% of it.

## 2 · Breaks (no walls of text)
- **Max 60 words** before a visual break: a photo, a card, a big numeral, a band, or something to tap.
- Max **3 lines** per paragraph on desktop, **5** on phone. Body measure ≤ 34em.
- Every scroll-screen (≈ 800 px desktop / 700 px phone) holds at least one photo or one big numeral.

## 3 · Where photos go
- **Pattern A, banner opener:** full-bleed photo (≈ 727 px desktop, 60vh phone) right after the intro, curtain wipe on desktop.
- **Pattern B, photo-text split:** 7/5 columns, photo 4:5, alternate sides on each repeat (left, right, left).
- **Pattern C, card photo:** every benefit card shows a real photo (top 4:5 on phone, side 40% on desktop). No card without a photo: write "needs photo" + a one-line brief.
- **Pattern D, the closer:** a photo sits inside the `c-sage` closing block or directly above it.
- Rule: a photo every 2 blocks at most; never two text blocks in a row without one of A–D or a numeral between them. Tools/texture still lifes for products; women only where the page is about her moment; teen-with-braces photo only in the braces hub.

## 4 · Type scale (desktop / phone)
| Role | Font | Size | Notes |
|---|---|---|---|
| Page title | Cormorant 300 | 56 / 40 px | 1 italic key word in the accent colour |
| Section title | Cormorant 300 | 40 / 30 px | heading fade-up waits 500 ms |
| Card title (her question) | Cormorant 300 | 32 / 26 px | in quotes, sentence case |
| Big numeral | Cormorant 300 | 120 / 80 px | "1,450", "30", "2–8"; one per block |
| Answer line | Source Sans 300 | 22 / 19 px | one line, the honest answer |
| Body | Source Sans 300 | 18 / 17 px, lh 1.6 | |
| Small label | `.caps-label` Cormorant 15 px 600 caps, .14em | | "YOUR DECISION", "TONIGHT" |
| Button | 13 px 600 caps, .14em, rectangle (`btn-rect`, `sig-btn`) | | |
Arabic: Markazi 500 (titles, lh 1.55), IBM Plex Arabic (body, +1 px). No exclamation marks. No bold body.

## 5 · Card system (the benefit card)
- Radius 28 px (`.panel`), padding 40 px desktop / 24 px phone, shadow only on `c-sage` (`0 10px 30px rgba(42,35,27,.12)`).
- **Front = 1 her question · 2 the honest answer (one line) · 7 YOUR DECISION** ("If you… choose… because…") + the photo.
- **"Open"** (rectangular `sig-btn`, never a "+" icon alone) reveals 3 Is this you? · 4 On the label · 5 Tonight · 6 See a dentist if…, each with a caps label and ≤ 25 words.
- Evidence level: ONE small caps word at the foot of the open panel (ESTABLISHED / MODERATE / STILL BEING STUDIED). No citation numbers on the card.

## 5b · Icons (her request 28 Nov, after the Dr. Saliva articles) · DRAFT: every icon is shown to her for a yes before it goes on the site
- **Style:** single-line icons, no fill, no shading, no emoji, no multicolour. 24 px grid, 1.5 px stroke, round caps and joins, 2 px inner padding. Drawn as one family (same corner radius, same weight); no stock icon pack mixed in.
- **Size:** 20 px inline with text · 24 px beside a caps label · 32 px for step markers. Never larger: an icon never replaces a photo.
- **Colour:** terracotta #7F4726 on `tex-cream`, `c-stone`, `band-khaki` · blush #F0E6DB on `c-sage` · cream #FEFCF4 on a `moment-*`. One colour per icon, always the key-word colour of that surface.
- **The set (only these 7 for now):** eye = *Is this you?* · tag = *On the label* · moon = *Tonight* · tooth with a small mark = *See a dentist if* · check in a circle = *Your decision* · small ring with a dot = *tap-to-reveal term* · arrow = *next step / open*.
- **Used:** beside the 4 caps labels inside an opened card, the decision line, step markers, revealable terms. **Not used:** on photos, in page headers or titles, as decoration, on the Home page, as anatomy drawings, in place of the card photo, or more than one per line.

## 5c · Numbered step markers
- A 32 px circle, 1 px stroke in the surface's icon colour, numeral inside in Cormorant 400, 18 px, same colour. Steps joined by a 1 px divider line (#E6E3D3 on light, rgba(254,252,244,.35) on sage): horizontal on desktop, vertical on phone.
- 3 steps is the ideal, 5 the maximum. Each step ≤ 12 words, verb first ("Turn the tube over.").
- Used for any "how / tonight" sequence (e.g. 1 Turn the tube over · 2 Find the ppm · 3 Spit, do not rinse). Never for a list of facts.
- Motion: markers fade up 68 px / 1.25 s with 150 ms stagger; the joining line draws left to right over 0.6 s after the last marker (draft, for her yes).

## 5d · Tap-to-reveal terms (no wall of text, no glossary)
- Any ingredient or clinical word she may not know (stannous fluoride, ppm F, papilla, cetylpyridinium chloride…) is a **term button** inside the sentence: same text colour, 1 px dotted underline in the key-word colour (offset 4 px), followed by the 20 px ring icon.
- **Tap / Enter:** the line below opens in place (height 0.45 s), one short line, ≤ 15 words, always "what it does for you", with a 2 px left rule in the key-word colour and no new background colour. Tap again or Esc closes. One term open at a time. Not hover-only (phones). `aria-expanded` on the button.
- Content: only from core-01..03; never a [FOUNDER]/[VERIFY] line.
- **Filled examples:**
  - *ppm F* → Parts per million of fluoride: the strength line on the back of the tube.
  - *stannous fluoride* → Fluoride with tin: protects against decay and, in short trials, meant fewer bleeding sites. (Whether Orarito recommends it for bleeding gums waits her answer; the definition can show.)
  - *nano-hydroxyapatite* → A mineral like enamel's, in very small particles; promising for sensitivity.
  - *papilla* → The small triangle of gum that fills the space between two teeth.
  - *cetylpyridinium chloride* → An antiseptic, often shown as "CPC": a small extra cut in plaque and gum inflammation.

## 5e · Long-article devices (Vogue · Mouth Loob · Allure, 28 Nov)
Full study, with the screenshot behind every observation: `docs/06-design/long-article-devices-28nov.md` (12 devices + where each goes). Top 6:
1. **Opener = caps rubric · title with one italic key word · 1-line standfirst · "Reviewed by a dentist · Updated [date]" · photo.** Nothing else above the fold.
2. **Subheads are her questions, in her order** (What is it? · Is this me? · Tonight · The verdict), never topic labels.
3. **Three paragraphs of 1–2 lines, then a break**; a captioned photo every 2 blocks, and the caption carries a fact, not only a credit.
4. **Pages with 4+ parts open with a collapsible "Jump to" list** (Boutique chapters, Oral Lab articles).
5. **One repeating module per chapter = the benefit card** (photo, "BEST IF YOU…" caps label, name, decision line); depth sits behind "Open" between hairlines, never on the page.
6. **Every page ends in three beats:** a named Verdict · "How we checked this" behind one link · 2–3 photo "Read next" cards.

## 6 · Motion (SAMA, measured; nothing else)
- Text: fade-up from 68 px, 1.25 s ease, once (`.fx` → `.fx-in`); siblings stagger 150 ms; headings 500 ms.
- Photo banners: curtain wipe (`.curtain`, `background-attachment: fixed`, desktop only), overlay 20–25%.
- Drifting row: 73 px/s linear, rewind 5 s, pause on hover/touch. Slider: 2 s hold + 0.5 s slide.
- Open/close: height 0.45 s ease, arrow turns (`.acc-panel`, `.acc-arrow`). Hover colour 0.25–0.3 s.
- Accents (one per page): button pulse 3.2 s + shine 4.5 s · VS badge rings 1.75×, 3.2 s, second ring 1.1 s late · goal-bar sheen 12°, every 9 s after 1.5 s.
- Photo hover zoom: only on photo tiles, 1.06 over 0.9 s (approved on Home). Nothing bounces, flips, spins or slides in from the side. `prefers-reduced-motion`: all off.

## 7 · Forbidden on any inner page
Tables of clinical shorthand (any grid of Type / Does / Suits / Evidence) · walls of text (> 60 words unbroken) · evidence lists, citation brackets [1][2] or source lists on the page (sources go behind one link at the foot: "How we checked this") · lines marked [FOUNDER] / [VERIFY] · brand names or prices on sign/decision content (brands only in the Boutique market list, no price ranking) · a card without a photo or without a decision · mood images or quotes with no takeaway · pop colour per card · more than one rich moment · icons or drawings she has not approved (5b set is a DRAFT until her yes) · emoji, filled or coloured icon packs · a glossary page or a hover-only tooltip · AI images shown as real results.
