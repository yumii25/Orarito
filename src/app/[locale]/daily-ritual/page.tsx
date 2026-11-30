import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Reveal } from "@/components/Reveal";
import { Rich } from "@/components/Guide";
import { BASE } from "@/lib/base";
import { LOCALES, type Locale } from "@/lib/config";

/**
 * THE DAILY RITUAL = ChatGPT Daily Ritual v2 (her paste, 30 Nov; docs/05-content/chatgpt/daily-ritual-v2-30nov.md).
 * Each section: Headline · Subtitle · Body · Your decision · Button. Two lines left out: they contradict her FINAL
 * 30 Nov hyaluronic acid decision (see the doc). Look = Ritual tones + colour bars, hyaluronic acid in rose + green onyx,
 * mocha checklist.
 */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type Sec = { id: string; name: string; head: string; sub: string; body: string[]; decision: string; button: [string, string]; img: string; alt: string; pos?: string; hero?: boolean };

const SECS: Sec[] = [
  {
    id: "morning", name: "The Morning Ritual", head: "Where do your bristles *land*?", sub: "Find the edge where each tooth meets the gum.",
    body: [
      "Choose a small brush head with soft bristles. Look for 1,350 to 1,500 ppm F on your toothpaste. That means parts per million of fluoride, the ingredient that helps protect teeth from decay.",
      "Brush for about two minutes. Cover the outside, inside and chewing surfaces, including the teeth at the back. With a manual brush, tilt the bristles towards the gum line at about 45 degrees. Use small, gentle strokes, then sweep towards the biting edge.",
    ],
    decision: "Spit out the foam. Leave the water glass where it is. Then clean between your teeth.",
    button: ["See the brushing method", "rituals/toothbrush-gum-line-method"],
    img: "/img/mirror-morning-02.jpg", alt: "A woman brushing at the gum line in front of a mirror", pos: "50% 35%",
  },
  {
    id: "space-between", name: "The Space Between", head: "Does floss catch? Let the space *choose*.", sub: "Clean the two sides that face each other.",
    body: [
      "Plaque is the soft film of bacteria that collects on teeth. The two surfaces facing each other are easy for a toothbrush to miss.",
      "Where teeth sit close together, ease floss through. Curve it into a C against one tooth and slide it gently up and down. Then curve it against its neighbour. Where there’s room, use an interdental brush, a small brush made for the space between teeth. Its bristles should touch both sides, and it should slide through without force. Different gaps may need different sizes.",
    ],
    decision: "After your morning and evening brush, clean between your teeth with the tool that fits each space.",
    button: ["Find your fit", "rituals/the-space-between"],
    img: "/img/poster-between-the-teeth.jpg", alt: "Guiding floss between the teeth", pos: "62% 50%",
  },
  {
    id: "evening", name: "The Evening Ritual", head: "One more cup? Let your night brush come *after*.", sub: "Leave your evening brush until you’re ready for bed.",
    body: [
      "Once you’ve had your last bite or sip of the evening, brush again with fluoride toothpaste for about two minutes. Give the inner surfaces the same attention as the teeth you see in the mirror. Spit out the excess. Water or mouthwash straight afterwards carries fluoride away.",
    ],
    decision: "Reach for the floss or little brush that fits each space. Then turn to your tongue.",
    button: ["Follow the evening steps", "daily-ritual#checklist"],
    img: "/img/poster-spit-dont-rinse.jpg", alt: "A glass of water left untouched: spit, do not rinse",
  },
  {
    id: "tongue", name: "The Tongue Edit", head: "Teeth feel clean. Tongue still feels *coated*?", sub: "Give your tongue its own moment in the evening.",
    body: [
      "A coating on your tongue can affect how fresh your mouth feels. Place a tongue scraper as far back as feels comfortable. Draw it gently towards the tip two or three times. Rinse the scraper between strokes.",
      "Prefer a brush? Use a clean, soft one with no extra paste. Sweep lightly from back to front a few times, then rinse the brush.",
    ],
    decision: "Start tonight with the tool you find comfortable. The same gentle step can join your morning ritual too.",
    button: ["See the tongue method", "show-me-how/tongue"],
    img: "/img/poster-tongue.jpg", alt: "A hand holding a copper tongue cleaner over a stone basin",
  },
  {
    id: "hyaluronic-acid", name: "The care step · Hyaluronic acid", head: "You brushed. Why doesn’t your mouth feel *fresh*?", hero: true,
    sub: "",
    body: [
      "Brushing and flossing clean your teeth. Bacteria also live on your tongue and the soft surfaces of your mouth. A coating on your tongue can affect how fresh your breath feels. If dryness is what stays with you, give comfort its own step.",
      "You may know hyaluronic acid from your serum. Your body makes it too, and it holds water. For a dry mouth, our dentist’s preferred care step is a rinse made for the mouth with hyaluronic acid. In one small study, people with a dry mouth after head and neck radiotherapy reported more relief with this rinse than with a comparison rinse.",
    ],
    decision: "Give the rinse its own moment after lunch. Notice how comfortable your mouth feels the next time you speak.",
    button: ["Meet hyaluronic acid", "rituals/mouthwash-and-hyaluronic-acid"],
    img: "/img/tools-mouthwash-amber.jpg", alt: "An amber mouthwash bottle with a dosing cup on a stone bathroom counter", pos: "45% 50%",
  },
  {
    id: "rinse", name: "When a rinse has a reason", head: "Mouthwash by the sink? Find its *reason*.", sub: "What you want it to do decides where it belongs in your day.",
    body: [
      "If you keep getting tooth decay, ask your dental team whether a fluoride rinse would suit you. If they recommend one, use it at a different time from brushing. After lunch is one option. Leave 30 minutes before eating or drinking after a fluoride rinse.",
    ],
    decision: "Check what your rinse is for before you pour.",
    button: ["Choose by concern", "guide/mouthwash"],
    img: "/img/tools-mouthwash-01.jpg", alt: "A dose of rinse poured into a ribbed glass",
  },
];

