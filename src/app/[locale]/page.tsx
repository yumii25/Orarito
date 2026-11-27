import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img } from "@/content/images";
import { articleBySlug } from "@/content/articles";
import { Photo, H2, EvidenceMeter, Arrow } from "@/components/bits";
import { FoundingMembers } from "@/components/Forms";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const L = (p: string) => `/${locale}/${p}`;

  const chips: [string, string, string][] = [
    ["Bleeding gums", "لثتي تنزف", "health/bleeding-gums"],
    ["Sensitivity", "حساسية", "health/sensitivity"],
    ["Not feeling fresh", "فمي لا يشعر بالانتعاش", "health/bad-breath"],
    ["Stains", "بقع واصفرار", "health/stains"],
    ["Dry mouth", "جفاف الفم", "health/glp1-weight-loss-and-your-mouth"],
    ["Braces & aligners", "تقويم وشفافات", "braces"],
  ];
  const evidence = ["glp1-weight-loss-and-your-mouth", "gums-and-diabetes", "oral-microbiome"].map((s) => articleBySlug(s)!);

  return (
    <>
      {/* 1. Hero: the reveal */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[540px] max-h-[860px] md:mx-auto md:max-w-5xl md:mt-4 md:panel overflow-hidden">
          <Photo image={img.hero} locale={locale} priority sizes="100vw" className="object-[50%_70%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/30 to-transparent" />
          <div className="absolute inset-x-0 top-0 p-7 md:p-12 text-center grid gap-3">
            <p className="reveal-1 font-display text-[30px] md:text-[46px] leading-tight">
              {en ? "Your skincare routine has five steps…" : "روتين بشرتك فيه خمس خطوات…"}
            </p>
            <p className="reveal-2 font-display text-[34px] md:text-[54px] leading-tight text-olive-dark italic">
              {en ? "…and your mouth? One?" : "…وفمك؟ خطوة واحدة؟"}
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-2xl px-6 pt-8 grid gap-5 text-center reveal-3">
          <p className="text-[17px] leading-relaxed text-muted">
            {en
              ? "Understand your mouth the way you understand your skin: one correct step you can do tonight, explained by a dentist, in your language."
              : "اعرفي فمكِ كما تعرفين بشرتك: خطوة واحدة صحيحة تطبّقينها الليلة، بشرح طبيبة أسنان، وبلغتك."}
          </p>
          {en && (
            <p lang="ar" dir="rtl" className="font-ar-display text-[24px] text-olive">
              اعرفي فمكِ كما تعرفين بشرتك. <Link href="/ar/" className="text-[15px] underline underline-offset-4 font-normal" hrefLang="ar">الموقع بالعربية</Link>
            </p>
          )}
          <div className="grid gap-3 sm:flex sm:justify-center">
            <Link href={L("ritual")} className="btn-primary">{en ? "Start the 21-day ritual · tonight's step is ready" : "ابدئي طقس الـ٢١ يومًا · خطوة الليلة جاهزة"}</Link>
            <Link href={L("routine")} className="btn-secondary">{en ? "My routine in two minutes" : "روتيني في دقيقتين"}</Link>
          </div>
        </div>
      </section>

      {/* 2. Tonight's story (rotating) */}
      <section className="mx-auto max-w-5xl px-4 pt-14" aria-labelledby="story">
        <p id="story" className="px-2 mb-3 text-[13px] text-muted">{en ? "Tonight's story · " : ""}<span lang="ar">قصة الليلة</span></p>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={L("show-me-how/between-the-teeth")} className="bg-linen panel overflow-hidden grid hover:bg-palesage">
            <div className="h-56"><Photo image={img.tBetween} locale={locale} /></div>
            <div className="p-6 grid gap-2">
              <span className="text-[12px] text-olive">{en ? "Between the teeth · 3 min" : "ما بين الأسنان · ٣ دقائق"}</span>
              <h3 className="font-display text-[24px] leading-snug">{en ? "A company the size of Dyson spent six years on the space between two teeth. How are you caring for it?" : "شركة بحجم دايسون قضت ست سنوات على المسافة بين سنّين. فكيف تعتنين أنتِ بها؟"}</h3>
              <span className="flex items-center gap-2 text-[15px]">{en ? "Show me how" : "ورّيني الطريقة"} <Arrow locale={locale} /></span>
            </div>
          </Link>
          <Link href={L("guide/hyaluronic-acid")} className="bg-linen panel overflow-hidden grid hover:bg-palesage">
            <div className="h-56"><Photo image={img.tRinse} locale={locale} /></div>
            <div className="p-6 grid gap-2">
              <span className="text-[12px] text-olive">{en ? "Ingredient · 4 min" : "مكوّن · ٤ دقائق"}</span>
              <h3 className="font-display text-[24px] leading-snug">{en ? "Hyaluronic acid, from your serum to your mouth: what it can and can't do." : "حمض الهيالورونيك، من سيرومك إلى فمك: ما يستطيعه وما لا يستطيعه."}</h3>
              <span className="flex items-center gap-2 text-[15px]">{en ? "Read the evidence" : "اقرئي الأدلة"} <Arrow locale={locale} /></span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Concern chips */}
      <section className="mx-auto max-w-5xl px-6 pt-14 grid gap-4" aria-labelledby="chips">
        <H2 id="chips">{en ? "Got a question?" : "عندكِ سؤال؟"}</H2>
        <div className="flex flex-wrap gap-2">
          {chips.map(([e, a, href]) => <Link key={href} href={L(href)} className="chip hover:bg-linen">{en ? e : a}</Link>)}
        </div>
      </section>

      {/* 4. My shelf teaser */}
      <section className="mx-auto max-w-5xl px-4 pt-14">
        <Link href={L("shelf")} className="grid md:grid-cols-[1fr_280px] bg-palesage panel overflow-hidden hover:brightness-[.98]">
          <div className="p-7 grid gap-3 content-center">
            <span className="text-[12px] text-olive-dark">{en ? "My tools" : "My tools"}</span>
            <H2>{en ? "Save your tools once" : "احفظي أدواتكِ مرة واحدة"}</H2>
            <p className="leading-relaxed">{en ? "We'll tell you which replacement head fits your brush, where to find it in Kuwait, and when to change it." : "نخبركِ بالرأس المتوافق مع فرشاتكِ، وأين تجدينه في الكويت، ومتى تغيّرينه."}</p>
            <span className="flex items-center gap-2 text-[15px]">{en ? "Open my tools" : "My tools"} <Arrow locale={locale} /></span>
          </div>
          <div className="h-56 md:h-auto"><Photo image={img.tHeads} locale={locale} /></div>
        </Link>
      </section>

      {/* 5. The one dark section: evidence */}
      <section className="mt-14 bg-olive text-cream">
        <div className="mx-auto max-w-5xl px-6 py-12 grid md:grid-cols-[1fr_1.2fr] gap-8">
          <div className="grid gap-4 content-start">
            <span className="text-[12px] text-on-olive-muted">{en ? "Mouth & health" : "فمي وصحتي"}</span>
            <h2 className="font-display text-[30px] md:text-[38px] leading-tight">{en ? "What research shows, and what isn't settled yet" : "ما تثبته الأبحاث، وما لا يزال غير محسوم"}</h2>
            <div className="h-64 panel overflow-hidden hidden md:block"><Photo image={img.sixties} locale={locale} /></div>
          </div>
          <ul className="grid content-start">
            {evidence.map((a, i) => (
              <li key={a.slug} className={`border-t border-olive-dark ${i === evidence.length - 1 ? "border-b" : ""}`}>
                <Link href={L(`health/${a.slug}`)} className="grid gap-2 py-5 hover:opacity-90">
                  <span className="text-[17px] leading-relaxed">{t(a.question, locale)}</span>
                  <span className="flex flex-wrap gap-4 items-center">
                    <EvidenceMeter level={a.level} locale={locale} dark />
                    <span className="text-[12px] text-on-olive-muted">{a.minutes} {en ? "min" : "دقائق"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Every age, one ritual */}
      <section className="mx-auto max-w-5xl px-4 pt-14">
        <div className="relative panel overflow-hidden h-[360px] md:h-[520px]">
          <Photo image={img.group} locale={locale} sizes="(min-width: 1024px) 1024px, 100vw" className="object-[30%_60%]" />
          <div className="absolute inset-x-0 top-0 p-7 md:p-10 bg-gradient-to-b from-cream/85 to-transparent">
            <h2 className="font-display text-[30px] md:text-[44px] leading-tight max-w-lg">{en ? "Every age. One ritual." : "كل الأعمار. طقس واحد."}</h2>
            <p className="text-[15px] max-w-md mt-2">{en ? "Keeping your own teeth, and eating comfortably as the years go by, starts with a step tonight." : "أن تحتفظي بأسنانك وتأكلي براحة مع مرور السنين يبدأ بخطوة الليلة."}</p>
          </div>
        </div>
      </section>

      {/* 6. Trust strip */}
      <section className="mx-auto max-w-5xl px-6 pt-12 grid md:grid-cols-3 gap-5">
        {[
          [en ? "Every piece reviewed by a dentist, with sources and dates." : "كل معلومة مراجَعة من طبيبة أسنان، ومعها مصدرها وتاريخ آخر مراجعة.", "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"],
          [en ? "Verifiable differences only. The decision is yours." : "نقارن الفروق التي يمكن التحقق منها، والقرار لكِ.", "M4 12h16M12 4v16"],
          [en ? "No company can pay to change a comparison." : "لا تستطيع أي شركة أن تدفع لتغيير مقارنة.", "M4 12a8 8 0 1016 0 8 8 0 10-16 0M8 12h8"],
        ].map(([text, d]) => (
          <div key={text} className="flex gap-3 items-start">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F6B4B" strokeWidth="1.4" aria-hidden="true" className="shrink-0"><path d={d} /></svg>
            <p className="text-[15px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-12">
        <FoundingMembers locale={locale} />
      </section>
    </>
  );
}
