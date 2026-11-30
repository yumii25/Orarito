import type { L } from "@/lib/i18n";

// Trust & legal pages (brief §3.7). ALL DRAFT: legal pages need Kuwait legal review.
export type Page = { slug: string; title: L; body: L[]; draft: true };

export const pages: Page[] = [
  { slug: "how-we-compare", title: { en: "How we compare", ar: "كيف نقارن" }, draft: true, body: [
    { en: "We compare only differences you can verify: head motion, pressure sensor, compatible heads and their local price, battery, ingredients on the label.", ar: "نقارن فقط الفروق التي يمكن التحقق منها: حركة الرأس، حسّاس الضغط، الرؤوس المتوافقة وسعرها المحلي، البطارية، المكوّنات على الملصق." },
    { en: "We never give 'worth it' verdicts on brands. We say who a tool may suit, and the decision is yours.", ar: "لا نحكم على العلامات بأنها «تستحق» أو «لا تستحق». نقول لمن قد تناسب الأداة، والقرار لكِ." },
    { en: "Every price and availability shows the date we last checked it. Records older than 60 days say 'check price at store'.", ar: "كل سعر وتوفّر يظهر معه تاريخ آخر تحقق. والسجلات الأقدم من ٦٠ يومًا تقول «تحققي من السعر في المتجر»." },
    { en: "Facts come only from manufacturer specs, labels and local store listings. We don't copy product photos or descriptions.", ar: "المعلومات من مواصفات الشركة المصنّعة والملصقات وقوائم المتاجر المحلية فقط. لا ننسخ صور المنتجات ولا أوصافها." },
  ] },
  { slug: "terms", title: { en: "Terms of use", ar: "شروط الاستخدام" }, draft: true, body: [{ en: "[DRAFT — LEGAL REVIEW REQUIRED] Orarito is for users aged 18 and over to create an account. All content is educational.", ar: "[مسودة — تتطلب مراجعة قانونية] إنشاء حساب في Orarito متاح لمن هم في سن ١٨ عامًا فأكثر. كل المحتوى تعليمي." }] },
  { slug: "affiliate-disclosure", title: { en: "Affiliate & commission disclosure", ar: "الإفصاح عن العمولات" }, draft: true, body: [{ en: "[DRAFT — LEGAL REVIEW REQUIRED] Some store links may earn us a commission. Those links are marked and use rel=\"sponsored nofollow\". Commission never affects which products appear, their order, or what we write.", ar: "[مسودة — تتطلب مراجعة قانونية] قد نحصل على عمولة من بعض روابط المتاجر. هذه الروابط مُعلَّمة. العمولة لا تؤثر أبدًا في المنتجات التي تظهر أو ترتيبها أو ما نكتبه." }] },
  { slug: "medical-disclaimer", title: { en: "Medical disclaimer", ar: "إخلاء المسؤولية الطبية" }, draft: true, body: [{ en: "[DRAFT] Educational content, not a substitute for a dental examination. If you have pain, swelling or heavy bleeding, see a dentist.", ar: "[مسودة] محتوى تعليمي، ولا يغني عن فحص طبيب الأسنان. إذا كان لديكِ ألم أو تورّم أو نزف شديد، راجعي طبيب الأسنان." }] },
  { slug: "cookies", title: { en: "Cookie policy", ar: "سياسة ملفات الارتباط" }, draft: true, body: [{ en: "[DRAFT] We use only essential storage unless you accept analytics. Analytics are privacy-friendly and anonymous.", ar: "[مسودة] لا نستخدم إلا التخزين الضروري ما لم توافقي على التحليلات. التحليلات تحترم الخصوصية ومجهولة الهوية." }] },
  { slug: "contact", title: { en: "Contact", ar: "تواصلي معنا" }, draft: true, body: [{ en: "[PLACEHOLDER: contact email]", ar: "[نص مؤقت: البريد الإلكتروني]" }] },
];

export const pageBySlug = (s: string) => pages.find((p) => p.slug === s);
