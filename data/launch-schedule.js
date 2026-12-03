// The Autopilot launch clock — the moments the site banner and the popup
// switch by themselves. Both read these, so there is only one set of switch
// times on the site to keep right.
//
// All times are UTC. October is CDT (UTC-5).

// The workshop popup starts: Wed Sep 30 2026, 00:00 CT.
export const POPUP_OPENS = Date.parse('2026-09-30T05:00:00Z');

// Doors open: Sat Oct 3 2026, 00:00 CT. /autopilot/ stops being the waitlist
// page and becomes the sales page. app/autopilot/page.jsx is re-rendered on
// the server about every 60 seconds, so it flips without a deploy.
export const DOORS_OPEN = Date.parse('2026-10-03T05:00:00Z');

// Round 1 sales are over (Katie, 2026-10-14): /autopilot/ is the round 2
// waitlist page until this changes. Set to 'sales' to put the sales page back,
// or null to follow DOORS_OPEN again. The freebie essays' banner and bottom
// button follow this too (content/essays/autopilot-banner.js).
export const AUTOPILOT_PAGE = 'waitlist';

// Which page /autopilot/ shows at a given moment: 'waitlist' or 'sales'.
export function autopilotPageAt(now = Date.now()) {
  if (AUTOPILOT_PAGE) return AUTOPILOT_PAGE;
  return now >= DOORS_OPEN ? 'sales' : 'waitlist';
}

// The workshop popup hands over to the sales popup: Mon Oct 5 2026, 1pm CT
// (the end of the second workshop). Pinned on 2026-10-08 — it used to follow
// the last session's endUtc, but the extra Oct 12 session would have pulled
// the workshop popup back for all of cart week.
export const SALES_STARTS = Date.parse('2026-10-05T18:00:00Z');

// Cart closes Mon Oct 12 2026, 10pm CT. The countdown timers count to this
// and vanish when it passes.
export const CART_CLOSES = Date.parse('2026-10-13T03:00:00Z');

// When the pencil banner, the popup and the freebie essay banner turn off.
// null = they stay on. Katie (2026-10-12): keep them on past cart close; she
// will say when to turn them off. To turn all three off, set this to a moment
// that has passed, e.g. Date.parse('2026-10-13T03:00:00Z'), and deploy.
export const PROMOS_OFF = null;

// A schedule is a list of [startMs, phase] in time order; `null` means
// nothing shows. Before the first start, nothing shows either. Kept as plain
// data so the banner's before-paint script (lib/banner-script.js) can carry
// the very same list into the page.
export function phaseFrom(schedule, now = Date.now()) {
  let phase = null;
  for (const [start, p] of schedule) {
    if (now >= start) phase = p;
  }
  return phase;
}

// ── The Screen Reset (self-paced course, launched Nov 2026) ─────────────────
//
// All times are UTC. Late November is Central STANDARD time (CST = UTC-6),
// NOT the UTC-5 used for the October dates above. Midnight in Texas is
// 06:00 UTC.

// IS THE SCREEN RESET ON SALE? The one switch for launch day.
//   false  /screen-reset/ is live but every buy button says "Coming soon" and
//          goes nowhere, there is no sticky buy bar, and the Screen Reset
//          banner and popup are off.
//   true   buy buttons go to Kajabi checkout; banner and popup follow the
//          dates below.
// Off since 2026-12-03 (Katie): the Kajabi course has no lessons in it yet.
// To launch: set this to true and deploy.
export const SCREEN_RESET_ON_SALE = false;

// The $67 launch price starts: Sat Nov 21 2026, 00:00 Central. The site
// banner and popup for The Screen Reset turn on at this moment.
export const SCREEN_RESET_SALE_STARTS = Date.parse('2026-11-21T06:00:00Z');

// The $67 price ends: NOT SET. The sale was first planned to end Mon Nov 30
// 2026, but Katie extended it on 2026-12-01 with no end date yet ("we don't
// know how long"). While this is null the site stays on $67, with $99
// crossed out, "Holiday pricing", and no countdowns anywhere.
//
// To end the sale: set this to the moment the $99 price starts, e.g.
//   Date.parse('2027-01-05T06:00:00Z')  // end of Mon Jan 4, Central (CST)
// and deploy. From that moment the price is $99, the popup turns off, and
// the banner switches to its plain "See the course" version.
export const SCREEN_RESET_SALE_ENDS = null;

// Which price /screen-reset/ shows at a given moment: 'sale' ($67) or
// 'full' ($99). Before the sale starts it is also 'sale', on purpose, so a
// preview of the page before launch day shows the launch-day version.
// With no end date set, it is always 'sale'.
export function screenResetPriceAt(now = Date.now()) {
  if (SCREEN_RESET_SALE_ENDS == null) return 'sale';
  return now >= SCREEN_RESET_SALE_ENDS ? 'full' : 'sale';
}
