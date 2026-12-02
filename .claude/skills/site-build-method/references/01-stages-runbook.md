# Stage runbook: inputs → plan → her yes → execute → review

Every stage = its own chat. Open each chat with its START LINE. Close each stage with its GATE checklist; the gate is her yes, written in the decisions log with the date.

---

## 00 · Brief
**Start line:** "Read CLAUDE.md, BRAND-SOURCE.md, GUARDIAN-RULES. Stage 00 Brief for [project]."
**Inputs:** her own words (save them verbatim in `docs/strategy/founder-words.md`), the business goal, who will see the site first (investor / public / clients), deadline.
**Plan → Output:** ONE brief file (Orarito's was `docs/01-website-build-prompt.md`, 679 lines: role, what and why, principles, sitemap, MVP vs Later, measurement, visual, stack, admin, prototype mode, content at launch, acceptance, build order, open decisions). Keep that skeleton.
**Add what Orarito lacked:**
- For each service/section: its JOB in one line ("the return service that makes her come back") before any name. (Orarito: "tool shelf" brief → 4 naming rounds rejected; her words «ده اهم قسم... المفروض يبقى احلى من كده».)
- Positioning lines she forbids (Orarito, found late: never "a dentist in Kuwait", never "independent", never "first Arabic routine").
- What the brand IS and IS NOT commercially (Orarito changed on 30 Nov from "store" to "platform that teaches"; sign-up value had to change).
- Languages and their weight (Orarito: EN and AR equal; Arabic = simplified MSA).
- Image honesty rule (AI images never shown as real results).
**Gate:** brief approved · open decisions listed with owner · deadline realistic (Orarito's 2 days became 5; plan for the real number).

## 01 · Research
**Inputs:** the brief's questions only.
**Execute:**
- Market facts → CSV with source, date, rating source, number of reviews; unknown = `[VERIFY]`, never a guess. Rows that look wrong flagged "FLAG".
- Specialist facts (medical, legal, financial) → evidence agent, guideline bodies and systematic reviews first, each claim with level (Established / Moderate / Still being studied). Test the source sites with curl/Playwright FIRST; Orarito's first medical pass used search summaries only because sites were blocked.
- Arabic: look at how Arabic platforms already name things before naming (e.g. «روتين» not «طقس»).
**Gate:** coverage log (Reviewed / Partial / Blocked / Untested) · then FREEZE research in writing. After the freeze, a new site she likes = one line in PARKED, no analysis.

## 02 · References
**Inputs:** the 1–3 references SHE picks; one role per reference (Orarito: SAMA = visuals + writing style; Mouth Loob = idea origin + explanation structure; Doctor Saliva = founder-led trust).
**Execute:** `04-reference-reverse-engineering.md` (measure, don't describe).
**Output per reference:** measured design system · motion timings · page structure · text dump · "we take / we never take" table · REJECTED list (never propose again).
**Gate:** she confirms which reference rules which part (hero, voice, colour, motion). Write it in BRAND-SOURCE; Orarito lost time when the hero was attributed to the wrong reference.

## 03 · Brand guide (voice + visual)
**Voice:**
- Her own voice rules first (Orarito: `voice-founder-rules-26nov.md` won over all drafts).
- Every abstract word defined with an example from its reference ("calm" in Orarito meant "luxurious sequence with action", not "weak").
- 5–10 sample lines, each shown beside the reference line it mirrors.
- Banned words and banned framings list (grows with every rejection).
- The "sentence test" (Orarito's Vogue test): stops the scroll · she can SEE it · only this brand could say it · shareable · true and sourced · pulls to the next line.
**Visual:**
- Colour board rendered with the project's REAL photos; she points at the exact swatch; hex measured from her pick.
- Surface rules: which colours are surfaces vs accents; rotation rule per page; "no green on green".
- Type roles measured from the reference (Orarito: titles Cormorant 300, body Source Sans 300, small caps labels 15 px 600, key italic word in another colour).
- Textures: make them in code if possible (Orarito's paper/linen = Python scripts, cost 0).
**Gate:** her yes → then write the PLAYBOOK note and update the TEMPLATE (her standing reminder).

## 04 · Structure / strategy
**Execute:** site architect agent. Every page, section and name has a SOURCE (reference, decision, her words). A table: kept / dropped / gaps / research gaps. Compare against EVERY earlier decision line by line before showing (Orarito: calendar, About and trust pages silently fell out of a version → rejected).
Define the visitor path for the first audience (Orarito: the investor demo path).
**Gate:** her yes on the tree, the nav labels (rendered at 360 px), and the order of sections on Home.

## 05 · Content
**Chain:** evidence agent (facts, DRAFT for her review) → writer agent (words) → voice guardian / story director (review) → HER yes → saved as approved file.
- Benefit in every click: each card gives a comparison, a decision ("If you…, choose…, because…") or a corrected myth. Use a fixed card shape (Orarito: question · honest answer · is this you? · on the label · tonight · see a professional if… · your decision).
- Long lists rejected: Orarito's 20–22-word carousel lines were "very long and not to the point".
- External writers (ChatGPT) get ONE complete task file each; keep an inbox file of what is awaited.
**Gate:** every page's text approved; no [VERIFY]/[FOUNDER] line left in approved text.

## 06 · Design
- Existing approved system (tokens, sections) → Claude builds from it.
- A NEW page look → ONE Claude Design brief (persona, context + tokens + fonts, task, constraints, reference screenshots attached, the full approved text, deliverable). She returns image/HTML; Claude builds it EXACTLY.
**Gate:** her yes on the design picture before build.

## 07 · Images
- Image list: keep / redo / new, with cost per item, before any generation.
- Prompt = photographer brief in her XML (persona → context/task → shot/lens → light and where shadows fall → eyes → teeth → skin → constraints → output). House style block added to every prompt.
- Never alter her reference when writing the prompt (Orarito: cream background + toned-down light substituted → "very bad").
- One hard thing per image; checks before approving: hands (5 fingers, real grip), tools used correctly (brush at the gum line ~45°), mirror reflections consistent, spelled brand name, faces not covered by text.
- Character and place reference images fixed for consistency.
- Paid tools: tool, price, number of outputs → explicit go word → exact number → line in cost-log.csv.
- Ask for originals at full size (Orarito: previews of 600–1024 px could not be downloaded from the Magnific CDN in the cloud; she had to download the 2K files).
**Gate:** each image approved for its exact slot (and crop on phone and desktop).

## 08 · Build
- Build prompt in XML, section by section (Orarito: `docs/08-build/BUILD-AGENT-PROMPT-27nov.md`).
- Apply reference tokens (colours, type, motion) as CSS variables first; then sections.
- Each section: build → screenshot 390 + 1440 → visual QA agent → show her → "SECTION n APPROVED" in the log.
- Before showing any section, say in one line its colour / texture / motion and which reference rule it follows.
- After each approved batch: snapshot `--save`; one merge to main.
**Gate:** decisions audit: every decision touching the page vs the code (Orarito Home audit: 85 items).

## 09 · QA and launch
- Launch QA agent: Lighthouse mobile on the live URL, throttled phone, late photos, motion vs reference, links (Orarito: 70 pages 200, 0 console errors; Home 75 / LCP 6.2 s → fixes).
- Share preview test: send the link to herself on WhatsApp (cloud crawler tests got 403 from bot protection).
- Her own phone test (iPhone Safari + install as app if PWA).
- Placeholder scan for ALL bracket markers.
- Legal pages (privacy at least) before the public sees any form.
- Google indexing switched on only on announcement day.
**Gate:** her verdict on her phone ("Yes it's working") → one merge → she confirms live.
