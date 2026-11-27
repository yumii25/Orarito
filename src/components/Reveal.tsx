"use client";
import { useEffect, useRef, useState } from "react";

/**
 * SAMA text reveal (docs/research/sama/SAMA-motion-instructions.md §3, measured):
 * fadeInUp, opacity 0 -> 1, rises 68 px, 1.25 s ease, plays ONCE when the element
 * enters the screen. Stagger: items wait `delay` ms (items 150 ms apart, headings 500 ms).
 * Nothing bounces, zooms or slides from the side. Reduced motion: shown at once.
 */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`fx ${on ? "fx-in" : ""} ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
