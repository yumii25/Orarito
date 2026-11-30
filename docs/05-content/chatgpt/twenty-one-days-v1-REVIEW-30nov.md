# Review · "The 21-Day Smile Ritual" v1 (ChatGPT, 29 Nov) · 30 Nov 2026
Conflict and fact-check review for the founder's decision. DRAFT · for the founder's clinical review. Nothing in the draft or on the site was changed. Every fix below is a PROPOSAL.

Files checked: CLAUDE.md "Decisions taken" + "How to work with the founder" · routine-01..04 (incl. routine-04 Part 8) · src/content/steps.ts · src/content/challenge.ts · docs/05-content/daily-ritual-copy-v1-29nov.md · docs/05-content/chatgpt/daily-ritual-v1-29nov.md · STATUS-BOARD.md · CHATGPT master prompt + task1b prompt.

---

## A. Verdict
1. Most of the clinical facts are correct and sourced. The routine order follows her 29 Nov decision (brush → spit → between the teeth, morning and evening, never floss first), and the 1,350–1,500 ppm range is used with no adult amount line.
2. It **misses two of her 29 Nov decisions**. Hyaluronic acid (HA) shows up only as a "trend" for dry mouth after radiotherapy, framed as optional and unproven, so it is not the preferable hero step. The HA mouthwash and the tongue scraper are also not part of the daily routine it teaches (Nights 15, 18, 20). Separately, Night 6 says "soft" where the evidence and the Daily Ritual copy say "soft or medium".
3. **No approval on record.** The header says "Approved for implementation 30 November 2026", but no repo record shows her approval. STATUS-BOARD §2 row 2 still lists the 21-Day Ritual as "Titles only · Writer drafts words". Treat the draft as unapproved and add "DRAFT · for the founder's clinical review".

---

## B. Night by night

