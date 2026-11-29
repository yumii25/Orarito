import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { loadFont } from "@remotion/fonts";

// Orarito teaser v1 · 16:9 · 24 fps · silent. Vogue-style supers (PROPOSAL copy, waits her yes).
export const TFPS = 24;
const T = 48; // approved slow spa dissolve, 2 s
const MOCHA = "#6B4E37";
const INK = "#2A231B";
const LINEN = "#F1EFE4";

for (const [w, s] of [["400", "normal"], ["500", "normal"], ["400", "italic"], ["500", "italic"]] as const) {
  loadFont({ family: "Cormorant", url: staticFile(`fonts/cormorant-garamond-latin-${w}-${s}.woff2`), weight: w, style: s });
}

type Part = { from: number; to: number; rate: number }; // source seconds
type Seg =
  | { kind: "video"; src: string; parts: Part[]; len: number; grade?: string }
  | { kind: "card"; len: number };
const vlen = (parts: Part[]) => parts.reduce((n, p) => n + Math.round(((p.to - p.from) / p.rate) * TFPS), 0);
const v = (src: string, parts: Part[], grade?: string): Seg => ({ kind: "video", src, parts, len: vlen(parts), grade });
const SEGS: Seg[] = [
  // room: 18% darker so it matches the other scenes (measured luminance 180 vs 145–154)
  v("orarito/clip1.mp4", [{ from: 0, to: 5, rate: 1 }], "brightness(0.86) contrast(1.03)"),
  v("orarito/clip2.mp4", [{ from: 2, to: 8, rate: 1 }]), // mirror
  // every age: the fast push-in to the woman in her 60s (4.4–5.6 s) slowed to 0.4x, so it glides
  v("orarito/clip3.mp4", [{ from: 0.5, to: 4.4, rate: 1 }, { from: 4.4, to: 5.6, rate: 0.4 }, { from: 5.6, to: 7.6, rate: 1 }, { from: 7.6, to: 8, rate: 0.2 }]), // last 0.4 s slowed under the dissolve so her smile to camera stays clean
  // boutique: last second (sign still whole) eases into slow motion instead of a freeze
  v("orarito/clip4-booth.mp4", [{ from: 0, to: 5.9, rate: 1 }, { from: 5.9, to: 6.9, rate: 0.5 }]),
  { kind: "card", len: 108 },
];
// start of each segment (videos dissolve into each other; the hold follows the booth with no dissolve)
const starts: number[] = [];
{
  let t = 0;
  SEGS.forEach((s, i) => {
    starts.push(t);
    const next = SEGS[i + 1];
    const overlap = !next ? 0 : T;
    t += s.len - overlap;
  });
}
export const teaserFrames = starts[starts.length - 1] + SEGS[SEGS.length - 1].len;

const ease = Easing.bezier(0.42, 0, 0.58, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fill: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

const Parts: React.FC<{ src: string; parts: Part[] }> = ({ src, parts }) => {
  let at = 0;
  return (
    <>
      {parts.map((p, k) => {
        const d = Math.round(((p.to - p.from) / p.rate) * TFPS);
        const el = (
          <Sequence key={k} from={at} durationInFrames={d}>
            <OffthreadVideo src={staticFile(src)} startFrom={Math.round(p.from * TFPS)} playbackRate={p.rate} muted style={fill} />
          </Sequence>
        );
        at += d;
        return el;
      })}
    </>
  );
};

const Clip: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const s = SEGS[i];
  const start = starts[i];
  const local = f - start;
  const fadeIn = i > 0;
  const inP = fadeIn ? interpolate(local, [0, T], [0, 1], { ...clamp, easing: ease }) : 1;
  const scale = fadeIn ? interpolate(local, [0, T + 24], [1.04, 1], { ...clamp, easing: ease }) : 1;
  const blur = fadeIn ? 1.5 * (1 - inP) : 0;
  const grade = s.kind === "video" && s.grade ? s.grade : "";
  return (
    <Sequence from={start} durationInFrames={s.len}>
      <AbsoluteFill style={{ opacity: inP, transform: `scale(${scale})`, filter: `blur(${blur}px) ${grade}` }}>
        {s.kind === "video" ? <Parts src={s.src} parts={s.parts} /> : <EndCard variant="terracotta" />}
      </AbsoluteFill>
    </Sequence>
  );
};

