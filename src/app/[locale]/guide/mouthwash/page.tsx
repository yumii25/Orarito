import Link from "next/link";
import type { Locale } from "@/lib/config";
import { img } from "@/content/images";
import { Photo, Byline } from "@/components/bits";
import { MouthwashHelper } from "@/components/MouthwashHelper";

export default async function Mouthwash({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const types: [string, string, string, string][] = [
    ["Daily mouthwash", "غسول يومي", "Fluoride, CPC or essential oils. Freshness and extra support; never a substitute for brushing and cleaning between teeth.", "بالفلورايد أو CPC أو الزيوت العطرية. انتعاش ودعم إضافي، ولا يغني أبدًا عن التفريش والتنظيف بين الأسنان."],
    ["Chlorhexidine (therapeutic)", "الكلورهيكسيدين (علاجي)", "Usually for a limited period on a dentist's advice, e.g. after oral surgery or during gum treatment. Not for routine long-term use. Can stain teeth and alter taste; timing with toothpaste matters. Exact instructions: [DENTIST TO WRITE].", "عادةً لفترة محدودة بنصيحة الطبيب، مثل ما بعد جراحة الفم أو أثناء علاج اللثة. ليس للاستخدام اليومي الطويل. قد يصبغ الأسنان ويغيّر الطعم، وتوقيته مع المعجون مهم. التعليمات الدقيقة: [تكتبه الطبيبة]."],
    ["Sensitivity", "للحساسية", "Usually potassium nitrate and/or fluoride based.", "تعتمد عادةً على نترات البوتاسيوم و/أو الفلورايد."],
    ["Alcohol-free / dry mouth", "خالٍ من الكحول / لجفاف الفم", "Gentler for a dry or irritated mouth.", "ألطف على الفم الجاف أو المتهيّج."],
    ["Hyaluronic acid", "حمض الهيالورونيك", "Rinses and gels studied for soft-tissue comfort. See the explainer.", "غسولات وجل تُدرس لراحة الأنسجة. اقرئي الشرح."],
  ];
  return (
    <article className="mx-auto max-w-3xl px-6 pt-10 grid gap-8">
      <div className="grid md:grid-cols-[1fr_200px] gap-6 items-center">
        <div className="grid gap-3">
          <h1 className="font-display text-[42px] leading-tight">{en ? "The mouthwash guide" : "دليل غسول الفم"}</h1>
          <p className="text-[17px] text-muted leading-relaxed">{en ? "A mouthwash rinses; it doesn't remove plaque. Each type has a job, and some are only for a short time." : "الغسول يشطف ولا يزيل البلاك. لكل نوع دور، وبعضها لفترة قصيرة فقط."}</p>
          <Byline locale={locale} />
        </div>
        <div className="h-56 panel overflow-hidden"><Photo image={img.tRinse} locale={locale} /></div>
      </div>
      <MouthwashHelper locale={locale} />
      <ol className="grid gap-5">
        {types.map(([e, a, de, da], i) => (
          <li key={e} className="flex gap-4 border-t hairline pt-4"><span className="font-numeral text-olive text-2xl w-6">{i + 1}</span><div className="grid gap-1"><h2 className="font-display text-[22px]">{en ? e : a}</h2><p className="leading-relaxed text-muted">{en ? de : da}</p></div></li>
        ))}
      </ol>
      <Link href={`/${locale}/guide/compare/daily-vs-therapeutic-mouthwash`} className="underline">{en ? "Daily vs therapeutic: what's the difference?" : "اليومي مقابل العلاجي: ما الفرق؟"}</Link>
    </article>
  );
}
