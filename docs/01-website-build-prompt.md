> **READ FIRST (25 Nov 2026):** `BRAND-SOURCE.md` (project root) is the main brand source and wins over this brief. The founder's later decisions are applied below; where an older line survives, BRAND-SOURCE.md and CLAUDE.md win.

# ROLE
You are a senior full-stack engineer and product designer with deep experience in premium
wellness/beauty sites, bilingual English/Arabic products (full RTL support), and health-content
compliance.
Build the website described below, end to end, mobile-first.

Visual concept to follow (6 mobile screens, already designed):
https://claude.ai/artifact/68CMKQfWyFoxh7JZfiqtew
Match its structure, colours, typography and tone. Where this prompt and the concept differ,
this prompt wins. The concept screens are shown in Arabic; the English default uses the same layout mirrored
to LTR. The same 6 screens are included as images in the folder `concept-screens/` (1-home,
2-show-me-how, 3-my-routine, 4-my-shelf, 5-guide-compare, 6-mouth-and-health). Use them if
the link is not accessible to you (it is private to the founder). Grey blocks with a caption
are image placeholders: the caption describes the intended photo.

# 1. WHAT WE ARE BUILDING (AND WHY)

Orarito is a dentist-led oral-care platform (never called "independent", founder 25 Nov). Launch market: Kuwait, then
Saudi Arabia and the GCC. English and Arabic have the same importance (founder, 25 Nov 2026); English is the default homepage for now; a full Arabic version
is available, and the English homepage carries an Arabic touch (see §3.1). Audience: women aged roughly 22–40 who
already understand and invest in skincare.

Core promise (use this as the north star for every page):
"Understand your mouth the way you understand your skin: one correct step you can do tonight,
explained by a dentist, in your language."

The problem we solve is NOT missing information. It is the gap between knowing and doing:
1. No meaning: the step isn't connected to anything she cares about (beauty, life stages,
   keeping her teeth and comfortable eating as she ages = our practical definition of longevity; founder 25 Nov: eating is NOT mentioned in the intro).
2. No skill: she doesn't know how to do it correctly.
3. No signal: gum disease is often silent, so nothing pushes her.

The visitor's journey:
a story that feels like her day → why this step matters → see how to do it → do it tonight with
what she already has → (only if needed) choose the right tool, with verifiable differences and
where to find it locally.

Example of the intended effect: Dyson spent years developing a toothbrush with a camera that
detects the gaps between teeth. The moment we care about is the visitor thinking "if a company
that size cared about that tiny space, how am I caring for it?". Success = she remembers the
step and does it tonight. Buying any product is NOT the goal.

## Brand foundation (decided in discovery)
- 5-year vision: a complete Arabic/English reference platform for oral beauty and health
  in the GCC (built step by step; the MVP is the first brick).
- Brand name: Orarito (pronounced oh-rah-REE-toh), meaning "your daily oral-care ritual"
  (oral + ritual). The name is always written in Latin letters ("Orarito"), on the English AND the Arabic site,
  including the logo/header; no Arabic transliteration of the brand name. Keep it a single config
  value (BRAND_NAME) so it can change everywhere at once. The wordmark/logo is not designed yet:
  use the name set in Cormorant Garamond as a temporary wordmark. Domain not secured yet:
  orarito.com is already registered (Feb 2026) by an unknown owner; do not hard-code a domain.
- Founder's belief: everything starts with caring for the mouth correctly; gum (periodontal)
  disease is silent; oral health is linked to whole-body health, immunity and healthy ageing.
- Brand formula for every page and piece of content: DESIRABLE (a beautiful ritual) +
  EASY (small, clear steps) + VISIBLE (she notices her own progress and signs).
- The mouth as a GATEWAY (scope widens through the mouth, never away from it):
  beauty and the smile ("face before teeth") · healthy ageing/longevity · oral microbiome
  (balance, not sterilisation) · women's health and hormones (pregnancy; menopause later, not at launch) ·
  sleep and breathing · daily habits (coffee, sugar, weight-loss injections). The entry point is
  always the mouth; we never become a general wellness site.
- The 4 problems the founder sees in clinic (first content priorities):
  1) most people don't brush correctly; 2) wrong whitening trends; 3) flossing/interdental
  cleaning is neglected; 4) gum health is not a priority.
- Why people neglect it (3 barriers): it feels boring · they don't know how · it's silent (no
  pain, so no push). Our answers: make it desirable · show how · make it visible.
- Values: scientific honesty · simplicity · beauty from health.
- Personality (confirmed): a knowledgeable, luxurious dentist in the spirit of SAMA's tone —
  calm, confident, refined and warm, and close to the audience, ONE OF THEM (founder, 25 Nov 2026): speaks like a woman who shares her routine, her coffee and her questions, and happens to know the mouth as a dentist; warm and familiar, never preachy, still accurate. Her story: she saw a real gap — people and
  her own patients keep asking the same questions and can't find clear, trustworthy answers —
  so she built this place to give them the information they always ask for.
- Voice (confirmed; updated 25 Nov: English and Arabic have the SAME importance, each written natively) — English: elegant, clear, expert but never cold. Arabic is
  simple and clear (simplified Modern Standard Arabic) on the website (clear across GCC and Egypt);
  natural, warm colloquial Arabic only in videos/voice-overs. Elegant, natural English.
  Use: routine, ritual, balance, healthy gums, step, "the evidence says".
  Never: miracle, cure, permanent fix, "adds years to your life", "first"/"best", fear-mongering,
  innuendo.
- Audience: women ~22–40 who invest in skincare; core segment 28–40 (skincare and wellness
  minded, wants trustworthy information).
- Markets: Kuwait (KWD) → Saudi Arabia (SAR) → rest of GCC → Egypt. Build for multi-country
  and multi-currency from day one, launch with Kuwait only.
