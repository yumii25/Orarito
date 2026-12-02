// End slides drafts (her order 2 Dec): 1) the group photo ALONE with her signature; 2) the end card on her own background (boutique wall or lounge entrance).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { O_PATH } from "./oPath";
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
loadFont({ family: "Signature", url: staticFile("launch/signature-400.ttf"), weight: "400" });
const CREAM = "#FEFCF4", INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726";
export const GroupAlone: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
    <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: "Cormorant", fontSize: 110, color: INK }}>For us. For <i style={{ color: TERRA }}>all.</i></div>
    {/* the whole portrait, every woman visible (her decision) */}
    <div style={{ position: "absolute", left: 40, top: 560, width: 1000, height: 1000 * 1520 / 2688, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 70px rgba(42,35,27,.2)" }}>
      <Img src={staticFile("launch/group-v2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 1230, width: "100%", textAlign: "center", fontFamily: "Signature", fontSize: 60, lineHeight: 1.15, color: MOCHA }}>Until tonight,<br />Dr. Yumna Aboughaly</div>
  </AbsoluteFill>
);
export const EndCard: React.FC<{ bg: string }> = ({ bg }) => (
  <AbsoluteFill style={{ background: CREAM }}>
    <Img src={staticFile(`launch/${bg}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: bg.includes("booth") ? "42% 50%" : "50% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(254,252,244,.15) 0%, rgba(254,252,244,.82) 42%, rgba(254,252,244,.9) 62%, rgba(254,252,244,.2) 100%)" }} />
    <div style={{ position: "absolute", top: 770, left: 0, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
      <div style={{ width: 120, height: 120, borderRadius: 30, background: MOCHA, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="104" height="104" viewBox="0 0 512 512"><path d={O_PATH} fill={CREAM} /></svg>
      </div>
      <Img src={staticFile("launch/logo-mocha.svg")} style={{ width: 600 }} />
    </div>
    <div style={{ position: "absolute", top: 960, width: "100%", textAlign: "center", fontFamily: "Cormorant", fontSize: 66, color: INK }}>Oral care is the new <i style={{ color: TERRA }}>skincare.</i></div>
    <div style={{ position: "absolute", top: 1110, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}>
      <div style={{ background: MOCHA, color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 32, letterSpacing: 3, padding: "20px 40px", borderRadius: 50 }}>STEP INSIDE →</div>
      <div style={{ fontFamily: "SourceSans", fontSize: 30, color: MOCHA }}>orarito.app</div>
    </div>
  </AbsoluteFill>
);
