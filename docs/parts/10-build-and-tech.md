# Orarito — Part 10: Build and tech
(Source of truth for this part. Updated 25 Nov 2026.)

- Build with Claude Code (not a regular chat). Handoff folder: 00-README.md, 01-website-build-prompt.md (full spec), 02-decisions-log.md, concept-screens/ (6 screens), 03-video-analyst-prompt.md (LENS), parts/ (this split).
- Stack: Next.js (App Router) + TypeScript + Tailwind; Supabase (Postgres, magic-link auth, storage, RLS); Vercel (free temporary URL for preview; free plan is non-commercial); Resend email with double opt-in; consent-gated analytics (PostHog/Plausible).
- i18n: English default (/en), Arabic (/ar, full RTL), switcher everywhere, hreflang.
- Admin: bilingual editing side by side; Draft/In review/Published; last_verified_at on product data, stale-data queue (>60 days); image_source tracking; measurement dashboard; data export/delete.
- Kuwait market research is MANDATORY before any product data (dataset + report for founder review).
- Mobile-first; WCAG 2.1 AA; Lighthouse mobile ≥90; LCP <2.5s.
- Prototype Mode on by default with a launch checklist.
- Graphify recommended once the codebase exists.
- Domain not secured (orarito.com taken by unknown owner); do not hard-code a domain.
