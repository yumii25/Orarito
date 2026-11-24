"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/config";
import { t, ui } from "@/lib/i18n";
import type { Step } from "@/content/steps";
import type { Img } from "@/content/images";
import { track } from "@/lib/track";
import { useStored } from "@/lib/store";
import { BASE } from "@/lib/base";

export function StepClient({ step, locale, poster }: { step: Step; locale: Locale; poster?: Img }) {
  const en = locale === "en";
  const [variant, setVariant] = useState(step.variants[0].id);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useStored<Record<string, string>>("did_it", {});
  const [routine, setRoutine] = useStored<string[]>("routine_steps", []);
  const today = new Date().toISOString().slice(0, 10);
  const v = step.variants.find((x) => x.id === variant)!;

  useEffect(() => { track("step_viewed", { step: step.slug }); }, [step.slug]);

  return (
    <div className="grid gap-8">
      {/* Video slot: files are uploaded later; player + poster + captions ready (brief §3.2) */}
      <figure className="grid gap-2">
        <div className="relative aspect-video panel overflow-hidden bg-khaki">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {poster && <img src={BASE + poster.src} alt={t(poster.alt, locale)} className="absolute inset-0 w-full h-full object-cover" />}
          {!playing ? (
            <button onClick={() => { setPlaying(true); track("video_played", { step: step.slug, pct: 0 }); }} className="absolute inset-0 flex items-center justify-center group" aria-label={en ? "Play the demo video" : "شغّلي الفيديو التوضيحي"}>
              <span className="w-16 h-16 rounded-full bg-cream/90 flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#2A231B" aria-hidden="true" className={en ? "" : "-scale-x-100"}><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 bg-ink/60 flex items-center justify-center p-6 text-center text-cream text-sm">
              {en ? "Video coming soon. Captions and a transcript will be included." : "الفيديو قريبًا، مع ترجمة نصية ونص مكتوب."}
            </div>
          )}
        </div>
        <figcaption className="text-[12px] text-muted">{t(step.videoCaption, locale)}</figcaption>
      </figure>

      {/* With what you have at home */}
      {step.variants.length > 1 && (
        <div className="grid gap-3">
          <p className="text-[14px] text-muted">{en ? "With what you have at home:" : "بما عندكِ في البيت:"}</p>
          <div className="flex flex-wrap gap-2" role="group">
            {step.variants.map((x) => (
              <button key={x.id} aria-pressed={variant === x.id} onClick={() => setVariant(x.id)} className="chip">{t(x.label, locale)}</button>
            ))}
          </div>
        </div>
      )}

      <ol className="grid gap-5" aria-live="polite">
        {v.steps.map((s, i) => (
          <li key={i} className="flex gap-4 items-start">
            <span className="font-numeral text-[28px] text-olive w-7 shrink-0 leading-none">{i + 1}</span>
            <p className="text-[17px] leading-relaxed">{t(s, locale)}</p>
          </li>
        ))}
      </ol>

      <aside className="bg-palesage panel p-6 grid gap-2">
        <p className="text-[13px] text-olive-dark">{en ? "Dentist's note" : "ملاحظة الطبيبة"}</p>
        <p className="leading-relaxed">{t(step.dentistNote, locale)}</p>
      </aside>

      {/* Tonight block */}
      <section className="bg-linen panel p-6 grid gap-4" aria-labelledby="tonight">
        <h2 id="tonight" className="font-display text-[26px]">{en ? "Tonight" : "الليلة"}</h2>
        <div className="grid sm:flex gap-3">
          <button
            className="btn-primary"
            aria-pressed={done[step.slug] === today}
            onClick={() => { setDone({ ...done, [step.slug]: today }); track("did_it_tonight_clicked", { step: step.slug }); }}
          >{done[step.slug] === today ? t(ui.didItDone, locale) : t(ui.didIt, locale)}</button>
          <button
            className="btn-secondary"
            onClick={() => { if (!routine.includes(step.slug)) setRoutine([...routine, step.slug]); track("step_added_to_routine", { step: step.slug }); }}
          >{routine.includes(step.slug) ? t(ui.added, locale) : t(ui.addRoutine, locale)}</button>
        </div>
      </section>

      <div className="grid gap-3 text-[15px]">
        {v.guideCategory && (
          <Link href={`/${locale}/guide/${v.guideCategory}`} className="underline underline-offset-4 text-muted">
            {en ? "Need a tool for this? See the guide" : "تحتاجين أداة لهذه الخطوة؟ اطّلعي على الدليل"}
          </Link>
        )}
      </div>
    </div>
  );
}
