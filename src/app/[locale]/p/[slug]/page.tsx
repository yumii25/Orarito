import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { pages, pageBySlug } from "@/content/pages";
import { img } from "@/content/images";
import { Photo } from "@/components/bits";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => pages.map((p) => ({ locale, slug: p.slug })));
}

export default async function StaticPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const p = pageBySlug(slug);
  if (!p) notFound();
  return (
    <article className="mx-auto max-w-2xl px-6 pt-10 grid gap-6">
      <p className="text-[12px] px-3 py-1 rounded-full bg-palesage text-olive-dark justify-self-start">{locale === "en" ? "Draft" : "مسودة"}</p>
      <h1 className="font-display text-[42px] leading-tight">{t(p.title, locale)}</h1>
      {slug === "about" && <div className="aspect-[1024/579] panel overflow-hidden"><Photo image={img.group} locale={locale} /></div>}
      {p.body.map((b, i) => <p key={i} className="text-[17px] leading-relaxed">{t(b, locale)}</p>)}
    </article>
  );
}
