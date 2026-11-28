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
 * Built so far: section 0 (lab opening, approved) · section 1 (four questions, approved) · section 2 (four steps, approved) · section 3 (1B).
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
        <section className="bg-khaki py-20 md:py-28" aria-labelledby="q-h">
          {/* Her order 28 Nov: every section its own palette colour + texture, like SAMA. S1 = khaki with paper texture. */}
          <div className="mx-auto max-w-6xl px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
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
                  ["What lives in my mouth?", "More than 700 kinds of bacteria live in your mouth, most of them on your side. Scientists call this community the oral microbiome. A healthy mouth is not an empty one; it is a balanced one.", "700+"],
                  ["What is plaque?", "A soft, sticky film of bacteria that gathers every day along the gum line and between the teeth. Invisible at first, it is the fuzz you feel on your teeth by evening."],
                  ["Why do my gums bleed?", "When plaque stays at the gum line, the gum becomes inflamed. Inflamed gum bleeds when it is touched. Healthy gum does not."],
                  ["Is a little bleeding normal?", "Common, yes. Normal, no. It is usually the first sign of gum inflammation, and it rarely hurts, which is exactly why it is so easy to ignore."],
                ].map(([q, a, stat], i) => (
                  <li key={q} className="border-b border-ink/25">
                    <Reveal delay={300 + i * 150}>
                      <button type="button" data-acc aria-expanded="false" aria-controls={`lq-${i}`} className="w-full flex items-center justify-between gap-4 py-5 text-start cursor-pointer">
                        <span className="font-display text-[24px] md:text-[28px] leading-snug">{q}</span>
                        <svg className="acc-arrow shrink-0 text-ink" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                      </button>
                      <div id={`lq-${i}`} className="acc-panel"><div><div style={i === 0 ? { backgroundImage: `url(${BASE}${img.sagePlaster.src})` } : undefined} className={`lab-answer mb-5 ${["sage-card text-ink", "bg-samaolive text-cream", "bg-khaki text-ink", "surface-dark tex-dark"][i]}`}>{/* 700+: Kilian et al., British Dental Journal 2016 ("over 700 species of bacteria"). Her ask 28 Nov. */}{stat && <span className="block font-numeral text-[44px] md:text-[52px] leading-none mb-2">{stat}</span>}<p className="text-[17px] md:text-[18px] leading-relaxed font-light">{a}</p></div></div></div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2 · What happens, in four steps (approved text §2). Her garden close-ups (G1–G4) are not generated yet, so no images.
          Colour story (her palette, distributed like SAMA): the cards darken step by step, from a calm garden to "deeper":
          pale sage · khaki · SAMA olive · mocha. Fade-up 150 ms apart. */}
      {en && (
        <section className="tex-weave py-20 md:py-28" aria-labelledby="steps-h">
          {/* S2 = linen with her linen-weave texture. */}
          <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal><p className="caps-label text-olive text-center mb-3">WHAT HAPPENS, IN FOUR STEPS</p></Reveal>
          <Reveal delay={150}><h2 id="steps-h" className="sr-only">What happens, in four steps</h2></Reveal>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mt-6">
            {[
              ["01", "The quiet", "garden", "In a healthy mouth, bacteria live in balance with you. Nothing bleeds. Nothing aches.", "bg-palesage text-ink"],
              ["02", "The film you never", "see", "It starts again within hours of brushing. Skip the gum line and the bacteria gather into plaque, a soft film that hugs the edge of the gum.", "bg-khaki text-ink", "8 hours", "In as little as eight hours, plaque left in place can begin to harden into tartar, which only your dentist can remove."],
              ["03", "The first", "pink", "The gum swells and bleeds when you brush. This is gingivitis, it usually does not hurt, and here is the beautiful part: cleaned away every day, it can go back to healthy.", "bg-samaolive text-cream", "10–21 days", "In a classic study, healthy gums left uncleaned turned inflamed in 10 to 21 days. Cleaned again, they healed in about a week."],
              ["04", "When it goes", "deeper", "Left for long, in some people it reaches the tissue and bone that hold the tooth. This is periodontitis. Its damage does not undo itself, but treatment and daily care can stop it going further.", "surface-dark tex-dark"],
            ].map(([n, t1, em, body, cls, stat, statLine], i) => (
              <li key={n}>
                <Reveal delay={300 + i * 150} className="h-full">
                  <div className={`panel h-full p-7 md:p-8 grid content-start gap-4 shadow-[0_10px_30px_rgba(42,35,27,.10)] ${cls}`}>
                    <span className="font-numeral text-[44px] md:text-[52px] leading-none opacity-80">{n}</span>
                    <h3 className="font-display text-[26px] md:text-[28px] leading-[1.15]">{t1} <em>{em}</em></h3>
                    <p className="text-[16px] md:text-[17px] leading-relaxed font-light">{body}</p>
                    {/* Her order 28 Nov: a number that surprises. 8 hours = her clinical choice (secondary sources give 4–8 h; others 24–72 h).
                        10–21 days = Löe, Theilade & Jensen, J Periodontol 1965 (experimental gingivitis). */}
                    {stat && (
                      <div className="mt-2 pt-4 border-t border-current/25 grid gap-1">
                        <span className="font-numeral text-[40px] md:text-[44px] leading-none">{stat}</span>
                        <span className="text-[14px] md:text-[15px] leading-snug font-light opacity-90">{statLine}</span>
                      </div>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          </div>
        </section>
      )}

      {/* SECTION 3 · Why we care (approved text §3: the dark 1B block, same design as Home section 3B, with the paper texture).
          Line as approved for the Oral Lab page. Source: WHO "Oral health" fact sheet, 17 Mar 2025 ("more than 1 billion cases"). */}
      {en && (
        <section className="sage-card py-20 md:py-28 text-ink" style={{ backgroundImage: `url(${BASE}${img.sagePlaster.src})` }} aria-labelledby="lab-billion-h">
          {/* S3 = her sage plaster (Home uses the mocha version of this block, so the page does not repeat it). */}
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <Reveal><p className="caps-label text-ink/75">ACCORDING TO WHO</p></Reveal>
            <Reveal delay={150}>
              <p aria-hidden="true" className="font-display leading-[.82] mt-6 mb-6 flex items-start" style={{ fontVariantNumeric: "lining-nums", fontFeatureSettings: '"lnum" 1', fontSize: "clamp(150px, 30vw, 440px)", letterSpacing: "-0.02em" }}>
                1B<span style={{ color: "#7F4726", fontSize: ".38em", marginLeft: ".06em", marginTop: ".12em" }}>+</span>
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="h-px w-[min(220px,40vw)] bg-ink/30 mb-8" aria-hidden="true" />
              <h2 id="lab-billion-h" className="font-display text-[34px] md:text-[54px] leading-[1.12] max-w-[16ch]">
                <span className="sr-only">More than one billion </span>people live with severe gum <em>disease.</em>
              </h2>
              <p className="mt-6 text-[17px] md:text-[19px] leading-relaxed max-w-[40ch] text-ink/75">
                It often starts quietly, with a little pink in the sink.
              </p>
              <p className="mt-6 text-[13px] text-ink/75">Source: World Health Organization, Oral health fact sheet, 2025.</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* NEXT (waits her yes on section 0): 1 four questions · 2 four steps · 3 1B · 4 beyond the mouth · 5 lab honesty · 6 tonight. */}
      <div className="sr-only"><Link href={`/${locale}`}>Home</Link></div>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}
