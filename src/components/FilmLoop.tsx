"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The campaign film, shown the SAMA way (SAMA-motion-instructions §2/§7: silent autoplay, loops, no controls).
 * Plays only while it is on screen (saves data/battery), pauses when it leaves.
 * Reduced motion: never autoplays; the poster (first frame) stays.
 */
export function FilmLoop({ src, poster, label, startDelay = 0 }: { src: string; poster: string; label: string; startDelay?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setReduced(true); return; }
    // first play waits for the frame to finish opening (motion plan §B6: play() at the end of the reveal)
    let first = true, t = 0;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(t);
      if (e.isIntersecting) { t = window.setTimeout(() => v.play().catch(() => {}), first ? startDelay : 0); first = false; } else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  return (
    <video ref={ref} className="h-full w-full object-cover" src={src} poster={poster}
      muted loop playsInline preload={reduced ? "none" : "metadata"} aria-label={label} />
  );
}
