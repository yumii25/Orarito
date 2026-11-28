import type { Locale } from "./config";

export type L = { en: string; ar: string };
export const t = (l: L, locale: Locale) => l[locale];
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
    en: "Reviewed by [FOUNDER_NAME], Dentist · Last reviewed [DATE]",
    ar: "راجعته [FOUNDER_NAME]، طبيبة أسنان · آخر مراجعة [DATE]",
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
