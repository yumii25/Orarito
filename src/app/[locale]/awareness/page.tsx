import Script from "next/script";
import Link from "next/link";
import { img } from "@/content/images";
import { Photo } from "@/components/bits";
import type { Locale } from "@/lib/config";
import { BASE } from "@/lib/base";
import quiz from "@/content/awareness-quiz.json";

// AWARENESS QUIZ (her order 28 Nov): questions most people answer wrong; every answer shows WHY + evidence + a decision,
// then her awareness level decides the guided path. Server-rendered markup + vanilla JS (public/js/quiz.js) so it also
// works in the static demo. Words: docs/05-content/awareness-quiz-copy-v1-28nov.md (Vogue writer, dentist's substance).

type Q = (typeof quiz)["questions"][number];
const NAME: Record<string, string> = { "core-01": "Toothpaste & fluoride", "core-02": "Between the teeth & brushes", "core-03": "Mouthwash" };
// Evidence lines carry internal file references for the founder's review; the visitor sees the reference text only.
const clean = (t: string) => t.replace(/\s*Source:[\s\S]*$/, "").trim();
const CHAPTER: Record<string, string> = {
  "core-01": "rituals/toothpaste",
  "core-02": "rituals/the-space-between",
  "core-03": "rituals/mouthwash-and-hyaluronic-acid",
};

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return <>{parts.map((p, i) => (p.startsWith("*") && p.endsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>))}</>;
}

