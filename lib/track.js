// Analytics events (no personal data). Works with GA4 (gtag) or Google Tag Manager (dataLayer).
export function track(name, params) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...(params || {}) });
    if (window.gtag) window.gtag('event', name, params || {});
  } catch (e) {}
}
