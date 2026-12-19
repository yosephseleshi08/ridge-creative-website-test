// Lightweight, cookie-less page-view counter tracking route path and referrer only.
// Non-blocking fallback: if no endpoint is configured or unreachable, fails silently.
export function trackPageView(routePath: string): void {
  try {
    const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined;
    if (!endpoint) return;

    const payload = JSON.stringify({
      path: routePath,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      ts: new Date().toISOString(),
    });

    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
    } else {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Silent zero-blocking fallback
      });
    }
  } catch {
    // Silent zero-blocking fallback
  }
}
