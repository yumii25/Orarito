import { AbsoluteFill, Audio, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { loadFont } from "@remotion/fonts";

// Orarito ad final: the joined 1080p film + the approved lines, each in the empty space of its shot.
export const AD_FPS = 24;
export const adFrames = 577;
const INK = "#2A231B";
const MOCHA = "#6B4E37";
for (const [w, s] of [["500", "normal"], ["500", "italic"]] as const) {
  loadFont({ family: "Cormorant", url: staticFile(`fonts/cormorant-garamond-latin-${w}-${s}.woff2`), weight: w, style: s });
}
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Line: React.FC<{ a: number; b: number; pos: React.CSSProperties; children: React.ReactNode }> = ({ a, b, pos, children }) => {
  const f = useCurrentFrame() / AD_FPS;
  if (f < a || f > b) return null;
  const op = interpolate(f, [a, a + 1.0, b - 0.5, b], [0, 1, 1, 0], clamp);
  const y = interpolate(f, [a, a + 1.25], [26, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", ...pos, opacity: op, transform: `translateY(${y}px)`, fontFamily: "Cormorant", fontWeight: 500, color: INK, textShadow: "0 0 26px rgba(254,252,244,.9), 0 0 6px rgba(254,252,244,.8)" }}>{children}</div>
  );
};
const It: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontStyle: "italic", color: MOCHA }}>{children}</span>;

export const OraritoAdFinal: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <OffthreadVideo src={staticFile("orarito/ad-final-base.mp4")} muted style={{ width: "100%", height: "100%" }} />
    <Audio src={staticFile("orarito/ad-music.wav")} />
    <Line a={0.4} b={2.9} pos={{ left: 0, right: 0, bottom: 84, textAlign: "center" }}>
      <div style={{ fontSize: 36, letterSpacing: "0.42em" }}>THE NEW BEAUTY RITUAL</div>
    </Line>
    <Line a={5.2} b={7.35} pos={{ right: 96, bottom: 46, textAlign: "right" }}>
      <div style={{ fontSize: 66 }}>It begins with a <It>smile.</It></div>
    </Line>
    <Line a={7.75} b={9.45} pos={{ left: 0, right: 0, top: 60, textAlign: "center" }}>
      <div style={{ fontSize: 72 }}>Every age. One <It>ritual.</It></div>
    </Line>
    <Line a={11.3} b={13.7} pos={{ right: 66, top: 177, textAlign: "right" }}>
      <div style={{ fontSize: 60, lineHeight: 1.15 }}>Not more years.<br />More years <It>smiling.</It></div>
    </Line>
  </AbsoluteFill>
);
