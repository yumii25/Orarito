"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/config";
import { BRAND_NAME, PROTOTYPE_MODE } from "@/lib/config";
import { t } from "@/lib/i18n";
import { days, weeks, selfCheck, timeline } from "@/content/challenge";
import { stepBySlug } from "@/content/steps";
import { track } from "@/lib/track";
import { useStored } from "@/lib/store";
import { MagicLink } from "./Forms";
import { serifEn, serifAr, bodyEn, bodyAr } from "@/lib/fonts";

type Check = Record<string, number>;
type State = { started: string | null; day: number; checkins: Record<number, { did: boolean; bleed: boolean }>; day1?: Check; day21?: Check; track: "standard" | "ortho" };
const initial: State = { started: null, day: 1, checkins: {}, track: "standard" };

function SelfCheck({ locale, onDone, title }: { locale: Locale; onDone: (c: Check) => void; title: string }) {
  const [c, setC] = useState<Check>({});
  const complete = selfCheck.every((q) => c[q.id] !== undefined);
  return (
    <div className="grid gap-6">
      <h2 className="font-display text-[30px]">{title}</h2>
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
      <button disabled={!complete} onClick={() => onDone(c)} className="btn-primary disabled:opacity-40 justify-self-start">{locale === "en" ? "Save" : "حفظ"}</button>
    </div>
  );
}

