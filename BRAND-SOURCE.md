# ORARITO — MAIN BRAND SOURCE
**One file, one truth.** Every agent, session or person working on Orarito reads this first.
Last updated: 25 Nov 2026 (cloud session). Repo: `yumii25/orarito` (own repo since 29 Nov 2026; before that `yumii25/Yummi-brand-`, folder `orarito-website/`), branch `main`.

**How this file works**
- It merges every source:
  - the brief;
  - FULL-HANDOFF;
  - the MIMO decisions log and its 11 parts;
  - her own words from the first session;
  - the Mouthloob research;
  - the concept screens;
  - all of the founder's decisions made in the 25 Nov cloud session.
- Where sources disagreed, **the founder's latest decision wins** and is written here.
- Older files are kept as history and detail (map at the end); they never override this file.
- To change anything: change it HERE first (with the date and her words), then in the detail files.
- Marks used: **[HER WORDS]** = quoted from the founder · **OPEN** = waiting for her decision · **[VERIFY]** = fact not yet confirmed.


> **STAGE ORDER (founder rule, 26 Nov):** 00 Brief → 01 Research → 02 References → 03 Brand guide → 04 Strategy → 05 Content → 06 Design → 07 Images → 08 Build → 09 QA. Stop and park any later-stage request. Now: 02 References closed; NEXT 03 Brand guide (voice v1); hero/About copy parked for 05. Full rule: CLAUDE.md.

**26 Nov — TWO DECISIONS (her, via MIMO):**
1. **RESEARCH IS FROZEN.** No new references or research. A site she likes = one line in `docs/proposals/`, no analysis. The heritage/systemic research prompt is NOT run unless stage 04 puts those sections in scope.
2. **NEW GOAL: in 2 days, a complete polished prototype for her INVESTOR** (not a small MVP: every page already built is finished to the brand), on Vercel behind a password, no domain yet.
   - Day 1: 03 + 04 in a new MIMO session (voice + visual guide v1, the investor demo path, image keep/redo/new list with costs) → 07 images (no generation without her yes and the price) → 05 content (Arabic marketing copywriter + editor).
   - Day 2: 06–08 (apply guide, copy and images to all pages; deploy with password) → 09 QA (she is the last step) → a 5-minute demo script.
   - Unreviewed medical pages carry "Prototype · content under medical review". AI images never shown as real results.
   - Build sessions WAIT for the approved 03/04 guide before restyling pages.

## 0-COLOUR · Ritual chapter tones (her decisions 30 Nov, live)
- 30 Nov (her decisions, colour, live on the site): RITUAL CHAPTER TONES (her board v3, scratchpad mock) replace the 28 Nov "two colours only" card rule on the Ritual pages: each chapter = 3 CLOSE light tones (very light base + main + accent, pinks near nude near light brown, never pink next to dark green) + the signature MOCHA #6B4E37 as the closing "Tonight" block. Toothpaste cream/ivory/sand · Brush linen/khaki/pale sage · Space Between blush/nude/soft rose · Rinse & care ivory with the HYALURONIC ACID HERO in rose bar + green onyx body · Miswak ivory/sand/light taupe · Oils linen/pale khaki/khaki. Wide textured COLOUR BARS divide the slides (number + her question). Routine steps = photo cards climbing light→dark (never one flat colour). Comparison cards coloured by evidence level. Code: globals.css "RITUAL CHAPTER TONES" + .rt-hero; src/components/Guide.tsx. Same system on /en/daily-ritual.

## 0. Refinements of 26 Nov (her answers in the MIMO session, relayed by that session; recorded here, confirm with her if anything looks off)
1. "Independent" removed everywhere (confirmed). Plain "a dentist" has no impact: the description should work like SAMA's press line idea (a dentist who cares about your long life), written in Orarito's OWN words, never copied. Final line: OPEN (she is choosing from options).
2. Voice = one blend that sounds like HER: close to the audience + SAMA's voice + Mouthloob's "oral skin care" tone and direction.
3. English and Arabic: equal importance (confirmed). A professional Arabic MARKETING copywriter who uses words as a strong marketing tool is VERY important: `orarito-arabic-marketing-copywriter` owns all Arabic copy.
4. Mouthloob lines may be used ONLY inside Orarito's overall context, adapted, never pasted as-is.
5. Clinic, tools and disease imagery allowed ONLY within the site's theme and style (SAMA reference).
6. Hero "five steps" reveal: MIMO reports she did not understand that question there. In THIS session (25 Nov) she rejected the line in her own words: "I don't agree with the intro sentence it's not delevering the idea of oral skin care". Status kept: rejected wording, hero OPEN.
7. No price comparison: confirmed.
8. Menopause stays Later: confirmed.
9. Voice clarified (26 Nov, relayed by MIMO; her words: «سما كانت بعيدة عنهم، انا عايزاها تبقى كأني واحدة منهم»):
   - SAMA's voice is distant (third person "Dr. Jas designs…", clinic talking down to the patient, prestige first).
   - TAKE from SAMA: calm tone, short sentences, fact first, one italic key word, no exclamation marks, soft close.
   - LEAVE from SAMA: third-person distance, clinic-to-patient stance, prestige-first tone.
   - Orarito speaks in the FIRST person: "I", or "we" as women who already care for their skin; shared daily moments and honest confessions as a peer, THEN the dentist's knowledge.
   - Supersedes "luxurious dentist, NOT a friend" everywhere. Hero line and doctor description still OPEN.
10. App, not a clinic ad (26 Nov, relayed by MIMO): SAMA advertises a clinic; Orarito is an app/platform, so take ONLY what fits an app. Orarito is NOT built around the founder as its face: the voice is "WE" (one of them), not a founder-centred "I" (this refines item 9). SAMA's founder-as-face elements (doctor portraits, talking-head reels, credentials up front, press about the doctor) are PARKED for her personal brand (Yumna brand / Instagram), to discuss later. Trust in Orarito comes from "Written and reviewed by a dentist" and "Medically reviewed · Updated [date]".
11. (26 Nov, via MIMO) «تنظيف. توازن. ترطيب. حماية.» / «…هذه المرة، لفمكِ.» ("Cleanse. Balance. Hydrate. Protect. / …this time, for your mouth.") is NOT the hero. It may be used inside the site (not the first screen); stage 05 decides where. Hero stays OPEN, parked for stage 05.
12. (26 Nov, via MIMO) The five-steps line («روتين بشرتك فيه خمس خطوات… / وفمك؟ خطوة واحدة؟») and similar lines, and "Cleanse. Balance. Hydrate. Protect.", are NOT the hero/headline but MAY be used inside the site; stage 05 decides where.
13. (26 Nov, via MIMO) Lines may be taken from ANY reference, not only Mouthloob. Borrowed lines go on the legal-review list before public launch.
14. (26 Nov, via MIMO; confirmed again by her in the cloud session: Doctor Saliva's links of mouth bacteria to Alzheimer's and cancer «مهمين جدا، ندخلهم معانا»; press quotes as proof = fine, LATER) Fear/concern-based messages are ALLOWED (replaces the old "never fear-mongering" rule). Every medical link still carries a source and association language ("linked to").
   Consolidated record: `docs/REFERENCES-SYNTHESIS.md` (first in docs/INDEX.md).
