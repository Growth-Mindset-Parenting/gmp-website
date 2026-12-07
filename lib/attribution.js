// Remembers which link brought a visitor to the site, so every signup form
// can tell Kit where the person came from (Kit custom fields utm_*).
// Naming rules for the tags: Growth_Mindset/Link_Tracking/Plans/2026-09-17-link-tracking-plan.md
//
// The cookie is SET by middleware.js (a server-set cookie keeps its full
// 90 days in Safari / Instagram / TikTok browsers; a script-set one is capped
// at 7). Browser code only READS it.
//   - A visit with utm_* tags saves them (newest tagged visit wins).
//   - Except our own buttons (banner, popup, essay buttons). They NEVER carry
//     utm_* tags: Google Analytics reads utm_* on every page, so a tagged
//     on-site link restarted the visit as "website / banner" and took the
//     credit (and the sale) from Instagram or email (744 GA sessions,
//     Sep 8 – Dec 6 2026). Instead they carry src_medium / src_campaign /
//     src_content, which Google Analytics ignores. This file reads those as
//     utm_source=website, so Kit still learns which on-site button a person
//     used, but only when we don't already know where they came from.
//   - A visit with no tags, from another website, saves that site as the
//     source (medium "referral"). A newer referral replaces an older referral,
//     but never replaces a tagged visit.
// Tracking must never break a signup: nothing here throws.

export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
export const ATTRIBUTION_COOKIE = 'gmp_src';
export const ATTRIBUTION_MAX_AGE = 60 * 60 * 24 * 90;

// Hosts that are never a "source": our own sites and the checkout/webinar
// tools people bounce back from.
const IGNORED_REFERRERS =
  /(^|\.)(growthmindsetparenting\.com|kajabi\.com|mykajabi\.com|stripe\.com|paypal\.com|zoom\.us|kit\.com|convertkit\.com)$|^localhost$/i;

const clean = (v) => String(v).trim().toLowerCase().slice(0, 100);

// Tags on links inside our own site. They never replace an outside source.
export const INTERNAL_SOURCE = 'website';
const isOutside = (tags) => Boolean(tags?.utm_source) && tags.utm_source !== INTERNAL_SOURCE;

// Our own on-site buttons' private markers -> the utm_* field they stand for.
const INTERNAL_FIELDS = { src_medium: 'utm_medium', src_campaign: 'utm_campaign', src_content: 'utm_content' };

// utm_* from a query string, any capitalization of the names. With no
// utm_source, an on-site button's src_* markers count as utm_source=website.
export function tagsFromSearch(searchParams) {
  const tags = {};
  const internal = {};
  try {
    for (const [k, v] of searchParams) {
      const key = k.toLowerCase();
      if (UTM_FIELDS.includes(key) && v && !tags[key]) tags[key] = clean(v);
      const mapped = INTERNAL_FIELDS[key];
      if (mapped && v && !internal[mapped]) internal[mapped] = clean(v);
    }
  } catch {
    // ignore
  }
  if (tags.utm_source) return tags;
  if (internal.utm_medium) return { utm_source: INTERNAL_SOURCE, ...internal };
  return {};
}

// What the cookie should become for this visit, or null to leave it alone.
export function nextAttribution({ searchParams, referrer, saved, landing }) {
  try {
    const tags = tagsFromSearch(searchParams);
    if (tags.utm_source) {
      if (tags.utm_source === INTERNAL_SOURCE && isOutside(saved)) return null;
      return { ...tags, landing: String(landing).slice(0, 100) };
    }
    if (saved?.utm_source && saved.utm_medium !== 'referral') return null;

    let host = '';
    try {
      host = referrer ? new URL(referrer).hostname.replace(/^www\./, '') : '';
    } catch {
      host = '';
    }
    if (!host || IGNORED_REFERRERS.test(host)) return null;
    if (saved?.utm_source === clean(host)) return null;
    return { utm_source: clean(host), utm_medium: 'referral', landing: String(landing).slice(0, 100) };
  } catch {
    return null;
  }
}

export function parseAttribution(raw) {
  try {
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

// ---- browser-only helpers (call from event handlers / effects) ----

function readCookie() {
  try {
    const hit = document.cookie.split('; ').find((c) => c.startsWith(`${ATTRIBUTION_COOKIE}=`));
    return hit ? parseAttribution(decodeURIComponent(hit.slice(ATTRIBUTION_COOKIE.length + 1))) : null;
  } catch {
    return null;
  }
}

// The visitor's tags, as { utm_source, utm_medium, ... } (only those present).
// Tags on the current URL win over the cookie, unless the URL's tags are our
// own (internal) and the cookie already holds an outside source.
export function getAttribution() {
  const out = {};
  try {
    const fromUrl = tagsFromSearch(new URLSearchParams(location.search));
    const saved = readCookie();
    const useUrl = fromUrl.utm_source && !(fromUrl.utm_source === INTERNAL_SOURCE && isOutside(saved));
    const source = useUrl ? fromUrl : saved || {};
    for (const key of UTM_FIELDS) {
      if (typeof source[key] === 'string' && source[key]) out[key] = clean(source[key]);
    }
  } catch {
    // ignore
  }
  return out;
}

// Adds the visitor's tags to an outgoing URL (e.g. Kajabi checkout), unless
// that URL already carries its own tags.
export function withAttribution(href) {
  try {
    const url = new URL(href, location.href);
    if (tagsFromSearch(url.searchParams).utm_source) return href;
    const tags = getAttribution();
    // Our own buttons' tags stay on our site: on Kajabi they would reach
    // Google Analytics as utm_source=website and steal the sale's credit.
    if (!tags.utm_source || tags.utm_source === INTERNAL_SOURCE) return href;
    for (const [k, v] of Object.entries(tags)) url.searchParams.set(k, v);
    return url.toString();
  } catch {
    return href;
  }
}
