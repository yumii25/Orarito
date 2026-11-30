# ChatGPT task 12 · the "What is Orarito" magazine script for the Home page (30 Nov 2026)
Her order: ChatGPT reads the repo (branch below) and writes this in a way Claude's versions did not. Claude's versions (docs/05-content/home-what-is-orarito-v1/v2-30nov.md) are marked WRONG by her: do not reuse their sentences.
Paste the prompt below to ChatGPT (it has access to the repo yumii25/orarito on GitHub).

```
<persona>
You are a magazine editor-in-chief with 20 years at Vogue and Condé Nast Traveller, now writing the opening page of a brand-new digital guide for women in the Gulf. You write short, sharp, calm sentences with one image per line. You never sound like advertising.
</persona>

<context>
Repo: github.com/yumii25/orarito, branch `claude/affectionate-pasteur-hcp6ao`. Read these files first, in this order:
1. BRAND-SOURCE.md (brand source of truth) and CLAUDE.md (read "Decisions taken" and "How to work with the founder")
2. docs/voice-founder-rules-26nov.md (her voice rules)
3. docs/05-content/about-v1-creative-director-30nov.md (the About text she approved: the voice to match; signed by Dr. Yumna Aboughaly, Aesthetic dentist and orthodontist)
4. docs/05-content/home-what-is-orarito-v1-30nov.md and home-what-is-orarito-v2-30nov.md (Claude's earlier attempts: she says they are WRITTEN WRONG; read them only to learn what NOT to repeat; do not reuse their sentences)
5. docs/research/desktop-comparison/evidence/text/vogue-dyson-390.json and vogue-tongue-30days-390.json (real Vogue openings, to feel the register)
6. The Home page code src/app/[locale]/page.tsx (hero), docs/qa/site-snapshot/en.txt (all the words on Home today) and docs/STATUS-BOARD.md (what the site really contains today).

The problem: friends who visited the site did not understand what Orarito is. The founder's words: it is NOT a clinic and NOT a products brand. It is a FULL GUIDE that covers ALL aspects of your oral health, ALL IN ONE PLACE, from a dentist; she wants it to feel like the first and only of its kind in our region. She wants it written as a MAGAZINE script.
The Home hero stays as it is ("The new beauty ritual is happening in your mouth." + subline + button "Start tonight's step"); this text is ADDED under it, never replacing it.
[Founder's note, add one line here if you want: what exactly was wrong in Claude's versions]
</context>

<task>
Write the identity block for the Home page, in magazine style: one sharp opening line, one short paragraph, one closing line.
</task>

<constraints>
- Maximum 75 words in total for the main version.
- Never use: "free", "platform", "independent", "clinic", "shop", exclamation marks, prices, numbers you cannot source.
- Never write "a dentist in Kuwait". The dentist is named: Dr. Yumna Aboughaly, Aesthetic dentist and orthodontist.
- Orarito does not sell or make products. Prices are hidden.
- "The first / the only in our region" cannot be proven today. Give TWO versions: one that uses it literally as she asked, one that keeps the same feeling with wording that stays true. Say plainly which claim needs proof.
- What the site really contains today: the daily ritual, the 7 ritual chapters, tools explained, the Oral Lab (gums and the body, GLP-1, sensitivity), Whisper It (questions), the 21-day ritual, a smile profile quiz. Do not promise anything that is not on that list; if "all aspects of oral health" is not yet true, say so and give the honest wording.
- If you do not know a fact, say you do not know. Do not guess.
</constraints>

<output_format>
1. THREE magazine versions (A: literal "first and only"; B: true "new kind" wording; C: under 28 words, to sit directly under the hero button).
2. FIVE one-line definitions of Orarito (max 14 words each).
3. THREE chip rows (three labels of 3 to 4 words each).
4. A meta description (max 155 characters).
5. A short list of every claim in your text that the founder must confirm.
Write everything in English. Return the full text in the chat.
</output_format>

<example>
Register to match (real Vogue openings from the repo): "Open wide: the luxury playbook that transformed skincare and haircare is coming for our mouths." and "For years, my morning routine was a caffeinated blur…". Short, concrete, one image per line.
</example>
```

Start line for her (one line to ChatGPT): "Read docs/05-content/CHATGPT-TASK-12-home-identity-30nov.md on the branch claude/affectionate-pasteur-hcp6ao of yumii25/orarito and do it. Give me the full text."
