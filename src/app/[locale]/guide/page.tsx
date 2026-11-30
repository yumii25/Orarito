import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { categories, differences, ingredients, products } from "@/content/guide";
import { categoryImage } from "@/content/images";
import { Photo, H1, H2 } from "@/components/bits";

export default async function Guide({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const brands = [...new Set(products.map((p) => p.brand))].sort();
  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 grid gap-12">
      <div className="grid gap-3 max-w-2xl">
        <H1>{en ? "The guide" : "الدليل"}</H1>
        <p className="text-[17px] text-muted leading-relaxed">{en ? "Every tool your routine might need, with verifiable differences and where to find it in Kuwait. Technique matters more than the tool." : "كل أداة قد يحتاجها روتينك، بفروق يمكن التحقق منها، وأين تجدينها في الكويت. التقنية أهم من الأداة."}</p>
      </div>

      <section className="grid gap-4">
        <H2>{en ? "By tool" : "حسب الأداة"}</H2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/${locale}/guide/${c.slug}`} className="grid bg-linen panel overflow-hidden hover:bg-palesage h-full">
                <div className="aspect-[3/4] relative overflow-hidden">{categoryImage[c.slug] && (c.slug === "braces-aligners" ? (
                  /* her order 1 Dec: the whole aligner kit in the frame (brush, case, cleaning box, water flosser): full photo on a soft blurred copy of itself */
                  <><span aria-hidden className="absolute inset-0 scale-110 blur-xl opacity-80"><Photo image={categoryImage[c.slug]} locale={locale} /></span><span className="absolute inset-0"><Photo image={categoryImage[c.slug]} locale={locale} className="object-contain!" /></span></>
                ) : <Photo image={categoryImage[c.slug]} locale={locale} pos={c.slug === "tool-hygiene" ? "66% 50%" : undefined} />)}</div>
                <span className="p-4 text-[15px]">{t(c.name, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <Link href={`/${locale}/guide/mouthwash`} className="bg-olive text-cream panel p-7 grid gap-2 hover:bg-olive-dark">
          <span className="text-[12px] text-on-olive-muted">{en ? "High priority" : "أولوية"}</span>
          <span className="font-display text-[28px] leading-tight">{en ? "Which mouthwash fits my situation?" : "أي غسول فم يناسب حالتي؟"}</span>
        </Link>
        <Link href={`/${locale}/guide/hyaluronic-acid`} className="bg-palesage panel p-7 grid gap-2 hover:brightness-[.98]">
          <span className="text-[12px] text-olive-dark">{en ? "Featured" : "مميّز"}</span>
          <span className="font-display text-[28px] leading-tight">{en ? "Hyaluronic acid in your mouth: what it can and can't do" : "حمض الهيالورونيك في فمك: ما يستطيعه وما لا يستطيعه"}</span>
        </Link>
      </section>

      <section className="grid gap-4">
        <H2>{en ? "What's the difference?" : "ما الفرق؟"}</H2>
        <ul className="grid md:grid-cols-2 gap-2">
          {differences.map((d) => <li key={d.slug}><Link href={`/${locale}/guide/compare/${d.slug}`} className="flex min-h-14 items-center px-5 rounded-[20px] border hairline hover:bg-linen">{t(d.title, locale)}</Link></li>)}
        </ul>
      </section>

      <section className="grid gap-4">
        <H2>{en ? "Ingredients" : "المكوّنات"}</H2>
        <div className="flex flex-wrap gap-2">{ingredients.map((i) => <Link key={i.slug} href={`/${locale}/guide/ingredients/${i.slug}`} className="chip hover:bg-linen">{t(i.name, locale)}</Link>)}</div>
      </section>

      <section className="grid gap-4">
        <H2>{en ? "By brand" : "حسب العلامة"}</H2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
          {brands.map((b) => <li key={b}>{b}: {products.filter((p) => p.brand === b).map((p, i) => <span key={p.id}>{i ? ", " : ""}<Link className="underline" href={`/${locale}/guide/product/${p.id}`}>{p.name}</Link></span>)}</li>)}
        </ul>
      </section>
    </div>
  );
}
