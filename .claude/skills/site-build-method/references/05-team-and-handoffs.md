# Team (agents) and the hand-off chain

## Hire on day 1 (Orarito hired most of them only after a rejection)
Write each as `.claude/agents/<project>-<role>.md` in her XML shape: persona (specialty, years, market, tone) · context (files to read first: BRAND-SOURCE, voice rules, banned list) · task (one verb) · constraints (incl. "if you don't know a number, say you don't know") · output_format · example.

| Role | Owns | Orarito file to copy and adapt |
|---|---|---|
| Evidence writer | Facts with sources and levels, DRAFT for expert review | orarito-evidence-writer.md |
| Creative director / head writer | The idea and the final words (both languages) | orarito-arabic-creative-director.md |
| Arabic marketing copywriter | Transcreation, never translation | orarito-arabic-marketing-copywriter.md |
| Voice guardian | Rewrites into the house voice without changing facts | orarito-voice-guardian.md |
| Editorial story director | Order, hooks, believability of a page | orarito-editorial-story-director.md |
| Site architect | Structure and order of pages; never codes | orarito-site-architect.md |
| Visual identity director | Layout, colour rhythm, photo placement, motion rules | orarito-visual-identity-director.md |
| Visual QA editor | Checks screenshots before she sees them | orarito-visual-qa-editor.md |
| Launch QA editor | Speed, late photos, motion, technical health on live | orarito-launch-qa-editor.md |
| Domain auditor (if needed) | e.g. quiz/clinical safety | orarito-dental-quiz-auditor.md |

Claude's own role: Technical Director and builder. It does not write copy, design new pages or give legal/medical sign-off.

## The chain (one piece of content, start to live)
1. Evidence writer → facts file (DRAFT, sources, [VERIFY] where unknown).
2. Expert review by her (clinical/legal/etc.).
3. Creative director → words; voice guardian / story director → review.
4. Her yes on the words.
5. New look needed? Claude writes ONE Claude Design brief → she returns image/HTML.
6. Claude builds exactly → snapshot check → visual QA agent → before/after screenshots (390 + 1440).
7. Her yes → batch → one merge to main → she confirms live.

## External writers (ChatGPT etc.)
One complete task file per job (`CHATGPT-TASK-NN-*.md`), an inbox file of what is awaited, must-include items listed, facts only from the evidence files.
