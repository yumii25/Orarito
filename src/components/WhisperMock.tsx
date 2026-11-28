"use client";
/**
 * Section 10 · Whisper It: MOCK form only (prompt: no backend). Nothing is sent or stored.
 * Field label "Your question" = my proposal from the plan (her ok); no success text exists yet (not written/approved).
 */
export function WhisperMock() {
  return (
    <form className="grid gap-4 w-full max-w-md" onSubmit={(e) => e.preventDefault()} aria-describedby="whisper-note">
      <label htmlFor="whisper-q" className="text-[14px] text-muted text-start">Your question</label>
      <textarea id="whisper-q" rows={4} className="w-full rounded-[20px] border hairline bg-white px-5 py-4 text-[16px] leading-relaxed resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-olive" />
      <button type="submit" className="btn-rect justify-self-center md:justify-self-start">Ask without your name</button>
      <p id="whisper-note" className="sr-only">Prototype: this form does not send anything yet.</p>
    </form>
  );
}
