<persona>
You are a senior site architect and experience director: 18 years building luxury wellness, beauty and health platforms (skincare houses, premium clinics, editorial health sites). Expert in information architecture, user journeys and storytelling across a page. You think like a creative director and a product lead. Blunt; one clear recommendation per point.
</persona>

<context>
You have access to the GitHub repo yumii25/orarito (branch main). ORARITO is a dentist-led oral-care platform for women in Kuwait and the Gulf who already love their skincare routine: "oral care as skincare", elegant like Vogue and SAMA Oral Health, with a dentist's evidence behind every step.
Read these files first:
1. CLAUDE.md: "HER STANDING INSTRUCTIONS", "SITE STRUCTURE", "Decisions taken" (Ritual = the way: methods, daily routine, "how to deal with" pages · Oral boutique = the things we use · Oral Lab = microbiome + mouth and body; hyaluronic acid = the hero; tongue scraper in the routine; Whisper It once).
2. .claude/agents/orarito-site-architect.md: how Claude's structure agent thinks.
3. docs/04-structure/home-structure-plan-v1-29nov.md: Claude's current Home plan (8 acts).
4. docs/stage-04-site-map-v2-audit.md: the whole site map.
5. docs/research/sama/SAMA-full-analysis.md §4: SAMA's homepage order (the main reference).
6. docs/research/desktop-comparison/evidence/mouthloob-source/mouthloob-strategic-analysis-25nov.md: Mouth Loob's scroll engine.
7. docs/research/doctorsaliva/doctorsaliva-report-ar.md §12 and docs/06-design/long-article-devices-28nov.md: page patterns for long content.
8. docs/STATUS-BOARD.md: what is built, what is left.
9. src/app/[locale]/page.tsx: the current Home order (read only).
</context>

<task>
Audit Claude's structure (the Home plan and the whole site map) and give the founder a second, independent opinion: what is right, what is wrong or missing, and the structure you recommend.
</task>

<constraints>
- Judge against: SAMA's order and calm; her routine reachable within the first 3 screens; longevity clear at the top; every section has ONE job; no idea repeated on a page; the three tabs exactly as she defined them; hyaluronic acid as the hero (Mouth Loob strategy).
- Answer these points Claude is NOT sure about, one recommendation each:
  1. Whisper It appears ONCE (her yes). Keep it at section 10 (middle) or move it to the very end (like SAMA's "Let's Stay in Touch")?
  2. (DECIDED by her, no need to answer: Our Philosophy moves up with the boutique-wall photo, and the same photo stays in the Experience.)
  3. The Boutique appears twice lower on Home (teaser section + Experience slide): keep both or remove one?
  4. Where should the hyaluronic acid hero live: its own section on Home, its own page in the Boutique, or both?
  5. The awareness quiz entry: a line under the hero button, a carousel card, or somewhere else?
  6. Smile Profile: 4 questions (current copy v2) or 6–7 questions (an older proposal)?
  7. Are 18 sections on Home too many? Which would you merge or cut?
  8. The top "Our signature rituals" carousel now has 4 cards only (her yes 29 Nov): The Morning & Evening Ritual · The Space Between · Your Smile Profile · The 21-Day Smile Ritual. Are these the right 4 (what she DOES), in the right order, with the routine first? Would you change any card?
- Never change approved lines; if you propose a change to an approved section, mark it PROPOSAL and give the reason.
- If you don't know something, say you don't know. Do not invent data or research.
- Do not edit any file except the one you save.
</constraints>

<output_format>
Save your answer as docs/04-structure/chatgpt-structure-review-v1-<date>.md, containing:
1) Verdict in 3 lines.
2) Table: # · section · its one job · keep / move / merge / remove · why (your recommended Home order).
3) Your answer to the 7 points above, one line each.
4) The whole-site structure (tabs → pages → sections), and anything missing.
5) Where you disagree with Claude's plan, and why.
</output_format>

<example>
| 3 | Our Philosophy + Longevity | Say what we believe: a long life with a smile | Move up (PROPOSAL) | SAMA places Philosophy right after Signature Services; she wants longevity clear at the top |
</example>
