import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import index from "@/content/core/index.json";
import c1 from "@/content/core/toothpaste-fluoride.json";
import c2 from "@/content/core/between-teeth-brushes.json";
import c3 from "@/content/core/mouthwash.json";
import Script from "next/script";
import { BASE } from "@/lib/base";
import { TheEdit } from "@/components/TheEdit";
import { img } from "@/content/images";
import { Photo } from "@/components/bits";
// visual director 29 Nov: one photo per chosen section (slug → section id)
const SECTION_PHOTO: Record<string, Record<string, { image: (typeof img)[keyof typeof img]; pos: string; aspect?: string }>> = {
  "toothpaste-fluoride": { "the-story": { image: img.wetHair, pos: "50% 25%" } },
  mouthwash: { "the-story": { image: img.boxVanity, pos: "50% 60%", aspect: "aspect-[3/4]" } },
  "between-teeth-brushes": { "water-flossers-in-the-market-everyday-vs": { image: img.tWater, pos: "50% 50%" } },
};
import { Reveal } from "@/components/Reveal";

// One core chapter (structure first; she edits the visuals after). Content = the evidence writer's chapter, converted
// by scripts/core-to-json.py (internal lists, markers and citation numbers removed). Draft, under her clinical review.
const SHORT: Record<string, string> = { "toothpaste-fluoride": "Toothpaste", "between-teeth-brushes": "Between teeth", "mouthwash": "Mouthwash" };
const CH: Record<string, typeof c1> = { "toothpaste-fluoride": c1, "between-teeth-brushes": c2, "mouthwash": c3 };
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => Object.keys(CH).map((slug) => ({ locale, slug })));
}
function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*[^*]+\*)/g).map((p, i) => (p.startsWith("*") && p.endsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>))}</>;
}

export default async function Chapter({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const c = CH[slug];
  if (!c) notFound();
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  const L = (p: string) => `/${locale}/${p}`;
  const n = index.findIndex((x) => x.slug === slug);
  const next = index[(n + 1) % index.length];
  return (
    <>
      <nav aria-label="Boutique chapters" className="bg-linen border-b hairline">
        <ul className="chapter-strip mx-auto max-w-5xl px-4 flex flex-nowrap overflow-x-auto whitespace-nowrap md:justify-center gap-6 py-3 caps-label">
          <li><Link href={L("boutique")} className="hover:text-olive">Oral boutique</Link></li>
          {index.map((x, i) => <li key={x.slug}><Link href={L(`boutique/${x.slug}`)} className={x.slug === slug ? "text-olive" : "hover:text-olive"} aria-current={x.slug === slug ? "page" : undefined}>Ch. {i + 1} · {SHORT[x.slug]}</Link></li>)}
        </ul>
      </nav>
      <header className="c-sage py-16 md:py-24 text-center px-6">
        <p className="caps-label opacity-90">ORAL BOUTIQUE · CHAPTER {n + 1}</p>
        <h1 className="mt-4 font-display font-light text-[36px] md:text-[60px] leading-[1.06] max-w-4xl mx-auto"><Rich text={c.question} /></h1>
        <p className="mt-4 font-display text-[18px] md:text-[22px]">{c.name}</p>
        <p className="text-[14px] mt-6">Prototype · content under medical review</p>
      </header>
      {/* In this chapter: the parts, so she can jump */}
      <section className="tex-cream px-6 py-10 border-b hairline">
        <ol className="mx-auto max-w-4xl grid sm:grid-cols-2 gap-x-8 gap-y-2">
          {c.sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="flex gap-3 hover:text-olive"><span className="font-numeral text-olive">{String(i + 1).padStart(2, "0")}</span><span>{s.plain}</span></a></li>)}
        </ol>
      </section>
      {c.sections.map((s, i) => (
        <section key={s.id} id={s.id} className={`${i === 0 ? "moment-terra" : i % 2 ? "tex-cream" : "c-stone"} py-14 md:py-20 px-5 md:px-6 scroll-mt-20`}>
          <div className="mx-auto max-w-4xl">
            <p className={i === 0 ? "chapter-eyebrow !text-cream" : "chapter-eyebrow"}>{String(i + 1).padStart(2, "0")}</p>
            <Reveal><h2 className={`mt-2 font-display font-light text-[30px] md:text-[44px] leading-[1.1] ${i === 0 ? "[&_em]:!text-[#E8C4B8]" : ""}`}><Rich text={s.title} /></h2></Reveal>
            {SECTION_PHOTO[slug]?.[s.id] && (
              <Reveal className="fx-fade"><div className={`relative mt-8 md:float-right md:ms-8 md:mb-4 panel overflow-hidden ${SECTION_PHOTO[slug][s.id].aspect ?? "aspect-[4/5]"} w-full max-w-[420px] md:w-[40%]`}><Photo image={SECTION_PHOTO[slug][s.id].image} locale={locale} sizes="420px" pos={SECTION_PHOTO[slug][s.id].pos} /></div></Reveal>
            )}
            {s.edit && <div className="mt-8"><TheEdit /></div>}
            <div className="core-prose mt-6" dangerouslySetInnerHTML={{ __html: s.html }} />
            <div className="clear-both" />
          </div>
        </section>
      ))}
      <section className="band-khaki py-12 md:py-16 px-6 text-center">
        <p className="caps-label">NEXT CHAPTER</p>
        <Link href={L(`boutique/${next.slug}`)} className="mt-3 inline-block font-display text-[28px] md:text-[40px] leading-[1.15] hover:underline"><Rich text={next.question} /></Link>
      </section>
      {slug === "toothpaste-fluoride" && <Script src={BASE + "/js/edit.js"} strategy="afterInteractive" />}
    </>
  );
}
