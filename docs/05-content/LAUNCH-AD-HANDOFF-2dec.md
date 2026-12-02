# Orarito LAUNCH AD (motion graphic) · full handoff · 2 Dec 2026
Read this file FIRST in the new chat. It holds everything from the 1–2 Dec chat: her strategy, every decision (newest wins), what she refused and why, every picture and file used, the code, how to render, and what is open.
Branch: `claude/beautiful-rubin-avmoid` (repo yumii25/orarito). Nothing of the ad is on `main`. No paid credits were spent.

---

## 0. Status in one line
Draft 2 (17.4 s) is rendered and REFUSED by her ("don't accept the video"); she gave NO reason yet. Ask her ONE question first: what exactly is wrong (show her 2–3 frames of draft 2 and ask her to point at the spot). Do not rebuild before you know.

## 1. Her strategy (final)
- A launch TEASER for the Orarito platform (orarito.app), in ENGLISH, that makes women curious enough to go inside.
- It COPIES the ViralGrow reference EXACTLY: flow, motion, transitions, phone movement, SPEED (her words 2 Dec: "100% following the reference, an exact reverse engineering of the reference with my content, very accurate to the slides and words I chose").
- What fills it = Orarito's OWN content: the site's visuals and headlines, the campaign film, her photos. Like her DALALID motion: the client's own website is the content.
- Vogue-magazine delivery ("as Vogue launching a wellness app"). Dentist's substance: every scene gives a real answer, not a mood.

## 2. The reference
- Video: `docs/references/launch-ad/viralgrow-reference-15s.mp4` (15.06 s, 1920x1080, 60 fps, with music).
- Frame sheets: `viralgrow-reference-frames-2fps.jpg`; HyperFrames measurements in `hyperframes-measure/` (4 very fast cuts of 2–4 frames at 5.62 / 9.32 / 11.17 / 12.82 s; holds median 0.35 s, longest 1.13 s).
- Breakdown (second by second): her file `orarito-motion-reverse-engineering-and-prompt.md` (PART 1), and section 2 of `docs/05-content/reel-app-motion-1dec.md`. Key carry-overs: the pill FACES (0.5 s) are the SAME people who spin in the slot column (3.7 s); the slot STOPS on one of them; THAT card becomes the phone playing HER video (5.6 s); that phone stays centre in scene 3 and becomes the centre phone of three in scene 4 (7.6 s); icons pop 8.00 / 8.26 / 8.46; whip left 9.19–9.33; analytics card + 3 thumbnails, 2 marked wrong, 1 winner (10.0–10.8); tilted grid scrolling diagonally (11.3–12.8); grid collapses into one card → rounded square (12.8–13.1); icon → wordmark slides out → tagline → pill button + address → cursor clicks (13.1–15.06).
- Vertical rule: the reference's LEFT words go ABOVE, its RIGHT visual goes BELOW (1080x1920).

