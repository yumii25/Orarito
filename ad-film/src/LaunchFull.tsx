// ORARITO LAUNCH AD · full film, 1080x1920, 60 fps, 15.06 s.
// Her order (2 Dec): EXACTLY like the ViralGrow reference in everything: motion, transitions, phone movement and SPEED.
// Every time below is the reference's own second (docs/references/launch-ad/, measured frame by frame + HyperFrames).
// Vertical frame: the reference's left-hand words go ABOVE, its right-hand visual goes BELOW (her prompt).
// Content: Orarito only (her decisions in docs/05-content/reel-app-motion-1dec.md).
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, Easing, staticFile, useCurrentFrame, delayRender, continueRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { O_PATH } from "./oPath";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });

export const LF_FPS = 60;
export const lfFrames = Math.round(15.06 * LF_FPS);
const W = 1080, H = 1920;
const CREAM = "#FEFCF4", INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", KHAKI = "#D2CEAB", OLIVE = "#606A4D", ROSE = "#AF837A";
const t = (s: number) => s * LF_FPS;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const easeIn = Easing.in(Easing.cubic);
const ip = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [t(a), t(b)], [from, to], { ...C, easing: e });
const pop = (f: number, at: number) => interpolate(f, [t(at), t(at + 0.1), t(at + 0.18)], [0, 1.12, 1], C);
const fill: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
const img = (n: string) => staticFile(`launch/${n}`);