export default async function Awareness({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (p: string) => `/${locale}/${p}`;
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  const qs = quiz.questions as Q[];
  return (
    <div data-quiz className="tex-cream min-h-[80vh]">
      {/* Opening: the eye-catching moment (terracotta) */}
      <header data-quiz-intro className="moment-terra py-20 md:py-28 px-6 text-center">
        <p className="caps-label opacity-90">{quiz.intro.label}</p>
        <h1 className="mt-4 font-display font-light text-[38px] md:text-[64px] leading-[1.06] max-w-3xl mx-auto"><Rich text={quiz.intro.title} /></h1>
        <p className="mt-5 font-display text-[18px] md:text-[23px] leading-snug max-w-2xl mx-auto"><Rich text={quiz.intro.line} /></p>
        <button type="button" data-quiz-start className="sig-btn mt-8">{quiz.intro.button}</button>
      </header>

      <section className="mx-auto max-w-3xl px-5 md:px-6 py-14 md:py-20">
        <div data-quiz-progress hidden className="mb-8">
          <p className="caps-label text-olive" data-quiz-count>Question 1 of {qs.length}</p>
          <div className="mt-2 h-1 bg-divider rounded-full"><div data-quiz-bar className="h-1 bg-olive rounded-full transition-all duration-500" style={{ width: "0%" }} /></div>
        </div>

        {qs.map((q, i) => (
          <article key={q.id} data-q={i} data-correct={q.correct} hidden className="grid gap-6">
            <h2 className="font-display text-[30px] md:text-[42px] leading-[1.12]"><Rich text={q.q} /></h2>
            <div className="grid gap-3">
              {q.options.map((o) => (
                <button key={o.id} type="button" data-opt={o.id} className="quiz-opt text-start min-h-14 px-5 py-3 rounded-[20px] border hairline bg-cream text-[17px] hover:border-olive">
                  {o.label}
                </button>
              ))}
            </div>
            {/* The answer: WHY + evidence + decision (her rule: always answer why) */}
            {/* The answer (her correction 28 Nov: not a quote, not white-on-green): verdict chip → the answer → WHY → the proof
                with its level → a "did you know" inset (Dyson) → YOUR DECISION as the highlighted band → actions. */}
            <div data-answer hidden className="quiz-answer panel overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 px-6 md:px-9 pt-6 md:pt-8">
                <span data-verdict className="quiz-verdict" />
                <span className="text-[16px] md:text-[17px]">The answer: <strong className="font-semibold">{q.options.find((o) => o.id === q.correct)?.label}</strong></span>
              </div>
              <div className="px-6 md:px-9 py-6 md:py-7 grid gap-6">
                <div className="grid md:grid-cols-[130px_1fr] gap-1 md:gap-6">
                  <p className="caps-label text-terracotta pt-1">Why</p>
                  <p className="text-[18px] md:text-[20px] leading-relaxed"><Rich text={q.why} /></p>
                </div>
                <div className="grid md:grid-cols-[130px_1fr] gap-1 md:gap-6 border-t hairline pt-5">
                  <p className="caps-label text-terracotta pt-1">The proof</p>
                  <div className="grid gap-2">
                    <span className={`quiz-level quiz-level--${q.level.toLowerCase().split(" ")[0]}`}>{q.level}</span>
                    <p className="text-[15px] md:text-[16px] leading-relaxed text-muted"><Rich text={clean(q.evidence)} /></p>
                  </div>
                </div>
                {q.dyson && (
                  <div className="grid md:grid-cols-[130px_1fr] gap-1 md:gap-6 border-t hairline pt-5">
                    <p className="caps-label text-terracotta pt-1">Did you know</p>
                    <div className="quiz-dyson rounded-[18px] px-6 py-6 md:px-8 md:py-7 grid md:grid-cols-[220px_1fr] gap-5 md:gap-7 items-start">
                      <div className="relative overflow-hidden rounded-[14px] aspect-[4/5] w-full max-w-[220px]"><Photo image={img.dyson} locale={locale} sizes="220px" pos="50% 40%" /></div>
                      <div className="grid gap-3">
                      <p className="quiz-dyson-tag">DYSON</p>
                      <p className="font-display text-[26px] md:text-[32px] leading-[1.1]">Even Dyson went after the <em>gap</em>.</p>
                      <p className="text-[16px] md:text-[17px] leading-relaxed opacity-95"><Rich text={q.dyson} /></p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="c-sage px-6 md:px-9 py-6 md:py-7 grid md:grid-cols-[130px_1fr] gap-2 md:gap-6">
                <p className="caps-label pt-1">Your decision</p>
                <div className="grid gap-5">
                  <p className="font-display text-[22px] md:text-[26px] leading-snug"><Rich text={q.takeaway} /></p>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" data-next className="quiz-next">{i + 1 < qs.length ? "Next question" : "See my level"}</button>
                    <Link href={L(CHAPTER[q.chapter] ?? "rituals")} className="sig-btn">{"Read: " + (NAME[q.chapter] ?? "the chapter")}</Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Result: her awareness level decides the guided path */}
        <div data-quiz-result hidden className="grid gap-8 text-center">
          {(() => {
            const [a, b = ""] = quiz.result.title.split("{score}");
            return (
              <h2 className="font-display text-[30px] md:text-[44px] leading-[1.12]">
                <Rich text={a} /><span data-score className="font-numeral text-[56px] md:text-[80px] align-middle">0</span><Rich text={b} />
              </h2>
            );
          })()}
          {quiz.levels.map((lv) => (
            <div key={lv.id} data-level={lv.id} data-min={lv.min} data-max={lv.max} hidden className="grid gap-6">
              <h2 className="font-display text-[34px] md:text-[52px] leading-[1.1]"><Rich text={lv.name} /></h2>
              <p className="text-[17px] md:text-[19px] leading-relaxed max-w-xl mx-auto"><Rich text={lv.line} /></p>
              <p className="caps-label text-olive mt-2"><Rich text={lv.pathTitle} /></p>
              <ol className="grid gap-4 text-start">
                {lv.path.map((st, k) => (
                  <li key={k}>
                    <Link href={L(CHAPTER[st.chapter] ?? "rituals")} className={`panel ${k % 2 ? "c-stone" : "c-sage"} p-6 md:p-7 grid gap-2 hover:opacity-95`}>
                      <span className="caps-label opacity-90">{String(k + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[24px] md:text-[28px] leading-snug">{NAME[st.chapter] ?? st.label}</span>
                      <span className="text-[15px] leading-relaxed opacity-95"><Rich text={st.why} /></span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <p className="text-[14px] text-muted max-w-md mx-auto"><Rich text={quiz.result.note} /></p>
          <div className="flex justify-center gap-3"><button type="button" data-restart className="sig-btn">Take it again</button></div>
        </div>
      </section>
      <Script src={BASE + "/js/quiz.js"} strategy="afterInteractive" />
    </div>
  );
}
