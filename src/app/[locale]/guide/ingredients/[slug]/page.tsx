import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { ingredients } from "@/content/guide";
import { Byline, EvidenceMeter } from "@/components/bits";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => ingredients.map((i) => ({ locale, slug: i.slug })));
}

export default async function Ingredient({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const x = ingredients.find((i) => i.slug === slug);
  if (!x) notFound();
  const en = locale === "en";
  const rows: [string, string, string][] = [
    [en ? "What it does" : "ماذا يفعل", t(x.does, locale), ""],
    [en ? "Good for" : "مناسب لـ", t(x.goodFor, locale), ""],
    [en ? "Not ideal for" : "غير مثالي لـ", t(x.notIdeal, locale), ""],
    [en ? "Not a substitute for" : "لا يغني عن", t(x.notSubstitute, locale), ""],
  ];
  return (
    <article className="mx-auto max-w-2xl px-6 pt-10 grid gap-6">
      <p className="text-[13px] text-olive">{en ? "Ingredient" : "مكوّن"}</p>
      <h1 className="font-display text-[42px] leading-tight">{t(x.name, locale)}</h1>
      <EvidenceMeter level={x.level} locale={locale} />
      <Byline locale={locale} />
      <dl className="grid gap-5">{rows.map(([k, v]) => <div key={k} className="border-t hairline pt-3"><dt className="text-[13px] text-olive">{k}</dt><dd className="text-[17px] leading-relaxed">{v}</dd></div>)}</dl>
      <section className="grid gap-2"><h2 className="font-display text-[24px]">{en ? "Products containing it" : "منتجات تحتويه"}</h2><p className="text-muted">{en ? "[PLACEHOLDER: linked from the Kuwait dataset after review]" : "[نص مؤقت: يُربط ببيانات الكويت بعد المراجعة]"}</p></section>
      <section className="grid gap-2"><h2 className="font-display text-[24px]">{en ? "Sources" : "المصادر"}</h2><ul className="text-[14px] text-muted">{x.sources.map((s) => <li key={s}>{s}</li>)}</ul></section>
    </article>
  );
}
