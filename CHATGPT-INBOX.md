# CHATGPT INBOX · Orarito · what Claude needs from ChatGPT (30 Nov 2026)

ChatGPT: you are the writer. Read this file and the files it names in the repo yumii25/orarito.
Rules for every task: docs/05-content/CHATGPT-MASTER-PROMPT-writing-tasks-29nov.md (voice, facts, format) + docs/voice-founder-rules-26nov.md.
Facts ONLY from docs/content/medical/. If a fact is not there, write [VERIFY] and do not guess.
Your GitHub connection can READ this repo but cannot SAVE to it. So: give the founder the FULL finished text in the chat, in Markdown, one task per answer. She pastes it to Claude. Claude checks the facts, shows her, she says yes, Claude builds it on the site.

## Already done (do NOT redo)
- The 21-Day Smile Ritual (built on the site).
- Daily Ritual v1 (her decisions recorded in CLAUDE.md, "29 Nov her decisions on Daily Ritual v1"). The Daily Ritual PAGE was built on 30 Nov from v1 + her decisions; write v2 only if the founder asks.

## To write now, in this order (deadline: today)
1. ~~Daily Ritual v2~~ DONE: she pasted it 30 Nov, built on /en/daily-ritual.
2. **PRIVACY POLICY FIRST, then Terms + Cookie policy + Medical disclaimer + Affiliate disclosure** (her order 30 Nov: this is the first task now) — master prompt task 9, plain language, warm Orarito voice, short sections with headings. Her decision 30 Nov: NO lawyer review, so do NOT write "[DRAFT · LEGAL REVIEW REQUIRED]".
   WHAT THE SITE REALLY COLLECTS TODAY (checked in the code by Claude, 30 Nov). Write ONLY this; do not use supabase/schema.sql (it lists tables for the future, not what is collected now):
   - Whisper It: the question she types + the site language. No name, no email. Stored in Supabase (database company; project region: Mumbai, India). Read only by the Orarito team.
   - On her own phone/browser only (localStorage, never sent to us): her routine and Smile Profile answers, her 21-Day Smile Ritual progress and check-ins, her shelf, and her cookie choice ("orarito_consent").
   - Cookie banner: essential only; analytics are OFF (no analytics provider is connected). If one is added later, it starts only after she says yes.
   - No account, no sign-in, no email list, no payments today. (An email sign-up is planned: write one short line "If you choose to give us your email in the future, we will tell you here what we keep and why" — no more.)
   - Hosting: Vercel (the company that serves the website), which keeps standard technical logs.
   - Store links (/go/…) open the store's site; some links may earn a commission later; the store's own privacy policy applies there.
   - Age: content for everyone; any future account is 18+ only.
   - Contact for privacy requests: write [CONTACT EMAIL] (she will give it).
   - Country of the business: Kuwait. Do not cite laws by name unless you are sure; if unsure, say you don't know.
3. **Hyaluronic acid hero page** — master prompt task 2. Every evidence point from docs/content/medical/routine-04 Part 8. Her decision 30 Nov: write every good thing about it, taken from Mouth Loob (docs/research/desktop-comparison/evidence/mouthloob-source/). No "your mouth needs it most", no "for hours".
4. **Four "how to deal with" pages** — master prompt task 6: bleeding gums · bad breath · dry mouth · sensitivity.
5. **About** — master prompt task 8. Voice "we". No founder portrait, never "a dentist in Kuwait", never "independent".
6. **Tool hygiene page** (Oral boutique): what it does · who needs it · what it cannot replace · how to clean a toothbrush, a brush head, a retainer/aligner and its case, a tongue scraper · when to replace each. Same Benefit Card shape as the master prompt.
7. **Teeth whitening** — docs/05-content/CHATGPT-TASK-10-whitening-30nov.md. WAIT: its facts file docs/content/medical/whitening-methods-30nov.md is not in the repo yet; Claude will say when it is.

8. **Doctor Saliva quiz, reverse-engineered → Orarito email sign-up** — docs/05-content/CHATGPT-TASK-11-doctorsaliva-quiz-reverse-30nov.md (you browse her quiz; Claude cannot).

## How the founder starts each one (one line to ChatGPT)
"Read CHATGPT-INBOX.md in yumii25/orarito and do task 2. Give me the full text."
(then task 2, 3 … one at a time)
