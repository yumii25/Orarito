import Link from "next/link";
import Script from "next/script";
import { Reveal } from "@/components/Reveal";
import { Rich } from "@/components/Guide";
import { BASE } from "@/lib/base";
import { LOCALES, type Locale } from "@/lib/config";

/**
 * THE DAILY RITUAL (her yes 30 Nov): ChatGPT Daily Ritual v1 (docs/05-content/chatgpt/daily-ritual-v1-29nov.md)
 * with her 29–30 Nov decisions applied (CLAUDE.md): hyaluronic acid = the hero, Mouth Loob way, "preferable";
 * brush first, then between the teeth twice a day (no "UK favours before" / "twice not settled" lines);
 * tongue morning and evening; dental-team table approved; toothpaste range 1,350–1,500 ppm, no adult amount line.
 * Look = Ritual chapter tones (light close shades + colour bars + mocha closing), hyaluronic acid in rose + green onyx.
 */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type Step = { id: string; name: string; q: string; body: string[]; img: string; alt: string; pos?: string; hero?: boolean };

const STEPS: Step[] = [
  {
    id: "morning", name: "The Morning Ritual", q: "Where do your bristles *land*?",
    body: [
      "Find the edge where each tooth meets the gum. Choose a small brush head with soft bristles. Look for 1,350 to 1,500 ppm F on your toothpaste. That means parts per million of fluoride, the ingredient that helps protect teeth from decay.",
      "Brush for about two minutes. Cover the outside, inside and chewing surfaces, including the teeth at the back. With a manual brush, tilt the bristles towards the gum line at about 45 degrees. Use small, gentle strokes, then sweep towards the biting edge.",
      "Spit out the foam. Leave the water glass where it is. Then clean between your teeth, and your tongue.",
    ],
    img: "/img/mirror-morning-02.jpg", alt: "A woman brushing at the gum line in front of a mirror", pos: "50% 35%",
  },
  {
    id: "space-between", name: "The Space Between", q: "Does floss catch? Let the space *choose*.",
    body: [
      "Plaque is the soft film of bacteria that collects on teeth. The two surfaces facing each other are easy for a toothbrush to miss.",
      "Where teeth sit close together, ease floss through. Curve it into a C against one tooth and slide it gently up and down. Then curve it against its neighbour. Where there is room, use an interdental brush, a small brush made for the space between teeth. Its bristles should touch both sides, and it should slide through without force. Different gaps may need different sizes.",
      "In the Orarito Ritual, clean between your teeth after the morning and the evening brush.",
    ],
    img: "/img/poster-between-the-teeth.jpg", alt: "Cleaning between the teeth with a small interdental brush", pos: "62% 50%",
  },
  {
    id: "evening", name: "The Evening Ritual", q: "One more cup? Let your night brush come *after*.",
    body: [
      "Once you have had your last bite or sip of the evening, brush again with fluoride toothpaste for about two minutes. Give the inner surfaces the same attention as the teeth you see in the mirror. Spit out the excess. Water or mouthwash straight afterwards carries the fluoride away.",
      "Reach for the floss or little brush that fits each space. Then turn to your tongue.",
    ],
    img: "/img/poster-spit-dont-rinse.jpg", alt: "Spit, do not rinse: the last step of the evening brush",
  },
  {
    id: "tongue", name: "The Tongue Edit", q: "Teeth feel clean. Tongue still feels *coated*?",
    body: [
      "A coating on your tongue changes how fresh your mouth feels. Place a tongue scraper as far back as feels comfortable. Draw it gently towards the tip two or three times. Rinse the scraper between strokes.",
      "Prefer a brush? Use a clean, soft one with no extra paste. Sweep lightly from back to front a few times, then rinse the brush.",
      "Morning and evening, after you brush and clean between your teeth.",
    ],
    img: "/img/poster-tongue.jpg", alt: "A hand holding a copper tongue cleaner over a stone basin",
  },
  {
    id: "hyaluronic-acid", name: "The care step · Hyaluronic acid", q: "You know it from skincare. Your mouth has been *missing* it.", hero: true,
    body: [
      "You already trust it on your face. Hyaluronic acid is the molecule that holds water: the reason a serum leaves skin plump, calm and comfortable. As a mouthwash it is hydrating, pH-balanced and alcohol-free. Oral care designed like skincare.",
      "You did everything right and your mouth still does not feel fresh? That is dryness, and the bacteria that love it. A moist mouth is a fresher mouth, with fresher breath and more confidence when you speak, smile, sit in a meeting.",
      "Old oral care was built to burn, strip and mask. A hyaluronic acid rinse is the opposite: no sting, just a fresh, hydrated mouth. Coffee mouth, workout mouth, airplane mouth, meeting mouth, GLP-1 mouth: every dry-mouth moment.",
      "Give it its own moment of the day, after lunch, so it never washes away your toothpaste. Recommended by our dentist. You will feel the difference.",
    ],
    img: "/img/tools-mouthwash-amber.jpg", alt: "An amber mouthwash bottle with a dosing cup on a stone bathroom counter", pos: "45% 50%",
  },
  {
    id: "rinse", name: "When a rinse has a reason", q: "Mouthwash by the sink? Know its *reason*.",
    body: [
      "If you keep getting tooth decay, ask your dental team whether a fluoride rinse would suit you. If they recommend one, use it at a different time from brushing. After lunch is one option. Leave 30 minutes before eating or drinking after a fluoride rinse.",
      "Check what your rinse is for before you pour.",
    ],
    img: "/img/tools-mouthwash-01.jpg", alt: "A glass of rinse on travertine",
  },
];

