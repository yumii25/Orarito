"use client";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";

/**
 * Section 2 · sensation map (approved English script PART 3, section 2).
 * 7 tappable chips with fine-line icons drawn in code (1.25 line, round ends; rose #AF837A since 29 Nov, her new palette for simple icons).
 * Tapping toggles the chip (aria-pressed). No result text yet: the "what it may mean" copy is not written/approved (missing).
 */
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const icons: Record<string, React.ReactNode> = {
  bleeding: <><path d="M12 3.8c3 3.6 4.6 6.3 4.6 8.6a4.6 4.6 0 0 1-9.2 0c0-2.3 1.6-5 4.6-8.6z" /><path d="M9.8 13.4a2.4 2.4 0 0 0 1.9 2.2" /></>,
  dry: <><path d="M12 3.8c3 3.6 4.6 6.3 4.6 8.6a4.6 4.6 0 0 1-9.2 0c0-2.3 1.6-5 4.6-8.6z" /><path d="M12 9.2l-1.3 2.3 1.8.9-1.2 2.6" /></>, // her pick 28 Nov: the original drop + lightning
  metallic: <><ellipse cx="12" cy="7.6" rx="3" ry="3.8" /><path d="M12 11.4v8.8" /><path d="M17.5 6l1.2-1.2M18.6 9h1.6M17.5 12l1.2 1.2" /></>,
  notfresh: <><path d="M7 20.5V11c0-3 2-5 5-5" /><path d="M12 6c3.6.2 5.8 2.8 5.6 7.2-3.8-.6-5.8-3.2-5.6-7.2z" /><path d="M12.4 6.6c1.4 1.8 2.8 3.6 4.6 5.8" /></>, // her pick 4A: wilted leaf
  sensitive: <><path d="M8 4.5c-2.2 0-3.6 1.8-3.4 4.2.2 2.6 1.1 4 1.6 6.3.5 2.4.8 4.5 2.1 4.5 1.4 0 1.4-3.6 3.7-3.6s2.3 3.6 3.7 3.6c1.3 0 1.6-2.1 2.1-4.5.5-2.3 1.4-3.7 1.6-6.3.2-2.4-1.2-4.2-3.4-4.2-1.6 0-2.5.9-4 .9s-2.4-.9-4-.9z" /><path d="M13 7.5l-1.6 2.6h2l-1.6 2.6" /></>,
  breath: <><path d="M4 9.5h9.5a2.5 2.5 0 1 0-2.5-2.5" /><path d="M4 13.5h13a2.5 2.5 0 1 1-2.5 2.5" /><path d="M4 17.5h5" /></>,
  fresh: <><path d="M12 20.5v-7" /><path d="M12 13.5c-3.6 0-5.6-2.4-5.6-6 3.6 0 5.6 2.4 5.6 6z" /><path d="M12 15.5c2.8 0 4.6-2 4.6-5-2.8 0-4.6 2-4.6 5z" /><path d="M18.5 4v2.6M17.2 5.3h2.6" /></>,
};
const chips: [string, string][] = [
  ["bleeding", "Bleeding when I brush"], ["dry", "Dry mouth"], ["metallic", "A metallic taste"], ["notfresh", "Not fresh"],
  ["sensitive", "Sensitive teeth"], ["breath", "Bad breath"], ["fresh", "Feels fresh"],
];

export function SensationMap() {
  const [on, setOn] = useState<Set<string>>(new Set());
  const toggle = (k: string) => setOn((p) => { const n = new Set(p); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  return (
    <ul className="flex flex-wrap justify-center gap-3 md:gap-4" aria-label="What you notice today">
      {chips.map(([k, label], i) => (
        <li key={k}>
          <Reveal delay={i * 150}>
            <button type="button" aria-pressed={on.has(k)} onClick={() => toggle(k)} className="sense-chip">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...s}>{icons[k]}</svg>
              <span>{label}</span>
            </button>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
