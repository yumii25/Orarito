// Beat 5 still: the reference's "3 thumbnails, two marked wrong, one winner" = quiz q3 and its 3 real answers.
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });
const INK = "#2A231B", MOCHA = "#6B4E37", TERRA = "#7F4726", SAGE = "#969D7D", ROSE = "#AF837A";
const Opt: React.FC<{ text: string; ok?: boolean }> = ({ text, ok }) => (
  <div style={{ position: "relative", padding: "30px 34px", borderRadius: 22, background: "#FEFCF4", border: ok ? `4px solid ${SAGE}` : `2px solid ${ROSE}`, fontFamily: "SourceSans", fontSize: 38, color: INK, display: "flex", alignItems: "center", gap: 22, opacity: ok ? 1 : 0.85 }}>
    <div style={{ width: 48, height: 48, borderRadius: "50%", background: ok ? SAGE : ROSE, color: "#FEFCF4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 700 }}>{ok ? "✓" : "✕"}</div>
    <span style={{ textDecoration: ok ? "none" : "line-through", textDecorationColor: ROSE }}>{text}</span>
    {ok && <div style={{ position: "absolute", right: 24, top: -22, background: SAGE, color: "#FEFCF4", fontFamily: "SourceSans", fontWeight: 600, fontSize: 24, letterSpacing: 4, padding: "8px 18px", borderRadius: 30 }}>THE ANSWER</div>}
  </div>
);
export const Beat5Quiz: React.FC = () => (
  <AbsoluteFill style={{ background: "#FEFCF4" }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("launch/texture-paper-cream.jpg")})`, backgroundSize: "1080px auto", opacity: 0.55 }} />
    <div style={{ position: "absolute", left: 160, top: 1590, width: 760, height: 420, borderRadius: "50%", background: SAGE, filter: "blur(110px)", opacity: 0.8 }} />
    <div style={{ position: "absolute", top: 300, width: 1080, textAlign: "center", fontFamily: "Cormorant", fontSize: 120, lineHeight: 1.02, color: INK }}>
      Spit.<br />Don’t <span style={{ fontStyle: "italic", color: TERRA }}>rinse.</span>
    </div>
    <div style={{ position: "absolute", left: 90, top: 690, width: 900, background: "#F1EFE4", borderRadius: 34, padding: "46px 50px 54px", boxShadow: "0 30px 70px rgba(42,35,27,.14)" }}>
      <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 24, letterSpacing: 5, color: MOCHA }}>NINE BELIEFS · QUESTION 3 OF 9</div>
      <div style={{ height: 6, borderRadius: 3, background: "#E6E3D3", marginTop: 20 }}><div style={{ width: "33%", height: 6, borderRadius: 3, background: TERRA }} /></div>
      <div style={{ fontFamily: "Cormorant", fontSize: 62, lineHeight: 1.1, color: INK, margin: "34px 0 40px" }}>You’ve brushed for the night. What comes <i style={{ color: TERRA }}>next?</i></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <Opt text="A rinse with water" />
        <Opt text="A swish of mouthwash" />
        <Opt text="Spit, and nothing else" ok />
      </div>
    </div>
  </AbsoluteFill>
);
