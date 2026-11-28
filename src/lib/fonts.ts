// Self-hosted fonts via next/font (brief §5: font subsetting). Files are downloaded at build
// time and served from our own domain; no request to Google from the visitor's browser.
import localFont from "next/font/local";

// Cormorant Garamond self-hosted from src/fonts (28 Nov: Google now serves its italic files
// through extension-less URLs that next/font/google cannot parse, which broke the build).
export const serifEn = localFont({
  // One VARIABLE file per style (wght 300–700). Declared as a weight RANGE: declaring fixed weights made every
  // weight render as the file's default instance (Light), which thinned the wordmark and headings (fixed 28 Nov).
  src: [
    { path: "../fonts/cormorant/cormorant-400-normal.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/cormorant/cormorant-400-italic.woff2", weight: "300 700", style: "italic" },
  ],
  display: "swap", variable: "--font-cormorant", fallback: ["Georgia", "serif"],
});
// Source Sans 3 self-hosted too (28 Nov: Google's extension-less URLs broke the build again). One variable file, 300 to 600.
export const bodyEn = localFont({
  src: [{ path: "../fonts/source-sans/source-sans-var.woff2", weight: "200 900", style: "normal" }],
  display: "swap", variable: "--font-source-sans", fallback: ["Helvetica", "Arial", "sans-serif"],
});
// Arabic families: not preloaded (the English default page should not pay for them);
// the browser fetches them only when Arabic glyphs are rendered.
// All fonts self-hosted (28 Nov): Google's font service now returns URLs next/font/google cannot parse, which broke builds.
// Arabic families are full TTF files (Arabic + Latin glyphs), not preloaded on the English pages.
export const serifAr = localFont({
  src: [
    { path: "../fonts/markazi/markazi-400.ttf", weight: "400", style: "normal" },
    { path: "../fonts/markazi/markazi-500.ttf", weight: "500", style: "normal" },
    { path: "../fonts/markazi/markazi-600.ttf", weight: "600", style: "normal" },
  ],
  display: "swap", preload: false, variable: "--font-markazi", fallback: ["serif"],
});
export const bodyAr = localFont({
  src: [
    { path: "../fonts/plex-ar/plex-ar-300.ttf", weight: "300", style: "normal" },
    { path: "../fonts/plex-ar/plex-ar-400.ttf", weight: "400", style: "normal" },
    { path: "../fonts/plex-ar/plex-ar-500.ttf", weight: "500", style: "normal" },
  ],
  display: "swap", preload: false, variable: "--font-plex-ar", fallback: ["sans-serif"],
});

// Founder signature (her pick 28 Nov, option A): "Yumna Aboughaly" in a thin pen-style script.
export const signature = localFont({ src: "../fonts/signature/signature-400.ttf", weight: "400", display: "swap", preload: false, variable: "--font-signature" });
export const fontVars = [serifEn.variable, bodyEn.variable, serifAr.variable, bodyAr.variable, signature.variable].join(" ");
