// Orarito launch ad (teaser) · vertical 1080x1920, 60 fps.
// Motion, speed and timing copied from the ViralGrow reference
// (docs/references/launch-ad/viralgrow-reference-15s.mp4, breakdown in docs/05-content/reel-app-motion-1dec.md).
// Scene 1 only for now (3-second test, her approval gate 1).
import React from "react";
import { AbsoluteFill, Img, interpolate, Easing, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";

export const LA_FPS = 60;
export const laTestFrames = Math.round(3.5 * LA_FPS);

const CREAM = "#FEFCF4";
const INK = "#2A231B";
const MOCHA = "#6B4E37";
const TERRA = "#7F4726";
const SAGE = "#969D7D"; // site sage green
const KHAKI = "#D2CEAB"; // site khaki
const LINEN = "#F1EFE4";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });

const W = 1080;
const H = 1920;
const t = (s: number) => s * LA_FPS;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

// Directional blur (the reference's motion blur) as an SVG filter.
const Blur: React.FC<{ id: string; x: number; y: number }> = ({ id, x, y }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={`${Math.max(0, x)} ${Math.max(0, y)}`} />
    </filter>
  </svg>
);

const FACES = [
  { src: "launch/teen-braces-01.jpg", pos: "50% 24%", zoom: 1.5 },
  { src: "launch/hijabi-closeup-01.jpg", pos: "61% 32%", zoom: 2.0 },
  { src: "launch/keep-teeth-70s-01.jpg", pos: "52% 22%", zoom: 1.7 },
  { src: "launch/longevity-60s-01.jpg", pos: "52% 24%", zoom: 1.6 },
];

// World layout (final, settled positions).
const PILL_W = 236;
const PILL_H = 84;
const FACE = 68;
const FACE_STEP = 48;
const L1_Y = 840; // baseline row of line 1 (centre)
const FONT = 96;

const QUESTIONS = [
  "Why do my gums bleed when I brush?",
  "Which toothpaste should I take home?",
  "Electric or manual?",
  "Is this normal?",
];
// Roll times (s): the reference changes the last word at 1.85, 2.05, 2.35 and settles black at 2.5.
const ROLLS = [1.85, 2.05, 2.35];
const ROLL_DUR = 0.12;

const Face: React.FC<{ i: number; f: number; order: number[] }> = ({ i, f, order }) => {
  const pops = [0.66, 0.74, 0.82, 0.9];
  const p = interpolate(f, [t(pops[i]), t(pops[i] + 0.09), t(pops[i] + 0.16)], [0, 1.12, 1], clamp);
  const face = FACES[order[i]];
  return (
    <div
      style={{
        position: "absolute",
        left: 8 + i * FACE_STEP,
        top: (PILL_H - FACE) / 2,
        width: FACE,
        height: FACE,
        borderRadius: "50%",
        overflow: "hidden",
        border: `3px solid ${CREAM}`,
        boxShadow: "0 2px 6px rgba(42,35,27,.18)",
        transform: `scale(${p})`,
        zIndex: 10 - i,
        background: "#ddd",
      }}
    >
      <Img
        src={staticFile(face.src)}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: face.pos, transform: `scale(${face.zoom})`, transformOrigin: face.pos }}
      />
    </div>
  );
};

