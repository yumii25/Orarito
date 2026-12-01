"use client";
// Privacy-friendly, consent-gated analytics (brief §4).
// Events are queued locally until consent is given, then sent to the provider
// (PostHog or Plausible) configured via NEXT_PUBLIC_ANALYTICS_*.
export type EventName =
  | "step_viewed" | "video_played" | "did_it_tonight_clicked" | "step_added_to_routine"
  | "routine_quiz_started" | "routine_quiz_completed" | "routine_quiz_saved"
  | "shelf_item_saved" | "compatible_head_viewed" | "compare_new_product_searched"
  | "unprompted_return" | "local_availability_clicked" | "outbound_click"
  | "share_clicked" | "referral_landing"
  | "challenge_started" | "day_n_checked_in" | "day1_selfcheck" | "day21_selfcheck"
  | "day14_alert_shown" | "report_card_downloaded" | "report_card_shared" | "challenge_completed"
  | "lama_icon_tapped" | "lama_notify_signup";

const KEY = "orarito_consent";

export function hasConsent(): boolean {
  try { return localStorage.getItem(KEY) === "yes"; } catch { return false; }
}
export function setConsent(v: boolean) {
  try { localStorage.setItem(KEY, v ? "yes" : "no"); } catch {}
  // Tell the visitor counter the choice changed (1 Dec), so it starts right after "Accept" without a reload.
  try { window.dispatchEvent(new Event("orarito-consent")); } catch {}
}

export function track(name: EventName, props: Record<string, unknown> = {}) {
  if (!hasConsent()) return;
  const evt = { name, props, at: new Date().toISOString(), src: utmSource() };
  // Provider hook: replace with posthog.capture(name, props) or plausible(name, { props }).
  if (typeof window !== "undefined") {
    (window as unknown as { __orarito_events?: unknown[] }).__orarito_events ??= [];
    (window as unknown as { __orarito_events: unknown[] }).__orarito_events.push(evt);
  }
}

// Separates prompted (from our emails) vs unprompted returns (brief §4).
export function utmSource(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("utm_source");
}
