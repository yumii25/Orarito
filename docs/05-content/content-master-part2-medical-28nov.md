# Content master · Part 2 · Every piece of medical content already in the project (28 Nov 2026)

**Inventory only. No new medical facts, no new sources.** Everything below is copied (shortened) from the files named, with file:line so it can be checked. Where something was unclear: [UNSURE].
For the team that builds content. Nothing here is approved for publication unless the status says APPROVED.

## How to read this file
- **Status**
  - **APPROVED** = the founder approved the wording (in practice: the Home English script, approved 27 Nov, `docs/05-content/voice-reverse-engineering-and-english-script-27nov.md` Part 3). Approval was of the copy; no file records a separate clinical sign-off of these lines [UNSURE].
  - **DRAFT** = written by `orarito-evidence-writer` from opened sources, waiting her clinical review. All files in `docs/content/medical/` are DRAFT.
  - **OLD** = text already on the site (`src/content/*.ts`, some `src/app/...` pages), written before the evidence rule of 27 Nov, never reviewed. Many lines carry [CITATION NEEDED] / [DENTIST TO CONFIRM].
  - **MISSING** = topic agreed in structure, no medical content anywhere.
- **Evidence levels** as recorded: Established · Moderate · Still being studied (+ "not settled").
- **Source tags** as recorded in the drafts: **O** = opened and read (27 Nov) · **F** = fetched by tool 28 Nov (spot-check wording) · **P** = read 27 Nov, not re-opened · **[VERIFY]** = not opened.
- **Short file names used below**
  - GUM = `docs/content/medical/gum-early-signs-draft-27nov.md`
  - FIRST = `docs/content/medical/mouth-first-signs-check-27nov.md`
  - AGE = `docs/content/medical/gum-health-ageing-check-27nov.md`
  - GLP = `docs/content/medical/glp1-mouth-evidence-27nov.md`
  - ANG = `docs/content/medical/new-angles-scout-27nov.md`
  - CHIPS = `docs/content/medical/sensation-map-7-chips-draft-28nov.md`
  - SCRIPT = `docs/05-content/voice-reverse-engineering-and-english-script-27nov.md`
  - BS = `BRAND-SOURCE.md` · BRIEF = `docs/01-website-build-prompt.md` · MAP2 = `docs/stage-04-site-map-v2-audit.md`
- Rules that travel with every line (BS §0 item 14, §2, §15.2; REFERENCES-SYNTHESIS:24): association language ("linked to", never "causes"); a source on every medical link; fear/concern messages allowed; footer "Educational content, not a substitute for a dental examination"; unreviewed pages carry "Prototype · content under medical review" (BS:27); banned: "oral hygiene adds about ten years to your life" (BRIEF:393), «طول العمر», "adds years to your life" (BS:114).

---

## 1. Topic index by Orarito tab

