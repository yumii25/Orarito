"use client";
import { useState } from "react";
/**
 * Section · Whisper It. Sends the question to Supabase (table whisper_questions, insert-only for visitors)
 * when NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set (Vercel env). Without them it stays a mock.
 * The thank-you line is a PROPOSAL waiting for her words (see docs/STATUS-BOARD.md).
 */
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export function WhisperMock() {
  const [q, setQ] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "off">("idle");
  const [code, setCode] = useState("");
  const live = Boolean(URL_ && KEY);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!live) { setState("off"); return; }
    if (q.trim().length < 3) return;
    setState("sending");
    try {
      const r = await fetch(`${URL_}/rest/v1/whisper_questions`, {
        method: "POST",
        headers: { apikey: KEY!, ...(KEY!.startsWith("sb_") ? {} : { Authorization: `Bearer ${KEY}` }), "Content-Type": "application/json", Prefer: "return=minimal" }, // new "sb_publishable_" keys go in apikey only
        body: JSON.stringify({ question: q.trim(), locale: document.documentElement.lang || "en" }),
      });
      setState(r.ok ? "sent" : "error");
      if (!r.ok) setCode(String(r.status));
      if (r.ok) setQ("");
    } catch { setState("error"); setCode("network"); }
  }
  return (
    <form className="grid gap-4 w-full max-w-md" onSubmit={submit} aria-describedby="whisper-note">
      <label htmlFor="whisper-q" className="text-[14px] text-muted text-start">Your question</label>
      <textarea id="whisper-q" rows={4} value={q} onChange={(e) => setQ(e.target.value)} maxLength={2000} className="w-full rounded-[20px] border hairline bg-white px-5 py-4 text-[16px] leading-relaxed resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-olive" />
      <button type="submit" disabled={state === "sending"} className="btn-rect justify-self-center md:justify-self-start">Whisper it</button>
      <p id="whisper-note" role="status" className={state === "sent" || state === "error" || state === "off" ? "text-[15px] text-start" : "sr-only"}>
        {state === "sent" ? "Received. It stays between us." : state === "error" ? `It didn't go through. Please try again. (${code})` : state === "off" ? "Not connected yet (setup)." : live ? "" : "Prototype: this form does not send anything yet."}
      </p>
    </form>
  );
}
