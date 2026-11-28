// Self-hosted fonts via next/font (brief §5: font subsetting). Files are downloaded at build
// time and served from our own domain; no request to Google from the visitor's browser.
import { Cormorant_Garamond, Source_Sans_3, Markazi_Text, IBM_Plex_Sans_Arabic, Mrs_Saint_Delafield } from "next/font/google";

export const serifEn = Cormorant_Garamond({
  subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"],
  display: "swap", variable: "--font-cormorant",
});
export const bodyEn = Source_Sans_3({
  subsets: ["latin"], weight: ["300", "400", "600"], display: "swap", variable: "--font-source-sans",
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
