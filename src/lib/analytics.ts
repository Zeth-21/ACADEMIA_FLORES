"use client";

const UTM_STORAGE_KEY = "flores_lead_source_v1";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Captura parámetros UTM y referrer al ingresar a la landing para saber
 * de qué campaña llega cada inscripción.
 */
export function captureLeadSource(): string {
  if (typeof window === "undefined") return "directo";

  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");
  const utmMedium = params.get("utm_medium");
  const utmCampaign = params.get("utm_campaign");
  const utmContent = params.get("utm_content");

  if (utmSource || utmMedium || utmCampaign) {
    const parts = [
      utmSource ? `src:${utmSource}` : null,
      utmMedium ? `med:${utmMedium}` : null,
      utmCampaign ? `camp:${utmCampaign}` : null,
      utmContent ? `cont:${utmContent}` : null,
    ].filter(Boolean);
    const sourceStr = parts.join(" | ");
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, sourceStr);
    } catch {
      // ignore storage errors
    }
    return sourceStr;
  }

  try {
    const existing = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (existing) return existing;
  } catch {
    // ignore
  }

  const ref = document.referrer;
  if (ref) {
    try {
      const host = new URL(ref).hostname;
      if (host && host !== window.location.hostname) {
        const refStr = `ref:${host}`;
        sessionStorage.setItem(UTM_STORAGE_KEY, refStr);
        return refStr;
      }
    } catch {
      // ignore invalid referrer
    }
  }

  return "directo";
}

export function getStoredLeadSource(): string {
  if (typeof window === "undefined") return "directo";
  try {
    return sessionStorage.getItem(UTM_STORAGE_KEY) || "directo";
  } catch {
    return "directo";
  }
}

export function trackLeadConversion(programName: string, value: number | null) {
  if (typeof window === "undefined") return;

  // Google Analytics 4
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      currency: "PEN",
      value: value ?? 0,
      item_category: programName,
    });
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: programName,
      currency: "PEN",
      value: value ?? 0,
    });
  }
}
