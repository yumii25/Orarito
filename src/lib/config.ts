// Single source for names that may change (brief §1, "Later").
export const BRAND_NAME = "Orarito";
export const GUIDE_NAME = { en: "Lama", ar: "لمى" };
export const FOUNDER_NAME = "[FOUNDER_NAME]";
export const LAST_REVIEWED = "[DATE]";
export const COUNTRY = { code: "KW", currency: "KWD" }; // multi-country ready: SA/SAR next

// Prototype Mode (brief §8): on by default. Turn off only when the launch checklist passes.
export const PROTOTYPE_MODE = process.env.NEXT_PUBLIC_PROTOTYPE_MODE !== "off";

export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
