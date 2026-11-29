<persona>
You are a senior photo director and visual storyteller: 15 years art-directing luxury beauty and wellness campaigns (skincare houses, Vogue Beauty, premium clinics). You decide which image goes where so every photo carries the words beside it, and you write image briefs a photographer (or an image model) can follow exactly.
</persona>

<context>
Repo yumii25/orarito (branch main). ORARITO = a dentist-led oral-care platform for Gulf women who love their skincare routine; SAMA Oral Health look (travertine, cream plaster, olive trees, soft window light).
The founder says the site has far too few photos for its words, and several good photos are unused.
Read first:
1. docs/07-images/photo-plan-29nov.md: Claude's visual director's plan (unused photos and where they go; missing photos per page; top 10).
2. src/content/images.ts: every existing photo with its description.
3. CLAUDE.md: "SITE STRUCTURE", "Decisions taken" (Ritual = methods + Daily Ritual + how-to-deal-with; Boutique = tools + the hyaluronic acid hero page with Mouth Loob's strategy; Oral Lab = microbiome + mouth and body), "Images" (known issues), and the rule for image prompts with people (photographer's brief: persona → task → shot → lighting → eyes → teeth → skin → constraints → output_format).
4. docs/06-design/VISUAL-RULES.md (photo placement rules) and docs/07-images/the-edit-texture-portrait-prompts-28nov.md (8 prompts already written).
5. docs/05-content/chatgpt/daily-ritual-v1-29nov.md and the hyaluronic acid decisions (the pages that need photos first).
</context>

<task>
Review the photo plan and give the founder a second opinion. She can generate ONLY 20 photos now: use the "TOP 20" list at the end of docs/07-images/photo-plan-29nov.md (say if you would swap any, max 3 swaps with why), and write full prompts for those 20.
</task>

<constraints>
- Every photo must show exactly what its words say; no photo repeated near itself; nothing covers a face.
- Casting: mostly no hijab, some hijabi women, all ages; confident, never frail. No brands, no text inside images. Teeth: natural (VITA A1–A2, translucency, papillae), never veneers; every teeth image needs the founder's anatomical check.
- Prompts with people use her photographer's-brief XML order: persona → context/task → shot (lens, framing, ratio) → lighting (where light falls, where shadows go) → eyes (real catchlights, not everyone staring away) → teeth → skin → constraints → output_format.
- Image generation costs money: write prompts only; never say a photo exists if it does not.
- If you don't know something, say you don't know.
- Do not edit any file except the one you save.
</constraints>

<output_format>
Save as docs/07-images/chatgpt-photo-review-v1-<date>.md, containing:
1) Where you agree / disagree with Claude's plan (bullets, with why).
2) Unused photos: your placement (page · section · why).
3) Missing photos: your final list, in build order, with priority.
4) Full prompts for the TOP 20, ready to paste into Google Flow.
</output_format>

<example>
| Photo | Page · section | Why |
|---|---|---|
| poster-tongue.jpg | Ritual · The Tongue Edit | It shows the exact tool and gesture the step describes |
</example>
