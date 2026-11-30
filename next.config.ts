import type { NextConfig } from "next";

// Static export for the preview build (STATIC_EXPORT=1). On Vercel, the normal
// server build adds Prototype Mode basic-auth via middleware (see README).
const isStatic = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const } : {}),
  trailingSlash: true,
  // next/image: optimised (AVIF/WebP, responsive sizes) on Vercel; the static preview cannot optimise.
  images: { unoptimized: isStatic, formats: ["image/avif", "image/webp"] },
  // 1 Dec (links shared on Facebook/WhatsApp did not open well): the bare address www.orarito.app now sends
  // visitors straight to /en/ from the server (it was a blank page with a 0-second refresh and no share picture).
  ...(isStatic ? {} : { async redirects() { return [{ source: "/", destination: "/en/", permanent: false }]; } }),
};
export default nextConfig;
