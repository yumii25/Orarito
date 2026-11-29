"use client";
import { useEffect, useRef, useState } from "react";
/**
 * Section · Whisper It. Sends the question to Supabase (table whisper_questions, insert-only for visitors)
 * when the Supabase env vars are set (Vercel). Without them it stays a mock.
 * Confirmation (visual director, her request 29 Nov): a sage card REPLACES the textarea in place, same size, centred on screen,
 * SAMA fade-up; "between us" in blush. Button becomes "Ask another" (PROPOSAL, waits her words). Error: terracotta border + line above the button.
 */
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export function WhisperMock() {
  const [q, setQ] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "off">("idle");
  const card = useRef<HTMLDivElement>(null);
  const live = Boolean(URL_ && KEY);
  useEffect(() => {
    if (state === "sent" && card.current) { card.current.focus({ preventScroll: true }); card.current.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }, [state]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sent") { setState("idle"); return; }
    if (!live) { setState("off"); return; }
    if (q.trim().length < 3) return;
    setState("sending");
    try {
      const r = await fetch(`${URL_}/rest/v1/whisper_questions`, {
        method: "POST",
        headers: { apikey: KEY!, ...(KEY!.startsWith("sb_") ? {} : { Authorization: `Bearer ${KEY}` }), "Content-Type": "application/json", Prefer: "return=minimal" }, // new "sb_publishable_" keys go in apikey only
        body: JSON.stringify({ question: q.trim(), locale: document.documentElement.lang || "en" }),
      });
      if (r.ok) { setQ(""); setState("sent"); } else setState("error");
    } catch { setState("error"); }
  }
  const err = state === "error" || state === "off";
  return (
    <form className="grid gap-4 w-full max-w-md" onSubmit={submit}>
      <label htmlFor="whisper-q" className="text-[14px] text-muted text-start">Your question</label>
      {state === "sent" ? (
        <div ref={card} tabIndex={-1} role="status" className="c-sage whisper-sent fx-in rounded-[20px] px-7 min-h-[132px] grid place-items-center text-center outline-none">
          <p className="font-display font-light text-[24px] md:text-[28px] leading-[1.2]">Received. It stays <em>between us</em>.</p>
        </div>
      ) : (
        <textarea id="whisper-q" rows={4} value={q} onChange={(e) => { setQ(e.target.value); if (err) setState("idle"); }} maxLength={2000} aria-invalid={err || undefined} aria-describedby="whisper-note"
          className={`w-full rounded-[20px] border bg-white px-5 py-4 text-[16px] leading-relaxed resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-olive ${err ? "border-[#7F4726] border-2" : "hairline"}`} />
      )}
      {err && <p id="whisper-note" role="alert" className="text-[15px] text-[#7F4726] text-start">{state === "off" ? "Not connected yet (setup)." : "It didn't go through. Please try again."}</p>}
      <button type="submit" disabled={state === "sending" || (state !== "sent" && q.trim().length < 3)} className="btn-rect whisper-btn justify-self-center md:justify-self-start disabled:opacity-50">
        {state === "sent" ? "Ask another" : "Whisper it"}
      </button>
    </form>
  );
}
