"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BASE } from "@/lib/base";

/**
 * Hero background (SAMA §2 + §7): a still photo; optional silent looping video on desktop.
 * 28 Nov (later, her order "a hero closer to the reference"): desktop hero = silent montage cut from the campaign film (hero-montage.mp4, 5 hard cuts of 2.4 s, 12 s loop); phones keep the still, like SAMA.
 * The still is always rendered underneath (it is the LCP image and the mobile image).
 * The video is only mounted on >= 768 px and when the visitor has not asked for reduced motion.
 * Overlay: warm brown rgb(42,35,27) at 40% (SAMA hero value), plus a stronger centre scrim
 * so cream text passes WCAG AA on our bright room (checked in the screenshots).
 */
export function HeroMedia({ src, alt, video }: { src: string; alt: string; video?: string }) {
  const [useVideo, setUseVideo] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setUseVideo(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return (
    <>
      <Image src={BASE + src} alt={alt} fill priority sizes="(max-width: 767px) 230vw, 100vw" className="object-cover object-[50%_30%] md:object-[50%_0%]" />
      {video && useVideo && (
        <video
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-[50%_30%] md:object-[50%_0%] ${playing ? "opacity-100" : "opacity-0"}`}
          src={BASE + video}
          poster={BASE + src}
          autoPlay muted loop playsInline preload="auto"
          onPlaying={() => setPlaying(true)}
        />
      )}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "rgba(42,35,27,.40)" }} />
      <div aria-hidden="true" className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(to bottom, rgba(42,35,27,.55), rgba(42,35,27,0) 24%)" }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 85% 62% at 50% 64%, rgba(42,35,27,.52), rgba(42,35,27,.18) 80%, rgba(42,35,27,0) 100%)" }} />
    </>
  );
}
