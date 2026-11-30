import type { Locale } from "./config";

export type L = { en: string; ar: string };
// Never show raw review markers to visitors (her decision 30 Nov): "[CITATION NEEDED]", "[DENTIST TO …]", "[VERIFY …]", "[DATE]"…
// are stripped at display time; the source files keep them so the team still sees what is open.
const MARKER = /\s*\[(?:[A-Z][A-Z_ ]{2,}[^\]]*|نص مؤقت[^\]]*|مصدر مطلوب[^\]]*|للتحقق[^\]]*|تكتبه[^\]]*|مسودة[^\]]*)\]/g;
export const clean = (s: string) => s.replace(MARKER, "").replace(/\s{2,}/g, " ").trim();
export const t = (l: L, locale: Locale) => clean(l[locale]);
/** Strip markers from every string inside content data (in place); drops list items that were only a marker. */
export function scrubContent<T>(x: T): T {
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return clean(v);
    if (Array.isArray(v)) return v.map(walk).filter((i) => i !== "");
    if (v && typeof v === "object") { const o = v as Record<string, unknown>; for (const k of Object.keys(o)) o[k] = walk(o[k]); return o; }
    return v;
  };
  walk(x); return x;
}
export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
export const other = (locale: Locale): Locale => (locale === "en" ? "ar" : "en");

// UI strings. Content lives in /src/content (editable in the admin later).
export const ui = {
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    routine: { en: "Ritual", ar: "الروتين" },
    shelf: { en: "My tools", ar: "My tools" },
    guide: { en: "Oral boutique", ar: "Boutique" }, // EN tab label: her yes 27 Nov; page title stays "Oral care boutique". AR label still open (creative director Q4).
    health: { en: "Oral Lab", ar: "Oral Lab" },
    main: { en: "Main navigation", ar: "التنقل الرئيسي" },
    menu: { en: "Menu", ar: "القائمة" },
  },
  switchTo: { en: "العربية", ar: "English" },
  reviewedBy: {
    en: "Written and reviewed by a dentist",
    ar: "كتبته وراجعته طبيبة أسنان",
  },
  footerDisclaimer: {
    en: "Educational content, not a substitute for a dental examination.",
    ar: "محتوى تعليمي، ولا يغني عن فحص طبيب الأسنان.",
  },
  prototype: {
    en: "Prototype · draft content · not for public use",
    ar: "نسخة تجريبية · محتوى مسودة · ليست للنشر العام",
  },
  didIt: { en: "I did it tonight", ar: "فعلتُها الليلة" },
  didItDone: { en: "Done for tonight ✓", ar: "تمّت الليلة ✓" },
  addRoutine: { en: "Add to my routine", ar: "أضيفيها إلى روتيني" },
  added: { en: "Added to your routine", ar: "أُضيفت إلى روتينك" },
  next: { en: "Next step", ar: "الخطوة التالية" },
  showMe: { en: "Show me how", ar: "ورّيني الطريقة" },
  sample: { en: "Sample data · verify before publishing", ar: "بيانات تجريبية · للتحقق قبل النشر" },
};
