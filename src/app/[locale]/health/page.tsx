import Link from "next/link";
import Script from "next/script";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { img } from "@/content/images";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/bits";
import { BASE } from "@/lib/base";
import { FilmLoop } from "@/components/FilmLoop";

/**
 * ORAL LAB page · text v2 SEQUENCE (docs/05-content/oral-lab-page-v2-SEQUENCE-28nov.md), the story director's audit applied,
 * her picks 28 Nov (bridge "Healthy gums don't bleed…", garden = photo, heart warning kept, "more than 100 studies", 3 chapters).
 * Story: moment → "that's me" → "not only me" → "and if I leave it?" → "beyond the mouth" → "it heals" → tonight → two more chapters.
 * SAMA rules (her standing order): each block its own palette colour + texture, fade-up 68 px/1.25 s, 150 ms stagger, headings 500 ms,
 * pulse/shine button, accordions for "Not proven". Number sources: docs/content/medical/oral-lab-numbers-sources-28nov.md.
 */
function Bridge({ children }: { children: React.ReactNode }) {
  return (
    <div className="band-khaki py-14 md:py-20 text-center px-6">
      <Reveal><p className="font-display italic text-[28px] md:text-[42px] leading-[1.2] max-w-3xl mx-auto text-ink">{children}</p></Reveal>
    </div>
  );
}

/* Her order 28 Nov: the five body links must POP, each its own strong palette colour + texture (not muted cream cards):
   blood sugar = sand-sage plaster (calmed for reading) · heart = textured mocha · pregnancy = sand · kidneys = SAMA olive canvas · memory = light clay. Her fix 28 Nov: no terracotta right after the terracotta "deeper" band. */
const POP = ["c-sage", "c-stone", "c-sage", "c-sage", "c-stone", "c-stone", "c-sage"]; // + joints, cancer (her order 30 Nov) // SAMA system: two card colours, checkerboard

function NotProven({ id, text }: { id: string; text: string }) {
  return (
    <div className="mt-4 border-t border-current/20">
      <button type="button" data-acc aria-expanded="false" aria-controls={id} className="w-full flex items-center justify-between gap-3 pt-3 cursor-pointer text-start">
        <span className="caps-label">Not proven</span>
        <svg className="acc-arrow shrink-0" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </button>
      <div id={id} className="acc-panel"><div><p className="pt-2 text-[15px] leading-relaxed font-light opacity-90">{text}</p></div></div>
    </div>
  );
}

