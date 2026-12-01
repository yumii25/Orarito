// Beat 4 still (reference scene 4: words on the side, 3 icons popping one by one, 3 overlapping phones playing video).
// Her order 1 Dec: a video plays in this slide. Phones = 3 tabs: Ritual (film: mirror) · Oral boutique (film: boutique shelf) · Oral Lab = oral-lab-beakers.jpg (her order: the girl with the lab).
// Tab lines = writer's script v3 (draft, waits her yes).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
const OLIVE = "#606A4D"; // site SAMA olive: headline pop (her order 1 Dec)
const INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", CREAM = "#FEFCF4";

// the site's own tab icons (src/components/Shell.tsx, approved 27 Nov)
const ICONS: Record<string, React.ReactNode> = {
  routine: <><g transform="rotate(-32 12 12)"><path d="M2.5 14.2h9.5" /><rect x="12" y="12.9" width="8" height="2.6" rx="1.3" /><path d="M13.8 12.9v-2.6M15.9 12.9v-2.6M18 12.9v-2.6" /></g><path d="M17.6 16.2c1.1 1.3 1.7 2.3 1.7 3a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.7 1.7-3z" /></>,
  guide: <><path d="M4 9.5h16l-1.5-5h-13z" /><path d="M4 9.5a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" /><path d="M5.5 11.3v9.2h13v-9.2" /><path d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3" /></>,
  health: <><path d="M9.5 3.5h5" /><path d="M10.5 3.5v5.2L5.4 17.6a2 2 0 0 0 1.7 2.9h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5" /><path d="M12 18.3c-.1-2.4 1.3-4 3.3-4.4.2 2.3-1.1 4-3.3 4.4z" /><path d="M12 18.3c.6-1.2 1.6-2.2 2.6-2.8" /></>,
};

const Row: React.FC<{ icon: string; name: string; line: React.ReactNode }> = ({ icon, name, line }) => (
  <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 46 }}>
    <div style={{ width: 74, height: 74, borderRadius: 20, background: CREAM, boxShadow: "0 8px 20px rgba(42,35,27,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={MOCHA} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</svg>
    </div>
    <div>
      <div style={{ fontFamily: "SourceSans", fontWeight: 700, fontSize: 30, letterSpacing: 4, color: OLIVE }}>{name}</div>
      <div style={{ fontFamily: "Cormorant", fontSize: 42, lineHeight: 1.05, color: INK, marginTop: 6 }}>{line}</div>
    </div>
  </div>
);

const Phone: React.FC<{ src: string; pos: string; x: number; y: number; z: number; scale?: number }> = ({ src, pos, x, y, z, scale = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 250 * scale, height: 520 * scale, borderRadius: 40 * scale, background: "#1d1a17", padding: 7 * scale, zIndex: z, boxShadow: "0 30px 60px rgba(42,35,27,.28)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 34 * scale, overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
      <div style={{ position: "absolute", top: 12 * scale, left: "50%", transform: "translateX(-50%)", width: 70 * scale, height: 20 * scale, borderRadius: 12, background: "#1d1a17" }} />
    </div>
  </div>
);

export const Beat4Tabs: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 160, top: 1590, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
    <div style={{ position: "absolute", left: 300, top: -260, width: 600, height: 340, borderRadius: "50%", background: "#D2CEAB", filter: "blur(110px)", opacity: 0.7 }} />
    {/* words + icons on the side */}
    <div style={{ position: "absolute", left: 40, top: 700, width: 500 }}>
      <Row icon="routine" name="RITUAL" line={<>How to brush, floss, <i style={{ color: TERRA }}>rinse.</i></>} />
      <Row icon="guide" name="ORAL BOUTIQUE" line={<>Which paste. Which brush. <i style={{ color: TERRA }}>Yours.</i></>} />
      <Row icon="health" name="ORAL LAB" line={<>Gums, GLP-1, sensitivity: the <i style={{ color: TERRA }}>why.</i></>} />
    </div>
    {/* 3 overlapping phones playing video */}
    <div style={{ position: "absolute", left: 560, top: 680, width: 500, height: 600 }}>
      <Phone src="launch/film-mirror.jpg" pos="62% 40%" x={0} y={50} z={1} scale={0.72} />
      <Phone src="launch/oral-lab-beakers.jpg" pos="50% 35%" x={300} y={50} z={1} scale={0.72} />
      <Phone src="launch/film-boutique.jpg" pos="64% 40%" x={115} y={0} z={2} scale={0.86} />
    </div>
  </AbsoluteFill>
);
