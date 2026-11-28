# Demo pipeline (the claude.ai preview link)

The founder reviews the site on a claude.ai artifact: https://claude.ai/artifact/KWLaKFbcKwEddHqR2cbvfA
(slug `95dd20db-ffeb-43b4-a344-4b09cd2e1739`, title "Orarito — Home demo", shared PUBLIC: republish with
`shared_live: "public"` and `artifact_title: "Orarito — Home demo"`; call `list_files`/`get_artifact` first for the live version).

The artifact cannot run Next.js, so each page is a **static snapshot**:
1. `demo2.sh` (copy these scripts to a scratch dir `S` and set `S=` at the top; paths inside point to the old scratch dir):
   - `scripts/build-preview.sh` (static export, moves `src/middleware.ts` aside during the build; it comes back after: never commit its deletion),
   - `mkprev.sh` renames `_next` → `nx` (paths starting with `_` are reserved on artifacts) and bracket folders,
   - copies the export to `/home/user/Yummi-brand-/pv` (git-excluded) and serves it on :3300,
   - `snap.js` (Playwright) snapshots each page listed in the LIST block, `post.py` strips Next scripts, inlines CSS, makes paths relative and appends `demo-tail.html` (vanilla JS: carousels, fade-up, accordions `js/sama.js`, quiz `js/quiz.js`),
   - rewrites internal links to the snapshot file names (`mp` map); every other `/en/...` or `/ar/...` link → `coming-soon.html`.
2. Publish the changed `pv/*.html` (+ any new `nx/static/media/*` font files they reference) with `publish_files`.
3. Check only the changed spots with small screenshots (`homeqa.js`, `quizqa.js`, `qa4.js`); full audits only before launch (`imgaudit.js`).

Interactive features must work WITHOUT React in the snapshot: write them as markup + vanilla JS in `public/js/` and guard with a JS flag (`window.__x`), never a DOM attribute (snapshots keep attributes).
