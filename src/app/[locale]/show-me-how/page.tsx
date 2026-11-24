import Link from "next/link";
import type { Locale } from "@/lib/config";
import { t } from "@/lib/i18n";
import { steps } from "@/content/steps";
import { posters } from "@/content/images";
import { Photo, H1 } from "@/components/bits";

export default async function ShowMeHow({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 grid gap-8">
      <div className="grid gap-3 max-w-2xl">
        <H1>{en ? "Show me how" : "ورّيني الطريقة"}</H1>
        <p className="text-[17px] text-muted leading-relaxed">{en ? "One step at a time, with what you already have at home." : "خطوة واحدة في كل مرة، بما عندكِ في البيت."}</p>
      </div>
      <ol className="grid md:grid-cols-2 gap-4">
        {steps.map((s) => (
          <li key={s.slug}>
            <Link href={`/${locale}/show-me-how/${s.slug}`} className="grid grid-cols-[120px_1fr] bg-linen panel overflow-hidden hover:bg-palesage">
              <div className="h-full min-h-28">{posters[s.slug] && <Photo image={posters[s.slug]} locale={locale} />}</div>
              <div className="p-5 grid gap-1 content-center">
                <span className="font-numeral text-olive text-xl">{s.order}</span>
                <span className="font-display text-[21px] leading-snug">{t(s.title, locale)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
