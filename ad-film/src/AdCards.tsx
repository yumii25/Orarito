// Designed cards for the launch ad (visual director's spec: docs/06-design/launch-ad-visual-direction-2dec.md).
// One photo fills each card, with that section's own headline from the site code. No screenshots.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-normal.woff2"), weight: "400" });
loadFont({ family: "Cormorant", url: staticFile("launch/cormorant-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "SourceSans", url: staticFile("launch/source-sans-var.woff2"), weight: "200 900" });

const CREAM = "#FEFCF4", INK = "#2A231B", TERRA = "#7F4726", BLUSH = "#F3E4DF", SAND = "#B18D6C";
const img = (n: string) => staticFile(`launch/${n}`);

export type CardSpec = { src: string; pos: string; caps?: string; head?: string; key?: string; after?: string; type: "A" | "B" | "none" | "about" };
// head + *key* + after
export const DesignedCard: React.FC<{ c: CardSpec; w: number; style?: React.CSSProperties }> = ({ c, w, style }) => {
  const h = (w * 4) / 3;
  const fs = w * 0.092, cs = w * 0.047;
  const box: React.CSSProperties = { width: w, height: h, borderRadius: 24, overflow: "hidden", position: "relative", boxShadow: "0 10px 30px rgba(42,35,27,.18)", background: CREAM, ...style };
  if (c.type === "about")
    return (
      <div style={{ ...box, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: w * 0.06, textAlign: "center" }}>
        <div style={{ width: w * 0.47, height: w * 0.47, borderRadius: "50%", overflow: "hidden", border: `2px solid ${SAND}` }}><Img src={img(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: cs, letterSpacing: "0.18em", color: TERRA, padding: "0 16px" }}>{c.caps}</div>
        <div style={{ fontFamily: "Cormorant", fontSize: fs * 1.25, lineHeight: 1.05, color: INK }}>{c.head}<i style={{ color: TERRA }}>{c.key}</i>{c.after}</div>
      </div>
    );
  const A = c.type === "A";
  return (
    <div style={box}>
      <Img src={img(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos }} />
      {A && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "55%", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.62))" }} />}
      {c.type !== "none" && (
        <div style={{ position: "absolute", left: 24 * (w / 300), right: 24 * (w / 300), ...(A ? { bottom: 24 * (w / 300) } : { top: 24 * (w / 300) }) }}>
          {c.caps && <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: cs, letterSpacing: "0.18em", color: A ? CREAM : TERRA, marginBottom: 6 }}>{c.caps}</div>}
          <div style={{ fontFamily: "Cormorant", fontSize: fs, lineHeight: 1.1, color: A ? CREAM : INK }}>{c.head}<i style={{ color: A ? BLUSH : TERRA }}>{c.key}</i>{c.after}</div>
        </div>
      )}
    </div>
  );
};

