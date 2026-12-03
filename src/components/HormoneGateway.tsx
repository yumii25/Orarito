import Link from "next/link";
import Script from "next/script";
import type { Locale } from "@/lib/config";
import { img } from "@/content/images";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/bits";
import { BASE } from "@/lib/base";

/**
 * ORAL LAB · "The Oral Hormone Gateway" (3 Dec 2026).
 * Built EXACTLY from the approved Claude Design v1.3 (her "Yes", 3 Dec):
 * docs/06-design/claude-design-3dec-oral-hormone-gateway/ (README + design-source.dc.html). Text = her brief, word for word.
 * MOTION = the GLP-1 / Sensitivity article's, nothing new: <Reveal> (rise 68 px, 1.25 s, once) at 0 / 150 / 300 / 450 ms
 * (h2 at 150 ms), the cover inside <header> like LabArticle; photos are not wrapped, so SiteMotion fades them only
 * (and leaves the cover still when it is on the first screen). No curtain wipe (Home only).
 * Phone (< 768 px): one column; photos come right after their chapter bar.
 */

const INK = "#2A231B";
const TERRA = "#7F4726";

/** Key word: same italic, its own colour (design `.k`). */
function K({ c = TERRA, children }: { c?: string; children: React.ReactNode }) {
  return <em style={{ color: c }}>{children}</em>;
}

/* Type scale from the design (desktop / phone ≤ 700 px in the canvas → md breakpoint here). */
const CAP = "caps-label";
const H2 = "font-display font-light text-[32px] md:text-[46px] leading-[1.1]";
const SCENE = "font-display italic font-light text-[20px] md:text-[22px] leading-[1.45]";
const STRIKE = "font-display italic font-light text-[26px] md:text-[38px] leading-[1.2]";
const BRIDGE = "font-display italic font-light text-[21px] md:text-[28px] leading-[1.375]";
const BODY = "text-[17px] md:text-[19px] leading-[1.625] font-light";
const W = "mx-auto w-full max-w-[1024px] px-6";
const SEC = "py-16 md:py-24";
const TX = "hg-tx"; // shade paper + warm tint, 352 px (design `.tx`)

