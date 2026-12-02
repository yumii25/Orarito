// ORARITO LAUNCH AD · DRAFT 3 (HORIZONTAL TEST, scene 1 sizes = reference) · 1920x1080, 60 fps.
// Reference (ViralGrow) motion, transitions and speed exactly up to 13.10 s; then her Family slide (+2.0 s) and the
// reference's end card shifted by +2.3 s. Her decisions: docs/05-content/reel-app-motion-1dec.md (2 Dec).
// Chain like the reference: pill faces → the same women spin in the slot → it stops on the MIRROR WOMAN → her card becomes
// the phone playing HER video (scenes 3–4). Visual director's cards: docs/06-design/launch-ad-visual-direction-2dec.md.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, Easing, staticFile, useCurrentFrame, delayRender, continueRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { O_PATH } from "./oPath";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
loadFont({ family: "RefSans", url: staticFile("launch/InterDisplay-Bold.otf"), weight: "700" });
loadFont({ family: "CorB", url: staticFile("launch/cormorant-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: "Signature", url: staticFile("launch/signature-400.ttf"), weight: "400" });

export const LH_FPS = 60;
export const lhFrames = Math.round(3.5 * LH_FPS);
const W = 1920, H = 1080;
const CREAM = "#FEFCF4", INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", OLIVE = "#606A4D", ROSE = "#AF837A";
const t = (s: number) => s * LH_FPS;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const easeIn = Easing.in(Easing.cubic);
const ip = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [t(a), t(b)], [from, to], { ...C, easing: e });
const pop = (f: number, at: number) => interpolate(f, [t(at), t(at + 0.1), t(at + 0.18)], [0, 1.12, 1], C);
const fill: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
const img = (n: string) => staticFile(`launch/${n}`);
const END = 2.3; // extra seconds for her Family slide

const Blur: React.FC<{ id: string; x: number; y?: number }> = ({ id, x, y = 0 }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={`${Math.max(0, x)} ${Math.max(0, y)}`} /></filter>
  </svg>
);
const flt = (id: string, v: number) => (v > 0.3 ? `url(#${id})` : undefined);
const BlurIn: React.FC<{ f: number; at: number; style?: React.CSSProperties; children: React.ReactNode; grey?: boolean }> = ({ f, at, style, children, grey = true }) => {
  const p = ip(f, at, at + 0.22);
  const ink = ip(f, at + 0.1, at + 0.3);
  return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 14}px)`, color: grey ? (ink >= 1 ? INK : `rgba(42,35,27,${0.35 + 0.65 * ink})`) : style?.color }}>{children}</div>;
};
const Phone: React.FC<{ w: number; children: React.ReactNode; frame?: number }> = ({ w, children, frame = 1 }) => (
  <div style={{ width: w, height: w * 2.08, borderRadius: w * 0.16, background: frame > 0 ? "#1d1a17" : "transparent", padding: w * 0.028 * frame, boxShadow: "0 30px 60px rgba(42,35,27,.28)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: w * 0.135, overflow: "hidden", position: "relative" }}>
      {children}
      {frame > 0.5 && <div style={{ position: "absolute", top: w * 0.05, left: "50%", transform: "translateX(-50%)", width: w * 0.28, height: w * 0.08, borderRadius: 20, background: "#1d1a17" }} />}
    </div>
  </div>
);
const Glow: React.FC<{ y: number; op?: number }> = ({ y, op = 1 }) => <div style={{ position: "absolute", left: 310, top: y - 300, width: 1300, height: 600, borderRadius: "50%", background: "#D4BBA4", opacity: 0.25 * op, filter: "blur(120px)" }} />;

/* ── SCENE 1 · 0.00–3.50 ── */
const FS = 165, Y1 = 462, Y2 = 618, MID = 540; // reference: text 165px, line 1 centre 462, line 2 centre 618
const FACES = ["face-A.jpg", "face-C.jpg", "face-B.jpg", "face-D.jpg"]; // mirror woman first
const PILL_W = 470, PILL_H = 162, FACE = 140; // her order 2 Dec: faces bigger than the reference (112) so they show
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
    <div style={{ position: "absolute", left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: h / 2, background: `rgb(${mix(212, 254)},${mix(187, 252)},${mix(164, 244)})`, boxShadow: white > 0.5 ? "0 10px 30px rgba(42,35,27,.12)" : "none", filter: `blur(${(1 - white) * 6}px)`, overflow: "hidden" }}>
      {white >= 1 && [0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 11 + i * 99, top: (PILL_H - FACE) / 2, width: FACE, height: FACE, borderRadius: "50%", overflow: "hidden", border: `3px solid ${CREAM}`, transform: `scale(${pop(f, [0.66, 0.74, 0.82, 0.9][i])})`, zIndex: 10 - i }}>
          <Img src={img(FACES[order[i]])} style={fill} />
        </div>
      ))}
    </div>
  );
};
type Words = { a: string; b: string; c: string; m?: string };
const Scene1: React.FC<{ f: number } & Words> = ({ f, a, b, c, m }) => {
  const L1 = m ? Y1 - 78 : Y1, L3 = m ? Y2 + 78 : Y2;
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
  const P = pc ?? { x: W / 2, y: Y1 };
  const fx = interpolate(zo, [0, 1], [P.x, W / 2]);
  const fy = interpolate(zo, [0, 1], [P.y, MID]);
  const camX = W / 2 - fx * s;
  const camY = MID - fy * s + interpolate(zo, [0, 1], [H / 2 - MID, 0]);
  const whip = ip(f, 1.0, 1.18, 1, 0);
  const rise = ip(f, 1.35, 1.6);
  let qi = 0; ROLLS.forEach((r) => { if (f >= t(r)) qi++; });
  const last = qi > 0 ? ROLLS[qi - 1] : -1;
  const rollP = last < 0 ? 1 : ip(f, last, last + 0.12);
  const settled = ip(f, 2.45, 2.55, 0, 1, Easing.linear);
  const T: React.CSSProperties = { fontFamily: "CorB", fontWeight: 700, letterSpacing: "-0.01em", fontSize: FS, color: INK, lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill data-root="1" style={{ transformOrigin: "0 0", transform: `translate(${camX}px, ${camY}px) scale(${s})`, filter: flt("s1push", push * 26), opacity: interpolate(push, [0.4, 1], [1, 0], C) }}>
      <Blur id="s1words" x={whip * 40} />
      <div style={{ position: "absolute", left: 0, top: L1 - FS / 2, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 36 }}>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 750}px)`, filter: flt("s1words", whip * 40) }}>{a}</div>
        <div ref={pillRef} style={{ width: PILL_W, height: PILL_H, position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", left: PILL_W / 2, top: PILL_H / 2 }}><Pill f={f} /></div>
        </div>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 750}px)`, filter: flt("s1words", whip * 40) }}>{b}</div>
      </div>
      {m && <div style={{ position: "absolute", left: 0, top: (L1 + L3) / 2 - FS / 2, width: W, textAlign: "center", opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14}px)` }}><span style={T}>{m}</span></div>}
      <div style={{ position: "absolute", left: 0, top: L3 - FS / 2, width: W, height: FS + 20, opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14}px)`, display: "flex", justifyContent: "center", gap: 22 }}>
        <div style={T}>{c}</div>
        <div style={{ position: "relative", width: 500, height: FS + 20, overflow: "hidden" }}>
          {qi > 0 && rollP < 1 && <div style={{ ...T, position: "absolute", left: 0, top: 4 - rollP * 120, color: MOCHA, opacity: 0.5 * (1 - rollP), filter: `blur(${rollP * 8}px)` }}>{ROLL[qi - 1]}</div>}
          <div style={{ ...T, position: "absolute", left: 0, top: 4 + (1 - rollP) * 120, filter: `blur(${(1 - rollP) * 8}px)`, color: qi === 3 && settled > 0 ? TERRA : MOCHA, opacity: qi === 3 ? 0.55 + 0.45 * settled : 0.55 }}>{ROLL[qi]}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LaunchH: React.FC<Words> = ({ a, b, c, m }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <Img src={img("leaf-bg.jpg")} style={{ position: "absolute", width: W, height: H, objectFit: "cover" }} />
      <Glow y={820} />
      <Blur id="s1push" x={ip(f, 3.2, 3.5, 0, 26, easeIn)} y={ip(f, 3.2, 3.5, 0, 26, easeIn)} />
      {f < t(3.55) && <Scene1 f={f} a={a} b={b} c={c} m={m} />}
    </AbsoluteFill>
  );
};
