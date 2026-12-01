import type { MetadataRoute } from "next";

// Install Orarito as an app (PWA), her yes 1 Dec 2026. Served at /manifest.webmanifest.
// App icon = her pick C (1 Dec): the approved main logo (ORARITO + ORAL SKINCARE · LONGEVITY) on cream.
// The browser-tab icon stays the approved O. The "maskable" pair = same icon with more margin (Android round crop). Colours = cream from globals.css.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/en/",
    name: "Orarito",
    short_name: "Orarito", // her pick 1 Dec (option 1): name under the icon in small letters, as before
    description: "Orarito is the oral care guide for every chapter of a woman’s life.",
    start_url: "/en/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FEFCF4",
    theme_color: "#FEFCF4",
    lang: "en",
    dir: "ltr",
    icons: [
      { src: "/brand/orarito-app-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/orarito-app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/orarito-app-icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/brand/orarito-app-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