// directional blur (the reference's motion blur)
const Blur: React.FC<{ id: string; x: number; y?: number }> = ({ id, x, y = 0 }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={`${Math.max(0, x)} ${Math.max(0, y)}`} /></filter>
  </svg>
);
const flt = (id: string, v: number) => (v > 0.3 ? `url(#${id})` : undefined);
// text that enters blur → sharp with a small rise (reference), grey → ink
const BlurIn: React.FC<{ f: number; at: number; style?: React.CSSProperties; children: React.ReactNode; grey?: boolean }> = ({ f, at, style, children, grey = true }) => {
  const p = ip(f, at, at + 0.22);
  const ink = ip(f, at + 0.1, at + 0.3);
  return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 14}px)`, color: grey ? (ink >= 1 ? INK : `rgba(42,35,27,${0.35 + 0.65 * ink})`) : style?.color }}>{children}</div>;
};

const Phone: React.FC<{ w: number; children: React.ReactNode; style?: React.CSSProperties; frame?: number }> = ({ w, children, style, frame = 1 }) => {
  const h = w * 2.08;
  return (
    <div style={{ width: w, height: h, borderRadius: w * 0.16, background: frame > 0 ? "#1d1a17" : "transparent", padding: w * 0.028 * frame, boxShadow: "0 30px 60px rgba(42,35,27,.28)", ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: w * 0.135, overflow: "hidden", position: "relative" }}>
        {children}
        {frame > 0.5 && <div style={{ position: "absolute", top: w * 0.05, left: "50%", transform: "translateX(-50%)", width: w * 0.28, height: w * 0.08, borderRadius: 20, background: "#1d1a17" }} />}
      </div>
    </div>
  );
};

/* ───────────── SCENE 1 · 0.00–3.50 ───────────── */
const FACES = [
  { src: "teen-braces-01.jpg", pos: "50% 26%", zoom: 1.6 },
  { src: "hijabi-closeup-01.jpg", pos: "61% 30%", zoom: 2.2 },
  { src: "keep-teeth-70s-01.jpg", pos: "54% 22%", zoom: 1.9 },
  { src: "longevity-60s-01.jpg", pos: "54% 24%", zoom: 1.8 },
];
const PILL_W = 232, PILL_H = 84, FACE = 68;
const ROLL = ["skin.", "hair.", "nails.", "mouth."];
const ROLLS = [1.85, 2.05, 2.35];

const Pill: React.FC<{ f: number }> = ({ f }) => {
  const dotR = interpolate(f, [0, t(0.1), t(0.2), t(0.3), t(0.42)], [1, 9, 11, 9, 7], C);
  const halo = interpolate(f, [t(0.12), t(0.22), t(0.34), t(0.42)], [0, 22, 30, 0], C);
  const haloOp = interpolate(f, [t(0.12), t(0.22), t(0.34), t(0.42)], [0, 0.35, 0.18, 0], C);
  const st = ip(f, 0.45, 0.58);
  const white = ip(f, 0.52, 0.6, 0, 1, Easing.linear);
  const order = f >= t(2.8) ? [3, 0, 1, 2] : [0, 1, 2, 3];
  if (st <= 0) {
    const R = dotR + halo;
    return (
      <div style={{ position: "absolute", left: -dotR, top: -dotR }}>
        <div style={{ position: "absolute", left: dotR - R, top: dotR - R, width: R * 2, height: R * 2, borderRadius: "50%", background: MOCHA, opacity: haloOp }} />
        <div style={{ position: "relative", width: dotR * 2, height: dotR * 2, borderRadius: "50%", background: MOCHA }} />
      </div>
    );
  }
  const w = interpolate(st, [0, 1], [dotR * 2, PILL_W]);
  const h = interpolate(st, [0, 1], [dotR * 2, PILL_H]);
  const mix = (a: number, b: number) => Math.round(a + (b - a) * white);
  return (
    <div style={{ position: "absolute", left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: h / 2, background: `rgb(${mix(210, 254)},${mix(206, 252)},${mix(171, 244)})`, boxShadow: white > 0.5 ? "0 10px 30px rgba(42,35,27,.12)" : "none", filter: `blur(${(1 - white) * 6}px)`, overflow: "hidden" }}>
      {white >= 1 && [0, 1, 2, 3].map((i) => {
        const p = pop(f, [0.66, 0.74, 0.82, 0.9][i]);
        const fc = FACES[order[i]];
        return (
          <div key={i} style={{ position: "absolute", left: 8 + i * 46, top: (PILL_H - FACE) / 2, width: FACE, height: FACE, borderRadius: "50%", overflow: "hidden", border: `3px solid ${CREAM}`, transform: `scale(${p})`, zIndex: 10 - i, background: "#ddd" }}>
            <Img src={img(fc.src)} style={{ ...fill, objectPosition: fc.pos, transform: `scale(${fc.zoom})`, transformOrigin: fc.pos }} />
          </div>
        );
      })}
    </div>
  );
};

const Scene1: React.FC<{ f: number }> = ({ f }) => {
  // measure where the pill sits inside the sentence (so the camera can start on it)
  const pillRef = useRef<HTMLDivElement>(null);
  const [pc, setPc] = useState<{ x: number; y: number } | null>(null);
  const [handle] = useState(() => delayRender("measure pill"));
  useLayoutEffect(() => {
    if (pillRef.current && !pc) {
      const el = pillRef.current;
      let x = el.offsetLeft + el.offsetWidth / 2, y = el.offsetTop + el.offsetHeight / 2;
      let p = el.offsetParent as HTMLElement | null;
      while (p && p.dataset.root !== "1") { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent as HTMLElement | null; }
      setPc({ x, y });
      continueRender(handle);
    }
  }, [pc, handle]);
  const zo = ip(f, 1.0, 1.35);
  const push = ip(f, 3.2, 3.5, 0, 1, easeIn);
  const s = interpolate(zo, [0, 1], [2.05, 1]) * (1 + push * 0.45);
  const P = pc ?? { x: W / 2, y: 860 };
  const fx = interpolate(zo, [0, 1], [P.x, W / 2]);
  const fy = interpolate(zo, [0, 1], [P.y, 900]);
  const camX = W / 2 - fx * s;
  const camY = 900 - fy * s + interpolate(zo, [0, 1], [H / 2 - 900, 0]);
  const whip = ip(f, 1.0, 1.18, 1, 0);
  const wordsBlur = whip * 40;
  const rise = ip(f, 1.35, 1.6);
  let qi = 0; ROLLS.forEach((r) => { if (f >= t(r)) qi++; });
  const last = qi > 0 ? ROLLS[qi - 1] : -1;
  const rollP = last < 0 ? 1 : ip(f, last, last + 0.12);
  const settled = ip(f, 2.45, 2.55, 0, 1, Easing.linear);
  const T: React.CSSProperties = { fontFamily: "Cormorant", fontSize: 88, color: INK, lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill data-root="1" style={{ transformOrigin: "0 0", transform: `translate(${camX}px, ${camY}px) scale(${s})`, filter: flt("s1push", push * 26), opacity: interpolate(push, [0.4, 1], [1, 0], C) }}>
      <Blur id="s1words" x={wordsBlur} />
      <div style={{ position: "absolute", left: 0, top: 860 - 44, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 420}px)`, filter: flt("s1words", wordsBlur) }}>The new</div>
        <div ref={pillRef} style={{ width: PILL_W, height: PILL_H, position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", left: PILL_W / 2, top: PILL_H / 2 }}><Pill f={f} /></div>
        </div>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 420}px)`, filter: flt("s1words", wordsBlur) }}>beauty ritual</div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 960, width: W, height: 110, opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14}px)`, display: "flex", justifyContent: "center", gap: 22 }}>
        <div style={T}>is happening in your</div>
        <div style={{ position: "relative", width: 250, height: 110, overflow: "hidden" }}>
          {qi > 0 && rollP < 1 && <div style={{ ...T, position: "absolute", left: 0, top: 4 - rollP * 70, color: MOCHA, opacity: 0.5 * (1 - rollP), filter: `blur(${rollP * 8}px)` }}>{ROLL[qi - 1]}</div>}
          <div style={{ ...T, position: "absolute", left: 0, top: 4 + (1 - rollP) * 70, filter: `blur(${(1 - rollP) * 8}px)`, fontStyle: qi === 3 ? "italic" : "normal", color: qi === 3 && settled > 0 ? TERRA : MOCHA, opacity: qi === 3 ? 0.55 + 0.45 * settled : 0.55 }}>{ROLL[qi]}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: P.x, top: P.y, display: "none" }} />
    </AbsoluteFill>
  );
};

