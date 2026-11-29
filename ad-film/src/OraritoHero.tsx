import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";

// Orarito hero v3 (full loop): room → mirror → every age → back to room.
// Every join = the approved slow spa dissolve (2 s, gentle forward drift, a whisper of blur). 24 fps, 1280x720.
export const FPS = 24;
const T = 48; // dissolve: 2 s

type Seg = { src: string; from: number; len: number }; // in frames, of the source clip
const S1: Seg = { src: "orarito/clip1.mp4", from: 0, len: 5 * FPS }; // room 0–5 s
const S2: Seg = { src: "orarito/clip2.mp4", from: 2 * FPS, len: 6 * FPS }; // mirror 2–8 s
const S3: Seg = { src: "orarito/clip3.mp4", from: 12, len: 7.5 * FPS }; // every age 0.5–8 s

// timeline: the film starts T frames into clip 1, so its very first frame equals the frame
// the last dissolve lands on → seamless loop.
const a1 = -T; // clip 1 starts before 0 (its first T frames are shown at the end instead)
const a2 = a1 + S1.len - T;
const a3 = a2 + S2.len - T;
const HOLD = 18; // 0.75 s: her smile to camera stays clean before the loop dissolve
const aLoop = a3 + S3.len + HOLD; // clip 1 again, its first T frames, over a held last frame of clip 3
export const heroFrames = aLoop + T;

const HeldSmile: React.FC = () => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [a3 + S3.len, heroFrames], [1, 1.03], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Sequence from={a3 + S3.len} durationInFrames={HOLD + T}>
      <AbsoluteFill style={{ transform: `scale(${sc})` }}>
        <Img src={staticFile("orarito/clip3-last.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
    </Sequence>
  );
};

const ease = Easing.bezier(0.42, 0, 0.58, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fill: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

const Layer: React.FC<{ seg: Seg; start: number; len: number; fadeIn: boolean; fadeOut: boolean; offset?: number; still?: boolean }> = ({ seg, start, len, fadeIn, fadeOut, offset = 0, still = false }) => {
  const f = useCurrentFrame(); // global frame
  const local = f - start;
  const inP = fadeIn ? interpolate(local, [0, T], [0, 1], { ...clamp, easing: ease }) : 1;
  const outP = fadeOut ? interpolate(local, [len - T, len], [0, 1], { ...clamp, easing: ease }) : 0;
  const scale = still ? 1 : (fadeIn ? interpolate(local, [0, T + 24], [1.04, 1], { ...clamp, easing: ease }) : 1) * (1 + 0.04 * outP);
  const blur = still ? 1.5 * (1 - inP) : (fadeIn ? 1.5 * (1 - inP) : 0) + 1.5 * outP;
  const visibleFrom = Math.max(0, start);
  const skip = visibleFrom - start; // frames of this layer cut off before 0
  return (
    <Sequence from={visibleFrom} durationInFrames={len - skip}>
      <AbsoluteFill style={{ opacity: inP, transform: `scale(${scale})`, filter: `blur(${blur}px)` }}>
        <OffthreadVideo src={staticFile(seg.src)} startFrom={seg.from + offset + skip} muted style={fill} />
      </AbsoluteFill>
    </Sequence>
  );
};

export const OraritoHero: React.FC = () => (
  <AbsoluteFill style={{ background: "#2A231B" }}>
    <Layer seg={S1} start={a1} len={S1.len} fadeIn={false} fadeOut={false} />
    <Layer seg={S2} start={a2} len={S2.len} fadeIn fadeOut={false} />
    <Layer seg={S3} start={a3} len={S3.len} fadeIn fadeOut={false} />
    <HeldSmile />
    <Layer seg={S1} start={aLoop} len={T} fadeIn fadeOut={false} still />
  </AbsoluteFill>
);
