// Beat 5 still, laid out like the reference (text on the side, graph card, 3 photo tiles: 2 wrong, 1 right).
// Her items (1 Dec): wrong = "Brush at night only", "Floss instead of brushing"; right = "Brush, then floss. Twice a day." (her order 1 Dec; her routine order 29 Nov); headline "What's right. / What's wrong." (her meaning 1 Dec).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
const INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", ROSE = "#AF837A", CREAM = "#FEFCF4";
const Tile: React.FC<{ src: string; pos: string; label: string; ok?: boolean }> = ({ src, pos, label, ok }) => (
  <div style={{ position: "relative", width: 172, height: 290, borderRadius: 16, overflow: "hidden", border: `4px solid ${ok ? SAGE : ROSE}`, boxShadow: "0 8px 20px rgba(42,35,27,.15)" }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "34px 10px 10px", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.75))", color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 19, lineHeight: 1.15 }}>{label}</div>
    <div style={{ position: "absolute", right: 8, top: 8, width: 36, height: 36, borderRadius: "50%", background: ok ? SAGE : ROSE, color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, fontWeight: 700, fontFamily: "SourceSans" }}>{ok ? "✓" : "✕"}</div>
    {ok && <div style={{ position: "absolute", left: 8, top: 10, background: SAGE, color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 15, letterSpacing: 2, padding: "5px 10px", borderRadius: 20 }}>RIGHT</div>}
  </div>
);
export const Beat5Quiz: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 160, top: 1590, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
    {/* words on the side, like "It learns / what works." */}
    <div style={{ position: "absolute", left: 50, top: 800, width: 380, fontFamily: "Cormorant", fontSize: 84, lineHeight: 1.02, color: INK }}>
      What’s right.<br />What’s <span style={{ fontStyle: "italic", color: TERRA }}>wrong.</span>
    </div>
    {/* the card on the other side: header, number slot, drawn line, 3 tiles */}
    <div style={{ position: "absolute", left: 420, top: 780, width: 610, background: "#FFFFFF", borderRadius: 30, padding: "30px 30px 30px", boxShadow: "0 30px 70px rgba(42,35,27,.14)" }}>
      <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 19, letterSpacing: 4, color: MOCHA }}>WHAT WE WERE TOLD</div>
      
      <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
        <Tile src="launch/dry-mouth-night-01.jpg" pos="45% 40%" label="Brush at night only" />
        <Tile src="launch/poster-between-the-teeth.jpg" pos="55% 50%" label="Floss instead of brushing" />
        <Tile src="launch/wet-hair-brushing.jpg" pos="50% 30%" label="Brush, then floss. Twice a day." ok />
      </div>
    </div>
  </AbsoluteFill>
);
