import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { articles } from "@/content/articles";
import { img } from "@/content/images";
import { Photo, H1, EvidenceMeter } from "@/components/bits";

export default async function Health({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const live = articles.filter((a) => a.status === "draft");
  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 grid gap-10">
      <section className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div className="grid gap-3">
          <H1>{en ? "Mouth & health" : "فمي وصحتي"}</H1>
          <p className="text-[17px] text-muted leading-relaxed">{en ? "Real questions, short answers first, and the evidence one level down. Established and not-yet-settled, kept apart." : "أسئلة حقيقية، والإجابة القصيرة أولًا، والأدلة في المستوى التالي. الثابت وغير المحسوم، كلٌّ في مكانه."}</p>
        </div>
        <div className="h-72 panel overflow-hidden"><Photo image={img.closeup} locale={locale} /></div>
      </section>
      <ul className="grid md:grid-cols-2 gap-4">
        {live.map((a) => (
          <li key={a.slug}>
            <Link href={`/${locale}/health/${a.slug}`} className="grid gap-3 bg-linen panel p-6 h-full hover:bg-palesage">
              <span className="font-display text-[24px] leading-snug">{t(a.question, locale)}</span>
              <span className="flex flex-wrap gap-4 items-center"><EvidenceMeter level={a.level} locale={locale} /><span className="text-[12px] text-muted">{a.minutes} {en ? "min" : "دقائق"}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
