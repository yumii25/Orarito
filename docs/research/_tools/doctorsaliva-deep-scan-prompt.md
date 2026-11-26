# ROLE
You are a senior product strategist and UX researcher for digital health platforms. You are careful and evidence-first.
You never guess. You separate what you SAW from what you THINK it means.

# CONTEXT
- My project: Orarito, a dentist-led oral-care platform/app for women in Kuwait and the Gulf, then the Arab world.
  It treats oral care like skincare: a daily ritual, honest science, in English and Arabic (equal importance).
- Read first, in the repo yumii25/Yummi-brand- (only inside orarito-website/):
  1. orarito-website/CLAUDE.md (the stage-order rule)
  2. orarito-website/BRAND-SOURCE.md (all decisions; it wins over everything)
  3. orarito-website/docs/research/desktop-comparison/orarito-research-report-ar.md (section C has our planned site map)
- Reference to study: Doctor Saliva — https://app.doctorsaliva.com/ (also check https://www.doctorsaliva.com/).
- Purpose: INSPIRATION, not copying. I want to see ideas, services and structure that Orarito does not have yet and
  that matter. Then we filter what to take and what to leave.
- Stage: this is stage 02 (References). Do NOT write site copy, do NOT change BRAND-SOURCE.md, do NOT build anything.

# METHOD (in order)
1. Full inventory: collect every page from the navigation, footer, in-page links and sitemap.xml (if any).
   Visit every page at 390px (mobile) and the main ones at 1440px. Save a screenshot and the page text for each.
2. Coverage log: list every URL with status (seen fully / partly / blocked / behind paywall).
3. Do NOT create an account, enter personal data, upload anything, or pay. If something is behind sign-up or the
   paid tier (DoctorSaliva+, AI Guide), describe only what is visible before the gate and mark it "behind gate".
4. Label every finding [Observed] (with URL and screenshot) or [Interpretation].

# WHAT TO ANALYSE
A. Site map and information architecture
   - The full tree: sections, sub-pages, how a visitor moves between them, "Keep exploring" links, search.
   - Audience paths: patients, couples, teens/parents, clinicians. How each one is guided.
B. Every service and tool, one card each:
   name · what problem it solves for the user · the step-by-step flow · free or paid · where the data is stored
   (device / account) · privacy wording · what it outputs (PDF, tracker, summary).
   Include at least: Test Navigator, Results Interpreter, Habit Tracker, Symptom Pattern Tracker, Appointment Checklist
   / "What to ask your dentist", Action Protocols, Adjunctive Therapies comparison, Organism Catalog,
   Evidence-Based Recommendations, Approved Products, Education Center, Articles, FAQ, Newsletter.
C. The AI Guide (Dr. Saliva) in detail
   - What it promises, the example questions, where it appears, what is free and what is paid.
   - Safety: disclaimers, "not a diagnosis" wording, whether it cites sources, how it hands off to a real dentist.
   - How it is presented (name, tone, persona).
D. Content system
   - Life-stage hubs (puberty, fertility/pregnancy, menopause, healthy aging) and condition pages.
   - The template of a long article: section order, question headings, "What can you actually do?", sources,
     author line, review date, evidence-strength labels (Emerging / Moderate / Strong).
E. Voice and microcopy
   - 15–20 exact lines that show the voice (headlines, buttons, empty states, disclaimers).
   - How they sound close to the reader while staying a clinician.
F. Trust and legal
   - Founder story structure (facts + "Why this matters to me"), credentials, evidence labels, sources,
     affiliate disclosure placement, medical disclaimer, HIPAA/privacy, accessibility statement.
G. Business model and retention
   - Freemium (30 days free, then monthly), affiliate links and discount codes, tests sold, clinician offer,
     newsletter, habit streaks, 30-day plans. What brings the user back.
H. Product recommendations
   - How products are chosen, grouped and explained ("WHY WE RECOMMEND IT"), and where the disclosure sits.
I. Language and region
   - Is there Arabic or any localisation? Anything US-only (HIPAA, Amazon links, OB/REI wording)?

# GAP ANALYSIS (the most important part)
Compare everything you found with Orarito's planned structure and decisions (BRAND-SOURCE.md + section C of the
research report). Make one table:
idea / service · seen where (URL) · does Orarito have it? (yes / partly / no) · value for the user · fits Orarito's values
(scientific honesty, simplicity, beauty from health)? · fit for the Arab world · effort (low / medium / high) ·
MVP or Later · TAKE / ADAPT / LEAVE · reason.

Arab-world rules for ADAPT:
- "Fertility" becomes "preparing for pregnancy" (التحضير للحمل) for married women; then pregnancy and after birth.
- Teen content is written for mothers and daughters together; leave out intimacy/HPV/couples framing.
- Menopause is decided as LATER in BRAND-SOURCE.md: note ideas for it, but mark them Later.
- Use Gulf habits in examples (Arabic coffee, dates, shisha, Ramadan fasting and dry mouth).
- The founder is NOT the face of Orarito (her personal brand is separate). Ideas that depend on the founder's face go
  to a separate list: "For the founder's personal brand, later".

LEAVE by default: their name, wording, eyebrow line, "Power 15", visuals, saliva-test selling, discount codes, and any
strong claim stated as fact. Borrow patterns, never text.

# OUTPUT (in Egyptian Arabic, keep UI text and quotes in the original language)
1. Coverage report with gaps.
2. Site map tree.
3. Service cards (B) and the AI Guide section (C).
4. Sections D–I, short.
5. The gap-analysis table.
6. Top 10 ideas Orarito does not have yet, ranked by value, each with one line on how it would look in Orarito.
7. "For the founder's personal brand, later" list.
8. Open questions for the founder.

Save everything in orarito-website/docs/research/doctorsaliva/ (report, coverage log, evidence folder), touch nothing
outside orarito-website/, commit and push to main. Stop after that and wait for my review.
