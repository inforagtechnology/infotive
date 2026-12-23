const VISITOR_KEY = 'infotive_vid';
const SESSION_KEY = 'infotive_sid';

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrSetId(storage, key) {
  try {
    let val = storage.getItem(key);
    if (!val) {
      val = makeId();
      storage.setItem(key, val);
    }
    return val;
  } catch {
    return makeId();
  }
}

function sendJson(endpoint, payload) {
  if (!supabase) return;
  if (endpoint.includes('pageview')) {
    supabase.from('page_views').insert({
      path: payload.path,
      referrer: payload.referrer || 'Direct',
      session_id: payload.sessionId || '',
      visitor_id: payload.visitorId || '',
    }).then(() => {});
  } else {
    supabase.from('web_vitals').insert({
      path: payload.path,
      lcp: payload.lcp,
      fcp: payload.fcp,
      cls: payload.cls,
      ttfb: payload.ttfb,
      dom_load: payload.domLoad,
      load_time: payload.loadTime,
    }).then(() => {});
  }
}

export function trackPageView(pathname) {
  if (!pathname || pathname.startsWith('/admin')) return;
  sendJson('/api/analytics/pageview', {
    path: pathname,
    referrer: document.referrer || '',
    visitorId: getOrSetId(localStorage, VISITOR_KEY),
    sessionId: getOrSetId(sessionStorage, SESSION_KEY),
  });
}

let vitalsStarted = false;
export function initWebVitals() {
  if (vitalsStarted || typeof window === 'undefined') return;
  if (window.location.pathname.startsWith('/admin')) return;
  vitalsStarted = true;

  const collected = { path: window.location.pathname };
  let sent = false;

  const flush = () => {
    if (sent) return;
    sent = true;
    try {
      const nav = performance.getEntriesByType('navigation')[0];
      if (nav) {
        collected.ttfb = Math.round(nav.responseStart);
        collected.domLoad = Math.round(nav.domContentLoadedEventEnd);
        collected.loadTime = Math.round(nav.loadEventEnd || nav.duration);
      }
      const paints = performance.getEntriesByType('paint');
      const fcp = paints.find((p) => p.name === 'first-contentful-paint');
      if (fcp && collected.fcp === undefined) collected.fcp = Math.round(fcp.startTime);
    } catch {
      /* ignore timing errors */
    }
    sendJson('/api/analytics/vitals', collected);
  };

  if (typeof PerformanceObserver !== 'undefined') {
    try {
      const lcpObs = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) collected.lcp = Math.round(last.startTime);
      });
      lcpObs.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      /* unsupported browser */
    }

    try {
      let cls = 0;
      const clsObs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) cls += entry.value;
        }
        collected.cls = Math.round(cls * 1000) / 1000;
      });
      clsObs.observe({ type: 'layout-shift', buffered: true });
    } catch {
      /* unsupported browser */
    }
  }

  window.addEventListener('load', () => setTimeout(flush, 1800), { once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}
import { supabase } from './api.js';

