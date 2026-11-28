/**
 * Section 11 lockup (her idea 27 Nov, from the SÓL longevity boutique clinic lockup; mock docs/proposals/boutique-lockup-longevity-27nov.png):
 * "LONGEVITY" curved above · Orarito · — ORAL CARE BOUTIQUE —. Type only (the Orarito wordmark is not designed yet: Cormorant stands in).
 */
export function BoutiqueLockup() {
  return (
    <div className="grid justify-items-center" aria-label="Longevity · Orarito · Oral care boutique" role="img">
      <svg viewBox="0 0 300 70" width="260" height="60" aria-hidden="true" className="text-palesage -mb-2">
        <defs><path id="lk-arc" d="M40 62 Q150 0 260 62" /></defs>
        <text fill="currentColor" style={{ fontFamily: "var(--font-serif-en)", fontSize: 20, letterSpacing: "0.32em" }}>
          <textPath href="#lk-arc" startOffset="50%" textAnchor="middle">LONGEVITY</textPath>
        </text>
        <circle cx="30" cy="66" r="1.6" fill="currentColor" /><circle cx="270" cy="66" r="1.6" fill="currentColor" />
      </svg>
      <span className="font-display text-[64px] md:text-[88px] leading-none tracking-[.04em] text-cream">Orarito</span>
      <span className="mt-4 caps-label !text-[13px] md:!text-[16px] !tracking-[.24em] md:!tracking-[.38em] whitespace-nowrap text-cream">— Oral care boutique —</span>
    </div>
  );
}
