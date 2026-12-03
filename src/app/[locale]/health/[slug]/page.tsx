import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { articles, articleBySlug } from "@/content/articles";
import { stepBySlug } from "@/content/steps";
import { img } from "@/content/images";
import { Photo, Slot, Byline, EvidenceMeter, Num } from "@/components/bits";
import labArticles from "@/content/lab-articles.json";
import { LabArticle, type LabArticleT } from "@/components/Guide";
import { HormoneGateway } from "@/components/HormoneGateway";
// 3 Dec: Oral Lab "The Oral Hormone Gateway" (Claude Design v1.3, her yes). English only for now (Arabic copy not written).
const HORMONES_SLUG = "hormones";
const lab = labArticles as LabArticleT[];

const heroFor: Record<string, keyof typeof img> = {
  "glp1-weight-loss-and-your-mouth": "glp1",
  "keep-your-teeth-as-you-age": "seventies",
  "bleeding-gums": "mirror",
  "oral-microbiome": "tTongue",
};

export function generateStaticParams() {
  return [...LOCALES.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug }))), { locale: "en" as Locale, slug: HORMONES_SLUG }];
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  if (slug === HORMONES_SLUG) {
    if (locale !== "en") notFound();
    return <HormoneGateway locale={locale} />;
  }
  // Oral Lab chapters 2 and 3 (28 Nov): new articles from the approved copy docs replace the old ones.
  const la = lab.find((x) => x.slug === slug);
  if (la && locale === "en") {
    const chapter = slug === "sensitivity" ? "Chapter 3" : "Chapter 2";
    // GLP-1: her re-coloured tape image (4:5, text in the image) shown whole on linen, like a magazine opener.
    // Sensitivity: her cold-water photo (wide, 1 Dec "Yes. This is the one"), same framed opener on cream.
    const hero = slug.startsWith("glp1") ? <div className="tex-cream py-10 md:py-14"><div className="relative mx-auto w-[min(88vw,520px)] aspect-[4/5] panel overflow-hidden shadow-[0_10px_30px_rgba(42,35,27,.14)]"><Photo image={img.glp1Tape} locale={locale} priority sizes="520px" /></div></div>
      : slug === "sensitivity" ? <div className="tex-cream py-10 md:py-14"><div className="relative mx-auto w-[min(92vw,960px)] aspect-[4/5] md:aspect-[16/9] panel overflow-hidden shadow-[0_10px_30px_rgba(42,35,27,.14)]"><Photo image={img.sensitivityCold} locale={locale} priority sizes="(max-width: 768px) 92vw, 960px" pos="62% 45%" /></div></div>
      : undefined;
    // Option C · Vogue photo spread before "The trend, and the silence" (her pen image, 28 Nov).
    const spreads = {}; // pen photo moved to the GLP-1 door on the Oral Lab page (her order 28 Nov)
    return <LabArticle a={la} locale={locale} chapter={chapter} hero={hero} spreads={spreads} />;
  }
  const a = articleBySlug(slug);
  if (!a) notFound();
  const en = locale === "en";
  const step = a.relatedStep ? stepBySlug(a.relatedStep) : undefined;
  const hero = heroFor[a.slug];
  return (
    <article className="mx-auto max-w-2xl px-6 pt-10 grid gap-8">
      <div className="grid gap-4">
        <p className="text-[13px] text-olive">{en ? "Mouth & health" : "فمي وصحتي"}</p>
        <h1 className="font-display text-[38px] md:text-[46px] leading-tight">{t(a.question, locale)}</h1>
        <Byline locale={locale} minutes={a.minutes} />
        <div className="h-72 panel overflow-hidden">{hero ? <Photo image={img[hero]} locale={locale} /> : <Slot caption={a.image} locale={locale} className="h-full" />}</div>
      </div>
      <p className="text-[20px] leading-relaxed">{t(a.shortAnswer, locale)}</p>
      <section className="grid gap-3">
        <h2 className="font-display text-[26px]">{en ? "What it means for you" : "ماذا يعني لكِ عمليًا"}</h2>
        <ol className="grid gap-3">{a.practice.map((p, i) => <li key={i} className="flex gap-3"><Num n={i + 1} /><span className="text-[17px] leading-relaxed">{t(p, locale)}</span></li>)}</ol>
      </section>
      {a.research.length > 0 && (
        <section className="bg-olive text-cream panel p-7 grid gap-5">
          <h2 className="font-display text-[26px]">{en ? "What research shows" : "ما تُظهره الأبحاث"}</h2>
          {a.research.map((r, i) => <div key={i} className="grid gap-2 border-t border-olive-dark pt-4"><EvidenceMeter level={r.level} locale={locale} dark /><p className="leading-relaxed">{t(r.claim, locale)}</p></div>)}
        </section>
      )}
      {a.notSettled.length > 0 && (
        <section className="grid gap-2"><h2 className="font-display text-[24px]">{en ? "Not yet settled" : "غير محسوم بعد"}</h2>{a.notSettled.map((n, i) => <p key={i} className="text-muted leading-relaxed">{t(n, locale)}</p>)}</section>
      )}
      <section className="c-stone panel p-6 grid gap-1"><h2 className="font-display text-[22px]">{en ? "When to see a dentist" : "متى تزورين الطبيب"}</h2><p>{t(a.seeDentist, locale)}</p></section>
      <section className="grid gap-2"><h2 className="font-display text-[22px]">{en ? "Sources" : "المصادر"}</h2><ul className="text-[14px] text-muted grid gap-1">{a.sources.map((s) => <li key={s}>{s}</li>)}</ul></section>
      {step && <Link href={`/${locale}/show-me-how/${step.slug}`} className="btn-primary justify-self-start">{en ? "Tonight's step: " : "خطوة الليلة: "}{t(step.title, locale)}</Link>}
    </article>
  );
}
