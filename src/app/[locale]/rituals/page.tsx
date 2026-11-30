import Link from "next/link";
import type { Locale } from "@/lib/config";
import guides from "@/content/ritual-guides.json";
import { type RitualGuideT, Rich } from "@/components/Guide";
import { Reveal } from "@/components/Reveal";
import { img } from "@/content/images";
import { Photo } from "@/components/bits";

/** RITUAL tab landing (28 Nov): her six routine guides in her content order + the 21-day ritual and the routine quiz. */
const all = guides as RitualGuideT[];
const pics = [img.tPaste, img.tBrushes, img.tBetween, img.tTongue, img.tMouthwashAmber, img.miswak, img.oil]; // her order 30 Nov: the Tongue Edit added after the Space Between
const surf = ["c-stone", "c-sage", "c-stone", "c-sage", "c-stone", "c-sage", "c-stone"]; // SAMA system: two card colours, checkerboard
export default async function Rituals({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}/${p}`;
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  return (
    <>
      <header className="c-sage py-20 md:py-28 text-center px-6">
        <Reveal><p className="caps-label text-on-olive-muted">THE RITUAL</p></Reveal>
        <Reveal delay={150}><h1 className="mt-4 font-display font-light text-[38px] md:text-[64px] leading-[1.06] max-w-4xl mx-auto">Your skin has a daily routine. Now your smile does <em>too</em>.</h1></Reveal>
        <Reveal delay={300}><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href={L("ritual")} className="btn-closing btn-sama">Start the 21-Day Smile Ritual</Link><Link href={L("routine")} className="sig-btn">Find your routine</Link></div></Reveal>
      </header>
      {/* visual director 29 Nov: full-width photo banner under the header */}
      <div className="relative h-[300px] md:h-[520px]"><Photo image={img.profileWide} locale={locale} sizes="100vw" pos="60% 30%" /></div>
      <section className="tex-cream py-16 md:py-24 px-4 md:px-6">
        <ul className="mx-auto max-w-6xl grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {all.map((g, i) => (
            <li key={g.slug}>
              <Reveal delay={150 + (i % 3) * 150} className="h-full">
                <Link href={L(`rituals/${g.slug}`)} className={`panel overflow-hidden h-full flex flex-col shadow-[0_10px_30px_rgba(42,35,27,.12)] ${surf[i]}`}>
                  {pics[i] ? <div className="relative aspect-square"><Photo image={pics[i]!} locale={locale} sizes="(min-width: 1024px) 33vw, 100vw" pos={pics[i] === img.tBrushes ? "50% 42%" : "50% 50%"} /></div> : <div className="aspect-square tex-weave" aria-hidden="true" /> /* same height as a photo so every row lines up */}
                  <div className="p-7 flex flex-col items-start gap-2 flex-1 min-h-[220px]">
                    <p className="caps-label opacity-80">{String(i + 1).padStart(2, "0")} · {g.tab}</p>
                    <h2 className="font-display text-[26px] md:text-[28px] leading-[1.15]"><Rich text={g.title} /></h2>
                    <p className="text-[15px] leading-relaxed font-light opacity-90"><Rich text={g.dek} /></p>
                    <span className="sig-btn mt-auto">Step inside</span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
