import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img } from "@/content/images";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/bits";
import Script from "next/script";
import { BASE } from "@/lib/base";
import { FilmLoop } from "@/components/FilmLoop";

/**
 * ORAL LAB page, rebuilt section by section (her order 28 Nov: "step by step, section by section").
 * Text: docs/05-content/oral-lab-page-VOGUE-v1-28nov.md (APPROVED by her 28 Nov).
 * Images: temporary until her garden-lab images (docs/07-images/ORAL-LAB-GARDEN-PROMPTS-28nov.md) arrive.
 * Built so far: section 0 (lab opening, approved) · section 1 (four questions).
 */
export default async function Health({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return (
    <>
      {/* SECTION 0 · Lab opening. Large image, only the lab name + the two lines on it (approved text §0).
          SAMA hero pattern: full-bleed image, warm overlay, centred serif title, fade-up. Temporary image: her Gemini lab-glass photo. */}
      <section className="text-cream tex-dark" aria-labelledby="lab-h">
        {/* Her order 28 Nov: the text sits UNDER the photo, never over the girl (desktop and phone). Photo first, then the lines on the textured mocha. */}
        <div className="relative h-[340px] md:h-[72vh] md:min-h-[560px] md:max-h-[820px]"><Photo image={img.labGlass} locale={locale} priority sizes="100vw" pos="50% 30%" /></div>
        <div className="mx-auto max-w-4xl px-6 flex flex-col items-center text-center pt-10 pb-12 md:pt-16 md:pb-20 gap-4">
          {en ? (
            <>
              <Reveal><p className="caps-label">ORAL LAB</p></Reveal>
              <Reveal delay={150}>
                <h1 id="lab-h" className="font-display font-light text-[30px] sm:text-[38px] md:text-[60px] leading-[1.08] max-w-3xl">
                  There is a whole world living on your smile. Most of us have never <em>met</em> it.
                </h1>
              </Reveal>
              <Reveal delay={300}>
                <p className="font-display text-[17px] md:text-[23px] leading-snug max-w-xl">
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

      {/* SECTION 1 · Four questions first (approved text §1). Answers open on tap: SAMA accordion (fine lines, 0.45 s height slide,
          arrow turns; public/js/sama.js). Beside it: her petri-dish lab animation (her GIF 28 Nov, converted to a silent loop). */}
      {en && (
        <section className="mx-auto max-w-6xl px-4 md:px-6 py-20 md:py-28" aria-labelledby="q-h">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <Reveal>
              <div className="panel overflow-hidden aspect-video shadow-[0_10px_30px_rgba(42,35,27,.12)]">
                <FilmLoop src={BASE + "/video/oral-lab-petri-drop.mp4"} poster={BASE + "/video/oral-lab-petri-drop-poster.jpg"} label="A drop falling into a glass dish in the lab, no sound" />
              </div>
            </Reveal>
            {/* Her order 28 Nov: answers open INSIDE a coloured panel, not as plain text; colour rotates like SAMA
                Card = linen (her fix 28 Nov: green on green did not show); each answer opens in its own palette colour: sage plaster · SAMA olive · khaki · mocha. */}
            <div className="bg-linen panel px-6 py-8 md:px-10 md:py-10 shadow-[0_10px_30px_rgba(42,35,27,.12)]">
              <Reveal><p className="caps-label text-olive mb-3">FOUR QUESTIONS FIRST</p></Reveal>
              <Reveal delay={150}><h2 id="q-h" className="sr-only">Four questions first</h2></Reveal>
              <ul className="border-t border-ink/25">
                {[
                  ["What lives in my mouth?", "A whole community of bacteria, most of them harmless, some of them helpful. Scientists call it the oral microbiome. A healthy mouth is not an empty one; it is a balanced one."],
                  ["What is plaque?", "A soft, sticky film of bacteria that gathers every day along the gum line and between the teeth. Invisible at first, it is the fuzz you feel on your teeth by evening."],
                  ["Why do my gums bleed?", "When plaque stays at the gum line, the gum becomes inflamed. Inflamed gum bleeds when it is touched. Healthy gum does not."],
                  ["Is a little bleeding normal?", "Common, yes. Normal, no. It is usually the first sign of gum inflammation, and it rarely hurts, which is exactly why it is so easy to ignore."],
                ].map(([q, a], i) => (
                  <li key={q} className="border-b border-ink/25">
                    <Reveal delay={300 + i * 150}>
                      <button type="button" data-acc aria-expanded="false" aria-controls={`lq-${i}`} className="w-full flex items-center justify-between gap-4 py-5 text-start cursor-pointer">
                        <span className="font-display text-[24px] md:text-[28px] leading-snug">{q}</span>
                        <svg className="acc-arrow shrink-0 text-ink" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                      </button>
                      <div id={`lq-${i}`} className="acc-panel"><div><div style={i === 0 ? { backgroundImage: `url(${BASE}${img.sagePlaster.src})` } : undefined} className={`lab-answer mb-5 ${["sage-card text-ink", "bg-samaolive text-cream", "bg-khaki text-ink", "surface-dark tex-dark"][i]}`}><p className="text-[17px] md:text-[18px] leading-relaxed font-light">{a}</p></div></div></div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* NEXT (waits her yes on section 0): 1 four questions · 2 four steps · 3 1B · 4 beyond the mouth · 5 lab honesty · 6 tonight. */}
      <div className="sr-only"><Link href={`/${locale}`}>Home</Link></div>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}
