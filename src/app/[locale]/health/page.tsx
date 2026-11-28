import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img } from "@/content/images";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/bits";

/**
 * ORAL LAB page, rebuilt section by section (her order 28 Nov: "step by step, section by section").
 * Text: docs/05-content/oral-lab-page-VOGUE-v1-28nov.md (APPROVED by her 28 Nov).
 * Images: temporary until her garden-lab images (docs/07-images/ORAL-LAB-GARDEN-PROMPTS-28nov.md) arrive.
 * Built so far: section 0 (lab opening).
 */
export default async function Health({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return (
    <>
      {/* SECTION 0 · Lab opening. Large image, only the lab name + the two lines on it (approved text §0).
          SAMA hero pattern: full-bleed image, warm overlay, centred serif title, fade-up. Temporary image: her Gemini lab-glass photo. */}
      <section className="relative isolate overflow-hidden text-cream md:h-[86vh] md:min-h-[680px] md:max-h-[920px] tex-dark md:bg-transparent" aria-labelledby="lab-h">
        {/* Her rule (28 Nov): text never covers a face. The face stays in the upper part; the text sits low over a bottom-only gradient. */}
        {/* Phones: photo on top (face clear), text below on the textured mocha. Desktop: text low over the photo. */}
        <div className="relative h-[340px] md:absolute md:inset-0 md:h-auto md:-z-10"><Photo image={img.labGlass} locale={locale} priority sizes="100vw" pos="50% 22%" /></div>
        <div aria-hidden="true" className="hidden md:block absolute inset-0 -z-10" style={{ background: "linear-gradient(to bottom, rgba(42,35,27,.10) 0%, rgba(42,35,27,.10) 38%, rgba(42,35,27,.62) 66%, rgba(42,35,27,.82) 100%)" }} />
        <div className="relative z-10 md:h-full mx-auto max-w-4xl px-6 flex flex-col items-center justify-end text-center pt-10 pb-12 md:pt-0 md:pb-16 gap-3">
          {en ? (
            <>
              <Reveal><p className="caps-label">ORAL LAB</p></Reveal>
              <Reveal delay={150}>
                <h1 id="lab-h" className="font-display font-light text-[30px] sm:text-[38px] md:text-[52px] leading-[1.08] max-w-3xl">
                  There is a whole world living on your smile. Most of us have never <em>met</em> it.
                </h1>
              </Reveal>
              <Reveal delay={300}>
                <p className="font-display text-[17px] md:text-[21px] leading-snug max-w-xl">
                  Before the products, before the routine, a lab begins with one question: what is actually happening in there?
                </p>
              </Reveal>
            </>
          ) : (
            <Reveal><h1 id="lab-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h1></Reveal>
          )}
        </div>
      </section>
      <p className="text-center text-[13px] text-muted py-4">{en ? "Prototype · content under medical review" : "نسخة تجريبية · المحتوى قيد المراجعة الطبية"}</p>

      {/* NEXT (waits her yes on section 0): 1 four questions · 2 four steps · 3 1B · 4 beyond the mouth · 5 lab honesty · 6 tonight. */}
      <div className="sr-only"><Link href={`/${locale}`}>Home</Link></div>
    </>
  );
}
