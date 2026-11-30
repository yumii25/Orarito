"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/config";
import { BRAND_NAME, GUIDE_NAME, PROTOTYPE_MODE, SITE_URL, ARABIC_LIVE } from "@/lib/config";
import { ui, t, other } from "@/lib/i18n";
import { track, hasConsent, setConsent } from "@/lib/track";

// Tab icons approved by the founder 27 Nov (shapes from our hero room): arch · toothbrush + drop · storefront · flask with olive leaf.
const icons = {
  home: <><path d="M4 20.5h16" /><path d="M6.5 20.5V11a5.5 5.5 0 0 1 11 0v9.5" /><path d="M9.5 20.5v-8a2.5 2.5 0 0 1 5 0v8" /></>,
  routine: <><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></>,
  shelf: <path d="M4 7h16M4 17h16M7 7v10M17 7v10" />,
  guide: <><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></>,
  health: <><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></>,
};

export function Header({ locale }: { locale: Locale }) {
  const path = usePathname() || `/${locale}`;
  const swapped = path.replace(/^\/(en|ar)/, `/${other(locale)}`);
  const [open, setOpen] = useState(false);
  // Her decision 27 Nov: the header is CREAM with the paper wallpaper texture (B) on every page, never transparent (keeps the carved ORARITO in the hero free).
  const links: [string, { en: string; ar: string }][] = [
    ["ritual", { en: "21-day ritual", ar: "روتين الـ٢١ يومًا" }],
    ["shelf", { en: "My tools", ar: "My tools" }],
    ["show-me-how", { en: "Show me how", ar: "ورّيني الطريقة" }],
    ["braces", { en: "Braces & aligners", ar: "التقويم والشفافات" }],
    ["p/about", { en: "About us", ar: "من نحن" }],
    ["p/how-we-compare", { en: "How we compare", ar: "كيف نقارن" }],
  ];
  // Per-page canonical + hreflang (React 19 hoists these <link>s into <head>).
  const enPath = path.replace(/^\/(en|ar)/, "/en"), arPath = path.replace(/^\/(en|ar)/, "/ar");
  const abs = (p: string) => SITE_URL + (p.endsWith("/") ? p : p + "/");
  return (
    <header className="sticky top-0 z-30 header-tex border-b hairline">
      <link rel="canonical" href={abs(path)} />
      <link rel="alternate" hrefLang="en" href={abs(enPath)} />
      {ARABIC_LIVE && <link rel="alternate" hrefLang="ar" href={abs(arPath)} />}
      <link rel="alternate" hrefLang="x-default" href={abs(enPath)} />
      {PROTOTYPE_MODE && (
        <p className="bg-olive text-cream text-center text-xs py-1">{t(ui.prototype, locale)}</p>
      )}
      <div className="mx-auto max-w-5xl flex items-center justify-between px-5 h-16">
        {/* Approved logo (Claude Design, her pick 30 Nov: ORARITO in capitals + ORAL SKINCARE · LONGEVITY; name alone on phones). Latin letters on both sites. */}
        <Link href={`/${locale}`} aria-label={BRAND_NAME} lang="en" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/orarito-logo-main-mocha.svg" alt={BRAND_NAME} width={120} height={36} className="hidden md:block h-[26px] w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/orarito-logo-short-mocha.svg" alt={BRAND_NAME} width={105} height={22} className="md:hidden h-[17px] w-auto" />
        </Link>
        <nav className="hidden md:flex gap-6 text-[15px]" aria-label={t(ui.nav.main, locale)}>
          {(["home", "routine", "guide", "health"] as const).map((k) => (
            <Link key={k} href={k === "home" ? `/${locale}` : `/${locale}/${k === "routine" ? "rituals" : k}`} className="hover:text-olive">{t(ui.nav[k], locale)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {ARABIC_LIVE && <Link href={swapped} hrefLang={other(locale)} lang={other(locale)} className="px-3 min-h-11 inline-flex items-center text-[15px] hover:text-olive">
            {t(ui.switchTo, locale)}
          </Link>}
          <button aria-label={t(ui.nav.menu, locale)} aria-expanded={open} onClick={() => setOpen(!open)} className="w-11 h-11 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto max-w-5xl px-5 pb-4 flex flex-col" aria-label={t(ui.nav.menu, locale)}>
          {links.map(([href, label]) => (
            <Link key={href} href={`/${locale}/${href}`} onClick={() => setOpen(false)} className="py-3 border-t hairline">{t(label, locale)}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function BottomNav({ locale }: { locale: Locale }) {
  const path = usePathname() || "";
  const items = [["home", ""], ["routine", "rituals"], ["guide", "guide"], ["health", "health"]] as const;
  return (
    <nav aria-label={t(ui.nav.main, locale)} className="md:hidden fixed bottom-0 inset-x-0 z-30 grid grid-cols-4 tex-cream border-t hairline pt-2 pb-[max(14px,env(safe-area-inset-bottom))]">
      {items.map(([k, seg]) => {
        const href = `/${locale}${seg ? "/" + seg : ""}`;
        const active = seg ? path.startsWith(href) : path === href || path === href + "/";
        return (
          <Link key={k} href={href} aria-current={active ? "page" : undefined} className={`flex flex-col items-center gap-1 min-h-12 justify-center text-[11px] ${active ? "text-ink" : "text-muted"}`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[k]}</svg>
            {t(ui.nav[k], locale)}
          </Link>
        );
      })}
    </nav>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const legal: [string, { en: string; ar: string }][] = [
    ["about", { en: "About us", ar: "من نحن" }], ["how-we-compare", { en: "How we compare", ar: "كيف نقارن" }],
    ["privacy", { en: "Privacy", ar: "الخصوصية" }], ["terms", { en: "Terms", ar: "الشروط" }],
    ["affiliate-disclosure", { en: "Commission disclosure", ar: "الإفصاح عن العمولات" }],
    ["medical-disclaimer", { en: "Medical disclaimer", ar: "إخلاء المسؤولية الطبية" }],
    ["cookies", { en: "Cookies", ar: "ملفات الارتباط" }], ["contact", { en: "Contact", ar: "تواصلي معنا" }],
  ];
  return (
    <footer className="bg-linen mt-16 pb-28 md:pb-10">
      <div className="mx-auto max-w-5xl px-6 py-10 grid gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/orarito-logo-main-mocha.svg" alt={BRAND_NAME} width={190} height={57} lang="en" className="h-10 w-auto" />
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {legal.map(([s, l]) => <li key={s}><Link className="underline-offset-4 hover:underline" href={`/${locale}/p/${s}`}>{t(l, locale)}</Link></li>)}
        </ul>
        <p className="text-sm text-muted">{t(ui.footerDisclaimer, locale)}</p>
        <Link href={`/${locale}/admin`} className="text-xs text-muted underline">{locale === "en" ? "Prototype admin & launch checklist" : "لوحة النسخة التجريبية وقائمة الإطلاق"}</Link>
      </div>
    </footer>
  );
}

// Lama · لمى — icon only in the MVP: no AI, a "coming soon" sheet + notify-me (brief §3.1c).
export function LamaButton({ locale }: { locale: Locale }) {
  const path = usePathname() || "";
  const [open, setOpen] = useState(false);
  const name = GUIDE_NAME[locale];
  // Her order 28 Nov: Ask LAMA shows ONLY on the first slide (the home hero). Hidden on every other page and once you scroll past the hero.
  const isHome = /^\/(en|ar)\/?$/.test(path);
  const [inHero, setInHero] = useState(true);
  useEffect(() => {
    if (!isHome) return;
    const f = () => {
      const hero = document.querySelector("section[aria-labelledby='hero-h']") as HTMLElement | null;
      const end = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight;
      setInHero(window.scrollY + window.innerHeight * 0.5 < end);
    };
    f(); window.addEventListener("scroll", f, { passive: true }); window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, [isHome]);
  if (!isHome || (!inHero && !open)) return null;
  return (
    <>
      <button
        onClick={() => { setOpen(true); track("lama_icon_tapped"); }}
        className="fixed z-40 end-3 bottom-20 md:bottom-5 flex items-center gap-1.5 rounded-full bg-olive text-cream ps-2 pe-3 min-h-9 shadow-md"
      >
        <span aria-hidden="true" className="w-6 h-6 rounded-full bg-cream/15 flex items-center justify-center font-ar-display text-[13px]">ل</span>
        <span className="text-[12px] flex items-baseline gap-1.5">{locale === "en" ? <>Ask <span className="lama-mark">{name}</span></> : `اسألي ${name}`}</span>
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-labelledby="lama-title" className="fixed inset-0 z-50 bg-ink/40 flex items-end md:items-center justify-center" onClick={() => setOpen(false)}>
          <div className="bg-cream w-full md:max-w-md panel rounded-b-none md:rounded-b-[28px] p-7 grid gap-4" onClick={(e) => e.stopPropagation()}>
            <h2 id="lama-title" className="font-display text-3xl">{locale === "en" ? <><span className="lama-mark">{name}</span> is coming soon</> : `${name} قريبًا`}</h2>
            <p className="text-muted leading-relaxed">{locale === "en" ? "Your guide for the questions you always ask about your mouth." : "دليلكِ للأسئلة التي تسألينها دائمًا عن فمك."}</p>
            {/* Notify-me email box removed 30 Nov: it said "we'll let you know" but saved nothing (her: LAMA stays coming soon). */}
            <button onClick={() => setOpen(false)} className="text-sm underline justify-self-start">{locale === "en" ? "Close" : "إغلاق"}</button>
          </div>
        </div>
      )}
    </>
  );
}

export function ConsentBanner({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(localStorage.getItem("orarito_consent") === null); } catch {} }, []);
  if (!show || hasConsent()) return null;
  const choose = (v: boolean) => { setConsent(v); setShow(false); };
  return (
    <div role="region" aria-label="Cookies" className="fixed z-50 inset-x-3 bottom-24 md:bottom-6 md:start-auto md:end-6 md:max-w-sm tex-cream panel p-5 shadow-xl grid gap-3 text-sm">
      <p>{locale === "en" ? "We use privacy-friendly analytics only if you agree. It helps us learn which steps help." : "نستخدم تحليلات تحترم خصوصيتك فقط إذا وافقتِ، لنعرف أي الخطوات تفيد."}</p>
      <div className="flex gap-2">
        <button className="btn-secondary !min-h-11 flex-1" onClick={() => choose(false)}>{locale === "en" ? "Essential only" : "الضروري فقط"}</button>
        <button className="btn-primary !min-h-11 flex-1" onClick={() => choose(true)}>{locale === "en" ? "Accept" : "موافقة"}</button>
      </div>
    </div>
  );
}
