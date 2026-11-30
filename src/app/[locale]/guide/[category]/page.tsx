import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { categories, products } from "@/content/guide";
import { categoryImage, img } from "@/content/images";
import { Photo, Sample, Num } from "@/components/bits";
import { Offers } from "@/components/Offers";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => categories.map((c) => ({ locale, category: c.slug })));
}

export default async function CategoryPage({ params }: { params: Promise<{ locale: Locale; category: string }> }) {
  const { locale, category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) notFound();
  const en = locale === "en";
  const list = products.filter((p) => p.category === c.slug);
  const compare = list.slice(0, 3);
  const rows = [...new Set(compare.flatMap((p) => p.specs.map((s) => s.label.en)))];

  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 grid gap-10">
      <section className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div className="grid gap-4">
          <h1 className="font-display text-[42px] leading-tight">{t(c.name, locale)}</h1>
          <dl className="grid gap-3 text-[16px]">
            <div><dt className="text-[13px] text-olive">{en ? "What it does" : "ماذا تفعل"}</dt><dd>{t(c.does, locale)}</dd></div>
            <div><dt className="text-[13px] text-olive">{en ? "Who needs it" : "لمن"}</dt><dd>{t(c.who, locale)}</dd></div>
            <div><dt className="text-[13px] text-olive">{en ? "What it cannot replace" : "ما لا تغني عنه"}</dt><dd>{t(c.cannotReplace, locale)}</dd></div>
          </dl>
          {c.step && <Link href={`/${locale}/show-me-how/${c.step}`} className="btn-secondary justify-self-start">{en ? "Show me how to use it" : "ورّيني طريقة الاستخدام"}</Link>}
        </div>
        <div className={`${["electric-brushes", "mouthwash", "manual-brushes", "braces-aligners"].includes(c.slug) ? "relative aspect-[3/4] max-h-[620px] w-full" : "h-80"} panel overflow-hidden`}>{categoryImage[c.slug] && <Photo image={c.slug === "braces-aligners" ? img.teen : categoryImage[c.slug]} locale={locale} pos={c.slug === "electric-brushes" ? "50% 62%" : c.slug === "mouthwash" ? "40% 50%" : c.slug === "manual-brushes" ? "50% 50%" : c.slug === "braces-aligners" ? "50% 30%" : undefined} />}</div>
      </section>

      {compare.length >= 2 && (
        <section className="grid gap-4" aria-labelledby="cmp">
          <div className="flex flex-wrap items-center gap-3"><h2 id="cmp" className="font-display text-[30px]">{en ? "Side by side" : "جنبًا إلى جنب"}</h2><Sample locale={locale} /></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-[15px] border-collapse">
              <thead><tr><th className="text-start p-3" />{compare.map((p) => <th key={p.id} className="text-start p-3 font-display text-[20px] font-normal"><Link href={`/${locale}/guide/product/${p.id}`} className="underline">{p.brand} {p.name}</Link></th>)}</tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r} className="border-t hairline">
                    <th scope="row" className="text-start p-3 font-normal"><span className="flex gap-2 items-start"><Num n={i + 1} />{t(compare.flatMap((p) => p.specs).find((s) => s.label.en === r)!.label, locale)}</span></th>
                    {compare.map((p) => { const s = p.specs.find((x) => x.label.en === r); return <td key={p.id} className="p-3 align-top">{s ? t(s.value, locale) : "—"}</td>; })}
                  </tr>
                ))}
                {/* Price row removed (founder, 25 Nov 2026: no price comparison; other comparisons stay). */}
              </tbody>
            </table>
          </div>
          <p className="text-[15px]"><span className="text-olive">{en ? "May suit you more if… " : "قد يناسبكِ أكثر إذا… "}</span>{en ? "[DENTIST TO WRITE: neutral, needs-based guidance for each option]" : "[تكتبه الطبيبة: إرشاد محايد حسب الاحتياج لكل خيار]"}</p>
          <aside className="bg-palesage panel p-5 text-[15px]">{en ? "Dentist's note: technique matters more than the tool." : "ملاحظة الطبيبة: التقنية أهم من الأداة."}</aside>
        </section>
      )}

      <section className="grid gap-6">
        <h2 className="font-display text-[30px]">{en ? "Where to find them in Kuwait" : "أين تجدينها في الكويت"}</h2>
        {list.length === 0 && <p className="text-muted">{en ? "[PLACEHOLDER] Kuwait research for this category is pending." : "[نص مؤقت] بحث السوق لهذه الفئة قيد الإنجاز."}</p>}
        {list.map((p) => (
          <article key={p.id} className="grid gap-2">
            <Link href={`/${locale}/guide/product/${p.id}`} className="font-display text-[22px] underline-offset-4 hover:underline">{p.brand} {p.name}</Link>
            <Offers product={p} locale={locale} />
          </article>
        ))}
        <p className="text-[13px] text-muted border-t hairline pt-4">{en ? "Independence: no company can pay to change this page. Some links may earn a commission; it never changes the order or the wording. " : "الاستقلالية: لا تستطيع أي شركة أن تدفع لتغيير هذه الصفحة. قد نحصل على عمولة من بعض الروابط، ولا يغيّر ذلك الترتيب ولا الصياغة. "}<Link href={`/${locale}/p/affiliate-disclosure`} className="underline">{en ? "Disclosure" : "الإفصاح"}</Link></p>
      </section>
    </div>
  );
}
