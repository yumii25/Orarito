import { notFound } from "next/navigation";

// Any unknown address under /en/… shows the Orarito "page not found" ([locale]/not-found.tsx).
export default function CatchAll() {
  notFound();
}
