# Orarito · STATUS BOARD (the one page to look at) · updated 3 Dec 2026

## BUILD 3 Dec · The Oral Hormone Gateway · on branch claude/oral-hormone-gateway-page-8cnqq0, NOT on main · read first
- BUILT exactly from design v1.3: address /en/health/hormones (English only; Arabic not written). Code: src/components/HormoneGateway.tsx, route in src/app/[locale]/health/[slug]/page.tsx, 3 photos in public/img/hormones-*.jpg (registered in images.ts), texture classes .hg-tx/.hg-ln in globals.css.
- Motion = the GLP-1 article's own <Reveal> (68 px, 1.25 s, 0/150/300/450 ms, h2 at 150 ms); photos fade only (SiteMotion); no curtain.
- Proof: docs/qa/hormone-gateway-3dec/ (design vs build, desktop; full page desktop + phone). Site check: no approved page changed (only /en/admin listed as new = local footer link, not this change).
- 3 Dec HER DECISION "added as a chapter 4": link "Chapter 4 · Your hormones" added to the Oral Lab chapter strip (Oral Lab hub, GLP-1, Sensitivity). Site check: only that line on those 3 pages + the new page. Picture docs/qa/hormone-gateway-3dec/chapter4-strip-*.png. Hub door card for it = later (writer first). The hormones page itself has no strip (the approved design has none).
- PUBLISHED TO MAIN 3 Dec at her "انشري" (6766eed, Vercel success). Live check: www.orarito.app/en/health/hormones shows the page; Oral Lab strip shows Chapter 4. Snapshot baseline saved (on the branch). OPEN later: hub door card for chapter 4 (writer first), Arabic version.

## HANDOFF 3 Dec (claude.ai chat, Oral Lab "The Oral Hormone Gateway" design) · read first
- DONE: design v1.3 APPROVED (her "Yes", 3 Dec). Everything is in `docs/06-design/claude-design-3dec-oral-hormone-gateway/` (README = layout per block, surfaces, images, motion rule, design source). Canvas: https://claude.ai/artifact/K6fu3qHL1qi9SdjVaHMW6r
- DONE: `docs/06-design/ORARITO-VISUAL-IDENTITY.md` (real values from the code). CLAUDE.md now points to it.
- NEXT: build the page EXACTLY as an Oral Lab article (`src/app/[locale]/health/[slug]/`), motion EXACTLY the site's (SiteMotion + Reveal, same as GLP-1), on a branch → before/after screenshots + snapshot check → her yes → one merge to main.
- ONE-LINE START for the new chat: "Read docs/STATUS-BOARD.md (handoff 3 Dec), then build The Oral Hormone Gateway page from docs/06-design/claude-design-3dec-oral-hormone-gateway/README.md on a branch."
- PARKED: orarito.vercel.app may still show the Prototype banner (www.orarito.app reportedly clean, not verified).

## HANDOFF 1 Dec (technical chat: link previews + visitor counter) · read first
- DONE, live: link previews (og:url, About card), privacy line removed, visitor counter (Accept only).
- READY on branch claude/link-previews-whatsapp-facebook-628694, NOT on main: counter counts EVERY visitor (her decision). Banner + privacy lines stay as they are (her decision). PUBLISHED to main 1 Dec at her word "انشري".
- Technical roadmap: docs/08-build/TECH-ROADMAP-1dec.md (13 items left). NEXT = item 2: Whisper It question → email to her via MAKE (she opens Make; Claude gives steps with pictures).
- Start line for the new chat: "Read docs/STATUS-BOARD.md, CLAUDE.md and docs/method/GUARDIAN-RULES.md. You are the Technical Director. Task: roadmap item 2 in docs/08-build/TECH-ROADMAP-1dec.md (Whisper It → email via Make)."

