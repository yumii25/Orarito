"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/config";
import { BRAND_NAME, PROTOTYPE_MODE } from "@/lib/config";
import { t } from "@/lib/i18n";
import { days, weeks, selfCheck, timeline } from "@/content/challenge";
import { nightsEn } from "@/content/challenge-nights";
import { stepBySlug } from "@/content/steps";
import { track } from "@/lib/track";
import { useStored } from "@/lib/store";
import { MagicLink } from "./Forms";
import { serifEn, serifAr, bodyEn, bodyAr } from "@/lib/fonts";
import { Reveal } from "./Reveal";

type Check = Record<string, number>;
type State = { started: string | null; day: number; checkins: Record<number, { did: boolean; bleed: boolean }>; day1?: Check; day21?: Check; track: "standard" | "ortho" };
const initial: State = { started: null, day: 1, checkins: {}, track: "standard" };


// *word* → italic key word (colour from the surface's --em); **x** → bold.
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return <>{parts.map((p, i) => p.startsWith("**") ? <strong key={i} className="font-semibold">{p.slice(2, -2)}</strong> : p.startsWith("*") && p.length > 2 ? <em key={i} className="text-[color:var(--em)]">{p.slice(1, -1)}</em> : <span key={i}>{p}</span>)}</>;
}
function Body({ text }: { text: string }) {
  const blocks: { list: boolean; lines: string[] }[] = [];
  text.split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
    const list = l.startsWith("· ");
    const last = blocks[blocks.length - 1];
    if (list && last?.list) last.lines.push(l.slice(2)); else blocks.push({ list, lines: [list ? l.slice(2) : l] });
  });
  return <div className="grid gap-4 text-[17px] leading-relaxed font-light">{blocks.map((b, i) => b.list
    ? <ul key={i} className="grid gap-2 ps-5 list-disc marker:text-[var(--em)]">{b.lines.map((l, j) => <li key={j}><Inline text={l} /></li>)}</ul>
    : <p key={i}><Inline text={b.lines[0]} /></p>)}</div>;
}

function SelfCheck({ locale, onDone, title }: { locale: Locale; onDone: (c: Check) => void; title: string }) {
  const [c, setC] = useState<Check>({});
  const complete = selfCheck.every((q) => c[q.id] !== undefined);
  return (
    <div className="grid gap-6">
      <h2 className="font-display text-[30px]">{title}</h2>
      {locale === "en" && <p className="text-[16px] text-muted leading-relaxed">Use the same four questions on nights one and 21. Think of a typical day for bleeding. For breath, recall this morning before brushing.</p>}
      {selfCheck.map((q) => (
        <fieldset key={q.id} className="grid gap-2">
          <legend className="mb-2">{t(q.q, locale)}</legend>
          <div className="flex flex-wrap gap-2">
            {"scale" in q
              ? [1, 2, 3, 4, 5].map((n) => <button key={n} aria-pressed={c[q.id] === n} onClick={() => setC({ ...c, [q.id]: n })} className="chip w-12 justify-center font-numeral text-lg">{n}</button>)
              : q.options.map((o, i) => <button key={i} aria-pressed={c[q.id] === i} onClick={() => setC({ ...c, [q.id]: i })} className="chip">{t(o, locale)}</button>)}
          </div>
        </fieldset>
      ))}
      <button disabled={!complete} onClick={() => onDone(c)} className="btn-primary disabled:opacity-70 disabled:bg-[#B9AE9E] disabled:text-ink justify-self-start">{locale === "en" ? "Save" : "حفظ"}</button>
    </div>
  );
}

function Ring({ done, total = 21 }: { done: number; total?: number }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label={`${done} / ${total}`}>
      <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(254,252,244,.28)" strokeWidth="8" />
      <circle cx="66" cy="66" r={r} fill="none" stroke="#F0E6DB" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - done / total)} transform="rotate(-90 66 66)" />
      <text x="66" y="74" textAnchor="middle" fontFamily={serifEn.style.fontFamily} fontSize="34" fill="#FEFCF4">{done}</text>
    </svg>
  );
}

