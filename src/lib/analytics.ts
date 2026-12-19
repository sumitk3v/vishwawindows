/**
 * Analytics-ready event tracking.
 * Pushes to window.dataLayer (GTM) and calls gtag if present.
 * Safe no-op when no analytics tool is installed.
 */

type EventName =
  | "whatsapp_click"
  | "call_click"
  | "form_started"
  | "form_submitted"
  | "problem_selected"
  | "area_selected"
  | "service_clicked"
  | "faq_opened"
  | "google_profile_click"
  | "social_click"
  | "hero_video_play"
  | "lead_magnet_submit"
  | "exit_intent_triggered"
  | "exit_intent_submit";

type Payload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Lead events also send GA4's recommended "generate_lead" event (mark it as a key event in GA4). */
const LEAD_EVENTS: Partial<Record<EventName, string>> = {
  whatsapp_click: "whatsapp",
  call_click: "phone",
};
const lastLeadAt: Partial<Record<EventName, number>> = {};

export function track(event: EventName, payload: Payload = {}) {
  if (typeof window === "undefined") return;
  try {
    const method = LEAD_EVENTS[event];
    if (method) {
      // The same tap can be reported by a button's own handler and by the global
      // link listener; count it once.
      const now = Date.now();
      if (now - (lastLeadAt[event] ?? 0) < 1000) return;
      lastLeadAt[event] = now;
    }
    const data = { page_path: window.location.pathname, ...payload };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...data });
    window.gtag?.("event", event, data);
    if (method) {
      window.gtag?.("event", "generate_lead", { method, ...data });
    }
    if (import.meta.env.DEV) console.debug("[track]", event, data);
  } catch {
    /* never break the page for analytics */
  }
}

/**
 * Tracks every WhatsApp (wa.me) and phone (tel:) link on every page, including
 * links without their own onClick tracking. Runs after component handlers, so a
 * button's more specific "location" label wins and duplicates are dropped.
 */
export function installLeadTracking() {
  if (typeof window === "undefined") return;
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const event: EventName | null = href.startsWith("tel:")
      ? "call_click"
      : /wa\.me|whatsapp\.com/i.test(href)
        ? "whatsapp_click"
        : null;
    if (!event) return;
    const area = link.closest("section[id], header, footer, nav, section");
    const location =
      (area as HTMLElement | null)?.id || area?.tagName.toLowerCase() || "page";
    track(event, { location: `auto_${location}` });
  };
  window.addEventListener("click", onClick);
  return () => window.removeEventListener("click", onClick);
}