function Ring({ done, total = 21 }: { done: number; total?: number }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label={`${done} / ${total}`}>
      <circle cx="66" cy="66" r={r} fill="none" stroke="#E6E3D3" strokeWidth="8" />
      <circle cx="66" cy="66" r={r} fill="none" stroke="#5F6B4B" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - done / total)} transform="rotate(-90 66 66)" />
      <text x="66" y="74" textAnchor="middle" fontFamily={serifEn.style.fontFamily} fontSize="30" fill="#2A231B">{done}</text>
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
  if (!ready) return null;

  if (!s.started) {
    return (
      <div className="mx-auto max-w-2xl px-6 pt-10 grid gap-8">
        <div className="grid gap-3">
          <p className="text-[13px] text-olive">{en ? "The 21-Day Smile Ritual" : "طقس الابتسامة في ٢١ يومًا"}</p>
          <h1 className="font-display text-[40px] leading-tight">{en ? "One small step each night, for 21 nights" : "خطوة صغيرة كل ليلة، لمدة ٢١ ليلة"}</h1>
          <p className="text-[17px] text-muted leading-relaxed">{en ? "Each day is one 'Show me how' step. A ten-second check-in. A calm progress ring. No pressure." : "كل يوم خطوة واحدة من «ورّيني الطريقة»، ومتابعة في عشر ثوانٍ، ودائرة تقدّم هادئة. دون ضغط."}</p>
        </div>
        <ul className="grid gap-2 text-[15px]">{([1, 2, 3] as const).map((w) => <li key={w} className="border-t hairline pt-2">{t(weeks[w], locale)}</li>)}</ul>
        <section role="note" className="bg-palesage panel p-6 grid gap-3">
          <p className="font-display text-[22px]">{en ? "Before you start" : "قبل أن تبدئي"}</p>
          <p className="leading-relaxed">{en ? "If you have pain, swelling or heavy bleeding, see a dentist first. This ritual is educational and doesn't replace an examination." : "إذا كان لديكِ ألم أو تورّم أو نزف شديد، راجعي طبيب الأسنان أولًا. هذا الطقس تعليمي ولا يغني عن الفحص."}</p>
          <label className="flex gap-3 items-start text-[15px]"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 w-5 h-5 accent-[#5F6B4B]" />{en ? "I understand." : "فهمت."}</label>
        </section>
        <div className="flex flex-wrap gap-2" role="group" aria-label={en ? "Track" : "المسار"}>
          <button aria-pressed={s.track === "standard"} onClick={() => setS({ ...s, track: "standard" })} className="chip">{en ? "Standard" : "المسار العادي"}</button>
          <button aria-pressed={s.track === "ortho"} onClick={() => setS({ ...s, track: "ortho" })} className="chip">{en ? "I wear braces or aligners" : "أضع تقويمًا أو شفافات"}</button>
        </div>
        <section className="bg-linen panel p-6 grid gap-4">
          <p className="font-display text-[22px]">{en ? "Sign up with your email" : "سجّلي ببريدك"}</p>
          <MagicLink locale={locale} purpose="ritual" />
          {PROTOTYPE_MODE && (
            <button disabled={!agreed} onClick={() => { setS({ ...s, started: new Date().toISOString(), day: 1 }); track("challenge_started", { track: s.track }); }} className="btn-secondary disabled:opacity-40">
              {en ? "Prototype: start without signing in" : "نسخة تجريبية: ابدئي دون تسجيل"}
            </button>
          )}
        </section>
      </div>
    );
  }

  if (!s.day1) {
    return <div className="mx-auto max-w-2xl px-6 pt-10"><SelfCheck locale={locale} title={en ? "Day 1 self-check" : "تقييم اليوم الأول"} onDone={(c) => { setS({ ...s, day1: c }); track("day1_selfcheck"); }} /></div>;
  }

  const today = days[s.day - 1];
  const step = today.step ? stepBySlug(today.step) : undefined;
  const doneCount = Object.values(s.checkins).filter((c) => c.did).length;
  const bleedAlways = s.day1?.bleed === 2 && (s.day >= 14) && Object.entries(s.checkins).filter(([d, c]) => +d >= 10 && c.bleed).length >= 3;
  if (bleedAlways && s.day === 14) track("day14_alert_shown");
  const finished = s.day > 21 || !!s.day21;

  return (
    <div className="mx-auto max-w-3xl px-6 pt-10 grid gap-8">
      <section className="flex gap-6 items-center">
        <Ring done={doneCount} />
        <div className="grid gap-1">
          <p className="text-[13px] text-olive">{t(weeks[today.week], locale)}</p>
          <h1 className="font-display text-[34px] leading-tight">{en ? `Day ${today.n}: ` : `اليوم ${today.n}: `}{t(today.title, locale)}</h1>
        </div>
      </section>

      {bleedAlways && (
        <section role="status" className="bg-palesage panel p-6 grid gap-2">
          <p className="font-display text-[22px]">{en ? "This needs a check-up with a dentist" : "هذا يحتاج إلى فحص عند طبيب الأسنان"}</p>
          <p className="leading-relaxed">{en ? "Your gums are still bleeding most days. That's worth a calm visit to your dentist. You can keep the ritual going." : "لثتك ما زالت تنزف في معظم الأيام. يستحق ذلك زيارة هادئة لطبيب الأسنان، ويمكنكِ مواصلة الطقس."}</p>
        </section>
      )}

      {!finished ? (
        <>
          {step ? (
            <Link href={`/${locale}/show-me-how/${step.slug}`} className="btn-primary justify-self-start">{en ? "Tonight's step: " : "خطوة الليلة: "}{t(step.title, locale)}</Link>
          ) : (
            <p className="text-muted">{en ? "Tonight's lesson: [PLACEHOLDER: content in the admin]" : "درس الليلة: [نص مؤقت: يُكتب في لوحة التحكم]"}</p>
          )}
          <section className="bg-linen panel p-6 grid gap-4" aria-labelledby="checkin">
            <h2 id="checkin" className="font-display text-[24px]">{en ? "10-second check-in" : "متابعة في ١٠ ثوانٍ"}</h2>
            <CheckIn locale={locale} onSave={(did, bleed) => {
              const checkins = { ...s.checkins, [s.day]: { did, bleed } };
              track("day_n_checked_in", { n: s.day });
              setS({ ...s, checkins, day: s.day + (s.day < 21 ? 1 : 0) });
            }} />
          </section>
          {s.day === 21 && !s.day21 && <SelfCheck locale={locale} title={en ? "Day 21 self-check" : "تقييم اليوم ٢١"} onDone={(c) => { setS({ ...s, day21: c, day: 22 }); track("day21_selfcheck"); track("challenge_completed"); }} />}
        </>
      ) : (
        <section className="grid gap-4">
          <h2 className="font-display text-[30px]">{en ? "Your Smile Report Card" : "بطاقة ابتسامتك"}</h2>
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

      <section className="grid gap-3">
        <h2 className="font-display text-[24px]">{en ? "What some people may notice" : "ما قد يلاحظه البعض"}</h2>
        <ol className="grid gap-2">{timeline.map((x, i) => <li key={i} className="flex gap-3"><span className="font-numeral text-olive text-xl w-8">{[7, 14, 21][i]}</span><span className="text-muted">{t(x, locale)}</span></li>)}</ol>
      </section>

      <details className="text-[15px]">
        <summary className="cursor-pointer">{en ? "All 21 days" : "الأيام الـ٢١ كلها"}</summary>
        <ol className="grid gap-1 mt-3">{days.map((d) => <li key={d.n} className={d.n === s.day ? "text-olive" : "text-muted"}>{d.n}. {t(d.title, locale)} {s.checkins[d.n]?.did ? "✓" : ""}</li>)}</ol>
      </details>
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
      <fieldset className="grid gap-2"><legend className="mb-2">{en ? "Did you do tonight's step?" : "هل طبّقتِ خطوة الليلة؟"}</legend>
        <div className="flex gap-2"><button aria-pressed={did === true} onClick={() => setDid(true)} className="chip">{en ? "Yes" : "نعم"}</button><button aria-pressed={did === false} onClick={() => setDid(false)} className="chip">{en ? "Not tonight" : "ليس الليلة"}</button></div>
      </fieldset>
      <fieldset className="grid gap-2"><legend className="mb-2">{en ? "Any gum bleeding today?" : "هل نزفت لثتك اليوم؟"}</legend>
        <div className="flex gap-2"><button aria-pressed={bleed === false} onClick={() => setBleed(false)} className="chip">{en ? "No" : "لا"}</button><button aria-pressed={bleed === true} onClick={() => setBleed(true)} className="chip">{en ? "Yes" : "نعم"}</button></div>
      </fieldset>
      <button disabled={did === null || bleed === null} onClick={() => onSave(!!did, !!bleed)} className="btn-primary justify-self-start disabled:opacity-40">{en ? "Save tonight" : "احفظي الليلة"}</button>
    </div>
  );
}
