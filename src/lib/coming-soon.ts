// Pages that still show raw [VERIFY] / [DRAFT] / [PLACEHOLDER] markers (scan of the built site, 30 Nov 2026).
// Her decision 30 Nov: they open the clean "Coming soon" page until their content is written and approved.
// Remove a path from this list once its page is clean (re-scan: grep the build output for the markers).
export const COMING_SOON = new Set<string>([
  "/en/p/how-we-compare", "/ar/p/how-we-compare", // her rule 30 Nov: "How we compare" was never really written (benefits + ingredients + research); Coming soon until the writer's v1 is approved
  "/ar/admin",
  "/ar/braces",
  "/ar/health/bad-breath",
  "/ar/health/keep-your-teeth-as-you-age",
  "/ar/health/sensitivity",
  "/ar/health/stains",
  "/ar/p/affiliate-disclosure",
  "/ar/p/contact",
  "/ar/p/cookies",
  "/ar/p/medical-disclaimer",
  "/ar/p/terms",
  "/en/admin",
  "/en/braces",
  "/en/guide/tool-hygiene",
  "/ar/guide/tool-hygiene",
  "/en/health/bad-breath",
  "/en/health/keep-your-teeth-as-you-age",
  "/en/health/stains",
  "/en/p/affiliate-disclosure",
  "/en/p/contact",
  "/en/p/cookies",
  "/en/p/medical-disclaimer",
  "/en/p/terms",
]);

