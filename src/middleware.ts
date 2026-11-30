import { NextResponse, type NextRequest } from "next/server";
import { COMING_SOON } from "@/lib/coming-soon";
import { ARABIC_LIVE } from "@/lib/config";

// Prototype Mode (brief §8): password-protected, noindex. Only active in the server build (Vercel).
// Set PROTOTYPE_PASSWORD in Vercel env. Turn off with NEXT_PUBLIC_PROTOTYPE_MODE=off once the launch checklist passes.
// Pages with unfinished content open the clean "Coming soon" page (her decision 30 Nov; list in src/lib/coming-soon.ts).
function pass_(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/$/, "");
  // Arabic hidden until ready (her decision 30 Nov): /ar/... → same page in English.
  if (!ARABIC_LIVE && (path === "/ar" || path.startsWith("/ar/"))) {
    const u = req.nextUrl.clone(); u.pathname = req.nextUrl.pathname.replace(/^\/ar/, "/en"); return NextResponse.redirect(u, 307);
  }
  if (COMING_SOON.has(path)) {
    const loc = path.startsWith("/ar") ? "ar" : "en";
    return NextResponse.rewrite(new URL(`/${loc}/coming-soon`, req.url));
  }
  return NextResponse.next();
}

// 30 Nov 2026 (her order): password REMOVED so friends can open the link. Still noindex (hidden from Google).
// To bring the password back: restore the Basic Auth check from the previous commit.
export function middleware(req: NextRequest) {
  const res = pass_(req);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|img/|textures/).*)"] };
