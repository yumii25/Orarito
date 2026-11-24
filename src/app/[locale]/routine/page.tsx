import type { Locale } from "@/lib/config";
import { RoutineQuiz } from "@/components/RoutineQuiz";

export default async function RoutinePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <RoutineQuiz locale={locale} />;
}
