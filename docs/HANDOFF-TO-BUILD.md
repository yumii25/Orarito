# Handoff: discussion session → build session (read this first in the BUILD chat)
Her setup (28 Nov): ONE chat discusses and decides (ideas, words, evidence, prompts). The OTHER chat only ACTS (builds, deploys, publishes). The build chat takes ONLY items marked READY here; anything else waits.

## DONE (already in the code)
- 1B section (Home, right after section 3, dark): built 28 Nov by the discussion chat at her request ("add it and finalize it"), line A. Do not rebuild.

## DONE (build chat, 28 Nov)
- Share preview for her professor: https://claude.ai/artifact/KWLaKFbcKwEddHqR2cbvfA (Home only, standalone page; she made it public). Also built at her order: 1B paper texture, hero montage video (desktop+phone in the demo), Orarito Experience carousel (4 slides, her photos incl. the Gemini lab-glass image), Protocol accordion, khaki quote strip, 500 ms headings, boutique tiles uncropped (manual before electric). On branch claude/sleepy-allen-3i3yq5, not yet on main (waits her ok).

- CORRECTION (build chat, 28 Nov, for the "WHAT IS BUILT" list below): /health is NOT untouched any more. On branch claude/sleepy-allen-3i3yq5 (not on main) the build chat rebuilt it from the approved Oral Lab Vogue text, section by section, each with her yes in the build chat: §0 lab opening (lab-glass photo, text under it) · §1 four questions (tap to open, her petri-drop loop) · §2 four steps (+ "8 hours" her clinical pick, "10–21 days" Löe 1965). The old "Mouth & health" landing and its article list are no longer shown on /health (articles kept in src/content/articles.ts). Also built, NOT committed (stashed, waits her ok): §3 1B on sage plaster, "700+" bacteria (Kilian, BDJ 2016) in Q1, palette band per section. Since the new handoff, the build chat has stopped all /health work until she answers the proposed resolution.
- Ritual pages copy v1 written in the build chat: docs/05-content/ritual-pages-VOGUE-v1-28nov.md (not built).

- HER DECISION 28 Nov (in the build chat, after the comparison A old / B story / C doors): option C. The Oral Lab = the approved opening, then THREE big doors (Your gums · GLP-1 and your mouth · Tooth sensitivity), each opening its own page; the gum story (§1–§6 of the approved text) continues under the doors as topic 1. "keep-your-teeth-as-you-age" parked (not deleted). She also approved on /health: "700+" bacteria in Q1, the 1B block on sage plaster, one palette colour + texture per section. The 3 door texts wait her yes (build chat drafts them).

## READY to build
- (none)

## (old) Share preview for her professor (he has a Claude account): publish the current Home as a private claude.ai artifact (static export: scripts/build-preview.sh; "_" folders must be renamed for artifacts, see CLAUDE.md "Static preview build"). Send her the link; she shares it.

## NOT READY (still being decided in the discussion chat)
- Oral Lab page: TEXT APPROVED (docs/05-content/oral-lab-page-VOGUE-v1-28nov.md). Waits: garden/earthy-lab images (her references coming) + 2 [VERIFY] microbiome lines. Do not build yet.

## CONTENT WRITTEN IN THE DISCUSSION CHAT (read it; build only what is under READY)
- docs/05-content/oral-lab-page-VOGUE-v1-28nov.md · Oral Lab page text, Vogue style · TEXT APPROVED by her 28 Nov.
- docs/07-images/ORAL-LAB-GARDEN-PROMPTS-28nov.md · the Oral Lab sections + 10 image prompts (garden lab) · she generates the images in Flow.
- docs/proposals/gum-bleeding-story-from-sama-carousel-28nov.md · bleeding-gums story + WHO 1 billion check (source, wording).
- docs/content/medical/gum-body-links-28nov.md · evidence for gums ↔ diabetes, heart, pregnancy, kidneys, memory (DRAFT, her clinical review).
- docs/content/medical/gum-early-signs-draft-27nov.md, glp1-mouth-evidence-27nov.md, mouth-first-signs-check-27nov.md, gum-health-ageing-check-27nov.md, new-angles-scout-27nov.md · evidence drafts (27 Nov).
- docs/05-content/your-gums-and-your-body-DRAFT-28nov.md · OLD draft, replaced by the Oral Lab Vogue text above. Do not use.

## WHAT IS BUILT vs WHAT WAS WRITTEN (checked 28 Nov, to avoid conflicts)
- BUILT: the whole Home (sections 1–14 + carousel + film + 1B + name block). The demo artifact "Orarito — Home demo" = this Home.
- BUILT BUT OLD (pre-rebuild, not touched since 25 Nov): the Oral Lab tab page /health ("Mouth & health" title) with 5 old articles in src/content/articles.ts: glp1-weight-loss-and-your-mouth · gums-and-diabetes · bleeding-gums · oral-microbiome · keep-your-teeth-as-you-age.
- CONFLICTS with the new approved Oral Lab text (docs/05-content/oral-lab-page-VOGUE-v1-28nov.md):
  1. Page title: old "Mouth & health" vs approved tab name "Oral Lab" (Oral Longevity Lab).
  2. Old articles bleeding-gums + oral-microbiome cover the same ground as the new 4 questions + 4 steps.
  3. Old article gums-and-diabetes = new section 4.1 (blood sugar).
  4. Her decision (CLAUDE.md, 28 Nov): Oral Lab signs = exactly 3 topics: early signs of gum inflammation · GLP-1 and the mouth · tooth sensitivity. "keep-your-teeth-as-you-age" is not one of them.
- PROPOSED RESOLUTION (WAITS HER YES, do not apply yet): the new Oral Lab page becomes topic 1 (gum inflammation) and replaces the old landing text + the old bleeding-gums, oral-microbiome and gums-and-diabetes articles; GLP-1 and tooth sensitivity stay as the other 2 topics (sensitivity file: docs/content/medical/oral-lab-tooth-sensitivity-28nov.md); keep-your-teeth-as-you-age is parked (not deleted).
