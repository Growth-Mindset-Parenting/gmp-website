import { existsSync } from 'node:fs';
// Checks that The Screen Reset switches itself at the right moments: the
// price on /screen-reset/, the checkout link the buy buttons use, the site
// banner and the popup.
//
// Nobody presses anything when the course goes on sale at $67 (Tue Dec 8
// 2026, 5:00am Central) or when $99 starts (Mon Dec 21, 00:00 Central) — the
// site reads the clock. If SCREEN_RESET_SALE_ENDS is ever set back to null,
// the "no end date" checks below run instead. So the
// only thing between a correct switch and a wrong one is this arithmetic,
// and December is Central STANDARD time (UTC-6), an hour different from
// the October dates the Autopilot launch used.
//
// Run it with:
//   npx tsx scripts/screen-reset-phase-check.mjs
//   npx tsx scripts/screen-reset-phase-check.mjs --require-live-checkout
//
// The second form also FAILS if a checkout link in data/screen-reset-sales.js
// is still the placeholder. Run that one before going live. Without the flag
// a placeholder is only a warning, so the date checks can run before the
// Kajabi offers exist.
// (tsx, because the data files import each other without a file extension.)

const REQUIRE_LIVE = process.argv.includes('--require-live-checkout');

const schedule = await import('../data/launch-schedule.js');
const sales = await import('../data/screen-reset-sales.js');
const banner = await import('../data/site-banner.js');
const popup = await import('../data/site-popup.js');
const { buildBannerScript } = await import('../lib/banner-script.js');
const { BANNER_COOKIE } = await import('../lib/analytics.js');

