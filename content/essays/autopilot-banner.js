import {
  PROMOS_OFF,
  autopilotPageAt,
  screenResetOpenAt,
  screenResetPriceAt,
} from '../../data/launch-schedule';

// The Autopilot banner shown under the byline on every freebie essay.
// Phones get the tall version; wider screens get the wide one.
// Each essay sets its own `bannerHref` (waitlist) and `salesBannerHref`
// (Enroll now) so banner clicks are tracked apart from the essay's bottom
// button (see the GMP Link Tracker sheet, UTM tab).
export const AUTOPILOT_BANNER = {
  src: '/images/autopilot-banner-course-2x.png',
  width: 1200,
  height: 280,
  mobileSrc: '/images/autopilot-banner-course-mobile-3x.png',
  alt: 'Autopilot: a course built to help parents stop overfunctioning and develop their kids\' executive functioning. Join the waitlist.',
};

export const AUTOPILOT_SALES_BANNER = {
  src: '/images/autopilot-sales-banner-2x.png',
  width: 1200,
  height: 280,
  mobileSrc: '/images/autopilot-sales-banner-mobile-3x.png',
  alt: 'Autopilot: a 5 week course built to help parents stop overfunctioning and develop their kids\' executive functioning. Enrollment open 10/3 – 10/12. Enroll now.',
};

// The Screen Reset banners (Katie, 2026-12-07). They replace the Autopilot
// banner on EVERY freebie essay from the moment The Screen Reset goes on sale
// (SCREEN_RESET_SALE_STARTS, Mon Dec 7 2026 2:00pm Central): the $67
// "Holiday pricing" picture until SCREEN_RESET_SALE_ENDS, the $99 picture
// after. Same clock as the site banner, popup and /screen-reset/. One wide
// picture only (no tall phone version was made).
export const SCREEN_RESET_ESSAY_BANNERS = {
  sale: {
    src: '/images/screen-reset-essay-banner-holiday-2x.png',
    width: 1320,
    height: 320,
    alt: 'The Screen Reset: built to help parents stop fighting over screens and teach their kid to put them down on their own. Holiday pricing: $67, regularly $99. Get the minicourse.',
    campaign: 'screen-reset-launch',
  },
  full: {
    src: '/images/screen-reset-essay-banner-99-2x.png',
    width: 1320,
    height: 320,
    alt: 'The Screen Reset: built to help parents stop fighting over screens and teach their kid to put them down on their own. $99. Get the minicourse.',
    // Same tag as the $67 banner on purpose (Katie, 2026-12-07): one link per
    // spot, so the sheet shows where clicks come from, not which price was up.
    campaign: 'screen-reset-launch',
  },
};

// The link for an essay's Screen Reset banner. No utm_* tags (they steal
// credit in Google Analytics); src_* markers tell Kit which essay it was, and
// the click is counted by PromoLink. Same link at both prices.
export function screenResetEssayHref(slug, phase) {
  const { campaign } = SCREEN_RESET_ESSAY_BANNERS[phase];
  return `/screen-reset/?src_medium=essay&src_campaign=${campaign}&src_content=${slug}-essay-banner`;
}

// Which banner an essay shows right now. Switches by itself at doors open
// (DOORS_OPEN in data/launch-schedule.js), the same moment /autopilot/
// becomes the sales page, and turns off at PROMOS_OFF, the same moment as the
// pencil banner and popup (never, while PROMOS_OFF is null). `null` means no
// banner.
export function essayBannerAt(essay, now = Date.now()) {
  if (screenResetOpenAt(now)) {
    const phase = screenResetPriceAt(now);
    return { href: screenResetEssayHref(essay.slug, phase), image: SCREEN_RESET_ESSAY_BANNERS[phase] };
  }
  // Essays about another program (e.g. screens → The Screen Reset) skip the
  // Autopilot banner by setting noAutopilotBanner.
  if (essay.noAutopilotBanner) return null;
  if (PROMOS_OFF && now >= PROMOS_OFF) return null;
  if (autopilotPageAt(now) === 'sales') {
    return { href: essay.salesBannerHref, image: AUTOPILOT_SALES_BANNER };
  }
  return { href: essay.bannerHref, image: AUTOPILOT_BANNER };
}

// The button at the bottom of each essay. Waitlist until doors open, then
// Enroll in Autopilot (same clock as the banner above). `next` is the essay's
// closing section, which holds both links.
export function essayCtaAt(next, now = Date.now()) {
  // A closing section with its own fixed button (not Autopilot) keeps it always.
  if (next.fixedCta) {
    return { lead: next.ctaLead, label: next.ctaLabel, href: next.ctaHref };
  }
  if (autopilotPageAt(now) === 'sales') {
    return {
      lead: 'Enrollment is open through Monday, October 12 at 10pm Central.',
      label: 'Enroll in Autopilot',
      href: next.salesCtaHref,
    };
  }
  return { lead: next.ctaLead, label: next.ctaLabel, href: next.ctaHref };
}
