import type { Locale } from "@/lib/config";
import { Ritual } from "@/components/Ritual";

export default async function RitualPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <Ritual locale={locale} />;
}
