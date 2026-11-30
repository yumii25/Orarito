import Link from "next/link";
import Script from "next/script";
import { Reveal } from "@/components/Reveal";
import { BASE } from "@/lib/base";

/**
 * Guide renderers for the Ritual pages and the Oral Lab chapters (her 4-hour finish, 28 Nov).
 * Content comes from the approved copy docs via scripts/md-to-guides.py (src/content/*.json).
 * SAMA rules: each block its own palette surface + texture, fade-up with 150 ms stagger, accordions for "Not proven",
 * pulse/shine button, her question in italics above each title, one italic word per title.
 */
export function Rich({ text }: { text: string }) {
  const t = text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\s*\(\s*\)/g, "").replace(/^-\s+/, "");
  const parts = t.split(/\*([^*]+)\*/);
  return <>{parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}</>;
}

const SURF = ["tex-cream text-ink border-t hairline"];
// Option C: ONE rich moment per page at the turning point (block index → class).
const MOMENT: Record<string, [number, string]> = {
  "glp1-weight-loss-and-your-mouth": [2, "moment-mocha"], // Reflux, "A sour night"
  sensitivity: [2, "moment-terra"], // What opened it
};
const RITUAL_MOMENT = 1; // the reveal after the opener (02), mocha // SAMA system: cream page, khaki bridges between blocks
const CARD = ["c-stone", "c-sage"];

function NotProven({ id, text }: { id: string; text: string }) {
  if (!text) return null;
  return (
    <div className="mt-5 border-t border-current/20">
      <button type="button" data-acc aria-expanded="false" aria-controls={id} className="w-full flex items-center justify-between gap-3 pt-3 cursor-pointer text-start">
        <span className="caps-label">Not proven</span>
        <svg className="acc-arrow shrink-0" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </button>
      <div id={id} className="acc-panel"><div><p className="pt-2 text-[15px] leading-relaxed font-light opacity-90"><Rich text={text.charAt(0).toUpperCase() + text.slice(1)} /></p></div></div>
    </div>
  );
}

function Bridge({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="band-khaki py-12 md:py-16 text-center px-6">
      <Reveal><p className="font-display italic text-[26px] md:text-[38px] leading-[1.2] max-w-3xl mx-auto"><Rich text={text.replace(/\*/g, "") === text ? text : text} /></p></Reveal>
    </div>
  );
}

