import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { products, categories, headFamilies } from "@/content/guide";
import { Sample, Num } from "@/components/bits";
import { Offers } from "@/components/Offers";
import Image from "next/image";
import { img } from "@/content/images";

// Product pages with an approved photo (her order 1 Dec: the Dyson girl photo she made in Flow on the Dyson page).
const PRODUCT_PHOTO: Record<string, keyof typeof img> = { "dyson-camerajet": "dyson" };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => products.map((p) => ({ locale, id: p.id })));
}

export default async function ProductPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const p = products.find((x) => x.id === id);
  if (!p) notFound();
  const en = locale === "en";
  const c = categories.find((x) => x.slug === p.category)!;
  return (
    <article className="mx-auto max-w-2xl px-6 pt-10 grid gap-8">
      <div className="grid gap-3">
        <Link href={`/${locale}/guide/${c.slug}`} className="text-[13px] text-olive">{t(c.name, locale)}</Link>
        <h1 className="font-display text-[40px] leading-tight">{p.brand} {p.name}</h1>
        <Sample locale={locale} />
        {/* Product images only from brand media kits with permission, or our own photos (brief §5). */}
        {PRODUCT_PHOTO[p.id] ? (
          <div className="relative aspect-[4/5] overflow-hidden panel">
            <Image src={img[PRODUCT_PHOTO[p.id]].src} alt={t(img[PRODUCT_PHOTO[p.id]].alt, locale)} fill sizes="(max-width: 767px) 100vw, 672px" className="object-cover object-[50%_30%]" priority />
          </div>
        ) : (
          <div className="img-slot h-64 panel"><span>{en ? "Product photo: our own shoot or official media kit (pending)" : "صورة المنتج: تصويرنا أو من الملف الإعلامي الرسمي (قيد الانتظار)"}</span></div>
        )}
      </div>
      <section className="grid gap-3">
        <h2 className="font-display text-[26px]">{en ? "Verifiable specs" : "مواصفات يمكن التحقق منها"}</h2>
        <ol className="grid gap-3">{p.specs.map((s, i) => <li key={i} className="flex gap-3 border-t hairline pt-3"><Num n={i + 1} /><span><span className="text-muted">{t(s.label, locale)}: </span>{t(s.value, locale)}</span></li>)}</ol>
        {p.heads && <p className="text-[15px] text-muted">{t(headFamilies[p.heads], locale)}</p>}
      </section>
      {c.step && <Link href={`/${locale}/show-me-how/${c.step}`} className="btn-secondary justify-self-start">{en ? "How to use it" : "طريقة الاستخدام"}</Link>}
      <section className="grid gap-3">
        <h2 className="font-display text-[26px]">{en ? "Local availability" : "التوفر محليًا"}</h2>
        <Offers product={p} locale={locale} />
      </section>
    </article>
  );
}
