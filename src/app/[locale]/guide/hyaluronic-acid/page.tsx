import Link from "next/link";
import type { Locale } from "@/lib/config";
import { img } from "@/content/images";
import { Photo, Byline, EvidenceMeter } from "@/components/bits";

export default async function HA({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const sec: [string, string, string, string][] = [
    ["What it is", "ما هو", "A molecule your body makes, familiar from skincare serums for holding water.", "جزيء يصنعه جسمك، مألوف من سيرومات البشرة لقدرته على الاحتفاظ بالماء."],
    ["Why it's in oral care", "لماذا في العناية بالفم", "Gels, rinses and some toothpastes use it for comfort and hydration of the gums and soft tissues.", "تستخدمه بعض أنواع الجل والغسول والمعجون لراحة اللثة والأنسجة وترطيبها."],
    ["Formats", "الأشكال", "Mouthwash, gel, spray, toothpaste.", "غسول، جل، بخاخ، معجون."],
    ["Who may consider it", "لمن قد يناسب", "People with irritated gums or a dry, sore mouth, after talking to their dentist.", "لمن لديها لثة متهيّجة أو فم جاف أو مؤلم، بعد استشارة طبيبها."],
    ["What it does not replace", "ما لا يغني عنه", "Brushing, cleaning between teeth, or treatment by a dentist.", "التفريش، والتنظيف بين الأسنان، والعلاج عند الطبيب."],
  ];
  return (
    <article className="mx-auto max-w-3xl px-6 pt-10 grid gap-8">
      <div className="grid md:grid-cols-[1fr_220px] gap-6 items-center">
        <div className="grid gap-3">
          <p className="text-[13px] text-olive">{en ? "Featured explainer" : "شرح مميّز"}</p>
          <h1 className="font-display text-[40px] leading-tight">{en ? "Hyaluronic acid in your mouth: what it can and can't do" : "حمض الهيالورونيك في فمك: ما يستطيعه وما لا يستطيعه"}</h1>
          <Byline locale={locale} minutes={4} />
        </div>
        <div className="h-64 panel overflow-hidden"><Photo image={img.tRinse} locale={locale} /></div>
      </div>
      <dl className="grid gap-5">{sec.map(([e, a, de, da]) => <div key={e} className="border-t hairline pt-3"><dt className="font-display text-[22px]">{en ? e : a}</dt><dd className="text-[17px] leading-relaxed text-muted">{en ? de : da}</dd></div>)}</dl>
      <section className="bg-olive text-cream panel p-7 grid gap-4">
        <h2 className="font-display text-[26px]">{en ? "What the evidence says" : "ماذا تقول الأدلة"}</h2>
        <div className="grid gap-2"><EvidenceMeter level="studied" locale={locale} dark /><p className="leading-relaxed">{en ? "Some studies suggest benefits for gum comfort and soft-tissue healing; evidence is still developing. [CITATION NEEDED]" : "تشير بعض الدراسات إلى فوائد لراحة اللثة والتئام الأنسجة، والأدلة ما زالت تتطور. [مصدر مطلوب]"}</p></div>
        <p className="text-on-olive-muted text-[15px]">{en ? "Not yet settled: whether daily use prevents gum disease." : "غير محسوم بعد: هل الاستخدام اليومي يقي من أمراض اللثة."}</p>
      </section>
      <div className="flex flex-wrap gap-4 text-[15px]">
        <Link href={`/${locale}/guide/mouthwash`} className="underline">{en ? "The mouthwash guide" : "دليل غسول الفم"}</Link>
        <Link href={`/${locale}/guide/ingredients/hyaluronic-acid`} className="underline">{en ? "Ingredient page" : "صفحة المكوّن"}</Link>
        <Link href={`/${locale}/health/glp1-weight-loss-and-your-mouth`} className="underline">{en ? "Dry mouth" : "جفاف الفم"}</Link>
        <Link href={`/${locale}/guide/mouthwash`} className="underline">{en ? "Where to find it in Kuwait" : "أين تجدينه في الكويت"}</Link>
      </div>
    </article>
  );
}