/* ───────────── SCENES 2–4 · 3.30–9.33 ─────────────
   2: slot column of the 4 signature ritual cards lands on The Morning & Evening Ritual (outline 4.9, check 5.0)
   2→3: the card becomes a phone playing the film's mirror shot and moves to the centre (5.6–6.0)
   3: four cards fan out from behind the phone (cover flow), headline on top (6.1–7.4)
   3→4: the cards fold right with blur, the phone becomes the centre phone of three (7.4–7.6)
   4: three phones playing video, the 3 tabs and their icons (7.6–9.2), whip left 9.19–9.33 */
type Card = { src: string; pos: string; name: string; line: React.ReactNode };
const SIGNATURE: Card[] = [
  { src: "smile-closeup-02.jpg", pos: "50% 40%", name: "YOUR SMILE PROFILE", line: <>5 questions. Your own <i style={{ color: KHAKI }}>routine.</i></> },
  { src: "tools-between-01.jpg", pos: "50% 50%", name: "THE SPACE BETWEEN", line: <>How to clean between your <i style={{ color: KHAKI }}>teeth.</i></> },
  { src: "hero-smile-01.jpg", pos: "45% 22%", name: "THE 21-DAY SMILE RITUAL", line: <>One step a night, for three <i style={{ color: KHAKI }}>weeks.</i></> },
  { src: "profile-routine-01.jpg", pos: "50% 40%", name: "THE MORNING & EVENING RITUAL", line: <>Every step, in the right <i style={{ color: KHAKI }}>order.</i></> },
];
const CardFace: React.FC<{ c: Card; w: number; h: number; style?: React.CSSProperties; outline?: number }> = ({ c, w, h, style, outline = 0 }) => (
  <div style={{ width: w, height: h, borderRadius: 26, overflow: "hidden", position: "relative", boxShadow: "0 20px 46px rgba(42,35,27,.22)", outline: outline > 0 ? `${6 * outline}px solid ${TERRA}` : undefined, outlineOffset: 4, ...style }}>
    <Img src={img(c.src)} style={{ ...fill, objectPosition: c.pos }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: `${h * 0.18}px ${w * 0.07}px ${w * 0.08}px`, background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.82))", color: CREAM }}>
      <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: w * 0.052, letterSpacing: 3 }}>{c.name}</div>
      <div style={{ fontFamily: "Cormorant", fontSize: w * 0.085, lineHeight: 1.05, marginTop: 6 }}>{c.line}</div>
    </div>
  </div>
);

const ROW_ICONS: Record<string, React.ReactNode> = {
  routine: <><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></>,
  guide: <><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></>,
  health: <><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></>,
};

