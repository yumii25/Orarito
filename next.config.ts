import type { NextConfig } from "next";

// Static export for the preview build (STATIC_EXPORT=1). On Vercel, the normal
// server build adds Prototype Mode basic-auth via middleware (see README).
const isStatic = process.env.STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
