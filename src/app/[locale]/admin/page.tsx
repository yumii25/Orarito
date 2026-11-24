import type { Locale } from "@/lib/config";
import { allImages } from "@/content/images";
import { steps } from "@/content/steps";
import { articles } from "@/content/articles";
import { pages } from "@/content/pages";
import { products } from "@/content/guide";

// Prototype admin view: launch checklist + image-source tracking (brief §7, §8).
// Full role-based CRUD (Supabase) is the next build phase: see README.
const hasPlaceholder = (o: unknown) => /\[(PLACEHOLDER|CITATION NEEDED|VERIFY|DENTIST|نص مؤقت|مصدر مطلوب|للتحقق|تكتبه)/.test(JSON.stringify(o));

export default async function Admin({ params }: { params: Promise<{ locale: Locale }> }) {
  await params;
  const temporary = allImages.filter((i) => i.source === "Temporary").length;
  const unchecked = allImages.filter((i) => !i.dentistChecked).length;
  const stale = products.flatMap((p) => p.offers).filter((o) => (Date.now() - new Date(o.verifiedAt).getTime()) / 86400000 > 60).length;
  const checks: [string, boolean, string][] = [
    ["No Temporary images", temporary === 0, `${temporary} of ${allImages.length} images are Temporary`],
    ["All teeth/gum images checked by the dentist", unchecked === 0, `${unchecked} unchecked`],
    ["No [PLACEHOLDER]/[CITATION NEEDED] in steps", !steps.some(hasPlaceholder), `${steps.filter(hasPlaceholder).length} steps flagged`],
    ["No [PLACEHOLDER]/[CITATION NEEDED] in articles", !articles.some(hasPlaceholder), `${articles.filter(hasPlaceholder).length} articles flagged`],
    ["Legal pages out of draft", !pages.some((p) => p.draft), `${pages.filter((p) => p.draft).length} drafts`],
    ["No stale availability (> 60 days)", stale === 0, `${stale} stale offers`],
    ["Products verified (no sample records)", !products.some((p) => p.sample), `${products.length} sample records`],
  ];
  const ready = checks.every(([, ok]) => ok);
  return (
    <div className="mx-auto max-w-3xl px-6 pt-10 grid gap-8" lang="en" dir="ltr">
      <h1 className="font-display text-[40px]">Launch checklist</h1>
      <p className={`panel p-5 ${ready ? "bg-palesage" : "bg-linen"}`}>{ready ? "Ready to switch off Prototype Mode." : "Going public is blocked until every item passes."}</p>
      <ul className="grid gap-2">{checks.map(([l, ok, d]) => <li key={l} className="flex gap-3 border-t hairline pt-2"><span aria-hidden>{ok ? "✓" : "✗"}</span><span>{l}<span className="block text-[13px] text-muted">{d}</span></span></li>)}</ul>
      <section className="grid gap-3">
        <h2 className="font-display text-[28px]">Image sources</h2>
        <table className="text-[13px] w-full"><thead><tr className="text-start"><th className="text-start p-2">File</th><th className="text-start p-2">Source</th><th className="text-start p-2">Note</th></tr></thead>
          <tbody>{allImages.map((i) => <tr key={i.src} className="border-t hairline"><td className="p-2">{i.src.replace("/img/", "")}</td><td className="p-2">{i.source}</td><td className="p-2 text-muted">{i.note}{i.dentistChecked ? "" : " · needs dentist check"}</td></tr>)}</tbody></table>
      </section>
    </div>
  );
}
