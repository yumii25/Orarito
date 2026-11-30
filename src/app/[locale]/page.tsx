import Link from "next/link";
import Script from "next/script";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img, posters } from "@/content/images";
import { Photo } from "@/components/bits";
import { Reveal } from "@/components/Reveal";
import { BASE } from "@/lib/base";
import { HeroMedia } from "@/components/HeroMedia";
import { SensationMap } from "@/components/SensationMap";
import { FilmLoop } from "@/components/FilmLoop";
import { SignatureCarousel } from "@/components/SignatureCarousel";
import { WhisperMock } from "@/components/WhisperMock";
import { BoutiqueLockup } from "@/components/BoutiqueLockup";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const L = (p: string) => `/${locale}/${p}`;


  return (
    <>
      {/* SECTION 1 · Hero (approved English script, PART 3). SAMA hero: full-bleed media, centred serif headline, one pill button. */}
      <noscript><style>{".fx{opacity:1;transform:none}"}</style></noscript>
      <section className="relative isolate overflow-hidden text-cream h-[480px] md:h-[76vh] md:min-h-[620px] md:max-h-[860px]" aria-labelledby="hero-h">
        {/* SAMA proportions (their own 390 / 1440 screenshots, 26 Nov): mobile hero ~40% of the screen, desktop ~76%; header stays cream with texture (her decision 27 Nov);
            headline + ONE serif line + ONE rectangular button. Our "ORAL SKINCARE · LONGEVITY" is already engraved on the wall in the photo.
            Parked for another section (her choice): "THE AESTHETIC AND WELLNESS DUO" and "One step tonight. Years of it to come." */}
        <HeroMedia src={img.heroRoom.src} alt={t(img.heroRoom.alt, locale)} video="/video/hero-montage.mp4" />
        <div className="relative z-10 h-full mx-auto max-w-4xl px-6 flex flex-col items-center justify-end pb-12 md:justify-center md:pb-0 md:pt-10 text-center">
          {en ? (
            <div className="grid justify-items-center gap-4 md:gap-6">
              <Reveal>
                <h1 id="hero-h" className="font-display font-medium text-[34px] sm:text-[40px] md:text-[64px] leading-[1.08] max-w-3xl">
                  The new beauty ritual is happening in your <em>mouth</em>.
                </h1>
              </Reveal>
              <Reveal delay={150}>
                <p className="font-display text-[20px] md:text-[30px] leading-snug max-w-2xl">
                  Oral skincare, guided by a dentist who sees your smile as the heart of your longevity.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <Link href={L("daily-ritual") + "#evening"} className="btn-hero mt-1">Start tonight&rsquo;s step</Link>
              </Reveal>
              {/* Identity line ADDED under the hero button (her pick 30 Nov, option 1; the hero itself is unchanged). Friends did not understand what Orarito is.
                  30 Nov later (her pick 3): khaki box with the site's khaki paper texture (.bg-khaki), ink text, so the line pops. */}
              <Reveal delay={450}>
                <p className="bg-khaki font-display text-[18px] md:text-[22px] leading-snug max-w-xl md:max-w-3xl px-5 py-3 md:px-8" style={{ color: "#2A231B", boxShadow: "0 8px 24px rgba(42,35,27,.18)" }}>
                  Orarito is the oral care guide for every chapter of a woman&rsquo;s life.
                </p>
              </Reveal>
            </div>
          ) : (
            <Reveal>
              <h1 id="hero-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h1>
            </Reveal>
          )}
        </div>
      </section>

      {/* SIGNATURE RITUALS CAROUSEL = SAMA "Signature Services" (block 3 on SAMA, right after the hero). Her yes: stage-04 site map v2
          ("Signature rituals cards ✅ her yes"); section title "Our signature rituals" (structure-additions item 3, her yes).
          Card names = approved signature names. Card subtitles v2 (her rule 28 Nov: max 2 short sentences with a feeling, SAMA/Vogue voice) + button "Step inside" = DRAFTS by the creative director, shown for her approval. Images: existing files (stage-07 mapping, no repeats with other sections). The brushes image is NOT used here: her order 28 Nov, it belongs to 'when to replace your brush'. */}
      {/* Spacing measured on SAMA 1440: hero → title ≈ 130 px, title → cards ≈ 20 px, cards → dots 12 px, then the next block. */}
      <section className="pt-14 md:pt-[110px] pb-14 md:pb-16" aria-labelledby="sig-h">
        {en ? (
          <>
            <Reveal>
              <h2 id="sig-h" className="font-display text-center text-[38px] md:text-[56px] leading-[1.1] mb-5 md:mb-6 px-6">Our signature rituals</h2>
            </Reveal>
            <SignatureCarousel
              button="Step inside"
              cards={[
                { title: "The Morning & Evening Ritual", text: "Your skin has a daily routine. Now your smile does too.", href: L("daily-ritual"), img: img.profile.src, alt: t(img.profile.alt, locale), pos: "50% 40%" },
                { title: "The Space Between", text: "Where your brush stops. Where your ritual *begins*.", href: L("show-me-how/between-the-teeth"), img: posters["between-the-teeth"].src, alt: t(posters["between-the-teeth"].alt, locale), pos: "62% 50%" },
                { title: "Your Smile Profile", text: "No two smiles are alike. Yours deserves a routine of its *own*.", href: L("routine"), img: img.closeup.src, alt: t(img.closeup.alt, locale), pos: "50% 40%" },
                { title: "The 21-Day Smile Ritual", text: "One step a night. Twenty-one nights later, it’s simply *you*.", href: L("ritual"), img: img.hero.src, alt: t(img.hero.alt, locale), pos: "45% 22%", lift: 1.4 },
              ]}
            />
          </>
        ) : (
          <Reveal><h2 id="sig-h" className="text-center text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
      </section>

      {/* OUR PHILOSOPHY (moved up 29 Nov, her yes). Was SECTION 14 · Closing = "Our Philosophy" (her order 28 Nov: same as SAMA's Philosophy block, reverse-engineered).
          SAMA: full-bleed SPACE photo (no person), dark overlay, centred title + caps echo line + one-sentence belief + one button.
          Copy = creative-director DRAFT (waits her yes): caps line = her own parked line; paragraph folds in her
          "the aesthetic and wellness duo"; button = the approved hero action. The earlier closing line
          "One small step tonight. A vision we complete together." + "BUILT FOR THE LONG RUN" are parked (footer candidate). */}
      <section aria-labelledby="closing-h" className="curtain phil-bg relative min-h-[700px] md:min-h-[860px] flex items-end" style={{ backgroundImage: `url(${BASE}${img.boothWall.src})`, backgroundPosition: "50% 0%" }}>
        <div aria-hidden="true" className="absolute inset-0 hidden md:block" style={{ background: "rgba(42,35,27,.52)" }} />
        <div aria-hidden="true" className="absolute inset-0 md:hidden" style={{ background: "rgba(42,35,27,.15)" }} />
        {/* phones: the whole photo shows at the top (zoomed out, her order 28 Nov) and fades into the dark ground under the text */}
        <div aria-hidden="true" className="absolute inset-0 md:hidden" style={{ background: "linear-gradient(to bottom, rgba(58,46,36,0) 0, rgba(58,46,36,0) 150px, rgba(58,46,36,1) 230px)" }} />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 62% 58% at 50% 62%, rgba(30,20,12,.55), rgba(30,20,12,.25) 100%)" }} />
        <div className="phil-text relative z-10 mx-auto max-w-3xl px-6 pt-[250px] pb-20 md:pt-0 md:pb-24 text-center text-cream grid gap-6 md:gap-7 justify-items-center">
          {en ? (
            <>
              <Reveal><h2 id="closing-h" className="font-display text-[48px] md:text-[80px] leading-[1.05]">Our Philosophy</h2></Reveal>
              <Reveal delay={150}><p className="caps-label !text-[16px] md:!text-[20px] phil-caps">One step tonight. Years of it to come.</p></Reveal>
              <Reveal delay={300}>
                <p className="text-[18px] md:text-[21px] leading-relaxed max-w-2xl !font-normal">
                  At Orarito, the aesthetic and wellness duo, we combine oral skincare with a longevity-minded approach in one calm space of ritual, boutique and lab, supporting your smile, your wellbeing, and the years ahead.
                </p>
              </Reveal>
              <Reveal delay={450}><Link href={L("rituals")} className="btn-closing btn-sama mt-2">Start tonight&rsquo;s step</Link></Reveal>
            </>
          ) : (
            <h2 id="closing-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2>
          )}
        </div>
      </section>

      {/* SECTION 7 · Longevity (approved English script PART 3). Prompt: vanity-stone-sink-v1-flow.jpg as a curtain-wipe banner.
          SAMA rhythm again: photo banner + centred serif title (curtain wipe, 25% overlay) → a rounded card overlapping its bottom ONLY slightly (her order 28 Nov: never cover the toothpaste and brush, the idea of the photo).
          The medical line carries its source in small print (BRAND-SOURCE §0 item 14: every medical link has a source + association language). */}
      <section aria-labelledby="longevity-h" className="pb-20 md:pb-28">
        <div className="curtain relative h-[560px] md:h-[727px]" style={{ backgroundImage: `url(${BASE}${img.stoneSink.src})`, backgroundPosition: "50% 80%" }} role="img" aria-label={t(img.stoneSink.alt, locale)}>
          <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 55% at 50% 34%, rgba(42,35,27,.62), rgba(42,35,27,0) 100%)" }} />
          <div className="relative z-10 h-full flex items-start justify-center px-6 pt-20 md:pt-40 text-center">
            {en ? (
              <div className="grid gap-4 justify-items-center">
                <Reveal>
                  <h2 id="longevity-h" className="font-display text-cream text-[38px] md:text-[64px] leading-[1.1] max-w-3xl">
                    Not more years. More years <em>smiling</em>.
                  </h2>
                </Reveal>
                <Reveal delay={150}>
                  <p className="font-display text-cream text-[20px] md:text-[28px]">Your routine at thirty. Your smile at seventy.</p>
                </Reveal>
              </div>
            ) : (
              <Reveal><h2 id="longevity-h" className="text-cream text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
            )}
          </div>
        </div>
        {en && (
          <div className="relative z-10 -mt-[36px] md:-mt-[60px] mx-auto max-w-[760px] px-4">
            <Reveal delay={150}>
              <div className="bg-linen panel border hairline px-7 py-9 md:px-14 md:py-12 text-center grid gap-5 shadow-[0_10px_30px_rgba(42,35,27,.12)]">
                <p className="text-[17px] md:text-[19px] leading-relaxed">
                  Gum health is linked to how well we age. So we care for the mouth the way we care for our skin: daily, gently, for the long run.
                </p>
                <p className="text-[17px] md:text-[19px] leading-relaxed">
                  Large studies have also linked gum disease and tooth loss with memory decline and dementia, including Alzheimer&rsquo;s. A link is not proof. It is one more reason to start <em className="text-terracotta">tonight</em>.
                </p>
                <p className="caps-label text-olive">LONGEVITY STARTS TONIGHT</p>
                <p className="text-[12px] leading-relaxed text-muted">Sources: 2025 umbrella meta-analysis, Clin Exp Dent Res, PMC12606017; association only.</p>
              </div>
            </Reveal>
          </div>
        )}
      </section>

      {/* THE NAME (her pick C, 28 Nov; approved idea "one line explaining the name"). Ora = mouth (Latin os, oris) and "now" (Italian);
          rito = rite / ritual (Italian). Small, calm, centred: one place only, right under "Our Philosophy". */}
      {/* Her yes 29 Nov (SAMA transition): the name sits on a full-width khaki strip between the Longevity and Pink banners. */}
      <div className="bg-khaki">
      <section className="mx-auto max-w-3xl px-6 py-14 md:py-[72px] text-center grid gap-4 justify-items-center" aria-labelledby="name-h">
        {en ? (
          <>
            <Reveal><p id="name-h" className="caps-label text-terracotta !tracking-[.3em]">Or·a·ri·to · Oral + Rito</p></Reveal>
            <Reveal delay={150}>
              <p className="font-display text-[28px] md:text-[40px] leading-[1.25]">
                <em>Ora</em>: the mouth in Latin, <em className="text-terracotta">now</em> in Italian.<br className="hidden md:block" />{" "}
                <em>Rito</em>: the ritual we gather for, tonight.
              </p>
            </Reveal>
          </>
        ) : (
          <h2 id="name-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2>
        )}
      </section>
      </div>
      {/* SECTION 3 · The jolt (approved English script PART 3). SAMA page rhythm (SAMA-motion-instructions §1):
          photo banner with a centred serif title + curtain wipe (fixed background, page scrolls over it, 25% dark overlay)
          → a rounded sage card overlaps the bottom of the photo (half over the photo, half over the cream). */}
      <section aria-labelledby="jolt-h" className="pb-16 md:pb-24">
        <div className="curtain pink-sink relative h-[460px] md:h-[727px]" style={{ backgroundImage: `url(${BASE}${img.pinkSink.src})` }} role="img" aria-label={t(img.pinkSink.alt, locale)}>
          <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
          {/* extra soft scrim behind the title only: our wall is lighter than SAMA's photos, 25% alone gave 2.6:1 (needs 3:1) */}
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 42% at 50% 30%, rgba(42,35,27,.38), rgba(42,35,27,0) 100%)" }} />
          <div className="relative z-10 h-full flex items-start justify-center px-6 pt-20 md:pt-44 text-center">
            {en ? (
              <Reveal>
                <h2 id="jolt-h" className="font-display text-cream text-[38px] md:text-[64px] leading-[1.1] max-w-3xl">
                  Pink in the sink is common. It isn&rsquo;t <em>normal.</em>
                </h2>
              </Reveal>
            ) : (
              <Reveal><h2 id="jolt-h" className="text-cream text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
            )}
          </div>
        </div>
        {en && (
          <div className="relative z-10 -mt-[150px] md:-mt-[130px] mx-auto max-w-[760px] px-4">
            <Reveal delay={150}>
              <div className="moment-terra panel px-7 py-9 md:px-14 md:py-12 text-center">
                <p className="text-[17px] md:text-[19px] leading-relaxed">
                  Bleeding gums are often the first sign of gum inflammation, long before any pain. Tonight, brush the gum line gently, then clean between your teeth.
                </p>
                <p className="mt-5 caps-label">GUM CARE, CORRECTED</p>
              </div>
            </Reveal>
          </div>
        )}
      </section>

      {/* SECTION 2 · Seen (merged with Pink in the sink, her yes 29 Nov: banner + card first, then the chips) · Seen + sensation map (approved English script PART 3). No photo. SAMA: centred serif title, generous white space, fade-up. */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center" aria-labelledby="seen-h">
        {en ? (
          <div className="grid gap-6 md:gap-8 justify-items-center">
            <Reveal>
              <h2 id="seen-h" className="font-display title-accent text-[30px] md:text-[46px] leading-[1.15] max-w-3xl">
                You track your sleep, your steps and your skincare routine. Your mouth keeps a <em>record</em> too.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-muted max-w-xl">
                Tap what you notice today. We&rsquo;ll tell you what it may mean, and what to do tonight.
              </p>
            </Reveal>
            <SensationMap />
          </div>
        ) : (
          <Reveal><h2 id="seen-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
      </section>

      {/* SECTION 3B · Why we care: the 1 billion (her decisions 28 Nov: dark surface, words final, NO drawing, NO image).
          Source verified at WHO "Oral health" fact sheet (who.int, 17 Mar 2025): "Severe periodontal diseases are estimated to affect
          more than 1 billion cases worldwide"; her order: write "people". Spec: docs/proposals/gum-bleeding-story-from-sama-carousel-28nov.md */}
      <section className="surface-dark tex-dark py-20 md:py-28" aria-labelledby="billion-h">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
        {en ? (
          <>
            <Reveal><p className="caps-label text-on-olive-muted">ACCORDING TO WHO</p></Reveal>
            <Reveal delay={150}>
              <p aria-hidden="true" data-io className="num-curtain font-display leading-[.82] mt-6 mb-6 flex items-start" style={{ fontVariantNumeric: "lining-nums", fontFeatureSettings: '"lnum" 1', fontSize: "clamp(150px, 30vw, 440px)", letterSpacing: "-0.02em" }}>
                1B<span className="num-plus" style={{ color: "#D9A27C", fontSize: ".38em", marginLeft: ".06em", marginTop: ".12em" }}>+</span>
              </p>
            </Reveal>
            <div data-io className="num-line h-px w-[min(220px,40vw)] bg-cream/40 mb-8" aria-hidden="true" />
            <Reveal delay={700}>
              <h2 id="billion-h" className="font-display text-[34px] md:text-[54px] leading-[1.12] max-w-[16ch]">
                <span className="sr-only">More than one billion </span>people live with severe gum <em>disease.</em>
              </h2>
              <p className="mt-6 text-[17px] md:text-[19px] leading-relaxed max-w-[40ch] text-on-olive-muted">
                It often starts quietly.
              </p>
            </Reveal>
          </>
        ) : (
          <Reveal><h2 id="billion-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
        </div>
      </section>

      {/* SECTION 4 · Tonight's step (approved English script PART 3). SAMA "Invisalign" block (SAMA-full-analysis §4 block 5):
          a full photo + a text column. Image (her correction 28 Nov): a woman brushing her teeth, mirror-morning-01 (not the floss image). */}
      <section className="bg-linen py-20 md:py-28 mb-20 md:mb-28" aria-labelledby="step-h">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
          <Reveal className="fx-fade">
            <div className="panel overflow-hidden aspect-[4/5] max-h-[520px] md:max-h-none mx-auto w-full md:w-auto">
              <Photo image={img.mirror} locale={locale} sizes="(min-width: 768px) 50vw, 100vw" className="object-[50%_35%]" />
            </div>
          </Reveal>
          {en ? (
            <div className="grid gap-5 md:gap-6 text-center md:text-start justify-items-center md:justify-items-start">
              <Reveal delay={150}>
                <h2 id="step-h" className="font-display title-accent text-[34px] md:text-[52px] leading-[1.1]">
                  Brushed your teeth? <em>Not quite.</em>
                </h2>
              </Reveal>
              <Reveal delay={300}>
                <p className="text-[17px] md:text-[19px] leading-relaxed text-muted max-w-md">
                  Your brush can&rsquo;t fully reach the space between your teeth. Tonight, before bed, give it one strand of floss.
                </p>
              </Reveal>
              <Reveal delay={450}>
                <Link href={L("show-me-how/between-the-teeth")} className="btn-rect">Show me how</Link>
              </Reveal>
            </div>
          ) : (
            <Reveal><h2 id="step-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
          )}
        </div>
        </div>
      </section>

      {/* SECTION 5 · The contrast (approved English script PART 3). SAMA "Normal visit vs Gateway" comparison
          (SAMA-motion-instructions §5): "VS." badge = two rings pulsing to 1.75x, 3.2 s loop, second ring 1.1 s behind;
          "Goal" bar = a light sheen skewed 12°, every 9 s, starting after 1.5 s. No photo. */}
      <section className="c-sage py-20 md:py-28 mb-20 md:mb-28" aria-labelledby="contrast-h"><div className="mx-auto max-w-5xl px-4 md:px-6">
        {en ? (
          <>
            <Reveal>
              <h2 id="contrast-h" className="font-display title-accent text-center text-[34px] md:text-[52px] leading-[1.1] mb-10 md:mb-14">
                Same brush. A very different <em>routine.</em>
              </h2>
            </Reveal>
            <div className="relative grid md:grid-cols-2 gap-14 md:gap-8">
              <Reveal delay={150}>
                <div className="tex-cream panel h-full p-8 md:p-10 grid gap-6 content-between text-center" style={{ color: "#2A231B" }}>
                  <div className="grid gap-3">
                    <h3 className="font-display text-[28px] md:text-[32px]">A usual routine</h3>
                    <p className="text-[17px] text-muted">brush, rinse, done</p>
                  </div>
                  <p className="goal-bar">goal: clean for today</p>
                </div>
              </Reveal>
              <div className="vs-badge vs-wait" data-io aria-hidden="true"><span>VS.</span></div>
              <Reveal delay={300}>
                <div className="moment-mocha panel h-full p-8 md:p-10 grid gap-6 content-between text-center">
                  <div className="grid gap-3">
                    <h3 className="font-display text-[28px] md:text-[32px]">The Orarito Ritual</h3>
                    <p className="text-[17px]">the right step, in the right order</p>
                  </div>
                  <p className="goal-bar goal-bar--shine sheen-wait" data-io>goal: a smile that stays healthy for years</p>
                </div>
              </Reveal>
            </div>
          </>
        ) : (
          <Reveal><h2 id="contrast-h" className="text-[16px] tracking-wide text-center" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
      </div></section>

      {/* AWARENESS QUIZ ENTRY (her yes 29 Nov): right under the contrast, as an optional next step. */}
      {en && (
        <div className="-mt-6 md:-mt-10 pb-16 md:pb-24 text-center px-6">
          <Reveal><Link href={L("awareness")} className="text-[16px] md:text-[18px] underline underline-offset-4 decoration-ink/40 hover:decoration-ink">Test what you know: 9 beliefs we were taught</Link></Reveal>
        </div>
      )}

      {/* SECTION 6 · Worth (approved English script PART 3). Same SAMA photo + text column as section 4, mirrored
          (text left, photo right) so the page alternates. Image (prompt): vanity-tray-v3-toothpaste-candlefixed.jpg. */}
      <section className="bg-khaki py-20 md:py-28 mb-20 md:mb-28" aria-labelledby="worth-h">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
          {en ? (
            <div className="order-2 md:order-1 grid gap-5 md:gap-6 text-center md:text-start justify-items-center md:justify-items-start">
              <Reveal>
                <h2 id="worth-h" className="font-display title-accent text-[34px] md:text-[52px] leading-[1.1]">
                  Oral care was never a chore. It&rsquo;s <em>time for yourself.</em>
                </h2>
              </Reveal>
              <Reveal delay={150}>
                <p className="text-[17px] md:text-[19px] leading-relaxed text-ink max-w-md">Two minutes, every night, that are only yours.</p>
              </Reveal>
            </div>
          ) : (
            <Reveal className="order-2 md:order-1"><h2 id="worth-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
          )}
          <Reveal className="order-1 md:order-2 fx-fade" delay={150}>
            <div className="panel overflow-hidden aspect-[4/5] max-h-[520px] md:max-h-none mx-auto w-full">
              <Photo image={img.vanityTray} locale={locale} sizes="(min-width: 768px) 50vw, 100vw" className="object-[50%_55%]" />
            </div>
          </Reveal>
        </div>
        </div>
      </section>

      {/* PRESS-QUOTE STRIP (her order 28 Nov: SAMA khaki strip with a centred italic quote). Line approved 28 Nov:
          the sentence on her boutique wall. */}
      {en && (
        <section className="bg-khaki quote-strip py-14 md:py-20 mb-20 md:mb-28" aria-label="Quote">
          <Reveal>
            <p className="font-display italic text-[30px] md:text-[46px] leading-[1.15] px-6 text-ink">&ldquo;Oral care is the new skincare.&rdquo;</p>
          </Reveal>
        </section>
      )}

      {/* SECTION 8 · The mouth speaks first (approved English script PART 3). Her image pick 28 Nov: lips + metal brush
          (lips-metal-brush-v2-flow). SAMA photo + text column, photo LEFT (sections alternate: 4 left, 6 right, 8 left). */}
      {/* Her yes 29 Nov (SAMA transition): the lips photo becomes a full-width curtain banner (fixed on desktop, normal scroll on phones)
          and the approved title + line sit in a sage card that slides onto its lower edge. Words unchanged. */}
      <section className="pb-20 md:pb-28" aria-labelledby="speaks-h">
        <div className="curtain relative h-[460px] md:h-[727px]" style={{ backgroundImage: `url(${BASE}${img.lipsBrush.src})`, backgroundPosition: "50% 30%" }} role="img" aria-label={t(img.lipsBrush.alt, locale)} />
        <div className="relative z-10 -mt-[36px] md:-mt-[60px] mx-auto max-w-[760px] px-4">
          <Reveal delay={150}>
            <div className="c-sage panel px-7 py-9 md:px-14 md:py-12 text-center grid gap-5 shadow-[0_10px_30px_rgba(42,35,27,.12)]">
              {en ? (
                <>
                  <h2 id="speaks-h" className="font-display text-[30px] md:text-[40px] leading-[1.15]">
                    Sometimes the mouth is the first place a <em>change</em> shows.
                  </h2>
                  <p className="text-[17px] md:text-[19px] leading-relaxed">
                    A sore tongue, a dry mouth or bleeding gums can be linked to something happening elsewhere in the body. A sign in the mouth is a reason to check, not a diagnosis.
                  </p>
                </>
              ) : (
                <h2 id="speaks-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9 · The Orarito Ritual Protocol (approved English script PART 3). No photo and NO drawing (her rule 28 Nov:
          no new drawing without her draft yes). Three numbered beats with serif numerals and fine dividers, SAMA "small numbered annotations". */}
      <section className="surface-dark py-20 md:py-28 mb-20 md:mb-28" aria-labelledby="protocol-h">
        <div className="mx-auto max-w-5xl px-6  text-center">
        {en ? (
          <>
            <Reveal><p className="caps-label text-on-olive-muted mb-4">WHAT WE FOLLOW, EVERY DAY</p></Reveal>
            <Reveal delay={150}>
              <h2 id="protocol-h" className="font-display text-[34px] md:text-[52px] leading-[1.1] mb-12 md:mb-16">
                The Orarito Ritual <em>Protocol.</em>
              </h2>
            </Reveal>
            {/* SAMA accordion (her order 28 Nov): each beat opens to one line; height slide 0.45 s, arrow turns (public/js/sama.js). Lines approved by her 28 Nov. */}
            <div className="grid md:grid-cols-[minmax(0,340px)_1fr] gap-10 md:gap-12 items-center">
            <Reveal delay={150}><div className="relative panel overflow-hidden aspect-[4/5] max-w-[340px] mx-auto w-full"><Photo image={img.ritualLineup} locale={locale} sizes="340px" /></div></Reveal>
            <ol data-io className="line-draw grid border-t border-cream/25 text-start">
              {[
                ["Notice the signs.", "Bleeding, dryness, a change in breath: a reason to check, not a diagnosis."],
                ["Do one step tonight.", "One small step each night, shown in under a minute."],
                ["Keep it for the long run.", "Small nightly steps add up across years, the way skincare does."],
              ].map(([beat, line], i) => (
                <li key={beat} className="line-beat py-6">
                  <Reveal delay={300 + i * 150}>
                    <button type="button" data-acc aria-expanded="false" aria-controls={`beat-${i}`} className="w-full grid grid-cols-[auto_1fr] items-center gap-5 text-start cursor-pointer">
                      <span className="line-num block font-numeral text-[44px] md:text-[56px] leading-none text-palesage">{`0${i + 1}`}</span>
                      <span className="flex items-center justify-between gap-3 font-display text-[24px] md:text-[28px] leading-snug">
                        {beat}
                        <svg className="acc-arrow shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                      </span>
                    </button>
                    <div id={`beat-${i}`} className="acc-panel"><div><p className="pt-3 text-[16px] md:text-[17px] leading-relaxed font-light text-on-olive-muted max-w-[40ch] ps-[72px] md:ps-[84px]">{line}</p></div></div>
                  </Reveal>
                </li>
              ))}
            </ol>
            </div>
          </>
        ) : (
          <Reveal><h2 id="protocol-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
        </div>
      </section>

      {/* THE CAMPAIGN FILM (her choice 28 Nov: the ONLY video on the site; music rejected, audio track removed).
          Her pick 28 Nov: the original film, intro shortened (starts at 2.0 s of the lines-free base so the room shows ~1.4 s), 17.5 s. Its own block, shown the SAMA way (silent autoplay loop, no controls); never the hero (her order: hero unchanged)
          (the film has its own burned-in lines and a "Coming soon" end card). Position on the page: her call. */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 pb-16 md:pb-24" aria-label="Orarito film">
        <Reveal>
          <div data-io className="frame-open panel overflow-hidden bg-ink aspect-video shadow-[0_10px_30px_rgba(42,35,27,.12)]">
            <FilmLoop
              src={`${BASE}/video/orarito-ad-1080p-silent.mp4`}
              poster={`${BASE}/video/orarito-ad-poster-notext.jpg`}
              label="Orarito film, no sound"
              startDelay={1250}
            />
          </div>
        </Reveal>
      </section>

      {/* SECTION 11 · Oral care boutique teaser (approved English script PART 3). Prompt: on-the-go-pouch-v2-orarito.jpg + the lockup
          "LONGEVITY (curved above) · Orarito · ORAL CARE BOUTIQUE". SAMA "Meet the doctor" pattern: photo + a solid colour card side by side.
          Lockup card = mocha (her mock, right option). No button in the approved script. */}
      {/* Her yes 29 Nov: after the film the ground changes colour (SAMA transition): Boutique on the leaf-shadow wall, Storyline on taupe (new palette, transitions only). */}
      <div className="band-leaf py-20 md:py-28 mb-20 md:mb-28">
      <section className="mx-auto max-w-6xl px-4 md:px-6" aria-labelledby="boutique-h">
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          <Reveal>
            <div className="surface-dark panel h-full px-7 py-14 md:p-14 grid content-center justify-items-center text-center gap-8">
              <h2 id="boutique-h" className="sr-only">Oral care boutique</h2>
              <BoutiqueLockup />
              {en ? (
                <p className="text-[17px] md:text-[19px] leading-relaxed max-w-sm">
                  Not every product suits every woman. Here we choose, compare and explain each ingredient, for exactly what you need.
                </p>
              ) : (
                <p className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</p>
              )}
            </div>
          </Reveal>
          <Reveal delay={150} className="fx-fade">
            <div className="panel overflow-hidden h-full min-h-[300px] md:min-h-[520px] relative shelf-photo">
              <Photo image={img.pouch} locale={locale} sizes="(min-width: 768px) 50vw, 100vw" className="object-[40%_50%]" />
            </div>
          </Reveal>
        </div>
      </section>
      </div>

      {/* THE ORARITO EXPERIENCE = SAMA "The SAMA Experience" carousel (her order 28 Nov): one slide every 2.5 s, arrows + dots,
          photo + dark overlay + centred serif title + one sans line. Lines approved by her 28 Nov. Behaviour: public/js/sama.js. */}
      {en && (
        <section data-exp className="mx-auto max-w-6xl px-4 md:px-6 pb-20 md:pb-28" aria-labelledby="exp-h">
          <Reveal><h2 id="exp-h" className="font-display text-[34px] md:text-[52px] leading-[1.1] text-center mb-8 md:mb-10">The Orarito <em>Experience.</em></h2></Reveal>
          <div className="relative overflow-hidden panel" role="region" aria-roledescription="carousel" aria-label="The Orarito Experience" tabIndex={0}>
            <div data-exp-track className="exp-track">
              {[
                [img.roomSign, "The Ritual Room", "Where your evening steps live, one at a time.", L("rituals")],
                [img.boothWall, "The Boutique", "Shelves edited by a dentist, never by trends.", L("guide")],
                [img.labGlass, "The Oral Lab", "The science of your smile, in plain words.", L("health")],
              ].map(([im, title, line, href], i) => (
                <div key={i} className="relative h-[400px] md:h-[560px]" role="group" aria-roledescription="slide" aria-label={`${i + 1} of 3`}>
                  <Photo image={im as typeof img.hijabi} locale={locale} sizes="(min-width: 1152px) 1152px, 100vw" pos={["50% 12%", "56% 22%", "50% 30%", "50% 30%"][i]} /> {/* boutique x 56%: the whole wall sign stays in frame on phones */}
                  {/* Her rule 28 Nov: text never covers a face or the idea of the photo: text sits low, the gradient darkens only the bottom. */}
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(42,35,27,.05) 0%, rgba(42,35,27,.12) 45%, rgba(42,35,27,.68) 78%, rgba(42,35,27,.8) 100%)" }} />
                  <div className="absolute inset-x-0 bottom-0 grid justify-items-center text-center text-cream px-16 pb-12 md:pb-14 gap-2">
                    <h3 className="font-display text-[34px] md:text-[52px] leading-[1.1]">{title as string}</h3>
                    <p className="text-[17px] md:text-[19px] font-light">{line as string}</p>
                    {/* Her yes 28 Nov: each slide opens its page (same button as the signature carousel). */}
                    <Link href={href as string} className="sig-btn mt-2" tabIndex={i === 0 ? 0 : -1}>Step inside</Link>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" data-exp-prev aria-label="Previous slide" className="exp-arrow absolute left-3 md:left-5 top-1/2 -translate-y-1/2"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
            <button type="button" data-exp-next aria-label="Next slide" className="exp-arrow absolute right-3 md:right-5 top-1/2 -translate-y-1/2"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
          </div>
          <div className="flex justify-center gap-2.5 mt-4" role="group" aria-label="Slides">
            {[0, 1, 2].map((i) => <button key={i} type="button" data-exp-dot aria-label={`Go to slide ${i + 1}`} className="exp-dot" />)}
          </div>
        </section>
      )}

      {/* SECTION 13 · My storyline (approved English script PART 3, her own words). SAMA "Meet Dr. Jaskaren" block:
          a portrait + a stone-coloured text card (SAMA stone = our linen). Her order 28 Nov: NO founder face → image = the empty room (option C; her order: boutique wall not here, maybe section 14). Copy = creative-director Vogue rewrite (DRAFT, her final yes pending):
          her title idea 'never meant to be dull', Mouth Loob 'other skin' adapted (legal list), her chair, Orarito = the place that gathers us (not a routine). */}
      <div className="band-taupe py-20 md:py-28 mb-20 md:mb-28">
      <section className="mx-auto max-w-6xl px-4 md:px-6" aria-labelledby="story-h">
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          <Reveal className="fx-fade">
            <div className="panel overflow-hidden h-full min-h-[300px] md:min-h-[600px] relative">
              {/* framed on the engraved ORARITO sign, floor cropped (her order 28 Nov) */}
              <div className="absolute inset-0 origin-top scale-[1.35]"><Photo image={img.roomSign} locale={locale} sizes="(min-width: 768px) 60vw, 100vw" className="object-[50%_0%]" /></div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="bg-linen panel h-full px-7 py-12 md:p-14 grid content-center gap-6">
              {en ? (
                <>
                  <p className="caps-label text-terracotta">My storyline</p>
                  <h2 id="story-h" className="font-display text-[34px] md:text-[46px] leading-[1.1]">
                    Oral care was never meant to be dull. <span className="text-terracotta">I wanted it to feel <em>coveted</em>.</span>
                  </h2>
                  <p className="text-[17px] md:text-[19px] leading-relaxed text-ink">
                    Your mouth is your other skin, and it deserves the same devotion. In my chair, women kept asking me the same questions, always in a whisper. So we made Orarito the place that gathers us: the ritual, the boutique, the lab. Come in tonight.
                  </p>
                  <div className="grid gap-0 text-terracotta">
                    <p className="font-display italic text-[17px]">Until tonight,</p>
                    <p data-io className="sig-write text-[24px] md:text-[26px] leading-[1.1]" style={{ fontFamily: "var(--font-signature)" }}>Yumna Aboughaly</p>
                  </div>
                </>
              ) : (
                <h2 id="story-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2>
              )}
            </div>
          </Reveal>
        </div>
      </section>
      </div>

      {/* SECTION 12 · Every age (approved English script PART 3). Her correction 28 Nov: this section takes the GROUP photo
          (all ages, "Every age. One ritual."), not the engraved wall; khaki rejected here ("I didn't like the colours") → cream.
          Centred serif title + line, then the wide photo (faces never covered by text). */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 pb-20 md:pb-28 text-center" aria-labelledby="everyage-h">
        {en ? (
          <div className="grid gap-4 md:gap-5 justify-items-center mb-8 md:mb-12">
            <Reveal>
              <h2 id="everyage-h" className="font-display title-accent text-[40px] md:text-[64px] leading-[1.08]">
                For you. For her. For&nbsp;<em>us.</em>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-muted max-w-md">Guided by a dentist who cares how your smile ages.</p>
            </Reveal>
          </div>
        ) : (
          <Reveal><h2 id="everyage-h" className="text-[16px] tracking-wide mb-8" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
        )}
        <Reveal delay={300} className="fx-fade">
          <div className="panel overflow-hidden aspect-[1024/579]">
            <Photo image={img.group} locale={locale} sizes="(min-width: 1152px) 1152px, 100vw" className="object-[35%_55%]" />
          </div>
        </Reveal>
            </section>

      {/* SECTION 10 · Whisper It (approved English script PART 3). Image (prompt): public/img/hijabi-closeup-01.jpg.
          SAMA photo + text column, photo RIGHT (alternates with section 8). Mock form only, no backend. */}
      <section className="bg-blush py-20 md:py-28 mb-20 md:mb-28" aria-labelledby="whisper-h">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
          {en ? (
            <div className="order-2 md:order-1 grid gap-5 md:gap-6 text-center md:text-start justify-items-center md:justify-items-start">
              <Reveal><p className="font-display italic text-[26px] md:text-[30px] text-olive leading-none">Whisper It</p></Reveal>
              <Reveal delay={100}><p className="caps-label text-olive">NO NAME · NO LOGIN · ANSWERED BY A DENTIST</p></Reveal>
              <Reveal delay={150}>
                <h2 id="whisper-h" className="font-display title-accent text-[34px] md:text-[52px] leading-[1.1]">
                  The questions we never ask out loud. A dentist <em>answers</em> them here.
                </h2>
              </Reveal>
              <Reveal delay={300} className="w-full flex justify-center md:justify-start"><WhisperMock /></Reveal>
            </div>
          ) : (
            <Reveal className="order-2 md:order-1"><h2 id="whisper-h" className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h2></Reveal>
          )}
          <Reveal className="order-1 md:order-2" delay={150}>
            <div className="panel overflow-hidden aspect-[4/3] md:aspect-[4/4.6]">
              <Photo image={img.hijabiClose} locale={locale} sizes="(min-width: 768px) 50vw, 100vw" className="object-[62%_35%]" />
            </div>
          </Reveal>
        </div>
        </div>
      </section>

      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}
