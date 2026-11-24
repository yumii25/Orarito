import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { differences } from "@/content/guide";
import { Byline, Num } from "@/components/bits";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => differences.map((d) => ({ locale, slug: d.slug })));
}

export default async function Difference({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const d = differences.find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <article className="mx-auto max-w-4xl px-6 pt-10 grid gap-6">
      <h1 className="font-display text-[38px] leading-tight">{t(d.title, locale)}</h1>
      <Byline locale={locale} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-[15px] border-collapse">
          <thead><tr><th className="p-3" />{d.cols.map((c, i) => <th key={i} className="text-start p-3 font-display text-[20px] font-normal">{t(c, locale)}</th>)}</tr></thead>
          <tbody>{d.rows.map((r, i) => (
            <tr key={i} className="border-t hairline">
              <th scope="row" className="text-start p-3 font-normal align-top"><span className="flex gap-2"><Num n={i + 1} />{t(r.label, locale)}</span></th>
              <td className="p-3 align-top">{t(r.a, locale)}</td><td className="p-3 align-top">{t(r.b, locale)}</td>{r.c && <td className="p-3 align-top">{t(r.c, locale)}</td>}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <aside className="bg-palesage panel p-5">{t(d.note, locale)}</aside>
    </article>
  );
}
