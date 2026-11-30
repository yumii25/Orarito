import type { Metadata } from "next";
import "../globals.css";
import { LOCALES, type Locale, PROTOTYPE_MODE, BRAND_NAME, SITE_URL } from "@/lib/config";
import { dir } from "@/lib/i18n";
import { fontVars } from "@/lib/fonts";
import { Header, BottomNav, Footer, LamaButton, ConsentBanner } from "@/components/Shell";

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
      : "Understand your mouth the way you understand your skin: one correct step tonight, explained by a dentist, in your language.",
    robots: PROTOTYPE_MODE ? { index: false, follow: false } : undefined,
    // Approved logo set (Claude Design, 30 Nov): files in public/brand, favicon.ico in public/
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
        { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
    },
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
        <Footer locale={locale} />
        <BottomNav locale={locale} />
        <LamaButton locale={locale} />
        <ConsentBanner locale={locale} />
      </body>
    </html>
  );
}
