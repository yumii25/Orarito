import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/config";
import type { L } from "@/lib/i18n";
import { t, ui } from "@/lib/i18n";
import type { Img } from "@/content/images";
import type { Evidence } from "@/content/articles";
import { evidenceLabel } from "@/content/articles";
import { BASE } from "@/lib/base";

export function Photo({ image, locale, className = "", priority = false, sizes = "(min-width: 768px) 50vw, 100vw", pos }: { image: Img; locale: Locale; className?: string; priority?: boolean; sizes?: string; pos?: string }) {
  // next/image (brief §5): responsive sizes + AVIF/WebP on Vercel. The parent sets the box; the image fills it.
  return (
    <span className="relative block w-full h-full">
      <Image src={BASE + image.src} alt={t(image.alt, locale)} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} style={pos ? { objectPosition: pos } : undefined} />
    </span>
  );
}

export function Slot({ caption, locale, className = "" }: { caption: L; locale: Locale; className?: string }) {
  return <div className={`img-slot ${className}`}><span>{t(caption, locale)}</span></div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[13px] text-olive tracking-wide">{children}</p>;
}

export function H1({ children }: { children: React.ReactNode }) {
  return <h1 className="font-display text-[38px] md:text-[52px] leading-[1.15]">{children}</h1>;
}
export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="font-display text-[28px] md:text-[34px] leading-tight">{children}</h2>;
}

export function Byline({ locale, minutes }: { locale: Locale; minutes?: number }) {
  return <p className="text-[13px] text-muted">{t(ui.reviewedBy, locale)}{minutes ? ` · ${minutes} ${locale === "en" ? "min" : "د"}` : ""}</p>;
}

const levels: Evidence[] = ["studied", "moderate", "established"];
export function EvidenceMeter({ level, locale, dark = false }: { level: Evidence; locale: Locale; dark?: boolean }) {
  const n = levels.indexOf(level) + 1;
  return (
    <span className={`inline-flex items-center gap-2 text-[12px] ${dark ? "text-on-olive-muted" : "text-olive"}`}>
      <span aria-hidden="true" className="flex gap-[3px]">
        {[1, 2, 3].map((i) => <span key={i} className={`w-4 h-1.5 rounded-full ${i <= n ? (dark ? "bg-cream" : "bg-olive") : (dark ? "bg-olive-dark" : "bg-khaki")}`} />)}
      </span>
      {locale === "en" ? "Evidence: " : "الدليل: "}{t(evidenceLabel[level], locale)}
    </span>
  );
}

export function Arrow({ locale }: { locale: Locale }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={locale === "ar" ? "" : "rotate-180"}><path d="M15 6l-6 6 6 6" /></svg>;
}

export function Card({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={`block bg-linen panel overflow-hidden hover:bg-palesage transition-colors ${className}`}>{children}</Link>;
}

export function Sample({ locale }: { locale: Locale }) {
  return <span className="inline-block text-[11px] px-2 py-1 rounded-full bg-palesage text-olive-dark">{t(ui.sample, locale)}</span>;
}

export function Num({ n }: { n: number }) {
  return <span className="font-numeral text-2xl text-olive w-7 shrink-0 leading-none pt-1">{n}</span>;
}
