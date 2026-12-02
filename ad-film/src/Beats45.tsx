// Moving draft of the two approved scenes (her yes 1 Dec): beat 4 (3 tabs, 3 phones playing video) → whip → beat 5 (what's right / what's wrong).
// Motion language copied from the reference: blur → sharp text with a small rise, icons pop with a small scale bounce,
// whip pans 0.2–0.3 s with horizontal motion blur, nothing still except short holds.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, Easing, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });

export const B45_FPS = 60;
const B4 = 4.5; // beat 4 length (s) in the 25 s plan (14.7–19.2)
const WHIP = 0.3;
const B5 = 1.9; // beat 5 incl. its hold
export const b45Frames = Math.round((B4 + B5 + 0.3) * B45_FPS);

const OLIVE = "#606A4D", INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", ROSE = "#AF837A", CREAM = "#FEFCF4";
const t = (s: number) => s * B45_FPS;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const HBlur: React.FC<{ id: string; v: number }> = ({ id, v }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={`${Math.max(0, v)} 0`} /></filter>
  </svg>
);

const ICONS: Record<string, React.ReactNode> = {
  routine: <><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></>,
  guide: <><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></>,
  health: <><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></>,
};

const pop = (f: number, at: number) => interpolate(f, [t(at), t(at + 0.1), t(at + 0.18)], [0, 1.12, 1], C);
const blurIn = (f: number, at: number, d = 0.25) => interpolate(f, [t(at), t(at + d)], [0, 1], { ...C, easing: ease });

const Row: React.FC<{ f: number; at: number; iconAt: number; icon: string; name: string; line: React.ReactNode }> = ({ f, at, iconAt, icon, name, line }) => {
  const p = blurIn(f, at, 0.3);
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 46 }}>
      <div style={{ width: 92, height: 92, borderRadius: 24, background: CREAM, boxShadow: "0 8px 20px rgba(42,35,27,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transform: `scale(${pop(f, iconAt)})` }}>
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke={MOCHA} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</svg>
      </div>
      <div style={{ opacity: p, transform: `translateY(${(1 - p) * 24}px)`, filter: `blur(${(1 - p) * 12}px)` }}>
        <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 36, letterSpacing: 5, color: OLIVE }}>{name}</div>
        <div style={{ fontFamily: "Cormorant", fontSize: 56, lineHeight: 1.05, color: INK, marginTop: 6 }}>{line}</div>
      </div>
    </div>
  );
};

const Phone: React.FC<{ children: React.ReactNode; x: number; y: number; z: number; scale: number }> = ({ children, x, y, z, scale }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 250 * scale, height: 520 * scale, borderRadius: 40 * scale, background: "#1d1a17", padding: 7 * scale, zIndex: z, boxShadow: "0 30px 60px rgba(42,35,27,.28)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 34 * scale, overflow: "hidden", position: "relative" }}>
      {children}
      <div style={{ position: "absolute", top: 12 * scale, left: "50%", transform: "translateX(-50%)", width: 70 * scale, height: 20 * scale, borderRadius: 12, background: "#1d1a17" }} />
    </div>
  </div>
);
const fill: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };

const Tile: React.FC<{ f: number; at: number; markAt: number; src: string; pos: string; label: string; ok?: boolean }> = ({ f, at, markAt, src, pos, label, ok }) => {
  const s = pop(f, at);
  const m = interpolate(f, [t(markAt), t(markAt + 0.12)], [0, 1], C);
  const mark = interpolate(f, [t(markAt), t(markAt + 0.08), t(markAt + 0.16)], [0, 1.2, 1], C);
  const col = ok ? SAGE : ROSE;
  return (
    <div style={{ position: "relative", width: 212, height: 380, borderRadius: 16, overflow: "hidden", border: `4px solid ${m > 0 ? col : "rgba(0,0,0,0)"}`, boxShadow: "0 8px 20px rgba(42,35,27,.15)", transform: `scale(${s})` }}>
      <Img src={staticFile(src)} style={{ ...fill, objectPosition: pos }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "34px 10px 10px", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.75))", color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 23, lineHeight: 1.15 }}>{label}</div>
      <div style={{ position: "absolute", right: 8, top: 8, width: 36, height: 36, borderRadius: "50%", background: col, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, fontWeight: 700, fontFamily: "SourceSans", transform: `scale(${mark})` }}>{ok ? "✓" : "✕"}</div>
      {ok && <div style={{ position: "absolute", left: 8, top: 10, background: SAGE, color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 15, letterSpacing: 2, padding: "5px 10px", borderRadius: 20, transform: `scale(${mark})`, transformOrigin: "left center" }}>RIGHT</div>}
    </div>
  );
};

