"use client";
// Visitor counter (her order 1 Dec: "of course we measure visits"; "keep it" = only after Accept, as the cookie banner says).
// Vercel Web Analytics: no cookies; she turns it on in Vercel -> project -> Analytics -> Enable, and reads the numbers there.
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { hasConsent } from "@/lib/track";

export function VisitorCounter() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const check = () => setOn(hasConsent());
    check();
    window.addEventListener("orarito-consent", check);
    return () => window.removeEventListener("orarito-consent", check);
  }, []);
  return on ? <Analytics /> : null;
}