function When({ items, title = "When to see your dentist" }: { items: { level: string; text: string }[]; title?: string }) {
  const cls = ["c-stone"];
  return (
    <div className="mt-12">
      <p className="caps-label text-center text-on-olive-muted mb-5">{title}</p>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((w, i) => (
          <div key={i} className={`panel p-6 ${cls[i % cls.length]}`}>
            <p className="font-display text-[22px] md:text-[24px] leading-tight">{w.level}</p>
            <p className="mt-2 text-[15px] leading-relaxed font-light"><Rich text={w.text} /></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export type RitualGuideT = {
  slug: string; tab: string; name: string; title: string; dek: string; routine: string[];
  blocks: { q: string; title: string; body: string[]; strength: string; np: string; source: string; img?: string; imgAlt?: string }[];
  extras: { heading: string; items: string[] }[]; compare: { head: string[]; rows: string[][] } | null;
  myths: { myth: string; know: string }[]; tonight: string; when: { level: string; text: string }[]; method: { name: string; text: string }[];
};

export function RitualGuide({ g, locale, all }: { g: RitualGuideT; locale: string; all: RitualGuideT[] }) {
  const L = (p: string) => `/${locale}/${p}`;
  const off = Math.max(0, all.findIndex((x) => x.slug === g.slug)); // rotate surfaces per page (QA: no identical template)
  return (
    <>
      <nav aria-label="Ritual guides" className="bg-linen border-b hairline">
        <ul className="mx-auto max-w-6xl px-4 flex flex-wrap justify-center gap-x-5 gap-y-1 py-3 text-[12px] tracking-[.12em] uppercase font-display font-semibold">
          {all.map((x) => <li key={x.slug}><Link href={L(`rituals/${x.slug}`)} className={x.slug === g.slug ? "text-olive" : "hover:text-olive"}>{x.tab}</Link></li>)}
        </ul>
      </nav>

      <header className="c-sage py-20 md:py-28 text-center px-6">
        <Reveal><p className="caps-label text-on-olive-muted">THE RITUAL · {g.tab.toUpperCase()}</p></Reveal>
        <Reveal delay={150}><h1 className="mt-4 font-display font-light text-[36px] md:text-[64px] leading-[1.06] max-w-4xl mx-auto"><Rich text={g.title} /></h1></Reveal>
        <Reveal delay={300}><p className="mt-5 font-display text-[18px] md:text-[23px] leading-snug max-w-2xl mx-auto"><Rich text={g.dek} /></p></Reveal>
        <Reveal delay={450}><p className="text-[12px] opacity-90 mt-6">Prototype · content under medical review</p></Reveal>
      </header>

      {g.extras.filter((e) => /skincare order/i.test(e.heading)).map((e) => (
        <section key={e.heading} className="tex-cream py-16 md:py-20 px-6">
          <div className="mx-auto max-w-5xl">
            <Reveal><p className="caps-label text-olive text-center mb-6">{e.heading.toUpperCase()}</p></Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {e.items.map((it, i) => <Reveal key={i} delay={150 + i * 150}><div className={`panel p-6 h-full ${CARD[i % 2]}`}><Rich text={it} /></div></Reveal>)}
            </div>
          </div>
        </section>
      ))}

      <section className="c-sage py-16 md:py-20 px-6" aria-labelledby="routine-h">
        <div className="mx-auto max-w-4xl">
          <Reveal><h2 id="routine-h" className="font-display text-[32px] md:text-[44px] text-center">The <em>routine</em></h2></Reveal>
          <ol className="mt-8 grid gap-3">
            {g.routine.map((r, i) => (
              <Reveal key={i} delay={150 + i * 150}>
                <li className="panel c-stone p-5 md:p-6 grid grid-cols-[auto_1fr] gap-5 items-baseline">
                  <span className="font-numeral text-[34px] leading-none text-olive">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] md:text-[18px] leading-relaxed"><Rich text={r} /></span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {g.blocks.map((b, i) => (
        <section key={i} className={`${i === RITUAL_MOMENT && g.blocks.length > 2 ? "moment-mocha" : SURF[(i + off) % SURF.length]} py-16 md:py-24 px-6`}>
          <div className="mx-auto max-w-4xl grid md:grid-cols-[auto_1fr] gap-6 md:gap-12">
            <Reveal><span className="font-numeral text-[64px] md:text-[96px] leading-none opacity-70">{String(i + 1).padStart(2, "0")}</span></Reveal>
            <div>
              <Reveal delay={150}><p className="font-display italic text-[20px] md:text-[22px] opacity-85">&ldquo;{b.q}&rdquo;</p></Reveal>
              <Reveal delay={300}><h2 className="mt-2 font-display font-light text-[32px] md:text-[46px] leading-[1.1]"><Rich text={b.title} /></h2></Reveal>
              <Reveal delay={450}>
                {b.img && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={BASE + b.img} alt={b.imgAlt || ""} loading="lazy" style={{ objectPosition: "60% 40%" }} className="mt-6 md:mt-4 md:float-right md:ms-8 md:mb-4 panel w-full max-w-[420px] md:w-[40%] aspect-[4/5] object-cover" />
                )}
                {b.body.map((p, k) => <p key={k} className="mt-4 text-[17px] md:text-[19px] leading-relaxed font-light"><Rich text={p} /></p>)}
                {b.strength && <p className="mt-5 caps-label text-olive">Strength · {b.strength}</p>}
                <NotProven id={`np-${g.slug}-${i}`} text={b.np} />
                {b.source && <p className="mt-4 text-[13px] opacity-90">Source: {b.source}</p>}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {g.method.length > 0 && (
        <section className="tex-cream text-ink border-t hairline py-16 md:py-24 px-6" aria-labelledby="method-h">
          <div className="mx-auto max-w-5xl">
            <Reveal><p className="caps-label text-center">SHOW ME HOW · ILLUSTRATION</p></Reveal>
            <Reveal delay={150}><h2 id="method-h" className="mt-3 font-display font-light text-[34px] md:text-[52px] text-center">The Gum-Line <em>Method</em></h2></Reveal>
            <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.method.map((m, i) => (
                <Reveal key={i} delay={150 + i * 150}>
                  <li className="panel c-stone p-6 h-full">
                    <span className="font-numeral text-[40px] leading-none">{i + 1}</span>
                    <p className="mt-2 font-display text-[24px]">{m.name}</p>
                    <p className="mt-2 text-[15px] leading-relaxed">{m.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={300}><div className="mt-10 flex justify-center"><Link href={L("show-me-how/brushing-technique")} className="btn-closing btn-sama">Show me how</Link></div></Reveal>
          </div>
        </section>
      )}

      {g.extras.filter((e) => !/skincare order/i.test(e.heading)).map((e) => (
        <section key={e.heading} className="tex-cream border-t hairline py-16 md:py-20 px-6">
          <div className="mx-auto max-w-4xl">
            <Reveal><h2 className="font-display text-[30px] md:text-[40px] text-center"><Rich text={e.heading} /></h2></Reveal>
            <ol className="mt-8 grid gap-3">{e.items.map((it, i) => <Reveal key={i} delay={150 + i * 100}><li className="panel c-stone p-5 text-[16px] leading-relaxed"><Rich text={it} /></li></Reveal>)}</ol>
          </div>
        </section>
      ))}

      {/* Her order 28 Nov: no research-paper table. Each option is its own palette card (SAMA card rhythm, fade-up 150 ms apart),
          evidence shown as 3 dots, the watch-out as a small line at the bottom. */}
      {g.compare && (
        <section className="tex-cream border-t hairline py-16 md:py-24 px-4 md:px-6" aria-labelledby="cmp-h">
          <div className="mx-auto max-w-6xl">
            <Reveal><h2 id="cmp-h" className="font-display font-light text-[32px] md:text-[46px] text-center">Side by <em>side</em></h2></Reveal>
            <Reveal delay={150}><p className="mt-3 text-center text-[14px] text-ink/75">Evidence: <span aria-hidden="true">●●●</span> established · <span aria-hidden="true">●●○</span> moderate · <span aria-hidden="true">●○○</span> still being studied</p></Reveal>
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 [&>li]:min-w-0 lg:grid-cols-3 gap-4 md:gap-5">
              {g.compare.rows.map((r, i) => {
                const ev = (r[2] || "").toLowerCase();
                const dots = ev.startsWith("established") ? 3 : ev.startsWith("moderate") ? 2 : 1;
                // Her fix 30 Nov: the level word stays short in caps; the rest of the sentence shows in full below (never cut, never overflowing).
                const em = (r[2] || "").match(/^(established|moderate to low|moderate|still being studied)\s*(.*)$/i);
                const level = em ? em[1] : r[2] || "";
                let detail = em ? em[2].trim() : "";
                detail = detail.replace(/^\((.*)\)$/, "$1").replace(/^that\s+/i, "");
                if (detail) detail = detail.charAt(0).toUpperCase() + detail.slice(1);
                const cls = ["c-stone", "c-sage"][i % 2];
                return (
                  <li key={i}>
                    <Reveal delay={150 + (i % 3) * 150} className="h-full">
                      <div className={`panel h-full p-6 md:p-7 grid content-start gap-3 shadow-[0_10px_30px_rgba(42,35,27,.10)] ${cls}`}>
                        <h3 className="font-display text-[25px] md:text-[27px] leading-[1.12]"><Rich text={r[0]} /></h3>
                        <div aria-label={`Evidence: ${r[2]}`}>
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            {[0, 1, 2].map((k) => <span key={k} aria-hidden="true" className={`inline-block shrink-0 w-3 h-3 rounded-full border border-current ${k < dots ? "bg-current" : ""}`} />)}
                            <span className="caps-label opacity-80 ms-1">{level}</span>
                          </p>
                          {detail && <p className="mt-1 text-[13px] md:text-[14px] leading-snug font-light opacity-80 break-words">{detail}</p>}
                        </div>
                        <p className="text-[15px] md:text-[16px] leading-relaxed font-light"><span className="caps-label opacity-75 me-1">Best for</span> <Rich text={r[1]} /></p>
                        {r[3] && <p className="mt-1 pt-3 border-t border-current/20 text-[14px] leading-snug font-light opacity-90"><span className="caps-label opacity-75 me-1">Watch out</span> <Rich text={r[3]} /></p>}
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {g.myths.length > 0 && (
        <section className="tex-cream border-t hairline py-16 md:py-24 px-6">
          <div className="mx-auto max-w-5xl">
            <Reveal><h2 className="font-display font-light text-[32px] md:text-[46px] text-center">What you heard. What we <em>know</em>.</h2></Reveal>
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              {g.myths.map((m, i) => (
                <Reveal key={i} delay={150 + i * 150} className="h-full">
                  <div className="panel h-full overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(42,35,27,.08)]">
                    <div className="c-sage p-5"><p className="caps-label opacity-80">Myth</p><p className="mt-1 font-display text-[21px] leading-snug">&ldquo;{m.myth}&rdquo;</p></div>
                    <div className="c-stone p-5 flex-1"><p className="caps-label text-olive">What we know</p><p className="mt-1 text-[15px] leading-relaxed font-light"><Rich text={m.know ? m.know.charAt(0).toUpperCase() + m.know.slice(1) : m.know} /></p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="c-sage py-16 md:py-24 px-6">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal><p className="caps-label text-on-olive-muted">TONIGHT</p></Reveal>
          <Reveal delay={150}><p className="mt-3 font-display font-light text-[28px] md:text-[42px] leading-[1.15] max-w-3xl mx-auto"><Rich text={g.tonight} /></p></Reveal>
          <Reveal delay={300}><div className="mt-8 flex justify-center"><Link href={L("ritual")} className="btn-closing btn-sama">Start tonight&rsquo;s step</Link></div></Reveal>
          <div className="text-start"><When items={g.when} /></div>
        </div>
      </section>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}

export type LabArticleT = {
  slug: string; door: { title: string; dek: string }; explainer: string;
  blocks: { name: string; q: string; title: string; body: string[]; bigs: { big: string; text: string }[]; strength: string; np: string; bridge: string }[];
  tonightTitle: string; tonight: { name: string; text: string }[]; tonightNote: string; when: { level: string; text: string }[];
};

export function LabArticle({ a, locale, chapter, hero, spreads = {} }: { a: LabArticleT; locale: string; chapter: string; hero?: React.ReactNode; spreads?: Record<number, React.ReactNode> }) {
  const L = (p: string) => `/${locale}/${p}`;
  return (
    <>
      <nav aria-label="Oral Lab chapters" className="bg-linen border-b hairline">
        <ul className="mx-auto max-w-6xl px-4 flex flex-wrap justify-center gap-x-6 gap-y-1 py-3 text-[12px] md:text-[13px] tracking-[.14em] uppercase font-display font-semibold">
          <li><Link href={L("health")} className="hover:text-olive">Chapter 1 · Your gums</Link></li>
          <li aria-hidden="true" className="text-sand">—</li>
          <li><Link href={L("health/glp1-weight-loss-and-your-mouth")} className={a.slug.startsWith("glp1") ? "text-olive" : "hover:text-olive"}>Chapter 2 · GLP-1 and your mouth</Link></li>
          <li aria-hidden="true" className="text-sand">—</li>
          <li><Link href={L("health/sensitivity")} className={a.slug === "sensitivity" ? "text-olive" : "hover:text-olive"}>Chapter 3 · Tooth sensitivity</Link></li>
        </ul>
      </nav>

      <header className={`c-sage`}>
        {hero}
        <div className="mx-auto max-w-4xl text-center px-6 py-16 md:py-24">
          <Reveal><p className="caps-label opacity-85">ORAL LAB · {chapter.toUpperCase()}</p></Reveal>
          <Reveal delay={150}><h1 className="mt-4 font-display font-light text-[34px] md:text-[58px] leading-[1.08]"><Rich text={a.door.title} /></h1></Reveal>
          <Reveal delay={300}><p className="mt-5 font-display text-[18px] md:text-[23px] leading-snug max-w-2xl mx-auto opacity-95"><Rich text={a.door.dek} /></p></Reveal>
          {a.explainer && <Reveal delay={300}><p className="mt-8 text-[16px] md:text-[17px] leading-relaxed font-light max-w-2xl mx-auto opacity-90"><Rich text={a.explainer} /></p></Reveal>}
          <Reveal delay={300}><p className="text-[12px] opacity-90 mt-6">Prototype · content under medical review</p></Reveal>
        </div>
      </header>

      {a.blocks.map((b, i) => (
        <div key={i}>
          {spreads[i]}
          <section className={`${MOMENT[a.slug]?.[0] === i ? MOMENT[a.slug][1] : SURF[i % SURF.length]} py-16 md:py-24 px-6`}>
            <div className={`mx-auto max-w-5xl grid gap-8 md:gap-14 ${b.bigs.length ? "md:grid-cols-[1.3fr_1fr]" : ""}`}>
              <div>
                {b.q && <Reveal><p className="font-display italic text-[20px] md:text-[22px] opacity-85">&ldquo;{b.q}&rdquo;</p></Reveal>}
                <Reveal delay={150}><h2 className="mt-2 font-display font-light text-[32px] md:text-[46px] leading-[1.1]"><Rich text={b.title} /></h2></Reveal>
                <Reveal delay={300}>{b.body.map((p, k) => <p key={k} className="mt-4 text-[17px] md:text-[19px] leading-relaxed font-light"><Rich text={p.replace(/^-\s*/, "")} /></p>)}</Reveal>
                <Reveal delay={450}>
                  {b.strength && <p className="mt-5 caps-label text-olive">Strength · {b.strength}</p>}
                  <NotProven id={`np-${a.slug}-${i}`} text={b.np} />
                </Reveal>
              </div>
              {b.bigs.length > 0 && (
                <div className="grid content-start gap-4">
                  {b.bigs.map((g, k) => (
                    <Reveal key={k} delay={300 + k * 150}>
                      <div className={`panel p-6 md:p-8 ${MOMENT[a.slug]?.[0] === i ? "c-stone" : ["c-sage", "c-stone"][i % 2]}`}>
                        <p className="font-numeral text-[48px] md:text-[68px] leading-[1.02]"><Rich text={g.big} /></p>
                        <p className="mt-3 text-[14px] md:text-[15px] leading-relaxed font-light opacity-95"><Rich text={g.text} /></p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
          <Bridge text={b.bridge} />
        </div>
      ))}

      <section className="c-sage py-16 md:py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Reveal><p className="caps-label text-on-olive-muted">TONIGHT</p></Reveal>
            <Reveal delay={150}><h2 className="mt-3 font-display font-light text-[34px] md:text-[54px] leading-[1.08]"><Rich text={a.tonightTitle} /></h2></Reveal>
          </div>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {a.tonight.map((s, i) => (
              <Reveal key={i} delay={150 + i * 100} className="h-full">
                <li className="panel h-full c-stone p-6">
                  <span className="font-numeral text-[36px] leading-none">{i + 1}</span>
                  <p className="mt-2 font-display text-[22px] leading-snug">{s.name}</p>
                  <p className="mt-2 text-[15px] leading-relaxed"><Rich text={s.text} /></p>
                </li>
              </Reveal>
            ))}
          </ol>
          {a.tonightNote && <p className="mt-6 text-center text-[14px] opacity-80 max-w-2xl mx-auto"><Rich text={a.tonightNote} /></p>}
          <Reveal delay={300}><div className="mt-8 flex justify-center"><Link href={L("ritual")} className="btn-closing btn-sama">Start tonight&rsquo;s step</Link></div></Reveal>
          <When items={a.when} title="When to get help" />
        </div>
      </section>
      <Script src={BASE + "/js/sama.js"} strategy="afterInteractive" />
    </>
  );
}
