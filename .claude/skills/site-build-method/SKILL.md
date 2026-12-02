---
name: "site-build-method"
description: "Use at the start of ANY new website or brand-site project for Dr. Yumna (or a client), and at the start of every stage chat: the ordered method distilled from building Orarito (24 Nov–2 Dec 2026), the gates, the team, the technical setup and every mistake that cost time, so the next site is built faster."
---

# Building a brand website: the Orarito method (v1 · 2 Dec 2026 · DRAFT until her yes)

This skill is the METHOD, not the Orarito look. Every new site gets its own brand, references and words. Orarito is quoted only as evidence of what happened.

Source of every claim here: the Orarito repo (CLAUDE.md, BRAND-SOURCE.md, docs/method/*, docs/STATUS-BOARD.md, docs/qa/*, git log). Facts are marked **Observed** (seen in files), **Inferred** (a pattern across files) or **Proposed** (the new faster way).

## 0. The one-paragraph truth (read first)
Orarito's "2-day investor prototype" (goal set 26 Nov) went public on 1 Dec, about 5 days later (Observed). The build itself was fast: 14 Home sections were built and approved in ONE day (28 Nov) once the voice, reference measurements and colours were clear (Observed). The days were lost BEFORE and AROUND the build: copy written before the voice was locked (4 naming rounds, Home copy v1–v4 rejected), colours chosen without seeing them on real photos (6 colour reversals), Claude writing copy/design that a specialist then redid, one chat running a whole day, and many small deploys that hit Vercel's daily limit on launch day (Observed). **Proposed rule of this skill: lock voice, reference measurements, colour board and structure-with-sources BEFORE any page is written or built; then build section by section with one approval each.**

## 1. Day-0 setup (30 minutes, before stage 00)
Create this skeleton in the new repo (templates in `references/07-day0-templates.md`):
1. `CLAUDE.md`: her standing instructions + work loop + guardian pointer + decisions log section.
2. `BRAND-SOURCE.md`: the ONE source of truth; wins over every other file; update it first.
3. `docs/STATUS-BOARD.md`: the one page (live / left / waiting her / handoff + start line for the next chat).
4. `docs/proposals/PARKED.md`: one line per parked idea.
5. `docs/INDEX.md`: map of every file (add each new file in the same commit).
6. `docs/logs/cost-log.csv`: one line per paid generation. (Orarito: the file existed and was NEVER filled. Fill it in the same turn as the spend.)
7. Copy `docs/method/GUARDIAN-RULES.md` (21 rules) and obey it before every task.
8. Folder per stage: `docs/00-brief … docs/09-qa`, versions kept side by side (v1, v2…), never overwritten.
9. Technical guard on day 0 (not on launch day): `vercel.json` with `{"git":{"deploymentEnabled":{"claude/*":false}}}` so work branches never use the daily build limit.

## 2. The stages, in order (each = its own chat)
Each stage: inputs → plan → her yes → execute → review. The next stage starts only after her yes. A request from a later stage = park it, say where we are. Only «تخطّى» skips.
Detailed runbook per stage (inputs, outputs, gate checklist, Orarito evidence): `references/01-stages-runbook.md`.

| # | Stage | Output that closes it | Biggest time trap seen in Orarito |
|---|---|---|---|
| 00 | Brief | ONE brief file: goal, audience, services, MVP vs later, locked decisions, what is NOT built, deadline + who sees it | Brief named a section by its form ("tool shelf") not its job → 4 rejected naming rounds |
| 01 | Research | Facts with sources (market CSV, evidence files with [VERIFY]); then FREEZE | Research kept growing until she froze it (26 Nov) |
| 02 | References | Per reference: measured design system (fonts, weights, hex, spacing, motion ms) + text dump + "what we take / never take" table | Hero source attributed to the wrong reference |
| 03 | Brand guide | Voice rules with real reference lines mirrored + banned words + visual board (colours ON real photos, textures, type roles) | Abstract words ("calm") misread; colours picked unseen |
| 04 | Structure | Site map where EVERY element has its source, plus a "dropped / gaps" table | Map without sources rejected; agreed items silently dropped |
| 05 | Content | Approved words per page, by the writer agent, facts from the evidence agent | Claude wrote copy itself → redone |
| 06 | Design | Claude Design output per new page (image/HTML) from ONE full brief | Pages invented by Claude → redone |
| 07 | Images | Prompt list (photographer brief), she generates, approved files folder, cost log | Prompt changed the reference → "very bad"; anatomy errors in teeth/hands |
| 08 | Build | Section by section, each shown + approved; snapshot check | Many pushes → deploy limit |
| 09 | QA + launch | Launch audit (speed, motion, links, phone, share preview), her test on her own phone, one merge | Launch-day surprises (share preview blank, iPhone colours) |

## 3. The work loop inside every stage (do not skip a step)
1. ONE task from the top of STATUS-BOARD. Finish → "done / next" → the next one.
2. Sort every new message: (a) answers the task → apply; (b) new idea/page → one line in PARKED.md, say «ركنته»; (c) changes something approved → one line saying exactly what changes + a picture → wait for yes.
3. Words before builds: idea + exact sentence approved first. No mock, render or page before the content yes.
4. Specialist owns the work: facts = evidence agent; words = writer agent; new page look = Claude Design; Claude only BUILDS (chain in `references/05-team-and-handoffs.md`).
5. Show, don't describe: screenshots of the exact spot, phone 390 px + desktop 1440 px; for choices, render 2–3 options as pictures.
6. Before every push: site snapshot `--check`; any changed page that is not the task = stop.
7. Work on the branch; ONE merge to main per approved batch; only one chat pushes to main at a time.
8. Record each decision in CLAUDE.md/BRAND-SOURCE the same turn, with her words and the date.
9. Chat ~25 of her messages or a phase done → handoff in STATUS-BOARD (done / next / start line) → new chat.

## 4. The faster path (Proposed, from what worked: full list in `references/03-what-worked.md`)
1. **Measure the reference, don't describe it.** Playwright at 390×844 and 1440×900, computed fonts/colours/spacing, motion timed live (Orarito: fade-up 68 px / 1.25 s, stagger 150 ms, carousel 73 px/s). Write these into CSS tokens on day one of the build. The launch audit later confirmed "Motion values match SAMA". Method: `references/04-reference-reverse-engineering.md`.
2. **Mirror, don't invent, the voice.** Each proposed line shown beside the real reference line whose style it copies (Home script approved after v5 did this). Banned-words list grows with every rejection.
3. **Colour board on real photos first.** No colour goes into code until she saw it next to the project's own photos and picked the exact swatch.
4. **Structure with a source per element.** Every section, name and page: which reference/decision/file it comes from; a table of what was dropped and the gaps.
5. **Name the job before the name.** Write what the section does and why it matters, get her yes, then ask the writer for names, with the rejected list and the reference attached.
6. **Section-by-section approval** (the 28 Nov pattern): build one section, show it, "SECTION n APPROVED", log it, next.
7. **Specialists from day 1**, not after a rejection (Orarito hired 11 agents, most of them after a rejection).
8. **Batch everything that costs**: generation (prompt → price → explicit yes → exact number), deploys (one per approved batch), big screenshots (one slice).

## 5. Hard rules carried from Orarito (never again)
Full ledger with cause and evidence: `references/02-mistakes-ledger.md`.
- No paid generation before her explicit go word after the price ("review the prompt" is not a yes).
- No copy, page design or legal text written by Claude; send to the owner with one full brief.
- No literal translation; Arabic is transcreated by the Arabic writer; site Arabic = simplified MSA, never Egyptian dialect (unless the brand says so).
- No placeholder markers ([VERIFY], [DRAFT], [FOUNDER_NAME], [CITATION NEEDED]) on a public page: scan for ALL bracket markers before launch.
- No "done" without proof (picture, test result, link). After a push to main: say the deploy may wait for her approval in Vercel → Deployments.
- No reopening settled decisions; point to the log and its date.
- No skipping the visual QA agent before she sees a page (she was angry when it was skipped).

## 6. Technical setup and launch checklist
Stack, scripts and the launch-day pitfalls (deploy limit, deploy approval, iPhone texture blending, social share redirect, LCP, late photos, PWA, Arabic hidden until ready): `references/06-tech-and-launch.md`.

## 7. At the end of every project
1. Update this skill: new mistakes → ledger; new working pattern → section 4. Bump the version line.
2. Write the one-page PLAYBOOK (what cost time, how to avoid it) and update the TEMPLATE.
3. Fill the cost log totals (tool, credits, money) and the time per stage, so the next estimate is real.
