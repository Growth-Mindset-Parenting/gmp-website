'use client';
import { trackPromotion } from '../lib/analytics';

// A plain <a> (not next/link, so nothing loads before a real click) that
// reports the click to Google Analytics as select_promotion. Used for the
// essay picture banner and the essay's bottom button, so the Promotions
// report shows WHICH essay sent readers to The Screen Reset or Autopilot:
//   promotion_id   = the essay (e.g. "capable")
//   promotion_name = where the button goes (e.g. "/screen-reset/")
//   creative_name  = "essay-banner" or "essay-button"
// Our own links never carry utm_* tags (see lib/attribution.js), so this
// event is how on-site clicks are counted.
export default function PromoLink({ href, className, promoId, creative, children }) {
  const destination = String(href).split('?')[0];
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackPromotion('select_promotion', { version: promoId, cta: destination }, creative)}
    >
      {children}
    </a>
  );
}