const Pill: React.FC<{ f: number }> = ({ f }) => {
  // 0.00–0.50 dot (appears, halo grows, pulses smaller) · 0.50–0.60 stretches into the pill · 0.60 white pill.
  const dotR = interpolate(f, [0, t(0.1), t(0.2), t(0.3), t(0.42)], [1, 9, 11, 9, 7], clamp);
  const halo = interpolate(f, [t(0.12), t(0.22), t(0.34), t(0.42)], [0, 22, 30, 0], clamp);
  const haloOp = interpolate(f, [t(0.12), t(0.22), t(0.34), t(0.42)], [0, 0.35, 0.18, 0], clamp);
  const stretch = interpolate(f, [t(0.45), t(0.58)], [0, 1], { ...clamp, easing: ease });
  const white = interpolate(f, [t(0.52), t(0.6)], [0, 1], clamp);
  const sharp = interpolate(f, [t(0.5), t(0.6)], [10, 0], clamp);
  // faces swap once (~2.8 s in the reference): the same 4 faces change places, no new photo.
  const swap = f >= t(2.8);
  const order = swap ? [3, 0, 1, 2] : [0, 1, 2, 3];
  if (stretch <= 0) {
    return (
      <div style={{ position: "absolute", left: -dotR, top: -dotR }}>
        <div style={{ position: "absolute", left: dotR - (dotR + halo), top: dotR - (dotR + halo), width: (dotR + halo) * 2, height: (dotR + halo) * 2, borderRadius: "50%", background: MOCHA, opacity: haloOp }} />
        <div style={{ width: dotR * 2, height: dotR * 2, borderRadius: "50%", background: MOCHA, position: "relative" }} />
      </div>
    );
  }
  const w = interpolate(stretch, [0, 1], [dotR * 2, PILL_W]);
  const h = interpolate(stretch, [0, 1], [dotR * 2, PILL_H]);
  const bg = white >= 1 ? CREAM : `rgba(${Math.round(interpolate(white, [0, 1], [210, 254]))},${Math.round(interpolate(white, [0, 1], [206, 252]))},${Math.round(interpolate(white, [0, 1], [171, 244]))},1)`;
  return (
    <div style={{ position: "absolute", left: -w / 2, top: -h / 2, width: w, height: h }}>
      <Blur id="pillblur" x={sharp} y={sharp * 0.3} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: h / 2,
          background: bg,
          boxShadow: white > 0.5 ? "0 10px 30px rgba(42,35,27,.10), 0 2px 6px rgba(42,35,27,.06)" : "none",
          filter: sharp > 0.2 ? "url(#pillblur)" : undefined,
          overflow: "hidden",
        }}
      >
        {white >= 1 && FACES.map((_, i) => <Face key={i} i={i} f={f} order={order} />)}
      </div>
    </div>
  );
};

