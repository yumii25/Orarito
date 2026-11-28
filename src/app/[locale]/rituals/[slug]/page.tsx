import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/config";
import guides from "@/content/ritual-guides.json";
import { RitualGuide, type RitualGuideT } from "@/components/Guide";

const all = guides as RitualGuideT[];
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => all.map((g) => ({ locale, slug: g.slug })));
}
export default async function RitualGuidePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const g = all.find((x) => x.slug === slug);
  if (!g) notFound();
  if (locale !== "en") return <section className="py-24 text-center"><h1 className="text-[16px]" lang="en" dir="ltr">Arabic copy pending approval</h1></section>;
  return <RitualGuide g={g} locale={locale} all={all} />;
}
