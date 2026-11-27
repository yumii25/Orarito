import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img } from "@/content/images";
import { articleBySlug } from "@/content/articles";
import { Photo, EvidenceMeter } from "@/components/bits";
import { Reveal } from "@/components/Reveal";
import { HeroMedia } from "@/components/HeroMedia";
import { FoundingMembers } from "@/components/Forms";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const L = (p: string) => `/${locale}/${p}`;

  const evidence = ["glp1-weight-loss-and-your-mouth", "gums-and-diabetes", "oral-microbiome"].map((s) => articleBySlug(s)!);

  return (
    <>
      {/* SECTION 1 · Hero (approved English script, PART 3). SAMA hero: full-bleed media, centred serif headline, one pill button. */}
      <noscript><style>{".fx{opacity:1;transform:none}"}</style></noscript>
      <section className="relative isolate overflow-hidden h-[calc(100svh-5.5rem)] min-h-[600px] max-h-[920px] text-cream" aria-labelledby="hero-h">
        <HeroMedia src={img.heroRoom.src} alt={t(img.heroRoom.alt, locale)} video="/video/hero-room.mp4" />
        <div className="relative z-10 h-full mx-auto max-w-4xl px-6 flex flex-col items-center justify-end md:justify-center pb-40 md:pb-0 md:pt-[22vh] text-center">
          {en ? (
            <div className="grid justify-items-center gap-5 md:gap-6">
              <Reveal className="hidden md:block"><p className="text-[12px] tracking-[.24em]">ORAL SKINCARE · LONGEVITY</p></Reveal>
              <Reveal delay={500}>
                <h1 id="hero-h" className="font-display text-[40px] sm:text-[48px] md:text-[68px] leading-[1.08] max-w-3xl">
                  The new beauty ritual is happening in your <em>mouth</em>.
                </h1>
              </Reveal>
              <Reveal delay={650}>
                <p className="text-[16px] md:text-[18px] leading-relaxed max-w-xl">
                  Oral skincare, guided by a dentist who sees your smile as the heart of your longevity. One step tonight. Years of it to come.
                </p>
              </Reveal>
              <Reveal delay={800} className="hidden md:block"><p className="text-[12px] tracking-[.24em]">THE AESTHETIC AND WELLNESS DUO</p></Reveal>
              <Reveal delay={950}>
                <Link href={L("ritual")} className="btn-primary btn-sama">Start tonight&rsquo;s step</Link>
              </Reveal>
            </div>
          ) : (
            <Reveal>
              <h1 id="hero-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h1>
            </Reveal>
          )}
        </div>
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
