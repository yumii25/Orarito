import { NextResponse, type NextRequest } from "next/server";

// Prototype Mode (brief §8): password-protected, noindex. Only active in the server build (Vercel).
// Set PROTOTYPE_PASSWORD in Vercel env. Turn off with NEXT_PUBLIC_PROTOTYPE_MODE=off once the launch checklist passes.
export function middleware(req: NextRequest) {
  const on = process.env.NEXT_PUBLIC_PROTOTYPE_MODE !== "off";
  const pass = process.env.PROTOTYPE_PASSWORD;
  if (!on || !pass) return NextResponse.next();
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const [, pw] = atob(auth.slice(6)).split(":");
    if (pw === pass) {
      const res = NextResponse.next();
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      return res;
    }
  }
  return new NextResponse("Orarito prototype", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Orarito"' } });
}

export const config = { matcher: ["/((?!_next/static|_next/image|img/|textures/).*)"] };