## LINK PREVIEWS (roadmap item 2) · checked 1 Dec · nothing changed on the site
- Checked live as WhatsApp/Facebook read it: www.orarito.app and orarito.app go to /en/ (redirect live); share picture (room + ORARITO + "Oral care is the new skincare.", 1200x630, 99 KB) loads; title + description present. She confirmed: the link opens with the picture in WhatsApp.
- Gap found: EVERY page shares the same card (title "Orarito", same picture, same line); even About shows title "Orarito". No og:url. robots.txt points the sitemap to orarito.app (should be www).
- Proposed: (a) technical only, no new words: each card takes the page's own title (About -> "About · Orarito"), add og:url, fix the sitemap line; (b) a title + one line per main page (Daily Ritual, Ritual, Boutique, Oral Lab, quiz...) = WRITER job (orarito-arabic-creative-director) + her yes. Waits her pick.
- 1 Dec: she chose (a) "continue with the technicality". BUILT on this branch, NOT on main: og:url on every page, About card = "About · Orarito", robots sitemap -> www. Local check: tags correct; site-snapshot --check = no change on any page. Waits her yes for ONE push to main (can join the next batch). (b) per-page lines = still open (writer).
- 1 Dec (her order "شيلي ده من الخصوصيه"): privacy sentence "We do not run analytics today." REMOVED (picture docs/qa/link-previews-1dec/privacy-analytics-line-removed.png). Site check: only /en/p/privacy changed; baseline saved. NOTE: the earlier "no change" check ran against an old local server; re-run on the real build = only the privacy diff.
- 1 Dec: VISITOR COUNTER BUILT on the branch (NOT on main): Vercel Web Analytics, runs ONLY after Accept on the cookie banner (her "keep it"); she enabled Analytics in Vercel. Tested locally: before Accept 0 loads, after Accept loads, Essential only 0. Site check = no change. Privacy 2nd sentence ("If we add them one day…"): HER DECISION 1 Dec "Don't change the sentence" = stays as is (writer's 2 options not used; risk said once). MERGED TO MAIN 1 Dec at her "Ok" (one push: link previews + privacy line + visitor counter). LIVE CHECK after Vercel 'success': About card = "About · Orarito" + og:url; privacy line gone; counter: before Accept 0 loads, after Accept loads (Vercel serves it from a hidden address /<code>/script.js, 200), Essential only 0. NEXT: roadmap item 3 (list is in the 1 Dec chat, not in a file).
- 1 Dec (later, HER DECISION, replaces "keep it"): the counter counts EVERY visitor without waiting for Accept. BUILT on the branch, NOT on main: tested locally (counts before Accept and with Essential only); site check = no change. Cookie-banner line "…only if you agree…" must change in the same push: writer gave 2 options (1: "We count visits for everyone, with no cookies and no names. Accept, and we also see which steps help you most."), HER DECISION: banner line stays as is ("زي ما هي"). On the branch, NOT on main: waits her "publish". Privacy sentence "they will run only after you say yes" now also untrue: said once, her call. Numbers: Vercel -> project orarito -> Analytics tab.
- (done) TASK (her words "of course we measure visits"): visitor counter = Vercel Web Analytics. Needs her: Vercel -> project -> Analytics -> Enable. Then Claude adds the code. The cookie-banner line already says analytics run only if she agrees: decide whether the counter waits for Accept.
## HANDOFF 1 Dec (technical chat closed: ~25 messages) · read first
DONE and CONFIRMED by her on her iPhone ("Yes it's working"):
- Item 1 PWA: Orarito installs as an app (iPhone Share → Add to Home Screen; Android Install app; computer install icon). Icon = pick C, name under it "Orarito".
- Item 9 iPhone colours: khaki box and all 12 textured surfaces fixed (no browser blending). Phone header = full logo. Live = main dd28457.
DONE 1 Dec: Dyson product page shows her Dyson girl photo (main eba7c35). OPEN FROM HER LAST MESSAGES (do these first, one at a time):
- (a) DONE on branch claude/oral-lab-ch3-sensitivity-photo-pyw5ni, NOT on main: her cold-water photo (her "Yes. This is the one") = chapter 3 opener (framed on cream like chapter 2; phone 4:5, desktop 16:9). Site check: only /en/health/sensitivity changed. Screens docs/qa/sensitivity-photo-1dec/. Waits her "publish" (can join the (b) batch). Her next order 1 Dec: (b) remove the medical-review line, then (c) calendar visible; GLP-1 injection photo parked. OLD NOTE: chapter 3 had NO photo; she says there are TWO sensitivity photos (one: a girl drinking cold water, hand on her face). Found in repo only public/img/sensitivity-cold-glass.jpg (used in src/content/ritual-guides.json line 57, Ritual side) + docs/07-images/generated/sensitivity-cold-glass-v1.jpg. Ask her for the second file / show her the one found; place on the chapter page after her yes.
- PUBLISHED TO MAIN 1 Dec at her "انشري": (a) sensitivity photo + (b) medical-review line removed + footer link "Prototype admin & launch checklist" hidden when prototype mode is off (her order "the prototype shows on the live site, remove it"; /en/admin page itself kept, no link). Live had NO brown strip already; her "prototype" = these lines. Site baseline re-saved.
- (b) DONE on the same branch, NOT on main (her order 1 Dec "نشيل سطر medical review"): line removed from all 11 pages (Oral Lab hub + 2 chapters, Daily Ritual, 7 Ritual chapters, boutique pages); The Edit keeps "Written by a dentist" (only "· content under medical review" cut). Site check: only these lines + the (a) photo changed. Picture docs/qa/sensitivity-photo-1dec/medical-line-removed-phone.jpg. (a)+(b) wait her "publish" = ONE push to main. NEXT = (c). OLD NOTE: "Prototype · content under medical review" line on that page (and ~6 spots): stays until she says the content is reviewed; ask her yes to remove (her clinical review).
- (c) Calendar = the 21-Day Smile Ritual (/en/ritual): today reachable from the Home signature card 3, the Ritual hub button "Start the 21-Day Smile Ritual" and the menu. She wants it more VISIBLE: parked in PARKED.md; propose a place with a picture, her yes.
- WARNING: another chat pushed to main on 1 Dec (visitor counter, link previews) while this one worked. Only ONE chat should push to main at a time.
OLD FIRST TASK (done above; kept for the record) (her order 1 Dec, screenshot of /en/guide/product/dyson-camerajet on her phone): the product page shows an EMPTY khaki box "Product photo: our own shoot or official media kit (pending)" + the strip "Sample data · verify before publishing". Cause: src/app/[locale]/guide/product/[id]/page.tsx line 26 always shows a placeholder (no product page has a photo). Her order: put the Dyson girl photo there (public/img/dyson-story-portrait.jpg, images.ts key "dyson"; her 29 Nov decision allows it with the Dyson story; note says retouch teeth/yellow tone before launch). Ask her: what to do with the "Sample data" strip (data not verified: CameraJet not sold in Kuwait) and with the other product pages that also show the empty box. Then branch → screenshot → her yes → one push.
TECHNICAL ROADMAP left, in order (one task per chat):
2. Link previews on WhatsApp/Facebook (Vercel bot protection answered 403 to fake crawler requests from the cloud; she checks by sending the link to herself).
3. Home speed (Lighthouse mobile 75, LCP 6.2 s; audit finding 5 + photo fade need her yes with a before/after video). Also measure live before/after for the PWA batch.
4. 404 page + 5 legal pages (writer first, her yes, then build).
5. Whisper It: email to her for each question + spam guard → candidate for a MAKE automation (tell her "this needs you to open Make").
6. Visitor counter after consent (privacy line must change; check free-tier limits).
7. Uptime + error alerts. 8. Google: robots.txt sitemap says orarito.app but canonical is www (fix) + Search Console on announcement day.
10. Accounts/saving/reminders. 11. Arabic switch. 12. Vercel Pro before product links (~$20/month, confirm price). 13. App Store = options only.
Optional, she may ask: browser-tab/share title in capitals ORARITO (only the app name was decided).
Start line for the new chat: "Read docs/STATUS-BOARD.md (HANDOFF 1 Dec), CLAUDE.md and docs/method/GUARDIAN-RULES.md. You are the Technical Director. Task: the FIRST TASK in the handoff (Dyson product page photo), then roadmap item 2."

## BATCH 2 (1 Dec, after the PWA) · MERGED TO MAIN at her yes ("نزليها على الموقع الحي")
- Phone header = full logo (her pick 2). Hero video stays desktop only (her words).
- iPhone colour fix: no more browser "blend" (Safari on iPhone showed the Home khaki box white). 12 textured surfaces now = colour + shade layer (public/img/shade-paper.webp 38 KB, shade-linen.webp 77 KB). Measured in Chrome before/after: every surface within 2/255 of before. Picture: docs/qa/pwa-1dec/colour-fix-before-after.png. Must be confirmed on HER iPhone after the push (no Safari here).
- App (service worker): no longer keeps logo files; only fingerprinted page code, so every update reaches the installed app.

## PWA (install Orarito as an app) · 1 Dec · MERGED TO MAIN at her "Yes" (one push) · app icon C, name under it "Orarito"
- Built: src/app/manifest.ts (/manifest.webmanifest: name Orarito, start /en/, full screen, cream #FEFCF4), public/sw.js (small: keeps page code + logo files only, no offline promise), src/components/RegisterSW.tsx (registers after load), layout: theme colour + iPhone home-screen settings.
- App icon = her pick C (main logo on cream). Tab icon unchanged (O).
- Checks (local): Chrome installability errors = none; manifest errors = none; service worker active; site-snapshot --check = no change on any page.
- After her yes: one push to main; she may need Vercel → Deployments → Promote to Production; then she tests: iPhone Safari → Share → Add to Home Screen; Android Chrome → Install app; computer Chrome → install icon in the address bar.
- Install hint text (iPhone has no install button): writer + her yes, later.
- Technical roadmap: docs/08-build/TECH-ROADMAP-1dec.md (rebuilt from files 1 Dec; the chat list was not saved); next after PWA = item 2 (link previews on WhatsApp/Facebook). Whisper It email to her = candidate for a MAKE automation (her order 1 Dec).

## FIX LIVE (1 Dec, after the photo batch, her "Ok") · branch claude/orarito-launch-qa-audit-827cey
- Aligner kit card on /en/guide: the blurred-sides version did not fit well (her words). Now the photo FILLS the card like the others, crop 56% 50% keeps brush, cleaning box, water flosser, case and aligner. Screen: docs/qa/photo-batch-1dec/ortho-fit-v2.jpg. Published 1 Dec at her "Ok".

## PHOTO BATCH (1 Dec) · MERGED TO MAIN 1 Dec after her yes ("apply all the changes now") · baseline re-saved
Same batch as the redirect fix 8455888 (already on this branch). Site check: only the expected diffs below + the 2 old ones (Home film, toothpaste GIF->MP4). Baseline NOT re-saved (after her yes: --save).
- Miswak chapter: miswak-natural-flatlay-01.jpg as its one routine photo (caption "Miswak"); the approved banner ritual-miswak.jpg untouched.
- Dry mouth: /en/guide/dry-mouth photo = dry-mouth-night-01.jpg (was the GLP-1 water photo), shown tall (3:4). Side effect: the "Dry mouth products" card on /en/guide uses the same photo.
- Tongue Edit: breath-check-hand-01.jpg added beside the scrapers photo (caption "The breath check"). Her order 1 Dec: show the hand near the face, not only the face → crop moved to 62% 40% (face + hand in frame).
- Brush chapter: friends-electric-brushes-01.jpg = PROPOSED slot, the block "Do I need an electric toothbrush?" (had no photo).
- Home 'Every age' + About: group-every-age-01.jpg replaced by her HQ version (2000x1131, same file name and alt).
- NOT placed (pages are Coming soon): tongue-scraper-mirror-01.jpg (Bad breath), tools-aligner-counter-01.jpg (braces / tool hygiene). Files ready in public/img + images.ts.
- Captions "Miswak" and "The breath check" written by Claude: need her yes (or the writer).
- Phone screenshots: docs/qa/photo-batch-1dec/.
- 1 Dec (her order): My routine result (/en/routine) photo: the Home girl profile-routine-01 REMOVED there → mirror-morning-02 (not on Home). Braces & aligners kit photo: tools-ortho-01 (wrong brush) → tools-aligner-counter-01 (guide card + braces page). Screenshot docs/qa/photo-batch-1dec/routine-and-ortho.jpg.
- 1 Dec (her order): the aligner kit card on /en/guide shows the WHOLE photo (brush, case, cleaning box, water flosser) inside the card, on a soft blurred copy of itself (object-contain). Screens: ortho-full-frame.jpg, guide-ortho-phone.jpg.
- 1 Dec (her order): Natural oils banner was cut on desktop (tall photo in a wide frame) → desktop shows the WHOLE photo on a soft blurred copy of itself (heroImg 3rd value "contain"); phones unchanged. Screen: oil-frame.jpg. My routine photo mirror-morning-02 CONFIRMED by her ("the left is the one").
- Natural oils: she declined the paid expand (130 credits); the blurred-sides version went live.

## HANDOFF 1 Dec (launch QA chat closed: too long) · read first
- READY, NOT ON MAIN: commit 8455888 on branch claude/orarito-launch-qa-audit-827cey = bare address www.orarito.app/orarito.app redirects to /en/ from the server (before: a blank page with a 0-second refresh and no share picture; links on Facebook/WhatsApp looked broken and opened slowly). Site check passed. Put it in the SAME batch as the 6 photos (cherry-pick 8455888), one push to main.
- NEXT TASK (her full brief): place the 6 approved photos from branch claude/affectionate-pasteur-hcp6ao (commit 09df882, docs/07-images/generated/): miswak-natural-flatlay-v1 -> Miswak chapter; dry-mouth-night-v1 -> Dry mouth page; tongue-scraper-mirror-v1 -> Bad breath page; breath-check-hand-v1 -> Tongue Edit (SMALL or hand cropped: AI hand); tools-aligner-counter-v1 -> braces & aligners page (or tool hygiene if no slot: tell her); friends-electric-brushes-v1 -> propose an empty brushing slot. 6 phone screenshots before any push.
- ADD TO THE SAME BATCH (her order 1 Dec): replace the Home 'Every age' group photo (public/img/group-every-age-01.jpg, only 1024x579) with her higher-resolution version docs/07-images/generated/group-every-age-v2-hq-1dec.jpg (2688x1520; same six women, same scene). Web copy max 2000 px wide; keep the same file slot/alt; phone screenshot before push.
- LEGAL PAGES (her alarm 1 Dec "not opening"): /p/cookies, /p/contact, /p/medical-disclaimer, /p/affiliate-disclosure, /p/terms open the "Coming soon" page ON PURPOSE (src/lib/coming-soon.ts, her decision 30 Nov: their old drafts showed raw [VERIFY]/[DRAFT] markers). Privacy + About are live. The site is now public, so these 5 need writing: orarito-arabic-creative-director writes (facts checked against src/content/pages.ts, supabase/schema.sql), her yes, then build and remove from coming-soon.ts. ONE task, after the photo batch or before it: ask her.
- PHOTO BRIEF CONFLICT: Bad breath (/en/health/bad-breath), braces (/en/braces) and tool hygiene (/en/guide/tool-hygiene) are ALSO "Coming soon": photos 3 (tongue-scraper-mirror) and 5 (tools-aligner-counter) have no visible page yet. Ask her where they go meanwhile.
- HOW WE COMPARE (1 Dec): hook APPROVED = merged A+B, long version (docs/05-content/how-we-compare-v1-30nov.md §1). Still waits her clinical yes on the 14 points in §7 before building; then remove /en/p/how-we-compare from src/lib/coming-soon.ts.
- OPEN: her iPhone showed the Home identity box WHITE while the server sends it khaki (#D2CEAB + paper texture, multiply). Unknown if old cached copy or Safari rendering: she was asked for a Safari Private-tab screenshot of www.orarito.app/en/. If white there too: fix .bg-khaki for Safari.
- OPEN (needs her yes): Home first screen waits for the page code before text shows (audit finding 5); photo fade 1.25 s -> 0.5 s (show her a before/after video first).
- Until the redirect is live: send people https://www.orarito.app/en/ (full link). Never send Vercel deployment links (orarito-xxxx.vercel.app): they ask for "Request access".

## LIVE FOR EVERYONE (1 Dec 2026, ~00:58 Kuwait) · read first
www.orarito.app is OPEN: no password, no brown strip (Vercel env NEXT_PUBLIC_PROTOTYPE_MODE=off + NEXT_PUBLIC_SITE_URL=https://www.orarito.app, Production). Live build = main 747583f (launch QA fixes) redeployed by her. Google still kept out (noindex) until NEXT_PUBLIC_ALLOW_INDEX=on.
Launch QA audit #1: docs/qa/launch-audit-30nov/REPORT.md (agent orarito-launch-qa-editor). Done: cards no longer animate twice, photos load 1,500 px early and start their fade at the first pixel (same 1.25 s), Daily Ritual hero compressed + first, Home film poster when near.
OPEN: (1) "Prototype · content under medical review" line still on 6 spots (her yes to remove?) · (2) her 4 new photos on branch claude/affectionate-pasteur-hcp6ao (friends electric brushes, aligner counter, dry mouth at night, miswak flat lay): placement waits her · (3) Vercel "Update Address" billing warning · (4) audit finding 5 (first-screen text waits for the page code): needs her yes · (5) site-snapshot baseline not re-saved (2 expected diffs: Home film src loads when near; toothpaste GIF -> MP4).

## OPEN THE SITE TO FRIENDS (her order 30 Nov, before the public announcement)
In Vercel (Settings → Environment Variables) she adds: NEXT_PUBLIC_PROTOTYPE_MODE=off (removes password + brown strip) · NEXT_PUBLIC_SITE_URL=https://orarito.app · and NOTHING for ALLOW_INDEX (pages stay noindex so Google keeps out). Then Claude merges the branch to main ONCE (one deploy). On announcement day: add NEXT_PUBLIC_ALLOW_INDEX=on and redeploy.

## HOW WE COMPARE (her order 30 Nov): rewrite from scratch
The old page is hidden behind Coming soon. The writer is producing v1 (benefits + key ingredients per case + evidence levels): docs/05-content/how-we-compare-v1-30nov.md. Waits her yes, then Claude Design, then build.

## START HERE IN THE NEXT CHAT (handoff, 30 Nov night) · read this block first, nothing else is needed
Start line for her: "Read docs/STATUS-BOARD.md, CLAUDE.md and docs/method/GUARDIAN-RULES.md. Task: [ONE task]."
LIVE (main d90c0c1, password on): older version. READY BUT NOT LIVE, on branch claude/affectionate-pasteur-hcp6ao (all approved by her): About page, approved logo (small) in header/footer, tab icon + share picture, prices hidden, identity line under the Home hero ("Orarito is the oral care guide for every chapter of a woman's life."), How we compare = Coming soon, Google kept out (noindex until NEXT_PUBLIC_ALLOW_INDEX=on), guardian rules.
BLOCKER: pushing the branch to main was DENIED by the permission system. She must either approve it or merge herself on GitHub (Pull requests → New → this branch → Merge). Then Vercel → Deployments (approve if waiting). Domain orarito.app is bought; attach it in Vercel (project → Settings → Domains; the direct URL gave 404, use the menu). To open the site to everyone later: env NEXT_PUBLIC_PROTOTYPE_MODE=off + NEXT_PUBLIC_SITE_URL=https://orarito.app, then redeploy.
WAITING HER (one line each): (1) How we compare v2 = 14 clinical points (docs/05-content/how-we-compare-v1-30nov.md §7) + hook A/B/C · (2) time frames in the sensitivity rules: write them from her experience or leave out · (3) Arabic: she runs docs/ar/READY-TO-PASTE-home-30nov.md in ChatGPT and pastes the Arabic back; Claude then builds the per-page Arabic switch · (4) Claude Design fix for the pale/low-contrast look: she sends the brief (docs/06-design/CLAUDE-DESIGN-BRIEF-contrast-readability-30nov.md), sees drafts BEFORE anything is applied · (5) ChatGPT identity script (docs/05-content/CHATGPT-TASK-12-home-identity-30nov.md) · (6) photos: Stage 1 audit docs/07-images/photo-audit-priorities-30nov.md + brushing prompt docs/07-images/prompt-profile-routine-01-v2-30nov.md (NOT generated; paid) · (7) later: visitor counter, email for Whisper It, product links + prices (hidden), habit tracker, oral microbiome section, 'what to ask your dentist', Vercel Pro (commercial use), hero Arabic.
Parking file: docs/proposals/PARKED.md. All decisions: CLAUDE.md "Decisions taken".

## TO-DO (her order 30 Nov): product links + prices
Prices are hidden on all 24 guide/product pages (Offers.tsx). Later: decide how products appear with store links (commercial links) and whether prices ever show. See docs/proposals/PARKED.md.

## LAUNCH BATCH READY ON THE BRANCH (30 Nov, late) · waits her go + 2 Vercel settings
On claude/affectionate-pasteur-hcp6ao (NOT on main): About page (her yes) built from Claude Design · approved logo in header (full on desktop, name only on phone) and footer (her pick: ORARITO caps + ORAL SKINCARE · LONGEVITY; name alone allowed where small) · favicon + app icons + share picture (approved set) · privacy page (her design) is already live.
Baseline of the site check updated (70 pages). Next: she confirms; Claude merges to main ONCE; she adds NEXT_PUBLIC_PROTOTYPE_MODE=off and NEXT_PUBLIC_SITE_URL=https://orarito.app in Vercel and attaches orarito.app.
DECIDED: the typed ORARITO on ritual-miswak.jpg STAYS (her order 30 Nov). Logo size = the small one (approved).

## LAUNCH · WHERE WE STOPPED (30 Nov, evening) · read first
LIVE on orarito.vercel.app (production = main d90c0c1): rinse GIF v3, Oral Lab Joints + Cancer cards, privacy page = her design, About = Coming soon, robots open + sitemap. Domain orarito.app BOUGHT (Vercel), not yet attached to the project (was "pending nameserver propagation").
To open the site (one deploy only, Hobby limit): 1) she adds env NEXT_PUBLIC_PROTOTYPE_MODE=off and NEXT_PUBLIC_SITE_URL=https://orarito.app (Save, no redeploy) · 2) she attaches orarito.app (project → Domains ⊕) · 3) Claude pushes the branch to main once (this deploy turns the password off).
On the branch, NOT on main, waiting her yes: temporary tab icon (O) + share picture (room + ORARITO caps). Removed: the 404 page (its text was written by Claude without the writer; redo with the writer later).
Waiting Claude Design (she sent the all-in-one brief docs/06-design/CLAUDE-DESIGN-BRIEF-ALL-IN-ONE-30nov.md): logo set + About page → Claude builds exactly.
After launch, in order: visitor counter (then fix privacy line "We do not run analytics today") · email to her for each Whisper It question · About build · Vercel Pro (commercial use) · parked list docs/proposals/PARKED.md.
Rules learned today: CLAUDE.md WORK LOOP 1–7 (one task at a time, branch first, one push per approved batch, writer writes all copy, design via Claude Design).

## SESSION 30 NOV (evening) · method chat · on branch claude/affectionate-pasteur-hcp6ao, NOT on main
- Work loop + branch rule written in CLAUDE.md; site check scripts/qa/site-snapshot.js (baseline 70 pages).
- Rinse GIF (toothpaste slide 02): APPROVED by her 30 Nov (v3: smaller beside the text, full ORARITO name, no hand at all). Goes to main with the next batch.
- Privacy page v3 by the creative director (docs/05-content/legal/privacy-policy-v3-creative-director-30nov.md): 3 openings (A recommended), full page, new cookie-banner line. WAITS her pick + contact email.
- About page is LIVE (/en/p/about, not in Coming soon) and still says "oral-care platform" and "Independence:" (both rejected by her): next writer task.
- 30 Nov LIVE batch: rinse GIF v3 · Oral Lab + Joints and Cancer cards (writer; cancer card carries "ulcer or patch three weeks → dentist within the week", her yes) · privacy page stays Coming soon until the Claude Design version.
- Tongue page: in the repo and Vercel says published; she cannot see it → waiting what her screen shows.

## SESSION 30 NOV (Ritual + photos chat) · what was done, what still waits her
DONE (on main + preview https://claude.ai/artifact/KWLaKFbcKwEddHqR2cbvfA):
- Ritual chapter tones + colour bars + light-to-dark step cards + mocha closing (rule in CLAUDE.md / BRAND-SOURCE).
- Ritual = 7 chapters: The Tongue Edit added (04). One photo set per chapter about its topic.
- Rinse & care: HYALURONIC ACID = HERO (first, rose bar + green onyx, Mouth Loob text, "our hero" card first); "still being studied", the anti-HA myth, "A rinse needs a reason" and the 2 "only when needed" cards REMOVED; chlorhexidine now says what it is for.
- THE DAILY RITUAL page (/en/daily-ritual) = ChatGPT v2; Home hero button + first card link to it. Kiss / meeting lines removed (her order).
- Brushing line everywhere = "twice a day, morning and night, with fluoride toothpaste".
- Photos placed: electric + manual brush, mouthwash amber, box vanity (mouthwash story), miswak, oil, tool hygiene, sensitivity glass, rinse GIF (no hand), teen (inside braces page only).
- ChatGPT list: CHATGPT-INBOX.md (repo root).
WAITING HER (not confirmed yet):
1. The Daily Ritual page: her yes on the page as built.
2. The Tongue Edit page: her yes (words taken from ChatGPT v2 + Show me how + NHS).
3. Rinse & care hyaluronic acid text (Mouth Loob lines written by Claude): her yes.
4. 3 ChatGPT lines left out of the Daily Ritual (HA "still unproven", "healthy mouth can go without a rinse", "maker-funded"): keep out?
5. Words Claude changed: Rinse card "Fluoride toothpaste morning and night"; Space Between steps 01 + 05.
6. Placement of 2 unused people photos: woman in her 70s, hijabi woman in the room.
7. Photos still missing: miswak in use (more than one), retouch of miswak tips (look like bristles), the "meraki" label on the vanity-tray candle.
8. Tool hygiene page text (ChatGPT task in the inbox).
9. Hyaluronic acid hero page, 4 "how to deal with" pages, About, whitening (ChatGPT queue).

## PUBLIC LAUNCH · MINIMUM LIST (her goal 30 Nov: publish for people)
Must be done before the password comes off (her yes needed for that last step):
1. Privacy policy + terms + medical disclaimer + cookie policy (ChatGPT task 9 → her yes → build). [tomorrow: privacy first]
2. Sign-up really works (Supabase magic link; routine / 21-day saved to the account). [tomorrow]
3. Emails that reach people at volume: Resend (needs her account) — Supabase's free sender is only for testing.
4. Language decision: launch English only (hide the Arabic switch) OR finish Arabic for the main pages first.
5. Main pages written + approved + built: Daily Ritual, Hyaluronic acid hero, 4 "how to deal with", About, Contact (ChatGPT queue).
6. Waiting photos placed (manual brush, tool hygiene, braces fix, mirror).
7. Domain bought (orarito.com taken; pick another).
8. Full-site check (phone + desktop, visual QA) + speed fix (/ritual, /routine, /shelf).
9. Her yes → turn off the password (Prototype Mode).

## ARABIC HIDDEN (her decision 30 Nov) until written + approved
Scan 30 Nov: Home AR, Rituals, new Boutique, Oral Lab, quiz show only "Arabic copy pending approval"; 52 pages have OLD unreviewed Arabic (written before the Arabic team); /go pages English. Done: no language switch, /ar/* redirects to /en/* (src/lib/config.ts ARABIC_LIVE; turn on with NEXT_PUBLIC_ARABIC=on in Vercel when ready). Next for Arabic: after English is final, the Arabic creative director writes Home first → her yes → the rest.

## TOMORROW (1 Dec) · MUST DO (her order 30 Nov)
1. PRIVACY POLICY: send ChatGPT task 9 (legal-drafts, privacy first) → she pastes the answer here → check facts against src/content/pages.ts + supabase/schema.sql → her yes → build /p/privacy (remove it from src/lib/coming-soon.ts). No lawyer review (her decision).
2. SIGN-UP = LATER (her decision 30 Nov: 'soon' if it is a lot of work). DONE 30 Nov: the fake boxes are REMOVED (21-Day start, routine quiz 'Save my routine', LAMA 'Notify me'): they said 'check your email / we'll let you know' but saved nothing. 21-Day now starts on the device for everyone (button 'Take my starting self-check' no longer prototype-only; AR label 'ابدئي التقييم الأول' = my placeholder for the Arabic team). Only Whisper It sends data. Old note: the magic-link form only LOOKS like it works (says "Check your email" but sends and saves nothing: src/components/Forms.tsx MagicLink). Connect Supabase auth when she says yes; she adds the site URL in Supabase (send her the steps with screenshots).

## SESSION 30 NOV (technical chat) · START
- FIXED + pushed: /go/ store-redirect page fits phones (long store link wraps). Measured all 19 /go pages: 390 px at phone 390, 1440 at desktop (was 509 px). Not in the claude.ai preview (store links there open Coming soon), so no preview refresh needed.
- Visual QA agent orarito-visual-qa-editor is NOT loaded in this cloud session; screenshots checked by me only.
- WAITING HER (asked 30 Nov): the 39 marker pages → "Coming soon" or remove markers. Then: Experience "The Boutique" → /boutique.
- ChatGPT 21-Day text (her paste) saved: docs/05-content/chatgpt/twenty-one-days-v1-29nov.md. Evidence-writer review: twenty-one-days-v1-REVIEW-30nov.md. NOT approved (header claim has no record). Conflicts: Night 18 HA as 'trend', Night 15 no HA mouthwash, Night 20 no tongue scraper, Night 6 soft-only, Night 9 [VERIFY] lines. Daily Ritual v2 not in any repo yet (ChatGPT did not commit; asked her to paste).
- BUILT + pushed (30 Nov): 21-Day Smile Ritual page (/en/ritual) shows every night's approved EN copy in ChatGPT's presentation (headline + key word, subtitle, body, Your decision card, button → check-in), Before night one, self-check intro + questions, check-in labels, report card text. Content: src/content/challenge-nights.ts. Night 18 title = "Hyaluronic acid, the care step" (AR title "حمض الهيالورونيك، خطوة العناية" = my placeholder, needs the Arabic creative director). Arabic shows titles only (no [PLACEHOLDER] marker any more). Visual QA editor: 5 of 6 fixes applied (sage header + readable ring, smaller night title, readable disabled buttons, sage safety note); #3 (key word in the decision card) skipped: would change her words or other pages. Not in the claude.ai preview (interactive page, not in the snapshot list).
- OPEN: 7/14/21 milestone display ("very aesthetic", coloured numbers): visual director proposal was stopped; restart only if she asks.
- LATER (her note 30 Nov): add a photo BANNER with the SAMA curtain wipe at the top of the 21-Day page (/en/ritual). Photo not chosen yet; ask her which one when we get there.
- FIX 30 Nov (later): Oral boutique guide pages (/guide/*) are BACK (she said they are complete): markers are stripped at display time instead (src/lib/i18n.ts clean/scrubContent, src/content/guide.ts), empty 'Where to find' hidden, '[DENTIST TO WRITE]' line removed; /guide/tool-hygiene stays Coming soon (no text yet). Trust line on articles = 'Written and reviewed by a dentist' (no [FOUNDER_NAME]/[DATE]). My first scan missed [CITATION NEEDED]/[FOUNDER_NAME]/[DATE]/[DENTIST…]; full re-scan of 200 pages: 0 markers, 27 Coming soon.
- (earlier) DONE 30 Nov (her yes): every page that showed [VERIFY]/[DRAFT]/[PLACEHOLDER] opens a clean "Coming soon" page (sage, "This step is being *prepared*."; list src/lib/coming-soon.ts, rewrite in src/middleware.ts: 33 EN + 34 AR paths incl. old /guide, 3 health pages, braces, legal /p/ drafts, admin). Scan of all 200 built pages: 0 markers visible.
- NEW TOPIC (her order 30 Nov): TEETH WHITENING (strips, pastes, all methods). Evidence writer building docs/content/medical/whitening-methods-30nov.md; ChatGPT brief docs/05-content/CHATGPT-TASK-10-whitening-30nov.md (send after the evidence file is on GitHub). Coming soon until written.
- WAITING HER PHOTOS: manual brush, electric brush, tool hygiene, braces fix, Magnific mirror (full size).

## LATEST (29 Nov, end of this chat) · read with the block below
- Photos placed (visual director's final decision, her delegation): docs/07-images/photo-distribution-FINAL-29nov.md. Home Protocol = Orarito ritual lineup; "It's time" 3-brushes = brush page; Pink in the sink = her pink-sink photo; Oral boutique guide floss card = hands-flossing photo.
- WAITING her photos (she makes them in a separate image chat with docs/07-images/MASTER-PROMPT-for-new-chat-image-prompts.md): manual brush (own photo), electric brush (her flat lay, unbranded), tool hygiene, braces card fix (first brush head is distorted), Magnific mirror photo for Home §4 (full-size file needed: https://www.magnific.com/app/creation/KLXdtj4kqp).
- Rule learned today: paid generation only after her explicit "yes" to the quoted cost.
- claude.ai preview link not refreshed since the photo distribution: refresh it (scripts/demo/README.md).

## NEXT CHAT (TECHNICAL) · START HERE (29 Nov, late)
Her plan: a new chat finishes the app's technical side; images continue in parallel (all prompts: docs/07-images/ALL-PROMPTS-29nov.md).
Done today (all on main, Vercel deploys by itself on push): Home QA fixes · new palette (transitions + rose icons) · 2 SAMA transitions (name khaki strip, lips curtain) · Pink-in-the-sink banner = her pink-sink photo · ritual cards fit phones · preview link matches the site (hero still on phones).
Technical list, in order:
1. Hide pages that show [VERIFY]/[DRAFT]/[PLACEHOLDER] behind a clean "Coming soon" (39 pages: old Guide, show-me-how, legal drafts) · ASK HER FIRST (asked 3×, no answer yet).
2. Experience slide "The Boutique" links to the old /guide: point it to /boutique once she says yes.
3. /go/ store-redirect page is wider than a phone (minor).
4. docs/08-build/functionality-gaps-28nov.md: Resend (Whisper It → email), analytics, admin, Arabic.
5. Writing comes from ChatGPT: docs/05-content/CHATGPT-TODAY-delegation-29nov.md → fact-check → her yes → build.
Open with her: My storyline ground (taupe now; sand / onyx / ivory?) · SAMA motion on the big photos (she says it's wrong; asked her for a SAMA screen recording) · "Ask another" words.

## SAMA TRANSITIONS · 2 BUILT (29 Nov, late, her yes from mock frames)
- Name block on a full-width khaki strip between Longevity and Pink in the sink.
- The mouth speaks first = full-width lips curtain banner (fixed on desktop) + sage card overlapping its bottom (key word "change" in blush).
- Kept as they are (her pick): Worth stays khaki; Experience stays boxed. Storyline ground (taupe now) waits her pick: sand / onyx / ivory.
- Deploys need her approval in Vercel → Deployments (commits are by Claude).

## NEW PALETTE + HOME TRANSITIONS · LIVE (29 Nov, late)
- Her decision ("too much green, dull"): NEW colours measured from her card (docs/06-design/refs/): olive #6F6B57 · sand #D4BBA4 · rose #AF837A · taupe #765744 · ivory #E7D5C3 + 2 textures (leaf-shadow wall, green onyx; public/textures/).
- Her rule: the new colours are ONLY for transitions between blocks and simple icons. Cards and pages keep their colours.
- Built (her yes): Boutique teaser on a leaf-shadow wall band · My storyline on a taupe band · sensation-map icons rose · Our Philosophy caps line apricot, bold, bigger (her pick A).
- QA (visual QA editor, desktop + phone): fixed the Storyline title that turned cream on the taupe band; rose icon line a little firmer.
- OPEN: leaf-wall texture is only 736 px wide (soft on desktop) → ask her for a bigger file · "coveted" in Storyline is the same colour as its line (key-word rule) → ask her · SAMA transitions plan docs/06-design/sama-transitions-gap-29nov.md waits her yes (top 5: mouth-speaks curtain, Boutique curtain, name khaki strip, full-width Experience, Worth on linen) · claude.ai preview link refreshed 15:36 UTC 29 Nov (same link).

## VISUAL QA OF THE 29 NOV HOME · DONE (29 Nov, later session)
Checked on a local production build, desktop 1440 + phone 390, with browser checks and the visual QA editor. All 9 changes are on Home.
- FIXED (bug): the "1B" number and the signature "Yumna Aboughaly" never appeared. Fully clipped elements never count as "on screen", so they are now watched through their parent (public/js/sama.js).
- FIXED (motion plan gaps): the "+" arrives 0.5 s after the 1B curtain · the 1B hairline draws · Protocol numerals turn cream when their line ends · the film starts playing when its frame has opened · the Experience dot fill pauses on hover/touch.
- FIXED (her key-word rule): "between us" in the Whisper sent card is now blush #E8C4B8 (it was almost the same as the line) · "tonight" in the Longevity card is now terracotta.
- CHANGED (timing): the 1B heading comes in at 0.7 s (the plan said 1.6 s, which left an empty dark band while people scroll).
- WAITS HER: Film → Boutique → Experience → Storyline → Every age are 5 cream blocks in a row (her Home colours, so not touched). Also: "Ask another" words.

## NEXT CHAT · START HERE (29 Nov, end of session)
Live: https://orarito.vercel.app (auto-deploys from main). Read CLAUDE.md "Decisions taken" (29 Nov entries) first.
DONE today on Home (all pushed): every section back · 4 rituals in a seamless loop · Our Philosophy at the top (caps line apricot) + Longevity banner · Pink in the sink + Seen merged (banner first, chips after, old animations kept) · quiz entry under the contrast · Whisper It once, last, WORKING (Supabase) with a sage confirmation card · 10 SAMA motion additions (docs/06-design/motion-plan-29nov.md) · buttons → Ritual hub.
NOT DONE / NEXT, in order:
1. ✅ Visual QA done (see the block above). Open: the 5 cream blocks in a row (her decision).
2. Photo plan (docs/07-images/photo-plan-29nov.md, visual director) → she sends docs/07-images/CHATGPT-PROMPT-photo-plan-review-29nov.md to ChatGPT → prompts → she generates in Flow.
3. Daily Ritual v2 from ChatGPT (prompt docs/05-content/CHATGPT-PROMPT-task1b-daily-ritual-v2-hyaluronic-29nov.md) → fact-check → her yes → build page → hero + first card link to it.
4. Hyaluronic acid Home section (after the Boutique teaser) + Boutique HA page (copy from ChatGPT).
5. Waiting her yes: email boxes → Supabase with "Saved. We'll be in touch." · "Ask another" button words · Make automation (Whisper → email) · domain (orarito.com taken; buy via Vercel → Domains).

- LIVE: https://orarito.vercel.app (Vercel, Prototype Mode, password = PROTOTYPE_PASSWORD in Vercel env; she holds it). Auto-deploys on every push to main.
- Supabase project (Mumbai, free) with table whisper_questions (insert-only for visitors, grant insert to anon added). Whisper It form WORKS on the live site (tested by her 29 Nov). She reads questions in Supabase → Table Editor → whisper_questions. Email notification (Resend) not done yet. Thank-you line "Received. It stays between us." APPROVED by her 29 Nov (shown in a sage card in place of the box).
- Own repo yumii25/orarito. Team = 10 agents (+ site architect). Writing is shared with ChatGPT (master prompt docs/05-content/CHATGPT-MASTER-PROMPT-writing-tasks-29nov.md; drafts in docs/05-content/chatgpt/).
- Home PUBLISHED (her yes): 4 signature rituals · Our Philosophy + longevity moved up (boutique-wall photo, also kept in Experience) · Whisper It once · Experience 3 places.
- Daily Ritual: ChatGPT v1 saved; her decisions recorded in CLAUDE.md; ChatGPT writing v2 (hyaluronic acid as the hero, Mouth Loob way) via docs/05-content/CHATGPT-PROMPT-task1b-daily-ritual-v2-hyaluronic-29nov.md.
- Structure: ChatGPT review saved (docs/04-structure/chatgpt-structure-review-v1-29nov.md). Found: hero button → 21-Day and first card → Smile Profile quiz, so neither opens her routine. Fix = Daily Ritual page + both links to it: WAITS her yes.
- Waiting her: yes to the Daily Ritual page + links; the 10-section Home proposal (moves approved sections to Ritual); adult toothpaste amount.


Preview link: https://claude.ai/artifact/KWLaKFbcKwEddHqR2cbvfA
Rule: nothing moves to "Built" without (1) words approved by her, (2) the editorial director, (3) the visual QA editor.

## 0 · THE STRUCTURE (her words, 28 Nov late, decided)
- **Oral boutique = the THINGS we use:** toothpaste, toothbrushes, floss, interdental (dental) brushes, water flossers, mouthwash… every tool of the routine lives here.
- **Ritual = the WAY of doing it:** the method and the habits (how, when, in which order). ALL methods live here: the right brushing, the right flossing, every technique (her words, 28 Nov late). ALSO the "how to deal with" pages: bad breath, dry mouth, bleeding gums, sensitivity (her words: "it can be with rituals").
- **Oral Lab = the SCIENCE beyond the mouth:** the oral microbiome and the relation of the mouth to the rest of the body.

## 1 · What is on the site now (her approved 19:22 version)
| Tab | Section | Status |
|---|---|---|
| Home | Whole page (hero, carousel of 7 cards, colour table, Whisper) | ✅ Approved · built |
| Home | Line under the hero → Awareness quiz | 🟡 Temporary, placement waits her |
| Ritual | Hub with 6 cards | ✅ Built |
| Ritual | Toothpaste · Brush (Gum-Line Method) · Floss (The Space Between) · Mouthwash & HA · Miswak · Oils | 🟡 Built · words "draft, ready to build", her final yes not recorded |
| Oral Lab | "Your gums and your body" | ✅ Text approved · built |
| Oral Lab | GLP-1 article · Sensitivity article | 🟡 Built · waits her yes |
| Quiz | Awareness quiz (9 questions) | 🟡 Built · waits her yes |
| Oral boutique | — | ⬜ "Coming soon" |

## 2 · What is still to be written (in this order)
| # | Section | Status | Next step |
|---|---|---|---|
| 1 | Your Smile Profile | 📝 Words v2 written, waits her yes | She reads v2 → yes/changes → build |
| 2 | The 21-Day Smile Ritual | ⬜ Titles only | Writer drafts words |
| 3 | Oral boutique: Toothpaste · Between the teeth · Mouthwash | ⬜ Evidence only (core-01..03); long chapters + The Edit taken off the preview, saved | Rewrite in the BENEFIT CARD SHAPE + "Texture Portrait" photos |
| 4 | Ritual: how to deal with bleeding · bad breath · dry mouth · sensitivity | ⬜ Not written (sensitivity article exists in Oral Lab, to move) | Evidence writer |
| 5 | Whisper It page | ⬜ Idea approved, page not written | Writer |
| 6 | About + Who writes and reviews | ⬜ Not written | Writer |
| 7 | Legal pages + medical disclaimer | ⬜ Not written | Later in this list |
| 8 | Arabic for everything | ⬜ After English is final | Arabic creative director |

## 3 · Delayed until after launch
Membership · newsletter name · articles (diabetes, microbiome, ageing, bleeding gums) · Your mouth by moment · sensation map · tool reminders · Compare with what I have · ingredient library · search · Did we test it · filters · visit sheet · Lama · investor page.

## 4 · Waiting for HER decision
1. Braces & aligners hub + ortho track in the 21 days: before launch or later?
2. Merge this branch into main.
3. Clinical answers listed at the end of core-01..03 (stannous naming, charcoal signs, herbal with fluoride, ppm amounts…).
4. Photos for the Texture Portrait (prompts ready: docs/07-images/the-edit-texture-portrait-prompts-28nov.md).

## 5 · Tomorrow
Start with #1 Smile Profile: words first.
