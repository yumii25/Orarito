// Single source for names that may change (brief §1, "Later").
export const BRAND_NAME = "Orarito";
// Share picture for WhatsApp/Facebook/X link previews (approved set, 30 Nov). One place, used by the layout and any page with its own title.
export const SHARE_IMAGE = { url: "/brand/orarito-share-1200x630.jpg", width: 1200, height: 630, alt: "ORARITO · Oral care is the new skincare." };
export const GUIDE_NAME = { en: "Lama", ar: "لمى" };
export const FOUNDER_NAME = "[FOUNDER_NAME]";
export const LAST_REVIEWED = "[DATE]";
export const COUNTRY = { code: "KW", currency: "KWD" }; // multi-country ready: SA/SAR next

// Prototype Mode (brief §8): on by default. Turn off only when the launch checklist passes.
export const PROTOTYPE_MODE = process.env.NEXT_PUBLIC_PROTOTYPE_MODE !== "off";

// Search engines (her order 30 Nov: friends can see the site before the public launch). Even with Prototype Mode off,
// pages stay "noindex" (Google keeps out) until NEXT_PUBLIC_ALLOW_INDEX=on is set on the day she announces.
export const ALLOW_INDEX = process.env.NEXT_PUBLIC_ALLOW_INDEX === "on";

// Arabic is HIDDEN until it is written and approved (her decision 30 Nov). false = no language switch, /ar/* redirects to /en/*.
// Set to true (or NEXT_PUBLIC_ARABIC=on in Vercel) when the Arabic pages are ready.
export const ARABIC_LIVE = process.env.NEXT_PUBLIC_ARABIC === "on";

export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

// Absolute site URL (hreflang, canonical, magic-link redirects). The domain is an open decision
// (orarito.com is taken), so it is never hard-coded: set NEXT_PUBLIC_SITE_URL once it exists.
// On Vercel previews the deployment URL is used automatically.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
  "http://localhost:3000";