export const Beats45: React.FC<{ variant: "A" | "B" }> = ({ variant }) => {
  const f = useCurrentFrame();
  // Reference 7.60–7.80 s: the side phones slide OUT from behind the centre phone; then the phones stay put (no tilt, no float) while their videos play.
  const fan = interpolate(f, [t(0.2), t(0.42)], [0, 1], { ...C, easing: ease });
  // whip into beat 4 (from the previous scene, in the full film)
  const inP = interpolate(f, [0, t(0.25)], [1, 0], { ...C, easing: ease });
  // whip pan left from beat 4 to beat 5 (B4-WHIP … B4)
  // reference 9.19–9.33: everything slides left with heavy blur; 9.33–9.53: the card slides in from the right
  const outP = interpolate(f, [t(B4 - WHIP), t(B4 - 0.15)], [0, 1], { ...C, easing: Easing.in(Easing.cubic) });
  const b5in = interpolate(f, [t(B4 - 0.15), t(B4 + 0.05)], [1, 0], { ...C, easing: ease });
  const b4x = inP * 1080 - outP * 1080;
  const b4blur = inP * 40 + outP * 40;
  const l5 = B4; // beat 5 local start
  const phonesP = 1;
  const textP5 = blurIn(f, l5 + 0.05, 0.25);
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
      <div style={{ position: "absolute", left: 160, top: 1590, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
      <div style={{ position: "absolute", left: 300, top: -260, width: 600, height: 340, borderRadius: "50%", background: "#D2CEAB", filter: "blur(110px)", opacity: 0.7 }} />
      <HBlur id="b4" v={b4blur} />
      <HBlur id="b5" v={b5in * 40} />

      {/* BEAT 4 */}
      {f < t(B4 + 0.05) && (
        <AbsoluteFill style={{ transform: `translateX(${b4x}px)`, filter: b4blur > 0.3 ? "url(#b4)" : undefined }}>
          <div style={{ position: "absolute", left: 80, top: 250, width: 940 }}>
            <Row f={f} at={0.13} iconAt={0.47} icon="routine" name="RITUAL" line={<>How to brush, floss, <i style={{ color: TERRA }}>rinse.</i></>} />
            <Row f={f} at={0.2} iconAt={0.7} icon="guide" name="ORAL BOUTIQUE" line={<>Which paste. Which brush. <i style={{ color: TERRA }}>Yours.</i></>} />
            <Row f={f} at={0.27} iconAt={0.93} icon="health" name="ORAL LAB" line={<>Gums, GLP-1, sensitivity: the <i style={{ color: TERRA }}>why.</i></>} />
          </div>
          <div style={{ position: "absolute", left: 0, top: 900, width: 1080, height: 860, opacity: phonesP, transform: `translateY(${(1 - phonesP) * 140}px)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${330 - fan * 270}px, 90px)` }}>
              <Phone x={0} y={0} z={1} scale={1.2}><OffthreadVideo src={staticFile("launch/clip-mirror.mp4")} muted style={{ ...fill, objectPosition: "62% 40%" }} /></Phone>
            </div>
            <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${330 + fan * 270}px, 90px)` }}>
              <Phone x={0} y={0} z={1} scale={1.2}>
                {variant === "A"
                  ? <OffthreadVideo src={staticFile("launch/clip-everyage.mp4")} muted playbackRate={0.55} style={{ ...fill, objectPosition: "17% 40%" }} />
                  : <Img src={staticFile("launch/oral-lab-beakers.jpg")} style={{ ...fill, objectPosition: `${interpolate(f, [0, t(B4)], [44, 56])}% 35%`, transform: `scale(${interpolate(f, [0, t(B4)], [1.05, 1.35])})`, transformOrigin: "50% 35%" }} />}
              </Phone>
            </div>
            <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${540 - 125 * 1.45}px, 0px)` }}>
              <Phone x={0} y={0} z={2} scale={1.45}><OffthreadVideo src={staticFile("launch/clip-boutique.mp4")} muted style={{ ...fill, objectPosition: "64% 40%" }} /></Phone>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 5 */}
      {f >= t(B4 - WHIP) && (
        <AbsoluteFill style={{ transform: `translateX(${b5in * 1080}px)`, filter: b5in > 0.01 ? "url(#b5)" : undefined }}>
          <div style={{ position: "absolute", left: 40, top: 790, width: 290, fontFamily: "Cormorant", fontSize: 78, lineHeight: 1.02, color: INK, opacity: textP5, transform: `translateY(${(1 - textP5) * 24}px)`, filter: `blur(${(1 - textP5) * 12}px)` }}>
            What’s right.<br />What’s <span style={{ fontStyle: "italic", color: TERRA }}>wrong?</span>
          </div>
          <div style={{ position: "absolute", left: 320, top: 700, width: 730, background: "#FFFFFF", borderRadius: 30, padding: 30, boxShadow: "0 30px 70px rgba(42,35,27,.14)" }}>
            <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 19, letterSpacing: 4, color: MOCHA }}>WHAT WE WERE TOLD</div>
            <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
              <Tile f={f} at={l5 + 0.67} markAt={l5 + 1.17} src="launch/dry-mouth-night-01.jpg" pos="45% 40%" label="Brush at night only" />
              <Tile f={f} at={l5 + 0.7} markAt={l5 + 1.27} src="launch/poster-between-the-teeth.jpg" pos="55% 50%" label="Floss instead of brushing" />
              <Tile f={f} at={l5 + 0.73} markAt={l5 + 1.47} src="launch/wet-hair-brushing.jpg" pos="50% 30%" label="Brush, then floss. Twice a day." ok />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