export const S3_CARDS: CardSpec[] = [
  { src: "ritual-lineup-wide.jpg", pos: "45% 55%", caps: "THE DAILY RITUAL", head: "Your evening serum has its place. Where does your ", key: "floss", after: " belong?", type: "B" },
  { src: "smile-closeup-02.jpg", pos: "50% 40%", caps: "YOUR SMILE PROFILE", head: "No two smiles are alike. Yours deserves a routine of its ", key: "own", after: ".", type: "A" },
  { src: "tools-tongue-01.jpg", pos: "50% 50%", caps: "04 · THE TONGUE", head: "Teeth feel clean. Tongue still feels ", key: "coated", after: "?", type: "A" },
  { src: "hero-smile-01.jpg", pos: "45% 22%", caps: "THE 21-DAY SMILE RITUAL", head: "One step a night. Twenty-one nights later, it’s simply ", key: "you", after: ".", type: "A" },
];
export const GRID: Record<string, CardSpec> = {
  G1: { src: "her-moodboard.jpg", pos: "50% 50%", type: "none" },
  // her order 2 Dec: not her face; the mother and her daughter with braces (braces page h1)
  G2: { src: "mother-daughter-01.jpg", pos: "60% 35%", caps: "BRACES", head: "Your teeth are ", key: "moving", after: ". Let’s keep them healthy on the way.", type: "A" },
  G3: { src: "oral-lab-beakers.jpg", pos: "50% 40%", caps: "THE ORAL LAB", head: "The science of your smile, in plain words.", type: "A" },
  G4: { src: "glp1-tape-notext.jpg", pos: "60% 50%", caps: "ON A GLP-1?", head: "The scale is not the only thing that changes. Your ", key: "mouth", after: " can, too.", type: "B" },
  G5: { src: "glp1-water-01.jpg", pos: "50% 35%", caps: "CHAPTER 3", head: "That sharp little ", key: "wince", after: " at the first cold sip.", type: "A" },
  G6: { src: "longevity-60s-01.jpg", pos: "50% 35%", head: "Science is still writing this one: ", key: "memory", after: ".", type: "A" },
  G7: { src: "tools-mouthwash-01.jpg", pos: "50% 65%", caps: "FEATURED EXPLAINER", head: "Hyaluronic acid in your mouth: what it can and ", key: "can't", after: " do", type: "B" },
  G8: { src: "hijabi-closeup-01.jpg", pos: "62% 35%", caps: "WHISPER IT", head: "The questions we never ask out loud. A dentist ", key: "answers", after: " them here.", type: "A" },
  G9: { src: "lips-34.jpg", pos: "50% 50%", head: "Sometimes the mouth is the first place a ", key: "change", after: " shows.", type: "A" },
  G10: { src: "tools-toothpaste-01.jpg", pos: "50% 50%", caps: "01 · YOUR TOOTHPASTE", head: "The front promises. The back ", key: "decides", after: ".", type: "A" },
  G11: { src: "ritual-oil.jpg", pos: "55% 55%", caps: "07 · NATURAL OILS", head: "Oil pulling: an extra, never a ", key: "swap", after: ".", type: "A" },
  G12: { src: "pouch-orarito.jpg", pos: "40% 50%", caps: "ORAL BOUTIQUE", head: "Chosen the way you choose your skincare: by what’s ", key: "inside", after: ".", type: "A" },
  G13: { src: "her-mirror-skincare-notap.jpg", pos: "55% 45%", head: "Oral care was never a chore. It’s ", key: "time for yourself.", type: "A" },
  G14: { src: "group-v2.jpg", pos: "50% 50%", type: "none" },
};
export const GRID_MAP = [["G11", "G8", "G1", "G3"], ["G6", "G7", "G2", "G10"], ["G4", "G5", "G9", "G13"], ["G12", "G14", "", ""]];

// ── stills for the moodboard ──
const Leaf: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: CREAM }}>
    <Img src={img("leaf-bg.jpg")} style={{ position: "absolute", width: 1080, height: 1920, objectFit: "cover" }} />
    {children}
  </AbsoluteFill>
);
const Glow: React.FC<{ y: number }> = ({ y }) => <div style={{ position: "absolute", left: 90, top: y - 300, width: 900, height: 600, borderRadius: "50%", background: "#D4BBA4", opacity: 0.25, filter: "blur(120px)" }} />;

