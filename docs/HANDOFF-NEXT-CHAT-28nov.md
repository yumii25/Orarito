# Orarito · handoff for the next chat (28 Nov 2026, late)
Branch with all work: `claude/sleepy-allen-3i3yq5` (NOT merged to main yet: main needs her yes). Preview link: https://claude.ai/artifact/KWLaKFbcKwEddHqR2cbvfA (how to rebuild/publish: `scripts/demo/README.md`).

## Her standing rules from this session (also in orarito-website/CLAUDE.md "How to work with the founder")
1. **Dentist's brain, Vogue delivery, a benefit in every click.** Substance = clinical, evidence-based, the DIFFERENCE between products and steps (which, for whom, when, combinations, myths vs facts, everyday vs high-end). Vogue = only the delivery. Every tap gives a comparison, a decision ("If you…, choose…, because…") or a corrected myth. Always say WHY.
2. **The vision (her words + mine, agreed):** "Most women think oral care is just brushing. Orarito explains the difference: how to brush, which tool, which toothpaste, which mouthwash, when and how to combine them, from what's really on the market, with a dentist behind every choice."
3. **Colour:** inner pages = SAMA system (cream base, `c-sage`/`c-stone` cards, `band-khaki` bridges) + ONE rich moment per page (`moment-terra` or `moment-mocha`) + Vogue type ("option C"). She finds all-green pages monotone: she will re-do inner-page visuals herself later. **Home stays as it is** (her decision), except what she approved today (terracotta jolt card, sage comparison band, "It's time" photo next to the Protocol, blush Whisper; tool shelf and faces mosaic were REMOVED by her).
4. **Key word in another colour** (terracotta on light, apricot #E2B48C on sage/dark).
5. **The visual QA editor (`orarito-visual-qa-editor`) checks every build BEFORE she sees it.** She was angry when this was skipped.
6. **Efficiency (her order):** small fix = change only that line, check only that spot with ONE small screenshot, publish only the changed page, short replies. One build per batch. No full-site screenshot audits except before launch.
7. Words first, build after her yes; never invent data; never re-argue her decisions (say a risk once); never spend paid credits without her yes.
8. Replies: simple Egyptian Arabic, labelled Observed / Inferred / Proposed, end with "إحنا فين · مستني منك · الخطوة الجاية".

## Team hired this session (`.claude/agents/`)
- `orarito-editorial-story-director` (the "Vogue writer"), `orarito-visual-qa-editor`, `orarito-evidence-writer` (facts), **`orarito-dental-quiz-auditor`** (new: 15+ yrs Gulf dental health-education quizzes; audits any quiz or questionnaire).

## What is BUILT (on the preview)
- **Structure (her yes 28 Nov):** Home · Ritual · Oral boutique · Oral Lab.
- **Oral boutique (new, structure only):** `/boutique` hub + 3 chapters `/boutique/toothpaste-fluoride`, `/boutique/between-teeth-brushes`, `/boutique/mouthwash`. Content = `docs/05-content/core-01..03` converted by `scripts/core-to-json.py` → `src/content/core/*.json` (internal flags, citation numbers and file paths removed; phone tables stack as cards; takeaways in blush panels; the story section is the page's one terracotta moment). Visual QA blockers applied; she will edit visuals.
- **Home first carousel** = the core as her questions: Which toothpaste is yours? · Floss, brush or water? · Which mouthwash, and when? · Is an expensive brush worth it? · Your Smile Profile · The Oral Lab · Whisper It.
- **Awareness Quiz** `/awareness` (9 questions after the Gulf auditor's audit: why + proof level + "Did you know" Dyson panel in deep ink + decision band; 3 levels → guided path). Temporary entry: line under the Home hero button. Content `src/content/awareness-quiz.json`, JS `public/js/quiz.js`, copy + her clinical wording in `docs/05-content/awareness-quiz-copy-v1-28nov.md`, audit `awareness-quiz-AUDIT-28nov.md`.
- Oral Lab (gums story) + GLP-1 + sensitivity articles; Ritual hub + 6 ritual pages; Ritual hub also links Smile Profile and 21-Day Ritual.
- Pages not built yet open a styled **Coming soon** page in the preview.
- **All fonts self-hosted** in `src/fonts/` (Google's font service broke `next/font/google`); variable fonts declared as weight RANGES (fixed: everything rendered Light).

## OPEN, waiting on her
0. **The Edit (toothpaste, built + published 28 Nov late):** she said the content gives no benefit and the visuals are weak; PARKED ("we will revise it later"). When resumed: rebuild the 8 cards in the BENEFIT CARD SHAPE (CLAUDE.md) from core-01 part 1b, Vogue writer first, words to her before build; photos = "The Texture Portrait" series (8 types, same stone/light/45°/4:5, one telling object each), she picks Google Flow (she generates from my prompts) or Magnific (price first). Then the same pattern for chapters 2 and 3. Tables on the chapters were never approved by her.
1. Entry flow final placement of the quiz (hero button vs carousel card); the temporary hero link stays until then.
2. Core chapters: her clinical answers (lists at the end of each `core-0X` file): adult toothpaste amount ("pea"?), stannous fluoride naming, 2,800/5,000 ppm prescription status in Kuwait, fluoride rinse age 8 vs 6, braces → fluoride rinse?, floss before/after brushing, everyday vs high-end price display, chlorhexidine 0.2% OTC wording, daily rinse optional?, whitening rinses, alcohol-free for religious preference, **hyaluronic acid hero wording** (evidence does NOT support "for all gum disease"; proposed "the care step for gums that are healing, sore or dry").
3. Smile Profile v2 (`docs/05-content/smile-profile-copy-v2-28nov.md`) + the info table to tailor tools (6–7 questions: who/age, caries history, sensitivity, spaces, appliances, bleeding, dryness/meds, recent procedure; carry over Home section 2 taps) + retention structure (one answer + 3 personal doors + 21 nights + reasons to return): her yes, then the writer rewrites, then build.
4. GLP-1 images (her image 1 edit; pen photo used on the GLP-1 door; glass photo on the sensitivity door), toothpaste comparison concept, miswak/oils photos.
5. Push to `main` (her ok), then the parked technical list `docs/08-build/functionality-gaps-28nov.md` (Vercel, Supabase, Resend, analytics…) and Arabic.

## Next steps, in order
1. Read this file, `orarito-website/CLAUDE.md`, `scripts/demo/README.md`.
2. Ask her ONE thing at a time from OPEN; she wants to edit visuals on the structure now.
3. Build Smile Profile + 21-Day Ritual pages properly (structure first), run the QA editor, publish.
