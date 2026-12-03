import { NextResponse } from 'next/server';
import { sendSignupAlert } from '../../../lib/signup-alert';
import { waitlistSourceTagId } from '../../../lib/waitlist-source';

const KIT_API_SECRET = process.env.KIT_API_SECRET;

// Waitlists this route can subscribe to. Each list = one Kit form (the form's
// incentive/automation sends the confirmation email) + one tag.
//   autopilot: "Autopilot Waitlist List" form (has Sean's confirmation email)
//   + `waitlist: autopilot round 2` tag (24619612). Round 1's waitlist used
//   `waitlist: autopilot` (22826067) until 2026-10-14; round 2 signups get
//   only the new tag so the two lists stay apart.
//   autopilot-workshop: "Autopilot Workshop Registrants" form + `Registered:
//   Autopilot Workshop` tag. No longer used by /workshop/, which posts to
//   /api/workshop-register/ instead (Zoom + Kit) since 2026-09-19.
const WAITLISTS = {
  autopilot: { formId: '9852683', tagId: 24619612 },
  'autopilot-workshop': { formId: '9921406', tagId: 23446662 },
};

// Kit tag "Possible spam: website form" — added when the hidden bot-trap
// field comes in filled. Review and delete these subscribers in Kit.
const POSSIBLE_SPAM_TAG_ID = 23448486;

// Kit custom fields created 2026-09-14 so bio / ManyChat / partner traffic
// stays attributable. Anything else in the query string is ignored.
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

export async function POST(request) {
  try {
    const { email, firstName, list, utms, company } = (await request.json()) ?? {};
    const trimmed = typeof email === 'string' ? email.trim() : '';
    const name = typeof firstName === 'string' ? firstName.trim().slice(0, 100) : '';

    // Bot trap: people never see the hidden field, so it's normally empty.
    // If it's filled we still subscribe — a real person must never be dropped
    // (e.g. by a browser autofilling it) — but tag them for review in Kit.
    const suspected = Boolean(company);

    if (trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const waitlist = WAITLISTS[list];
    if (!waitlist) {
      return NextResponse.json({ error: 'Unknown list' }, { status: 400 });
    }

    // Kit failures (rejected OR unreachable) email Katie so nobody is lost.
    const alertKitFailure = (status, error) =>
      sendSignupAlert({ route: '/api/waitlist', target: list, email: trimmed, firstName: name, status, error });

    if (!KIT_API_SECRET) {
      await alertKitFailure(null, 'KIT_API_SECRET is not set on the server');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    const fields = {};
    if (utms && typeof utms === 'object') {
      for (const key of UTM_FIELDS) {
        if (typeof utms[key] === 'string' && utms[key]) fields[key] = utms[key].slice(0, 255);
      }
    }

    // Alongside the waitlist tag, record which entry point sent them, so each
    // freebie flow's contribution is countable. Never replaces waitlist.tagId.
    const tags = [waitlist.tagId];
    if (list === 'autopilot') {
      const sourceTagId = waitlistSourceTagId(fields);
      if (sourceTagId) tags.push(sourceTagId);
    }
    if (suspected) tags.push(POSSIBLE_SPAM_TAG_ID);

    const body = {
      api_secret: KIT_API_SECRET,
      email: trimmed,
      tags,
    };
    if (name) body.first_name = name;
    if (Object.keys(fields).length) body.fields = fields;

    let res;
    try {
      res = await fetch(
        `https://api.convertkit.com/v3/forms/${waitlist.formId}/subscribe`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );
    } catch (err) {
      console.error('[waitlist] Kit request failed:', err);
      await alertKitFailure(null, `${err?.name || 'Error'}: ${err?.message || err}`);
      return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('[waitlist] Kit API error:', res.status, text);
      await alertKitFailure(res.status, text);
      return NextResponse.json({ error: 'Subscription failed' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[waitlist]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
