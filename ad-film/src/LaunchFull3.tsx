// ORARITO LAUNCH AD · DRAFT 3 · 1920x1080 (landscape, like the reference), 60 fps, 16.36 s.
// Her decisions 2 Dec (docs/05-content/reel-app-motion-1dec.md, bottom): everything as the reference (shape, sizes, positions, motion, speed)
// except colours, background (her leaf image), photos and words. Words = her original lines; font = Cormorant BOLD, bigger; intro faces bigger.
// Timing = draft 2 (already measured on the reference). Positions measured on reference frames (geo grid, 2 Dec).
// Reference (ViralGrow) motion, transitions and speed exactly up to 13.10 s; then her Family slide (+2.0 s) and the
// reference's end card shifted by +2.3 s. Her decisions: docs/05-content/reel-app-motion-1dec.md (2 Dec).
// Chain like the reference: pill faces → the same women spin in the slot → it stops on the MIRROR WOMAN → her card becomes
// the phone playing HER video (scenes 3–4). Visual director's cards: docs/06-design/launch-ad-visual-direction-2dec.md.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, Easing, staticFile, useCurrentFrame, delayRender, continueRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { O_PATH } from "./oPath";
import { DesignedCard, S3_CARDS, GRID, GRID_MAP } from "./AdCards";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
loadFont({ family: "CorB", url: staticFile("launch/cormorant-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: "CorB", url: staticFile("launch/cormorant-latin-700-italic.woff2"), weight: "700", style: "italic" });
loadFont({ family: "Signature", url: staticFile("launch/signature-400.ttf"), weight: "400" });

export const L3_FPS = 60;
export const l3Frames = Math.round(16.36 * L3_FPS);
const W = 1920, H = 1080;
const CREAM = "#FEFCF4", INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", OLIVE = "#606A4D", ROSE = "#AF837A";
const t = (s: number) => s * L3_FPS;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1); // editor 2 Dec: cubic-out (quint-out snapped to 90% then crawled = "lag")
const easeIn = Easing.in(Easing.cubic);
const ip = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [t(a), t(b)], [from, to], { ...C, easing: e });
const pop = (f: number, at: number) => interpolate(f, [t(at), t(at + 0.1), t(at + 0.18)], [0, 1.12, 1], C);
const fill: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
const img = (n: string) => staticFile(`launch/${n}`);
const END = 1.3; // extra seconds for her Family slide (her order 2 Dec: shorter, no silent hold)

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
  const rollRef = useRef<HTMLDivElement>(null);
  const mouthRef = useRef<HTMLSpanElement>(null);
  const [pc, setPc] = useState<{ x: number; y: number } | null>(null);
  const [mc, setMc] = useState<{ x: number; y: number } | null>(null);
  const [handle] = useState(() => delayRender("measure pill"));
  useLayoutEffect(() => {
    if (pillRef.current && !pc) {
      const el = pillRef.current;
      let x = el.offsetLeft + el.offsetWidth / 2, y = el.offsetTop + el.offsetHeight / 2;
      let p = el.offsetParent as HTMLElement | null;
      while (p && p.dataset.root !== "1") { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent as HTMLElement | null; }
      setPc({ x, y });
      // her note on draft 5: the camera zooms into "mouth." — measure the word's centre in scene coordinates
      if (rollRef.current && mouthRef.current) {
        const r = rollRef.current;
        let mx = r.offsetLeft + mouthRef.current.offsetWidth / 2, my = r.offsetTop + 4 + mouthRef.current.offsetHeight / 2;
        let q = r.offsetParent as HTMLElement | null;
        while (q && q.dataset.root !== "1") { mx += q.offsetLeft; my += q.offsetTop; q = q.offsetParent as HTMLElement | null; }
        setMc({ x: mx, y: my });
      }
      continueRender(handle);
    }
  }, [pc, handle]);
  const zo = ip(f, 1.0, 1.45, 0, 1, Easing.bezier(0.25, 0.1, 0.25, 1));
  const push = ip(f, 3.2, 3.5, 0, 1, easeIn);
  const s = interpolate(zo, [0, 1], [2.05, 1]) * (1 + push * 0.45);
  const P = pc ?? { x: W / 2, y: Y1 };
  // zoom into "mouth." from the moment it lands (2.35) through the push-blur exit; word stays sharp to 3.0+
  const zm = ip(f, 2.35, 3.5, 0, 1, Easing.bezier(0.3, 0.1, 0.6, 1));
  const zk = 1 + zm * 1.6;
  const M = mc ?? { x: W / 2, y: L3 };
  const zSx = interpolate(zm, [0, 1], [M.x, W / 2]), zSy = interpolate(zm, [0, 1], [M.y, MID]);
  const zBlur = ip(f, 2.4, 3.1, 0, 10, Easing.in(Easing.quad));
  const fx = interpolate(zo, [0, 1], [P.x, W / 2]);
  const fy = interpolate(zo, [0, 1], [P.y, MID]);
  const camX = W / 2 - fx * s;
  const camY = MID - fy * s + interpolate(zo, [0, 1], [H / 2 - MID, 0]);
  const whip = ip(f, 1.0, 1.3, 1, 0);
  const rise = ip(f, 1.35, 1.6);
  let qi = 0; ROLLS.forEach((r) => { if (f >= t(r)) qi++; });
  const last = qi > 0 ? ROLLS[qi - 1] : -1;
  const rollP = last < 0 ? 1 : ip(f, last, last + 0.2);
  const settled = ip(f, 2.45, 2.55, 0, 1, Easing.linear);
  const T: React.CSSProperties = { fontFamily: "CorB", fontWeight: 700, letterSpacing: "-0.01em", fontSize: FS, color: INK, lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill data-root="1" style={{ transformOrigin: "0 0", transform: `translate(${camX}px, ${camY}px) scale(${s}) translate(${zSx}px, ${zSy}px) scale(${zk}) translate(${-M.x}px, ${-M.y}px)`, filter: flt("s1push", push * 26), opacity: interpolate(push, [0.4, 1], [1, 0], C) }}>
      <Blur id="s1words" x={whip * 40} />
      <div style={{ position: "absolute", left: 0, top: L1 - FS / 2, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 36, filter: zBlur > 0.3 ? `blur(${zBlur}px)` : undefined }}>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 750}px)`, filter: flt("s1words", whip * 40) }}>{a}</div>
        <div ref={pillRef} style={{ width: PILL_W, height: PILL_H, position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", left: PILL_W / 2, top: PILL_H / 2 }}><Pill f={f} /></div>
        </div>
        <div style={{ ...T, opacity: ip(f, 0.98, 1.04), transform: `translateX(${whip * 750}px)`, filter: flt("s1words", whip * 40) }}>{b}</div>
      </div>
      {m && <div style={{ position: "absolute", left: 0, top: (L1 + L3) / 2 - FS / 2, width: W, textAlign: "center", opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14 + zBlur}px)` }}><span style={T}>{m}</span></div>}
      <div style={{ position: "absolute", left: 0, top: L3 - FS / 2, width: W, height: FS + 20, opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14}px)`, display: "flex", justifyContent: "center", gap: 22 }}>
        <div style={{ ...T, filter: zBlur > 0.3 ? `blur(${zBlur}px)` : undefined }}>{c}</div>
        <div ref={rollRef} style={{ position: "relative", width: 500, height: FS + 20, overflow: "hidden" }}>
          <span ref={mouthRef} style={{ ...T, position: "absolute", visibility: "hidden" }}>{ROLL[3]}</span>
          {qi > 0 && rollP < 1 && <div style={{ ...T, position: "absolute", left: 0, top: 4 - rollP * 120, color: MOCHA, opacity: 0.5 * (1 - rollP), filter: `blur(${rollP * 8}px)` }}>{ROLL[qi - 1]}</div>}
          <div style={{ ...T, position: "absolute", left: 0, top: 4 + (1 - rollP) * 120, filter: `blur(${(1 - rollP) * 8}px)`, color: qi === 3 && settled > 0 ? TERRA : MOCHA, opacity: qi === 3 ? 0.55 + 0.45 * settled : 0.55 }}>{ROLL[qi]}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const CB: React.CSSProperties = { fontFamily: "CorB", fontWeight: 700 };

/* ── SCENES 2–4 · 3.30–9.34 (reference: text left + slot right → phone → fan → three phones) ── */
const SLOT = ["card-C-grey.jpg", "card-B-hijabi.jpg", "card-D-teen.jpg", "card-A-mirror.jpg"]; // lands on A (mirror woman)
const ROW_ICONS: Record<string, React.ReactNode> = {
  routine: <><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></>,
  guide: <><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></>,
  health: <><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></>,
};
const Scenes234: React.FC<{ f: number }> = ({ f }) => {
  if (f < t(3.3) || f >= t(9.4)) return null;
  // reference 5.0 s: landed card x 1136–1610, y 110–950; neighbours 24 px above/below
  const CW = 474, CH = 840, GAP = 24, STEP = CH + GAP;
  const colX = 1136, colY = 110;
  const land = 3 + 4 * 3;
  const spin = interpolate(f, [t(3.35), t(4.85)], [0, 1], { ...C, easing: Easing.bezier(0.2, 0.55, 0.3, 1) });
  const stripY = interpolate(spin, [0, 1], [H + 200, colY - land * STEP]);
  const speed = Math.abs(interpolate(f, [t(3.35), t(3.6), t(4.3), t(4.8)], [0, 60, 14, 0], C));
  const outline = ip(f, 4.9, 5.0);
  const check = pop(f, 5.0);
  const morph = ip(f, 5.6, 6.0);
  const fan = ip(f, 6.1, 6.5);
  const drift = interpolate(f, [t(6.5), t(7.3)], [0, 1], C);
  const fold = ip(f, 7.3, 7.5, 0, 1, easeIn);
  const toTrio = ip(f, 7.32, 7.62);
  const sides = ip(f, 7.6, 7.82);
  const whip = ip(f, 9.19, 9.34, 0, 1, easeIn);
  // the mirror-woman phone: card (1136,110,w474) → phone centre-left 5.7 (760,44,w480) → fan centre 6.2–7.0 (w430→380, x centred, y160→270) → trio centre (1240,200,w316)
  const fanW = interpolate(drift, [0, 1], [400, 370]);
  const fanY = interpolate(drift, [0, 1], [300, 330]);
  const s1W = interpolate(morph, [0, 1], [CW, 480]);
  const s1X = interpolate(morph, [0, 1], [colX + CW / 2, 1000]);
  const s1Y = interpolate(morph, [0, 1], [colY, 44]);
  const s2W = interpolate(fan, [0, 1], [s1W, fanW]);
  const s2X = interpolate(fan, [0, 1], [s1X, W / 2]);
  const s2Y = interpolate(fan, [0, 1], [s1Y, fanY]);
  const phoneW = interpolate(toTrio, [0, 1], [s2W, 316]);
  const phoneCX = interpolate(toTrio, [0, 1], [s2X, 1398]);
  const phoneY = interpolate(toTrio, [0, 1], [s2Y, 200]);
  const textOut2 = ip(f, 5.5, 5.65, 1, 0, Easing.linear);
  // reference 7.0 s: 4 cards fan around the centre phone
  const FAN = [{ x: -1, d: 2 }, { x: 1, d: 2 }, { x: -1, d: 1 }, { x: 1, d: 1 }];
  return (
    <AbsoluteFill style={{ transform: `translateX(${-whip * W}px)`, filter: flt("whip4", whip * 60) }}>
      <Blur id="whip4" x={whip * 60} />
      <Blur id="spin" x={0} y={speed} />
      <Blur id="fold" x={fold * 40} />
      {/* scene 2 words, left (reference "Meet your / AI creator." x 130) */}
      {f < t(6.0) && (
        <div style={{ position: "absolute", left: 130, top: 300, width: 800, opacity: textOut2 }}>
          <BlurIn f={f} at={3.8} style={{ ...CB, fontSize: 150, letterSpacing: 10, lineHeight: 1 }}>ORARITO</BlurIn>
          <BlurIn f={f} at={3.86} grey={false} style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 38, letterSpacing: 7, color: MOCHA, marginTop: 24 }}>YOUR HOLISTIC ORAL CARE GUIDE</BlurIn>
          <BlurIn f={f} at={3.92} style={{ ...CB, fontSize: 96, lineHeight: 1.0, marginTop: 18 }}>for every chapter of a woman’s <i style={{ color: TERRA }}>life.</i></BlurIn>
        </div>
      )}
      {/* scene 2 slot, right column: the same women as the pill */}
      {f < t(5.6) && (
        <div style={{ position: "absolute", left: colX, top: stripY, filter: flt("spin", speed) }}>
          {Array.from({ length: land + 2 }).map((_, i) => {
            const isLand = i === land;
            return (
              <div key={i} style={{ position: "absolute", left: 0, top: i * STEP, width: CW, height: CH }}>
                <div style={{ width: CW, height: CH, borderRadius: 30, overflow: "hidden", boxShadow: "0 20px 46px rgba(42,35,27,.22)", outline: isLand && outline > 0 ? `${5 * outline}px solid ${TERRA}` : undefined, outlineOffset: 3 }}>
                  <Img src={img(SLOT[i % 4])} style={fill} />
                </div>
                {isLand && <div style={{ position: "absolute", right: 24, top: 24, width: 40, height: 40, borderRadius: "50%", background: TERRA, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, fontFamily: "SourceSans", transform: `scale(${check})` }}>✓</div>}
              </div>
            );
          })}
        </div>
      )}
      {/* scene 3 headline, top centre (reference "Slideshows and reaction videos." y 100–190) */}
      {f >= t(6.0) && f < t(7.6) && (
        <div style={{ position: "absolute", top: 30, left: 0, width: W, textAlign: "center", opacity: ip(f, 7.28, 7.42, 1, 0, Easing.linear), zIndex: 6 }}>
          <BlurIn f={f} at={6.1} style={{ ...CB, fontSize: 120, lineHeight: 1.0 }}>Your skin has a daily routine.<br />Now your smile does <i style={{ color: TERRA }}>too.</i></BlurIn>
        </div>
      )}
      {/* scene 3: the visual director's 4 cards fan out from behind the phone */}
      {f >= t(6.1) && f < t(7.6) && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${fold * 1400}px)`, filter: flt("fold", fold * 40) }}>
          {S3_CARDS.map((c0, i) => {
            const c = i === 0 ? { ...c0, src: "skincare-mirror-orarito.jpg", pos: "60% 30%", type: "none" as const } : c0;
            const k = FAN[i];
            const cardW = 310;
            const dx = k.x * fan * (k.d === 2 ? 700 : 400) * (1 + drift * 0.05);
            const y = k.d === 2 ? 560 : 470;
            const rot = k.x * (k.d === 2 ? 14 : 7) * fan;
            return (
              <div key={i} style={{ position: "absolute", left: W / 2 - cardW / 2 + dx, top: y, transform: `rotate(${rot}deg)`, opacity: fan, zIndex: 5 - k.d }}>
                <DesignedCard c={c} w={cardW} />
              </div>
            );
          })}
        </div>
      )}
      {/* scene 4 words left (reference 3 lines x 140) + the 3 section icons pop below (8.00 / 8.26 / 8.46) */}
      {f >= t(7.5) && (
        <div style={{ position: "absolute", left: 140, top: 120, width: 780 }}>
          {[
            { at: 7.53, name: "RITUAL", line: <>How to brush, floss, <i style={{ color: TERRA }}>rinse.</i></> },
            { at: 7.6, name: "ORAL BOUTIQUE", line: <>Which paste. Which brush. <i style={{ color: TERRA }}>Yours.</i></> },
            { at: 7.66, name: "ORAL LAB", line: <>Gums, GLP-1, sensitivity: the <i style={{ color: TERRA }}>why.</i></> },
          ].map((r) => (
            <BlurIn key={r.name} f={f} at={r.at} grey={false} style={{ marginBottom: 22 }}>
              <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 40, letterSpacing: 6, color: OLIVE }}>{r.name}</div>
              <div style={{ ...CB, fontSize: 80, lineHeight: 0.98, color: INK, marginTop: 2 }}>{r.line}</div>
            </BlurIn>
          ))}
          <div style={{ display: "flex", gap: 40, marginTop: 14 }}>
            {[{ icon: "routine", at: 8.0 }, { icon: "guide", at: 8.26 }, { icon: "health", at: 8.46 }].map((r) => (
              <div key={r.icon} style={{ width: 140, height: 140, borderRadius: 34, background: CREAM, boxShadow: "0 10px 26px rgba(42,35,27,.16)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, r.at)})` }}>
                <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={MOCHA} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ROW_ICONS[r.icon]}</svg>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* scene 4 side phones slide out from behind the centre phone (reference 8.6 s: 940–1216 and 1556–1840, y 240) */}
      {f >= t(7.6) && (
        <>
          <div style={{ position: "absolute", left: 1398 - 138 - sides * 320, top: 240, zIndex: 1 }}>
            <Phone w={276}><Sequence from={t(7.6)} layout="none"><OffthreadVideo src={img("clip-boutique-hijabi.mp4")} muted style={{ ...fill, objectPosition: "30% 40%" }} /></Sequence></Phone>
          </div>
          <div style={{ position: "absolute", left: 1398 - 138 + sides * 320, top: 240, zIndex: 1 }}>
            <Phone w={276}><Sequence from={t(7.6)} layout="none"><OffthreadVideo src={img("clip-everyage.mp4")} muted style={{ ...fill, objectPosition: "50% 50%", filter: "blur(16px) brightness(0.92)", transform: "scale(1.15)" }} /></Sequence><Sequence from={t(7.6)} layout="none"><OffthreadVideo src={img("clip-everyage.mp4")} muted style={{ position: "absolute", left: 0, top: "50%", width: "100%", height: "auto", transform: "translateY(-50%)", boxShadow: "0 10px 24px rgba(42,35,27,.25)" }} /></Sequence></Phone>
          </div>
        </>
      )}
      {/* the mirror woman: slot card → phone (5.6) → fan centre → centre phone of three (7.6) */}
      {f >= t(5.6) && (
        <div style={{ position: "absolute", left: phoneCX - phoneW / 2, top: phoneY, zIndex: 3 }}>
          <Phone w={phoneW} frame={morph}>
            <Img src={img("card-A-mirror.jpg")} style={{ ...fill, position: "absolute" }} />
            <div style={{ position: "absolute", inset: 0, opacity: ip(f, 5.78, 5.82, 0, 1, Easing.linear) }}>
              <Sequence from={t(5.6)} durationInFrames={t(7.6) - t(5.6)} layout="none"><OffthreadVideo src={img("clip-mirror.mp4")} trimBefore={60} muted style={{ ...fill, objectPosition: "58% 38%" }} /></Sequence>
            </div>
            {/* her note on draft 5: the mirror woman showed 3 times; the trio centre phone = the boutique brush hand-off (0.1 s crossfade while the phone moves) */}
            <div style={{ position: "absolute", inset: 0, opacity: ip(f, 7.47, 7.57, 0, 1, Easing.linear) }}>
              {/* her order on draft 6: centre = the grey-haired lady ("she is a star"); left = the girl at the boutique; right = the two women chatting (16:9 clip fit to width on its blurred copy) */}
              <Sequence from={t(7.45)} layout="none"><OffthreadVideo src={img("clip-grey.mp4")} muted style={{ ...fill, objectPosition: "56% 40%" }} /></Sequence>

            </div>
          </Phone>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ── SCENE 5 · 9.33–11.17 (reference: text left, card right x 956–1780, y 170–920) ── */
// her note on draft 5 (scene 5 "boring"): marks land sooner with a punch; wrong photos shake, dim and step back; the RIGHT photo pushes forward with a soft pulsing glow
const Tile: React.FC<{ f: number; at: number; markAt: number; src: string; pos: string; label: string; ok?: boolean }> = ({ f, at, markAt, src, pos, label, ok }) => {
  const m = ip(f, markAt, markAt + 0.06, 0, 1, Easing.linear);
  const mk = interpolate(f, [t(markAt), t(markAt + 0.06), t(markAt + 0.11), t(markAt + 0.16)], [0, 1.35, 0.92, 1], C);
  const col = ok ? SAGE : ROSE;
  const since = f / L3_FPS - markAt;
  const shake = !ok && since > 0 && since < 0.3 ? Math.sin((f - t(markAt)) * 1.05) * 11 * (1 - since / 0.3) : 0;
  const back = ok ? 0 : ip(f, markAt + 0.05, markAt + 0.35);
  const fwd = ok ? interpolate(f, [t(markAt), t(markAt + 0.1), t(markAt + 0.22)], [0, 1.25, 1], C) : 0;
  const slow = ok ? interpolate(f, [t(markAt + 0.22), t(11.1)], [0, 1], C) : 0;
  const pulse = ok && since > 0.1 ? 0.5 + 0.5 * Math.sin((since - 0.1) * 7) : 0;
  const scale = 1 - back * 0.06 + fwd * 0.09 + slow * 0.03;
  return (
    <div style={{ position: "relative", width: 246, height: 600, borderRadius: 20, overflow: "hidden", border: `5px solid ${m > 0 ? col : "rgba(0,0,0,0)"}`, boxShadow: ok && m > 0 ? `0 8px 20px rgba(42,35,27,.15), 0 0 ${18 + pulse * 26}px ${4 + pulse * 6}px rgba(150,157,125,${0.35 + pulse * 0.3})` : "0 8px 20px rgba(42,35,27,.15)", transform: `translateX(${shake}px) scale(${scale})`, filter: back > 0 ? `saturate(${1 - back * 0.45}) brightness(${1 - back * 0.22})` : undefined, zIndex: ok ? 2 : 1 }}>
      <Img src={img(src)} style={{ ...fill, objectPosition: pos, transform: `scale(${interpolate(f, [t(at - 0.3), t(11.1)], [1.12, 1], C)})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "44px 14px 14px", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.75))", color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 28, lineHeight: 1.15 }}>{label}</div>
      <div style={{ position: "absolute", right: 10, top: 10, width: 44, height: 44, borderRadius: "50%", background: col, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700, fontFamily: "SourceSans", transform: `scale(${mk})` }}>{ok ? "✓" : "✕"}</div>
      {ok && <div style={{ position: "absolute", left: 10, top: 14, background: SAGE, color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 18, letterSpacing: 2, padding: "6px 12px", borderRadius: 20, transform: `scale(${mk})`, transformOrigin: "left center" }}>RIGHT</div>}
    </div>
  );
};
const Scene5: React.FC<{ f: number }> = ({ f }) => {
  if (f < t(9.2) || f >= t(11.4)) return null;
  const inP = ip(f, 9.28, 9.52, 1, 0);
  const out = ip(f, 11.1, 11.3, 0, 1, easeIn);
  const x = inP * W - out * W;
  const b = inP * 40 + out * 60;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: flt("s5", b) }}>
      <Blur id="s5" x={b} />
      <div style={{ position: "absolute", left: 130, top: 310, width: 780 }}>
        <BlurIn f={f} at={9.36} style={{ ...CB, fontSize: 150, lineHeight: 1.0 }}>What’s right.</BlurIn>
        <BlurIn f={f} at={9.42} style={{ ...CB, fontSize: 150, lineHeight: 1.0 }}>What’s <i style={{ color: TERRA, display: "inline-block", transformOrigin: "30% 70%", transform: `scale(${interpolate(f, [t(9.75), t(9.82), t(9.92), t(10.0)], [1, 1.14, 0.97, 1], C)}) rotate(${interpolate(f, [t(9.75), t(9.82), t(9.92), t(10.0)], [0, -3, 1, 0], C)}deg)` }}>wrong?</i></BlurIn>
      </div>
      <div style={{ position: "absolute", left: 956, top: 170, width: 824, height: 750, boxSizing: "border-box", background: CREAM, borderRadius: 34, padding: 30, boxShadow: "0 14px 40px rgba(42,35,27,.14)" }}>
        <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 24, letterSpacing: 5, color: MOCHA }}>WHAT WE WERE TOLD</div>
        <div style={{ display: "flex", gap: 13, marginTop: 24 }}>
          <Tile f={f} at={9.5} markAt={9.75} src="dry-mouth-night-01.jpg" pos="45% 40%" label="Brush at night only" />
          <Tile f={f} at={9.55} markAt={9.9} src="poster-between-the-teeth.jpg" pos="55% 50%" label="Floss instead of brushing" />
          <Tile f={f} at={9.6} markAt={10.05} src="wet-hair-brushing.jpg" pos="50% 30%" label="Brush, then floss. Twice a day." ok />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── SCENE 6 · 11.10–13.10: text left, tilted grid of the site's sections scrolling on the right; collapses into the family portrait ──
   then her Family slide (13.10–15.10), which shrinks into the mocha square of the end card. */
const Scene6AndFamily: React.FC<{ f: number; s6: string[]; s6Size: number }> = ({ f, s6, s6Size }) => {
  if (f < t(11.1) || f >= t(14.45)) return null;
  const inP = ip(f, 11.1, 11.3, 1, 0);
  const scroll = interpolate(f, [t(11.1), t(12.8)], [0, 1], C);
  const collapse = ip(f, 12.8, 13.1, 0, 1, easeIn);
  const textOut = ip(f, 12.85, 13.05, 1, 0, Easing.linear);
  const CW = 300, G = 24, CH = (CW * 4) / 3;
  const famP = ip(f, 12.85, 13.25);
  const shrink = ip(f, 14.1, 14.4, 0, 1, easeIn);
  const FW = 1000, FH = (1000 * 1520) / 2688;
  const famW = interpolate(famP, [0, 1], [CW, FW]) * interpolate(shrink, [0, 1], [1, 156 / FW]);
  const famH = interpolate(famP, [0, 1], [CH, FH]) * interpolate(shrink, [0, 1], [1, 156 / FH]);
  const famX = interpolate(famP, [0, 1], [1165, W / 2]) + interpolate(shrink, [0, 1], [0, -2]);
  const famY = interpolate(famP, [0, 1], [450, 560]) + interpolate(shrink, [0, 1], [0, 418 - 560]);
  const famRot = interpolate(famP, [0, 1], [-20, 0]);
  const famText = ip(f, 13.0, 13.25) * ip(f, 14.05, 14.2, 1, 0, Easing.linear);
  const sig = ip(f, 13.2, 13.45) * ip(f, 14.05, 14.2, 1, 0, Easing.linear);
  return (
    <AbsoluteFill>
      <Blur id="s6" x={inP * 40} />
      {f < t(13.1) && (
        <>
          <div style={{ position: "absolute", left: 140, top: 335, width: 800, opacity: textOut, filter: `blur(${(1 - textOut) * 12}px)`, zIndex: 3 }}>
            <BlurIn f={f} at={11.4} style={{ ...CB, fontSize: s6Size, lineHeight: 1.02, whiteSpace: "nowrap", letterSpacing: "-0.01em" }}>{s6.map((l, i) => <div key={i}>{i === s6.length - 1 && l.includes("*") ? <>{l.split("*")[0]}<i style={{ color: TERRA }}>{l.split("*")[1]}</i>{l.split("*")[2]}</> : l}</div>)}</BlurIn>
          </div>
          <div style={{ position: "absolute", left: 960, top: 0, width: W - 960, height: H, overflow: collapse > 0 ? "visible" : "hidden" }}>
            <div style={{ position: "absolute", left: 540 + inP * 1100, top: 540, transform: `scale(${1 - collapse * 0.75}) rotate(-20deg)`, filter: flt("s6", inP * 40), opacity: 1 - collapse }}>
              <div style={{ position: "absolute", left: -(4 * CW + 3 * G) / 2, top: -(4 * CH + 3 * G) / 2 + 260 - scroll * 520 }}>
                {GRID_MAP.map((row, r) => row.map((k, col) => k && k !== "G14" && (
                  <div key={k} style={{ position: "absolute", left: col * (CW + G), top: r * (CH + G) + (col % 2) * 100 }}>
                    <DesignedCard c={GRID[k]} w={CW} />
                  </div>
                )))}
              </div>
            </div>
          </div>
        </>
      )}
      {f >= t(12.4) && (
        <>
          <div style={{ position: "absolute", left: famX - famW / 2, top: famY - famH / 2, width: famW, height: famH, borderRadius: interpolate(shrink, [0, 1], [28, 36]), overflow: "hidden", transform: `rotate(${famRot}deg)`, boxShadow: "0 30px 70px rgba(42,35,27,.22)", background: MOCHA, opacity: ip(f, 12.4, 12.55) }}>
            <Img src={img("group-v2.jpg")} style={{ ...fill, opacity: interpolate(shrink, [0.55, 0.95], [1, 0], C), transform: `scale(${interpolate(f, [t(12.9), t(14.1)], [1, 1.09], C)})` }} />
          </div>
          <div style={{ position: "absolute", top: 70, width: W, textAlign: "center", ...CB, fontSize: 120, lineHeight: 1, color: INK, opacity: famText, transform: `translateY(${(1 - famText) * 26}px)`, filter: `blur(${(1 - famText) * 12}px)` }}>For us. For <i style={{ color: TERRA }}>all.</i></div>
          <div style={{ position: "absolute", top: 862, width: W, textAlign: "center", fontFamily: "Signature", fontSize: 50, lineHeight: 1.15, color: MOCHA, opacity: sig }}>Until tonight,<br />Dr. Yumna Aboughaly</div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ── SCENE 7 · end card on the lounge (reference 13.10–15.06, shifted by +2.3 s; icon 156 at y 340–496, tagline y 580, button y 656–726) ── */
const Scene7: React.FC<{ f: number }> = ({ f }) => {
  const o = END;
  if (f < t(14.1)) return null;
  const sq = 156, cy = 418;
  const bg = ip(f, 14.1, 14.45, 0, 1, Easing.linear);
  const iconIn = ip(f, 14.3, 14.42);
  const bump = interpolate(f, [t(13.25 + o), t(13.32 + o), t(13.4 + o)], [1, 1.08, 1], C);
  const slide = ip(f, 13.4 + o, 13.65 + o);
  const logoW = 560, groupW = sq + 40 + logoW;
  const iconX = interpolate(slide, [0, 1], [W / 2 - sq / 2, W / 2 - groupW / 2]);
  const btn = ip(f, 13.8 + o, 13.95 + o);
  const cur = ip(f, 14.0 + o, 14.25 + o);
  const press = interpolate(f, [t(14.3 + o), t(14.36 + o), t(14.45 + o)], [1, 0.92, 1], C);
  const ring = ip(f, 14.32 + o, 14.7 + o, 0, 1, Easing.out(Easing.quad));
  const bx = 858, by = 691;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: bg }}>
        <Img src={img("hero-room-hq.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", filter: "blur(8px)", transform: "scale(1.04)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(254,252,244,.9) 0%, rgba(254,252,244,.78) 45%, rgba(254,252,244,.35) 100%)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: iconX + sq + 40, top: cy - 110, width: logoW * slide, height: 220, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <Img src={img("logo-mocha.svg")} style={{ width: logoW, flexShrink: 0, transform: `translateX(${(1 - slide) * -logoW * 0.6}px)` }} />
      </div>
      <div style={{ position: "absolute", left: iconX, top: cy - sq / 2, width: sq, height: sq, borderRadius: 38, background: MOCHA, transform: `scale(${bump})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 34px rgba(107,78,55,.3)", opacity: ip(f, 14.35, 14.42, 0, 1, Easing.linear) }}>
        <svg width={sq * 0.86} height={sq * 0.86} viewBox="0 0 512 512" style={{ opacity: iconIn, transform: `scale(${0.6 + iconIn * 0.4})` }}><path d={O_PATH} fill={CREAM} /></svg>
      </div>
      <BlurIn f={f} at={13.55 + o} style={{ position: "absolute", top: 545, width: W, textAlign: "center", ...CB, fontSize: 66, lineHeight: 1 }}>Oral care is the new <i style={{ color: TERRA }}>skincare.</i></BlurIn>
      <div style={{ position: "absolute", left: 0, top: by - 35, width: W, display: "flex", justifyContent: "center", alignItems: "center", gap: 28, opacity: btn, filter: `blur(${(1 - btn) * 10}px)` }}>
        <div style={{ position: "relative", background: MOCHA, color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 26, letterSpacing: 3, padding: "18px 36px", borderRadius: 50, transform: `scale(${press})` }}>
          STEP INSIDE →
          <div style={{ position: "absolute", inset: -ring * 26, borderRadius: 60, border: `3px solid ${MOCHA}`, opacity: ring > 0 ? 1 - ring : 0 }} />
        </div>
      </div>
      {/* her decision 2 Dec (option C): the address as big as the wordmark, own line under the button, enters with the button */}
      <div style={{ position: "absolute", left: 0, top: by + 62, width: W, textAlign: "center", ...CB, fontSize: 72, lineHeight: 1, color: MOCHA, opacity: btn, transform: `translateY(${(1 - btn) * 26}px)`, filter: `blur(${(1 - btn) * 10}px)` }}>orarito.app</div>
      {f >= t(14.0 + o) && (
        <svg width="48" height="48" viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(cur, [0, 1], [bx + 360, bx + 10]), top: interpolate(cur, [0, 1], [by + 300, by + 4]), transform: `scale(${press})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.25))" }}>
          <path d="M4 2l15 9-6.5 1.4L16 20l-2.6 1.2-3.6-7.6L4 18z" fill={INK} stroke={CREAM} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

// her note 2 Dec ("lag, very slow"): the stills held still between moves. A slow push per scene keeps every frame moving.
const SEG = [0, 3.5, 9.34, 11.17, 13.1];
const drift = (f: number) => {
  const s = f / L3_FPS;
  if (s >= 13.1) return 1 + 0.035 * Math.max(0, 1 - (s - 13.1) / 1.0); // family: eases back to 1 so it lands exactly on the end-card square
  let i = 0;
  while (i < SEG.length - 1 && s >= SEG[i + 1]) i++;
  if (i >= SEG.length - 1) return 1;
  const p = (s - SEG[i]) / (SEG[i + 1] - SEG[i]);
  return 1 + 0.035 * p;
};
export const LaunchFull3: React.FC<{ s6?: string[]; s6Size?: number }> = ({ s6 = ["Orarito is the", "oral care guide for", "every chapter of", "a woman’s *life.*"], s6Size = 112 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <Img src={img("leaf-bg.jpg")} style={{ position: "absolute", width: W, height: H, objectFit: "cover" }} />
      <Glow y={820} />
      <Blur id="s1push" x={ip(f, 3.2, 3.5, 0, 26, easeIn)} y={ip(f, 3.2, 3.5, 0, 26, easeIn)} />
      <AbsoluteFill style={{ transform: `scale(${drift(f)})` }}>
      {f < t(3.55) && <Scene1 f={f} a="The new" b="beauty" m="Ritual is happening" c="in your" />}
      <Scenes234 f={f} />
      <Scene5 f={f} />
      <Scene6AndFamily f={f} s6={s6} s6Size={s6Size} />
      </AbsoluteFill>
      {/* her decision 2 Dec (option C): corner link, still (outside drift/whip), until the end card comes in */}
      <div style={{ position: "absolute", left: 56, bottom: 44, fontFamily: "SourceSans", fontWeight: 600, fontSize: 28, letterSpacing: 2, color: MOCHA, opacity: 0.85 * ip(f, 14.1, 14.3, 1, 0, Easing.linear), zIndex: 50 }}>orarito.app</div>
      <Scene7 f={f} />
    </AbsoluteFill>
  );
};