let failed = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(62)} ${detail}`);
};

// Central time written out in full, so the hour offset is visible: -06:00.
const at = (central) => Date.parse(central);

console.log('— the two dates —');
check(schedule.SCREEN_RESET_SALE_STARTS === at('2026-12-08T05:00:00-06:00'), 'on sale Tue Dec 8 2026, 5:00am Central (UTC-6)', new Date(schedule.SCREEN_RESET_SALE_STARTS).toISOString());
const OPEN_ENDED = schedule.SCREEN_RESET_SALE_ENDS == null;
check(OPEN_ENDED || schedule.SCREEN_RESET_SALE_ENDS > schedule.SCREEN_RESET_SALE_STARTS, 'sale end is either not set, or after the start', OPEN_ENDED ? 'not set (open-ended sale)' : new Date(schedule.SCREEN_RESET_SALE_ENDS).toISOString());
const centralDay = (ms) => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(ms);
if (!OPEN_ENDED) check(schedule.SCREEN_RESET_SALE_ENDS === at('2026-12-21T00:00:00-06:00'), '$99 from Mon Dec 21 2026, 00:00 Central (UTC-6)', new Date(schedule.SCREEN_RESET_SALE_ENDS).toISOString());
console.log(`      sale starts, in Texas: ${centralDay(schedule.SCREEN_RESET_SALE_STARTS)}`);
if (!OPEN_ENDED) console.log(`      last minute of sale:   ${centralDay(schedule.SCREEN_RESET_SALE_ENDS - 60000)}`);

// [moment in Central time, price, banner, popup, what it is]
const CASES = [
  ['2026-12-07T12:00:00-06:00', 'sale', null, null, 'Mon Dec 7, 12:00 CST (day before; page previews the sale)'],
  ['2026-12-08T04:59:59-06:00', 'sale', null, null, 'Tue Dec 8, 4:59:59am CST (one second before launch)'],
  ['2026-12-08T05:00:01-06:00', 'sale', 'screenResetSale', 'screenResetSale', 'Tue Dec 8, 5:00:01am CST (sale has just started)'],
  ...(OPEN_ENDED
    ? [
        ['2026-12-01T00:00:01-06:00', 'sale', 'screenResetSale', 'screenResetSale', 'Tue Dec 1, 00:00:01 CST (old end date passed; sale continues)'],
        ['2027-06-01T12:00:00-05:00', 'sale', 'screenResetSale', 'screenResetSale', 'Jun 1 2027 (no end date set: still the sale)'],
      ]
    : [
        [new Date(schedule.SCREEN_RESET_SALE_ENDS - 60000).toISOString(), 'sale', 'screenResetSale', 'screenResetSale', 'last minute of the sale'],
        [new Date(schedule.SCREEN_RESET_SALE_ENDS + 1000).toISOString(), 'full', 'screenReset', null, 'one second after the sale ends (full price)'],
      ]),
];

// Runs the real before-paint banner script against a fake page, so the text
// that ships in the HTML is what gets tested — not a copy of its logic.
const versions = Object.fromEntries(Object.entries(banner.BANNERS).map(([k, b]) => [k, b.version]));
const script = buildBannerScript({
  schedule: banner.SCHEDULE,
  versions,
  hiddenPaths: banner.HIDDEN_PATHS,
  cookie: BANNER_COOKIE,
});
function runScript(ms, path, cookie = '') {
  const attrs = {};
  const document = {
    documentElement: { setAttribute: (k, v) => { attrs[k] = v; } },
    cookie,
  };
  new Function('document', 'location', 'Date', script)(document, { pathname: path }, { now: () => ms });
  return attrs;
}
const shownBy = (attrs) => (attrs['data-banner'] === 'hidden' ? null : attrs['data-banner-phase'] ?? null);

// What a visitor actually reads: the real page components, drawn to HTML
// here for a given price state. (The components are written in JSX with no
// React import, which Next.js fills in; outside Next.js it has to be put in
// by hand, hence globalThis.React.)
globalThis.React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');
const { default: ScreenResetSales } = await import('../components/ScreenResetSales.jsx');
const { default: SiteBanner } = await import('../components/SiteBanner.jsx');
const el = globalThis.React.createElement;
const pageHtml = {
  sales: (phase) => renderToStaticMarkup(el(ScreenResetSales, { phase, open: true })),
};
// Every banner on the schedule is in the page's HTML; this is one of them.
const bannersHtml = renderToStaticMarkup(el(SiteBanner));
const bannerHtml = (phase) => (bannersHtml.match(new RegExp(`<aside[^>]*data-phase="${phase}"[\\s\\S]*?</aside>`)) || [''])[0];
// Tags out, so only the words a visitor sees are left. The screen-reader
// label inside a crossed-out price goes too.
const words = (html) => html.replace(/<span class="[^"]*sr[^"]*">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
// A crossed-out "$99": <s …>(Regular price )$99</s>.
const STRUCK = /<s\b[^>]*>(?:<span[^>]*>Regular price <\/span>)?\$99<\/s>/g;
// True when every "$67" in the HTML sits right next to a crossed-out $99.
// `allow` lists sentences where a bare $67 is fine (the FAQ answer).
function everySalePriceIsAnchored(html, allow = []) {
  let rest = html;
  for (const sentence of allow) rest = rest.split(sentence).join('');
  const struckAt = [...rest.matchAll(STRUCK)].map((m) => [m.index, m.index + m[0].length]);
  const bare = [];
  for (const m of rest.matchAll(/\$67/g)) {
    // "Next to" = nothing but tags and spaces between the two prices.
    const near = struckAt.some(([a, b]) => {
      const between = m.index >= b ? rest.slice(b, m.index) : rest.slice(m.index + 3, a);
      return (m.index >= b || m.index + 3 <= a) && between.replace(/<[^>]*>/g, '').trim() === '';
    });
    if (!near) bare.push(rest.slice(Math.max(0, m.index - 60), m.index + 20));
  }
  return { ok: bare.length === 0, count: [...rest.matchAll(/\$67/g)].length, bare };
}
const SALE_WORDS = /\$67|Black Friday|Holiday [Pp]ricing|Nov(ember)? 30/;
const firstHit = (text, re) => { const m = text.match(re); return m ? `found "${text.slice(Math.max(0, m.index - 30), m.index + 30).trim()}"` : ''; };

// Both switch positions, whatever it is set to today.
console.log('\n— "Coming soon" vs on sale —');
const drawn = (open) => renderToStaticMarkup(el(ScreenResetSales, { phase: 'sale', open }));
const count = (html, re) => [...html.matchAll(re)].length;
check(count(drawn(false), /offers\/|data-checkout/g) === 0 && count(drawn(false), /srs-soon/g) === 6, 'not on sale: 6 "Coming soon" labels, no checkout links');
check(!/Get The Screen Reset/.test(words(drawn(false))) && !/srs-sticky/.test(drawn(false)), 'not on sale: no buy wording, no sticky bar');
check(count(drawn(true), /data-checkout/g) === 7 && !/Coming soon/.test(drawn(true)), 'on sale: 7 buy buttons, no "Coming soon"');
// Raw HTML, not words(): words() drops every srs-* span.
check(!/Secure checkout|Start this weekend/.test(drawn(false)), 'not on sale: no "Secure checkout" or "Start this weekend"');
check(/Holiday pricing/.test(drawn(false)) && /\$67/.test(drawn(false)) && /14-day guarantee/.test(drawn(false)), 'not on sale: $67, "Holiday pricing" and the guarantee still show');
check(/Secure checkout/.test(drawn(true)) && /Start this weekend/.test(drawn(true)), 'on sale: "Secure checkout" and "Start this weekend" are back');
check(!/ends in/.test(words(drawn(false))), 'not on sale: no countdown next to "Coming soon"');

// Buy buttons switch on at the same moment as the banner and popup.
const S0 = schedule.SCREEN_RESET_SALE_STARTS;
check(!schedule.screenResetOpenAt(S0 - 1000) && schedule.screenResetOpenAt(S0), 'buy buttons: "Coming soon" until 5:00am Dec 8, buy links from then');
for (const day of ['2026-12-03', '2026-12-07']) {
  const ms = at(`${day}T12:00:00-06:00`);
  check(!schedule.screenResetOpenAt(ms) && banner.phaseAt(ms) === null && popup.phaseAt(ms) === null && shownBy(runScript(ms, '/')) === null, `before launch: "Coming soon", no banner, no popup on ${day}`);
}

const overridden = banner.OVERRIDE || popup.OVERRIDE;
if (overridden) {
  console.log(`\nNOTE: OVERRIDE is set (banner=${banner.OVERRIDE} popup=${popup.OVERRIDE}), so the banner/popup date checks below will not match the dates.`);
}

for (const [central, price, bannerPhase, popupPhase, label] of CASES) {
  const now = at(central);
  console.log(`\n— ${label} —`);
  const actualPrice = schedule.screenResetPriceAt(now);
  check(actualPrice === price, 'price phase', `expected=${price} actual=${actualPrice}`);

  const c = sales.checkoutFor(actualPrice);
  const wantUrl = price === 'full' ? sales.CHECKOUT_FULL_URL : sales.CHECKOUT_SALE_URL;
  const wantValue = price === 'full' ? 99 : 67;
  const which = price === 'full' ? 'CHECKOUT_FULL_URL' : 'CHECKOUT_SALE_URL';
  check(c.url === wantUrl && c.value === wantValue, `checkout link is ${which}, value ${wantValue}`, `url=${c.url} value=${c.value}`);
  const shownPrice = sales.forPhase(sales.SCREEN_RESET.pricing.price, actualPrice);
  const anchor = sales.forPhase(sales.SCREEN_RESET.pricing.anchor, actualPrice);
  check(shownPrice === `$${wantValue}` && (price === 'full' ? anchor === null : anchor === '$99'), 'price on the card', `price=${shownPrice} crossed-out=${anchor}`);

  const b = banner.phaseAt(now);
  check(b === bannerPhase, 'banner phase', `expected=${bannerPhase} actual=${b}`);
  const painted = shownBy(runScript(now, '/about/'));
  check(painted === bannerPhase, '  before-paint script agrees', `shows=${painted}`);

  const p = popup.phaseAt(now);
  check(p === popupPhase, 'popup phase', `expected=${popupPhase} actual=${p}`);

  // What is on the screen at this moment: sales page, courses page, banner, popup.
  const salesHtml = pageHtml.sales(actualPrice);
  const shownBanner = b ? bannerHtml(b) : '';
  const shownPopup = p ? popup.POPUPS[p] : null;
  if (price === 'sale') {
    const sp = everySalePriceIsAnchored(salesHtml);
    check(sp.ok && sp.count >= 3, 'sales page: every $67 sits next to a crossed-out $99', `${sp.count}${sp.bare.length ? ' | bare: ' + sp.bare[0] : ''}`);
    check(/Holiday pricing/.test(words(salesHtml)), 'sales page: says Holiday pricing');
    check(!/Black Friday|Nov(ember)? 30/.test(words(salesHtml)), 'sales page: no Black Friday, no Nov 30', firstHit(words(salesHtml), /Black Friday|Nov(ember)? 30/));
    const hasCountdown = /ends in/.test(words(salesHtml));
    check(hasCountdown === !OPEN_ENDED, `sales page: countdown ${OPEN_ENDED ? 'hidden (no end date)' : 'shown'}`);
    if (b) {
      const bp = everySalePriceIsAnchored(shownBanner);
      // Two lines in the HTML (wide screens and phones), one shown at a time.
      check(bp.ok && bp.count === 2, 'banner: $99 crossed out next to $67, on both lines', `count=${bp.count}`);
      check(/^ ?Holiday pricing: The Screen Reset, a minicourse to help parents stop fighting over screens\. \$99 \$67 Holiday pricing: The Screen Reset, \$99 \$67 Get it now/.test(words(shownBanner)), 'banner: reads as approved', words(shownBanner).trim().slice(0, 90));
      check(!/Black Friday|Nov(ember)? 30/.test(words(shownBanner)), 'banner: no Black Friday, no Nov 30');
    } else {
      check(shownBanner === '', 'no banner yet');
    }
    if (shownPopup) {
      check(shownPopup.eyebrow === 'Holiday pricing', 'popup: Holiday pricing line', shownPopup.eyebrow);
      check(OPEN_ENDED ? shownPopup.countdownTo == null : shownPopup.countdownTo === schedule.SCREEN_RESET_SALE_ENDS, `popup: countdown ${OPEN_ENDED ? 'off' : 'on'}`);
      check(shownPopup.priceAnchor === '$99' && shownPopup.price === '$67', 'popup: $99 crossed out next to $67', `crossed-out=${shownPopup.priceAnchor} price=${shownPopup.price}`);
    } else {
      check(shownPopup === null, 'no popup yet');
    }
  } else {
    for (const [name, html] of [['sales page', salesHtml], ['banner', shownBanner]]) {
      const text = words(html);
      check(html.length > 0 && !/<s\b/.test(html), `${name}: nothing crossed out`);
      check(!SALE_WORDS.test(text), `${name}: no $67, no Black Friday, no Nov 30`, firstHit(text, SALE_WORDS));
    }
    check(/\$99/.test(words(salesHtml)), 'sales page shows $99');
    check(shownPopup === null, 'popup: none');
  }
}

console.log('\n— exact switch moments (one second either side) —');
const S = schedule.SCREEN_RESET_SALE_STARTS;
const E = schedule.SCREEN_RESET_SALE_ENDS;
check(banner.phaseAt(S - 1000) === null && popup.phaseAt(S - 1000) === null, 'one second before sale start: no banner, no popup');
check(banner.phaseAt(S) === 'screenResetSale' && popup.phaseAt(S) === 'screenResetSale', 'at sale start: sale banner and sale popup');
if (OPEN_ENDED) {
  check(!banner.SCHEDULE.some(([start]) => start == null), 'banner schedule has no empty (null) switch time');
  for (const far of ['2026-12-01T00:00:00-06:00', '2027-01-01T00:00:00-06:00', '2030-01-01T00:00:00-06:00']) {
    check(schedule.screenResetPriceAt(at(far)) === 'sale' && banner.phaseAt(at(far)) === 'screenResetSale' && popup.phaseAt(at(far)) === 'screenResetSale', `no end date: still $67, sale banner, sale popup at ${far.slice(0, 10)}`);
  }
} else {
  check(schedule.screenResetPriceAt(E - 1000) === 'sale' && banner.phaseAt(E - 1000) === 'screenResetSale' && popup.phaseAt(E - 1000) === 'screenResetSale', 'one second before sale end: still $67, sale banner, sale popup');
  check(schedule.screenResetPriceAt(E) === 'full' && banner.phaseAt(E) === 'screenReset' && popup.phaseAt(E) === null, 'at sale end: $99, plain banner, no popup');
}

console.log('\n— sale copy vs full-price copy —');
const strings = [];
(function walk(v, phase, out) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => walk(x, phase, out));
  else if (v && typeof v === 'object') {
    if ('sale' in v && 'full' in v) walk(sales.forPhase(v, phase), phase, out);
    else if (!(v.saleOnly && phase === 'full')) Object.values(v).forEach((x) => walk(x, phase, out));
  }
  return out;
})(sales.SCREEN_RESET, 'full', strings);
// The countdown label only renders in the sale state (the component checks).
const fullText = strings.filter((x) => x !== sales.SCREEN_RESET.hero.countdown.title).join(' | ');
check(!/\$67|November 30|Nov 30|Holiday/.test(fullText), 'full-price copy never mentions $67, Holiday pricing or Nov 30', (fullText.match(/[^|]*(\$67|Holiday|Nov(ember)? 30)[^|]*/) || [''])[0].trim());
check(/\$99/.test(fullText), 'full-price copy shows $99');
// The page drawn at full price, whatever today's date: ready for when the
// sale ends.
for (const [name, html] of [['sales page', pageHtml.sales('full')]]) {
  check(!/<s\b/.test(html) && !SALE_WORDS.test(words(html)), `${name} at full price: nothing crossed out, no sale words`, firstHit(words(html), SALE_WORDS));
}
const eb = banner.BANNERS.screenReset;
check(!/\$|Nov|\d{4}/.test(eb.text + eb.textShort) && !eb.countdownTo, 'plain banner has no price, date or countdown', eb.textShort);
check(banner.BANNERS.screenResetSale.countdownTo === E && popup.POPUPS.screenResetSale.countdownTo === E, OPEN_ENDED ? 'sale banner and popup have no countdown (no end date)' : 'sale banner and popup count down to the sale end');

console.log('\n— pages that hide the banner and popup —');
const mid = at('2026-12-10T12:00:00-06:00');
// Four days after the sale ends, or Dec 5 2026 while there is no end date.
const after = OPEN_ENDED ? at('2026-12-05T12:00:00-06:00') : schedule.SCREEN_RESET_SALE_ENDS + 4 * 86400000;
for (const path of ['/screen-reset/', '/screen-reset/thank-you/', '/autopilot/', '/autopilot/thank-you/', '/autopilot/enroll-preview/', '/workshop/', '/workshop/thank-you/', '/workshop/replay/']) {
  check(runScript(mid, path)['data-banner'] === 'hidden' && runScript(after, path)['data-banner'] === 'hidden', `banner hidden on ${path}`);
  check(popup.HIDDEN_PATHS.screenResetSale.includes(path), `popup hidden on ${path}`);
}
check(shownBy(runScript(mid, '/')) === 'screenResetSale', 'sale banner shows on the home page');
check(shownBy(runScript(mid, '/about')) === 'screenResetSale', 'sale banner shows on /about (no trailing slash)');
check(shownBy(runScript(mid, '/screen-reset')) === null, 'banner hidden on /screen-reset (no trailing slash)');

console.log('\n— dismissing the banner —');
const saleCookie = `${BANNER_COOKIE}=${encodeURIComponent(versions.screenResetSale)}`;
check(runScript(mid, '/about/', saleCookie)['data-banner'] === 'hidden', 'a dismissed sale banner stays hidden during the sale');
if (!OPEN_ENDED) check(shownBy(runScript(after, '/about/', saleCookie)) === 'screenReset', 'someone who dismissed the sale banner still sees the plain one');
check(popup.POPUPS.screenResetSale.seenKey && !Object.entries(popup.POPUPS).some(([k, v]) => k !== 'screenResetSale' && v.seenKey === popup.POPUPS.screenResetSale.seenKey), 'the popup has its own seenKey', popup.POPUPS.screenResetSale.seenKey);

console.log('\n— Autopilot is untouched —');
check(banner.AUTOPILOT_OVERRIDE === 'off' && popup.AUTOPILOT_OVERRIDE === 'off', 'Autopilot banner and popup are still switched off');
const AUTOPILOT = ['waitlist', 'workshop', 'sales'];
for (const central of ['2026-11-17T12:00:00-06:00', '2026-11-20T12:00:00-06:00', '2026-11-25T12:00:00-06:00', '2026-12-05T12:00:00-06:00']) {
  const b = banner.phaseAt(at(central));
  const p = popup.phaseAt(at(central));
  check(!AUTOPILOT.includes(b) && !AUTOPILOT.includes(p), `no Autopilot banner or popup at ${central}`, `banner=${b} popup=${p}`);
}
check(schedule.autopilotPageAt(mid) === 'waitlist' && schedule.autopilotPageAt(after) === 'waitlist', '/autopilot/ is still the waitlist page');

console.log('\n— freebie essay picture banner (all essays) —');
const essayBanner = await import('../content/essays/autopilot-banner.js');
const { ESSAYS } = await import('../content/essays/index.js');
const slugs = Object.keys(ESSAYS);
check(slugs.length === 8, 'there are 8 freebie essays', slugs.join(', '));
for (const slug of slugs) {
  const e = ESSAYS[slug];
  const before = essayBanner.essayBannerAt(e, schedule.SCREEN_RESET_SALE_STARTS - 1000);
  const start = essayBanner.essayBannerAt(e, schedule.SCREEN_RESET_SALE_STARTS);
  const end = schedule.SCREEN_RESET_SALE_ENDS == null ? null : essayBanner.essayBannerAt(e, schedule.SCREEN_RESET_SALE_ENDS);
  const lastSale = schedule.SCREEN_RESET_SALE_ENDS == null ? start : essayBanner.essayBannerAt(e, schedule.SCREEN_RESET_SALE_ENDS - 1000);
  check(!before || !/screen-reset/.test(before.href), `${slug}: before launch, no Screen Reset banner`, before ? before.href.slice(0, 40) : 'none');
  check(start.image.src.includes('holiday') && start.href === `/screen-reset/?utm_source=website&utm_medium=essay&utm_campaign=screen-reset-launch&utm_content=${slug}-essay-banner`, `${slug}: at launch, $67 holiday banner`);
  check(lastSale.image.src.includes('holiday'), `${slug}: last second of sale, still $67 banner`);
  if (end) check(end.image.src.includes('-99-') && end.href === `/screen-reset/?utm_source=website&utm_medium=essay&utm_campaign=screen-reset&utm_content=${slug}-essay-banner`, `${slug}: at sale end, $99 banner`);
}
for (const img of Object.values(essayBanner.SCREEN_RESET_ESSAY_BANNERS)) {
  check(existsSync(new URL(`../public${img.src}`, import.meta.url)), `picture exists: ${img.src}`);
}

console.log('\n— checkout links —');
const placeholders = [
  ['CHECKOUT_SALE_URL', sales.CHECKOUT_SALE_URL],
  ['CHECKOUT_FULL_URL', sales.CHECKOUT_FULL_URL],
].filter(([, url]) => url === sales.CHECKOUT_PLACEHOLDER || /placeholder|todo/i.test(url));
for (const [name, url] of [['CHECKOUT_SALE_URL', sales.CHECKOUT_SALE_URL], ['CHECKOUT_FULL_URL', sales.CHECKOUT_FULL_URL]]) {
  let host = '';
  try { host = new URL(url).hostname; } catch { /* reported below */ }
  check(/(^|\.)(courses\.growthmindsetparenting\.com|mykajabi\.com)$/i.test(host), `${name} is a Kajabi link (utm tags will be carried)`, url);
}
if (placeholders.length === 0) {
  check(true, 'both checkout links are real (no placeholder)');
  check(sales.CHECKOUT_SALE_URL !== sales.CHECKOUT_FULL_URL, 'the $67 and $99 links are different offers');
} else if (REQUIRE_LIVE) {
  for (const [name, url] of placeholders) check(false, `${name} is still a PLACEHOLDER`, url);
} else {
  for (const [name] of placeholders) console.log(`WARN  ${name} is still a placeholder (allowed without --require-live-checkout)`);
}

if (failed) {
  console.error(`\n${failed} check(s) wrong.`);
  if (REQUIRE_LIVE && placeholders.length) {
    console.error('NOT READY TO GO LIVE: put the real Kajabi checkout links in data/screen-reset-sales.js.');
  }
  process.exit(1);
}
console.log(`\nAll Screen Reset checks correct.${placeholders.length ? ' (Checkout links are still placeholders.)' : ''}`);
