import fs from "node:fs";
import path from "node:path";
import { LOCALES, type Locale } from "@/lib/config";
import "../../../pvd.css";

// Privacy policy = HER DESIGN (30 Nov, docs/proposals/privacy-page-design-30nov.html), built exactly; only change:
// the duplicated second opening (old "We are women first" draft she rejected) removed, its bridge line kept.
// Markup: src/content/privacy-design.html · styles: src/app/pvd.css (scoped under .pvd). English only (Arabic hidden).
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  await params;
  const html = fs.readFileSync(path.join(process.cwd(), "src/content/privacy-design.html"), "utf8");
  return <div className="pvd" lang="en" dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />;
}
