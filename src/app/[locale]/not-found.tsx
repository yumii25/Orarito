import Link from "next/link";

// Orarito "page not found" (launch 30 Nov 2026): same calm cream + serif as the site, one way back.
export default function NotFound() {
  return (
    <section className="tex-cream min-h-[70vh] flex items-center justify-center px-6 py-24 text-center" lang="en" dir="ltr">
      <div className="grid gap-5 max-w-xl justify-items-center">
        <p className="caps-label">Page not found</p>
        <h1 className="font-display font-light text-[40px] md:text-[56px] leading-[1.08]">This page is not part of the <em>ritual</em>.</h1>
        <p className="text-[17px] leading-relaxed font-light">The link may be old, or a letter may be missing. Your ritual is still here.</p>
        <Link href="/en" className="btn-rect btn-sama mt-2">Back to Orarito</Link>
      </div>
    </section>
  );
}