15. **HER OWN VOICE RULES (26 Nov):** `docs/voice-founder-rules-26nov.md` (dictated by her, combining SAMA + Doctor Saliva) WINS over every earlier voice draft (incl. docs/voice-and-rhythm.md and §4 below). Key: give every ordinary thing a signature name and present it as a NEW service (like SAMA's "Gateway to Health Visit"), so she feels she is learning it for the first time; open with curiosity, a question or a correction; two-sentence headlines; every piece ends with what she does now; "you" more than "us"; no exclamation marks; calm emojis only.
16. **"FIRST" / "ONLY" / "BEST" CLAIMS ALLOWED (best added later the same day, her words «أفضل معانا… إحنا الأفضل، الأول، الأقرب ليكِ، الguide ليكِ»; the goal: every line PULLS her into the platform) (her decision, 26 Nov, cloud session)** [HER WORDS] «ده اللي أنا عايزاه أصلًا، إن أنا أكون متميزة… أول واحدة في الشرق الأوسط تتكلم عن الموضوع ده… نصيغها بطريقة لذيذة ما يبقاش عليها ضغط… بس لازم ندّي الإحساس ده». Basis: our research found no Arabic oral-routine app/platform (BRAND-SOURCE §9, parts/07). Phrase it smartly and defensibly (e.g. tied to "Arabic", "oral skincare", "in the Arab world", with the research date), never a bare "the best". Stays on the lawyer list.
17. **ARABIC: «روتين» NOT «طقس» (her decision 27 Nov)** [HER WORDS] «كلمة روتين بدل ريتشوال خليها روتين… خليها روتينك». Every Arabic name and line uses «روتين / روتينكِ» where "ritual" was meant (e.g. «حقيبة روتينكِ», «كواليس روتينكِ»). ENGLISH KEEPS "Ritual" (her answer 27 Nov: «بالإنجليزي عايزاها ritual»): The 21-Day Smile Ritual, The Orarito Ritual, etc.
18. **STORY RULE (her words 27 Nov): "the way the story is said is the most important thing… people always follow the story and the feeling behind it".** Every page, section and medical answer is told as a story with a feeling (moment → feeling → why → what she does), never as a list of facts. Applies to copywriters AND the evidence writer.
19. **Business page / investor one-pager: PARKED for LATER (her decision 27 Nov)**, details in `docs/proposals/investor-demo-notes-26nov.md`. Do not lose it: bring it back after the demo build.
20. **REJECTED 27 Nov (her words «جملة مرفوضة تماما»): «أول روتين عربي» / "the first oral-care routine in Arabic"** (a routine is not "Arabic"; illogical). And "a dentist" is NEVER written plain: always "a dentist + a descriptor", the way SAMA writes "The Chic Dentist That Wants You To Live Longer" / "Wellness Dentist" and Doctor Saliva positions its dentist (her repeated rule, see §0 item 1).
21. **ARABIC IS NEVER WRITTEN BY THE LEAD (her words 27 Nov: «دايما انتي بتعملي ترجمة حرفية… هاتي محرر بروفيشنال بالعربي»).** Every Arabic line is written NATIVELY from the idea by `orarito-arabic-marketing-copywriter`; the English is then rewritten from the Arabic so both read native.
22. **Her raw lines (27 Nov) are the base of all copy:** `docs/05-content/founder-raw-lines-27nov.md` (The aesthetic and wellness duo · "My storyline" = eyebrow label above the who-I-am section, like SAMA "Meet Dr. Jas" · Time for yourself · Orarito Ritual Protocol · for you, for her, for us · body changes, we reassure · mouth-first signs [evidence check] · the long run). The Arabic creative director (`orarito-arabic-creative-director`) owns the copy.
23. **SAMA longevity lines (her decision 27 Nov):** all SAMA lines may be taken "with a twist" (adapted, legal-review list): new model where dentistry, aesthetics, wellness and longevity converge · when your smile thrives your whole body thrives · 30 → 70 · you track your blood pressure… what about your mouth · lifelong wealth · traditional vs longevity · longevity myths corrected · the dentist who wants you to live longer. EXCEPT "Longevity starts at your bathroom sink": only as a caption on the routine-steps image, reworded (no «حمامك» in Arabic: it does not sound nice).
24. **ARABIC REGISTER (CORRECTED 27 Nov, her words: «انا ما بتكلمش باللغة المصرية، انا بتكلم باللغة العربية البسيطة»):** website Arabic = SIMPLE Arabic (simplified, clear, not Egyptian, not dialect). From the longevity-clinic reference take only the METHOD (each word of the name = a benefit + "because", personal origin, "with you", vow-like close), never its dialect. Sentence STYLE comes from SAMA and Doctor Saliva (line-by-line mirroring, see §0 item 25). The v4 Egyptian draft is REJECTED.
25. **Every proposed line must show the SAMA or Doctor Saliva line it mirrors (side by side)**, keeping its device (fact-then-why, two short parallel lines, correction of a myth, calm contrast, one key word). Her words: «الجمل مش متاخدة خالص من اسلوب سما ولا من اسلوب دكتور سلايفا».
26. **REJECTED words/lines 27 Nov (her words «كلمة متخلفة»): «عافية» · «تكبري بخير» / «نكبر بخير» · «جمال ترينه في المرآة. وعافية تشعرين بها.» · «حين يكون فمكِ بخير، تظهر ابتسامتكِ أجمل. لكِ، ولها، ولنا.» (illogical: implies her smile was bad).** Next step: agree the WORDS first (a small vocabulary she approves), then write sentences.
27. **HOME ENGLISH SCRIPT APPROVED (27 Nov):** `docs/05-content/voice-reverse-engineering-and-english-script-27nov.md` Part 3 is the master copy. Arabic: she runs the Part 4 prompt in ChatGPT and sends it back for review. Source check done 27 Nov: "Gum health is linked to how well we age" supported at association level (docs/content/medical/gum-health-ageing-check-27nov.md).
28. **NAMES RULE (her words 27 Nov: «اي اسامي بعد كده ورايح هتديني اقتراحات according للتون اللي احنا حددناه. مش هعيد تاني كلام التون»):** every new name comes as ready proposals in the agreed tone (Vogue editorial, SAMA + Doctor Saliva devices, simple Arabic, creative marketing); never ask her to restate the tone. Also: do not re-ask what is already written (My storyline is written: just polish it in the same Vogue English); hijabi photos: placed by the team; Vercel: later.
29. **TAB 4 NAME (her decision 27 Nov):** section name **Oral Longevity Lab**; short tab label **Oral Lab** (same flow as "Oral care boutique": boutique = aesthetic, lab = science/wellness → the duo). Replaces «صحة فمي» / The Oral Index as the tab label. Nav: Home · The Orarito Ritual · Oral care boutique · Oral Lab.
30. **Lifestyle brands in images ALLOWED (her decision 27 Nov):** luxury NON-dental brands (e.g. a candle) may appear in still lifes because they give a premium impression; the tray image keeps its "meraki" candle. Product labels "skin" also kept on purpose. Dental product brands still follow §15 (no copied brand photos).

## 0b. New research added 26 Nov (from her desktop sessions; read before copy, design or motion work)
- `docs/research/sama/SAMA-full-analysis.md` — full SAMA analysis (6 phone recordings + live desktop site: Home, About, Membership, Invisalign, Veneers, Blog, Contact). This CLOSES the "SAMA video analysis pending" item.
- `docs/research/sama/SAMA-motion-instructions.md` — SAMA motion measured from the live site (e.g. the "curtain wipe": fixed-background photo banners the page scrolls over).
- `docs/research/sama/SAMA-instagram-analysis.md` — @sama.oralhealth (profile + 12 reels).
- `docs/research/sama/SAMA-dr-jas-positioning-voice.md` — Dr. Jas's positioning and voice (basis for the 26 Nov "SAMA is distant, be one of them" decision).
- `docs/research/desktop-comparison/orarito-research-report-ar.md` — Orarito research report + PROPOSED site structure (status: for review before any development), with `coverage-log-ar.md` and `mouthloob-vs-yesstyle-comparison-ar.md` (YesStyle routine guide as a second reference).
- Added 26 Nov by MIMO (commit 6fb57d4): `docs/references/mouthloob-ar/` (Arabic Mouth Loob analysis: navigation + "Oral Care as a Daily Ritual"); `docs/research/odontyn/` (founder-story analysis: TAKE the order origin-in-the-chair → pattern seen → journey → her own words → credentials lightly; ADD emotion; LEAVE corporate wording); `docs/research/doctorsaliva/` (first look; deep scan running); `docs/research/_tools/`; `docs/proposals/mimo-parked-proposals-26nov.md` (hero/About drafts parked for stage 05); `docs/logs/` (MIMO decisions log as history, cost-log, image-log, changelog); `docs/qa/pre-publish-checklist.md`. `docs/02-decisions-log.md` is now marked SUPERSEDED by this file.
- **Competitor added: Odontyn (Kuwait)** — Kuwait office (Salmiya), Arabic site, "OFFICIAL ORAL CARE PARTNERS — The brands your dentist actually recommends" with paid category exclusivity (GUM, Curaprox, Ultramed). Overlaps with our product guide in Kuwait; ours stays routine-led and disclosed.
These are research, not decisions: anything they recommend is a proposal until she approves it here.

---

## 1. What Orarito is
- **Name:**
  - Orarito (oh-rah-REE-toh) = "your daily oral-care ritual" (oral + ritual).
  - Always in Latin letters, on the Arabic site too; never transliterated.
  - Logo/wordmark not designed yet (temporary: Cormorant Garamond).
- **What it is:**
  - an oral-care **platform led by a dentist**, built as a whole **system** (learn → do it tonight → track → choose tools → later buy), not one product;
  - **oral skincare + longevity**.
- **How we describe it and her:**
  - "a dentist" + her vision;
  - **never** "independent" / «مستقلة»;
  - **never** "a dentist in Kuwait" (Kuwait appears only in practical market lines: KWD, where to buy).
- **The brand is the face, not her:**
  - she appears as a written credential, no portrait at launch;
  - [HER WORDS] «هظهر بوشي، ايوه ممكن احيانا، بس … مش في وشي قوي في الاول» (she may appear sometimes later, but not prominently at first).
- **Origin [HER WORDS]:**
  - «احول فكرة oral health من حاجه بايخه و ممله لحاجه inn زي skin care product» (turn oral health from something dull and boring into something "in", like a skincare product);
  - «my aim mainly turning الماوس ووش into a beauty product»;
  - it started from her "glow up series for smile".
  - Inspiration: Mouthloob.

## 2. Promise, vision, belief
- **Core promise (north star):**
  - "Understand your mouth the way you understand your skin: one correct step you can do tonight, explained by a dentist, in your language."
  - «اعرفي فمكِ كما تعرفين بشرتك: خطوة واحدة صحيحة تطبّقينها الليلة، بشرح طبيبة أسنان، وبلغتك.» (her exact text as live on the site; the missing kasra on بشرتك/بلغتك is flagged, OPEN: she decides)
- **Her lines, kept verbatim:**
  - "Oral health is the gate to your longevity and immunity."
  - "periodontal disease is silent disease".
- **Belief:**
  - everything starts with caring for the mouth correctly;
  - oral health is linked to whole-body health, immunity and healthy ageing.
- **Longevity:**
  - keeping your teeth and gums as you age; healthy ageing;
  - eating is NOT mentioned in the intro (her decision);
  - never "adds years to your life", never «طول العمر».
- **The real problem:** not missing information, but the gap between knowing and doing:
  - no meaning;
  - no skill;
  - no signal (it's silent).
- **4 problems she sees in clinic:**
  1. wrong brushing;
  2. wrong whitening trends;
  3. neglected cleaning between the teeth;
  4. gums not a priority.
- **3 barriers → answers:** boring → DESIRABLE; don't know how → EASY (show how); silent → VISIBLE. That gives the formula for every page: **DESIRABLE + EASY + VISIBLE**.
- **The mouth as a gateway, never away from it:**
  - beauty and the smile ("face before teeth");
  - longevity;
  - the microbiome (balance, not sterilisation);
  - women's health and hormones (pregnancy now; menopause LATER);
  - sleep and breathing;
  - habits (coffee, sugar, weight-loss injections).
  - Not a general wellness site.
  - Not narrowed to one niche ([HER WORDS] she rejected "interdental only").
- **Values:** scientific honesty · simplicity · beauty from health.
- **5-year vision:** the Arabic/English reference for oral beauty and health in the GCC.
- **Markets:** Kuwait → KSA → GCC → Egypt.
- **Why beauty first [HER WORDS]:** «الناس كلها بتقرف عامة من شكل اسنانها» (people are generally put off by how their teeth look). But every line must bring «فايدة حقيقية بتحل مشاكل حقيقية» (a real benefit that solves real problems).

## 3. Audience
Women about 22–40 who already invest in skincare; core 28–40. Every age is shown in imagery (up to the 70s); teens read everything (sign-up is 18+ only).

## 4. Voice and writing identity (CURRENT)
- **Who speaks:**
  - a knowledgeable, luxurious dentist (SAMA's calm, confident, refined, warm) who is **close to the audience, ONE OF THEM** [HER WORDS 25 Nov];
  - a woman who shares their routine and happens to be a dentist;
  - never preachy, never from above.
- **Languages:**
  - **English and Arabic have the SAME importance** [25 Nov]; each written natively;
  - /en stays the default URL for now;
  - English: elegant, clear, expert, never cold.
- **Arabic:**
  - real marketing Arabic (**transcreation, never literal translation**);
  - every line **logical and connected**: the subject must be able to do the verb (rejected: «لا يرتاح يومكِ», «يثق به فمكِ»);
  - feminine address with a consistent «كِ»;
  - no words that depend on diacritics («رفّي» rejected);
  - website register: clear modern Arabic (OPEN: how close to colloquial, given "one of them");
  - colloquial Arabic in videos and voice-overs.
- **SAMA way of writing (main voice reference):**
  - rename the ordinary into signature rituals;
  - "new model" framing;
  - "finally" as a feeling: [HER WORDS] «بتخلي الحاجة العادية … تبان كأنها خدمة مش موجودة عند اي حد … ان اخيرا احنا جبنا» (they make the ordinary look like a service nobody else has: "finally, we brought it"), never "we are the only one";
  - calm contrast "A usual routine · The Orarito Ritual";
  - method words: considered, precise, personal, evidence-led, refined;
  - no exclamation marks;
  - sell the experience: serene, unhurried.
- **Signature names (to use):**
  - The Morning / Evening Ritual · The Space Between · Your Smile Profile (quiz) · The 21-Day Smile Ritual · **Your Ritual Shelf** (replaces «رفّي») · **The Oral Index** (health library) · **The Edit** (guide) · Lama, your personal guide.
  - Arabic equivalents: OPEN (to transcreate).
- **Example lines (from MIMO, to adapt):**
  - "A new ritual for the mouth, where dentistry, beauty and longevity meet."
  - "A beautiful smile is a cared-for one."
  - "Your skincare has a ritual. Now, so does your smile."
  - "Finally, a ritual for your mouth that feels like the rest of your beauty routine."
- **Mouthloob:**
  - the founder MAY take their strong lines and terms ("oral", "skincare for your mouth", "Old Oral"…); she decides each one;
  - never their name/logo, visuals or innuendo;
  - borrowed lines go on the legal-review list.
- **Story structure (from Mouthloob):** problem → feeling → tonight's step → comparison → life moments → proof → founder note → invitation.
- **Sensation before medicine:** "dry, heavy, not fresh?" before "gingivitis"; medical terms one level deeper.
- **Life-moment hooks:** after coffee, before a meeting, before bed, after a workout, pregnancy, braces, weight-loss injections.
- **Marketing benefit language is allowed:** fresh, hydrated, comfortable, all day.
- **Medical claims** (treats, heals, prevents disease) need evidence.
- **Health facts:** association language ("linked to"); separate established from not yet settled.
- **Use:** ritual, routine, step, layer, ingredient, balance, healthy gums, "the evidence says", finally; دلال/دلّلي، انتعاش، راحة، طقس.
- **Never:**
  - miracle, cure, permanent fix, guaranteed ("first"/"only"/"best" now ALLOWED, §0 item 16);
  - innuendo, exclamation marks (fear/concern messages are now ALLOWED, see §0 item 14);
  - "adds years to your life" (debunking it is welcome).
  - "First" / "only": DECIDED 26 Nov, allowed, phrased smartly (§0 item 16).
- **Simplicity:** one idea per screen, short answer first, depth one level down.
- **Show, don't talk:** demos ~100K+ views vs talk under ~3K in this market, so every step shows something.
- **Trust markers, not loud claims:**
  - "Reviewed by [FOUNDER_NAME], Dentist · Last reviewed [DATE] · X min";
  - evidence meter;
  - dates.
- **Never mention competitors** on the site.
- **Rhythm draft:** `docs/voice-and-rhythm.md` (OPEN).

## 5. References (one role each)
- **SAMA Oral Health — MAIN:**
  - the luxury Vogue-like feeling, visuals, colours, fonts, layout, AND the writing style, messages and the marketing idea [HER WORDS 25 Nov];
  - not its clinic content, name or logo;
  - **Full video analysis PENDING** (she uploads screen recordings; use `docs/03-video-analyst-prompt.md`, LENS).
- **Mouthloob — marketing reference:**
  - the idea, the explanation structure, and lines she may take;
  - inventory and strategy: `docs/references/mouthloob-inventory-25nov.md`, `docs/strategy/mouthloob-strategic-analysis-25nov.md`.
- **Another strong-marketing reference:** coming from her.
- **Pattern-only references:**
  - **Used so far:**
    - Skincare.com (browse by concern under the hero);
    - Typology (routine order);
    - SkinSort / Beauty Look Book (side-by-side, by brand, disclosure);
    - Seed (dark science section, timeline);
    - KÖPPEN (tools as heroes, numbered annotations);
    - health.com (reviewed-by).
  - **Not used yet:**
    - Seed scene → labelled illustration;
    - Susanne Kaufmann ingredient macros;
    - SURI founder story;
    - EADEM close-ups;
    - Soft Services Mass Index (3 entry points with counts);
    - The Skincare Library (concern browsing in the guide);
    - OJOOK;
    - Aman;
    - Asteri Kuwait.
- **To study:** Dr. Reem Nouman's "umbrella repositioning" (wellness/longevity structure); a prompt to analyse Dr. Amira + Dr. Reem (asked, not done).

## 6. Visual identity
- **Feeling:** a calm high-end spa in morning light with the mind of a science lab; like opening a luxury magazine.
- **28 Nov (her words «استخدمي زي بتاع سما، والخطوط زي بتاعة سما»): KHAKI #D2CEAB approved as a surface colour (SAMA strips/bands; ink text on it). Typography follows SAMA's measured roles: titles Cormorant Garamond w300, body Source Sans w300, small labels Cormorant 15px w600 CAPS. Details: docs/08-build/sama-design-system-gap-28nov.md.**
- **COLOUR DIRECTION 27 Nov (her decision, cloud session): MAIN = earthy brown** sampled from her reference (brown skincare-clinic grid: the "Anti-aging" tile and the serum/cream swirl tile, `docs/proposals/ref-brown-skincare-grid-27nov.jpg`): MAIN brown = the FIRST DRAFT bronze mocha #6B4E37 (her pick 27 Nov: "Draft"; buttons, the one dark section; linen text 6.6:1) · deeper brown #5E4234 from her anti-aging tile kept for hover/pressed states, serum brown #72533F (2nd accent). **SAMA sage #8B9974 stays as a POP only (IDENTICAL to SAMA's "Soft green" #8B9974, read from SAMA's site code: docs/research/sama/SAMA-full-analysis.md §2; her order 27 Nov: "identical to SAMA")**. SAMA's two other greens are IN the palette as supporting colours, not the pop and not the main (her words 27 Nov: "No color, but they will be in our color palette"): sage green #969D7D (soft panels/textures) and olive ≈#606A4D (value approximate in the SAMA study; final check in stage 06) (evidence tags, progress, small icons): "same vibe, not identical" [her words: «We can keep the green of Dr. Sama, but not the main»]. Cream, linen, ink unchanged. No photo needs redoing (photos are warm neutrals; the sage in 3 tool photos now echoes the pop). Mock: `docs/proposals/palette-earthy-sage-pop-27nov.png`. Final token check in stage 06.
- **29 Nov (her decision, «كفاية أخضر… الموضوع بقى ممل»): NEW PALETTE ADDITIONS, measured from her card `docs/06-design/refs/palette-card-olive-sand-rose-taupe-ivory-29nov.jpg`: OLIVE #6F6B57 (one accent only) · SAND #D4BBA4 (surface; ink text 8.5:1; never text on cream) · ROSE #AF837A (simple icons + small details; icons on cream 3.2:1; never body text, never on ivory 2.3:1) · TAUPE #765744 (surface; cream text 6.4:1) · IVORY #E7D5C3 (surface; ink text 10.9:1) + TEXTURES leaf-shadow wall (≈#E0C9AD, ink 9.7:1) and green onyx (≈#C0C9AF, ink 9.0:1) in `public/textures/`. HER RULE (29 Nov): these are used ONLY for transitions between blocks and simple icons; cards and pages keep their colours. Classes `.band-leaf`, `.band-taupe`, `.band-onyx`; tokens in globals.css.**
- **27 Nov (later, her decision): TERRACOTTA #7F4726 and SAND #B18D6C ADDED** to the palette (from her green moodboard `docs/references/moodboard-green-palette-27nov.jpg`, values sampled from its swatches; comparison `docs/references/palette-compare-27nov.png`). Roles (proposed, follow the contrast): terracotta = 2nd accent for small details (tiny caps, icons, tags, a thin line); passes text contrast (7.2:1 on cream, 6.4:1 on linen). Sand = surfaces, borders, panels and photo props ONLY, never text (2.96:1 on cream fails AA; ink on sand 5.1:1 passes). Existing colours unchanged.
- **Colours (SAMA):**
  - cream #FEFCF4;
  - linen #F1EFE4;
  - khaki-sage #D2CEAB;
  - sage #8B9974 (shapes only);
  - deep olive #5F6B4B (buttons, the one dark section);
  - ink #2A231B;
  - muted #6B6058;
  - pale sage #E3E6D6;
  - divider #E6E3D3;
  - white.
  - Text on olive uses linen #F1EFE4 (AA).
  - Her dental-brand palette: [HER WORDS] «dont use my color palate» (first session). MIMO part 4 says "no need to avoid the founder's personal palette": conflict, OPEN for her ruling. Until then: SAMA palette only.
- **Fonts:**
  - Cormorant Garamond (EN headings, numerals);
  - Source Sans 3 (EN body);
  - Markazi Text (AR headings);
  - IBM Plex Sans Arabic (AR body);
  - self-hosted via next/font.
- **Form:**
  - ≈28px rounded panels, pill buttons;
  - light pages + ONE deep-olive evidence section;
  - negative space and fine lines ("the space between");
  - small numbered annotations.
- **Imagery: "mouth, but beautiful":**
  - smiling women are core;
  - Gulf/Arab women, mostly without hijab, some with hijab;
  - every age up to the 70s (confident, never frail);
  - a 15-year-old with braces (braces hub only);
  - group photo "Every age. One ritual.";
  - one shared soft morning light.
  - **SHOWN when the content needs it [HER CORRECTION 25 Nov]:**
    - a SAMA-style dental clinic (re-engineered, not their clinic) for check-up/exam content;
    - oral-care tools and dental instruments;
    - teeth, gums and disease photos (bleeding, plaque, decay, white spots, braces problems);
    - fine-line illustrations are an extra option.
  - **Never:**
    - over-whitened stock smiles;
    - anything suggestive;
    - AI images shown as real results;
  - **Condition (not a ban):** medical before/after only with patient consent + her OK.
- **Product photos:** never copied from brand/store sites; her own standardised shoot or official media kits with permission.
- **Concept screens (her design canvas):**
  - `docs/concept-screens/` (6 screens + 3 colour directions).
  - In her concept, the HERO HEADLINE = her promise. The colour direction she chose: **OPEN** (not recorded).

## 7. The product (MVP system)
- **Nav:**
  - Home · My routine · [My shelf → "Your Ritual Shelf"/«أدواتي»?] · Guide (The Edit) · **My oral health** («صحة فمي», her choice) (The Oral Index).
  - Full nav set: OPEN.
  - Plus Lama (icon only) and About.
- **Home:**
  - **Hero: OPEN.** Rejected: «روتين بشرتك فيه خمس خطوات… / وفمك؟ خطوة واحدة؟» and riddle-style heroes. Learned from Mouthloob: a clear promise plus the first action in the hero.
  - Candidates on the table (all 7 with exact text: `docs/proposals/copy-proposals-25nov.md` §B):
    - her promise as the headline (as in her concept);
    - «تنظيف. توازن. ترطيب. حماية.» / «…هذه المرة، لفمكِ.» (the first Arabic copywriter's recommendation; the editor said "keep"; later judged too informative to make her scroll);
    - «دلّلي فمكِ… كما تدلّلين بشرتكِ.» (the Arabic MARKETING copywriter's pick) / "Pamper your mouth the way you pamper your skin." + «فمٌ منتعش، مرتاح، ومرطّب… طوال يومكِ.»;
    - a 10-second check-in in the hero «وفمكِ… كيف حاله اليوم؟» (dry · heavy · sensitive · gums bleed · fresh) → tonight's step.
  - Then the home story sequence (Mouthloob structure + SAMA voice): OPEN.
- **The 21-Day Smile Ritual (the engine):**
  - one "Show me how" step per night;
  - 10-second check-in;
  - Day 1/21 self-checks;
  - non-alarming Day 14 alert;
  - Smile Report Card;
  - orthodontic track.
- **Show me how («ورّيني الطريقة»):**
  - demo video slot;
  - "with what you have at home";
  - numbered steps;
  - dentist note;
  - «فعلتُها الليلة» (I did it tonight).
- **Your Smile Profile (routine quiz):** 5 questions → priority → why → morning → evening → every 3 months.
- **Your Ritual Shelf:** saved tools, compatible heads, where in Kuwait (stores + prices stay), reminders, "compare it with what I have".
- **The Edit (guide):**
  - all oral-care categories;
  - "what's the difference?" pages;
  - side-by-side spec comparison (**NO price comparison row**; every other comparison stays);
  - ingredients;
  - mouthwash guide (priority);
  - HA explainer;
  - Dyson CameraJet (not sold in Kuwait).
- **The Oral Index:**
  - template: question → 2-line answer → in practice → research + evidence meter → not settled → see a dentist → sources → related step;
  - launch topics: GLP-1 (featured), diabetes, bleeding gums, microbiome, keep your teeth as you age;
  - menopause LATER.
- **Braces & aligners hub:** her specialty.
- **About:**
  - line 1 (live): «Orarito منصة للعناية بالفم، تقودها طبيبة أسنان، وتنطلق من رؤيتها.»;
  - "Our vision" block and the oral-skincare + longevity line: OPEN.
- **Founding members** (early access to future services/kit; no checkout; no promised dates or prices) and **newsletter**: two SEPARATE bilingual opt-ins, double opt-in.

## 8. Product selection (guide data)
- Add only products with a **real use** (sensitive teeth, sensitive gums, stains, braces…) and **very high ratings**.
- Record the rating source, score, number of reviews and date, or write [VERIFY].
- Flavour-only variants are not added.
- **Marvis:** Sensitive Gums Gentle Mint + Whitening Mint added. Fluoride ppm [VERIFY] (sources say 1000–1450). Sensitive Gums is for gums, not tooth sensitivity: no potassium nitrate listed, per dental reviews (dentalreviewed.com, myprivatedentist.com) — [VERIFY] on the tube; recorded in `src/content/guide.ts` ("Sensitive TEETH?" spec).
- Kuwait research CSV (98 rows): `docs/kuwait-market-research-2026-11-25.csv`. Flagged prices to verify. Next pass: Boutiqaat, Sephora ME, Namshi, Noon.

## 9. Strategy
- **The site is the door.** The asset is trust + Arabic content + data.
- **Scale paths:** own products, clinic B2B, Arabic reference platform.
- **LATER: Orarito Store:** every product sold through her. Needs a Kuwait commercial/e-commerce licence and "sold by Orarito" labels.
- **Also later:**
  - Lama AI;
  - paid "Ask a dentist";
  - Smile Ritual Kit;
  - longevity-clinic partnerships;
  - a Dr. Fajer collaboration idea.
- **Validation targets:**
  - ≥50% "did it tonight" 3+ nights in week 1;
  - unprompted return in weeks 2–4 ≥30% (<15% = rethink);
  - shelf saves ≥40%;
  - shares that bring a user ≥20%.
- **Competitors and gaps:** Odontyn (Kuwait, paid "official partners" per category), Arta Medical, Dr. Arwa, ROZE, Naqi app, Dr. Fajer, longevity clinics (`docs/parts/07-market-research.md`). No Arabic oral-routine app exists; Arabic oral-longevity content is led by non-dentists.

## 10. Legal (Kuwait lawyer before launch)
- Brand names OK; no logos implying partnership.
- Affiliate disclosure.
- Health advertising and practitioner-promotion rules.
- Advertiser licensing.
- Health-data consent.
- Model releases.
- Borrowed Mouthloob lines.
- "First" if used.
- Store licence.
- **Prototype Mode** (password + noindex) until the launch checklist passes.

## 11. Build status (tech)
- **Stack:** Next.js 15 + TypeScript + Tailwind v4; bilingual `{en, ar}` content in `src/content/`.
- **Built:**
  - all MVP front-end pages;
  - next/font, next/image;
  - A11y 96–100;
  - per-page hreflang.
- **NEXT (needs her accounts and keys):**
  - Supabase (magic link, saving);
  - Resend;
  - admin CRUD + dashboard;
  - Vercel deploy.
- **Also next:** performance on the ritual/routine/shelf pages; free fine-line illustrations; applying the approved copy.
- **Images:** 22 AI generated, 1 rejected (smile-closeup-01) → 21 AI in use + her 3. Her close-up is live. Her 2 hijabi photos are registered, placement OPEN.
- **Credits:** Magnific spent 2,620 (balance ≈12,770 at the time). Never spend without her yes.

## 12. OPEN decisions (her answers needed)
1. Hero wording + home story sequence.
2. Nav set (Ritual Shelf / «أدواتي», The Edit, The Oral Index naming in Arabic).
3. "First" claim: DECIDED 26 Nov (allowed, §0 item 16).
4. Arabic register for "one of them" (clear modern vs closer to colloquial).
5. Concept colour direction chosen.
6. Hijabi photos placement + 2K versions + origin. Proposals on the table: (a) closeup = 21-day ritual page (agreed casting: late-30s hijabi, morning coffee); (b) lounge = About or Founding Members (first chat); (c) closeup = Home "Every age" card (first chat); (d) closeup = About page (my proposal, mock `docs/proposals/about-hijabi-spa.png`). My earlier "lounge = desktop home hero" is WITHDRAWN (conflicts with the casting).
7. "Our vision" block; About line with oral skincare + longevity.
8. Which Mouthloob lines to use.
9. Rhythm rules (docs/voice-and-rhythm.md).
10. Domain; display name.
11. SAMA analysis: DONE 26 Nov (docs/research/sama/); decide what to apply.
12. Graphify: a tool recommended for the build agent once the codebase exists (MIMO log + part 10). Not set up yet; ask her if she wants it now.
13. Stores/affiliates; shoot vs AI.
14. Which missing photos (§15.3) to generate: count and credits.
15. Start the free fine-line illustrations?
16. Product-photo brief and media-kit email to brands?
17. Time-of-day hero and marbled sage texture?
18. Kuwait legal items (§10 and §15.4).
19. Her dental-brand palette conflict (§6).
20. The kasra in her promise line (§2).

## 13. How agents work with her
- **Replies:**
  - simple Egyptian Arabic, short, numbered, direct;
  - say "I don't know" instead of guessing.
- **Decisions:**
  - once she decides, execute; never re-argue; a real risk is said once, in one line;
  - never change approved copy or direction without asking.
- **Proposals:** show them as previews (screenshots) before applying.
- **Paid tools:** NEVER spend credits without her explicit yes (model, cost, count first).
- **Image prompts with people:** a photographer's brief in her XML order.
- **References:** full inventory → reference-vs-ours table → proposals → her yes.
- **Team agents** (repo ROOT `.claude/agents/` of yumii25/orarito):
  - orarito-creative-editor (lead, EN+AR rhythm);
  - orarito-arabic-marketing-copywriter (transcreation, logic check);
  - orarito-arabic-copywriter (idea + words).

## 14. File map (detail and history — this file wins)
- `docs/INDEX.md`: map of EVERY document with a reading order (kept by MIMO; add any new file there). `docs/method/method-instructions-dentral-guide.md`: her working method.
- `CLAUDE.md`: working rules + dated decisions log.
- `docs/01-website-build-prompt.md`: the full original spec. A banner points here; her 25 Nov changes are applied to the main lines, and older wording may survive in places: THIS file wins.
- `docs/02-decisions-log.md` + `docs/parts/01–11`: MIMO's records; overrides listed at their tops and in `docs/parts/00-README.md`.
- `docs/FULL-HANDOFF.md`: the first chat, step by step.
- `docs/strategy/`:
  - identity summary;
  - her own words;
  - Mouthloob analysis.
- `docs/references/`: close-up refs, Mouthloob inventory.
- `docs/concept-screens/`: her concept.
- `docs/image-prompts-used.md`: the 22 prompts.
- `docs/03-video-analyst-prompt.md`: LENS.
- `docs/voice-and-rhythm.md`: rhythm draft.
- `docs/proposals/`: previews waiting for her yes.

---

## 15. Details that must not be lost (added after the full audit, 25 Nov)
Every item below was found in a source file during a line-by-line audit of all project files. The source is in brackets.

### 15.1 Story and voice
- **The Dyson story = the intended effect [brief §1]:**
  - "If a company that size cared about that tiny space, how am I caring for it?";
  - success = she remembers the step and does it tonight;
  - buying any product is NOT the goal of the content.
- **Visitor journey [brief §1]:**
  1. a story that feels like her day;
  2. why this step matters;
  3. see how;
  4. do it tonight with what she has;
  5. only if needed, choose a tool.
- **About story [brief §3.7]:** she saw a real gap. People and her own patients keep asking the same questions and can't find clear, trustworthy answers in their language. So she built the place that gives them those answers and helps them act tonight.
- **Comparison principle (STAYS, even though the word "independent" is banned) [brief §2; CLAUDE.md]:**
  - no company can pay to change a comparison, ranking or wording;
  - verifiable differences only;
  - never "worth it / not worth it";
  - the decision is hers;
  - commission never changes order or wording;
  - commission disclosure on every page with buy links + a full disclosure page.
- **[HER WORDS], first session:**
  - «العربية أساسية من بداية التصميم، والتصفّح على الهاتف أولوية» (Arabic designed in from the start, mobile first);
  - «ما تستخدميش الرقم ده … ارجعي للدراسة الأصلية الأول» (no inflated longevity numbers: go back to the original study first).
- **Language rules:**
  - Website Arabic = clear modern/simplified Arabic. Her dental-Instagram `arabic-editor` rules do NOT apply to Orarito [CLAUDE.md].
  - «ورّيني الطريقة» is her colloquial label choice.
  - "Delight, not duty" [brief §1].
- **SAMA craft details [parts/02]:**
  - let a third voice say the bold line (real participant quotes, press) once they exist;
  - the philosophy line "A beautiful smile is a cared-for one." is used sparingly.
- **Mouthloob translated to Orarito [strategy/mouthloob-strategic-analysis]:**
  - the enemy is a HABIT ("scrub, rinse, done"), never a brand;
  - one sticky action ("Tonight's step");
  - anonymous Smile Report Cards instead of testimonials;
  - library organised by moments (coffee, meetings, GLP-1, braces; Ramadan/fasting to confirm clinically);
  - founder story pattern: the question → "Nobody had an answer" → why the mouth matters → "Until now" → signature.
- **Proposed copy (exact text in `docs/proposals/copy-proposals-25nov.md`):**
  - the 9 transcreated Mouthloob lines (and the rejected ones);
  - "one of them" example «نحبّ روتين بشرتنا… ونسينا فمنا.»;
  - About variants incl. «أول منصة…»;
  - "Our vision" block;
  - nav family «الرئيسية · روتيني · أدواتي · دليلي · صحة فمي»;
  - CTA «ابدئي خطوة الليلة» + "Day 1 of 21" (her brief has «ابدئي بخطوة الليلة»);
  - shorter Dyson card without the unsourced "six years";
  - "every age" line (contains eating: check against her intro rule).
- **Lama:**
  - meaning: the beautiful natural colour of the lips;
  - the name "SAMA" for the guide was rejected (trademark);
  - later AI rules: discloses it is AI, never diagnoses or prescribes, answers only from the reviewed library, triage (today / within a week / normal + routine), explains what a dentist said, visit prep, aftercare; may count as a regulated medical device; telehealth licensing for paid "Ask a dentist".

### 15.2 Product details
- **21-Day Ritual:**
  - week 1 foundations (technique, timing, toothpaste) · week 2 what the brush misses (floss/interdental, tongue) · week 3 gums and balance (mouthwash, microbiome, trends); interdental is one week inside the ritual;
  - pre-start safety screen: "pain, swelling or heavy bleeding: see a dentist first";
  - self-check questions: bleeding never/sometimes/always · tongue coating none/light/visible · morning breath 1–5 · cleanliness 1–5 · optional private plaque-disclosing result;
  - timeline day 7/14/21 "what some people may notice", never guaranteed;
  - optional daily email reminder;
  - Report Card 1080×1920 + 1080×1080, no user photos;
  - results published only anonymously, with consent, "results vary";
  - after completion: saved routine, shelf suggestions, founding-members opt-in.
- **Show me how:**
  - launch steps: brushing technique · between the teeth · tongue · not rinsing toothpaste (spit, don't rinse) · replacing brush heads;
  - demo ≈45 s: hands + a styled aesthetic dental model (pearl/frosted) + her voice-over; captions/transcript required;
  - context bar ("Evening routine · step 2 of 4").
- **Mouthwash guide (high priority):**
  - daily (fluoride, CPC, essential oils);
  - chlorhexidine (short-term on a dentist's advice; staining, taste, timing with toothpaste; exact numbers by her);
  - sensitivity (potassium nitrate/fluoride);
  - alcohol-free / dry mouth;
  - hyaluronic acid.
  - Decision helper ends with "ask your dentist" for therapeutic cases.
- **HA:** "the trend that started this project"; featured explainer "what it can and can't do".
- **Shelf:**
  - privacy note "tools are stored only to show what fits them; never sold or shared";
  - availability records carry `last_verified_at`; older than 60 days → flagged in admin and "check price at store" publicly;
  - buy links go through `/go/[id]` (rel="sponsored nofollow" when a commission exists).
- **Library:**
  - candidate sources she must verify (state the population, association language): Japanese cohort ~11,080 adults 65+ (oral health → disability); journal Aging ~5,611 older adults 1992–2009 (night brushing & longevity); ~286 Saudi dentists (52.6% lacked microbiome training);
  - banned "oral hygiene adds about ten years to your life" (debunking welcome).
- **Content rules [parts/06]:**
  - evidence levels Established · Moderate · Still being studied + "not yet settled";
  - [PLACEHOLDER] / [CITATION NEEDED];
  - footer disclaimer on every page "Educational content, not a substitute for a dental examination";
  - chlorhexidine figures approved by her;
  - comparisons with source and date.
- **Recommended next free work:** Mass Index panel + Seed labelled illustration on "My oral health".
- **Marvis:**
  - ratings not yet recorded (her selection rule needs source/score/count/date);
  - Ginger Mint and Osmanthus removed from the site, still in the CSV.
- **Measurement events (all §4) + 2 new:** check-in result, Home scroll depth. The admin dashboard shows prompted vs unprompted returns, D7/D14/D28, and CSV export.

### 15.3 Images (status and rules)
- **To fix or check:**
  - poster-brushing-technique: RESHOOT (brush on the chewing surface, not the gum line);
  - mirror-morning-01: reflection logic;
  - group-every-age-01: teen braces, hands, all 7 sets of teeth;
  - teen-braces-01: brackets;
  - EVERY teeth/gum image needs her anatomical check;
  - smile-closeup-02 (hers): origin/licence + her anatomical OK;
  - hijabi photos 1672×941 and 1536×1024 (original in docs/references/), ask for 2K+;
  - all 2K originals come from her Magnific project (the CDN is blocked from the cloud).
- **Image models:**
  - GPT 2.6 Medium for people and tool still lifes; Nano Banana 2.1 for step posters;
  - prices: GPT 2.6 Medium 2K = 135, High = 175; Magnific One 2K = 180; Nano Banana 2K = 65 (1K = 50);
  - GPT 2.6 has no 4:5 (snaps to 3:4);
  - spent 270 (tests) + 2,350 (20 images) = 2,620.
- **Casting per section (agreed) [FULL-HANDOFF §2.8]:**
  - Home hero: woman early 30s, no hijab, laughing, SAMA interior;
  - tonight's story: floss strand + shadow still life;
  - braces chip and hub: teen 15, long curly hair, braces;
  - Show me how: hands only + pearl dental model;
  - 21-day: late-30s hijabi with morning coffee (HER photo) + 40s at the mirror;
  - My routine: early 30s profile, brush held like a serum;
  - shelf/guide: tools only, like serums on stone;
  - longevity: 60s silver hair; "keep your teeth": 70s in hijab, confident and warm;
  - GLP-1: 40s, ribbed glass of water, about dry mouth, never body or weight;
  - science articles: fine-line illustrations;
  - About + Home closing: group "Every age. One ritual." (mission: longevity and unity);
  - group gaze rule: the teen and the 60s woman look into the camera, the others at each other mid-laugh.
- **Photographer prompt system:**
  - MASTER block + teeth block (VITA A1–A2 warm ivory, incisal translucency, perikymata, laterals smaller, saliva sheen, scalloped coral-pink gingiva with papillae, no veneer look) [FULL-HANDOFF §4];
  - the clinic/tools/disease ban in that block is SUPERSEDED (see §6).
- **Close-up lesson:**
  - she said "Don't generate, I will do it";
  - my earlier prompts changed the references too much: follow reference style exactly;
  - the 3 swaps (A1 teeth, modest neckline, cream background) stay optional lines only.
- **Missing images [FULL-HANDOFF §5]:**
  - fine-line illustrations: 5 braces problems + 5 article science + 5 step technique + 4 difference pages (free, SVG);
  - photos needing her yes and credits: 5 ingredient macros, life moments (meeting, bed), hands (SURI), spa still life + floss-shadow still life, up to 5 close smile crops, morning/evening hero versions, braces routine posters + ortho tools, the brushing-poster reshoot;
  - not AI: her standardised product shoot and the ≈45 s demo videos.
- **Ideas not built (ask first):** time-of-day hero (morning counter / evening lamp); SAMA marbled sage texture.
- **Offered, not done:**
  - a free product-photography brief;
  - a media-kit email to Oral-B, Philips, TePe, Curaprox (+ Kuwait agents);
  - Magnific licensed stock.
- **Concept colour directions:** Pearl & Glass · Mineral Atlas · The Evening Edit (which one she chose: OPEN).

### 15.4 Market, strategy, legal, build
- **Kuwait research findings:**
  - Dyson CameraJet sold in UAE/KSA only (Dh1,949): keep the story, no buy link;
  - HA only Gengigel (Al Sultan 5.500 KWD, sold out; its listing says "clinically proven to heal", a claim Orarito avoids);
  - chlorhexidine 0.2% sold OTC;
  - nano-HA and Biotene only via Tilga/Desertcart (US plugs);
  - FLAG rows: Blink Sonicare 9.900, Tilga Waterpik 12.000, Cosmetis CHX 2.550, Desertcart Polident 1.570, Curaprox aligner foam priced in USD;
  - big price gaps between stores → a "where to buy" feature idea;
  - `guide.ts` holds SAMPLE products;
  - Amazon has no Associates programme for Kuwait; Boutiqaat affiliate terms unconfirmed.
- **More players [parts/07]:**
  - Tooth Booth (Riyadh);
  - Dr. Nour (gums & heart, 231K);
  - Nyden (Egypt);
  - flourishwithshahlaa / "Naqi" app;
  - Longevium Dubai and The Longevity Suite Riyadh (the mouth is not in their programmes);
  - Sephora Kuwait / Namshi selling oral products;
  - oral "skinification" brands (Arame, ROSE CODE, ToothScience, SuperMouth, Hismile HA5, parodontax HA, Boka/Gallinée/Viome).
- **Strategy:**
  - 5th validation target: ≥5 users ask "where to buy / does it fit mine" unprompted;
  - scale signals: organic sharing, requests for products not sold in Kuwait, dentists asking to use the content;
  - plain-format test first (WhatsApp + simple page + phone video);
  - revenue is not the MVP goal; affiliate weak at first; pharmacies weak unless interviews show pain;
  - multi-country and multi-currency from day one, launch in KWD only.
- **Legal (lawyer):**
  - email/WhatsApp consent;
  - 18+ sign-up;
  - health data: consent, minimisation, deletion on request, Kuwait/KSA data laws;
  - temporary internet images only in a private prototype;
  - SAMA name/logo never imitated;
  - the Vercel free plan is non-commercial.
- **Launch checklist:**
  - no Temporary images;
  - no [PLACEHOLDER]/[CITATION NEEDED]/[VERIFY];
  - legal pages out of draft;
  - no stale availability;
  - no sample products.
- **Build/performance:**
  - Lighthouse mobile: A11y 96–100, Best practices 100, SEO 66–69 (intended in Prototype Mode), Performance 86–95 (69–73 on ritual/routine/shelf), LCP 2.8–4.0 s against a target under 2.5 s;
  - still open: a full /ar visual pass and a keyboard pass;
  - still to build: analytics provider, stale-data queue, CSV export, user data export/delete, PROTOTYPE_PASSWORD.
- **Links:**
  - static preview https://claude.ai/artifact/YRSj9U7ssHn4Z8fzejXXFK;
  - concept canvas https://claude.ai/artifact/68CMKQfWyFoxh7JZfiqtew;
  - research sheet https://claude.ai/artifact/35oMMnpZuX95xz9Uq4X15m.
- **Domain:** orarito.com registered Feb 2026 by an unknown owner; never hard-code a domain.

### 15.5 More OPEN questions (now merged into §12 as items 14–20)
14. Which missing photos (§15.3) to generate: count and credits.
15. Start the free fine-line illustrations?
16. Product-photo brief and media-kit email to brands?
17. Time-of-day hero and marbled sage texture?
18. Kuwait legal items (list in §10 and §15.4).
19. Her dental-brand palette conflict (§6).
20. The kasra in her promise line (§2).
