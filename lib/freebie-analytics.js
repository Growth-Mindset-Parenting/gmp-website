// GA4 events for the freebie-page A/B test. `variant` and `slug` must be
// registered as GA4 custom dimensions (event-scoped) to appear in reports.
//
// Both events go through whenGtag. freebie_view fires from the page's
// useEffect on mount, and React runs the page's effects before the effect of
// <GoogleAnalytics> (rendered after {children} in app/layout.jsx) that defines
// window.gtag. Calling window.gtag directly here dropped every freebie_view
// from launch (2026-07-11) until 2026-12-02. whenGtag waits for it, and still
// no-ops when GA is not configured or during SSR.
import { whenGtag } from './analytics';

export function trackFreebieView(variant, slug) {
  whenGtag((gtag) => gtag('event', 'freebie_view', { variant, slug }));
}

export function trackFreebieSubscribe(variant, slug) {
  whenGtag((gtag) => gtag('event', 'freebie_subscribe', { variant, slug }));
}
