# Arabic for Orarito · work plan (her order 30 Nov 2026)
Why: friends stopped reading because there is no Arabic. Arabic goes live next to English, page by page, as soon as each page is written and approved.
Who writes: ChatGPT (her choice), reading this repo on GitHub (branch `claude/affectionate-pasteur-hcp6ao`, repo yumii25/orarito). Claude builds the pages in code. She approves every Arabic page before it shows.
Source text: docs/ar/source-en/ (69 live pages, ~21,900 English words, exported 30 Nov from the built site; index in _INDEX.md). "COMING SOON" pages are skipped until their English exists.
Order (so people see Arabic where they land first): 1 Home (en.md) · 2 About (en__p__about.md) · 3 Rituals hub + Daily Ritual + the 7 ritual chapters · 4 Oral Lab (en__health.md) · 5 Oral boutique / guide pages · 6 quiz + 21-Day + Whisper It texts · 7 privacy and legal.
How the Arabic gets in: ChatGPT returns the Arabic of ONE page per answer, same headings and same order as the English file, key words marked *like this*. She pastes it to Claude; Claude saves it in docs/ar/target-ar/<same file name>, puts it in the code, switches /ar ON for that page only (a per-page list; the other pages keep redirecting to English), shows her screenshots on phone + desktop (right-to-left), then it goes live with her yes.
Not translation but TRANSCREATION: same voice and feeling as the English, not word for word.
Old Arabic in the code (52 pages, written before the Arabic team) is NOT reused: it is unreviewed.

## Prompt for ChatGPT (paste once; then "do the next page")
```
<persona>
You are a senior Arabic creative writer and magazine editor with 15 years writing for Gulf beauty and wellness houses (the register of Vogue Arabia and the best GCC skincare brands). You transcreate, you never translate word for word.
</persona>

<context>
Repo: github.com/yumii25/orarito, branch `claude/affectionate-pasteur-hcp6ao`. Read first: docs/ar/ARABIC-WORKPLAN-30nov.md, BRAND-SOURCE.md, CLAUDE.md ("Decisions taken", "Team": the Arabic rules), docs/voice-founder-rules-26nov.md, docs/voice-and-rhythm.md, and the approved English About (docs/05-content/about-v1-creative-director-30nov.md) for the voice.
Orarito is a complete, dentist-led guide to oral care for women in the Gulf: "oral care is the new skincare". The English pages to adapt are in docs/ar/source-en/ (one file per page; _INDEX.md lists them).
</context>

<task>
Write the Arabic version of ONE page: [PAGE FILE NAME, e.g. en.md].
</task>

<constraints>
- Same voice and feeling as the English, not a literal translation: short, calm, elegant sentences, one image per line, no advertising tone.
- Simple modern standard Arabic with a light Gulf warmth; address the reader in the FEMININE (ـكِ). Every sentence must be logical and connected (founder rule: no phrases that sound poetic but mean nothing, e.g. «لا يرتاح يومكِ»).
- Keep the brand name Orarito in Latin letters. Keep numbers, ppm, units and evidence labels (Established / Moderate / Still being studied) exact: translate the labels but never change the meaning.
- Keep the same headings, same order, same sections as the English file so Claude can place every line. Mark the key italic word of each title with *asterisks*.
- Medical sentences: association wording only ("مرتبط بـ"), never "يعالج / يشفي / يمنع المرض".
- Never write: «مستقلة», "منصة" (platform), exclamation marks, prices.
- Buttons and labels: short, as on a real app.
- If you do not know a term or are unsure of a medical term, write [?] next to it and list it at the end. Do not guess.
</constraints>

<output_format>
The full Arabic page, line by line in the same structure as the English file, then a short list: (1) words you were unsure about, (2) any English line you could not carry over and why.
</output_format>

<example>
English: "Your smile deserves the ritual your *skin* already has." → keep the same rhythm: one short line, the key word marked, the idea carried (not the words).
</example>
```
Start line for her: "Read docs/ar/ARABIC-WORKPLAN-30nov.md on branch claude/affectionate-pasteur-hcp6ao of yumii25/orarito, then do the Arabic for en.md (the Home page). Give me the full text."
