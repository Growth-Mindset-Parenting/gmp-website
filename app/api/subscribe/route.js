import { NextResponse } from 'next/server';
import { sendSignupAlert } from '../../../lib/signup-alert';
import { getFreebie } from '../../../content/freebies';

const KIT_API_SECRET = process.env.KIT_API_SECRET;
const PINTEREST_TAG_ID = 20631704;
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

// Each freebie's Kit form and tag IDs live in content/freebies.js (the only place).
// The newsletter signup (home, about, article pages) isn't a freebie: own form, no tag.
const NEWSLETTER_FORM_ID = '9228951';

function kitIdsFor(slug) {
  if (slug === 'newsletter') return { formId: NEWSLETTER_FORM_ID, tagId: null };
  const freebie = getFreebie(slug);
  return { formId: freebie?.kitFormId || null, tagId: freebie?.kitTagId || null };
}

// Kit tag "Possible spam: website form" — added when the hidden bot-trap
// field comes in filled. Review and delete these subscribers in Kit.
const POSSIBLE_SPAM_TAG_ID = 23448486;

const VARIANT_TAGS = {
  worksheet: 21015159,
  'kitchen-table': 21015160,
};

export async function POST(request) {
  try {
    const { email: rawEmail, firstName, slug, variant, source, utms, company } = (await request.json()) ?? {};
    const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

    // Bot trap: people never see the hidden field, so it's normally empty.
    // If it's filled we still subscribe — a real person must never be dropped
    // (e.g. by a browser autofilling it) — but tag them for review in Kit.
    const suspected = Boolean(company);

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Kit failures (rejected OR unreachable) email Katie so nobody is lost.
    const alertKitFailure = (status, error) =>
      sendSignupAlert({ route: '/api/subscribe', target: slug, email, firstName, status, error });

    if (!KIT_API_SECRET) {
      await alertKitFailure(null, 'KIT_API_SECRET is not set on the server');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    const { formId, tagId } = kitIdsFor(slug);
    if (!formId) {
      console.error('[subscribe] no Kit form configured for slug:', slug);
      await alertKitFailure(null, `No Kit form configured for slug "${slug}"`);
      return NextResponse.json({ error: 'Subscription failed' }, { status: 500 });
    }

    const body = {
      api_secret: KIT_API_SECRET,
      email,
    };

    if (firstName) {
      body.first_name = firstName;
    }

    // Where the visitor came from (lib/attribution.js) -> Kit custom fields.
    const fields = {};
    if (utms && typeof utms === 'object') {
      for (const key of UTM_FIELDS) {
        if (typeof utms[key] === 'string' && utms[key]) fields[key] = utms[key].slice(0, 255);
      }
    }
    if (Object.keys(fields).length) body.fields = fields;

    // Segmentation tags: which freebie, which A/B design, + Pinterest source.
    // (The PDF itself is delivered by the form's incentive email, not a tag.)
    const tags = [];
    if (tagId) tags.push(tagId);
    if (VARIANT_TAGS[variant]) tags.push(VARIANT_TAGS[variant]);
    if (source === 'pinterest') tags.push(PINTEREST_TAG_ID);
    if (suspected) tags.push(POSSIBLE_SPAM_TAG_ID);
    if (tags.length) body.tags = tags;

    let res;
    try {
      res = await fetch(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );
    } catch (err) {
      console.error('[subscribe] Kit request failed:', err);
      await alertKitFailure(null, `${err?.name || 'Error'}: ${err?.message || err}`);
      return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('[subscribe] Kit API error:', res.status, text);
      await alertKitFailure(res.status, text);
      return NextResponse.json({ error: 'Subscription failed' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[subscribe]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
