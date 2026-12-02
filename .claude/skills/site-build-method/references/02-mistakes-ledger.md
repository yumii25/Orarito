# Mistakes ledger: what went wrong in Orarito → cause → rule

Every line is Observed in the repo (file in brackets). The rule column is the fix this skill enforces.

## A. Brief and structure
| What happened | Cause | Rule |
|---|---|---|
| Tools section names rejected over 4 rounds («رفّي», «أدواتي», then "all 5 rejected") | Section briefed by its form ("tool shelf") not its job (the heart of the platform) (PLAYBOOK #3) | Write the job first, get the yes, then names, with the rejected list attached |
| 4-tab structure rejected | Shown without sources; agreed items (calendar, About, trust pages) had dropped out (PLAYBOOK #4–5) | Source per element + dropped/gaps table; compare with every decision before showing |
| Hero source wrong (Mouth Loob instead of SAMA) | Attribution not checked against her decisions (PLAYBOOK #10) | Write "which reference rules which part" in BRAND-SOURCE at stage 02 |
| Home cut to 10 sections then restored the same day ("get back all the emotions and all the protocols") | A structure review accepted without showing what would be lost (CLAUDE.md 29 Nov) | Before removing anything approved: list what goes, with a picture, wait for yes |
| Film position drifted as sections were inserted (home-decisions-audit #51) | Positions recorded relatively ("after section 3") | Record placements by neighbour name and re-check after every insert |
| "2-day" goal took ~5 days | Copy, colour and naming were still open when the build began | Lock voice, colour board and names before the build |
| Commercial model changed late (store → platform, 30 Nov) | Not settled in the brief | Brief says what the brand sells / does not sell |

## B. Copy and language
| What happened | Cause | Rule |
|---|---|---|
| Hero "five steps… and your mouth?" rejected: "not delivering the idea of oral skin care" | Line written before the core idea was set in words | Core idea sentence approved first; every hero option tested against it |
| Literal Arabic: "very wrong, not marketing"; «دايما انتي بتعملي ترجمة حرفية» | Claude translated | Arabic writer transcreates; Claude never translates marketing lines |
| Egyptian dialect used: «انا ما بتكلمش باللغة المصرية» | Language register not fixed | Register (MSA / dialect) written in the brief |
| «الجمل مش متاخدة خالص من اسلوب سما» | Lines invented instead of mirrored | Each line shown beside the reference line it mirrors |
| Banned words («عافية», «أول روتين عربي», "independent") reappeared | No banned-words list read by every writer | One banned list in BRAND-SOURCE; every writer agent reads it first |
| Carousel lines 20–22 words rejected: "My brand voice is already saved, so I don't know why you didn't follow it" | Writer did not read the saved voice | Agent prompts start with "read voice file X first"; Claude checks before showing |
| Privacy v1, 404 line, About hero options redone (LESSONS B3) | Claude wrote copy itself | Writer agent writes; Claude only builds |
| Pages looked "like a research paper, not Vogue" | Evidence text shipped as page copy | Evidence → writer → voice guardian, never evidence straight to page |
| ChatGPT draft missed tongue scraper + hyaluronic acid | Task file did not list her must-haves | Each external task file lists the must-include items |
| Placeholders ([VERIFY], [DRAFT], [CITATION NEEDED], [FOUNDER_NAME]) left on pages; first scan missed some | Scan looked for one marker only | Scan for every `[...]` marker; strip at render too |
| Questions with ❌ "wrong" examples upset her (PLAYBOOK #8) | Tone | Show the right example in context |
| One word with two meanings ("العرض": investor pitch vs symptom) (PLAYBOOK #9) | Ambiguous term | Use words with one meaning |

## C. Visual
| What happened | Cause | Rule |
|---|---|---|
| 6 colour turns: SAMA → mocha → "everything one green" → "It's a mess… I will not give you this comment again" → «كفاية أخضر… ممل» → chapter tones; friends: "calm colours make you feel lost" | Colours chosen without seeing them on real photos; "calm" misread as pale (PLAYBOOK #7, #11) | Colour board on real photos at stage 03; contrast check; define abstract words with an example |
| Text unreadable on a textured green card; same surface repeated in neighbouring blocks | No visual check before showing | Visual QA agent on every screenshot before she sees it |
| Visual QA skipped once; "she was angry" | Shortcut under time pressure | Never skip; it is part of "done" |
| Floss inset "too busy", lips drawing removed | Decorations added without her draft yes | No new drawing/icon/inset without her yes on a draft |
| iPhone showed the textured khaki box white | CSS blend modes behave differently in Safari | No blend modes on surfaces; colour + ready-made shade layer; test on a real iPhone |

## D. Images
| What happened | Cause | Rule |
|---|---|---|
| Close-up rejected; prompts "very bad" | Prompt changed her reference (background, neckline, light) | Prompt keeps every element of the reference unless she changes it |
| Brush on the chewing surface, pen grip, mirror reflection wrong, AI hands, paintbrush-like miswak | No anatomy/use checklist before approval | Checklist: hands, grip, tool position, reflection, teeth, brand spelling |
| 75 credits spent after "review the prompt very well" | Instruction read as consent | Only an explicit go word after the price |
| Cost log empty for the whole project | Logging not done in the same turn | Log in the same turn as the spend |

## E. Process and deploy
| What happened | Cause | Rule |
|---|---|---|
| One chat ran a whole day; usage limit at 80% | No phase handoffs | ~25 messages or phase end → handoff → new chat |
| Several topics open at once (About, domain, logo, Arabic, colours, photos, prices) | No parking discipline | PARKED.md; one task at a time |
| Briefs sent in pieces then merged (About, logo) | Partial briefs | ONE complete brief the first time |
| Vercel daily build limit hit on launch day ("retry in 24 hours"), twice that day | Every push to claude/* made a preview build | `deploymentEnabled: {"claude/*": false}` from day 0; one merge per batch |
| Pushes to main not live until she approved them in Vercel | Commits by Claude held for approval (exact setting unconfirmed) | After a merge, tell her to check Vercel → Deployments; don't claim live until she confirms |
| Two chats pushed to main the same day | Parallel chats | Only one chat pushes to main |
| Technical roadmap "never saved", rebuilt from files | Plan lived only in the chat | Every plan goes into a file the same turn |
| Full build + 70-page check after every tiny change | No batching | Check once per batch |
| Bare domain showed a blank refresh page on WhatsApp/Facebook | Client-side redirect | Server redirect `/` → `/en/` from the start |