function Bar({ bg, children, className = "" }: { bg: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${TX} min-h-[120px] md:min-h-[150px] py-7 md:py-6 flex items-center justify-center ${className}`} style={{ backgroundColor: bg }}>
      <div className={W}>{children}</div>
    </div>
  );
}

function ChapterBar({ bg, numColor, n, label }: { bg: string; numColor: string; n: string; label: string }) {
  return (
    <Bar bg={bg}>
      <Reveal>
        <div className="flex items-center gap-5 md:gap-8">
          <span className="font-display font-light text-[48px] md:text-[72px] leading-none" style={{ color: numColor }}>{n}</span>
          <span className={CAP} style={{ color: INK }}>{label}</span>
        </div>
      </Reveal>
    </Bar>
  );
}

function BridgeLine({ children, bg, className = "" }: { children: React.ReactNode; bg?: string; className?: string }) {
  return (
    <div className={`${bg ? TX : ""} pt-[72px] pb-9 text-center px-6 ${className}`} style={bg ? { backgroundColor: bg } : undefined}>
      <Reveal><p className={BRIDGE}>{children}</p></Reveal>
    </div>
  );
}

function Rule({ color, w = 64, className = "" }: { color: string; w?: number; className?: string }) {
  return <div aria-hidden="true" className={`h-px ${className}`} style={{ width: w, background: color }} />;
}

const TIPS = [
  "sip cold water often and keep a glass by the bed",
  "chew sugar-free gum",
  "brush twice a day",
  "choose an alcohol-free mouthwash",
  "and ask the pharmacist about gels, sprays or lozenges.",
];

const PLAN = [
  "A home routine and hygiene plan made for your stage of life.",
  "A cleaning every 2 to 3 months if inflammation keeps coming back.",
  "Saliva tests that stay ahead of the bacteria: aMMP-8 (an enzyme that shows how fast the collagen in your gums is breaking down), harmful bacteria, and your genetic risk for IL-6 (a messenger that drives inflammation).",
  "Advice on food and drink for acidity and decay risk.",
  "CBCT scans (a 3D dental X-ray) and X-rays read with the help of AI, for early detection.",
  "Dental and medical care that work as one team.",
];

export function HormoneGateway({ locale }: { locale: Locale }) {
  return (
    <div className="hg text-ink">
      {/* BLOCK 0 · COVER · ivory #E7D5C3 band + full-width HORMONES photo + sand strip */}
      <header>
        <div className={`${TX} py-20 md:py-28 text-center`} style={{ backgroundColor: "#E7D5C3" }}>
          <div className={`${W} max-w-[896px]`}>
            <Reveal><p className={`${CAP} mb-7`} style={{ color: TERRA }}>The Oral Hormone Gateway</p></Reveal>
            <Reveal delay={150}>
              <h1 className="font-display font-light text-[34px] md:text-[58px] leading-[1.08]">Your hormones have a gateway. It is your <K>mouth</K>.</h1>
            </Reveal>
            <Reveal delay={300}>
              <p className="font-display font-light text-[18px] md:text-[23px] leading-[1.375] mt-7 mx-auto max-w-[620px]">Your gums feel every chapter, from puberty to menopause.</p>
            </Reveal>
          </div>
        </div>
        <div className="relative w-full aspect-[16/9]"><Photo image={img.hormonesCover} locale={locale} priority sizes="100vw" /></div>
        <div className={`${TX} h-[14px]`} style={{ backgroundColor: "#D4BBA4" }} />
      </header>

      {/* BLOCK 1 · WHAT WE HEAR · cream */}
      <section className={SEC} aria-labelledby="hg-two-sentences">
        <div className={W}>
          <Reveal><p className={`${CAP} mb-5`} style={{ color: TERRA }}>The two sentences</p></Reveal>
          <Reveal delay={150}><h2 id="hg-two-sentences" className={H2}>Two sentences. Heard in every dental <K>chair</K>.</h2></Reveal>
          <Reveal delay={300}>
            <div className={`${SCENE} mt-9 grid gap-[14px]`}>
              <p>She settles into the chair, and before the light is even on, she says it.</p>
              <p>&ldquo;I never had a problem with my teeth until&hellip;&rdquo; Until my teens. Until my pregnancy. Until menopause.</p>
              <p>Or the second one, said more quietly: &ldquo;I brush, I floss, I never skip a check-up, and still something goes wrong. My husband hardly brushes, and his teeth are fine.&rdquo;</p>
            </div>
          </Reveal>
          <Reveal delay={450}>
            <Rule color="#765744" className="mt-11 mb-7" />
            <p className={`${STRIKE} max-w-[768px]`}>If you have said either one, put the blame down. Often, hormones are part of the answer.</p>
          </Reveal>
        </div>
      </section>

      {/* Bridge on ivory bar */}
      <Bar bg="#E7D5C3" className="text-center">
        <Reveal><p className={BRIDGE}>Two of them, to be <K>exact</K>.</p></Reveal>
      </Bar>

      {/* BLOCK 2 · TWO HORMONES · title left / body right; striking line centred, no card */}
      <section className={SEC} aria-labelledby="hg-two-hormones">
        <div className={`${W} grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-[72px] items-start`}>
          <div>
            <Reveal><p className={`${CAP} mb-5`} style={{ color: TERRA }}>Estrogen and progesterone</p></Reveal>
            <Reveal delay={150}><h2 id="hg-two-hormones" className={H2}>Two hormones. A bigger role than you were <K>told</K>.</h2></Reveal>
            <Reveal delay={300}><p className={`${SCENE} mt-7`}>The two hormones that set the rhythm of your cycle also reach your mouth.</p></Reveal>
          </div>
          <Reveal delay={300} className="md:pt-10">
            <div className={`${BODY} grid gap-[14px]`}>
              <p>Decay and gum disease have many causes. Still, estrogen and progesterone shape a woman&rsquo;s mouth at every stage of her life, and dental training gives them only a few pages.</p>
              <p>Your mouth carries receptors for both: tiny docking points that let a tissue read a hormone. They sit in your gums, in the fibres that hold each tooth in its socket, in your salivary glands, your jawbone and your jaw joint (TMJ, the hinge just in front of your ear).</p>
              <p>When the levels move, three things can move with them: the blood that reaches your gums, how strongly your immune system reacts when the bacteria in your mouth shift, and how much saliva you make.</p>
            </div>
          </Reveal>
        </div>
        <div className={`${W} mt-16 md:mt-[72px] text-center`}>
          <Reveal delay={450}><p className={`${STRIKE} max-w-[768px] mx-auto`}>When your gums change with your life, it is not always your brush.</p></Reveal>
        </div>
      </section>

      {/* Bridge + CHAPTER ONE bar */}
      <div className="pb-9 text-center px-6"><Reveal><p className={BRIDGE}>The first chapter starts <K>early</K>.</p></Reveal></div>
      <ChapterBar bg="#E8CFC4" numColor="#8A5F57" n="01" label="Chapter one · Puberty" />

      {/* BLOCK 3 · PUBERTY · base #F6EBE6 · one centred column, no card */}
      <section className={`${TX} ${SEC}`} style={{ backgroundColor: "#F6EBE6" }} aria-labelledby="hg-puberty">
        <div className={`${W} max-w-[808px]`}>
          <Reveal delay={150}><h2 id="hg-puberty" className={`${H2} text-center`}>Her first skincare shelf. Her first gum <K c="#8A5F57">story</K>.</h2></Reveal>
          <Reveal delay={300}><p className={`${SCENE} mt-6 mb-9 mx-auto text-center max-w-[620px]`}>The first lip gloss. The first cleanser of her own. The same months, her gums begin to change too.</p></Reveal>
          <Reveal delay={300}>
            <div className={`${BODY} grid gap-[14px]`}>
              <p>When puberty begins, the ovaries start making estrogen and progesterone. Higher levels send more blood to the gums, so they react more to bacteria and become inflamed more easily. This is gingivitis: inflamed gums.</p>
              <p>The time to prepare her, and her parents, is before this stage, with a good home routine. Plaque (the soft film of bacteria) that the brush and floss leave behind now does more harm than before. And advice on food and drink lowers her risk of decay. Her dental team can guide all three.</p>
            </div>
          </Reveal>
          <Reveal delay={450}>
            <Rule color="#D3AFA6" w={56} className="mt-12 mb-7 mx-auto" />
            <p className={`${STRIKE} mx-auto text-center max-w-[680px]`}>Her skin gets a routine at thirteen. Her gums deserve one too.</p>
          </Reveal>
        </div>
      </section>

      {/* Bridge + CHAPTER TWO bar */}
      <BridgeLine bg="#F3E9DE">Then the hormones start to <K>move</K> every month.</BridgeLine>
      <ChapterBar bg="#D4BBA4" numColor={TERRA} n="02" label="Chapter two · Your cycle" />

      {/* BLOCK 4 · YOUR CYCLE · editorial line full width on #D4BBA4, then title left / body right */}
      <div className={`${TX} pt-6 pb-14 md:pb-[104px]`} style={{ backgroundColor: "#D4BBA4" }}>
        <div className={W}>
          <Reveal><p className="font-display italic font-light text-[33px] md:text-[54px] leading-[1.14]">Gums that bleed in the same week every month are following your <K>cycle</K>.</p></Reveal>
        </div>
      </div>
      <section className={`${TX} ${SEC}`} style={{ backgroundColor: "#F3E9DE" }} aria-labelledby="hg-cycle">
        <div className={`${W} grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-[72px] items-start`}>
          <div>
            <Reveal delay={150}><h2 id="hg-cycle" className={H2}>Same routine. A different <K>week</K>.</h2></Reveal>
            <Reveal delay={300}><p className={`${SCENE} mt-7`}>The same brush, the same paste, the same two minutes. Then, one week a month, a trace of pink in the sink.</p></Reveal>
          </div>
          <Reveal delay={300} className="md:pt-2">
            <div className={`${BODY} grid gap-[14px]`}>
              <p>Estrogen climbs before ovulation, in the middle of your cycle. In the last phase, one to two days before your period, both estrogen and progesterone are raised.</p>
              <p>In those days your gums can over-react to even a little build-up, and mouth ulcers (aphthous ulcers: small, painful sores inside the mouth) come more easily. The tenderness and the bleeding usually settle once your period starts.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bridge + CHAPTER THREE bar */}
      <BridgeLine bg="#F1EFE4">And in one chapter, the stakes rise for <K c="#6F6B57">two</K>.</BridgeLine>
      <ChapterBar bg="#E3DFC4" numColor="#6F6B57" n="03" label="Chapter three · Pregnancy" />

      {/* BLOCK 5 · PREGNANCY · large photo LEFT (4:5), title + scene + the ONLY pull card RIGHT, body in 2 columns below */}
      <section className={`${TX} ${SEC}`} style={{ backgroundColor: "#F1EFE4" }} aria-labelledby="hg-pregnancy">
        <div className={`${W} grid md:grid-cols-2 gap-8 md:gap-14 items-center`}>
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden"><Photo image={img.hormonesPregnancy} locale={locale} sizes="(min-width: 768px) 488px, 100vw" /></div>
          <div>
            <Reveal delay={150}><h2 id="hg-pregnancy" className={H2}>A higher risk. Treat early, treat <K c="#6F6B57">safely</K>.</h2></Reveal>
            <Reveal delay={300}><p className={`${SCENE} mt-7`}>The vitamins are on the counter, the nursery has a colour. The dental visit is the one appointment moved to &ldquo;after the baby&rdquo;.</p></Reveal>
            <Reveal delay={450}>
              <div className={`${TX} rounded-[28px] shadow-[0_10px_30px_rgba(42,35,27,.10)] p-6 md:p-8 mt-9`} style={{ backgroundColor: "#E3DFC4" }}>
                <div aria-hidden="true" className="w-12 h-[2px] mb-5" style={{ background: "#D2CEAB" }} />
                <p className={STRIKE}>Of everything you postpone until after the baby, the dental visit is the one to keep.</p>
              </div>
            </Reveal>
          </div>
        </div>
        <div className={`${W} mt-16`}>
          <Reveal delay={300}>
            <div className={`${BODY} md:columns-2 md:gap-14 [&>p]:mb-[14px] [&>p]:break-inside-avoid-column`}>
              <p>Dental care is safe in every trimester. An infection left untreated is a bigger risk to a healthy pregnancy than routine or emergency treatment.</p>
              <p>Better still, finish major treatment before you conceive. It lowers the chance of passing infection to the baby.</p>
              <p>Diabetes that begins in pregnancy (gestational diabetes) raises your lifetime risk of type 2 diabetes.</p>
              <p>And this chapter is shared. Harmful mouth bacteria can pass between partners through kissing, shared drinks and oral sex, so your partner&rsquo;s treatment and cleanings count too. Some dental practices see women who are pregnant or trying, and ideally their partners, for a cleaning every 2 to 3 months, to keep harmful bacteria low.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bridge + CHAPTER FOUR bar */}
      <BridgeLine>Years later, a quieter chapter <K>begins</K>.</BridgeLine>
      <ChapterBar bg="#EFE6DA" numColor={TERRA} n="04" label="Chapter four · Perimenopause and menopause" />

      {/* BLOCK 6 · MENOPAUSE · mirror: text LEFT, tea photo RIGHT (phone: photo first); tips with rose dots; slim #DCCFC0 band */}
      <section className={SEC} aria-labelledby="hg-menopause">
        <div className={`${W} grid md:grid-cols-2 gap-8 md:gap-14 items-start`}>
          <div>
            <Reveal delay={150}><h2 id="hg-menopause" className={H2}>A new chapter. A drier <K>mouth</K>.</h2></Reveal>
            <Reveal delay={300}><p className={`${SCENE} mt-7`}>A glass of water now lives by the bed. Your morning coffee tastes different.</p></Reveal>
            <Reveal delay={300}>
              <div className={`${BODY} mt-6`}>
                <p className="mb-[14px]">Menopause is reached after 12 months without a period, usually between 45 and 55, sometimes earlier. The years of change before it are called perimenopause, and their symptoms usually last several years.</p>
                <p className="mb-[14px]">Women report changes in the mouth at this stage: less saliva and a mouth that feels dry, food that tastes different, a burning feeling, and lower bone density, the change behind osteoporosis, which can show as gums that recede.</p>
                <p className="mb-2">For a dry mouth:</p>
                <ul className="flex flex-col gap-1.5">
                  {TIPS.map((tip) => (
                    <li key={tip} className="flex gap-3.5 items-baseline">
                      <span aria-hidden="true" className="flex-none w-1.5 h-1.5 rounded-full -translate-y-[3px]" style={{ background: "#AF837A" }} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div className="relative order-first md:order-none aspect-[3/4] rounded-[28px] overflow-hidden"><Photo image={img.hormonesMenopause} locale={locale} sizes="(min-width: 768px) 488px, 100vw" /></div>
        </div>
        <div className={`${TX} mt-20 py-8`} style={{ backgroundColor: "#DCCFC0" }}>
          <div className={`${W} text-center`}>
            <Reveal delay={150}><p className={`${STRIKE} mx-auto max-w-[900px]`}>Still dry after a few weeks? Bring it to your dentist and your doctor. A medicine you take can be the cause.</p></Reveal>
          </div>
        </div>
      </section>

      {/* Bridge on warm-ivory bar */}
      <Bar bg="#DCCFC0" className="text-center">
        <Reveal><p className={BRIDGE}>Four chapters. One plan that can see them <K>coming</K>.</p></Reveal>
      </Bar>

      {/* BLOCK 7 · YOUR CHAPTER PLAN · stone card #F1EFE4 on linen shade; six items as a menu */}
      <section className={SEC} aria-labelledby="hg-plan">
        <div className={W}>
          <Reveal>
            <div className="hg-ln rounded-[28px] shadow-[0_10px_30px_rgba(42,35,27,.10)] p-6 md:p-12 text-center" style={{ backgroundColor: "#F1EFE4" }}>
              <p className={`${CAP} mb-5`} style={{ color: TERRA }}>Your chapter plan</p>
              <h2 id="hg-plan" className={`${H2} max-w-[860px] mx-auto`}>Your skincare changes with your skin. Your dental care can change with your <K>life</K>.</h2>
              <p className={`${SCENE} mt-7 mx-auto max-w-[680px]`}>You would never use the same serum at fifteen and at fifty. Yet most dental care stays the same from chapter to chapter.</p>
              <p className={`${BODY} mt-8 mb-2 mx-auto max-w-[640px]`}>Few women are ever told about these shifts. Your dental team can tailor your care:</p>
              <ul className="font-display font-light text-[20px] md:text-[22px] leading-[1.4] max-w-[720px] mx-auto">
                {PLAN.map((item, i) => (
                  <li key={i} className="py-5" style={i < PLAN.length - 1 ? { borderBottom: "1px solid #D2CEAB" } : undefined}>{item}</li>
                ))}
              </ul>
              <p className={`${STRIKE} mt-11 mx-auto max-w-[768px]`}>At your next visit, tell your dental team which chapter you are in.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BLOCK 8 · CLOSING QUOTE · the only mocha */}
      <section className="moment-mocha py-24 md:py-[140px] text-center" aria-label="Closing quote">
        <div className={`${W} max-w-[896px]`}>
          <Reveal><p className="font-display italic font-light text-[34px] md:text-[54px] leading-[1.2]" style={{ color: "#FEFCF4" }}>&ldquo;The new era of dentistry reads the next chapter before it <span style={{ color: "#E6D9B0" }}>begins</span>.&rdquo;</p></Reveal>
        </div>
      </section>

      {/* BLOCK 9 · WHISPER IT · the only sage surface; sources */}
      <section className={SEC} aria-label="Whisper it">
        <div className={W}>
          <Reveal>
            <div className="c-sage rounded-[28px] shadow-[0_10px_30px_rgba(42,35,27,.10)] p-6 md:p-12 text-center">
              <p className="font-display font-light text-[26px] md:text-[36px] leading-[1.25] mx-auto max-w-[720px]">Some questions feel too small for an appointment, or too private to say out loud. Whisper it to us.</p>
              <Link href={`/${locale}#whisper-h`} className="btn-closing mt-10">Whisper it</Link>
            </div>
          </Reveal>
          <p className="text-[13px] mt-10 mb-2.5 text-center">For education only. It does not replace the dentist and doctor who know you.</p>
          <p className="text-[13px] leading-[1.6] text-center max-w-[900px] mx-auto hg-src">
            Sources: ADA MouthHealthy. Hormones and dental health: what every woman needs to know. <a href="https://www.mouthhealthy.org/all-topics-a-z/hormones">https://www.mouthhealthy.org/all-topics-a-z/hormones</a> · Cornejo Ulloa P, et al. Sex steroid hormones: an overlooked yet fundamental factor in oral homeostasis in humans. Frontiers in Endocrinology, 2024. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11300310/">https://pmc.ncbi.nlm.nih.gov/articles/PMC11300310/</a> · NHS. Menopause. <a href="https://www.nhs.uk/conditions/menopause/">https://www.nhs.uk/conditions/menopause/</a>
          </p>
        </div>
      </section>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </div>
  );
}