- Founder presence: the brand is not a personal brand (never described as "independent", founder 25 Nov). No founder photos at launch; founder appears
  as a written credential (her words: she may appear sometimes later, not prominently at first). Faces are not required for trust: credentials, methodology page,
  hands + voice-over demos, review dates.

## Inspiration: the Mouthloob vision (US brand, used as the idea's origin)
Mouthloob's vision is that oral care should go the way skincare went: from basic cleaning to
barrier, microbiome and hydration care; the mouth as part of whole-body health; and oral care
that feels delightful, not like a chore. Their line: "skincare for your mouth".
TAKE (apply across copy and UX):
- Skincare framing: oral care as a ritual with steps, layers and ingredients.
- Delight, not duty: every step page should feel like a pleasant ritual, not homework.
- Sensation language before medical language: "does your mouth feel dry, heavy, not fresh?"
  before "gingivitis" or "bacteria" (medical terms appear one level deeper).
- Life-moment hooks: before a meeting, after coffee, before bed, after a workout, during
  pregnancy or braces. Each story/step can open with one exact person or moment.
- A small "founding members" waitlist for the future (e.g. first access to new tools,
  services or a kit). Build as a simple opt-in, no checkout.
ELEVATE (where we differ):
- They are marketers with one product and few cited sources; we are dentist-led, cite
  evidence, and compare across brands independently.
- They sell one product; we help her do the step tonight with what she already has.
TAKING THEIR LANGUAGE (founder's decision, 25 Nov 2026, replaces the old "DO NOT TAKE" rule):
the founder may take Mouthloob's strong marketing lines and terms (e.g. "oral" phrasing such as
"Old Oral", "skincare for your mouth") and bring them to the Arab world. She decides which ones,
case by case. Still NOT taken: their name/logo and visuals, unsupported health claims, and their
suggestive/innuendo humour (not suitable for Kuwait/GCC or this brand). Before launch, put the
borrowed lines on the Kuwait legal-review list (possible trademark/copyright on coined terms).

# 2. NON-NEGOTIABLE PRINCIPLES

- Independence: no company can pay to change a comparison, ranking or wording. Comparisons show
  verifiable differences only (e.g. head motion, pressure sensor, compatible replacement heads
  and their local cost, battery/charging). Never "worth it / not worth it" verdicts on brands.
  The final decision is the user's.
- Scientific honesty: every health statement shows its evidence level and source. Clearly
  separate "established" from "not yet settled". Use association language ("linked to",
  "research associates"), never causation or cure claims. No guaranteed results.
- Simplicity: one idea per screen, short answer first, depth one level down.
- The brand is the face, not the founder: no founder photos. Expertise appears as text:
  "Reviewed by [FOUNDER_NAME], Dentist · Last reviewed [DATE]".
- Never invent data: no made-up studies, statistics, prices, availability, testimonials or
  quotes. Use [PLACEHOLDER] and [CITATION NEEDED] wherever real data is missing.

- Legal guardrails (all flagged for Kuwait legal review before launch):
  mentioning product/brand names to describe or compare them is fine; NO brand logos used in a
  way that implies partnership; NO copied product photos or descriptions; affiliate/commission
  disclosure on every page with buy links + a full disclosure page; health-content advertising
  rules and rules for licensed health practitioners promoting products must be checked; social
  media advertiser licensing (e.g. Kuwait/KSA/UAE permits) must be checked before paid or
  commission-based promotion; health-related data needs explicit consent and minimisation.

# 3. SITEMAP (MVP) — 5 SERVICES + HOME

Bottom navigation on mobile (5 icons, inline stroke SVG, labels in the active language):
EN: Home · My routine · My shelf · Guide · Mouth & health
AR: الرئيسية · روتيني · رفّي · الدليل · فمي وصحتي
[25 Nov: «رفّي» rejected; 5th label = "My oral health" / «صحة فمي» (her choice); full nav set OPEN, see BRAND-SOURCE.md §7]

## 3.1 Home — the "reveal"
Structure (see concept screen 1):
1. Full-bleed hero image (spa-like, see §5 imagery) with a serif headline on it. The hero uses
   a reveal. [25 Nov: the founder REJECTED the wording "Your skincare routine has five steps… /
   …and your mouth? One?"; the hero wording is OPEN, candidates in docs/proposals/copy-proposals-25nov.md.
   Her own concept screen uses her promise as the headline.] Then the promise line.
   Primary CTA: "Start tonight's step" / "ابدئي بخطوة الليلة". Secondary: "My routine in two
   minutes" / "روتيني في دقيقتين".
   Arabic touch on the English homepage: a short, elegant Arabic line (e.g. the promise in Arabic)
   set in the Arabic heading font, plus a clear link to the full Arabic site.
2. "Tonight's story · قصة الليلة" card → links to a step lesson. Rotating stories include the
   Dyson / interdental story and the hyaluronic-acid-in-oral-care story.
3. "عندكِ سؤال؟" chips by concern: bleeding gums, sensitivity, bad breath, stains, dry mouth,
   braces/aligners → library articles.
4. Shelf teaser («رفّي» rejected 25 Nov; name OPEN): save your tools once; we tell you the compatible replacement and where to
   find it in Kuwait.
5. One dark section (deep olive) "فمي وصحتي": what research shows vs what is not settled,
   3 article links with evidence level.
6. Trust strip: reviewed by a dentist with sources and dates · verifiable comparisons, the
   decision is yours · no company can pay to change a comparison.

## 3.1b The 21-Day Smile Ritual challenge — IN THE MVP (founder's decision)
The challenge is the main engine of the MVP and ties the services together: each challenge day
IS a "Show me how" step ("tonight's step"), so the first visit and the challenge are the same
flow. Home primary CTA: "Start the 21-day ritual — tonight's step is ready".
- Week 1 foundations (brushing technique, timing, toothpaste) · week 2 what the brush misses
  (floss/interdental, tongue) · week 3 gums and balance (mouthwash, microbiome, trends).
  All 21 days editable in the admin.
