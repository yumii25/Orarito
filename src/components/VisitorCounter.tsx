"use client";
// Visitor counter = Vercel Web Analytics (no cookies). Her decision 1 Dec (later): count EVERY visitor,
// without waiting for "Accept" (replaces her earlier "keep it" = Accept only). She reads it in Vercel -> orarito -> Analytics.
// The cookie banner still controls the detailed step events in src/lib/track.ts.
import { Analytics } from "@vercel/analytics/next";

export function VisitorCounter() {
  return <Analytics />;
}
