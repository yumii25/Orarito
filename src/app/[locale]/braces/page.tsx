import Link from "next/link";
import type { Locale } from "@/lib/config";
import { img } from "@/content/images";
import { Photo, Byline, Num } from "@/components/bits";

// Braces & aligners hub (brief §3.5d). DRAFT, to be verified by the dentist.
export default async function Braces({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const problems: [string, string, string, string, string, string][] = [
    ["Gum inflammation around brackets", "التهاب اللثة حول الحاصرات", "Plaque gets trapped around brackets and wires; gums can turn red, swollen or bleed, and sometimes overgrow.", "يعلق البلاك حول الحاصرات والأسلاك، فتحمرّ اللثة أو تتورّم أو تنزف، وقد تتضخم أحيانًا.", "Clean along the gum line and under the wire every day with a small or interdental brush.", "نظّفي يوميًا على طول خط اللثة وتحت السلك بفرشاة صغيرة أو بينية."],
    ["White spots on enamel", "بقع بيضاء على المينا", "Early mineral loss can appear as white marks around brackets.", "قد يظهر فقدان المعادن المبكر كبقع بيضاء حول الحاصرات.", "Fluoride toothpaste, spit don't rinse, and fluoride mouthwash as your dentist advises.", "معجون بالفلورايد، وابصقي ولا تشطفي، وغسول بالفلورايد كما يوصي طبيبك."],
    ["Food trapped and bad breath", "انحشار الطعام ورائحة الفم", "Food collects around appliances.", "يتجمّع الطعام حول الأجهزة.", "Rinse with water after meals and clean before bed.", "اشطفي بالماء بعد الأكل ونظّفي قبل النوم."],
    ["Irritation and ulcers", "التهيّج والتقرحات", "Brackets and wires can rub cheeks and lips.", "قد تحتك الحاصرات والأسلاك بالخدود والشفاه.", "Orthodontic wax over the rough spot.", "شمع التقويم فوق المكان المزعج."],
    ["Aligners: trapped plaque and dry mouth", "الشفافات: بلاك محبوس وجفاف", "Plaque and saliva sit under trays; trays can stain; attachments need cleaning.", "يبقى البلاك واللعاب تحت القوالب، وقد تتصبّغ، والمرفقات تحتاج تنظيفًا.", "Remove trays to eat or drink anything but water; brush teeth and clean trays before putting them back.", "انزعي القوالب لتأكلي أو تشربي أي شيء غير الماء، ونظّفي أسنانك والقوالب قبل إعادتها."],
  ];
  const tools: [string, string][] = [
    ["Interdental brushes (sizes for under the wire)", "فرش بينية (مقاسات لما تحت السلك)"],
    ["Orthodontic (V-trim) toothbrush", "فرشاة تقويم بقصّة V"],
    ["Single-tuft brush", "فرشاة أحادية الخصلة"],
    ["Floss threaders / super floss", "خيط بإبرة / خيط خاص"],
    ["Water flosser with orthodontic tip", "خيط مائي برأس للتقويم"],
    ["Fluoride toothpaste and mouthwash (as your dentist advises)", "معجون وغسول بالفلورايد (كما يوصي طبيبك)"],
    ["Orthodontic wax", "شمع التقويم"],
    ["Aligners: soft brush, cleaning tablets or foam, case, chewies", "للشفافات: فرشاة ناعمة، أقراص أو رغوة تنظيف، علبة، علكة الضغط"],
  ];
  return (
    <article className="mx-auto max-w-4xl px-6 pt-10 grid gap-12">
      <section className="grid md:grid-cols-[1.1fr_1fr] gap-8 items-center">
        <div className="grid gap-3">
          <p className="text-[13px] text-olive">{en ? "Braces & aligners care" : "العناية بالتقويم والشفافات"}</p>
          <h1 className="font-display text-[42px] leading-tight">{en ? "Your teeth are moving. Let's keep them healthy on the way." : "أسنانك تتحرك. لنحافظ على صحتها في الطريق."}</h1>
          <Byline locale={locale} minutes={6} />
        </div>
        <div className="h-80 panel overflow-hidden"><Photo image={img.motherDaughter} locale={locale} pos="50% 40%" /></div>
      </section>

      <section className="grid gap-5">
        <h2 className="font-display text-[30px]">{en ? "1. What treatment does to your gums and teeth" : "١. ماذا يفعل العلاج بلثتك وأسنانك"}</h2>
        {problems.map(([e, a, we, wa, pe, pa], i) => (
          <div key={e} className="grid md:grid-cols-[160px_1fr] gap-4 border-t hairline pt-4">
            <div className="img-slot h-28 panel !rounded-[20px]"><span>{en ? "Fine-line illustration" : "رسم خطي"}</span></div>
            <div className="grid gap-1">
              <h3 className="font-display text-[22px] flex gap-2"><Num n={i + 1} />{en ? e : a}</h3>
              <p className="text-muted"><span className="text-ink">{en ? "Why: " : "السبب: "}</span>{en ? we : wa}</p>
              <p className="text-muted"><span className="text-ink">{en ? "Prevent it: " : "الوقاية: "}</span>{en ? pe : pa}</p>
              <p className="text-[14px] text-olive">{en ? "Contact your orthodontist if it doesn't settle in a week or two. [DENTIST TO CONFIRM]" : "تواصلي مع طبيب التقويم إذا لم يتحسن خلال أسبوع أو اثنين. [تأكيد من الطبيبة]"}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-4">
        <h2 className="font-display text-[30px]">{en ? "2. The orthodontic routine" : "٢. روتين التقويم"}</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {[[en ? "Morning" : "الصباح", "brushing-technique"], [en ? "After meals" : "بعد الأكل", "between-the-teeth"], [en ? "Evening" : "المساء", "spit-dont-rinse"]].map(([l, s]) => (
            <Link key={l} href={`/${locale}/show-me-how/${s}`} className="bg-linen panel p-5 hover:bg-palesage"><span className="font-display text-[22px]">{l}</span><span className="block text-[14px] text-muted">{en ? "Show me how" : "ورّيني الطريقة"}</span></Link>
          ))}
        </div>
        <p className="text-[14px] text-muted">{en ? "[PLACEHOLDER] Orthodontic-specific step videos to be filmed. The 21-day ritual has an orthodontic track." : "[نص مؤقت] فيديوهات خطوات التقويم ستُصوَّر. ولطقس الـ٢١ يومًا مسار للتقويم."}</p>
      </section>

      <section className="grid md:grid-cols-[1fr_260px] gap-6">
        <div className="grid gap-3">
          <h2 className="font-display text-[30px]">{en ? "3. The tools" : "٣. الأدوات"}</h2>
          <ol className="grid gap-2">{tools.map(([e, a], i) => <li key={e} className="flex gap-3 border-t hairline pt-2"><Num n={i + 1} /><span>{en ? e : a}</span></li>)}</ol>
          <Link href={`/${locale}/guide/braces-aligners`} className="underline">{en ? "Compare tools and find them in Kuwait" : "قارني الأدوات واعرفي أين تجدينها في الكويت"}</Link>
        </div>
        <div className="h-80 panel overflow-hidden"><Photo image={img.tOrtho} locale={locale} /></div>
      </section>

      <section className="grid gap-3">
        <h2 className="font-display text-[30px]">{en ? "4. Special notes" : "٤. ملاحظات خاصة"}</h2>
        <ul className="grid gap-2 text-muted">
          <li>{en ? "Whitening during treatment: ask your orthodontist first. [DENTIST TO WRITE]" : "التبييض أثناء العلاج: اسألي طبيب التقويم أولًا. [تكتبه الطبيبة]"}</li>
          <li>{en ? "A bracket breaks: cover sharp edges with wax and call your orthodontist." : "انكسرت حاصرة: غطّي الحواف الحادة بالشمع واتصلي بطبيب التقويم."}</li>
          <li>{en ? "After braces: wear your retainer exactly as instructed." : "بعد التقويم: البسي المثبّت تمامًا كما طُلب منكِ."}</li>
        </ul>
      </section>
    </article>
  );
}
