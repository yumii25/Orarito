import { AbsoluteFill, Img, OffthreadVideo, Sequence, Audio, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import TL from "./teaser-v4-timeline.json";
import { EndCard } from "./OraritoTeaser";

// Orarito teaser v5: room · mirror · tray insert · every age (smooth slow push) · boutique · ORARITO pouch · end card. Sound designed in code.
const FPS = TL.fps;
const T = TL.dissolve;
const INK = "#2A231B";
const MOCHA = "#6B4E37";
type PartJ = (number | string)[];
type SegJ = { id: string; kind: string; src?: string; len?: number; push?: number[]; grade?: string; parts?: PartJ[]; in: string };
const SEGS = TL.segs as SegJ[];

const partFrames = (p: PartJ) => (typeof p[0] === "string" ? Math.round(((p[2] as number) - (p[1] as number)) / (p[3] as number) * FPS) : Math.round(((p[1] as number) - (p[0] as number)) / (p[2] as number) * FPS));
const segLen = (s: SegJ) => (s.kind === "video" ? (s.parts as PartJ[]).reduce((n, p) => n + partFrames(p), 0) : (s.len as number));
export const starts: number[] = [];
{
  let t = 0;
  SEGS.forEach((s, i) => {
    if (i > 0 && s.in === "dissolve") t -= T;
    starts.push(t);
    t += segLen(s);
  });
}
export const v4Frames = starts[starts.length - 1] + segLen(SEGS[SEGS.length - 1]);
export const V4FPS = FPS;

const ease = Easing.bezier(0.42, 0, 0.58, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fill: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

const Parts: React.FC<{ s: SegJ }> = ({ s }) => {
  let at = 0;
  return (
    <>
      {(s.parts as PartJ[]).map((p, k) => {
        const d = partFrames(p);
        const own = typeof p[0] === "string";
        const src = own ? (p[0] as string) : (s.src as string);
        const from = own ? (p[1] as number) : (p[0] as number);
        const rate = own ? (p[3] as number) : (p[2] as number);
        const el = (
          <Sequence key={k} from={at} durationInFrames={d}>
            <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted style={fill} />
          </Sequence>
        );
        at += d;
        return el;
      })}
    </>
  );
};

const Seg: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const s = SEGS[i];
  const len = segLen(s);
  const local = f - starts[i];
  const dis = i > 0 && s.in === "dissolve";
  const inP = dis ? interpolate(local, [0, T], [0, 1], { ...clamp, easing: ease }) : 1;
  let scale = dis ? interpolate(local, [0, T + 24], [1.04, 1], { ...clamp, easing: ease }) : 1;
  if (s.kind === "still" && s.push) scale = interpolate(local, [0, len], [s.push[0], s.push[1]], { ...clamp, easing: ease });
  const blur = dis ? 1.5 * (1 - inP) : 0;
  return (
    <Sequence from={starts[i]} durationInFrames={len}>
      <AbsoluteFill style={{ opacity: inP, transform: `scale(${scale})`, filter: `blur(${blur}px) ${s.grade ?? ""}` }}>
        {s.kind === "video" ? <Parts s={s} /> : null}
        {s.kind === "still" ? <Img src={staticFile(s.src as string)} style={fill} /> : null}
        {s.kind === "card" ? <EndCard variant="terracotta" /> : null}
      </AbsoluteFill>
    </Sequence>
  );
};

// super placed in the empty part of each frame, no band behind it; a soft cream glow keeps it readable
const Super: React.FC<{ id: string; delay: number; out: number; pos: React.CSSProperties; children: React.ReactNode }> = ({ id, delay, out, pos, children }) => {
  const f = useCurrentFrame();
  const i = SEGS.findIndex((s) => s.id === id);
  const a = starts[i] + delay;
  const b = starts[i] + segLen(SEGS[i]) - out;
  if (f < a || f > b) return null;
  const op = interpolate(f, [a, a + 30, b - 14, b], [0, 1, 1, 0], clamp);
  const y = interpolate(f, [a, a + 30], [18, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", ...pos, opacity: op, transform: `translateY(${y}px)`, fontFamily: "Cormorant", color: INK, textShadow: "0 0 18px rgba(254,252,244,.9), 0 0 4px rgba(254,252,244,.8)" }}>{children}</div>
  );
};
const It: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontStyle: "italic", color: MOCHA }}>{children}</span>;

export const OraritoTeaserV4: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    {SEGS.map((_, i) => <Seg key={i} i={i} />)}
    <Super id="room" delay={8} out={46} pos={{ left: 0, right: 0, bottom: 56, textAlign: "center" }}>
      <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: "0.42em" }}>THE NEW BEAUTY RITUAL</div>
    </Super>
    <Super id="mirror" delay={50} out={20} pos={{ right: 64, bottom: 30, textAlign: "right" }}>
      <div style={{ fontSize: 44, fontWeight: 500 }}>It begins with a <It>smile.</It></div>
    </Super>
    <Super id="women" delay={20} out={150} pos={{ left: 0, right: 0, top: 40, textAlign: "center" }}>
      <div style={{ fontSize: 50, fontWeight: 500 }}>Every age. One <It>ritual.</It></div>
    </Super>
    <Super id="women" delay={160} out={50} pos={{ right: 44, top: 118, textAlign: "right" }}>
      <div style={{ fontSize: 40, fontWeight: 500, lineHeight: 1.15 }}>Not more years.<br />More years <It>smiling.</It></div>
    </Super>
    <Audio src={staticFile("orarito/teaser-v4-sound.wav")} />
  </AbsoluteFill>
);