## 3. Her rules for this ad (all still valid)
1. Build tool = REMOTION (her order 1 Dec). HyperFrames only to MEASURE the reference (free commands only).
2. Her saved skill `follow-reference-exactly` applies: full inventory → reference-vs-ours table → only her changes → stills first → side-by-side check.
3. Her motion rules: `docs/method/MOTION-RULES-her-comments-and-my-mistakes.md` (stills before render; change only what she names; no white flashes; speed and rhythm first; say "I don't know").
4. NEVER: sinks, taps, running water, miswak, split/stacked photos, any photo or screen twice, text-only pages/cards, the girl holding a brush looking away (`profile-routine-01`), plain product-only brush shot (`tools-brushes-01`), the floss photo beside the phone video (`tools-between-01`), HER OWN FACE (`dr-yumna-avatar.jpg`), the flat lay with other brands (`her-photos-2dec/05`), the petri-dish video, a graph ("looks fake"), invented numbers, the word "spit" ("nobody understands it").
5. EVERYTHING VISUAL: every card = a strong photo + that section's headline from the site, readable, key word in another colour (her rule). The VISUAL DIRECTOR chooses (agent `orarito-visual-identity-director`); the FILM DIRECTOR checks the story (agent `orarito-ad-film-director`, hired 1 Dec); the WRITER owns any new words (agent `orarito-arabic-creative-director`, writes English too). Specialists decide; Claude builds.
6. ONE background for every scene: her leaf-shadow image `docs/references/launch-ad/her-photos-2dec/02-leaf-shadow-BACKGROUND.jpg` (736x1308; a bigger original from her would help). No scene gets its own colour (scene 5 once had green: refused).
7. Colours = Orarito palette only (cream #FEFCF4, ink #2A231B, mocha #6B4E37, terracotta #7F4726 for the italic key word, olive #606A4D for tab headlines, sage #969D7D = right, rose #AF837A = wrong). Fonts: Cormorant (titles), Source Sans 3 (labels), her signature font (Mrs Saint Delafield, `src/fonts/signature/signature-400.ttf`).
8. Main character = the campaign film's MIRROR WOMAN (her decision 2 Dec): NOT the grey-haired woman ("it gives the effect it is only for old ladies").
9. "For us. For all." appears ONLY on the last slide: the family portrait ALONE (every woman visible) + her SMALL signature "Until tonight, Dr. Yumna Aboughaly".
10. End card over her lounge entrance photo (`public/img/hero-room-hq.jpg` = her 01-lounge-entrance).
11. Music: none yet. She gives a track or approves a free one. Any paid tool: tool + exact price + number of outputs, then wait for her explicit yes.
12. Show her pictures, not descriptions. One question per message. Simple Egyptian Arabic. Never say "done" without proof.

## 4. Words on screen (current, from her choices; any change needs her yes)
| Scene | Words | Source |
|---|---|---|
| 1 | "The new [pill of faces] beauty ritual / is happening in your" + last word rolls skin. → hair. → nails. → *mouth.* | Home hero (approved); rolling words new (writer) |
| 2 | ORARITO / YOUR HOLISTIC ORAL CARE GUIDE / for every chapter of a woman's *life.* (set the Vogue way) | HER line, 1 Dec |
| 3 | "Your skin has a daily routine. Now your smile does *too*." | Rituals hub h1 (visual director's pick; never explicitly approved by her) |
| 4 | RITUAL "How to brush, floss, *rinse*." · ORAL BOUTIQUE "Which paste. Which brush. *Yours*." · ORAL LAB "Gums, GLP-1, sensitivity: the *why*." (tab names in olive) | writer script v3; she saw it in stills |
| 5 | "What's right. / What's *wrong?*" · card label WHAT WE WERE TOLD · tiles ✕ "Brush at night only" · ✕ "Floss instead of brushing" · ✓ RIGHT "Brush, then floss. Twice a day." | HER words; scene 5 APPROVED 1 Dec |
| 6 | "Written and reviewed by a *dentist*." + section cards with their own site headlines | site trust line (i18n.ts) |
| Family | "For us. For *all*." + "Until tonight, Dr. Yumna Aboughaly" (small) | HER |
| 7 | O icon → logo → "Oral care is the new *skincare*." → STEP INSIDE → + orarito.app → cursor click | approved 28–29 Nov |
Scripts by the writer: `docs/05-content/launch-ad-script-v1-1dec.md`, `-v2-`, `-v3-` (v3 = 25 s version; the 25 s plan was later dropped for reference speed).

## 5. Pictures and clips used in draft 2 (all copied into `ad-film/public/launch/`)
- Background: `leaf-bg.jpg` (= her 02). Glow: one sand-light glow #D4BBA4 25 %.
- Faces (pill, scene 1) and slot cards (scene 2), the same 4 women, cut from the campaign film `docs/07-images/generated/video/ORARITO-AD-FINAL-1080p-silent.mp4` and one photo: A mirror woman (film 6.8 s) `face-A.jpg` / `card-A-mirror.jpg` (LANDS) · C grey-haired woman (12.5 s) `face-C.jpg` / `card-C-grey.jpg` · B hijabi (8.6 s) `face-B.jpg` / `card-B-hijabi.jpg` · D teen with braces `teen-braces-01.jpg` → `face-D.jpg` / `card-D-teen.jpg`.
- Phone videos: `clip-mirror.mp4` (film 4.0–7.85 s, centre phone 5.6–9.3 s) · `clip-grey.mp4` (film 11.0–13.2) · `clip-boutique-hijabi.mp4` (film 16.0–18.2).
- Scene 3 cards (visual director): `ritual-lineup-wide.jpg` THE DAILY RITUAL · `smile-closeup-02.jpg` YOUR SMILE PROFILE · `tools-tongue-01.jpg` 04 · THE TONGUE · `hero-smile-01.jpg` THE 21-DAY SMILE RITUAL.
- Scene 5 tiles: `dry-mouth-night-01.jpg`, `poster-between-the-teeth.jpg`, `wet-hair-brushing.jpg`.
- Scene 6 grid (visual director, `ad-film/src/AdCards.tsx` GRID): her moodboard WHOLE `her-moodboard.jpg` · `mother-daughter-01.jpg` BRACES "Your teeth are *moving*…" (replaces her face) · `oral-lab-beakers.jpg` THE ORAL LAB · `glp1-tape-notext.jpg` ON A GLP-1? · `glp1-water-01.jpg` CHAPTER 3 · `longevity-60s-01.jpg` memory · `tools-mouthwash-01.jpg` hyaluronic acid · `hijabi-closeup-01.jpg` WHISPER IT · `lips-34.jpg` (lips-metal-brush crop) · `tools-toothpaste-01.jpg` · `ritual-oil.jpg` · `pouch-orarito.jpg` ORAL BOUTIQUE · `her-mirror-skincare-notap.jpg` (her 04, taps cropped) "time for yourself".
- Family: `group-v2.jpg` (= `docs/07-images/generated/group-every-age-v2-hq-1dec.jpg`). End: `hero-room-hq.jpg`, `logo-mocha.svg`, O icon path `ad-film/src/oPath.ts`.
- Her 5 photos of 2 Dec: `docs/references/launch-ad/her-photos-2dec/` (01 lounge · 02 leaf BACKGROUND · 03 moodboard (use WHOLE) · 04 mirror skincare with Orarito tube · 05 flat lay NOT used).
- Real site screens at phone size: `docs/references/launch-ad/site-screens/` (p01–p30 photo spots, t01–t12 page tops). Campaign film frames: `campaign-film-frames-1fps.jpg`.

## 6. History: what she refused (do not repeat)
- Storyboards v1–v6 (earlier chat): invented lines, repeated photos, not her strategy.
- Hook "With the questions women ask quietly" + rolling questions: "not the vision of the platform".
- "Oral skincare" in scene 2 → replaced by her holistic line.
- Card names alone (The Space Between, Smile Profile, 21-Day): "not understood".
- Graph in scene 5: "very fake". "Don't rinse" / "spit": not understood.
- Drifting, tilted phones: not like the reference (the reference phones slide out from behind the centre phone and stay straight).
- Video in a phone freezing: clips must be longer than their time on screen.
- Draft 1 (15 s): faces in the pill never came back; the slot landed on a ritual card and the phone showed a different woman = NOT the reference.
- Director moodboard (draft 2 v1): girl with brush looking away, plain brush, moodboard cut into tiles, scene 6 not showing the sections.
- Moodboard v2: text-only pages beside the phone, scene 6 not visual, scene 5 green background.
- Moodboard v3: her own face in scene 6 (replaced by mother + daughter).
- Draft 2 video (17.4 s): refused, reason not given yet.

## 7. Where it stands (files)
- Draft 2 video: `docs/references/launch-ad/orarito-launch-ad-draft2.mp4`; 14 check frames `draft2-check-frames.jpg`; moodboard v3 `moodboard-v3-visual-director.jpg`; scene 6 still `scene6-draft2-mother-daughter.jpg`.
- Draft 1: `orarito-launch-ad-draft1.mp4`, frames `draft1-frames-4fps.jpg`.
- Plans: film director `docs/05-content/launch-ad-director-audit-2dec.md`; visual director `docs/06-design/launch-ad-visual-direction-2dec.md`; decisions log `docs/05-content/reel-app-motion-1dec.md` (newest at the bottom win).
- Code: `ad-film/src/LaunchFull2.tsx` (draft 2), `ad-film/src/AdCards.tsx` (designed cards + grid), `ad-film/src/EndStills.tsx`, `ad-film/src/launch-index.ts` + `LaunchRoot.tsx` (separate entry; the old compositions in OraritoRoot need fonts that are missing).

## 8. How to render (free, in the cloud session)
- `cd ad-film && npm ci` (once).
- Remotion cannot download its browser here: always add `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
- Still: `npx remotion still src/launch-index.ts LaunchFull2 out.png --frame=<n>`; video: `npx remotion render src/launch-index.ts LaunchFull2 out.mp4` (about 2.5 min).
- Local site (for screenshots): `NEXT_PUBLIC_PROTOTYPE_MODE=off npx next build && npx next start -p 3401`; set localStorage `orarito_consent` to hide the cookie box.

## 9. Open with her
1. Why draft 2 is refused (the exact spot).
2. Scene 3 headline "Your skin has a daily routine…" (never got her explicit yes).
3. Her moodboard used whole contains the water-pouring tile (running water is on her never list): keep whole or not.
4. `glp1-tape-notext.jpg` licence unknown (demo only).
5. Music.
6. Products named "Orarito" (tube, box) appear in her photos while Orarito is a platform that sells nothing: her call.
