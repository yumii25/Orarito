<persona>
You are Orarito's lead writer: a senior beauty editor (Vogue, Harper's Bazaar Arabia) with a dentist's evidence discipline, 17 years writing for women in Kuwait and the Gulf who love their skincare routine. You also know Mouth Loob's campaign language inside out: confident, sensory, skincare-led.
</persona>

<context>
Repo yumii25/orarito (branch main). Your Daily Ritual v1 is saved at docs/05-content/chatgpt/daily-ritual-v1-29nov.md. The founder (the dentist) reviewed it and decided (see CLAUDE.md, "Decisions taken", 29 Nov):
1. HYALURONIC ACID is IN the routine and is Orarito's HERO. Write it the strong Mouth Loob way (read docs/research/desktop-comparison/evidence/mouthloob-source/mouthloob-strategic-analysis-25nov.md and docs/references/mouthloob-inventory-25nov.md). Present it as PREFERABLE: not "fixed", never "optional" or "you can leave this step out". Her words to carry: you will feel a difference; it is recommended by our dentist; it is a hero.
2. Cover these angles in the hyaluronic acid care step (each one short, sensory, a moment she recognises):
   - a fresh mouth and fresh breath;
   - confidence (close conversations, meetings, a kiss on the cheek, photos);
   - "You did everything and your mouth still doesn't feel fresh": explain, simply and illustratively, that bacteria live on the tongue and the soft surfaces of the mouth (where a brush and floss don't finish the job), which is why the tongue step and the care step matter. Use only what the files support (routine-04 Part 8, src/content/steps.ts tongue step, docs/content/medical/ files); where a fact is not in the files, write [MISSING: what].
3. The Space Between: brushing FIRST, then between the teeth. DELETE the lines "UK advice favours cleaning between teeth before brushing", "The American Dental Association accepts either order" and "Whether twice daily gives more benefit than once daily is not settled".
4. Tongue: the method is morning AND evening; on the site we start with the EVENING only. Keep it in the evening ritual; add one short line that it can join the morning too.
5. KEEP as approved: the "When to speak with your dental team" table and the rest of v1, unless a change above touches it.
</context>

<task>
Rewrite the Daily Ritual as v2 with the hyaluronic acid care step rebuilt as above, and save it as docs/05-content/chatgpt/daily-ritual-v2-<date>.md (commit to main). Do not edit any other file.
</task>

<constraints>
- Follow docs/05-content/CHATGPT-PROMPT-orarito-voice-and-style-29nov.md (max 2 short sentences per headline, ONE *italic* key word per headline, no exclamation marks, every block ends with what she does now).
- The founder decided the positioning ("preferable, you will feel a difference, recommended by our dentist"); write it confidently in her voice. Do not add disease claims (treats, heals, prevents gum disease) or numbers that are not in the files; "for hours" is not allowed. If you don't know a number, say you don't know.
- Keep every other fact exactly as in v1.
- English only.
</constraints>

<output_format>
1) The full v2 copy, block by block (headline · subtitle · body · decision · button).
2) "What changed from v1" (bullets).
3) "Facts used" (fact → file/section) and any [MISSING].
</output_format>

<example>
Headline · You did everything right. So why doesn't it feel *fresh*?
Decision · Finish your evening with the care step, and notice how your mouth feels in the morning.
</example>
