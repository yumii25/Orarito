import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import { t, ui } from "@/lib/i18n";
import { steps, stepBySlug } from "@/content/steps";
import { posters } from "@/content/images";
import { StepClient } from "@/components/StepClient";
import { Byline, Arrow } from "@/components/bits";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => steps.map((s) => ({ locale, slug: s.slug })));
}

export default async function StepPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const step = stepBySlug(slug);
  if (!step) notFound();
  const next = step.next ? stepBySlug(step.next) : undefined;
  const pct = Math.min(100, Math.round((step.order / 4) * 100));
  return (
    <article className="mx-auto max-w-2xl px-6 pt-8 grid gap-6">
      <div className="grid gap-2">
        <p className="text-[13px] text-muted">{t(step.context, locale)}</p>
        <div className="h-1 bg-divider rounded-full" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t(step.context, locale)}>
          <div className="h-1 bg-olive rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <h1 className="font-display text-[36px] md:text-[46px] leading-tight">{t(step.title, locale)}</h1>
      <p className="text-[17px] leading-relaxed text-muted">{t(step.why, locale)}</p>
      <Byline locale={locale} />
      <StepClient step={step} locale={locale} poster={posters[step.slug]} />
      {next && (
        <Link href={`/${locale}/show-me-how/${next.slug}`} className="flex items-center justify-between border-t hairline pt-5 text-[17px]">
          <span><span className="text-[13px] text-muted block">{t(ui.next, locale)}</span>{t(next.title, locale)}</span>
          <Arrow locale={locale} />
        </Link>
      )}
    </article>
  );
}
