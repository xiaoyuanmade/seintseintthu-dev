export function initAnalytics() {
  const containerId = import.meta.env.VITE_GTM_CONTAINER_ID;
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!containerId && !measurementId) {
    return;
  }

  window.dataLayer = window.dataLayer || [];

  if (containerId && !document.querySelector(`script[data-gtm-id="${containerId}"]`)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const tagManagerScript = document.createElement('script');
    tagManagerScript.async = true;
    tagManagerScript.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    tagManagerScript.dataset.gtmId = containerId;
    document.head.appendChild(tagManagerScript);
  }

  if (measurementId && !document.querySelector(`script[data-ga-id="${measurementId}"]`)) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { anonymize_ip: true });

    const analyticsScript = document.createElement('script');
    analyticsScript.async = true;
    analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    analyticsScript.dataset.gaId = measurementId;
    document.head.appendChild(analyticsScript);
  }
}
