import type { Locale } from "@/lib/config";
import { Shelf } from "@/components/Shelf";

export default async function ShelfPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <Shelf locale={locale} />;
}
