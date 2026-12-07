// On-site links must never carry utm_* (Google Analytics would restart the
// visit as "website / ..." and take the credit). Their src_* markers must
// still give Kit the same answers as before. Run: node scripts/test-internal-links.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { nextAttribution, tagsFromSearch } from '../lib/attribution.js';
import { waitlistSourceKey } from '../lib/waitlist-source.js';

let fail = 0;
const check = (ok, msg, got) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}${ok ? '' : ` -> ${JSON.stringify(got)}`}`); if (!ok) fail++; };
const q = (s) => new URLSearchParams(s);

// 1. No on-site link file contains utm_source=website.
const files = ['data/site-banner.js', 'data/site-popup.js', ...readdirSync('content/essays').map((f) => `content/essays/${f}`)];
for (const f of files) check(!/utm_(source|medium|campaign|content)=/.test(readFileSync(f, 'utf8')), `${f} has no utm_ tags in links`);

// 2. src_* reads as the old internal tags.
const t = tagsFromSearch(q('src_medium=essay&src_campaign=autopilot-waitlist&src_content=capable-essay-banner'));
check(t.utm_source === 'website' && t.utm_medium === 'essay' && t.utm_content === 'capable-essay-banner', 'src_* -> utm_source=website tags', t);
check(waitlistSourceKey(t) === 'essay-capable', 'essay banner still maps to Kit wl-from essay-capable', waitlistSourceKey(t));
check(waitlistSourceKey(tagsFromSearch(q('src_medium=banner&src_campaign=autopilot-waitlist'))) === 'banner', 'site banner still maps to wl-from banner');
check(waitlistSourceKey(tagsFromSearch(q('src_medium=popup&src_campaign=autopilot-sales'))) === 'popup', 'popup still maps to wl-from popup');
check(tagsFromSearch(q('utm_source=instagram&src_medium=banner')).utm_source === 'instagram', 'real utm_* wins over src_*');
check(Object.keys(tagsFromSearch(q('foo=1'))).length === 0, 'no tags -> nothing');

// 3. Multi-visit: Instagram visit, then banner click, then essay click.
let saved = null;
const visit = (search, referrer, landing) => {
  const n = nextAttribution({ searchParams: q(search), referrer, saved, landing });
  if (n) saved = n;
  return saved;
};
visit('utm_source=instagram&utm_medium=bio&utm_campaign=screen-reset-launch&utm_content=ig-bio', 'https://l.instagram.com/', '/screen-reset/');
visit('src_medium=banner&src_campaign=screen-reset-launch', 'https://growthmindsetparenting.com/', '/screen-reset/');
visit('src_medium=essay&src_campaign=screen-reset-launch&src_content=capable-essay-banner', 'https://growthmindsetparenting.com/freebies/capable/read/', '/screen-reset/');
check(saved.utm_source === 'instagram' && saved.utm_content === 'ig-bio', 'run 3: Instagram source survives two on-site clicks', saved);
visit('', 'https://growthmindsetparenting.com/', '/about/');
check(saved.utm_source === 'instagram', 'run 4: plain internal click (own-domain referrer) keeps Instagram', saved);

// 4. No outside source: on-site click is recorded (Kit still learns it).
saved = null;
visit('src_medium=essay&src_campaign=autopilot-waitlist&src_content=capable-essay', 'https://growthmindsetparenting.com/freebies/capable/read/', '/autopilot/');
check(saved?.utm_source === 'website' && saved.utm_content === 'capable-essay', 'direct visitor: essay button saved as website/essay', saved);
visit('utm_source=kit&utm_medium=email&utm_campaign=screen-reset-launch&utm_content=email-1-launch', '', '/screen-reset/');
check(saved.utm_source === 'kit', 'later email click replaces the internal source', saved);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log('\nall passed');
