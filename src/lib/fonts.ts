// Self-hosted fonts via next/font (brief §5: font subsetting). Files are downloaded at build
// time and served from our own domain; no request to Google from the visitor's browser.
import localFont from "next/font/local";
import { Markazi_Text, IBM_Plex_Sans_Arabic, Mrs_Saint_Delafield } from "next/font/google";

// Cormorant Garamond self-hosted from src/fonts (28 Nov: Google now serves its italic files
// through extension-less URLs that next/font/google cannot parse, which broke the build).
export const serifEn = localFont({
  src: [
    { path: "../fonts/cormorant/cormorant-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/cormorant/cormorant-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../fonts/cormorant/cormorant-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cormorant/cormorant-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/cormorant/cormorant-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant/cormorant-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fonts/cormorant/cormorant-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/cormorant/cormorant-600-italic.woff2", weight: "600", style: "italic" },
  ],
  display: "swap", variable: "--font-cormorant", fallback: ["Georgia", "serif"],
});
// Source Sans 3 self-hosted too (28 Nov: Google's extension-less URLs broke the build again). One variable file, 300 to 600.
export const bodyEn = localFont({
  src: [{ path: "../fonts/source-sans/source-sans-var.woff2", weight: "300 600", style: "normal" }],
  display: "swap", variable: "--font-source-sans", fallback: ["Helvetica", "Arial", "sans-serif"],
});
// Arabic families: not preloaded (the English default page should not pay for them);
// the browser fetches them only when Arabic glyphs are rendered.
export const serifAr = Markazi_Text({
  subsets: ["arabic", "latin"], weight: ["400", "500", "600"], display: "swap", preload: false, variable: "--font-markazi",
});
export const bodyAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"], weight: ["300", "400", "500"], display: "swap", preload: false, variable: "--font-plex-ar",
});

// Founder signature (her pick 28 Nov, option A): "Yumna Aboughaly" in a thin pen-style script.
export const signature = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap", preload: false, variable: "--font-signature" });
export const fontVars = [serifEn.variable, bodyEn.variable, serifAr.variable, bodyAr.variable, signature.variable].join(" ");