// one super: rises 18 px and fades in over 1.25 s (SAMA timing), holds, fades out before the next dissolve
const Super: React.FC<{ seg: number; children: React.ReactNode; delay?: number }> = ({ seg, children, delay = 18 }) => {
  const f = useCurrentFrame();
  const a = starts[seg] + delay;
  const b = starts[seg] + SEGS[seg].len - T - 6;
  const op = interpolate(f, [a, a + 30, b - 14, b], [0, 1, 1, 0], clamp);
  const y = interpolate(f, [a, a + 30], [18, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < a || f > b) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 54 }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 190, background: "linear-gradient(to top, rgba(241,239,228,.72), rgba(241,239,228,0))", opacity: op }} />
      <div style={{ opacity: op, transform: `translateY(${y}px)`, fontFamily: "Cormorant", color: INK, textAlign: "center", position: "relative" }}>{children}</div>
    </AbsoluteFill>
  );
};
const Line: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 46, fontWeight: 500, letterSpacing: "0.01em" }}>{children}</div>;
const It: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontStyle: "italic", color: MOCHA }}>{children}</span>;


// soft olive-leaf shadow, as if the sun behind a window branch falls on the linen (top-left, never over the text)
const LeafShadow: React.FC<{ f: number }> = ({ f }) => {
  const sway = Math.sin((f / 72) * Math.PI * 2) * 2.5; // ~3 s per sway, ±2.5°
  const drift = Math.sin((f / 110) * Math.PI * 2) * 6; // tiny air movement
  const leaves: { t: number; side: number; len: number }[] = [];
  for (let k = 0; k < 14; k++) leaves.push({ t: 0.06 + k * 0.066 + ((k * 7) % 5) * 0.004, side: k % 2 ? 1 : -1, len: 62 + ((k * 37) % 30) });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0, filter: "blur(8px)", opacity: 0.14 }}>
        <g transform={`translate(${-40 + drift} ${-60}) rotate(${28 + sway} 0 0)`}>
          {[0, 1].map((b) => (
            <g key={b} transform={b ? "translate(140 -30) rotate(-22) scale(.8)" : ""}>
              <path d="M0 0 Q 260 40 560 120" stroke="#3B2A1C" strokeWidth="5" fill="none" />
              {leaves.map((l, i) => {
                const x = 560 * l.t, y = 120 * l.t * l.t + 40 * l.t;
                const stem = (Math.atan2(240 * l.t + 40, 560) * 180) / Math.PI; // stem direction
                const a = stem + l.side * (28 + ((i * 13) % 14)); // olive leaves point toward the tip
                const r = (a * Math.PI) / 180;
                const cx = x + Math.cos(r) * (l.len / 2), cy = y + Math.sin(r) * (l.len / 2);
                return <ellipse key={i} cx={cx} cy={cy} rx={l.len / 2} ry={6 + (i % 3)} fill="#3B2A1C" transform={`rotate(${a} ${cx} ${cy})`} />;
              })}
            </g>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<{ variant?: "linen" | "terracotta" | "sand" }> = ({ variant = "linen" }) => {
  const bg = variant === "sand" ? "#B18D6C" : LINEN;
  const accent = variant === "terracotta" ? "#7F4726" : variant === "sand" ? INK : MOCHA;
  const f = useCurrentFrame(); // local to the card's Sequence
  const up = (d: number) => ({
    opacity: interpolate(f, [d, d + 20], [0, 1], clamp),
    transform: `translateY(${interpolate(f, [d, d + 20], [16, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`,
  });
  return (
    <AbsoluteFill style={{ background: bg, justifyContent: "center", alignItems: "center", fontFamily: "Cormorant", color: INK, transform: `scale(${interpolate(f, [0, 84], [1, 1.02], clamp)})` }}>
      {variant !== "sand" ? <LeafShadow f={f} /> : null}
      <div style={{ textAlign: "center", display: "grid", gap: 14 }}>
        <div style={{ ...up(2), fontSize: 112, fontWeight: 400, letterSpacing: "0.02em", lineHeight: 1 }}>Orarito</div>
        <div style={{ ...up(8), display: "flex", alignItems: "center", gap: 16, justifyContent: "center", fontSize: 17, fontWeight: 500, letterSpacing: "0.38em", color: accent }}>
          <span style={{ width: 44, height: 1, background: accent, opacity: 0.6 }} />ORAL SKINCARE · LONGEVITY<span style={{ width: 44, height: 1, background: accent, opacity: 0.6 }} />
        </div>
        <div style={{ ...up(16), fontSize: 34, fontStyle: "italic", color: accent, marginTop: 10 }}>Coming soon</div>
      </div>
    </AbsoluteFill>
  );
};

export const OraritoTeaser: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    {SEGS.map((_, i) => <Clip key={i} i={i} />)}
    <Super seg={0} delay={10}><div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "0.42em" }}>THE NEW BEAUTY RITUAL</div></Super>
    <Super seg={1} delay={40}><Line>It begins with a <It>smile.</It></Line></Super>
    <Super seg={2} delay={56}><Line>Every age. One <It>ritual.</It></Line></Super>
  </AbsoluteFill>
);
