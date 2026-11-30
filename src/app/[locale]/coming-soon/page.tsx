import Link from "next/link";
import type { Locale } from "@/lib/config";

// Clean "Coming soon" page (same words as the approved preview page scripts/demo/coming-soon.html).
// Pages listed in src/lib/coming-soon.ts are rewritten here by the middleware. Arabic words wait the Arabic team.
export const metadata = { robots: { index: false } };

export default async function ComingSoon({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <section className="c-sage min-h-[70vh] grid place-items-center text-center px-6 py-16" lang="en" dir="ltr" style={{ ["--em" as string]: "#E8C4B8" }}>
      <div className="grid gap-5 justify-items-center">
        <h1 className="font-display font-light text-[40px] sm:text-[64px] leading-[1.08]">This step is being <em>prepared</em>.</h1>
        <p className="text-[18px] leading-relaxed font-light max-w-[34ch]">It opens in the full version. For now, start with what you know.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href={`/${locale}`} className="sig-btn">Back to Home</Link>
          <Link href={`/${locale}/awareness`} className="sig-btn">Test what you know</Link>
        </div>
      </div>
    </section>
  );
}
