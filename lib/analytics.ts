export type ConversionEventName =
  | "generate_lead"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "service_card_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function trackEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Never allow analytics failures to block user navigation or inquiry CTAs
  }
}
