/**
 * Optional Analytics & Conversion Tracking Helpers (GA4, GTM, Google Ads)
 * Disabled by default until runtime tracking IDs are provided.
 * No personal/sensitive data (phone, DOB, message) is ever sent to analytics.
 */

interface AnalyticsConfig {
  gaId?: string;
  gtmId?: string;
  adsId?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    __LAG_ANALYTICS__?: AnalyticsConfig;
  }
}

let analyticsInitialized = false;

function getConfig(): AnalyticsConfig {
  if (typeof window === 'undefined') return {};
  return window.__LAG_ANALYTICS__ || {};
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || analyticsInitialized) return;
  const { gaId, gtmId, adsId } = getConfig();
  if (!gaId && !gtmId && !adsId) return;
  analyticsInitialized = true;

  window.dataLayer = window.dataLayer || [];
  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  const primaryTagId = gaId || adsId;
  if (primaryTagId) {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`;
    document.head.appendChild(gtagScript);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ ...args });
    };
    window.gtag('js', new Date());
    if (gaId) window.gtag('config', gaId, { anonymize_ip: true });
    if (adsId) window.gtag('config', adsId);
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined') return;
  const { gaId, gtmId, adsId } = getConfig();
  if (!gaId && !gtmId && !adsId) return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackWhatsAppClick(source: string): void {
  trackEvent('whatsapp_click', { event_category: 'engagement', event_label: source });
}

export function trackPhoneClick(source: string): void {
  trackEvent('phone_click', { event_category: 'engagement', event_label: source });
}

export function trackConsultationSubmit(topic: string): void {
  trackEvent('consultation_submit', { event_category: 'conversion', event_label: topic });
}