const KNOWN = [
  "**Fluoride and brushing.** Fluoride toothpaste helps prevent decay. Brushing twice daily, including before bed, and spitting without rinsing are established guidance.",
  "**Breakfast.** The evidence does not set a preferred time before or after breakfast. Choose the morning time you can keep.",
  "**Acidic food or drinks.** UK guidance finds no strong evidence for telling everyone to wait a fixed number of minutes before brushing.",
  "**After vomiting.** Rinse your mouth with water and leave brushing until later. This also applies with pregnancy sickness.",
];

const WHEN = [
  ["Today", "Seek urgent dental care if your gums are very sore and swollen, or an adult tooth feels loose."],
  ["Within a week", "Arrange a visit if cold leaves a lingering ache in one tooth, or you notice a new hole."],
  ["At your next check-up", "Mention general sensitivity that is easing. Bring your interdental brushes if you are unsure of their sizes. With braces, ask how to clean under the wire. With implants, ask your implant team to show you the tools that suit you."],
];

const CHECK = [
  "Brush with fluoride toothpaste for about two minutes. Include the gum line, inside surfaces and back teeth.",
  "Spit out the foam. Skip the water and the mouthwash.",
  "Clean both sides of each gap with floss or an interdental brush that fits.",
  "Gently clean your tongue with a scraper or a soft brush. Rinse the tool afterwards.",
  "As you put your toothbrush away, look at the bristles. Replace the brush or head if they have spread out; otherwise every three to four months.",
  "Tomorrow, after lunch: your hyaluronic acid rinse.",
];

