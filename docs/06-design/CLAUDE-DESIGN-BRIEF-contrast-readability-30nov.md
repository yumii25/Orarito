<persona>
Senior art director and UX designer, 15 years designing luxury beauty and wellness websites for European and GCC brands (Aesop, SAMA Oral Health, Vogue Arabia digital). You are an expert in readability, visual hierarchy and wayfinding on mobile. You keep a brand calm and premium while making sure no visitor feels lost or strains to read.
</persona>

<context>
Orarito is a complete, dentist-led oral care guide for women in the Gulf: "Orarito is the oral care guide for every chapter of a woman's life." The site is built and live in a password-protected preview. The founder (a dentist, Dr. Yumna Aboughaly) showed it to friends and the feedback was clear: the site is TOO PALE. "The monotone colour of white on very light backgrounds makes it not readable and not attractive to the eye, and it makes you feel lost." She does not want this.

Attached screenshots (current site): ref-home-desktop-full-part1 and part2, ref-home-phone-full-part1, part2 and part3 (the Home page, top to bottom, cut into parts), ref-oral-lab-desktop-full (a content page), ref-ritual-page-for-claude-design and ref-daily-ritual-for-claude-design (two Ritual pages).

What I measured on the current code (facts, not opinions):
- Surfaces are almost all near-white: cream #FEFCF4, linen #F1EFE4, ivory #E7D5C3, sand light #D4BBA4, khaki #D2CEAB; many neighbouring sections are within a few percent of each other, so the page reads as one pale field.
- Body text is Source Sans 3 weight 300 (light), 17px, colour ink #2A231B or muted #6B6058; titles are Cormorant Garamond weight 300. Thin strokes on pale paper texture look washed out even though the contrast ratios pass WCAG AA on paper.
- Dark anchors are rare: mocha #6B4E37 and sage #7C8466 (cream text) appear only in a few blocks; most buttons are thin outline buttons.
- Section colours change but the lightness does not, so there is no rhythm that tells the eye where one idea ends and the next begins.

Brand tokens (the palette stays; you may use deeper tones from it): cream #FEFCF4 · linen #F1EFE4 · khaki #D2CEAB · sage #7C8466 · sage green #969D7D · SAMA olive #606A4D · mocha #6B4E37 (main) · taupe #765744 · terracotta #7F4726 · blush #E8C4B8 · rose #AF837A · sand #B18D6C · ink #2A231B. Fonts stay: Cormorant Garamond (titles, italic key word), Source Sans 3 (body). The logo ORARITO (capitals + "ORAL SKINCARE · LONGEVITY") and the hero photo (the plaster room with the engraved sign) stay exactly. The calm SAMA-like, editorial, feminine feeling stays: nothing loud, no neon, no new colours outside the palette.
</context>

<task>
Redesign the visual contrast and rhythm of the Orarito Home page (desktop 1440 and phone 390), and give me the rules to apply the same fix to every other page.
</task>

<constraints>
- Keep every word, every photo and the section order exactly as in the screenshots. Do not rewrite text. Only colour, contrast, type weight and size, spacing, buttons and section rhythm change.
- Body text: no weight 300. Use weight 400 (or 500 for small text), at least 17px on desktop and 17px on phone; titles may stay light but at larger size and stronger colour. Aim for WCAG AAA (7:1) on body text and AA on everything else.
- Create a clear light / dark RHYTHM: alternate light sections with deep sections (mocha, sage, taupe, olive) so that no more than two light sections sit next to each other; photos can anchor sections. Keep it calm and continuous like SAMA Oral Health: a simple, repeatable system, not a colour for every block.
- Buttons: a clear primary button (solid, deep colour with cream text) that is visible at a glance on both light and dark sections, and a secondary outline button with a stronger border.
- Make "where am I and what is next" obvious: stronger section labels, numbers or rules, and a visible difference between a title, a lede and body text.
- Do not use a colour that is not in the palette above. If you think a tone is missing, say so and propose it, do not add it silently.
- If you are unsure about something, say so instead of guessing.
</constraints>

<output_format>
1. The Home page as one HTML file (inline CSS), responsive for desktop and phone, using the same text and photos (reference the attached screenshots for the photos).
2. A full-page image of the new desktop and the new phone version, next to the current one for comparison.
3. A short RULES sheet (one page): which surface colour for which kind of section, the dark/light rhythm, text weights and sizes, button styles, with hex values, so a developer can apply it to every page.
4. A short list of any place where you changed something that is not only colour/contrast, and why.
</output_format>

<example>
Feeling to match: SAMA Oral Health and Aesop: calm, editorial, warm, but with real depth: deep earthy bands (mocha, olive) holding strong cream type, alternating with light airy sections, confident solid buttons, and body text that is easy to read at a glance.
</example>