// Day 21 "Smile Report Card": story-size image in brand design, no user photos (brief §3.1b).
// Uses the self-hosted brand fonts (Arabic card in Markazi Text / IBM Plex Sans Arabic).
async function reportCard(s: State, locale: Locale, size: [number, number]) {
  const [w, h] = size;
  const ar = locale === "ar";
  const serif = (ar ? serifAr : serifEn).style.fontFamily;
  const body = (ar ? bodyAr : bodyEn).style.fontFamily;
  const latinSerif = serifEn.style.fontFamily;
  try {
    await Promise.all([`400 40px ${latinSerif}`, `400 40px ${serif}`, `400 40px ${body}`].map((f) => document.fonts.load(f, ar ? "ابتسامة" : "Smile")));
  } catch {}
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d")!;
  g.direction = ar ? "rtl" : "ltr";
  g.fillStyle = "#FEFCF4"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#5F6B4B"; g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#2A231B"; g.textAlign = "center";
  g.font = `400 ${w * 0.07}px ${latinSerif}`; g.fillText(BRAND_NAME, w / 2, h * 0.1);
  g.font = `${ar ? 500 : 400} ${w * (ar ? 0.075 : 0.09)}px ${serif}`;
  g.fillText(ar ? "طقس الابتسامة ٢١ يومًا" : "21-Day Smile Ritual", w / 2, h * 0.25);
  const done = Object.values(s.checkins).filter((c) => c.did).length;
  g.font = `400 ${w * 0.2}px ${latinSerif}`; g.fillStyle = "#5F6B4B";
  g.fillText(String(done), w / 2, h * 0.45);
  g.font = `400 ${w * 0.04}px ${body}`; g.fillStyle = "#6B6058";
  g.fillText(ar ? "ليلة مكتملة" : "nights completed", w / 2, h * 0.5);
  g.fillStyle = "#FEFCF4"; g.font = `400 ${w * 0.038}px ${body}`;
  const b = (k: string) => `${s.day1?.[k] ?? "–"} → ${s.day21?.[k] ?? "–"}`;
  [[ar ? "رائحة الصباح (١–٥)" : "Morning breath (1–5)", b("breath")], [ar ? "الإحساس بالنظافة (١–٥)" : "Feeling clean (1–5)", b("clean")]].forEach(([l, v], i) => {
    g.fillText(`${l}:  ${v}`, w / 2, h * (0.72 + i * 0.07));
  });
  g.font = `400 ${w * 0.028}px ${body}`;
  g.fillText(ar ? "النتائج تختلف · محتوى تعليمي لا يغني عن الفحص" : "Results vary · educational, not a dental exam", w / 2, h * 0.93);
  return cv.toDataURL("image/png");
}