export const Scene3Still: React.FC = () => {
  const pos = [
    { x: 30, y: 760, r: -12 }, { x: 750, y: 760, r: 12 }, { x: 60, y: 1180, r: -6 }, { x: 720, y: 1180, r: 6 },
  ];
  return (
    <Leaf>
      <Glow y={1150} />
      <div style={{ position: "absolute", top: 540, left: 120, width: 900, textAlign: "center", fontFamily: "Cormorant", fontSize: 64, lineHeight: 1.08, color: INK }}>
        Your skin has a daily routine. Now your smile does <i style={{ color: TERRA }}>too.</i>
      </div>
      {S3_CARDS.map((c, i) => (
        <div key={i} style={{ position: "absolute", left: pos[i].x, top: pos[i].y, transform: `rotate(${pos[i].r}deg)` }}><DesignedCard c={c} w={300} /></div>
      ))}
      <div style={{ position: "absolute", left: 540 - 175, top: 800, width: 350, height: 728, borderRadius: 56, background: "#1d1a17", padding: 10, boxShadow: "0 30px 60px rgba(42,35,27,.3)", zIndex: 5 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 48, overflow: "hidden" }}><Img src={img("film-mirror-6.8.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "58% 35%" }} /></div>
      </div>
    </Leaf>
  );
};

export const Scene6Still: React.FC = () => {
  const CW = 340, CH = 453, G = 26;
  return (
    <Leaf>
      <Glow y={1200} />
      <div style={{ position: "absolute", top: 560, width: 1080, textAlign: "center", fontFamily: "Cormorant", fontSize: 84, lineHeight: 1.05, color: INK, zIndex: 3 }}>
        Written and reviewed<br />by a <i style={{ color: TERRA }}>dentist.</i>
      </div>
      <div style={{ position: "absolute", left: 0, top: 800, width: 1080, height: 1120, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 540, top: 560, transform: "rotate(-20deg)" }}>
          <div style={{ position: "absolute", left: -(4 * CW + 3 * G) / 2, top: -(4 * CH + 3 * G) / 2 + 120 }}>
            {GRID_MAP.map((row, r) => row.map((k, col) => k && (
              <div key={k} style={{ position: "absolute", left: col * (CW + G), top: r * (CH + G) + (col % 2) * 110 }}>
                <DesignedCard c={GRID[k]} w={CW} />
              </div>
            )))}
          </div>
        </div>
      </div>
    </Leaf>
  );
};

export const Scene5Still: React.FC = () => (
  <Leaf>
    <Glow y={980} />
    <div style={{ position: "absolute", left: 40, top: 790, width: 290, fontFamily: "Cormorant", fontSize: 78, lineHeight: 1.02, color: INK }}>What’s right.<br />What’s <i style={{ color: TERRA }}>wrong?</i></div>
    <div style={{ position: "absolute", left: 320, top: 700, width: 730, background: CREAM, borderRadius: 30, padding: 30, boxShadow: "0 10px 30px rgba(42,35,27,.12)" }}>
      <div style={{ fontFamily: "SourceSans", fontWeight: 600, fontSize: 19, letterSpacing: 4, color: "#6B4E37" }}>WHAT WE WERE TOLD</div>
      <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
        {[["dry-mouth-night-01.jpg", "45% 40%", "Brush at night only", false], ["poster-between-the-teeth.jpg", "55% 50%", "Floss instead of brushing", false], ["wet-hair-brushing.jpg", "50% 30%", "Brush, then floss. Twice a day.", true]].map(([s, p, l, ok]) => (
          <div key={String(s)} style={{ position: "relative", width: 212, height: 380, borderRadius: 16, overflow: "hidden", border: `4px solid ${ok ? "#969D7D" : "#AF837A"}` }}>
            <Img src={img(String(s))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: String(p) }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "34px 10px 10px", background: "linear-gradient(to bottom, rgba(42,35,27,0), rgba(42,35,27,.75))", color: CREAM, fontFamily: "SourceSans", fontWeight: 600, fontSize: 23, lineHeight: 1.15 }}>{String(l)}</div>
            <div style={{ position: "absolute", right: 8, top: 8, width: 36, height: 36, borderRadius: "50%", background: ok ? "#969D7D" : "#AF837A", color: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, fontWeight: 700, fontFamily: "SourceSans" }}>{ok ? "✓" : "✕"}</div>
            {ok && <div style={{ position: "absolute", left: 8, top: 10, background: "#969D7D", color: CREAM, fontFamily: "SourceSans", fontWeight: 700, fontSize: 15, letterSpacing: 2, padding: "5px 10px", borderRadius: 20 }}>RIGHT</div>}
          </div>
        ))}
      </div>
    </div>
  </Leaf>
);