| Tab | Topic | Best existing content | Status |
|---|---|---|---|
| **Home** | Approved medical lines (jolt, longevity, Alzheimer's, mouth speaks first) | SCRIPT:68, 87, 88, 92–93 | APPROVED |
| Home | Sensation map, 7 chips (result text) | CHIPS | DRAFT |
| **Ritual** | Brush the gum line | steps.ts:20–57; GUM Part 2 | OLD + DRAFT support |
| Ritual | Between the teeth (The Space Between) | steps.ts:59–106; GUM:114, ANG angle F | OLD + DRAFT support |
| Ritual | Tongue cleaning | steps.ts:108–144; ANG angle 4; CHIPS chip 4 | OLD + DRAFT support |
| Ritual | Spit, don't rinse | steps.ts:146–173; GUM:171; CHIPS chip 7 | OLD + DRAFT support |
| Ritual | Replace your brush head | steps.ts:175–211 | OLD (no source anywhere) |
| Ritual | 21-Day Ritual: days, self-check, timeline, Day 14 alert, safety screen | challenge.ts:16–50; Ritual.tsx:102, 143–146 | OLD |
| Ritual | Smile Profile quiz logic | quiz.ts:21–42 | OLD |
| Ritual | Orthodontic track | none | MISSING |
| **Oral Lab · signs** | Bleeding gums / early signs of gum inflammation | GUM Parts 0–2; articles.ts:85–108 | DRAFT (+ OLD article) |
| Oral Lab · signs | Red, swollen gums; acute ulcerative gum condition | GUM:68–73 | DRAFT |
| Oral Lab · signs | Bad breath | GUM:75–79; CHIPS chip 6; ANG angle 4 | DRAFT |
| Oral Lab · signs | "Not fresh" feeling | CHIPS chip 4 | DRAFT (weakest) |
| Oral Lab · signs | Dry mouth | CHIPS chip 2; ANG angle 8; FIRST table | DRAFT |
| Oral Lab · signs | Metallic taste | CHIPS chip 3; ANG angle 9; GUM Q4 | DRAFT |
| Oral Lab · signs | Sensitive teeth | CHIPS chip 5; articles.ts:163–180 (placeholder) | DRAFT (+ OLD placeholder) |
| Oral Lab · signs | Gum recession / teeth look longer | GUM:81–85, Q5 | DRAFT |
| Oral Lab · signs | Loose teeth, drifting, new gaps | GUM:87–90 | DRAFT |
| Oral Lab · signs | Sore/red tongue, mouth ulcers, cracks at corners | FIRST Part 1; ANG angle 10 | DRAFT |
| Oral Lab · signs | Stains | articles.ts:163–180 (placeholder); GUM Q6 (braces stains) | OLD placeholder / DRAFT |
| Oral Lab · signs | "No bleeding" in smokers / shisha / vaping | GUM former Q6; ANG angle 1 | DRAFT |
| Oral Lab · signs | Emergency signs (face swelling, fever, swallowing) | GUM:108 | DRAFT |
| **Oral Lab · mouth & body** | Gums and diabetes | GUM:198–203; FIRST:68, 160; articles.ts:57–83 | DRAFT (+ OLD article) |
| Oral Lab · mouth & body | Gums and heart | GUM:205–210 | DRAFT |
| Oral Lab · mouth & body | Gums, tooth loss and dementia / Alzheimer's | GUM:212–219; ANG angle 12; SCRIPT:88 | DRAFT + APPROVED Home line |
| Oral Lab · mouth & body | Sleep apnoea, mouth breathing, mouth taping | GUM:222; ANG angles 3, 13 | DRAFT |
| Oral Lab · mouth & body | "The mouth can show it first" (B12/folate, iron, diabetes, IBD, coeliac, Sjögren's, medicines) | FIRST Parts 1, 4 | DRAFT |
| Oral Lab · mouth & body | PCOS | ANG angle 6 | DRAFT |
| Oral Lab · mouth & body | Vitamin D | ANG angle 11 | DRAFT |
| Oral Lab · mouth & body | Gum health and healthy ageing | AGE; articles.ts:136–162 | DRAFT check (line APPROVED) + OLD article |
| Oral Lab · mouth & body | COPD, COVID-19 | GUM:222 | DRAFT ([VERIFY] source) |
| Oral Lab · mouth & body | Cancer treatment, autoimmune, thyroid, bone medicines | proposals/founder-ideas-26nov-heritage-and-systemic.md:13–19 | MISSING (idea list only) |
| Oral Lab · mouth & body | Mouth bacteria and cancer (Doctor Saliva link she wants) | BS:49 | MISSING |
| **Oral Lab · life moments** | GLP-1 / weight-loss injections | GLP (full file); articles.ts:29–56; ANG angle 7 | DRAFT (+ OLD article) |
| Oral Lab · life moments | Pregnancy | GUM idea A; FIRST Part 2; ANG angle 15 | DRAFT |
| Oral Lab · life moments | Preparing for pregnancy / fertility | ANG angle 15 | DRAFT (guide approved in scope, MAP2:91) |
| Oral Lab · life moments | Menstrual cycle, the pill | FIRST:119–120; ANG angle 5 | DRAFT |
| Oral Lab · life moments | Braces and aligners | GUM Q6; braces/page.tsx:11–15, 47, 75–76 | DRAFT + OLD hub |
| Oral Lab · life moments | Ageing / keep your teeth | AGE; ANG angle 12; articles.ts:136–162 | DRAFT + OLD |
| Oral Lab · life moments | Menopause (LATER) | FIRST:121 (context only) | MISSING by decision (BS:38) |
| Oral Lab · life moments | Ramadan / fasting (LATER) | ANG angle 14; CHIPS idea 5 | DRAFT |
| Oral Lab · life moments | Coffee, meeting, bed (moments) | CHIPS chip 4 note (coffee [VERIFY]); ANG angle 3 (bed) | MISSING (coffee) / DRAFT (bed) |
| Oral Lab · life moments | Mother and daughter (braces) | none | MISSING (approved in scope, MAP2:91) |
| **Oral Lab · microbiome** | Balance, not sterilisation; mouthwash and nitrate bacteria | ANG angle 2; articles.ts:109–135 | DRAFT + OLD |
| Oral Lab · microbiome | Oral probiotics | articles.ts:124, 127 | OLD ([CITATION NEEDED]) |
| **Boutique** | Mouthwash guide (daily / chlorhexidine / sensitivity / dry mouth / HA) | guide/mouthwash/page.tsx:11–22; MouthwashHelper.tsx:15–19; guide.ts:156–161; GUM:143 | OLD (+ DRAFT chlorhexidine facts) |
| Boutique | Hyaluronic acid explainer | guide/hyaluronic-acid/page.tsx:11–30; guide.ts:167 | OLD |
| Boutique | Ingredients: fluoride, nano-HA, HA, xylitol, CPC | guide.ts:165–169 | OLD (all [CITATION NEEDED]) |
| Boutique | Fluoride strengths (adult, high-risk prescription) | GUM:171, 173 | DRAFT |
| Boutique | Powered vs manual brush | GUM:115; guide.ts:142–148 | DRAFT + OLD |
| Boutique | Interdental tools; floss vs interdental vs water flosser | GUM:114, Q6; guide.ts:149–155 | DRAFT + OLD |
| Boutique | Tongue cleaners | ANG angle 4; guide.ts:15 | DRAFT + OLD |
| Boutique | Desensitising toothpaste | CHIPS:164 | DRAFT (left off card) |
| Boutique | Categories (12) "does / who / cannot replace" | guide.ts:9–20 | OLD |
| Boutique | Products (Kuwait sample) | guide.ts:37–123; CSV | OLD (product facts, not medical) |
| Boutique | Tool hygiene | guide.ts:20 | MISSING |
| Boutique | Oils, herbs, miswak, heritage "fact or trend?" | founder-ideas…:4–11 | MISSING (idea list only) |
| Boutique | Whitening (neutral explainer) | CSV row 99 note only | MISSING |
| **Whisper It** | 6 written Q&As (GUM Part 3) + former shisha Q | GUM:120–190 | DRAFT |

---

## 2. Topic by topic

### HOME · approved medical lines (APPROVED, SCRIPT Part 3)
| Line (approved) | Evidence as recorded | Source as recorded | file:line |
|---|---|---|---|
| "Pink in the sink is common. It isn't *normal.*" / "Bleeding gums are often the first sign of gum inflammation, long before any pain. Tonight, brush the gum line gently, then clean between your teeth." | Established (GUM:49–53: bleeding = inflammation; early disease often painless) | NHS Gum disease; DBOH ch.5; ADA (GUM [1][2][9]) | SCRIPT:67–68; page.tsx:129 |
| "Gum health is linked to how well we age." | Moderate, association only. Do not strengthen to "determines / protects / slows ageing / adds years". Tighter option: "Healthy gums and keeping your own teeth are linked to healthier ageing." | 4 reviews + WHO + EFP (AGE:19–30) | SCRIPT:87; AGE:6–16 |
| "Large studies have also linked gum disease and tooth loss with memory decline and dementia, including Alzheimer's. A link is not proof." | Source line on page: "2025 umbrella meta-analysis, Clin Exp Dent Res, PMC12606017; association only" (OR 1.65 periodontitis, 1.51 tooth loss; low to moderate GRADE, AGE:21–22). **See open question V-1** (GUM rates the Alzheimer's evidence "Still being studied", very low certainty) | AGE [2]; GUM [23][39] | SCRIPT:88; page.tsx:269–272 |
| "Sometimes the mouth is the first place a *change* shows." / "A sore tongue, a dry mouth or bleeding gums can be linked to something happening elsewhere in the body. A sign in the mouth is a reason to check, not a diagnosis." | Safe wording from FIRST:96, 105 | FIRST Part 1 | SCRIPT:92–93; page.tsx:297 |
| Contrast table goal "a smile that stays healthy for years"; "Guided by a dentist who cares how your smile ages" | brand lines, no medical source attached [UNSURE whether they need one] | — | SCRIPT:78, 111 |

### HOME · sensation map, 7 chips (DRAFT, CHIPS)
Each card = may mean · tonight · when to see. Chip labels APPROVED (SCRIPT:64); card text DRAFT.
| Chip | Key facts (short) | Level | Sources | file:line |
|---|---|---|---|---|
| Bleeding when I brush | Plaque-inflamed gum; gingivitis usually painless, reversible with daily cleaning; pregnancy raises response. Tonight: gentle 2 min, do not skip the spot. Urgent if very sore/swollen, loose tooth, ulcer, red patch, lump | Established | NHS Gum disease; DBOH ch.5, ch.8; SDCEP 2024 | CHIPS:43–63 |
| Dry mouth | Not drinking enough, a medicine, mouth breathing at night, anxiety; dry mouth raises decay. Tonight: cold water by bed. Doctor (GP, not dentist) if dry after a few weeks, with dry eyes / peeing a lot, or medicine suspected; never stop the medicine | Established | NHS Dry mouth; ADA Xerostomia | CHIPS:67–88 |
| A metallic taste | Gum disease; some medicines, cold/sinus, indigestion, pregnancy (usually temporary). Dentist if gums bleed; doctor if it does not go away / no obvious cause | Established (guidance) | NHS Metallic taste; NHS Gum disease | CHIPS:92–113 |
| Not fresh | Overnight saliva stagnation, tongue coating, mouth breathing, low intake; a feeling, not proof others notice. Tonight: clean tongue once. Weakest card | Moderate (explanation) · Still being studied (tongue cleaning) | NHS Bad breath; Kapoor 2016 review; Popa 2025 (92 students); Cochrane 2019; NHS Dry mouth | CHIPS:117–140 |
| Sensitive teeth | Exposed dentine (worn enamel, receded gum); decay, crack, worn filling feel the same. Tonight: soft brush, fluoride, spit don't rinse | Established · Moderate (sensitivity toothpastes, 58% industry-funded) | ADA Sensitive teeth; NHS Tooth decay; DBOH ch.7, ch.2; Martins 2022 | CHIPS:144–166 |
| Bad breath | Usually from the mouth (between teeth, gum edge, tongue); gum disease, decay, dry mouth, smoking; also tonsillitis, reflux. Tonight: clean between teeth before brushing. Dentist if not gone after a few weeks, sooner with bleeding/sore gums, toothache, loose tooth. Do NOT publish "80–85%" | Established · Moderate ("usually") | NHS Bad breath; DBOH ch.2; Kapoor 2016; Cochrane 2019; ADA Bad breath | CHIPS:170–193 |
| Feels fresh | Good sign, not a full check (early gum disease painless). Tonight: brush last thing, fluoride, spit don't rinse. Keep check-ups; book if bleeding | Established (habits) · inference (first sentence) | DBOH ch.2, ch.5; NHS Bad breath; NHS Gum disease | CHIPS:199–219 |

### RITUAL (OLD unless noted)
| Topic | Key facts as written | Level / source | Status | file:line |
|---|---|---|---|---|
| Brush the gum line | Plaque collects where tooth meets gum; 2 gentle minutes; manual: soft brush ~45°, small movements, 2 min; electric: ~30 s per quarter. Dentist note: bleeding beyond two weeks → visit [DENTIST TO CONFIRM] | no source. Conflicts: GUM:319 says DBOH shows no technique better and "angled" was removed; GUM:103 "two weeks" is [VERIFY] | OLD | steps.ts:20–57 |
| Between the teeth | Brush cannot reach; floss ~40 cm, C-shape; interdental brush sized; water flosser ~90°, lowest pressure | no source. DRAFT support: interdental = recommended by UK guidance, Cochrane 2019 low/very low certainty (GUM:114) | OLD | steps.ts:59–106 |
| Tongue | Coating affects freshness; scraper back→front; "coloured, sore or patchy >2 weeks → check" [DENTIST TO CONFIRM] | no source. DRAFT: NHS "gently once a day"; Cochrane very uncertain; do not claim "safe" (ANG:76–81); NHS ulcer limit is 3 weeks (ANG:173) | OLD | steps.ts:108–144 |
| Spit, don't rinse | Leave fluoride on overnight; mouthwash at another time | DRAFT support: DBOH ch.2 strong recommendation, 1,350–1,500 ppm (CHIPS:214; GUM:171) | OLD (supported) | steps.ts:146–173 |
| Replace brush head | Every 3–4 months; splayed bristles clean less; replace after illness; splay in weeks = brushing too hard | **no source in any file** | OLD | steps.ts:175–211 |
| 21-Day Ritual | Days 1–21 (incl. "after coffee", "trends", "dry mouth and water"); self-check bleed/tongue/breath/clean; timeline "around day 7/14/21 some people notice…, results vary" | no source | OLD | challenge.ts:16–50 |
| Safety screen + Day 14 alert | "pain, swelling or heavy bleeding: see a dentist first"; "This needs a check-up with a dentist" if bleeding most days | rule from BS:489 | OLD | Ritual.tsx:102, 143–146 |
| Quiz | bleed often → "Calm your gums"; braces → plaque around brackets; "Brushing before bed is the step that matters most" | no source (DRAFT support for night brushing: DBOH ch.2 "last thing at night", CHIPS:214) | OLD | quiz.ts:21–42 |

### ORAL LAB · signs and symptoms (DRAFT unless noted)
**Bleeding gums / early signs** (GUM Parts 0–2)
- Bleeding on brushing = gum inflammation (gingivitis), usually plaque; often painless; reversible with daily plaque removal; not everyone progresses; periodontitis damage irreversible but can be stabilised. Established. NHS Gum disease [1], DBOH ch.5 [2], SDCEP 2024 [3], ADA [9]. GUM:32–55, 61–66.
- Prevalence: some irreversible periodontitis in almost half of UK adults (DBOH 2025); severe ~10% worldwide; WHO >1 billion severe cases; GBD 2021: cases up 91.5% since 1990 [29]; Saudi pooled 46.2% (95% CI 40.5–51.8, high heterogeneity) [30]; **no Kuwait figure**. GUM:63–64.
- Pregnancy and puberty raise the response to plaque; some medicines enlarge gums or dry the mouth. GUM:65.
- Self-check limit: gum disease can show none of these; only a dentist measuring can say "fine". GUM:92–93.
- Sign table "tonight / when / what a dentist may do" incl. urgency mapping (today · within a week · next check-up = the writer's mapping, needs her yes). GUM:97–110.
- NHS urgent list (exact): very sore and swollen gums · teeth loose or falling out · ulcers or red patches · a lump in mouth or lip; ulcer >3 weeks → GP/dentist. GUM:110.
- Evidence for tonight steps: daily plaque removal Established; interdental Moderate at best (Cochrane 2019, 35 trials, 3,929 adults, low/very low); powered vs manual: gingivitis 6% lower at 1–3 months, 11% beyond 3 months, moderate (Cochrane 2014) + 2021 NMA small plaque advantage; tongue cleaning Still being studied (2 trials, 46 people). GUM:112–116.
- OLD article "My gums bleed when I brush. Should I stop?": "Usually not…"; "Track it: is it less after two weeks?"; see dentist if bleeding continues after two weeks; sources [CITATION NEEDED]. articles.ts:85–108.

**Red, swollen gums; necrotising gingivitis**: same inflammation; ulcers at gum margin, grey film, characteristic smell, pain = acute condition needing prompt care; treatment cleaning, pain relief, mouthwash, antibiotics only if spreading/unwell. Established. NHS [1], ADA [9], SDCEP acute [6]. GUM:68–73, 104.

**Bad breath**: gum disease one cause; also strong foods, fasting/crash dieting, dry mouth, tonsillitis, reflux, smoking. Cochrane 2019 (44 trials, 1,809 people): no intervention shown better; low/very low. Back of tongue most common source = Moderate (Cochrane). GUM:75–79, 105; ANG:72–85; CHIPS chip 6.

**Recession / teeth look longer**: sign of gum disease OR brushing force/technique, bite, anatomy; cold sensitivity; 2026 review in students 29.4–82.6% (9 studies, 1,619 people, very mixed). Established (sign) · Moderate (brushing force, anatomy). GUM:81–85, 155–162. JADA page [VERIFY].

**Loose teeth / drifting / new gaps**: not early signs; advanced disease with bone loss; BSP ~10% severe. Established. Today (urgent). GUM:87–90, 107.

**Sore/red tongue, ulcers, cracks** (FIRST Part 1; ANG angle 10)
- B12/folate: sore or red tongue, sometimes ulcers (NHS); NICE NG239: do not rule out B12 deficiency on absence of anaemia or macrocytosis; "indeterminate" results exist. Established (guideline). FIRST:65; ANG:164.
- Iron deficiency: sore tongue, food tastes strange, sores at mouth corners (NHS, less common). Sign Established; "before anaemia" Still being studied. FIRST:66; ANG:165.
- Atrophic glossitis: 68.22% B12 deficient in 236 patients (China case-control). Moderate. FIRST:67.
- Ulcer >3 weeks or different from usual → within a week. FIRST:74, 192.

**Dry mouth** (CHIPS chip 2; ANG angle 8; FIRST:72)
- Medicines most frequent cause of low saliva (ADA); Wolff 2017: 56 substances higher + 50 moderate evidence; tricyclics worst, SSRIs less (Teoh 2023, 18 trials, 605 people, old trials); isotretinoin [VERIFY]. Established (medicines) · Still being studied (isotretinoin). ANG:131–145.
- Never stop a prescribed medicine yourself (NHS). FIRST:183.
- Feeling dry ≠ measured low flow (ADA). CHIPS:88.

**Metallic taste**: NHS causes: gum disease; medicines (metronidazole, zopiclone); cancer treatment; colds/sinus; indigestion; pregnancy; GP if it does not go away / no obvious cause; no time limit given. Established (guidance). ANG:147–158; GUM Q4 146–153; CHIPS chip 3.

**Sensitive teeth**: see CHIPS chip 5. Prevalence figures disagree (11.5%, 32%, 33.5%), none given. CHIPS:230. OLD placeholder article "Why do my teeth feel sensitive?" = [PLACEHOLDER: dentist to write]. articles.ts:163–180.

**Stains**: OLD placeholder "Where do stains come from?" (articles.ts:163–180). DRAFT material only for braces (GUM Q6): coffee, tea, red wine, smoking stain (NHS whitening); chromogenic black stain prevalence 3.1–18.5% (Kumar 2025). GUM:168, 301.

**Smokers / shisha / vaping**: smoking suppresses bleeding (SDCEP 2024, quote); smokers deeper pockets, lower bleeding (2025 review, 13 studies); shisha comparable to cigarettes (2026 review, 31 studies, 3,106 people, qualitative); vaping reviews conflict. Established (cigarettes) · Still being studied (shisha, vape). GUM:183–190; ANG:21–38.

**Emergency**: NHS dental abscess wording (hard to breathe/speak/swallow, eye swollen, lots of swelling, mouth hard to open → emergency; swollen face/jaw or high temperature with pain → urgent dental). GUM:108. Leukaemia gum sign deliberately left out of patient content (single case report, would read as fear). FIRST:76.

### ORAL LAB · mouth and body (DRAFT unless noted)
| Topic | Key facts | Level | Sources | file:line |
|---|---|---|---|---|
| Diabetes | Two-way association; increased risk assumed in anyone with diabetes (SDCEP 2024); gum treatment in people with BOTH lowers HbA1c ~0.43 points at 3–4 months (Cochrane 2022, 30 trials, 2,443) and 0.30 at 6 months; NOT shown to prevent diabetes; dental screening finds undiagnosed dysglycaemia ("before a diagnosis", never "normal blood tests"); 2021 umbrella: causal links "not confirmed" | Moderate (only body link with trial support) | SDCEP [18], DBOH [2], Cochrane [20]; IDF/EFP 2018 [19] [VERIFY]; FIRST [15][16] | GUM:198–203; FIRST:68, 160, 163 |
| Diabetes (OLD article) | "Yes. Research links gum disease and diabetes in both directions"; treatment "modest improvements… in some studies"; [CITATION NEEDED] ×3 | — | — | articles.ts:57–83 |
| Heart | EFP/World Heart Federation 2020: independent association with severe periodontitis; Cochrane 2022: 2 trials, no reliable conclusion on prevention; 2026 synthesis of 19 reviews: negligible to small association, causality unconfirmed; PLOS ONE 2023: all-cause mortality RR 1.31, MACE RR 1.24 (39 cohorts) | Association Established but small; cause Still being studied | [21][22][38]; AGE [4] | GUM:205–210; AGE:25–26 |
| Dementia / Alzheimer's | 2022 meta (47 studies): cognitive decline OR 1.23, dementia HR 1.21, low quality, partly reverse causation; 2024 Mendelian randomisation: no causal link either way; 2026 umbrella (14 reviews): ~1.5× risk, certainty very low; 2025 umbrella (20 meta-analyses): periodontitis OR 1.65, tooth loss OR 1.51, low–moderate; tooth loss dose-response RR 1.48 / 1.28 (Qi 2021), with dentures RR 1.00 vs without 1.55; Li 2023 (18 cohorts) dementia RR 1.15. Defensible line: "linked to, in studies that cannot yet tell which comes first". Never "dentures prevent dementia" | Still being studied (GUM) · Moderate (tooth loss, ANG) | [23][24][39]; AGE [2]; Qi 2021, Li 2023 | GUM:212–219; ANG:189–200; AGE:21–22 |
| Healthy ageing | Number of natural teeth linked to healthy-ageing trajectories (4 longitudinal studies); ≥21 teeth lower frailty OR 0.236, daily brushing OR 0.562; tooth loss = end point of caries + severe gum disease (WHO). Not shown: treating gums improves ageing | Moderate | AGE [1]–[6] | AGE:6–31 |
| Ageing (OLD article) | Japanese cohort ~11,080 65+ and Aging journal ~5,611 night-brushing, both [VERIFY ORIGINAL PAPER]; "brushing adds ten years" has no reliable source | — | BRIEF:389–394 | articles.ts:136–162 |
| Sleep apnoea | 2026 umbrella (7 meta-analyses, >225,000): OR 1.96, low certainty; Portelli 2024 OR 2.46; Khodadadi 2022 OR 2.17 | Moderate (association) | [40]; ANG angle 13 | GUM:222; ANG:202–215 |
| Mouth breathing / taping | Mouth breathing at night causes dry mouth (NHS, Established); taping: 10 studies, 213 patients, risk of harm if nose blocked (Rhee 2025); 2026 meta: only 2 studies | Still being studied | ANG angle 3 | ANG:57–70 |
| COPD, COVID-19 | Reported in EFP/WONCA 2023 consensus | Still being studied | [25] [VERIFY] | GUM:222 |
| Mouth shows it first | Supported for a specific list; "even when ALL tests are normal" NOT supported; narrow true versions: B12 not ruled out by normal blood count (NICE); dry mouth from medicines; pregnancy gingivitis; Sjögren's can be seronegative (one cohort); IBD oral signs sometimes first (12.7–21%, mostly children, do not publish); coeliac ulcers RR 2.45, enamel defects RR 2.49, dry mouth RR 5.99 (2026 meta, 22 studies). Avoid: "the mouth never lies", "your blood tests can miss it" | Moderate overall | FIRST [1]–[30] | FIRST:24–105 |
| "Start early, avoid problems" | Supported for the mouth only ("lowers the chance of many problems in the mouth later"); NOT for body diseases; longevity as a health claim [VERIFY] | Established (mouth) | WHO [29], DBOH [5] | FIRST:146–172 |
| PCOS | PCOS women +28% periodontitis risk, periodontitis +46% PCOS (12 case-control); Bitonti 2025 (9 studies) same direction; no evidence gum care improves PCOS | Moderate (association) | ANG angle 6 | ANG:102–113 |
| Vitamin D | Lower vitamin D in periodontitis (16 studies, 2020; 2023 update "controversial"); supplements helped only deficient patients alongside treatment (4 trials, 2026). Never "take vitamin D for your gums" | Moderate · Still being studied (supplements) | ANG angle 11 | ANG:175–187 |
| Founder belief lines | "Oral health is the gate to your longevity and immunity" · "periodontal disease is silent disease" (her verbatim) | **immunity link: no evidence check in any file** [UNSURE] | — | BS:106–110 |

### ORAL LAB · life moments (DRAFT unless noted)
**GLP-1 / weight-loss injections** (GLP, whole file; supersedes ANG angle 7 "not ready")
- Taste change: documented (6% metallic in 32 patients on oral semaglutide, persisted 26 weeks; 0.5–0.6% self-raised in 2,549; FAERS dysgeusia ROR 1.72, taste disorder 2.55, parosmia 2.39; listed in SmPCs per 2026 analysis [VERIFY against SmPCs]). Moderate. GLP:36–78.
- Dry mouth: 3-woman case series with measured low saliva (one stayed on drug and recovered); one RCT 0–5%; FAERS signal; listed in liraglutide SmPC only [VERIFY]; no controlled human saliva study. Still being studied. GLP:82–123.
- Breath: 1 case + 0.4% in 2,549; burping strongest GI signal; reflux more frequent (226,485 cohort [VERIFY]). Still being studied. GLP:127–152.
- Teeth/erosion: no study shows damage; caries in placebo too; mechanism only. Still being studied. GLP:156–179.
- Other: numbness, smell change, throat signals; thrush limited; gums possibly helped (animal data); allergic swelling = emergency. GLP:183–194.
- Can / cannot say lists; never advise stopping the medicine (NHS wording). GLP:198–213, 32.
- OLD article "On a weight-loss injection, and your mouth feels dry?": two [CITATION NEEDED] fillable with Mawardi 2023, Shu 2022, Muknickas 2026 (GLP:215). articles.ts:29–56.

**Pregnancy**: hormones exaggerate response to plaque (ADA, EFP; Established); gum treatment safe, preferably 2nd trimester (EFP 2020); preterm birth: Cochrane 2017 (15 trials) RR 0.87 not clear, low birth weight 9.7% vs 12.6% low quality; 2025 meta crude OR 2.38 (weakened when adjusted); 2024 umbrella says treatment reduces both → "not settled"; ACOG: no evidence of causal relationship; no NHS pregnancy-gums page; "many women" has no number; morning-sickness advice dropped (no source). GUM:233; FIRST:118, 134, 164; ANG:231–249.

**Preparing for pregnancy / fertility**: infertility associated with more periodontal disease (4,871 patients, 2024 review); 2026 scoping review "plausible, though unconfirmed". Still being studied. ANG:231–249.

**Menstrual cycle and the pill**: cycle: no 2021–2026 review, ADA says most women notice no change; pill: 2021 meta inconclusive, very low certainty; 2024 review: dry socket and Candida; ADA says modern pill doses too low. Still being studied. FIRST:119–120, 140; ANG:87–100.

**Braces and aligners**
- DRAFT (GUM Q6, her own question 27 Nov): braces trap plaque → white spot lesions (12–55% at debond, 2023 review; 45.8% new lesions, 2015); fixed > aligners for plaque (2023, moderate); stain vs chalky white vs decay cannot be told in a mirror; tonight: fluoride 1,350–1,500 ppm, spit don't rinse, interdental brush under wire, brush after meals (NHS braces); orthodontist may add 2,800/5,000 ppm paste, varnish (RR 0.64, very low certainty; ranked top in 2026 NMA of 70 trials), fluoride rinse from age 8. GUM:164–176.
- OLD hub: 5 problem cards (gum inflammation, white spots, food/bad breath, ulcers, aligner plaque/dry mouth); "contact orthodontist if it doesn't settle in a week or two [DENTIST TO CONFIRM]"; whitening [DENTIST TO WRITE]; broken bracket → wax + call. braces/page.tsx:11–15, 47, 75–76. Brief structure: BRIEF:350–375.

**Ramadan / fasting (LATER)**: saliva flow −10% in fasting (6 studies, high bias, 2022); fasting is an NHS cause of bad breath; no religious rulings. Still being studied. ANG:217–229; CHIPS:243.

**Menopause (LATER, BS:38)**: context only: NHS lists sensitive teeth, painful gums; 2025 scoping review (30 studies) dry mouth and altered taste most common, also tied to age and medicines. Moderate. FIRST:121.

### ORAL LAB · microbiome
- DRAFT (ANG angle 2): nitrate raised Neisseria (67% of studies) and Rothia (58%), lowered Prevotella (33%) (12 studies, 2024); chlorhexidine disturbs mouth bacteria; blood-pressure effect of chlorhexidine insignificant or very small (2026 meta, 5 studies, systolic +1.56 mmHg, CI −0.67 to 3.80). Moderate (bacteria) · not supported (BP). Not a reason to stop a dentist-advised rinse. ANG:40–55.
- OLD article "Should my mouth be germ-free?": balance not sterilisation; undisturbed plaque shifts to disease bacteria (Established, no source); probiotics Still being studied [CITATION NEEDED]. articles.ts:109–135.
- Library candidate: ~286 Saudi dentists, 52.6% lacked microbiome training [VERIFY]. BRIEF:391–392; BS:513.

### BOUTIQUE · ingredients, products, categories (OLD unless noted)
| Item | As written | Level | Status / gaps | file:line |
|---|---|---|---|---|
| Fluoride | strengthens enamel, prevents decay; right strength for age | established | [CITATION NEEDED]; DRAFT support DBOH ch.2/ch.9 strengths (GUM:171, 173) | guide.ts:165 |
| Nano-hydroxyapatite | similar to enamel; studied for remineralisation, sensitivity; fluoride-free option after dentist | moderate | [CITATION NEEDED]; notIdeal [DENTIST TO WRITE] | guide.ts:166 |
| Hyaluronic acid | comfort/hydration of soft tissue | studied | [CITATION NEEDED]; HA page: "some studies suggest benefits… [CITATION NEEDED]"; "not settled: whether daily use prevents gum disease"; Gengigel listing "clinically proven to heal" = avoid (BS:576) | guide.ts:167; hyaluronic-acid/page.tsx:11–30 |
| Xylitol | decay bacteria cannot use it; sugar-free gum; stomach upset; toxic to dogs | moderate | [CITATION NEEDED] | guide.ts:168 |
| CPC | antibacterial in daily rinses; may stain [VERIFY] | moderate | [CITATION NEEDED] | guide.ts:169 |
| Chlorhexidine | DRAFT: Cochrane 2017 (51 trials, 5,345): large plaque, moderate gingivitis reduction in mild gingivitis, not clinically important; staining ≥4 weeks, tartar, taste change; sold OTC in most countries; OLD: limited period on dentist advice; exact strength/duration [DENTIST TO WRITE] | Still being studied (breath) | GUM:143; guide.ts:156–161; mouthwash/page.tsx:12; BS:502, 519 |
| Mouthwash types | daily (fluoride, CPC, essential oils) never substitute; sensitivity = potassium nitrate/fluoride; dry mouth alcohol-free; "A mouthwash rinses; it doesn't remove plaque" | no source | OLD | mouthwash/page.tsx:11–22; MouthwashHelper.tsx:15–19 |
| Desensitising toothpaste | ADA lists it; scoping review: some actives effective (from unopened NMA) | Moderate | DRAFT, not on card | CHIPS:164 |
| Powered vs manual | see GUM:115; OLD table "Technique matters more than the tool. [DENTIST NOTE]" | Moderate | | guide.ts:142–148 |
| Floss vs interdental vs water | "The best one is the one you'll use every day" | no source | OLD | guide.ts:149–155 |
| Categories (12) | does / who / cannot replace (e.g. dry-mouth products cannot replace "finding the cause with your doctor") | — | OLD; tool hygiene = placeholder | guide.ts:9–20 |
| Marvis Sensitive Gums | fluoride ppm [VERIFY] 1000–1450; no potassium nitrate → for gums, not tooth sensitivity [VERIFY] | — | product data | guide.ts:41–51; BS:329 |
| Dyson CameraJet | "about six years of development" unsourced (BS:479) | — | not sold in Kuwait | BRIEF:295; guide.ts:78–80 |

**Kuwait market CSV (products only, summary)** — `docs/kuwait-market-research-2026-11-25.csv`, 98 rows, all checked 25 Nov from listings ("confirm on page"). Categories: electric brushes 14, toothpaste 10 + nano-HA 4 + dry-mouth 1, water flossers 9 (+tips 1), manual brushes 8, floss 6 (+picks 1), ortho/special brushes 5, interdental 5, tongue cleaners 5, daily mouthwash 5, ortho wax 5, replacement heads 4, chlorhexidine 3, dry-mouth (Biotene) 3, aligner/retainer care 3, HA rinse 1 + HA gel 1, gum-care, ortho and whitening mouthwash 1 each, whitening strips 1. Main brands: Oral-B 16, Curaprox 10, TePe 8, Waterpik 8, Sonicare 7, Sensodyne 7. FLAG rows (price looks wrong): Blink Sonicare 9.900, Tilga Waterpik 12.000, Cosmetis CHX 2.550, Polident 1.570. Notes with medical relevance: chlorhexidine 0.2% sold OTC (row 77); Gengigel listing makes healing claims (row 75); nano-HA and Biotene only via import marketplaces; whitening = "neutral explainer only" (row 99). No ratings recorded yet (BS:327, 523).

### WHISPER IT · questions already written (DRAFT, GUM Part 3)
| Q | Short answer (as written) | Level | file:line |
|---|---|---|---|
| Q1 Bleeding: leave that spot alone? | No: clean it more gently, not less | Established | GUM:122–128 |
| Q2 Brush twice, breath still smells? | Smell comes from between teeth, under gum, back of tongue, or not the mouth | Established · Still being studied (remedy) | GUM:130–136 |
| Q3 Does mouthwash fix bad breath? | Nobody has shown it fixes the cause; cleaning first | Still being studied | GUM:138–144 |
| Q4 Morning metal/blood taste: my gums? | Can be; also medicines, cancer treatment, colds, indigestion, pregnancy | Established (guidance) | GUM:146–153 |
| Q5 Teeth look longer: ageing or gums? | Teeth do not grow; the gum moved (disease or hard brushing) | Established | GUM:155–162 |
| Q6 Braces: black marks and stains (her question) | Not careless; braces add plaque edges; most marks surface stain, some early decay | Established · Moderate–low · Still being studied | GUM:164–176 |
| Former Q6 Shisha/vape, no bleeding = healthy? | Not necessarily; smoking can mask bleeding | Established (cigarettes) · Still being studied | GUM:183–190 |
| Not written | "Can I pass gum disease by kissing?" — no trusted source | — | GUM:178 |
Other ready-made question hooks: GLP story hooks (GLP:221–223); FIRST idea "Your blood count was normal. Your tongue was not." (FIRST:217); ANG titles 1–15.

---

## 3. Every [VERIFY] / open clinical question already recorded

**Her clinical decisions waiting (open points)**
1. Urgency mapping (today · within a week · next check-up) on every draft: GUM:18, 329; FIRST:20, 186; CHIPS:18, 302.
2. How many days of bleeding before booking: no guideline gives a number; the "two weeks" came from an unopened Leeds leaflet; OLD site text uses "two weeks" (steps.ts:52, articles.ts:95, 102). GUM:103, 329; CHIPS:52, 280.
3. Time frame for a lasting metallic taste (NHS gives none). CHIPS:110, 281.
4. Time frame for sensitivity; "if it is one tooth" rule = writer's inference. CHIPS:162–163, 286–287.
5. Emergency row wording. GUM:330.
6. Dropped line "some medicines and conditions cause bleeding gums": approve replacement or give a source. GUM:331.
7. Use the Saudi 46.2% figure or not; no Kuwait figure. GUM:332.
8. Alzheimer's wording ("linked to, direction unknown, certainty very low"). GUM:333.
9. Shisha/vaping Q: keep, soften, drop. GUM:334.
10. Pregnancy: keep "not settled" (Cochrane vs 2024 umbrella). GUM:335; FIRST:272.
11. Braces: coffee/tea staining with braces built by inference; braces as "high risk" for prescription fluoride; white spots reversing after debond (secondary citation). GUM:174–175.
12. "Do not self-supplement iron/B12 before testing" = writer's inference. FIRST:184, 274.
13. Leukaemia urgency row (single case report). FIRST:190.
14. "Not fresh": stand on Moderate evidence? mention coffee? "anyone else notices" reassurance; "all day for a few weeks" mapping. CHIPS:137–140, 283–285, 303.
15. "Feels fresh": warm sentence (inference) vs sourced; check-up interval (NICE recall not opened). CHIPS:217–218, 290–291, 305.
16. Desensitising toothpaste named as a category on the sign card? CHIPS:304.
17. After vomiting: waiting time before brushing; "little and often" wording vs DBOH. GLP:170, 172. (DBOH: avoid brushing straight after vomiting, rinse with water, CHIPS:165.)
18. Morning-sickness advice: dropped, hers to set if wanted. ANG:245.
19. Which idea-scout angles to develop. GUM:336; CHIPS:306; FIRST Part 6.
20. Chlorhexidine strength, duration, timing: [DENTIST TO WRITE]. guide.ts:161; mouthwash/page.tsx:12; BS:519.
21. OLD dentist notes still marked [DENTIST TO CONFIRM]: steps.ts:52, 101, 139, 168, 207; braces/page.tsx:47, 75; guide.ts:148, 166, 167.

**Sources not opened [VERIFY]**
- IDF/EFP 2018 diabetes consensus (PMID 29208508 unconfirmed). GUM:264.
- EFP/WONCA 2023 consensus (COPD, sleep apnoea, COVID-19). GUM:270.
- JADA recession page. GUM:254.
- Leeds NHS trust leaflet (two-week figure). GUM:249.
- British Orthodontic Society (blocked). GUM:175, 309.
- NICE CKS, FDI (not reachable). GUM:311; CHIPS:20.
- GLP-1 official labels (SmPC 4.8 / US section 6) for Ozempic, Wegovy, Rybelsus, Saxenda, Victoza, Mounjaro, Zepbound: "the single most useful check left". GLP:47, 94, 284.
- Khan 2025 Laryngoscope (ENT signals); Jensterle 2025 (taste RCT, sample size); Oyewole & Owosho 2026 (226,485 cohort); Brindisi 2019; Maese 2026 which drug per term; NHS dry-mouth "don't" list wording. GLP:50, 51, 58, 59, 93, 114, 136, 164, 280–283.
- Dietrich 2004 (smoking and bleeding); Senkus & Crowe-White 2020; Nutrition Research Reviews paper; mouth-breathing children review (PMID 40739849); 2006 Cochrane tongue scraper; menstrual-cycle cytokine study (PMID 24673464); isotretinoin study (DOAJ). ANG:263–273.
- NHS bleeding-gums-in-pregnancy page (not found); pregnancy gingivitis prevalence; 2013 Periodontology 2000 review; 2016 JADA dry-socket numbers (13.9 vs 7.54); WWOM VI review (via ADA); three 2023–2024 pregnancy meta-analyses not read; Gulf/Kuwait data; small citation details for FIRST [8], [15], [30]. FIRST:219, 264–275.
- Sensitivity: network meta-analysis behind Martins 2022; 2019 prevalence meta-analysis; bristle stiffness review; 28% "no measurable odour" figure. CHIPS:164, 230, 240, 244, 288–289.
- Every **F** quote in CHIPS needs a human spot-check; **P** lines not re-opened. CHIPS:14, 294–295.
- "Healthy ageing": no WHO/EFP sentence joining gum health and healthy ageing; WHO 2022 report not read. AGE:35.
- "Longevity" as a health claim has no trial. FIRST:167.
- OLD library candidates: Japanese cohort ~11,080 65+; Aging journal ~5,611 night brushing; ~286 Saudi dentists 52.6%. articles.ts:150–157; BRIEF:387–392; BS:513.
- Product data: Marvis fluoride ppm and potassium nitrate; CPC staining; Cross Action fit. guide.ts:44–46, 169, 86.
- "First in Arabic" for every angle: no Arabic search run. ANG:13, 277.
- Regional prevalence (PCOS, vitamin D, anaemia in GCC women): none found. ANG:278.

**Conflicts between files found in this inventory (for her or the evidence writer)**
- **V-1 Alzheimer's strength.** APPROVED Home line cites the 2025 umbrella (low–moderate GRADE, AGE:22); GUM rates the topic Still being studied with the 2026 umbrella at very low certainty and reverse causation (GUM:213–218). Same direction, different certainty wording. [UNSURE which certainty label the page should show.]
- **V-2 GLP-1 taste.** ANG angle 7 says "not ready, unverified" (ANG:115–129); GLP (written later the same day) opened the sources and rates taste Moderate (GLP:14). GLP should win; ANG was not updated.
- **V-3 Brushing angle.** OLD steps.ts:35 "~45° toward the gum line" vs GUM:319 (DBOH: no technique shown better; "angled" removed). The CLAUDE.md image reminder also asks for "bristles at the gum line ~45°" (image brief, not a medical claim).
- **V-4 Time limits.** OLD "two weeks" (bleeding, tongue) and "a week or two" (braces) vs drafts: NHS gives none for bleeding; 3 weeks for ulcers; "a few weeks" for dry mouth and breath.
- **V-5 Founder belief "immunity".** BS:106, 110 keep "Oral health is the gate to your longevity and immunity" verbatim; no evidence file checks the immunity part.

---

## 4. Gap list: agreed in structure, no medical content yet

| Topic | Agreed where | What exists |
|---|---|---|
| Symptom page: sensitive teeth (full page) | MAP2:55; stage-04-site-structure-v1.md:53 | chip draft only (CHIPS chip 5); OLD placeholder |
| Symptom page: stains | BRIEF:153 (chips); articles.ts:163–180 | OLD placeholder; braces-only draft |
| Orthodontic track inside the 21 days | MAP2:35, 104; BS:298 | nothing |
| Braces hub: full medical text (routine after meals, tools, retainers, whitening during treatment, broken bracket) | BRIEF:350–375; MAP2:60 | OLD hub cards + GUM Q6 only |
| Mother and daughter (braces) guide | MAP2:83, 91 | nothing |
| Preparing-for-pregnancy guide (written page) | MAP2:83, 91 | evidence base only (ANG angle 15) |
| Your mouth, by moment: coffee, meeting | MAP2:58 | coffee unsourced (CHIPS:138) |
| Treatment comparison with evidence level ("very important", scope pending) | MAP2:81, 90 | nothing |
| FAQ of real objections | MAP2:85, 94 | nothing |
| Visit sheet (questions for the dentist) | MAP2:61 (after demo) | nothing |
| Mouthwash guide: sourced version + decision helper | BS:500–506; BRIEF:300–314 | OLD text, no sources; chlorhexidine numbers missing |
| HA explainer: sourced version | BS:507; BRIEF:316–323 | OLD page, [CITATION NEEDED] |
| Ingredient library: sources for fluoride, nano-HA, HA, xylitol, CPC (+ potassium nitrate, essential oils named in brief) | MAP2:45; BRIEF:242 | OLD, all [CITATION NEEDED] |
| Tool hygiene category | guide.ts:20; CLAUDE.md market next pass | placeholder |
| When to replace your brush (step + image) | steps.ts:175–211; CLAUDE.md (brushes image reserved) | OLD, no source |
| Microbiome article (sourced) | BRIEF:382–384 launch topic | OLD article + ANG angle 2 |
| Mouth bacteria and cancer (Doctor Saliva link) | BS:49 ("مهمين جدا، ندخلهم معانا") | nothing |
| Conditions in the mouth: cancer treatment, autoimmune (Sjögren's, lupus, RA), thyroid, bisphosphonates/denosumab | proposals/founder-ideas…:13–19 (stage 04 decides) | only Sjögren's/IBD/coeliac in FIRST |
| Oils, herbs, miswak, heritage "fact or trend?" | proposals/founder-ideas…:4–11 (research prompt not run) | nothing |
| Trends: "what the evidence says" (Day 18) | challenge.ts:33; BS:488 | only mouth taping (ANG angle 3) and "wait 30 minutes" myth (CHIPS:242) |
| "Toothpaste by ingredient" (Day 4), "the back teeth" (Day 12), "after coffee" (Day 13) | challenge.ts:19, 27, 28 | nothing |
| Whitening (neutral explainer; her clinic problem "wrong whitening trends") | BS:121; CSV row 99 | nothing |
| Medical review / Sources & updates / Who writes and reviews pages | MAP2:69; stage-04-site-structure-v1.md:28, 64 | only the disclaimer (pages.ts:24) |
| Menopause | LATER by decision (BS:38) | context only (FIRST:121) |
| Ramadan written page | LATER by decision (MAP2:94) | evidence only (ANG angle 14) |

**Reference studies hold no usable medical facts.** Doctor Saliva (`docs/research/doctorsaliva/`) and SAMA (`docs/research/sama/`) were read for ideas and voice only: their medical claims (bacteria and heart, Alzheimer's, cancer, tumours, pre-conception screening; SAMA's statistic → heart/diabetes/brain reels) were never verified, and the drafts state "no claim here comes from it" (GUM:311; CHIPS:272). Doctor Saliva report:203, 337, 351; mimo-first-look/doctorsaliva-analysis-26nov.md:49; SAMA-instagram-analysis.md:94.

*Educational content, not a substitute for a dental examination.*