export function Ritual({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [s, setS, ready] = useStored<State>("ritual", initial);
  const [agreed, setAgreed] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  if (!ready) return null;

  if (!s.started) {
    return (
      <div className="mx-auto max-w-2xl px-6 pt-10 grid gap-8">
        <Reveal><div className="grid gap-3">
          <p className="caps-label text-olive">{en ? "The 21-Day Smile Ritual · Before night one" : "طقس الابتسامة في ٢١ يومًا"}</p>
          <h1 className="font-display text-[40px] leading-tight font-light">{en ? "Your face is washed. Your brush is waiting." : "خطوة صغيرة كل ليلة، لمدة ٢١ ليلة"}</h1>
          {en && <p className="font-display text-[22px] leading-snug">One detail to practise at the sink each night.</p>}
          <p className="text-[17px] text-muted leading-relaxed">{en ? "Brush morning and night with fluoride toothpaste. Spit, then clean between your teeth. Keep that rhythm from the start. Each night, we’ll look a little closer at one part of it." : "كل يوم خطوة واحدة من «ورّيني الطريقة»، ومتابعة في عشر ثوانٍ، ودائرة تقدّم هادئة. دون ضغط."}</p>
        </div></Reveal>
        <ul className="grid gap-2 text-[15px]">{([1, 2, 3] as const).map((w) => <li key={w} className="border-t hairline pt-2">{t(weeks[w], locale)}</li>)}</ul>
        <Reveal delay={150}><section role="note" className="c-sage panel p-6 grid gap-3">
          <p className="font-display text-[22px]">{en ? "Before you start" : "قبل أن تبدئي"}</p>
          <p className="leading-relaxed">{en ? "Before tonight’s brush, take a moment at the mirror for your starting self-check. If you have pain, swelling or heavy bleeding, contact your dental team before starting." : "إذا كان لديكِ ألم أو تورّم أو نزف شديد، راجعي طبيب الأسنان أولًا. هذا الطقس تعليمي ولا يغني عن الفحص."}</p>
          <label className="flex gap-3 items-start text-[15px]"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 w-5 h-5 accent-[#5F6B4B]" />{en ? "I understand." : "فهمت."}</label>
        </section></Reveal>
        <div className="flex flex-wrap gap-2" role="group" aria-label={en ? "Track" : "المسار"}>
          <button aria-pressed={s.track === "standard"} onClick={() => setS({ ...s, track: "standard" })} className="chip">{en ? "Standard" : "المسار العادي"}</button>
          <button aria-pressed={s.track === "ortho"} onClick={() => setS({ ...s, track: "ortho" })} className="chip">{en ? "I wear braces or aligners" : "أضع تقويمًا أو شفافات"}</button>
        </div>
        <section className="bg-linen panel p-6 grid gap-4">
          <p className="font-display text-[22px]">{en ? "Sign up with your email" : "سجّلي ببريدك"}</p>
          <MagicLink locale={locale} purpose="ritual" />
          {PROTOTYPE_MODE && (
            <button disabled={!agreed} onClick={() => { setS({ ...s, started: new Date().toISOString(), day: 1 }); track("challenge_started", { track: s.track }); }} className="btn-secondary btn-sama disabled:opacity-70 disabled:bg-[#B9AE9E] disabled:text-ink">
              {en ? "Take my starting self-check" : "نسخة تجريبية: ابدئي دون تسجيل"}
            </button>
          )}
        </section>
      </div>
    );
  }

  if (!s.day1) {
    return <div className="mx-auto max-w-2xl px-6 pt-10"><SelfCheck locale={locale} title={en ? "Your starting self-check" : "تقييم اليوم الأول"} onDone={(c) => { setS({ ...s, day1: c }); track("day1_selfcheck"); }} /></div>;
  }

  const today = days[s.day - 1];
  const step = today.step ? stepBySlug(today.step) : undefined;
  const night = nightsEn[today.n];
  const doneCount = Object.values(s.checkins).filter((c) => c.did).length;
  const bleedAlways = s.day1?.bleed === 2 && (s.day >= 14) && Object.entries(s.checkins).filter(([d, c]) => +d >= 10 && c.bleed).length >= 3;
  if (bleedAlways && s.day === 14) track("day14_alert_shown");
  const finished = s.day > 21 || !!s.day21;

  return (
    <div className="mx-auto max-w-3xl px-6 pt-10 grid gap-8">
      <Reveal><section className="c-sage panel p-6 sm:p-8 flex gap-5 sm:gap-6 items-center">
        <Ring done={doneCount} />
        <div className="grid gap-1">
          <p className="caps-label text-olive">{t(weeks[today.week], locale)}</p>
          <h1 className="font-display text-[22px] sm:text-[26px] leading-tight">{en ? `Night ${today.n} · ` : `اليوم ${today.n}: `}{t(today.title, locale)}</h1>
        </div>
      </section></Reveal>

      {bleedAlways && (
        <section role="status" className="bg-palesage panel p-6 grid gap-2">
          <p className="font-display text-[22px]">{en ? "This needs a check-up with a dentist" : "هذا يحتاج إلى فحص عند طبيب الأسنان"}</p>
          <p className="leading-relaxed">{en ? "Your gums are still bleeding most days. That's worth a calm visit to your dentist. You can keep the ritual going." : "لثتك ما زالت تنزف في معظم الأيام. يستحق ذلك زيارة هادئة لطبيب الأسنان، ويمكنكِ مواصلة الطقس."}</p>
        </section>
      )}

      {!finished ? (
        <>
          {en && night && (
            <article className="grid gap-6" aria-labelledby="night-h">
              <div className="grid gap-3">
                <Reveal delay={500}><h2 id="night-h" className="font-display text-[34px] sm:text-[42px] leading-[1.12] font-light"><Inline text={night.headline} /></h2></Reveal>
                <Reveal delay={650}><p className="font-display text-[21px] leading-snug text-ink/75">{night.subtitle}</p></Reveal>
              </div>
              <Reveal delay={150}><Body text={night.body} /></Reveal>
              <Reveal delay={150}><div className="c-sage panel p-6 sm:p-8 grid gap-2" style={{ ["--em" as string]: "#E8C4B8" }}>
                <p className="caps-label">{"Your decision"}</p>
                <p className="text-[18px] leading-relaxed font-light"><Inline text={night.decision} /></p>
              </div></Reveal>
              <Reveal delay={300}><a href="#checkin" className="btn-primary btn-sama justify-self-start">{night.button}</a></Reveal>
            </article>
          )}
          {step && (
            <Link href={`/${locale}/show-me-how/${step.slug}`} className={en && night ? "underline justify-self-start" : "btn-primary justify-self-start"}>{en ? "Show me how: " : "خطوة الليلة: "}{t(step.title, locale)}</Link>
          )}
          <Reveal><section id="checkin" className="c-stone panel p-6 grid gap-4 scroll-mt-24" aria-labelledby="checkin-h">
            <h2 id="checkin-h" className="font-display text-[24px]">{en ? "Ten-second check-in" : "متابعة في ١٠ ثوانٍ"}</h2>
            <CheckIn locale={locale} onSave={(did, bleed) => {
              const checkins = { ...s.checkins, [s.day]: { did, bleed } };
              track("day_n_checked_in", { n: s.day });
              setS({ ...s, checkins, day: s.day + (s.day < 21 ? 1 : 0) });
            }} />
          </section></Reveal>
          {s.day === 21 && !s.day21 && <SelfCheck locale={locale} title={en ? "Day 21 self-check" : "تقييم اليوم ٢١"} onDone={(c) => { setS({ ...s, day21: c, day: 22 }); track("day21_selfcheck"); track("challenge_completed"); }} />}
        </>
      ) : (
        <section className="grid gap-4">
          <p className="caps-label text-olive">{en ? "Your Smile Report Card" : "بطاقة ابتسامتك"}</p>
          {en && <h2 className="font-display text-[34px] leading-tight font-light">Which small thing will you <em>keep</em>?</h2>}
          {en && <p className="font-display text-[21px] leading-snug">A record of the nights you practised and how your mouth felt.</p>}
          {en && <p className="text-[17px] leading-relaxed text-muted">Your card shows the nights you marked complete and how you rated morning breath and the feeling of clean on nights one and 21. Those ratings describe your experience. Your dental team can check any symptom that’s worrying you.</p>}
          {en && <p className="text-[17px] leading-relaxed text-muted">Save a copy if you’d like to keep it. Tomorrow, come back to the detail you chose tonight.</p>}
          <div className="flex flex-wrap gap-3">
            {([[1080, 1920], [1080, 1080]] as [number, number][]).map((sz) => (
              <button key={sz.join("x")} className="btn-primary" onClick={async () => {
                const a = document.createElement("a");
                a.href = await reportCard(s, locale, sz); a.download = `orarito-report-${sz.join("x")}.png`; a.click();
                track("report_card_downloaded", { size: sz.join("x") });
              }}>
                {en ? `Download ${sz[0]}×${sz[1]}` : `تنزيل ${sz[0]}×${sz[1]}`}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-muted">{en ? "Your results are private. We publish nothing without your explicit consent, and only anonymously." : "نتائجك خاصة. لا ننشر شيئًا دون موافقتك الصريحة، وبلا اسم فقط."}</p>
          <Link href={`/${locale}/routine`} className="underline">{en ? "See your saved routine" : "شاهدي روتينك المحفوظ"}</Link>
        </section>
      )}

      {/* 7 / 14 / 21 milestones (her direction 30 Nov: "very aesthetic", numbers big and in colour). Built to SEE; she changes what she wants. */}
      <section className="border-y hairline py-12 sm:py-14 grid gap-8" aria-labelledby="miles-h">
        <Reveal><h2 id="miles-h" className="font-display font-light text-[28px] sm:text-[34px] text-center leading-tight">{en ? <>What some people may <em>notice</em></> : "ما قد يلاحظه البعض"}</h2></Reveal>
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">{timeline.map((x, i) => (
          <li key={i}><Reveal delay={i * 150} className="grid gap-3 text-center justify-items-center">
            <span className="caps-label text-ink/70">{en ? "Day" : "اليوم"}</span>
            <span className="font-display font-light leading-none text-[88px] sm:text-[104px]" style={{ color: ["#AF837A", "#765744", "#6F6B57"][i] }}>{[7, 14, 21][i]}</span>
            <span className="ms-line block h-px w-12" style={{ background: ["#AF837A", "#765744", "#6F6B57"][i] }} />
            <span className="text-[16px] leading-relaxed max-w-[26ch]">{t(x, locale)}</span>
          </Reveal></li>
        ))}</ol>
      </section>

      <div className="text-[15px] border-t hairline pt-4">
        <button type="button" aria-expanded={allOpen} aria-controls="all-nights" onClick={() => setAllOpen(!allOpen)} className="w-full flex items-center justify-between gap-3 text-start font-display text-[22px] cursor-pointer">
          {en ? "All 21 nights" : "الأيام الـ٢١ كلها"}
          <svg className="acc-arrow shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </button>
        <div id="all-nights" className="acc-panel"><div><ol className="grid gap-1 pt-3">{days.map((d) => <li key={d.n} className={d.n === s.day ? "text-olive" : "text-muted"}>{d.n}. {t(d.title, locale)} {s.checkins[d.n]?.did ? "✓" : ""}</li>)}</ol></div></div>
      </div>
      {PROTOTYPE_MODE && <button onClick={() => setS(initial)} className="justify-self-start text-xs underline text-muted">{en ? "Prototype: reset ritual" : "نسخة تجريبية: إعادة الطقس"}</button>}
    </div>
  );
}

function CheckIn({ locale, onSave }: { locale: Locale; onSave: (did: boolean, bleed: boolean) => void }) {
  const en = locale === "en";
  const [did, setDid] = useState<boolean | null>(null);
  const [bleed, setBleed] = useState<boolean | null>(null);
  return (
    <div className="grid gap-4">
      <fieldset className="grid gap-2"><legend className="mb-2">{en ? "Did you practise tonight’s step?" : "هل طبّقتِ خطوة الليلة؟"}</legend>
        <div className="flex gap-2"><button aria-pressed={did === true} onClick={() => setDid(true)} className="chip">{en ? "Yes" : "نعم"}</button><button aria-pressed={did === false} onClick={() => setDid(false)} className="chip">{en ? "Not tonight" : "ليس الليلة"}</button></div>
      </fieldset>
      <fieldset className="grid gap-2"><legend className="mb-2">{en ? "Did you notice any gum bleeding today?" : "هل نزفت لثتك اليوم؟"}</legend>
        <div className="flex gap-2"><button aria-pressed={bleed === false} onClick={() => setBleed(false)} className="chip">{en ? "No" : "لا"}</button><button aria-pressed={bleed === true} onClick={() => setBleed(true)} className="chip">{en ? "Yes" : "نعم"}</button></div>
      </fieldset>
      <button disabled={did === null || bleed === null} onClick={() => onSave(!!did, !!bleed)} className="btn-primary justify-self-start disabled:opacity-70 disabled:bg-[#B9AE9E] disabled:text-ink">{en ? "Save tonight’s check-in" : "احفظي الليلة"}</button>
    </div>
  );
}
