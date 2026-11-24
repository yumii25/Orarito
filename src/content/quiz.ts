import type { L } from "@/lib/i18n";

// Routine quiz (brief §3.3). Questions, logic and copy are admin-editable later.
export type Option = { id: string; label: L };
export type Question = { id: string; q: L; options: Option[] };

const o = (id: string, en: string, ar: string): Option => ({ id, label: { en, ar } });

export const questions: Question[] = [
  { id: "brush", q: { en: "How often do you brush?", ar: "كم مرة تفرّشين أسنانك؟" }, options: [o("twice", "Morning and night", "صباحًا ومساءً"), o("once", "Once a day", "مرة في اليوم"), o("sometimes", "Not every day", "ليس كل يوم")] },
  { id: "between", q: { en: "Do you clean between your teeth?", ar: "هل تنظّفين بين أسنانك؟" }, options: [o("daily", "Every day", "كل يوم"), o("sometimes", "Sometimes", "أحيانًا"), o("never", "Not really", "ليس فعلًا")] },
  { id: "bleed", q: { en: "Do your gums bleed when you brush or floss?", ar: "هل تنزف لثتك عند التفريش أو الخيط؟" }, options: [o("never", "Never", "أبدًا"), o("sometimes", "Sometimes", "أحيانًا"), o("often", "Often", "كثيرًا")] },
  { id: "ortho", q: { en: "Do you wear braces or aligners?", ar: "هل تضعين تقويمًا أو شفافات؟" }, options: [o("braces", "Braces", "تقويم ثابت"), o("aligners", "Aligners", "شفافات"), o("no", "No", "لا")] },
  { id: "concern", q: { en: "What would you most like to change?", ar: "ما أكثر ما تودّين تغييره؟" }, options: [o("fresh", "My mouth doesn't feel fresh", "فمي لا يشعر بالانتعاش"), o("sensitive", "Sensitivity", "الحساسية"), o("stains", "Stains", "البقع"), o("dry", "Dry mouth", "جفاف الفم"), o("none", "Nothing in particular", "لا شيء محدد")] },
];

export type Answers = Record<string, string>;
export type Result = { priority: L; why: L; morning: string[]; evening: string[]; ortho: boolean; hub?: string };

// Result order (Typology pattern): priority → why → morning → evening → every 3 months.
export function buildRoutine(a: Answers): Result {
  const ortho = a.ortho === "braces" || a.ortho === "aligners";
  const morning = ["brushing-technique", "spit-dont-rinse"];
  const evening = ["brushing-technique", "between-the-teeth", "tongue", "spit-dont-rinse"];
  let priority: L, why: L;
  if (a.bleed === "often") {
    priority = { en: "Calm your gums", ar: "تهدئة اللثة" };
    why = { en: "You said your gums bleed often. Gentle daily cleaning at the gum line and between the teeth is the first step, and a dental check is worth booking.", ar: "ذكرتِ أن لثتك تنزف كثيرًا. التنظيف اللطيف اليومي عند خط اللثة وبين الأسنان هو الخطوة الأولى، ويستحق الأمر حجز فحص." };
  } else if (ortho) {
    priority = { en: "Clean around your braces or aligners", ar: "النظافة حول التقويم أو الشفافات" };
    why = { en: "Plaque collects around brackets and under trays. A few extra steps protect your teeth while they move.", ar: "تتجمّع البلاك حول الحاصرات وتحت القوالب. خطوات قليلة إضافية تحمي أسنانك أثناء تحرّكها." };
  } else if (a.between !== "daily") {
    priority = { en: "The space between your teeth", ar: "المسافة بين أسنانك" };
    why = { en: "You don't clean between your teeth every day yet. That's where a brush can't reach.", ar: "لا تنظّفين بين أسنانك يوميًا بعد، وهناك لا تصل الفرشاة." };
  } else if (a.brush !== "twice") {
    priority = { en: "Your evening brush", ar: "تفريش المساء" };
    why = { en: "Brushing before bed is the step that matters most. Start there.", ar: "التفريش قبل النوم هو الخطوة الأهم. ابدئي بها." };
  } else {
    priority = { en: "Refine your technique", ar: "تحسين التقنية" };
    why = { en: "Your habits are a strong base. Now it's about doing each step well.", ar: "عاداتك أساس قوي، والآن المهم إتقان كل خطوة." };
  }
  return { priority, why, morning, evening, ortho, hub: ortho ? "braces" : undefined };
}
