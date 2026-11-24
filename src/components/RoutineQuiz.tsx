"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { questions, buildRoutine, type Answers } from "@/content/quiz";
import { stepBySlug } from "@/content/steps";
import { img } from "@/content/images";
import { track } from "@/lib/track";
import { useStored } from "@/lib/store";
import { MagicLink } from "./Forms";
import { BASE } from "@/lib/base";

export function RoutineQuiz({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [saved, setSaved, ready] = useStored<Answers | null>("routine_answers", null);
  const [answers, setAnswers] = useState<Answers>({});
  const [i, setI] = useState(0);
  const [editing, setEditing] = useState(false);

  useEffect(() => { if (ready && !saved) track("routine_quiz_started"); }, [ready, saved]);

  const final = saved && !editing ? saved : i >= questions.length ? answers : null;

  if (!ready) return null;

  if (!final) {
    const q = questions[i];
    return (
      <div className="mx-auto max-w-xl px-6 pt-10 grid gap-8">
        <div className="grid gap-2">
          <p className="text-[13px] text-muted">{en ? `My routine · question ${i + 1} of ${questions.length}` : `روتيني · السؤال ${i + 1} من ${questions.length}`}</p>
          <div className="h-1 bg-divider rounded-full"><div className="h-1 bg-olive rounded-full" style={{ width: `${((i + 1) / questions.length) * 100}%` }} /></div>
        </div>
        <fieldset className="grid gap-4">
          <legend className="font-display text-[32px] leading-tight mb-4">{t(q.q, locale)}</legend>
          {q.options.map((o) => (
            <button key={o.id} onClick={() => {
              const next = { ...answers, [q.id]: o.id };
              setAnswers(next);
              if (i + 1 >= questions.length) { track("routine_quiz_completed"); setSaved(next); setEditing(false); }
              setI(i + 1);
            }} className="text-start min-h-14 px-5 rounded-[20px] border hairline bg-white hover:border-olive">
              {t(o.label, locale)}
            </button>
          ))}
        </fieldset>
        {i > 0 && <button onClick={() => setI(i - 1)} className="justify-self-start text-sm underline">{en ? "Back" : "رجوع"}</button>}
      </div>
    );
  }

  const r = buildRoutine(final);
  const StepList = ({ slugs }: { slugs: string[] }) => (
    <ol className="grid gap-2">
      {slugs.map((s, n) => {
        const st = stepBySlug(s)!;
        return (
          <li key={s + n}>
            <Link href={`/${locale}/show-me-how/${s}`} className="flex gap-4 items-center bg-white panel !rounded-[20px] px-5 min-h-14 hover:bg-palesage">
              <span className="font-numeral text-olive text-xl w-5">{n + 1}</span>
              <span>{t(st.title, locale)}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div className="mx-auto max-w-3xl px-6 pt-10 grid gap-10">
      <section className="grid md:grid-cols-[1fr_220px] gap-6 items-center">
        <div className="grid gap-3">
          <p className="text-[13px] text-olive">{en ? "Your current priority" : "أولويتكِ الآن"}</p>
          <h1 className="font-display text-[38px] leading-tight">{t(r.priority, locale)}</h1>
          <p className="text-[17px] leading-relaxed text-muted">{t(r.why, locale)}</p>
          {r.hub && <Link href={`/${locale}/braces`} className="underline underline-offset-4">{en ? "Open the braces & aligners guide" : "افتحي دليل التقويم والشفافات"}</Link>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BASE + img.profile.src} alt={t(img.profile.alt, locale)} className="panel h-64 w-full object-cover" />
      </section>
      <section className="grid gap-3"><h2 className="font-display text-[26px]">{en ? "Morning" : "الصباح"}</h2><StepList slugs={r.morning} /></section>
      <section className="grid gap-3"><h2 className="font-display text-[26px]">{en ? "Evening" : "المساء"}</h2><StepList slugs={r.evening} /></section>
      <section className="bg-palesage panel p-6 grid gap-2">
        <p className="font-display text-[22px]">{en ? "Every 3 months: replace your brush head" : "كل ٣ أشهر: غيّري رأس الفرشاة"}</p>
        <Link href={`/${locale}/show-me-how/replace-brush-head`} className="underline underline-offset-4 text-[15px]">{en ? "Show me how" : "ورّيني الطريقة"}</Link>
      </section>
      <section className="bg-linen panel p-6 grid gap-4">
        <h2 className="font-display text-[26px]">{en ? "Save my routine" : "احفظي روتيني"}</h2>
        <p className="text-muted text-[15px]">{en ? "We'll email you a sign-in link. Come back and edit it any time." : "سنرسل لكِ رابط دخول بالبريد. عودي وعدّليه متى شئتِ."}</p>
        <MagicLink locale={locale} purpose="routine" />
        <button onClick={() => { setEditing(true); setI(0); setAnswers({}); }} className="justify-self-start text-sm underline">{en ? "Edit my answers" : "عدّلي إجاباتي"}</button>
      </section>
    </div>
  );
}
