// Beat 2 type study (her order 1 Dec: long line written the Vogue way). Still only.
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
const INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726";
export const Beat2Type: React.FC = () => (
  <AbsoluteFill style={{ background: "#FEFCF4" }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 1080 / 2 - 380, top: 1920 - 330, width: 760, height: 420, borderRadius: "50%", background: "#969D7D", filter: "blur(110px)", opacity: 0.8 }} />
    <div style={{ position: "absolute", left: 1080 / 2 - 300, top: -260, width: 600, height: 340, borderRadius: "50%", background: "#D2CEAB", filter: "blur(110px)", opacity: 0.7 }} />
    <div style={{ position: "absolute", top: 560, width: 1080, textAlign: "center", color: INK }}>
      <div style={{ fontFamily: "Cormorant", fontSize: 168, letterSpacing: 14, lineHeight: 1 }}>ORARITO</div>
      <div style={{ width: 120, height: 2, background: MOCHA, margin: "38px auto 34px", opacity: 0.6 }} />
      <div style={{ fontFamily: "SourceSans", fontWeight: 500, fontSize: 30, letterSpacing: 9, color: MOCHA }}>YOUR HOLISTIC ORAL CARE GUIDE</div>
      <div style={{ fontFamily: "Cormorant", fontSize: 76, lineHeight: 1.12, marginTop: 40 }}>
        for every chapter<br />of a woman’s <span style={{ fontStyle: "italic", color: TERRA }}>life.</span>
      </div>
    </div>
  </AbsoluteFill>
);