export default async function DailyRitualPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}/${p}`;
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  return (
    <div className="rt rt-daily">
      <header className="relative min-h-[62vh] md:min-h-[78vh] flex items-end text-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BASE + "/img/ritual-lineup-wide.jpg"} alt="The Orarito ritual laid out in order on travertine" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "50% 60%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" aria-hidden="true" />
        <div className="relative w-full px-6 pb-14 md:pb-20 text-cream">
          <Reveal><p className="caps-label">THE RITUAL · EVERY DAY</p></Reveal>
          <Reveal delay={150}><h1 className="mt-3 font-display font-light text-[40px] md:text-[68px] leading-[1.05]">The Daily <em style={{ color: "#F3E4DF" }}>Ritual</em></h1></Reveal>
          <Reveal delay={300}><p className="mt-4 font-display text-[19px] md:text-[24px] max-w-2xl mx-auto">Your skin has a daily routine. Now your smile does too.</p></Reveal>
          <Reveal delay={450}><p className="text-[12px] opacity-90 mt-5">Prototype · content under medical review</p></Reveal>
        </div>
      </header>

      <nav aria-label="Steps of the Daily Ritual" className="rt-base border-b hairline">
        <ul className="mx-auto max-w-6xl px-4 flex flex-wrap justify-center gap-x-5 gap-y-1 py-3 text-[12px] tracking-[.12em] uppercase font-display font-semibold">
          {STEPS.map((s) => <li key={s.id}><a href={`#${s.id}`} className="hover:text-terracotta">{s.name.replace("The care step · ", "")}</a></li>)}
        </ul>
      </nav>

      {STEPS.map((s, i) => (
        <div key={s.id} id={s.id} className="scroll-mt-24">
          <div className={`${s.hero ? "rt-hero" : i % 2 ? "rt-acc" : "rt-main"} rt-bar px-6 flex items-center`}>
            <div className="mx-auto max-w-4xl w-full flex items-center gap-5 md:gap-8 py-6">
              <span className="font-numeral text-[48px] md:text-[72px] leading-none" style={{ color: s.hero ? "#FEFCF4" : "var(--rt-em)" }}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="caps-label mb-1">{s.hero ? "Our hero · " : ""}{s.name.replace("The care step · ", "")}</p>
                <p className="font-display italic text-[22px] md:text-[30px] leading-snug"><Rich text={s.q} /></p>
              </div>
            </div>
          </div>
          <section className={`${s.hero ? "rt-hero-body" : i % 2 ? "tex-cream" : "rt-base"} py-14 md:py-20 px-6`}>
            <div className="mx-auto max-w-4xl">
              <Reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BASE + s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos || "50% 50%" }} className="mb-6 md:mb-4 md:float-right md:ms-10 panel w-full max-w-[420px] md:w-[40%] aspect-[4/5] object-cover" />
                {s.body.map((p, k) => <p key={k} className={`${k ? "mt-4" : ""} text-[17px] md:text-[19px] leading-relaxed font-light`}><Rich text={p} /></p>)}
              </Reveal>
              <div className="clear-both" />
            </div>
          </section>
        </div>
      ))}

      <section className="rt-main py-14 md:py-20 px-6" aria-labelledby="known-h">
        <div className="mx-auto max-w-4xl">
          <Reveal><h2 id="known-h" className="font-display font-light text-[32px] md:text-[46px] text-center">What we <em>know</em></h2></Reveal>
          <ul className="mt-8 grid md:grid-cols-2 gap-4">
            {KNOWN.map((k, i) => <Reveal key={i} delay={150 + i * 150} className="h-full"><li className="panel rt-base p-6 h-full text-[16px] leading-relaxed"><strong className="font-display text-[20px] font-normal">{k.match(/\*\*(.+?)\*\*/)?.[1]}</strong> {k.replace(/\*\*.+?\*\*\s*/, "")}</li></Reveal>)}
          </ul>
        </div>
      </section>

      <section className="tex-cream py-14 md:py-20 px-6" aria-labelledby="when-h">
        <div className="mx-auto max-w-5xl">
          <Reveal><h2 id="when-h" className="font-display font-light text-[32px] md:text-[46px] text-center">When to speak with your dental <em>team</em></h2></Reveal>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {WHEN.map(([w, t], i) => (
              <Reveal key={w} delay={150 + i * 150} className="h-full">
                <div className={`panel p-6 h-full ${["rt-hero", "rt-acc", "rt-main"][i]}`}>
                  <p className="font-display text-[24px]">{w}</p>
                  <p className="mt-2 text-[15px] leading-relaxed">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={600}><p className="mt-6 text-center text-[15px] opacity-85">If dryness lasts a few weeks despite self-care, or makes eating or talking difficult, speak with your doctor.</p></Reveal>
        </div>
      </section>

      <section className="moment-mocha py-16 md:py-24 px-6" aria-labelledby="check-h">
        <div className="mx-auto max-w-3xl">
          <Reveal><p className="caps-label text-center text-on-olive-muted">TONIGHT</p></Reveal>
          <Reveal delay={150}><h2 id="check-h" className="mt-3 font-display font-light text-[32px] md:text-[46px] text-center">Tonight&rsquo;s <em>checklist</em></h2></Reveal>
          <ol className="mt-8 grid gap-3">
            {CHECK.map((c, i) => (
              <Reveal key={i} delay={150 + i * 120}>
                <li className="grid grid-cols-[auto_1fr] gap-5 items-baseline border-b border-cream/20 pb-3">
                  <span className="font-numeral text-[32px] leading-none" style={{ color: "#E6D9B0" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] leading-relaxed">{c}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={900}><div className="mt-10 flex justify-center gap-3 flex-wrap"><Link href={L("ritual")} className="btn-closing btn-sama">Start the 21-Day Smile Ritual</Link></div></Reveal>
        </div>
      </section>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </div>
  );
}
