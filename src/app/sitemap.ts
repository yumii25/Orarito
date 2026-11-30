import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { COMING_SOON } from "@/lib/coming-soon";

// Public pages for search engines (launch 30 Nov 2026). English only (Arabic hidden); Coming soon pages left out.
const PAGES = [
  "", "daily-ritual", "ritual", "rituals", "rituals/toothpaste", "rituals/toothbrush-gum-line-method", "rituals/the-space-between",
  "rituals/tongue", "rituals/mouthwash-and-hyaluronic-acid", "rituals/miswak", "rituals/natural-oils",
  "boutique", "health", "health/glp1-weight-loss-and-your-mouth", "health/sensitivity", "awareness", "p/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => `/en${p ? "/" + p : ""}`)
    .filter((p) => !COMING_SOON.has(p))
    .map((p) => ({ url: SITE_URL + p, lastModified: new Date("2026-11-30") }));
}
