import type { L } from "@/lib/i18n";

// 21-Day Smile Ritual (brief §3.1b). Each day IS a "Show me how" step.
// English nightly copy lives in challenge-nights.ts (30 Nov). Arabic shows the title only until written.
export type Day = { n: number; week: 1 | 2 | 3; title: L; step?: string };

const d = (n: number, week: 1 | 2 | 3, en: string, ar: string, step?: string): Day => ({ n, week, title: { en, ar }, step });

export const weeks: Record<1 | 2 | 3, L> = {
  1: { en: "Week 1 · Foundations", ar: "الأسبوع ١ · الأساسيات" },
  2: { en: "Week 2 · What the brush misses", ar: "الأسبوع ٢ · ما لا تصل إليه الفرشاة" },
  3: { en: "Week 3 · Gums and balance", ar: "الأسبوع ٣ · اللثة والتوازن" },
};

export const days: Day[] = [
  d(1, 1, "Brush the gum line", "نظّفي خط اللثة", "brushing-technique"),
  d(2, 1, "Two full minutes", "دقيقتان كاملتان", "brushing-technique"),
  d(3, 1, "Spit, don't rinse", "ابصقي ولا تشطفي", "spit-dont-rinse"),
  d(4, 1, "Your toothpaste, by ingredient", "معجونك حسب المكوّن"),
  d(5, 1, "The night brush matters most", "تفريش الليل هو الأهم", "brushing-technique"),
  d(6, 1, "Soft bristles, light hand", "شعيرات ناعمة ويد خفيفة", "replace-brush-head"),
  d(7, 1, "Check in: how does it feel?", "وقفة: كيف تشعرين؟"),
  d(8, 2, "Between the teeth", "بين الأسنان", "between-the-teeth"),
  d(9, 2, "Find your interdental size", "اعرفي مقاس فرشاتك البينية", "between-the-teeth"),
  d(10, 2, "Floss in a C shape", "الخيط على شكل حرف C", "between-the-teeth"),
  d(11, 2, "Your tongue", "لسانك", "tongue"),
  d(12, 2, "The back teeth", "الأسنان الخلفية"),
  d(13, 2, "After coffee", "بعد القهوة"),
  d(14, 2, "Check in: bleeding?", "وقفة: هل هناك نزف؟"),
  d(15, 3, "What mouthwash is for", "ما فائدة غسول الفم"),
  d(16, 3, "Balance, not sterilisation", "توازن لا تعقيم"),
  d(17, 3, "Dry mouth and water", "جفاف الفم والماء"),
  d(18, 3, "Hyaluronic acid, the care step", "حمض الهيالورونيك، خطوة العناية"),
  d(19, 3, "Replace your brush head", "غيّري رأس الفرشاة", "replace-brush-head"),
  d(20, 3, "Your full evening ritual", "طقسك المسائي كاملًا"),
  d(21, 3, "Day 21 self-check", "تقييم اليوم ٢١"),
];

export const selfCheck = [
  { id: "bleed", q: { en: "How often do your gums bleed when you brush or clean between your teeth?", ar: "نزف اللثة عند التفريش أو الخيط" }, options: [{ en: "Never", ar: "أبدًا" }, { en: "Sometimes", ar: "أحيانًا" }, { en: "Always", ar: "دائمًا" }] },
  { id: "tongue", q: { en: "How much coating can you see on your tongue?", ar: "طبقة على اللسان في المرآة" }, options: [{ en: "None", ar: "لا شيء" }, { en: "Light", ar: "خفيفة" }, { en: "Visible", ar: "واضحة" }] },
  { id: "breath", q: { en: "How did your breath feel when you woke up? (1 = fresh, 5 = strong)", ar: "رائحة الصباح (١ منعشة، ٥ قوية)" }, scale: true },
  { id: "clean", q: { en: "How clean does your mouth feel now? (1 = not clean at all, 5 = very clean)", ar: "إحساسك بنظافة فمك (١–٥)" }, scale: true },
] as const;

export const timeline: L[] = [
  { en: "Around day 7, some people notice their mouth feels cleaner in the morning.", ar: "حول اليوم ٧، يلاحظ بعض الناس أن فمهم أنظف صباحًا." },
  { en: "Around day 14, some people notice less bleeding when cleaning between teeth.", ar: "حول اليوم ١٤، يلاحظ بعض الناس نزفًا أقل عند التنظيف بين الأسنان." },
  { en: "Around day 21, the ritual often starts to feel automatic. Results vary.", ar: "حول اليوم ٢١، يبدأ الطقس غالبًا في أن يصبح تلقائيًا. النتائج تختلف." },
];
