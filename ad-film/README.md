# Orarito ad film (Remotion) · moved from Yummi-brand-/reels-remotion on 29 Nov 2026
The Orarito campaign film and teaser, as built in the brand repo's Remotion project (same package.json, tsconfig, remotion.config).
- Entry: `src/orarito-index.ts` → `OraritoRoot` (compositions: OraritoAdFinal, OraritoHero, OraritoTeaser, OraritoTeaserV4).
- Media: `public/orarito/` (clips, stills, music). Sound made in code: `scripts/make_ad_music.py`, `scripts/make_teaser_sound.py` (teaser cues: `src/teaser-v4-timeline.json`).
- Run: `npm install`, then `npx remotion studio src/orarito-index.ts` or `npx remotion render src/orarito-index.ts <CompositionId> out.mp4`.
The site's video file stays in `public/video/` of the website.