export const LaunchAd: React.FC = () => {
  const f = useCurrentFrame();

  // CAMERA. 0–1.0 s: zoomed in ~2.05x on the dot/pill (centre of frame).
  // 1.00–1.35 s: zooms out to the full sentence while the words whip in from the right.
  // 3.20–3.50 s: the headline pushes toward the camera and blurs out.
  const zoomOut = interpolate(f, [t(1.0), t(1.35)], [0, 1], { ...clamp, easing: ease });
  const push = interpolate(f, [t(3.2), t(3.5)], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const s = interpolate(zoomOut, [0, 1], [2.05, 1]) * interpolate(push, [0, 1], [1, 1.35]);

  // Line 1 = "With [pill] the questions": measured widths keep the pill in the sentence.
  const withW = 212; // "With" at 96px (188) + gap
  const restW = 528; // gap + "the questions" at 96px (504)
  const lineW = withW + PILL_W + restW;
  const lineX0 = (W - lineW) / 2;
  const pillCx = lineX0 + withW + PILL_W / 2;
  const pillCy = L1_Y;

  // focus point moves from the pill to the frame centre as we zoom out
  const fx = interpolate(zoomOut, [0, 1], [pillCx, W / 2]);
  const fy = interpolate(zoomOut, [0, 1], [pillCy, L1_Y + 90]);
  const camX = W / 2 - fx * s;
  const camY = (L1_Y + 90) - fy * s + interpolate(zoomOut, [0, 1], [H / 2 - (L1_Y + 90), 0]);

  // words of line 1 whip in from the right (1.00–1.18 s) with strong horizontal blur
  const whip = interpolate(f, [t(1.0), t(1.18)], [1, 0], { ...clamp, easing: ease });
  const wordsX = whip * 420;
  const wordsBlur = whip * 40 + interpolate(f, [t(1.18), t(1.3)], [6, 0], clamp) * (whip === 0 ? 1 : 0);
  const wordsOp = interpolate(f, [t(0.98), t(1.04)], [0, 1], clamp);

  // lines 2–3 rise in with blur (1.35–1.60 s)
  const rise = interpolate(f, [t(1.35), t(1.6)], [0, 1], { ...clamp, easing: ease });

  // rolling question
  let qi = 0;
  ROLLS.forEach((r) => { if (f >= t(r)) qi++; });
  const lastRoll = qi > 0 ? ROLLS[qi - 1] : -1;
  const rollP = lastRoll < 0 ? 1 : interpolate(f, [t(lastRoll), t(lastRoll + ROLL_DUR)], [0, 1], { ...clamp, easing: ease });
  const settledBlack = interpolate(f, [t(2.45), t(2.55)], [0, 1], clamp);

  const pushBlur = push * 26;
  const pushOp = interpolate(push, [0.4, 1], [1, 0], clamp);

  const textBase: React.CSSProperties = { fontFamily: "Cormorant", fontWeight: 400, fontSize: FONT, color: INK, lineHeight: 1, whiteSpace: "nowrap", position: "absolute" };

  return (
    <AbsoluteFill style={{ background: CREAM }}>
      {/* paper texture B + the reference's soft glow at the bottom centre */}
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
      <div style={{ position: "absolute", left: W / 2 - 380, top: H - 330, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
      <div style={{ position: "absolute", left: W / 2 - 300, top: -260, width: 600, height: 340, borderRadius: "50%", background: KHAKI, filter: "blur(110px)", opacity: 0.7 }} />

      <Blur id="wordsblur" x={wordsBlur} y={0} />
      <Blur id="pushblur" x={pushBlur} y={pushBlur} />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: H,
          transformOrigin: "0 0",
          transform: `translate(${camX}px, ${camY}px) scale(${s})`,
          filter: pushBlur > 0.3 ? "url(#pushblur)" : undefined,
          opacity: pushOp,
        }}
      >
        {/* line 1 */}
        <div style={{ opacity: wordsOp, transform: `translateX(${wordsX}px)`, filter: wordsBlur > 0.3 ? "url(#wordsblur)" : undefined }}>
          <div style={{ ...textBase, left: lineX0, top: L1_Y - FONT * 0.55 }}>With</div>
          <div style={{ ...textBase, left: lineX0 + withW + PILL_W + 24, top: L1_Y - FONT * 0.55 }}>the questions</div>
        </div>
        <div style={{ position: "absolute", left: pillCx, top: pillCy }}>
          <Pill f={f} />
        </div>

        {/* line 2 */}
        <div
          style={{
            ...textBase,
            left: 0,
            width: W,
            textAlign: "center",
            top: L1_Y + 70,
            opacity: rise,
            transform: `translateY(${(1 - rise) * 40}px)`,
            filter: `blur(${(1 - rise) * 14}px)`,
          }}
        >
          women ask <span style={{ fontStyle: "italic", color: TERRA }}>quietly.</span>
        </div>

        {/* line 3: the real questions roll like the reference's last word */}
        <div style={{ position: "absolute", left: 0, width: W, top: L1_Y + 190, height: 90, overflow: "hidden", opacity: rise, transform: `translateY(${(1 - rise) * 40}px)`, filter: `blur(${(1 - rise) * 14}px)` }}>
          {qi > 0 && rollP < 1 && (
            <div style={{ ...textBase, fontSize: 62, fontStyle: "italic", color: MOCHA, opacity: 0.55 * (1 - rollP), left: 0, width: W, textAlign: "center", top: 10 - rollP * 60, filter: `blur(${rollP * 8}px)` }}>
              {QUESTIONS[qi - 1]}
            </div>
          )}
          <div
            style={{
              ...textBase,
              fontSize: 62,
              fontStyle: "italic",
              color: qi === 3 && settledBlack > 0 ? INK : MOCHA,
              opacity: qi === 3 ? interpolate(settledBlack, [0, 1], [0.6, 1]) : 0.6,
              left: 0,
              width: W,
              textAlign: "center",
              top: 10 + (1 - rollP) * 60,
              filter: `blur(${(1 - rollP) * 8}px)`,
            }}
          >
            {QUESTIONS[qi]}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
