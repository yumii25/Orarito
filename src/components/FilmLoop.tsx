"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The campaign film, shown the SAMA way (SAMA-motion-instructions §2/§7: silent autoplay, loops, no controls).
 * Plays only while it is on screen (saves data/battery), pauses when it leaves.
 * Reduced motion: never autoplays; the poster (first frame) stays.
 */
export function FilmLoop({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setReduced(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className="h-full w-full object-cover" src={src} poster={poster}
      muted loop playsInline preload={reduced ? "none" : "metadata"} aria-label={label} />
  );
}
