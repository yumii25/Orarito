---
name: "motion-graphics-method"
description: "Use before any motion graphic, ad video or reel built from scratch for Dr. Yumna or a client: the correct working method, what Claude cannot do, and the checks before she sees anything."
---

# Motion graphics: the right way to work

This skill is a METHOD, not a style. Every project gets its own look, decided with her. Never copy the look of an earlier project (DALALID or any other) unless she asks.

Also read before starting: `reports/campaigns/MOTION-RULES-her-comments-and-my-mistakes.md` (her past comments as rules) and the client's brand rules file if one exists.

## 1. What I CANNOT do (say it BEFORE building, never after)
1. I cannot hear. For music or voice I can only measure (tempo estimate, key estimate, loudness, gaps). I never say "it sounds good".
2. I cannot open Instagram, TikTok or YouTube from my workspace. A reference must be a file she sends (screen recording or download).
3. Timing taken from a screen recording is approximate (limited by its frame rate). I say the frame rate I measured at.
4. Effects made in code that imitate real materials (torn paper, liquid, smoke, fabric, realistic 3D) look DRAWN. I warn her first and suggest real photos or a paid generation tool instead.
5. Music made in code is a placeholder, never final quality.
6. I never clone a real person's voice. Voice comes from a real recording, or a stock voice with her credit yes.
7. Paid tools (ElevenLabs, Magnific, Higgsfield, HyperFrames cloud commands) need her yes after I state the tool, exact cost and number of outputs. HyperFrames local drafts and renders are free.
8. A full render takes about 3-4 minutes and stops if she sends a message. I say the time first and offer a fast draft.
9. CSS 3D is limited: signs and text can skew when an object turns, layers can glitch. Plan around it (turn only after text leaves, put cards as flat 2D overlays).
10. If I cannot match something in her reference, I say "I don't know" and ask. I never design a substitute.

## 2. Workflow (always in this order)

### Step 1: Brief (one message)
- One-sentence message of the video, length, aspect ratio, on-screen language (client brand rules decide), sound (music, voice, silent).
- Inventory of assets: search the conversation uploads, the project folders and the repo FIRST. Ask only for what is truly missing, by name.

### Step 2: Reference analysis (when she gives one)
- Ask once: copy the whole style, or only the rhythm / selected elements?
- Extract frames densely (at least 6 fps, 15 fps around every cut). Run `hyperframes measure`. Watch to the last frame.
- Deliver a timing table: every cut and transition with its second, scene length, motion type, ease. Audio: tempo, key, energy, where the hits fall (measured, not heard).
- State what I could not see clearly.

### Step 3: Idea and words first
- Storyboard in words: scene, its job, what we see, on-screen words, seconds. Her wording is never changed; my lines are marked PROPOSAL with 2-3 options.
- Wait for her yes. An unanswered proposal is not a yes.

### Step 4: Build (HyperFrames)
- Keep the last approved version untouched; build every change in a copy.
- One scene per composition, timing in clear variables, real assets cut out cleanly from official images.
- No white flashes, blooms or wipes between scenes unless she asks: push-in + crossfade, slide or camera move. Backgrounds of overlapping scenes transparent so no white frame leaks.
- Text readable on every frame: measure contrast; if low, a soft dark band behind the words only.
- Close-ups always move (slow push, tilt, light sweep). The hero product stays on screen about 2 s or more.
- Minimal: remove what does not serve the message.

### Step 5: Check myself before she sees anything
- `hyperframes check --json`: fix every error.
- Snapshot the busiest moments and every changed second at full size and look at them.
- If there is a reference: put my frames next to the reference frames at the same seconds.
- Re-check readability after any visual change.

### Step 6: Show stills, wait
- Send stills of the changed seconds only. Wait for her OK before any render.

### Step 7: Render
- Say the time first. Kill leftover Chrome. Offer `-q draft` for a quick look; full render after her OK.

### Step 8: Sound
- Free: code-made placeholder built as ONE seamless loop (render the middle cycle of three so tails wrap, tile it, downbeat on the first visual hit), then loudness normalised.
- Before sending: measure loudness every 0.1-0.25 s to prove there are no holes or restarts.
- Quality music or voice: give the prompt and the cost; generate only after her yes, exactly the number she says.

### Step 9: Deliver honestly
One short message: what changed in the project, what is rendered, what is still missing. Never say "done" or "applied" without the rendered file.

## 3. Rules for edits
- Change ONLY what she names. If it moves anything else (length, later scenes, timing), say so before doing it.
- Re-render only the changed part when possible.
- Ambiguous ask: one short question with the two readings.

## 4. Technical notes that saved time
- Moving a whole section in time: `childTimeline.shiftChildren(offset, true)` then add it at the new start; adding a child timeline at a negative position does not shift it.
- Shifting selected tweens: loop over `getChildren(false,true,true)` and change `startTime`.
- Readability band: radial dark gradient behind the words, not over the whole frame.
- Turning 3D objects: start the turn after any sign or text has left the frame.

## 5. How to talk to her
Short Egyptian Arabic, numbered, the answer first, one question at the end. Technical words explained in everyday words.