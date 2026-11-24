"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/config";

type Need = "fresh" | "sensitive" | "procedure" | "dry" | "gums";
const needs: [Need, string, string][] = [
  ["fresh", "Daily freshness", "انتعاش يومي"],
  ["sensitive", "Sensitive teeth", "أسنان حساسة"],
  ["procedure", "After a procedure", "بعد إجراء"],
  ["dry", "Dry mouth", "جفاف الفم"],
  ["gums", "Gum care", "العناية باللثة"],
];
const answers: Record<Need, { en: string; ar: string; therapeutic?: boolean; link?: string }> = {
  fresh: { en: "A daily mouthwash (for example with fluoride or CPC) can add freshness and support. It is never a substitute for brushing and cleaning between your teeth. Use it at a different time from brushing.", ar: "الغسول اليومي (مثلًا بالفلورايد أو CPC) يضيف انتعاشًا ودعمًا، ولا يغني أبدًا عن التفريش والتنظيف بين الأسنان. استخدميه في وقت غير وقت التفريش.", link: "ingredients/cpc" },
  sensitive: { en: "Sensitivity mouthwashes are usually based on potassium nitrate and/or fluoride. A sensitivity toothpaste is often the first step.", ar: "غسولات الحساسية تعتمد غالبًا على نترات البوتاسيوم و/أو الفلورايد. ومعجون الحساسية كثيرًا ما يكون الخطوة الأولى." },
  procedure: { en: "After oral surgery or during gum treatment, a dentist may prescribe a therapeutic rinse such as chlorhexidine, for a limited period. It can stain teeth and change taste, and its timing with toothpaste matters.", ar: "بعد جراحة في الفم أو أثناء علاج اللثة، قد يصف الطبيب غسولًا علاجيًا مثل الكلورهيكسيدين لفترة محدودة. قد يصبغ الأسنان ويغيّر الطعم، وتوقيته مع المعجون مهم.", therapeutic: true },
  dry: { en: "Choose an alcohol-free formula made for dry mouth. Sip water often, and talk to your doctor about medicines that may cause dryness, including GLP-1.", ar: "اختاري تركيبة خالية من الكحول مخصّصة لجفاف الفم. اشربي الماء كثيرًا، وتحدثي مع طبيبك عن الأدوية التي قد تسبب الجفاف ومنها GLP-1.", link: "dry-mouth" },
  gums: { en: "Daily gum care starts with brushing the gum line and cleaning between teeth. Some rinses add support; hyaluronic acid products are being studied for comfort. Bleeding that persists needs a check-up.", ar: "العناية اليومية باللثة تبدأ بتفريش خط اللثة والتنظيف بين الأسنان. بعض الغسولات تضيف دعمًا، ومنتجات حمض الهيالورونيك تُدرس لراحة اللثة. النزف المستمر يحتاج فحصًا.", link: "hyaluronic-acid" },
};

export function MouthwashHelper({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [n, setN] = useState<Need | null>(null);
  const a = n ? answers[n] : null;
  return (
    <section className="bg-linen panel p-6 grid gap-4" aria-labelledby="mw">
      <h2 id="mw" className="font-display text-[28px]">{en ? "Which mouthwash fits my situation?" : "أي غسول يناسب حالتي؟"}</h2>
      <div className="flex flex-wrap gap-2" role="group">{needs.map(([k, e, ar]) => <button key={k} aria-pressed={n === k} onClick={() => setN(k)} className="chip">{en ? e : ar}</button>)}</div>
      {a && (
        <div className="grid gap-3" aria-live="polite">
          <p className="text-[17px] leading-relaxed">{en ? a.en : a.ar}</p>
          {a.link && <Link href={`/${locale}/guide/${a.link}`} className="underline">{en ? "Read more" : "اقرئي المزيد"}</Link>}
          <p className="text-[15px] text-olive">{a.therapeutic ? (en ? "Use therapeutic rinses only as your dentist prescribes. Exact strength and duration: [DENTIST TO WRITE]." : "استخدمي الغسولات العلاجية فقط كما يصفها طبيبك. التركيز والمدة: [تكتبه الطبيبة].") : (en ? "If in doubt, ask your dentist." : "إن كنتِ مترددة، اسألي طبيبك.")}</p>
        </div>
      )}
    </section>
  );
}