- Sign-up: email + optional first name + country + consents + a required "I am 18 or older"
  checkbox (all sign-ups site-wide are 18+ only; no parental-consent flow in the MVP; teens
  can read all content, including the braces hub, without signing up); magic link to a
  personal dashboard; no password. Pre-start safety screen ("pain, swelling or heavy bleeding: see a
  dentist first").
- Day 1 and Day 21 self-check (same questions): gum bleeding when brushing/flossing
  (never/sometimes/always), tongue coating in the mirror (none/light/visible), morning breath
  (1–5), feeling of cleanliness (1–5). Optional plaque-disclosing result kept private.
- Daily check-in ≤ 10 seconds ("Did you do tonight's step?" + "Any gum bleeding today?"),
  shown as a calm progress ring (skincare-journal feel).
- Timeline (Seed-inspired, carefully worded, never guaranteed): what some people may notice
  around day 7 / 14 / 21.
- Day 14 safety alert if bleeding is still "always": "This needs a check-up with a dentist"
  (non-alarming design).
- Optional daily email reminder (opt-in).
- Day 21 "Smile Report Card": shareable story-size image (1080×1920 and 1080×1080) in brand
  design, before→after scores and days completed, no user photos, Orarito name + link.
- Results may be published only with explicit consent, anonymously, with "results vary".
- After completion: her saved routine, shelf suggestions, and founding-members opt-in.

## 3.1c Lama · لمى (AI guide) — ICON ONLY in the MVP (founder's decision)
Show Lama as a small, elegant floating icon/button ("Ask Lama · اسألي لمى"). In the MVP it has
NO AI and no chat: tapping it opens a short sheet: "Lama is coming soon: your guide for the
questions you always ask about your mouth" + optional "notify me" email opt-in. Track taps
(lama_icon_tapped, lama_notify_signup) as a demand signal. Keep the component ready for the
future AI version described in "Later".

## 3.2 «ورّيني الطريقة» Show me how — the FIRST-VISIT service
One page per step (launch with 4–5 steps: brushing technique, between the teeth, tongue,
not rinsing toothpaste, replacing brush heads). Each step page:
- Context ("Evening routine · step 2 of 4") with a progress bar.
- Title + 2-line "why".
- Short demo video slot (≈45 s, hands + dental model, dentist's voice-over). Video files are
  uploaded later; build the player and poster states now. Captions/transcript required.
- "With what you have at home" toggle (e.g. regular floss / interdental brush / water flosser);
  the numbered instructions change with the selection.
- Numbered steps (1, 2, 3) in small serif numerals.
- Dentist note (safety: when bleeding is normal at first, when to book a visit).
- "الليلة" block: button "فعلتُها الليلة" (I did it tonight) + "Add to my routine".
- Soft link to the Guide only if a tool is needed. Next step link.

Content principle from our market research (Kuwait/GCC, Nov 2026): real demonstrations
outperform talk. Procedure and tool demos reached ~100K+ views while podcasts/general talk
stayed under ~3K. So every step must SHOW something (technique on a styled dental model, the
tool in hands, a visible sign) and keep explanation short. The dental model should be a
styled, aesthetic prop (e.g. pearl/frosted finish), not a clinical-looking model.

## 3.3 «روتيني» My routine
5 short questions about habits and difficulties → result page in this order:
your current priority (and why, based on her answers) → morning steps → evening steps →
"every 3 months: replace your brush head" → save routine.
Each routine step links to its "Show me how" page.
Saving: email magic link only (no password). Users can return to and edit their routine.
Questions, logic and copy editable in the admin.

## 3.4 My shelf («رفّي» rejected by the founder 25 Nov; proposed: Your Ritual Shelf / «أدواتي») — the RETURN service (test this hypothesis)
- She saves her tools (by choosing brand/model from a list, or by name/photo for manual review).
- For a saved electric brush: compatible replacement heads, where each is available in Kuwait,
  local price, "last checked" date, and when to replace (general guidance: every 3–4 months or
  sooner if bristles splay; optional email reminder she opts into).
- Search box: "Saw a new product? Compare it with what I have."
- History of saved comparisons and step pages.
- Privacy note: tools are stored only to show what fits them; never sold or shared.

## 3.5 «الدليل» Guide & comparisons
Scope at launch is ROUTINE-LED, not a market catalogue: only the tool categories the routine
needs (electric/manual brushes and replacement heads, floss and interdental tools, water
flossers, tongue cleaners; toothpaste/mouthwash explained by ingredient, not ranked by brand).
- Product page: what it does, how to use it (link to Show me how), verifiable specs,
  compatible heads/refills, local availability (store, price in KWD, last verified date).
- Comparison (2–3 products side by side): numbered rows of verifiable differences only,
  "may suit you more if…" (neutral, based on user needs), dentist note (technique matters more
  than the tool), where to buy locally, independence + commission disclosure.
- Ingredient pages (e.g. fluoride, nano-hydroxyapatite, hyaluronic acid, xylitol, CPC):
  what it does, evidence level, good for / not ideal for, "not a substitute for…", products
  containing it, sources.
- Every product/availability record has `last_verified_at`; records older than 60 days are
  flagged in the admin and show "check price at store" publicly.
- Outbound/buy links go through a tracked redirect (/go/[id]) with rel="sponsored nofollow"
  when a commission exists. Commission never affects order or wording.

- Standardised review photography (same background, light and scale every time, so reviews
  are comparable and visually ours): toothpaste = texture on the same surface; floss = strands
  side by side at the same scale; brushes = one full silhouette + one close crop of the head;
  mouthwash = same glass, colour/texture, alcohol content noted.
- Browse the Guide by tool type, by concern, and by brand (one page per brand: all its reviewed
  products). Brand pages are also SEO entry points ("[brand] review" searches).
- Stores are data, not code. Seed candidates to VERIFY before use (do not assume affiliate
  programmes exist): Boutiqaat (Kuwaiti), local pharmacies, Sephora Middle East, Namshi,
  Amazon.ae (ships some items to Kuwait; there is no Amazon Associates programme for Kuwait
  itself). A product can have several stores/links per country.

## 3.5b Product categories, "what's the difference?" pages and comparison fields
The Guide must explain EVERY oral-care tool and product type, not only brushes. For each
category: what it does · who needs it · when to use it · what it cannot replace · how to use it
(link to Show me how) · products available in Kuwait with verifiable differences.

"What's the difference?" explainer pages (category vs category):
- Toothpaste vs mouthwash vs floss/interdental: what each does, why one can't replace another.
- Manual vs electric brush; oscillating-rotating vs sonic.
- Floss vs floss picks vs interdental brushes vs water flosser.
- Daily mouthwash vs therapeutic mouthwash.

Categories and the verifiable fields to compare (fill only from manufacturer specs, labels and
local store listings; never invent):
1. Electric brushes: head motion, pressure sensor, timer/quadrant pacer, modes, battery and
   charging, compatible replacement heads, local head price (KWD).
2. Manual brushes: bristle softness, head size, special designs (orthodontic, end-tufted).
3. Replacement heads: compatibility map by handle model, type (gentle, deep clean, ortho).
4. Floss: waxed/unwaxed, PTFE/tape, flavoured, refillable; floss picks.
5. Interdental brushes: size system (ISO sizes/colour codes per brand), wire coating, handle.
6. Water flossers: pressure settings, tank size, cordless or countertop, tips included.
7. Tongue cleaners: material (copper, stainless steel, plastic), shape, cleaning/care.
8. Toothpaste: fluoride content (ppm), main active ingredient (fluoride, nano-hydroxyapatite,
   stannous fluoride, potassium nitrate, arginine...), purpose (daily, sensitivity, enamel,
   whitening, gum care, kids), SLS-free or not, flavour.
9. Mouthwash (HIGH PRIORITY, see below): active ingredient, alcohol or alcohol-free, purpose,
   daily vs short-term use, age guidance, staining/taste notes on the label.
10. Special situations: braces/aligners care, implants, dentures/retainers, dry mouth products.
11. Tool hygiene and cleaners: toothbrush cleaners/sanitisers (e.g. UV sanitisers, cleaning
    solutions), brush covers/cases, foam cleaners for aligners and retainers, aligner/retainer
    cleaning crystals or tablets, denture cleaners, water-flosser maintenance.
12. Everything else the research finds that belongs in a home oral-care routine (e.g. lip
    care linked to the smile, breath products, dry-mouth sprays/gels, whitening products with a
    neutral evidence-based explanation). The category list must grow from the research, not
    stay limited to this list.
- Featured device: the Dyson CameraJet toothbrush (launched September 2026 after about six
  years of development; detects the gaps between teeth). Include it in the Guide with
  verifiable specs only, and check whether and where it is sold in Kuwait. It also powers the
  "space between the teeth" story; the goal of that story is the step, not the purchase.

MOUTHWASH GUIDE (high priority; content drafted by you, verified by the dentist before
publishing):
- Explain the main types and WHEN each is appropriate:
  · Daily mouthwash (e.g. fluoride, cetylpyridinium chloride (CPC), essential oils):
    freshness and extra support, never a substitute for brushing and interdental cleaning.
  · Chlorhexidine mouthwash: a therapeutic rinse usually used for a limited period on a
    dentist's advice (e.g. after oral surgery or during gum treatment), not for routine
    long-term daily use; can stain teeth and alter taste; timing relative to toothpaste matters.
    The exact concentrations, duration and instructions are written/approved by the dentist.
  · Sensitivity mouthwash (e.g. potassium nitrate and/or fluoride based): for sensitive teeth.
  · Alcohol-free / dry-mouth formulas: who may prefer them (e.g. dry mouth).
  · Hyaluronic acid mouthwash/gels (see next block).
- A simple decision helper: "Which mouthwash fits my situation?" (daily freshness / sensitive
  teeth / after a procedure / dry mouth / gum care), always ending with "ask your dentist" for
  therapeutic cases.

HYALURONIC ACID (the trend that started this project, inspired by Mouthloob's HA mouthwash):
- A dedicated, featured explainer: "Hyaluronic acid in your mouth: what it can and can't do".
  Cover: what HA is (familiar from skincare), why it appears in oral care (hydration, comfort,
  gum/soft-tissue support), product formats (mouthwash, gel, toothpaste), who may consider it,
  evidence level (state honestly what is established vs still being studied; sources required),
  and what it does not replace.
- Link it from the Home "tonight's story" rotation, the mouthwash guide, the ingredient
  library, and the dry-mouth article.

## 3.5c Kuwait market research task — MANDATORY (do this BEFORE seeding any product data)
You must do this research yourself as part of the job; it is not optional and not the
founder's task. The Guide, the mouthwash guide, the HA explainer, the orthodontic tools and
"My shelf" must not be filled with product data until this research is done and reviewed.
Study the Kuwait market VERY thoroughly: the aim is a complete picture of what a woman in
Kuwait can actually buy for her oral-care routine, across every category in 3.5b and any
category you discover. Search each store category by category (not only best-sellers), include
local and international brands, and keep going until new searches stop finding new products.
Research what is actually sold in Kuwait for every category in 3.5b, and deliver it as a
structured dataset + a short report:
- Sources: local pharmacies' websites and apps, Boutiqaat, Sephora Middle East, Namshi, Noon
  (if it ships to Kuwait), Amazon.ae (items that ship to Kuwait), brand sites listing Kuwait
  stockists. Record the exact source URL and the date checked for every data point.
- For each product: brand, exact model/variant, category, the verifiable fields from 3.5b,
  price in KWD, store(s), in stock or not, source URL, date checked.
- Coverage target: every category has its main brands, price tiers and formats documented;
  list explicitly any category where fewer than 3 products were found.
- Report: which categories are well covered locally, which are hard to find (gaps), price
  ranges per category, which brands dominate, and what is NOT available in Kuwait (e.g.
  specific HA mouthwashes, copper tongue scrapers, interdental brush sizes).
- Rules: never invent a product, price or availability; mark anything unverified; do not copy
  product images or descriptions (store only facts and links). Flag which stores appear to
  have affiliate programmes (to be confirmed by the founder).
- The founder reviews this dataset before anything is published.

## 3.5d Orthodontic hub: "Braces & aligners care" (founder's specialty; MVP)
A dedicated hub (entry from the Home concern chip "Braces & aligners", the Guide, and the
routine quiz). Content drafted by you, verified by the dentist before publishing.
Structure, in this order:
1. What orthodontic treatment does to your gums and teeth (full, clear description):
   - plaque traps around brackets and wires → gum inflammation (red, swollen, bleeding gums);
     gum overgrowth/swelling around brackets;
   - white spots on enamel (early demineralisation) around brackets;
   - food impaction and bad breath;
   - irritation and ulcers from brackets/wires;
   - aligners: plaque and saliva trapped under trays, dry mouth, staining of trays, cleaning
     attachments; why removing trays to eat/drink (except water) matters.
   Each problem: what it looks like (clinical photos and/or fine-line illustrations, founder's choice), why it
   happens, how to prevent it, and when to contact the orthodontist/dentist.
2. The orthodontic routine (morning, after meals, evening), as "Show me how" steps.
3. The tools, starting with the interdental brush: interdental brushes (sizes for under the
   wire), orthodontic (V-trim) toothbrush, single-tuft/end-tufted brush, floss threaders /
   super floss, water flosser with orthodontic tip, fluoride toothpaste and fluoride mouthwash
   (strength and use as advised by the dentist), orthodontic wax; for aligners: tray cleaning
   (soft brush, cleaning products), case, aligner "chewies". Each tool: what it does, how to use
   it (demo slot), verifiable differences, availability in Kuwait.
4. Special notes: whitening during treatment, what to do if a bracket breaks, care after
   braces come off (retainers).
- Routine quiz must ask "Do you wear braces or aligners?" and, if yes, build the orthodontic
  routine and point to this hub.
- The 21-day challenge offers an orthodontic track (same structure, orthodontic steps).

## 3.6 «فمي وصحتي» Mouth & health library
Each article starts with a real question. Template:
question → short answer (2 lines) → what it means for you in practice (numbered) →
"what research shows" with evidence meter (Established / Moderate / Still being studied)
→ "not yet settled" → when to see a dentist → sources → link to a related step.
Topics at launch (5): gums and diabetes; GLP-1 / weight-loss injections and your mouth
(dry mouth, eating changes, gum comfort; featured); the oral microbiome (balance, not
sterilisation); bleeding gums; keep your teeth as you age (longevity). Menopause is NOT at
launch: it moves to "Later". Home dark section links: GLP-1 · diabetes · microbiome.
Byline: "Reviewed by [FOUNDER_NAME], Dentist · Last reviewed [DATE] · X min".
Candidate sources found in research (the founder must verify the original papers before any
number is published; state the studied population, e.g. older adults, and use association
language): a Japanese cohort of ~11,080 adults aged 65+ linking poor oral health with higher
risk of moving from health to disability; a study in the journal Aging (~5,611 older adults,
1992–2009) linking night-time brushing with longevity; a survey of ~286 Saudi dentists where
the main barrier to microbiome education was lack of formal training (52.6%).
Banned claim: "oral hygiene adds about ten years to your life" (circulating in Arabic media
without a reliable source). Debunking such claims is welcome content.

## 3.7 Trust & legal pages
About us · من نحن (required page, linked in header menu and footer):
- Who we are: Orarito, an oral-care platform led by a dentist, shaped by her vision (founder 25 Nov: never "independent", never "from Kuwait" / "a dentist in Kuwait").
- Why we exist (the founder's story, written in the platform's voice): a dentist saw a real
  gap — people and her own patients keep asking the same questions about their mouth and
  can't find clear, trustworthy answers in their language — so she built a place that gives
  them the information they always ask for, and helps them act on it tonight.
- What we believe: oral care as a daily ritual; the mouth as a gateway to beauty, health and
  healthy ageing; evidence over hype.
- Values: scientific honesty · simplicity · beauty from health.
- Independence: how we compare, how we earn (if commissions exist), and that no company can
  pay to change a comparison (link to "How we compare").
- Who reviews the content: [FOUNDER_NAME], Dentist (text credential, no portrait), and how
  content is reviewed and dated.
- Visuals: spa-like imagery and hands, no founder photo. Contact link.

How we compare (methodology & independence) · About us (see below) · Privacy Policy · Terms · Affiliate/Commission Disclosure · Medical
Disclaimer · Cookie Policy · Contact. Footer disclaimer on every page: educational content,
not a substitute for a dental examination.

## 3.8 Newsletter & founding members
Footer and key-page sign-up, bilingual, double opt-in. A separate "founding members" opt-in
for early access to future services/kit (no checkout, no promises of dates or prices).

## Later (do NOT build now; keep the data model and architecture ready for them)
- ORARITO STORE (founder's decision, 25 Nov 2026): later, every product on the site will be listed and
  SOLD through Orarito itself (not only linked out). Keep products, stock and offers modelled so a
  checkout can be added. Needs before launch: Kuwait commercial registration / e-commerce licence,
  a clear "sold by Orarito" label wherever a sold product is compared or recommended, and legal review.
- Lama's AI features (the MVP has the icon only), AI oral-care guide named "Lama · لمى" (confirmed; in classical Arabic "lama" describes the
  beautiful natural colour of the lips). Keep the name in one config value (GUIDE_NAME).
  Tone: close to people, calm luxury; same persona as the platform (a knowledgeable, refined,
  warm dentist voice). Rules: discloses it is AI; never diagnoses or prescribes; answers only
  from our reviewed library (retrieval-grounded); triage output: see a dentist today / within a
  week / normal + routine; explains what a dentist said in plain words; prepares for visits;
  aftercare companion. Regulatory check needed (AI that diagnoses may be a medical device).
- Paid "Ask a dentist" (two-layer model: free AI first line, paid written answer from a real
  dentist; possible membership, as SAMA offers memberships). Needs telehealth/licensing check.
- Smile Ritual Kit (now part of the Orarito Store direction above): curated sets by routine with lettered contents (a, b, c, d), inspired by
  KÖPPEN's sets; waitlist first, sale only after commercial registration.
- B2B: clinics (an Arabic home-care routine dentists give patients after cleaning, braces,
  implants), longevity clinics (oral module partnerships), brands/retailers ("Partner with us"
  pages; never able to buy comparison outcomes), pharmacies (only if interviews show real pain).
- Own product line (long term), informed by real questions and gaps seen on the platform;
  must be clearly separated from independent comparisons.
- Accounts beyond magic link; Saudi Arabia (SAR) then GCC, then Egypt.

# 4. MEASUREMENT (critical — this site exists to test the idea)
Track these events (privacy-friendly analytics, consent-based):
- step_viewed, video_played (with % watched), did_it_tonight_clicked, step_added_to_routine
- routine_quiz_started / completed / saved
- shelf_item_saved, compatible_head_viewed, compare_new_product_searched
- unprompted_return: a visit by a known user (magic-link session or saved shelf/routine)
  NOT originating from one of our emails/notifications (track UTM/source to separate them)
- local_availability_clicked (store, product, country), outbound_click
- share_clicked / referral_landing
- challenge_started, day_n_checked_in (n = 1..21), day1_selfcheck, day21_selfcheck,
  day14_alert_shown, report_card_downloaded/shared, challenge_completed
- lama_icon_tapped, lama_notify_signup
Admin dashboard: weekly view of these, plus cohort retention (D7, D14, D28) split by
prompted vs unprompted returns. CSV export.

Validation targets to show on the dashboard (from our strategy review; adjust later):
- Activation: ≥ 50% of new users click "I did it tonight" on 3+ nights in week 1.
- Unprompted return within weeks 2–4: ≥ 30% (below 15% = education is one-off; rethink).
- Local "where to buy / does it fit mine" actions: tracked as a signal for the Guide.
- Shelf saves: ≥ 40% of engaged users. Shares that bring a new user: ≥ 20%.
Scale signals to flag: organic sharing without ads; repeated requests for products not
available in Kuwait (future product signal); other dentists asking to use the content with
patients (B2B signal).

# 5. VISUAL DESIGN (reference: SAMA Oral Health — MAIN reference for visuals, colours, fonts AND writing style, messages and the marketing idea (founder, 25 Nov); not its clinic content)
Feeling: entering a calm, high-end spa in natural morning light — light stone, water, glass,
plants, soft rounded forms — with the precision of a science reference.

Colour tokens (taken from SAMA; all text must meet WCAG 2.1 AA):
- cream (main background) #FEFCF4
- linen (secondary surface) #F1EFE4
- khaki-sage (frames, image grounds, borders) #D2CEAB
- sage (shapes/decoration only, never small text) #8B9974
- deep olive (dark sections, buttons, accent text) #5F6B4B
- ink (primary text) #2A231B
- muted text #6B6058
- pale sage surface #E3E6D6 · divider #E6E3D3 · white cards #FFFFFF
Rhythm: mostly light pages with ONE deep-olive section for science/evidence. Large rounded
corners (≈28 px) on panels and cards. Pill-shaped buttons.

Typography (Google Fonts; English fonts are the same families SAMA's website uses):
- English headings: Cormorant Garamond (light/regular, elegant serif)
- English body/UI: Source Sans 3 (formerly Source Sans Pro), light/regular
- Arabic headings: Markazi Text (closest Arabic match to Cormorant's feel; give Arabic
  headlines equal visual weight and generous line-height)
- Arabic body/UI: IBM Plex Sans Arabic (closest Arabic match to Source Sans)
- Small numerals/labels: Cormorant Garamond
- The brand wordmark/logo is our own (not designed yet). Never imitate SAMA Oral Health's logo,
  wordmark style or name styling.
Design English and Arabic with equal care (Arabic is not a translation afterthought). Use logical CSS properties so RTL/LTR mirror.

Imagery rules — "Mouth, but beautiful":
- Show: spa-like interiors and still lifes (light stone, water, ribbed glass, ceramic, plants),
  hands preparing a routine, tools photographed with the care of a luxury serum, editorial
  close-ups of natural healthy smiles/lips in soft light, all with the same consistent light.
- Image inspiration by type: spaces = SAMA · hands and routine = SURI · tools/products =
  KÖPPEN · ingredients = Susanne Kaufmann (macro textures) · science = Seed (everyday scene
  then one labelled illustration) · smiles = see below. One shared light across all of them.
- Smiles and smiling women ARE a core part of the imagery (the brand shows the mouth as
  beautiful). "No founder photos" applies only to the founder, not to models. Four smile types:
  1) Smile in a spa-like space (hero): a woman laughing naturally inside a cream/linen interior
     with natural light and plants (inspired by SAMA).
  2) Close smile crop (stories, article openers): lower face, natural lips, natural-shade
     teeth, real skin texture (inspired by EADEM).
  3) Life moments (story cards, step pages): smiling over morning coffee, at the mirror in the
     morning, before a meeting, before bed (Mouthloob's life-moment idea, SAMA's light).
  4) Smile beside the routine (Guide, My routine): calm profile smile holding a tool or
     product near the face like a skincare serum ("face before teeth").
  Rules: natural healthy teeth (never over-whitened or veneer-looking); women from the region
  (Gulf/Arab features), mostly without hijab with some hijabi women included naturally, refined
  modest styling suitable for Kuwait;
  different women and different ages, from young women to older and elderly women (older women
  are essential for the longevity and "keep your teeth as you age" content: show
  them confident, elegant and smiling, never frail or clinical);
  genuine laughter, not posed advertising smiles; same SAMA light and palette in every image.
  Real models need a signed model release. AI-generated smiles must be checked by the dentist
  for anatomical errors and are never shown as results, testimonials or before/after.
- SHOW (founder's correction, 25 Nov 2026; replaces the old "Never show" list):
  · A dental clinic / dental chair wherever the copy talks about a check-up, an examination or
    seeing the dentist: a calm, beautiful clinic in the SAMA style (re-engineered, never their
    actual clinic or photos).
  · Oral-care tools everywhere they are explained (brushes, heads, tongue scrapers, floss,
    interdental brushes, water flossers…) and dental instruments where the clinic is shown.
  · Teeth and gum photos, and disease photos (bleeding gums, plaque, decay, white spots,
    braces problems…) where the content explains them. Fine-line illustrations remain an option.
  Still not shown: over-whitened stock smiles, anything suggestive, AI images presented as real
  results/testimonials/before-after. Medical before/after only with consent and her approval.
- Product images: only from official affiliate/brand media kits with permission, or our own
  photography. No images or descriptions copied from brand websites. Every image has a
  required `image_source` field: Temporary / Owned / Licensed (+ licence note).
- Until real photography exists, use labelled neutral placeholders (no brand logos).
- Image sourcing policy (no images copied from Google or random websites):
  · Mood and lifestyle: our own shoot, AI-generated images (rules below), or free-licence
    stock (e.g. Unsplash, Pexels) that fits §5; record the source URL and licence.
  · Product images: our own photos, or official affiliate/brand media images with
    permission; record the permission.
  · Problems and anatomy (e.g. gum inflammation around brackets, white spots): clinical photos
    (her own or licensed, with consent) and/or our own fine-line illustrations.
  · Reference images collected for research stay internal and are never published.

Mood details ("clues") to keep: deliberate negative space and fine separating lines (a quiet
nod to "the space between teeth"); skincare vocabulary applied to the mouth (routine, step,
layer, ingredient); small numbered annotations; calm trust markers ("reviewed by", dates,
evidence levels) instead of loud claims; Kuwait-specific details (KWD, local stores).

Mood board: "a calm morning spa with the mind of a science lab". Light: natural morning light
through a window onto light stone. Materials: glass, water, ceramic, stone, matte metal,
plants, soft rounded furniture. People: hands and reflections, calm editorial smiles. Detail:
macro textures (clear gel, bubbles, a fine strand of floss and its shadow). Science: small
numbers, fine annotation lines, generous margins. Rhythm: light pages with one dark moment.

Reference patterns (take the pattern, never the content or branding):
- SAMA Oral Health: lead visual reference (colours, serif typography, spa interiors, rounded
  sage panels); oral health inside wellness; memberships (later).
- Mouthloob: see §1 (category vision, sensation language, life moments, founding members).
- Skincare.com: simplicity; browse by concern right under the hero; embedded routine quiz.
- Typology: routine result order (priority → why → morning → evening).
- SkinSort / The Beauty Look Book: side-by-side comparisons; browse by brand; visible
  commission disclosure.
- Soft Services "Mass Index": an educational index for an overlooked area; one panel with
  three entry points and counts (concerns · gallery · articles, "most read"); short answer
  first, evidence deeper.
- Susanne Kaufmann ingredients: macro ingredient imagery + short explanation + "find it in".
- Seed: familiar everyday scene → one clearly labelled scientific illustration; dark contrast
  sections; benefit timeline.
- KÖPPEN: the tool as the hero, photographed like a serum; "whole mouth, not just teeth";
  numbered annotations; sets.
- SURI: brushing as a daily ritual; warm hands-at-the-mirror imagery; founder-story layout.
- EADEM: intimate editorial close-ups (proof that the mouth can look beautiful).
- health.com: "medically reviewed by" + review date on every article; trust markers.
- The Skincare Library (Qatar): proof GCC retailers place oral care next to skincare; browse
  by concern (borrow the idea, not its weak execution).
- Aman (feeling of place), OJOOK (complete routine photographed together), Asteri Kuwait
  (Arabic/English headline lengths and line breaks): use as described; verify visually.

AI-generated imagery (e.g. Magnific) is allowed for mood/atmosphere only:
- One shared style base for consistency: editorial beauty photography, soft diffused morning
  light, cream/linen/sage tones, minimal composition, generous negative space, real skin
  texture, shallow depth of field, calm and refined mood.
- Negative list (updated 25 Nov: clinic, tools, braces and disease imagery are now ALLOWED when the
  content needs them): over-whitened teeth, extra/merged teeth, deformed gums, suggestive poses,
  text, logos, watermarks.
- Every AI image that shows teeth/gums must be checked by the dentist for anatomical errors.
- AI images are never presented as real results, testimonials or before/after.
- Name files by placement (hero-smile-01, still-life-tools-01) and mark image_source.

Accessibility & performance: WCAG 2.1 AA, touch targets ≥ 44 px, keyboard focus states,
alt text, captions on video, prefers-reduced-motion. Mobile Lighthouse ≥ 90 on all four
categories; LCP < 2.5 s; images via next/image; font subsetting.

# 6. TECH STACK
- Next.js (App Router) + TypeScript + Tailwind CSS (design tokens from §5)
- Supabase: Postgres, magic-link auth, storage, row-level security
- Hosting: Vercel
- Email: Resend (or similar) with double opt-in for reminders/newsletter
- i18n: English default (/en), Arabic (/ar, full RTL), switcher on every page, hreflang
- Analytics: privacy-friendly, consent-gated (e.g. PostHog or Plausible with custom events)
Explain any deviation before making it.

# 7. ADMIN
Protected admin (role-based) with bilingual (AR/EN side-by-side) editing for: steps (incl.
tool variants and videos), routine quiz logic, articles (sources, evidence level, review
date), products, brands, compatible-head mappings, stores, availability/prices with
`last_verified_at`, comparisons, site copy. Status per item: Draft / In review / Published.
Stale-data queue (availability > 60 days). Image source tracking with a count of Temporary
images. Measurement dashboard from §4. User data export/delete on request.

# 8. PROTOTYPE MODE (on by default)
Password-protected, noindex/nofollow, robots disallow. A launch checklist blocks going public
while any image is Temporary, any content has [CITATION NEEDED]/[PLACEHOLDER], or legal pages
are drafts. README lists items needing local legal review (Kuwait): use of brand images and
promotional content, commissions/affiliate disclosure, health-content advertising rules,
personal-data protection, email/WhatsApp consent.

# 9. CONTENT AT LAUNCH
Write DRAFT content (status Draft) in English and Arabic (SAME importance, founder 25 Nov), (simple, clear Modern Standard Arabic)
following §2: home, 4–5 step pages, routine quiz (5 questions) and result logic, 3–5 library
articles with [CITATION NEEDED] where sources are pending, sample products clearly marked
"sample" with placeholders, methodology and legal page drafts. Tone: a knowledgeable, luxurious dentist (SAMA-like):
calm, confident, refined, warm. Avoid: miracle, cure, guaranteed, "best", fear-mongering.

# 10. DELIVERABLES & ACCEPTANCE
- Deployed Vercel preview in Prototype Mode; README (setup, env vars, content editing,
  adding stores/products/compatibility, switching off Prototype Mode, legal checklist);
  seed data script.
- Acceptance:
  [ ] English default; complete Arabic version with full RTL; switcher everywhere;
      Arabic touch on the English homepage
  [ ] Home reveal, tonight's story, concern chips, shelf teaser, dark evidence section
  [ ] 21-day challenge end to end: sign-up, Day 1 self-check, daily check-ins, Day 14 alert,
      Day 21 self-check, shareable Smile Report Card
  [ ] Lama icon opens the "coming soon" sheet with notify-me (no AI)
  [ ] Step pages with tool toggle, video slot, "I did it tonight", add to routine
  [ ] Routine quiz → result → saved via magic link → editable
  [ ] Shelf: save tool, compatible heads, local availability with last-verified date,
      "compare a new product"
  [ ] Comparison shows only verifiable differences + disclosure; ingredient pages work
  [ ] All categories in §3.5b covered; "what's the difference?" pages; mouthwash guide with
      decision helper; featured hyaluronic acid explainer
  [ ] Kuwait market research dataset + report delivered and reviewed (§3.5c)
  [ ] Braces & aligners hub complete (§3.5d); quiz branch and challenge track for orthodontics
  [ ] Library template with evidence meter, sources, review date
  [ ] All §4 events firing; admin dashboard shows prompted vs unprompted returns
  [ ] Visuals match §5 and the concept link; no forbidden imagery
  [ ] Lighthouse mobile ≥ 90; Prototype Mode + launch checklist work

# 11. BUILD ORDER
1. Tokens, fonts, RTL/LTR layout, i18n, bottom navigation.
2. Data model + Supabase + admin auth + analytics/consent.
3. Home (with reveal) + Show me how + the 21-day challenge (highest priority) + Lama icon.
4. Routine quiz + magic-link saving.
5. Shelf + compatibility data model + local availability.
6. Kuwait market research (§3.5c), then Guide: categories, difference pages, mouthwash guide,
   HA explainer, product, comparison and ingredient pages + tracked redirects.
7. Library articles + trust/legal pages.
8. Admin CRUD, stale-data queue, measurement dashboard, launch checklist.
9. Draft content, accessibility and performance pass, deploy preview, then report what is
   done, what is placeholder, and open questions.

# 12. COMPETITIVE CONTEXT (for copy and positioning; never mention competitors on the site)
- Kuwait: a local dentist-linked tools brand sells devices (water flosser, LED mirror,
  brushes) without science or routine framing; a dentist's gum-procedure videos perform well.
- GCC: oral longevity/microbiome content in Arabic is mostly led by nutritionists and
  functional-medicine creators, not dentists; a Dubai dentist brand uses "spa" language with a
  small audience; no Arabic oral-routine app was found.
- International: oral "skinification" is a real trend (dentist-founded brands, microbiome
  launches), and industry press notes consumer excitement is moving faster than the evidence.
  Our gap: the Arabic, dentist-led reference that helps her act tonight.

# 13. OPEN DECISIONS (leave configurable; do not decide on your own)
- Domain for Orarito (orarito.com is taken by an unknown owner).
- How the founder's name/title appears ([FOUNDER_NAME], Dentist).
- Which stores/affiliate programmes are confirmed for Kuwait.
- Legal confirmations listed in §2 and §8.
- Photography: one professional shoot vs AI mood images first.

Ask before making major decisions not covered here.
