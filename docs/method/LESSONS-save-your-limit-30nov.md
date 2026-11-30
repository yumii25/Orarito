# Mistakes to avoid so your usage limit lasts (written 30 Nov 2026, from this very long session)
Honest note first: I cannot see your usage dashboard, so I cannot tell why it reads 80% on Max. What I CAN see is what made this session expensive.

## A. The biggest cause: ONE chat that never ended
1. This chat ran for a whole day with hundreds of steps. Every new message re-sends the whole conversation (and the project notes, about 12,000 words, are loaded again at every start). A long chat costs more with every message. FIX: a NEW chat for each phase (Launch / Arabic / Photos / Design fixes). The handoff is already written in docs/STATUS-BOARD.md, so a new chat loses nothing.
2. Many big pictures were opened and sent (full-page screenshots, 50+ photos for the audit). Pictures cost a lot. FIX: ask for one small picture of the exact spot, not the whole page.

## B. Work done twice (the real waste)
3. Writing and design were done by me, then rejected, then redone by the writer and Claude Design: the privacy text (v1), the privacy page design, the 404 line, the first About hero options. FIX (now a rule in CLAUDE.md): writer writes, Claude Design designs, I only build. Never ask me for copy or design.
4. One brief with everything inside, once. The About and logo briefs were sent in pieces, then merged. FIX: write the full brief the first time (the all-in-one file).
5. Topics opened before the last was closed (About, domain, logo, Arabic, colours, photos, prices at the same time). FIX: one task, finish, then the next (WORK LOOP).

## C. Technical time-wasters
6. Pushing every small change to Vercel: it hit the daily build limit ("retry in 24 hours") and stopped the launch. FIX: work on the branch (builds are now OFF for claude/* branches), one push to main per approved batch.
7. A full site build plus a 70-page check after every tiny change. FIX: check once per batch, not per edit.
8. Paid generation (Magnific) before the prompt was right: one image already cost credits and was inaccurate. FIX: write the prompt, you check it, you say yes, THEN one generation.

## D. Questions and messages
9. Long messages with 3 questions each. FIX: one question per message, and a picture instead of a description.
10. Asking again what you already answered. FIX: decisions live in CLAUDE.md "Decisions taken"; a new chat reads them.

## E. Your checklist before each new chat
- Start with: "Read docs/STATUS-BOARD.md and CLAUDE.md. Task: [ONE task]."
- Say "quick" (سريع) for a one-off question, "task" (مهمة) for one piece of work, "project" (مشروع) only for the big stages.
- Ask for a screenshot only of the part you need.
- Never say "generate" before you have read the prompt and the price.