export default async function Health({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const L = (p: string) => `/${locale}/${p}`;

  if (!en) {
    return (
      <section className="py-24 text-center"><h1 className="text-[16px] tracking-wide" lang="en" dir="ltr">Arabic copy pending approval</h1></section>
    );
  }

  return (
    <>
      {/* TOP STRIP · the three chapters (story director: a slim strip above the photo, so the story is not turned into a menu). */}
      <nav aria-label="Oral Lab chapters" className="bg-linen border-b hairline">
        <ul className="mx-auto max-w-6xl px-4 md:px-6 flex flex-wrap justify-center gap-x-6 gap-y-1 py-3 text-[12px] md:text-[13px] tracking-[.14em] uppercase font-display font-semibold">
          <li><a href="#ch1" className="text-olive">Chapter 1 · Your gums</a></li>
          <li aria-hidden="true" className="text-sand">—</li>
          <li><Link href={L("health/glp1-weight-loss-and-your-mouth")} className="hover:text-olive">Chapter 2 · GLP-1 and your mouth</Link></li>
          <li aria-hidden="true" className="text-sand">—</li>
          <li><Link href={L("health/sensitivity")} className="hover:text-olive">Chapter 3 · Tooth sensitivity</Link></li>
          <li aria-hidden="true" className="text-sand">—</li>
          <li><Link href={L("health/hormones")} className="hover:text-olive">Chapter 4 · Your hormones</Link></li>
        </ul>
      </nav>

      {/* BLOCK 0 · Opening (APPROVED, unchanged). Photo first, text under it on textured mocha (her order: nothing covers the girl). */}
      <section id="ch1" className="tex-cream text-ink" aria-labelledby="lab-h">
        <div className="relative h-[340px] md:h-[72vh] md:min-h-[560px] md:max-h-[820px]"><Photo image={img.labGlass} locale={locale} priority sizes="100vw" pos="50% 30%" /></div>
        <div className="mx-auto max-w-4xl px-6 flex flex-col items-center text-center pt-10 pb-12 md:pt-16 md:pb-20 gap-4">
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
        </div>
      </section>

      <Bridge>Healthy gums don&rsquo;t bleed. Here is how they <em>start</em>.</Bridge>

      {/* BLOCK 1 · In balance → the film → the first pink (old §1 questions + §2 steps MERGED; her question above each step; answers
          always visible). Surface: her linen-weave texture; cards rotate pale sage · khaki · SAMA olive. The garden is a PHOTO
          (her order): her petri-drop loop stands in until image G1 "The quiet garden" arrives. */}
      <section className="tex-cream py-20 md:py-28" aria-labelledby="steps-h">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 id="steps-h" className="sr-only">From healthy to the first bleeding, in three steps</h2>
          <Reveal>
            <div className="panel overflow-hidden aspect-[21/9] mb-8 md:mb-10 shadow-[0_10px_30px_rgba(42,35,27,.12)]">
              <FilmLoop src={BASE + "/video/oral-lab-petri-drop.mp4"} poster={BASE + "/video/oral-lab-petri-drop-poster.jpg"} label="A drop falling into a glass dish in the lab, no sound" />
            </div>
          </Reveal>
          <ol className="grid md:grid-cols-3 gap-4 md:gap-5">
            {[
              { n: "01", q: "What lives in my mouth?", t1: "In", em: "balance", stat: "700+", body: "More than 700 kinds of bacteria live in your mouth, most of them on your side. A healthy mouth is not an empty one; it is a balanced one. Nothing bleeds. Nothing aches.", cls: "c-stone" },
              { n: "02", q: "What is plaque?", t1: "The film you never", em: "see", stat: "8 hours", body: "It starts again within hours of brushing. Skip the gum line and the bacteria gather into plaque, a soft film that hugs the edge of the gum. Invisible at first, it is the fuzz you feel on your teeth by evening.", extra: "In as little as eight hours, plaque left in place can begin to harden into tartar, which only your dentist can remove.", cls: "c-sage" },
              { n: "03", q: "Why do my gums bleed? Is a little normal?", t1: "The first", em: "pink", stat: "10–21 days", body: "When plaque stays at the gum line, the gum becomes inflamed, and inflamed gum bleeds when it is touched. Common, yes. Normal, no. This is gingivitis, and it rarely hurts, which is exactly why it is so easy to ignore.", extra: "In a classic study, healthy gums left uncleaned turned inflamed in 10 to 21 days.", cls: "c-stone" },
            ].map((s, i) => (
              <li key={s.n}>
                <Reveal delay={150 + i * 150} className="h-full">
                  <div className={`panel h-full p-7 md:p-8 grid content-start gap-3 shadow-[0_10px_30px_rgba(42,35,27,.10)] ${s.cls}`}>
                    <span className="font-numeral text-[40px] leading-none opacity-70">{s.n}</span>
                    <p className="font-display italic text-[19px] md:text-[20px] leading-snug opacity-90">{s.q}</p>
                    <h3 className="font-display text-[28px] md:text-[30px] leading-[1.12]">{s.t1} <em>{s.em}</em></h3>
                    <span className="font-numeral text-[46px] md:text-[52px] leading-none">{s.stat}</span>
                    <p className="text-[16px] md:text-[17px] leading-relaxed font-light">{s.body}</p>
                    {s.extra && <p className="text-[14px] md:text-[15px] leading-snug font-light pt-3 border-t border-current/25 opacity-90">{s.extra}</p>}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={600}><div className="flex justify-center mt-10"><Link href={L("ritual")} className="btn-rect btn-sama">Start tonight&rsquo;s step</Link></div></Reveal>
        </div>
      </section>

      <Bridge>You are far from the only <em>one</em>.</Bridge>

      {/* BLOCK 2 · 1B, moved right after she recognises herself (audit option B: number + approved small line; Home's headline not repeated).
          Surface: her sage plaster. Source: WHO Oral health fact sheet 2025. */}
      <section className="tex-cream py-20 md:py-28" aria-labelledby="lab-billion-h">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Reveal><p className="caps-label text-ink/75">ACCORDING TO WHO</p></Reveal>
          <Reveal delay={150}>
            <p aria-hidden="true" className="font-display leading-[.82] mt-6 mb-6 flex items-start" style={{ fontVariantNumeric: "lining-nums", fontFeatureSettings: '"lnum" 1', fontSize: "clamp(150px, 30vw, 440px)", letterSpacing: "-0.02em" }}>
              1B<span style={{ color: "#7F4726", fontSize: ".38em", marginLeft: ".06em", marginTop: ".12em" }}>+</span>
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="h-px w-[min(220px,40vw)] bg-ink/30 mb-8" aria-hidden="true" />
            <h2 id="lab-billion-h" className="sr-only">More than one billion people live with severe gum disease</h2>
            <p className="font-display text-[28px] md:text-[42px] leading-[1.15] max-w-[22ch]">It often starts quietly, with a little pink in the <em>sink</em>.</p>
            <p className="mt-6 text-[13px] text-ink/75">Source: World Health Organization, Oral health fact sheet, 2025.</p>
          </Reveal>
        </div>
      </section>

      <Bridge>And if I leave it?</Bridge>

      {/* BLOCK 3 · Step 04 (APPROVED, moved). Surface: terracotta, the darkest step of the colour story. */}
      <section className="moment-terra py-20 md:py-28" aria-labelledby="deeper-h">
        <div className="mx-auto max-w-4xl px-6 grid md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-start">
          <Reveal><span className="font-numeral text-[72px] md:text-[110px] leading-none opacity-80">04</span></Reveal>
          <div>
            <Reveal delay={150}><h2 id="deeper-h" className="font-display font-light text-[38px] md:text-[56px] leading-[1.08]">When it goes <em>deeper</em></h2></Reveal>
            <Reveal delay={300}><p className="mt-5 text-[17px] md:text-[20px] leading-relaxed font-light max-w-[46ch]">Left for long, in some people it reaches the tissue and bone that hold the tooth. This is periodontitis. Its damage does not undo itself, but treatment and daily care can stop it going further.</p></Reveal>
          </div>
        </div>
      </section>

      <Bridge>And it does not always stay in the <em>mouth</em>.</Bridge>

      {/* BLOCK 4 · Beyond the mouth (APPROVED intro, note, five cards in strength order; heart warning kept by her) + ticker (her decision)
          + "What we know" folded in as the closing panel. Surface: khaki band; cards alternate cream and linen; closing panel SAMA olive. */}
      <section className="tex-cream py-20 md:py-28" aria-labelledby="beyond-h">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal><h2 id="beyond-h" className="font-display font-light text-[36px] md:text-[56px] leading-[1.08]">Your mouth is not a separate <em>world.</em></h2></Reveal>
            <Reveal delay={150}><p className="mt-5 text-[17px] md:text-[19px] leading-relaxed font-light">When gums stay inflamed for years, bacteria and inflammation from them can reach the bloodstream. That is why large studies keep finding the same pattern. Here is what is known, and what is not yet.</p></Reveal>
            <Reveal delay={300}><p className="mt-3 text-[14px] text-ink/75">&ldquo;Linked&rdquo; means found together more often in studies. It does not mean one causes the other.</p></Reveal>
          </div>

          {/* Ticker (her decision 28 Nov): 1B+ people · more than 100 studies (30 + 15 + 11 + 22 + 47 = 125 across the five links). */}
          <Reveal delay={450}>
            <div className="mt-10 flex flex-wrap justify-center items-baseline gap-x-10 gap-y-2 text-center">
              <span><span className="font-numeral text-[48px] md:text-[64px] leading-none">1B+</span> <span className="caps-label">people</span></span>
              <span><span className="font-numeral text-[48px] md:text-[64px] leading-none">100+</span> <span className="caps-label">studies</span></span>
            </div>
          </Reveal>

          <ul className="mt-12 grid md:grid-cols-2 gap-4 md:gap-5">
            {[
              { k: "BLOOD SUGAR · STRONG LINK, BOTH WAYS", q: "What do my gums have to do with blood sugar?", t1: "Your gums and your blood sugar talk to each", em: "other.", body: "It is the best-studied link of all. Diabetes raises the risk of gum disease, and gum disease is linked to blood sugar that is harder to control. In people living with both, treating the gums lowered average blood sugar (HbA1c) by about 0.4 points within three to four months.", stat: "0.4", statLine: "lower average blood sugar (HbA1c), 3–4 months after gum treatment", np: "That caring for your gums prevents diabetes.", src: "WHO (2025) · Cochrane, 30 trials (2022)" },
              { k: "HEART AND BLOOD VESSELS · MODERATE LINK", q: "Can my gums really affect my heart?", t1: "The gum line has a longer reach than you", em: "think.", body: "People with gum disease have heart attacks and strokes somewhat more often, even after smoking and other shared risks are counted. Experts think bacteria from inflamed gums slip into the blood during everyday chewing and brushing, and that the long-running inflammation may add to plaque in the arteries.", np: "That treating your gums prevents a heart attack or a stroke.", src: "EFP & World Heart Federation (2020) · Cochrane (2022)" },
              { k: "PREGNANCY · MODERATE LINK", q: "My gums bleed more now that I'm pregnant. Does it matter?", t1: "Two heartbeats. One", em: "smile.", body: "Pregnancy makes gums react more strongly to plaque, so many women see more pink in the sink. Gum disease in pregnancy is linked to a somewhat higher chance of early birth and low birth weight. Caring for your gums and seeing your dentist while pregnant are safe, and a check-up is the kindest step.", np: "That treating gums in pregnancy prevents early birth.", src: "Cochrane, 15 trials (2017) · meta-analysis of 11 studies (2025) · SDCEP (2024)" },
              { k: "KIDNEYS · MODERATE LINK", q: "Kidneys? What do gums have to do with kidneys?", t1: "The link no one mentions: your", em: "kidneys.", body: "People with gum disease develop chronic kidney disease more often, and people with kidney disease have more gum disease. Long-running inflammation is the shared thread researchers are following. Diabetes, high blood pressure and smoking explain part of it.", np: "Which comes first, or that gum treatment protects the kidneys.", src: "Meta-analysis of 22 studies (2024)" },
              { k: "MEMORY · STILL BEING STUDIED", q: "Is it true gum bacteria are linked to Alzheimer's?", t1: "Science is still writing this one:", em: "memory.", body: "Long-term studies found that people with poor gum health are somewhat more likely to develop memory decline or dementia later in life. The evidence is still weak, and early memory loss can itself make mouth care harder.", np: "Which comes first, or that gum care protects memory.", src: "Meta-analysis of 47 studies (2022) · umbrella review (2026)" },
              { k: "JOINTS · MODERATE LINK", q: "Can my gums have anything to do with my joints?", t1: "Two kinds of inflammation, often found", em: "together.", body: "Gum disease and rheumatoid arthritis appear together more often than chance would explain. In ten small trials, joint activity was slightly calmer three months after gum treatment. The evidence is still weak, and almost no one has looked beyond those three months.", np: "That caring for your gums protects your joints, or that any easing lasts.", src: "Umbrella review (2026) · meta-analysis of 10 trials (2026)" },
              { k: "CANCER · STILL BEING STUDIED", q: "I read that gum disease is linked to cancer. Is that true?", t1: "What the studies really say about", em: "cancer.", body: "The clearest link is with cancers of the mouth and throat, and smoking and alcohol explain part of it. For most other cancers, the links found so far are small, weak or absent. Even the researchers say these findings are not yet strong enough to act on. One thing is clear: an ulcer or patch in your mouth that has lasted three weeks needs your dentist within the week.", np: "That gum disease causes cancer, or that gum care lowers your risk.", src: "Umbrella review of 38 meta-analyses (2026) · umbrella review (2026)" },
            ].map((c, i) => (
              <li key={c.k} className={i === 0 ? "md:col-span-2" : ""}>
                <Reveal delay={150 + (i % 2) * 150} className="h-full">
                  <article className={`panel h-full p-7 md:p-9 shadow-[0_14px_36px_rgba(42,35,27,.18)] ${POP[i]}`}>
                    <p className="caps-label opacity-85">{c.k}</p>
                    <p className="mt-3 font-display italic text-[19px] md:text-[21px] opacity-85">&ldquo;{c.q}&rdquo;</p>
                    <h3 className="mt-2 font-display text-[28px] md:text-[34px] leading-[1.12]">{c.t1} <em>{c.em}</em></h3>
                    {c.k.startsWith("MEMORY") && <div className="relative mt-5 md:mt-4 md:float-right md:ms-6 md:mb-3 panel overflow-hidden aspect-[4/5] w-full max-w-[320px] md:w-[38%]"><Photo image={img.sixties} locale={locale} sizes="320px" pos="50% 30%" /></div>}

                    <div className={c.stat ? "mt-4 grid md:grid-cols-[1fr_auto] gap-6 items-start" : "mt-4"}>
                      <p className="text-[16px] md:text-[17px] leading-relaxed font-light">{c.body}</p>
                      {c.stat && (
                        <div className="md:text-right md:max-w-[220px]">
                          <span className="block font-numeral text-[64px] md:text-[88px] leading-none">{c.stat}</span>
                          <span className="block text-[13px] leading-snug opacity-80 mt-1">{c.statLine}</span>
                        </div>
                      )}
                    </div>
                    <NotProven id={`np-${i}`} text={c.np} />
                    <p className="mt-4 text-[13px] opacity-90">Source: {c.src}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={150}>
            <div className="mt-6 panel c-sage p-8 md:p-10 grid md:grid-cols-[1fr_1fr_1fr] gap-6 md:gap-10 shadow-[0_10px_30px_rgba(42,35,27,.12)]">
              <h3 className="font-display text-[30px] md:text-[36px] leading-[1.1]">What we know. What we are still <em>learning.</em></h3>
              <div><p className="caps-label mb-2">Known</p><p className="text-[16px] leading-relaxed font-light">Bleeding gums are a sign of inflammation. Daily cleaning can reverse the early stage. Diabetes and gum health affect each other.</p></div>
              <div><p className="caps-label mb-2">Still being learned</p><p className="text-[16px] leading-relaxed font-light">Whether caring for your gums protects the heart, the kidneys, a pregnancy or memory.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <Bridge>It took weeks to turn pink. It took about a week to <em>heal</em>.</Bridge>

      {/* BLOCK 5 · Tonight (APPROVED; "a dentist" → "your dentist", rule 11). Surface: textured mocha, pulsing button (SAMA). */}
      <section className="c-sage py-20 md:py-28" aria-labelledby="tonight-h">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal><p className="caps-label text-on-olive-muted">TONIGHT</p></Reveal>
            <Reveal delay={150}><h2 id="tonight-h" className="mt-3 font-display font-light text-[38px] md:text-[60px] leading-[1.06]">Tonight, it starts with <em>one</em> strand.</h2></Reveal>
            <Reveal delay={300}><p className="mt-5 text-[17px] md:text-[20px] leading-relaxed font-light">Clean between your teeth once. Then brush along the gum line for two minutes with a fluoride toothpaste. If a spot bleeds, be gentle with it, every night. Do not skip it.</p></Reveal>
            <Reveal delay={450}><div className="mt-8 flex justify-center"><Link href={L("ritual")} className="btn-closing btn-sama">Start tonight&rsquo;s step</Link></div></Reveal>
          </div>
          <Reveal delay={300}>
            <div className="mt-14">
              <p className="caps-label text-center text-on-olive-muted mb-5">When to see your dentist</p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  ["Today", "Swelling of the face or gum with fever, or trouble swallowing or opening your mouth.", "c-stone"],
                  ["Within a week", "Gums that bleed most days, a loose tooth, gums pulling back, a bad taste that stays, an ulcer that has lasted three weeks.", "c-stone"],
                  ["At your next check-up", "Occasional bleeding with no other sign. Book now if you are pregnant, planning a pregnancy, or living with diabetes.", "c-stone"],
                ].map(([w, txt, cls]) => (
                  <div key={w} className={`panel p-6 md:p-7 ${cls}`}>
                    <p className="font-display text-[24px] md:text-[26px] leading-tight">{w}</p>
                    <p className="mt-2 text-[15px] md:text-[16px] leading-relaxed font-light">{txt}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Bridge>The lab has two more <em>stories</em>.</Bridge>

      {/* BLOCK 6 · Two doors (her 3-topic decision). GLP-1 door = her pick C. Sensitivity door = proposal. Surface: cream band;
          doors SAMA olive (with photo) and terracotta. */}
      <section className="tex-cream pb-24 md:pb-32" aria-label="Two more chapters">
        <div className="mx-auto max-w-6xl px-4 md:px-6 grid md:grid-cols-2 gap-5">
          {[
            { ch: "Chapter 2", title: <>Everyone talks about what the injection does to appetite. Few ask what it does to your <em>mouth</em>.</>, dek: "Taste, saliva and acid reflux: what is reported, what is still being studied, and the step for tonight.", href: L("health/glp1-weight-loss-and-your-mouth"), image: img.glp1Pen, cls: "c-sage" },
            { ch: "Chapter 3", title: <>That sharp little <em>wince</em> at the first cold sip.</>, dek: "It is a sign that a surface is open. It can often be calmed.", href: L("health/sensitivity"), image: img.glp1, cls: "c-stone" },
          ].map((d, i) => (
            <Reveal key={d.ch} delay={150 + i * 150} className="h-full">
              <Link href={d.href} className={`group panel overflow-hidden h-full flex flex-col shadow-[0_10px_30px_rgba(42,35,27,.14)] ${d.cls}`}>
                {d.image && <div className="relative h-[260px] md:h-[300px]"><Photo image={d.image} locale={locale} sizes="(min-width: 768px) 50vw, 100vw" pos={d.image === img.glp1Pen ? "50% 52%" : "50% 35%"} /></div>}
                <div className="p-8 md:p-10 flex flex-col items-start gap-3 flex-1">
                  <p className="caps-label opacity-85">{d.ch}</p>
                  <h3 className="font-display text-[28px] md:text-[34px] leading-[1.12]">{d.title}</h3>
                  <p className="text-[16px] md:text-[17px] leading-relaxed font-light opacity-90">{d.dek}</p>
                  <span className="sig-btn mt-auto">Step inside</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}
