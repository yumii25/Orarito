import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { categories, products } from "@/content/guide";
import { categoryImage } from "@/content/images";
import { Photo } from "@/components/bits";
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
        <div className="h-80 panel overflow-hidden">{categoryImage[c.slug] && <Photo image={categoryImage[c.slug]} locale={locale} />}</div>
      </section>

      {/* Side-by-side product comparison removed (founder, 25 Nov 2026: no product comparisons; the goal is educational). */}
      {list.length > 0 && <aside className="bg-palesage panel p-5 text-[15px]">{en ? "Dentist's note: technique matters more than the tool." : "ملاحظة الطبيبة: التقنية أهم من الأداة."}</aside>}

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
