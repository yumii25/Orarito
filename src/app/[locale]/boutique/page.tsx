import Link from "next/link";
import { img } from "@/content/images";
import { Photo } from "@/components/bits";
import type { Locale } from "@/lib/config";
import index from "@/content/core/index.json";
import { Reveal } from "@/components/Reveal";

// ORAL BOUTIQUE = the "what to choose" (structure approved 28 Nov). STRUCTURE FIRST: she edits the visuals after.
// Three core chapters (docs/05-content/core-0X, converted by scripts/core-to-json.py), then the products (coming soon).
function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*[^*]+\*)/g).map((p, i) => (p.startsWith("*") && p.endsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>))}</>;
}

export default async function Boutique({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}/${p}`;
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  return (
    <>
      <header className="c-sage py-20 md:py-28 text-center px-6">
        <Reveal><p className="caps-label opacity-90">ORAL BOUTIQUE</p></Reveal>
        <Reveal delay={150}><h1 className="mt-4 font-display font-light text-[38px] md:text-[64px] leading-[1.06] max-w-4xl mx-auto">Chosen the way you choose your skincare: by what&rsquo;s <em>inside</em>.</h1></Reveal>
        <Reveal delay={300}><p className="mt-5 font-display text-[18px] md:text-[23px] leading-snug max-w-2xl mx-auto">Know the difference first. Then choose.</p></Reveal>
      </header>
      {/* visual director 29 Nov: the ritual lineup as the boutique banner */}
      <div className="relative h-[300px] md:h-[560px]"><Photo image={img.lineupWide} locale={locale} sizes="100vw" pos="50% 60%" /></div>
      <section className="tex-cream py-16 md:py-24 px-4 md:px-6">
        <ol className="mx-auto max-w-6xl grid md:grid-cols-3 gap-5">
          {index.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={150 + i * 150} className="h-full">
                <Link href={L(`boutique/${c.slug}`)} className={`panel h-full flex flex-col gap-3 p-8 ${i % 2 ? "c-sage" : "c-stone"}`}>
                  <span className="caps-label opacity-90">Chapter {i + 1} · {c.name}</span>
                  <span className="font-display text-[30px] md:text-[34px] leading-[1.12]"><Rich text={c.question} /></span>
                  <ul className="mt-2 grid gap-1 text-[16px] leading-[1.5] font-normal list-disc ps-5">
                    {c.parts.slice(1).map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <span className="sig-btn mt-auto self-start">Step inside</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="band-khaki py-12 md:py-16 px-6 text-center">
        <p className="font-display italic text-[24px] md:text-[34px] leading-[1.2] max-w-3xl mx-auto">The shelf itself, every product compared, opens <em>soon</em>.</p>
      </section>
    </>
  );
}