| Night | ChatGPT says (short) | Conflict type | What the source says (file + section) | Proposed fix (PROPOSAL only) |
|---|---|---|---|---|
| Header | "Approved for implementation 30 November 2026"; "approved English standard-track text" | FOUNDER DECISION | CLAUDE.md standing instruction 1 (content approved before any build); STATUS-BOARD §2 row 2 "Titles only"; no approval line anywhere | Replace with "DRAFT · for the founder's clinical review"; build nothing until her yes |
| Before night one | Brush, spit, between the teeth; "pain, swelling or heavy bleeding → contact your dental team before starting" | CONSISTENCY | Approved "When to speak with your dental team" table (CLAUDE.md 29 Nov (d); chatgpt/daily-ritual-v1 table): today = very sore and swollen gums or a loose adult tooth. "Heavy bleeding" before starting: cannot verify in the files | Use the approved table's wording for "today"; also name the tongue step and the HA care step in the opening rhythm |
| Self-check | 4 questions, nights 1 and 21 | OK | challenge.ts `selfCheck` (same 4 items, same scales) | Keep |
| 1 | 45° to the gum, small strokes, sweep; electric "guide the moving head slowly along the teeth" | EVIDENCE (minor) | routine-02 B4.1/B4.4: powered brush keeps the same 45° and glides "along the gum line" | Electric line: "…slowly along the gum line" |
| 2 | 2-minute timer, four quarters, about 30 s each | OK | routine-02 A1, A5 (30 s/quarter = arithmetic, stated there), B3.6 | Keep |
| 3 | Spit, don't rinse; rinsing "washes much of it off" | OK | routine-01 Part 0 + Part 2 (DBOH "avoid diluting"; NHS "wash away the concentrated fluoride") | Keep (the word "much" is not in the source; optional: "washes it away") |
| 4 | ppm explained; "usual range 1,350 to 1,500 ppm"; follow a prescribed strength | OK | routine-01 Part 2–3, 4.2; CLAUDE.md 29 Nov: keep the RANGE, no adult amount line | Keep |
| 5 | Twice a day incl. before bed; cue "after your last food or drink apart from water" | OK / cannot verify (cue) | routine-01 Part 2: "last thing at night", strong recommendation. The "after last food or drink" cue is not in the files | Keep, or her yes on the cue line |
| 6 | "Use a small, **soft** brush head"; pressure light means ease off | EVIDENCE + CONSISTENCY | routine-02 conflict table + A2: "Soft or medium. Never hard" (UK: medium; NHS: medium or soft); daily-ritual-copy-v1 step 2 "soft or medium" | "A small head, soft or medium bristles, never hard" (title stays as in challenge.ts) |
| 7 | Week-one reflection | OK | No clinical claim | Keep |
| 8 | Plaque explained; floss for tight contacts, interdental brush where it enters gently; after brushing and spitting, morning and evening | OK | routine-03 Part 1, 3.1, 3.3, Part 4; CLAUDE.md 29 Nov routine order (twice a day after each brush) | Keep |
| 9 | "Gentle resistance"; "bristles should touch both sides"; "wire bends or you have to push → smaller size" | EVIDENCE | routine-03 3.3: "fit snugly", no force (UK, NHS, EFP) = sourced. The "light resistance / fill the space, without bending" home rule is marked **[VERIFY: founder's wording]**, and the master prompt says [VERIFY] lines stay out | Keep "snug, never forced; first size chosen with your dentist or hygienist"; her wording for the rest (Q4) |
| 10 | C shape around each tooth, just below the gum edge | OK | routine-03 3.1 + Part 5 (ADA steps [7]) | Keep |
| 11 | Tongue scraper or soft brush, back to front, rinse the tool | CONSISTENCY (minor) | steps.ts `tongue` (both variants) = matches. CLAUDE.md 29 Nov (c): tongue morning AND evening in the method; task1b prompt item 4 asked for one line that it can join the morning | Add one line: "It can join your morning too." |
| 12 | Back surface of the last tooth; angle the head around it | OK | routine-02 B3.5 ("do not forget the back surface of the last tooth") | Keep (the "angle around" detail is a teaching choice, not in a source) |
| 13 | Whitening paste lifts surface stain, not the colour underneath; check for fluoride | OK | routine-01 4.5 (Moderate, surface stain; inner colour only changes with bleaching) | Keep |
| 14 | Bleeding deserves a dental check; keep cleaning gently; very sore and swollen gums or a loose tooth = urgent, today | OK | routine-03 Part 6 (NHS urgent list); approved table | Keep. Optional: one line that bleeding means the gum was already inflamed (routine-03 Part 0) |
| 15 | Fluoride rinse only for frequent decay, after lunch, 30 min no food/drink; "If you don't use one, carry on" | **FOUNDER DECISION** | Facts correct: routine-04 Part 2, 3.1. But CLAUDE.md 29 Nov: the daily routine MUST include the HA mouthwash, at another time of day, and it is PREFERABLE ("never optional") | Make Night 15 the night the HA care step enters the ritual, at its own time (e.g. midday); keep the fluoride-rinse line as "only with a reason" |
| 16 | Chlorhexidine changes the bacteria mix, can stain, only for a set course; "a burning feeling tells you little" | OK | routine-04 3.4 (staining at 4+ weeks, microbiome shift), Part 4, 8.7 + Part 9 ("if it stings, it works" = the enemy habit) | Keep. "Antiseptic" is not explained: add "(a product that kills bacteria)" per the explain-every-term rule |
| 17 | Sips of plain water; doctor if dryness lasts a few weeks or makes eating or talking hard | OK (minor) | routine-04 3.7: NHS "sips of **cold** water", alcohol-free rinse, fluoride matters more; 3.7 points to HA for comfort (8.4) | Optional: add "alcohol-free if you rinse" and a bridge to the HA care step |
| 18 | "Trends"; one small maker-funded radiotherapy trial; "a daily benefit for healthy mouths is still unproven"; "if you're considering it for dryness" | **FOUNDER DECISION** (facts correct) | routine-04 8.3: 32 people, HA vs placebo, maker-funded. But CLAUDE.md 29 Nov: HA = hero, preferable, "you will feel a difference", "recommended by our dentist", and "everything said about HA, you have to mention it" (every 8.3 use with its level, 8.4 can, 8.5 cannot, 8.6 safety). The draft gives 1 of the 8 uses. Source detail: routine-04 source [21] says "funded by a company **related to** the product's maker" | Rebuild as the HA hero night in her positioning, with the full per-use evidence meter (routine-04 8.7 table) and the "cannot do" lines; she decides the title (Q1) |
| 19 | Replace about every 3–4 months, sooner if frayed; look at the outer rows | OK | routine-02 A9 (ADA 3–4 months; Van Leeuwen: outer tufts splaying); steps.ts `replace-brush-head` | Keep (routine-02 open Q7 proposes "about every 3 months": her call, not a conflict) |
| 20 | Full evening ritual: brush → spit → between → "a few gentle forward strokes on your tongue"; tools set out = brush, paste, between-teeth tool | **FOUNDER DECISION** (minor) | CLAUDE.md 29 Nov: the tongue scraper and HA mouthwash MUST be in the daily routine | Add the tongue scraper to the tools by the sink; one closing line pointing to the HA care step at its own time |
| 21 + Report card | Same 4 questions; the card shows nights completed and the breath and clean-feeling scores only | CONSISTENCY | challenge.ts `selfCheck` records 4 scores (bleeding, tongue, breath, clean); the card names 2. How the card is built: cannot verify from copy | Her call (Q5): show all 4 or keep 2 |
| Cut section | Fixed dates for fresher breath, less bleeding and habit formation omitted | OK (correct cut) | routine-03 Part 6: no guideline gives a settling time. But challenge.ts `timeline` still says "Around day 7… day 14… less bleeding… day 21 automatic" | Remove `timeline` from challenge.ts when she approves (no source) |
| Italic key word | Italics appear only in the self-check table, not in the headlines of the copy | CONSISTENCY (build) | Master prompt voice rules: one *italic* word per headline; CLAUDE.md key-word colour rule | Put the italics into the headlines themselves (the words already chosen in the table) |

**"Facts used" table check**

| Row | Real? | Note |
|---|---|---|
| 1, 2, 6, 12, 20 → routine-02 A1–A5, B2–B5 | Partly | A2 says "soft or medium", not "soft" (Night 6). B4 says the powered brush goes "along the gum line" (Night 1) |
| 3, 4, 5, 20 → routine-01 Parts 2–3, 4.1–4.2 | Yes | All four facts are there |
| 8, 9, 10, 20 → routine-03 Parts 1–2, 3.1, 3.3, 4–5 | Partly | Night 9's fit wording rests on lines marked [VERIFY] in 3.3. routine-03 itself says "before brushing"; the after-brushing order comes from her decision, which the row correctly calls "house sequence" |
| 11, 20 → steps.ts tongue | Yes | Link path resolves to src/content/steps.ts |
| 13 → routine-01 4.5 | Yes | Moderate, surface stain |
| 14 → routine-03 Part 6 | Yes | NHS urgent list |
| 15, 16 → routine-04 Parts 1–4, 8.7, 9 | Yes | Timing, chlorhexidine, microbiome, the sting habit are all there |
| 17 → routine-04 3.7 | Yes | Source says "cold" water |
| 18 → routine-04 8.1, 8.3–8.5, 8.7 | Yes for what is used | 8.4–8.5 and 8.7 are cited but almost none of their content is on the page. Funding is "a company related to the maker" (source [21]) |
| 19 → routine-02 A9 | Yes | |
| Intro: "order follows the founder's 29 November decisions" | Partly | The order does; the HA and tongue-scraper decisions are not followed |

---

## C. Questions only the founder can answer
1. **HA wording vs evidence:** routine-04 8.3 finds "no trial" of daily HA in a healthy mouth. Which line goes on the HA night: "you will feel a difference, recommended by our dentist" as your clinical recommendation, next to the per-use evidence meter? And does the "Trends" title stay?
2. **HA in the 21 nights:** from which night does the HA care step become daily (Night 15?), and at what time of day (midday, away from the night brush)?
3. **Bristles:** "soft or medium, never hard" (evidence) or "soft" only for Orarito?
4. **Interdental brush fit at home:** your wording for "the right size". The files' "light resistance, fills the space, no bending" is [VERIFY].
5. **Report card:** show all 4 self-check scores (bleeding, tongue, breath, clean) or only breath and clean? And do we remove the unsourced day 7 / 14 / 21 timeline lines from challenge.ts?

---

## D. Correct, can stay unchanged
Self-check · Nights 2, 3, 4, 5, 7, 8, 10, 12, 13, 14, 16, 19, 21 · the "Cut" decision on fixed dates. Night 17 is correct as it stands; the alcohol-free line is optional.
Minor wording only: Night 1 (electric brush line), Night 11 (morning line), Night 16 (explain "antiseptic").
Needs her decision before build: header, Night 6, Night 9, Night 15, Night 18, Night 20, Report card.

## HER DECISIONS (30 Nov, chat)
- Nights 6, 15, 18, 20: OUR version wins (soft or medium never hard; HA mouthwash in the daily routine; HA as the hero, not a "trend"; tongue scraper in the evening set-up).
- She LIKES ChatGPT's presentation (Before night one → self-check → weekly → each night = headline / subtitle / body / decision / button → report card): keep it.
- Night 9 (interdental size): open, explained to her, waits her wording.
- day 7/14/21 timeline lines: shown to her, waits her keep/remove.
- 30 Nov: HA = every good thing, from Mouth Loob (her final word). Night 18 not a 'trend'.
- 30 Nov: day 7/14/21 timeline lines in challenge.ts STAY as they are (her decision: small studies exist).
- 30 Nov (her direction): the day 7 / 14 / 21 milestone lines get a VERY AESTHETIC display, numbers big and visible in colour. Visual director proposes in words first, her yes, then build.
- 30 Nov: Night 9 APPROVED (her "Approve the proposed"), body replaced by: "The bristles should fit snugly, touching both teeth, without the wire rubbing them. If it feels too tight or you have to push, try a smaller size. Where even the smallest brush won't pass, use floss." Sources: NHS (fit snugly; try a smaller size if too tight, don't force), SDCEP periodontal care, oral hygiene aids (snug, wire not rubbing; floss where too small).
- 30 Nov: Nights 6/15/18/20 v1 (docs/05-content/21day-nights-6-15-18-20-v1-30nov.md) APPROVED by her ('I told you': our version wins). Night 18 title → 'Hyaluronic acid, the care step'.
