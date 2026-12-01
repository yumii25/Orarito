import type { Metadata, Viewport } from "next";
import "../globals.css";
import { LOCALES, type Locale, ALLOW_INDEX, BRAND_NAME, SITE_URL } from "@/lib/config";
import { dir } from "@/lib/i18n";
import { fontVars } from "@/lib/fonts";
import { Header, BottomNav, Footer, LamaButton, ConsentBanner } from "@/components/Shell";
import { SiteMotionScript, SiteMotionOnNavigate } from "@/components/SiteMotion";
import { RegisterSW } from "@/components/RegisterSW";

// Phone top bar colour = cream (globals.css --color-cream), PWA 1 Dec 2026.
export const viewport: Viewport = { themeColor: "#FEFCF4" };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: BRAND_NAME, template: `%s · ${BRAND_NAME}` },
    description: locale === "ar"
      ? "اعرفي فمكِ كما تعرفين بشرتك: خطوة واحدة صحيحة الليلة، بشرح طبيبة أسنان، بلغتك."
      : "Orarito is the oral care guide for every chapter of a woman’s life: the daily ritual, the tools, the science of your mouth.",
    robots: ALLOW_INDEX ? undefined : { index: false, follow: false },
    // Approved logo set (Claude Design, 30 Nov): files in public/brand, favicon.ico in public/
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
        { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/brand/orarito-app-icon-apple-180.png", sizes: "180x180" }], // home-screen icon = her pick C (1 Dec)
    },
    // Installed app (PWA, her yes 1 Dec): name under the icon on iPhone, full-screen, cream status bar.
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, title: BRAND_NAME, statusBarStyle: "default" },
    openGraph: { title: BRAND_NAME, siteName: BRAND_NAME, type: "website", images: [{ url: "/brand/orarito-share-1200x630.jpg", width: 1200, height: 630, alt: "ORARITO · Oral care is the new skincare." }] },
    twitter: { card: "summary_large_image", title: BRAND_NAME, images: ["/brand/orarito-share-1200x630.jpg"] },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = (LOCALES.includes(l as Locale) ? l : "en") as Locale;
  return (
    <html lang={locale} dir={dir(locale)} className={fontVars}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 bg-white px-4 py-2 z-50">
          {locale === "en" ? "Skip to content" : "انتقلي إلى المحتوى"}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <SiteMotionScript />
        <SiteMotionOnNavigate />
        <Footer locale={locale} />
        <BottomNav locale={locale} />
        <LamaButton locale={locale} />
        <ConsentBanner locale={locale} />
        <RegisterSW />
      </body>
    </html>
  );
}
