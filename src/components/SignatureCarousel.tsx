"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BASE } from "@/lib/base";

/**
 * "Our signature rituals" = SAMA's "Signature Services" carousel, copied exactly
 * (docs/research/sama/SAMA-motion-instructions.md §4 + SAMA's own 1440 screenshot):
 * - 4 cards visible on desktop, 1 on mobile; full-bleed row, 20 px gaps, square corners, tall photo cards (~345 x 605).
 * - Photo + dark overlay; title Cormorant 32 px w300 white; description Source Sans w300 white; outline rectangle button.
 * - Drifts left continuously, ~73 px/s, LINEAR (no easing); at the end it rewinds in ~5 s and starts again.
 * - Pauses on hover or touch. Dots under the carousel (one per scroll position).
 * - Reduced motion: no drift; she swipes / scrolls by hand.
 */
export type SigCard = { title: string; text: string; href: string; img: string; alt: string; pos?: string; lift?: number };

const SPEED = 73;       // px per second (measured on SAMA)
const REWIND_MS = 5000; // rewind duration (measured on SAMA)

export function SignatureCarousel({ cards, button }: { cards: SigCard[]; button: string }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, rewindFrom = -1, rewindStart = 0, pos = el.scrollLeft;

    const cardStep = () => {
      const first = el.querySelector<HTMLElement>("[data-card]");
      return first ? first.offsetWidth + 20 : 1;
    };
    const measure = () => {
      const visible = Math.max(1, Math.round(el.clientWidth / cardStep()));
      setPages(Math.max(1, cards.length - visible + 1));
    };
    const onScroll = () => setActive(Math.round(el.scrollLeft / cardStep()));

    const tick = (t: number) => {
      if (!last) last = t;
      const dt = (t - last) / 1000; last = t;
      const max = el.scrollWidth - el.clientWidth;
      if (!paused.current && max > 0) {
        if (rewindFrom >= 0) {
          const k = Math.min(1, (t - rewindStart) / REWIND_MS);
          pos = rewindFrom * (1 - k);
          if (k >= 1) rewindFrom = -1;
        } else {
          pos = Math.min(max, pos + SPEED * dt);
          if (pos >= max - 0.5) { rewindFrom = pos; rewindStart = t; }
        }
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft; // she moved it by hand: continue from there
      }
      raf = requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener("resize", measure);
    el.addEventListener("scroll", onScroll, { passive: true });
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", measure); el.removeEventListener("scroll", onScroll); };
  }, [cards.length]);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };
  const goTo = (i: number) => {
    const el = track.current; if (!el) return;
    const first = el.querySelector<HTMLElement>("[data-card]");
    el.scrollTo({ left: i * ((first?.offsetWidth ?? 0) + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        className="sig-track"
        onMouseEnter={pause} onMouseLeave={resume}
        onTouchStart={pause} onTouchEnd={() => setTimeout(resume, 1500)}
        onFocus={pause} onBlur={resume}
      >
        {cards.map((c) => (
          <article key={c.title} data-card className="sig-card">
            <Image src={BASE + c.img} alt={c.alt} fill loading="eager" sizes="(min-width: 768px) 25vw, 85vw" className="object-cover" style={{ objectPosition: c.pos ?? "50% 50%", transform: c.lift ? `scale(${c.lift})` : undefined, transformOrigin: "50% 100%" }} />
            {/* Her fix 28 Nov: the text must not cover faces. Text sits in the lower part; a soft gradient darkens only there, the face above stays bright. */}
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(42,35,27,.06) 0%, rgba(42,35,27,.12) 38%, rgba(42,35,27,.62) 62%, rgba(42,35,27,.78) 100%)" }} />
            <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-6 pb-10 md:pb-12 gap-3 text-cream">
              <h3 className="font-display text-[28px] md:text-[32px] leading-[1.1]">{c.title}</h3>
              <p className="text-[17px] md:text-[18px] leading-[1.45] font-light">{c.text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i} className="font-display text-[1.15em]" style={{ color: "#E2B48C" }}>{part}</em> : part))}</p>
              <Link href={c.href} className="sig-btn mt-2">{button}</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="flex justify-center gap-2.5 mt-3" role="group" aria-label="Carousel position">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Go to card ${i + 1}`} aria-current={i === Math.min(active, pages - 1) ? "true" : undefined}
            className={`w-2.5 h-2.5 rounded-full ${i === Math.min(active, pages - 1) ? "bg-ink" : "bg-khaki"}`} />
        ))}
      </div>
    </div>
  );
}