const Scenes234: React.FC<{ f: number }> = ({ f }) => {
  // ── scene 2: slot column (enters 3.35, spins, lands 4.4)
  const CW = 470, CH = 760, GAP = 30, STEP = CH + GAP;
  const colX = W / 2 - CW / 2, colY = 860;
  const land = 3 + 4 * 3; // index in the repeated strip that lands (Morning & Evening, 4th card of the 4th loop)
  const spin = interpolate(f, [t(3.35), t(4.4)], [0, 1], { ...C, easing: Easing.bezier(0.15, 0.6, 0.25, 1) });
  const stripY = interpolate(spin, [0, 1], [H + 200, colY - land * STEP]);
  const speed = Math.abs(interpolate(f, [t(3.35), t(3.6), t(4.1), t(4.4)], [0, 60, 25, 0], C));
  const outline = ip(f, 4.9, 5.0);
  const check = pop(f, 5.0);
  // ── 2→3: card → phone, to the centre (5.6–6.0)
  const morph = ip(f, 5.6, 6.0);
  // ── scene 3: fan (6.1–7.4) then fold right (7.4–7.6)
  const fan = ip(f, 6.1, 6.35);
  const drift = interpolate(f, [t(6.35), t(7.4)], [0, 1], C);
  const fold = ip(f, 7.4, 7.6, 0, 1, easeIn);
  // ── 3→4: phone shrinks to the centre phone of three; sides slide out from behind it (7.6–7.8)
  const toTrio = ip(f, 7.4, 7.65);
  const sides = ip(f, 7.6, 7.82);
  // ── whip left 9.19–9.33
  const whip = ip(f, 9.19, 9.34, 0, 1, easeIn);

  const phoneW0 = CW, phoneW1 = 420, phoneW2 = 362; // card size → scene-3 phone → scene-4 centre phone
  const phoneW = interpolate(toTrio, [0, 1], [interpolate(morph, [0, 1], [phoneW0, phoneW1]), phoneW2]);
  const phoneY = interpolate(toTrio, [0, 1], [interpolate(morph, [0, 1], [colY, 900]), 1010]);
  const showPhone = f >= t(5.6);
  const vis2 = f >= t(3.3) && f < t(9.4);
  if (!vis2) return null;
  const textOut2 = ip(f, 5.7, 5.85, 1, 0, Easing.linear);
  return (
    <AbsoluteFill style={{ transform: `translateX(${-whip * 1080}px)`, filter: flt("whip4", whip * 60) }}>
      <Blur id="whip4" x={whip * 60} />
      <Blur id="spin" x={0} y={speed} />
      <Blur id="fold" x={fold * 40} />
      {/* scene 2 words: her line, set the Vogue way */}
      {f < t(5.9) && (
        <div style={{ position: "absolute", top: 300, width: W, textAlign: "center", opacity: textOut2 }}>
          <BlurIn f={f} at={3.8} style={{ fontFamily: "Cormorant", fontSize: 132, letterSpacing: 12, lineHeight: 1 }}>ORARITO</BlurIn>
          <BlurIn f={f} at={3.86} grey={false} style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 28, letterSpacing: 8, color: MOCHA, marginTop: 26 }}>YOUR HOLISTIC ORAL CARE GUIDE</BlurIn>
          <BlurIn f={f} at={3.92} style={{ fontFamily: "Cormorant", fontSize: 60, lineHeight: 1.08, marginTop: 20 }}>for every chapter of a woman’s <i style={{ color: TERRA }}>life.</i></BlurIn>
        </div>
      )}
      {/* scene 2 slot strip */}
      {f < t(5.6) && (
        <div style={{ position: "absolute", left: 0, top: 640, width: W, height: H - 640, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: colX, top: stripY - 640, filter: flt("spin", speed) }}>
          {Array.from({ length: land + 2 }).map((_, i) => {
            const c = SIGNATURE[i % 4];
            const isLand = i === land;
            return (
              <div key={i} style={{ position: "absolute", left: 0, top: i * STEP }}>
                <CardFace c={c} w={CW} h={CH} outline={isLand ? outline : 0} />
                {isLand && <div style={{ position: "absolute", right: -14, top: -14, width: 58, height: 58, borderRadius: "50%", background: TERRA, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700, fontFamily: "SourceSans", transform: `scale(${check})` }}>✓</div>}
              </div>
            );
          })}
        </div>
        </div>
      )}
      {/* scene 3 headline */}
      {f >= t(6.0) && f < t(7.6) && (
        <div style={{ position: "absolute", top: 560, width: W, textAlign: "center", opacity: ip(f, 7.35, 7.5, 1, 0, Easing.linear) }}>
          <BlurIn f={f} at={6.1} style={{ fontFamily: "Cormorant", fontSize: 66 }}>Your ritual, one step a <i style={{ color: TERRA }}>night.</i></BlurIn>
        </div>
      )}
      {/* scene 3 fanned cards (cover flow) */}
      {f >= t(6.1) && f < t(7.6) && (
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translateX(${fold * 900}px)`, filter: flt("fold", fold * 40), perspective: 1400 }}>
          {[-2, -1, 1, 2].map((k, i) => {
            const c = SIGNATURE[[0, 1, 2, 0][i]];
            const isFourth = i === 3;
            const card: Card = isFourth ? { src: "tools-brushes-01.jpg", pos: "50% 50%", name: "SHOW ME HOW", line: <>One step at a time, at <i style={{ color: KHAKI }}>home.</i></> } : c;
            const dist = Math.abs(k);
            const x = W / 2 + k * fan * (dist === 1 ? 250 : 430) * (1 + drift * 0.06) - (dist === 1 ? 160 : 130);
            const w = dist === 1 ? 320 : 260, h = w * 1.62;
            return (
              <div key={k} style={{ position: "absolute", left: x, top: 900 + (dist === 1 ? 70 : 140), transform: `rotateY(${-k * 14}deg)`, opacity: fan, zIndex: 5 - dist }}>
                <CardFace c={card} w={w} h={h} />
              </div>
            );
          })}
        </div>
      )}
      {/* scene 4: words above */}
      {f >= t(7.5) && (
        <div style={{ position: "absolute", left: 80, top: 250, width: 940 }}>
          {[
            { at: 7.53, iconAt: 8.0, icon: "routine", name: "RITUAL", line: <>How to brush, floss, <i style={{ color: TERRA }}>rinse.</i></> },
            { at: 7.6, iconAt: 8.23, icon: "guide", name: "ORAL BOUTIQUE", line: <>Which paste. Which brush. <i style={{ color: TERRA }}>Yours.</i></> },
            { at: 7.66, iconAt: 8.46, icon: "health", name: "ORAL LAB", line: <>Gums, GLP-1, sensitivity: the <i style={{ color: TERRA }}>why.</i></> },
          ].map((r) => (
            <div key={r.name} style={{ display: "flex", gap: 22, alignItems: "flex-start", marginBottom: 40 }}>
              <div style={{ width: 92, height: 92, borderRadius: 24, background: CREAM, boxShadow: "0 8px 20px rgba(42,35,27,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transform: `scale(${pop(f, r.iconAt)})` }}>
                <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke={MOCHA} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ROW_ICONS[r.icon]}</svg>
              </div>
              <BlurIn f={f} at={r.at} grey={false}>
                <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 36, letterSpacing: 5, color: OLIVE }}>{r.name}</div>
                <div style={{ fontFamily: "Cormorant", fontSize: 56, lineHeight: 1.05, color: INK, marginTop: 6 }}>{r.line}</div>
              </BlurIn>
            </div>
          ))}
        </div>
      )}
      {/* scene 4: side phones slide out from behind the centre phone */}
      {f >= t(7.6) && (
        <>
          <div style={{ position: "absolute", left: W / 2 - 150 - sides * 270, top: 1010 + 90, zIndex: 1 }}>
            <Phone w={300}><Sequence from={t(7.6)} layout="none"><OffthreadVideo src={img("clip-everyage.mp4")} muted style={{ ...fill, objectPosition: "17% 40%" }} /></Sequence></Phone>
          </div>
          <div style={{ position: "absolute", left: W / 2 - 150 + sides * 270, top: 1010 + 90, zIndex: 1 }}>
            <Phone w={300}><Sequence from={t(7.6)} layout="none"><OffthreadVideo src={img("clip-boutique.mp4")} muted style={{ ...fill, objectPosition: "64% 40%" }} /></Sequence></Phone>
          </div>
        </>
      )}
      {/* the one phone that travels from scene 2 to scene 4 (mirror shot keeps playing) */}
      {showPhone && (
        <div style={{ position: "absolute", left: W / 2 - phoneW / 2 + interpolate(morph, [0, 1], [colX + CW / 2 - W / 2, 0]), top: phoneY, zIndex: 3 }}>
          <Phone w={phoneW} frame={morph}>
            <Img src={img("profile-routine-01.jpg")} style={{ ...fill, objectPosition: "50% 40%", position: "absolute", opacity: 1 - ip(f, 5.6, 5.8, 0, 1, Easing.linear) }} />
            <div style={{ position: "absolute", inset: 0, opacity: ip(f, 5.6, 5.8, 0, 1, Easing.linear) }}>
              <Sequence from={t(5.6)} layout="none"><OffthreadVideo src={img("clip-mirror.mp4")} muted style={{ ...fill, objectPosition: "60% 40%" }} /></Sequence>
            </div>
          </Phone>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ───────────── SCENE 5 · 9.33–11.30 (her approved still) ───────────── */
const Tile: React.FC<{ f: number; at: number; markAt: number; src: string; pos: string; label: string; ok?: boolean; grow?: number }> = ({ f, at, markAt, src, pos, label, ok, grow = 0 }) => {
  const s = pop(f, at);
  const m = ip(f, markAt, markAt + 0.12, 0, 1, Easing.linear);
  const mk = interpolate(f, [t(markAt), t(markAt + 0.08), t(markAt + 0.16)], [0, 1.2, 1], C);
  const col = ok ? SAGE : ROSE;
  return (
    <div style={{ position: "relative", width: 212, height: 380, borderRadius: 16, overflow: "hidden", border: `4px solid ${m > 0 ? col : "rgba(0,0,0,0)"}`, boxShadow: "0 8px 20px rgba(42,35,27,.15)", transform: `scale(${s * (1 + grow)})`, zIndex: ok ? 2 : 1 }}>
      <Img src={img(src)} style={{ ...fill, objectPosition: pos }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "34px 10px 10px", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.75))", color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 23, lineHeight: 1.15 }}>{label}</div>
      <div style={{ position: "absolute", right: 8, top: 8, width: 36, height: 36, borderRadius: "50%", background: col, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, fontWeight: 700, fontFamily: "SourceSans", transform: `scale(${mk})` }}>{ok ? "✓" : "✕"}</div>
      {ok && <div style={{ position: "absolute", left: 8, top: 10, background: SAGE, color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 15, letterSpacing: 2, padding: "5px 10px", borderRadius: 20, transform: `scale(${mk})`, transformOrigin: "left center" }}>RIGHT</div>}
    </div>
  );
};
const Scene5: React.FC<{ f: number }> = ({ f }) => {
  if (f < t(9.25) || f >= t(11.4)) return null;
  const inP = ip(f, 9.33, 9.53, 1, 0);
  const out = ip(f, 11.1, 11.3, 0, 1, easeIn);
  const grow = ip(f, 11.0, 11.2) * 0.25;
  const x = inP * 1080 - out * 1080;
  const b = inP * 40 + out * 60;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: flt("s5", b) }}>
      <Blur id="s5" x={b} />
      <BlurIn f={f} at={9.46} style={{ position: "absolute", left: 40, top: 790, width: 290, fontFamily: "Cormorant", fontSize: 78, lineHeight: 1.02 }}>What’s right.</BlurIn>
      <BlurIn f={f} at={9.53} style={{ position: "absolute", left: 40, top: 950, width: 290, fontFamily: "Cormorant", fontSize: 78, lineHeight: 1.02 }}>What’s <i style={{ color: TERRA }}>wrong?</i></BlurIn>
      <div style={{ position: "absolute", left: 320, top: 700, width: 730, background: "#FFFFFF", borderRadius: 30, padding: 30, boxShadow: "0 30px 70px rgba(42,35,27,.14)" }}>
        <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 19, letterSpacing: 4, color: MOCHA }}>WHAT WE WERE TOLD</div>
        <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
          <Tile f={f} at={10.0} markAt={10.5} src="dry-mouth-night-01.jpg" pos="45% 40%" label="Brush at night only" />
          <Tile f={f} at={10.03} markAt={10.6} src="poster-between-the-teeth.jpg" pos="55% 50%" label="Floss instead of brushing" />
          <Tile f={f} at={10.06} markAt={10.8} src="wet-hair-brushing.jpg" pos="50% 30%" label="Brush, then floss. Twice a day." ok grow={grow} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────── SCENE 6 · 11.10–13.10: "For us. For all." + tilted grid scrolling diagonally ───────────── */
const GRID: { src: string; pos: string; wide?: boolean }[] = [
  { src: "mother-daughter-01.jpg", pos: "60% 35%" }, { src: "scr-ha.jpg", pos: "50% 0%" }, { src: "glp1-tape-notext.jpg", pos: "50% 50%" },
  { src: "oral-lab-beakers.jpg", pos: "50% 35%" }, { src: "scr-quiz.jpg", pos: "50% 0%" }, { src: "tools-tongue-01.jpg", pos: "50% 50%" },
  { src: "pouch-orarito.jpg", pos: "50% 50%" }, { src: "scr-tools.jpg", pos: "50% 0%" }, { src: "ritual-oil.jpg", pos: "50% 50%" },
  { src: "sensitivity-cold-glass.jpg", pos: "50% 40%" }, { src: "scr-about.jpg", pos: "50% 0%" }, { src: "vanity-tray-candle.jpg", pos: "50% 50%" },
];
const Scene6: React.FC<{ f: number }> = ({ f }) => {
  if (f < t(11.1) || f >= t(13.15)) return null;
  const inP = ip(f, 11.1, 11.3, 1, 0);
  const scroll = interpolate(f, [t(11.1), t(12.8)], [0, 1], C);
  const collapse = ip(f, 12.8, 13.1, 0, 1, easeIn);
  const textOut = ip(f, 12.85, 13.05, 1, 0, Easing.linear);
  const CWd = 300, CHd = 420, G = 28;
  const cols = 3;
  return (
    <AbsoluteFill>
      <Blur id="s6" x={inP * 40} />
      <div style={{ position: "absolute", top: 300, width: W, textAlign: "center", opacity: textOut, filter: `blur(${(1 - textOut) * 12}px)` }}>
        <BlurIn f={f} at={11.5} style={{ fontFamily: "Cormorant", fontSize: 120, lineHeight: 1 }}>For us. For <i style={{ color: TERRA }}>all.</i></BlurIn>
      </div>
      {/* the grid: tilted -20°, moving diagonally upward without stopping; the group portrait is its big centre card */}
      <div style={{ position: "absolute", left: 0, top: 520, width: W, height: H - 520, overflow: collapse > 0 ? "visible" : "hidden" }}>
      <div style={{ position: "absolute", left: W / 2, top: 1180 - 520, transform: `translate(${inP * 1100}px, 0) scale(${1 - collapse * 0.92}) rotate(-20deg)`, filter: flt("s6", inP * 40), opacity: collapse > 0.85 ? 0 : 1 }}>
        <div style={{ position: "absolute", transform: `translate(${-((cols * CWd + (cols - 1) * G) / 2) - 120}px, ${-900 - scroll * 260}px)` }}>
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: cols + 1 }).map((__, col) => {
              const g = GRID[(row * 4 + col) % GRID.length];
              return (
                <div key={`${row}-${col}`} style={{ position: "absolute", left: col * (CWd + G), top: row * (CHd + G) + (col % 2) * 120, width: CWd, height: CHd, borderRadius: 22, overflow: "hidden", boxShadow: "0 14px 30px rgba(42,35,27,.18)" }}>
                  <Img src={img(g.src)} style={{ ...fill, objectPosition: g.pos }} />
                </div>
              );
            }),
          )}
        </div>
        {/* group portrait, every woman visible */}
        <div style={{ position: "absolute", left: -380, top: -230 - scroll * 60, width: 760, height: 430, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 60px rgba(42,35,27,.3)", border: `6px solid ${CREAM}`, transform: "rotate(20deg)" }}>
          <Img src={img("group-v2.jpg")} style={{ ...fill, objectPosition: "50% 45%" }} />
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────── SCENE 7 · 12.90–15.06: square → O icon → logo → tagline → button → cursor click ───────────── */
const Scene7: React.FC<{ f: number }> = ({ f }) => {
  if (f < t(12.9)) return null;
  const travel = ip(f, 12.9, 13.1);
  const sq = 120;
  const sqX = interpolate(travel, [0, 1], [W / 2 + 200, W / 2]);
  const sqY = interpolate(travel, [0, 1], [1200, 820]);
  const iconIn = ip(f, 13.2, 13.3);
  const bump = interpolate(f, [t(13.25), t(13.32), t(13.4)], [1, 1.08, 1], C);
  const slide = ip(f, 13.4, 13.65); // logo slides out from behind the icon, icon moves left
  const logoW = 600;
  const groupW = sq + 30 + logoW;
  const iconX = interpolate(slide, [0, 1], [sqX - sq / 2, W / 2 - groupW / 2]);
  const btn = ip(f, 13.8, 13.95);
  const cur = ip(f, 14.0, 14.25);
  const press = interpolate(f, [t(14.3), t(14.36), t(14.45)], [1, 0.92, 1], C);
  const ring = ip(f, 14.32, 14.7, 0, 1, Easing.out(Easing.quad));
  const bx = W / 2, by = 1150;
  return (
    <AbsoluteFill>
      {/* logo wordmark (clipped so it appears from behind the icon) */}
      <div style={{ position: "absolute", left: iconX + sq + 30, top: 820 - 95, width: logoW * slide, height: 190, overflow: "hidden" }}>
        <Img src={img("logo-mocha.svg")} style={{ width: logoW, height: (logoW * 270.6) / 907, marginTop: 0, transform: `translateX(${(1 - slide) * -logoW * 0.6}px)` }} />
      </div>
      {/* the square that becomes the O icon */}
      <div style={{ position: "absolute", left: iconX, top: sqY - sq / 2, width: sq, height: sq, borderRadius: 30, background: MOCHA, transform: `scale(${bump})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 34px rgba(107,78,55,.3)" }}>
        <svg width={sq * 0.86} height={sq * 0.86} viewBox="0 0 512 512" style={{ opacity: iconIn, transform: `scale(${0.6 + iconIn * 0.4})` }}><path d={O_PATH} fill={CREAM} /></svg>
      </div>
      {/* tagline (key word in another colour) */}
      <BlurIn f={f} at={13.55} style={{ position: "absolute", top: 960, width: W, textAlign: "center", fontFamily: "Cormorant", fontSize: 66 }}>Oral care is the new <i style={{ color: TERRA }}>skincare.</i></BlurIn>
      {/* button + address */}
      <div style={{ position: "absolute", left: 0, top: by - 40, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 28, opacity: btn, filter: `blur(${(1 - btn) * 10}px)` }}>
        <div style={{ position: "relative", background: MOCHA, color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 32, letterSpacing: 3, padding: "20px 40px", borderRadius: 50, transform: `scale(${press})` }}>
          STEP INSIDE →
          <div style={{ position: "absolute", inset: -ring * 30, borderRadius: 60, border: `3px solid ${MOCHA}`, opacity: ring > 0 ? 1 - ring : 0 }} />
        </div>
        <div style={{ fontFamily: "SourceSans", fontSize: 30, color: MOCHA, letterSpacing: 1 }}>orarito.app</div>
      </div>
      {/* cursor */}
      {f >= t(14.0) && (
        <svg width="56" height="56" viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(cur, [0, 1], [bx + 330, bx - 70]), top: interpolate(cur, [0, 1], [by + 360, by + 10]), transform: `scale(${press})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.25))" }}>
          <path d="M4 2l15 9-6.5 1.4L16 20l-2.6 1.2-3.6-7.6L4 18z" fill={INK} stroke={CREAM} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const LaunchFull: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `url(${img("texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
      <div style={{ position: "absolute", left: W / 2 - 380, top: H - 330, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
      <div style={{ position: "absolute", left: W / 2 - 300, top: -260, width: 600, height: 340, borderRadius: "50%", background: KHAKI, filter: "blur(110px)", opacity: 0.7 }} />
      <Blur id="s1push" x={ip(f, 3.2, 3.5, 0, 26, easeIn)} y={ip(f, 3.2, 3.5, 0, 26, easeIn)} />
      {f < t(3.55) && <Scene1 f={f} />}
      <Scenes234 f={f} />
      <Scene5 f={f} />
      <Scene6 f={f} />
      <Scene7 f={f} />
    </AbsoluteFill>
  );
};