const KNOWN = [
  ["Fluoride and brushing.", "Fluoride toothpaste helps prevent decay. Brushing twice daily, including before bed, and spitting without rinsing are established guidance."],
  ["Breakfast.", "The evidence does not establish a preferred time before or after breakfast. Choose the morning time you can keep."],
  ["Acidic food or drinks.", "UK guidance finds no strong evidence for telling everyone to wait a fixed number of minutes before brushing."],
  ["After vomiting.", "Rinse your mouth with water and leave brushing until later. This also applies with pregnancy sickness."],
];

const WHEN = [
  ["Today", "Seek urgent dental care if your gums are very sore and swollen or an adult tooth feels loose."],
  ["Within a week", "Arrange a visit if cold leaves a lingering ache in one tooth or you notice a new hole."],
  ["At your next check-up", "Mention general sensitivity that is easing. Bring your interdental brushes if you’re unsure of their sizes. With braces, ask how to clean under the wire. With implants, ask your implant team to show you the tools that suit you."],
];

const CHECK = [
  "Brush with fluoride toothpaste for about two minutes. Include the gum line, inside surfaces and back teeth.",
  "Spit out the foam. Skip the water and mouthwash.",
  "Clean both sides of each gap with floss or an interdental brush that fits.",
  "Gently clean your tongue with a scraper or soft brush. Rinse the tool afterwards.",
];

function Decision({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <div className={`mt-7 panel overflow-hidden p-5 md:p-6 ${dark ? "bg-cream/15" : "rt-acc"}`}>
      <p className="caps-label mb-1">Your decision</p>
      <p className="font-display text-[20px] md:text-[23px] leading-snug">{text}</p>
    </div>
  );
}

