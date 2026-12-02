# Reverse-engineering a reference site (measure, don't describe)

Used on SAMA (main reference), Mouth Loob, Doctor Saliva, Paula's Choice, YesStyle and others. Evidence: `docs/research/_tools/`, `docs/research/sama/`, `docs/research/desktop-comparison/evidence/` (277 shots, 59 JSON files).

## Labels on every point
SEEN · MEASURED · MY READING · NOT SEEN. Read-only; ask before saving or spending. (Template: `docs/research/_tools/Brand-analysis-prompt.md`.)

## Steps
1. **Test access first** with curl / Playwright (some sites block tools; note "Blocked" in the coverage log rather than guessing).
2. **Capture** with Playwright at 390×844 and 1440×900: scroll the whole page so lazy content loads, full-page screenshot, save the text. (Scripts: `research-scripts/sama.js, collect.js, menus.js, verify.js`; `sheet.py` cuts contact sheets.)
3. **Computed styles** via `getComputedStyle` on headings, body, labels, buttons, sections: font family, weight, size, line height, letter spacing, colour, background, padding, radius. Save as JSON.
4. **Motion timed live**, never from stills: record the scroll, extract frames (every 2 s, every 0.5 s around transitions), measure distance and duration. Orarito results: fade-up 68 px / 1.25 s, stagger 150 ms, headings 500 ms, curtain wipe (fixed background, ~727 px, 20–25 % overlay), carousel drift ~73 px/s with 5 s rewind, button pulse 3.2 s, shine 4.5 s (`docs/research/sama/SAMA-motion-instructions.md`).
5. **Structure inventory**: every section in order, its surface colour, image type, text length, button style.
6. **Voice dump**: all page text saved; pick lines that show rhythm, sentence length, the italic key word.
7. **Coverage log**: Reviewed / Partial / Blocked / Untested per page.
8. **Turn into rules**: gap table (reference vs ours, per type role and surface), then CSS tokens and a visual-rules file. Rules carry the measured numbers.
9. **Take / never take table**: patterns and feeling yes; their name, logo, photos, exact claims no (borrowed lines go on a legal-review list).

## Before showing anything built "like the reference"
Put our screenshot beside the reference screenshot at the same width (390 and 1440) and say in one line which measured rule each part follows.