export default async function DailyRitualPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}/${p}`;
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  return (
    <div className="rt rt-daily">
      <header className="relative min-h-[62vh] md:min-h-[78vh] flex items-end text-center overflow-hidden">
        {/* 30 Nov launch QA: same photo, same crop; served compressed + sized for the screen and loaded first (was 3.6 s late on phones) */}
        <Image src={BASE + "/img/ritual-lineup-wide.jpg"} alt="The Orarito ritual laid out in order on travertine" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "50% 60%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" aria-hidden="true" />
        <div className="relative w-full px-6 pb-14 md:pb-20 text-cream">
          <Reveal><p className="caps-label">THE DAILY RITUAL</p></Reveal>
          <Reveal delay={150}><h1 className="mt-3 font-display font-light text-[34px] md:text-[60px] leading-[1.08] max-w-4xl mx-auto">Your evening serum has its place. Where does your <em style={{ color: "#F3E4DF" }}>floss</em> belong?</h1></Reveal>
          <Reveal delay={300}><p className="mt-4 font-display text-[19px] md:text-[24px] max-w-2xl mx-auto">Morning and evening, start with fluoride toothpaste and your brush.</p></Reveal>
          <Reveal delay={450}><p className="text-[12px] opacity-90 mt-5">Prototype · content under medical review</p></Reveal>
        </div>
      </header>

      <section className="rt-main py-12 md:py-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="text-[18px] md:text-[20px] leading-relaxed">Spit out the foam, then clean between your teeth. Give your tongue its own moment tonight. After lunch, there’s a separate care step for a mouth that feels dry.</p></Reveal>
          <Reveal delay={150}><div className="text-start"><Decision text="Set your floss or little brush beside your toothpaste." /></div></Reveal>
          <Reveal delay={300}><div className="mt-8 flex justify-center"><a href="#morning" className="btn-closing btn-sama">Step into the ritual</a></div></Reveal>
        </div>
      </section>

      {SECS.map((s, i) => (
        <div key={s.id} id={s.id} className="scroll-mt-24">
          <div className={`${s.hero ? "rt-hero" : i % 2 ? "rt-acc" : "rt-main"} rt-bar px-6 flex items-center`}>
            <div className="mx-auto max-w-4xl w-full flex items-center gap-5 md:gap-8 py-6">
              <span className="font-numeral text-[48px] md:text-[72px] leading-none" style={{ color: s.hero ? "#FEFCF4" : "var(--rt-em)" }}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="caps-label mb-1">{s.hero ? "Our hero · " : ""}{s.name}</p>
                <h2 className="font-display font-light text-[26px] md:text-[38px] leading-[1.12]"><Rich text={s.head} /></h2>
              </div>
            </div>
          </div>
          <section className={`${s.hero ? "rt-hero-body" : i % 2 ? "tex-cream" : "rt-base"} py-14 md:py-20 px-6`}>
            <div className="mx-auto max-w-4xl">
              <Reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BASE + s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos || "50% 50%" }} className="mb-6 md:mb-4 md:float-right md:ms-10 panel w-full max-w-[420px] md:w-[40%] aspect-[4/5] object-cover" />
                {s.sub && <p className="font-display italic text-[20px] md:text-[24px] leading-snug opacity-90">{s.sub}</p>}
                {s.body.map((p, k) => <p key={k} className="mt-4 text-[17px] md:text-[19px] leading-relaxed font-light"><Rich text={p} /></p>)}
                <Decision text={s.decision} />
                <div className="mt-6"><Link href={L(s.button[1])} className="btn-rect">{s.button[0]}</Link></div>
              </Reveal>
              <div className="clear-both" />
            </div>
          </section>
        </div>
      ))}

      <section className="rt-main py-14 md:py-20 px-6" aria-labelledby="known-h">
        <div className="mx-auto max-w-4xl">
          <Reveal><p className="caps-label text-center">What’s known and what’s still open</p></Reveal>
          <Reveal delay={150}><h2 id="known-h" className="mt-2 font-display font-light text-[32px] md:text-[46px] text-center">Before breakfast or <em>after</em>?</h2></Reveal>
          <Reveal delay={300}><p className="mt-2 text-center font-display italic text-[20px]">Choose a morning time you can keep.</p></Reveal>
          <ul className="mt-8 grid md:grid-cols-2 gap-4">
            {KNOWN.map(([h, t], i) => <Reveal key={h} delay={150 + i * 150} className="h-full"><li className="panel rt-base p-6 h-full text-[16px] leading-relaxed"><strong className="font-display text-[20px] font-normal">{h}</strong> {t}</li></Reveal>)}
          </ul>
          <Reveal delay={750}><Decision text="After pregnancy sickness or another episode of vomiting, rinse with water and leave brushing until later." /></Reveal>
          <Reveal delay={900}><div className="mt-6 flex justify-center"><Link href={L("routine")} className="btn-rect">Set my morning time</Link></div></Reveal>
        </div>
      </section>

      <section id="when" className="tex-cream py-14 md:py-20 px-6 scroll-mt-24" aria-labelledby="when-h">
        <div className="mx-auto max-w-5xl">
          <Reveal><p className="caps-label text-center">When to speak with your dental team</p></Reveal>
          <Reveal delay={150}><h2 id="when-h" className="mt-2 font-display font-light text-[32px] md:text-[46px] text-center">Cold sip. Does the ache <em>linger</em>?</h2></Reveal>
          <Reveal delay={300}><p className="mt-2 text-center font-display italic text-[20px]">What you notice helps you decide when to call.</p></Reveal>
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
          <Reveal delay={750}><div className="max-w-3xl mx-auto"><Decision text="If one of these signs sounds familiar, use the timing above to contact your dental team or doctor." /></div></Reveal>
        </div>
      </section>

      <section id="checklist" className="moment-mocha py-16 md:py-24 px-6 scroll-mt-24" aria-labelledby="check-h">
        <div className="mx-auto max-w-3xl">
          <Reveal><p className="caps-label text-center text-on-olive-muted">TONIGHT’S CHECKLIST</p></Reveal>
          <Reveal delay={150}><h2 id="check-h" className="mt-3 font-display font-light text-[32px] md:text-[46px] text-center">Ready to put your brush <em>away</em>?</h2></Reveal>
          <Reveal delay={300}><p className="mt-2 text-center font-display italic text-[20px]">Give your evening ritual one last look.</p></Reveal>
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
          <Reveal delay={800}><Decision dark text="As you put your toothbrush away, look at the bristles. Replace the brush or head if they’ve spread out. Otherwise, plan to replace it about every three to four months." /></Reveal>
          <Reveal delay={950}><div className="mt-10 flex justify-center"><Link href={L("ritual")} className="btn-closing btn-sama">Start tonight’s step</Link></div></Reveal>
        </div>
      </section>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </div>
  );
}
