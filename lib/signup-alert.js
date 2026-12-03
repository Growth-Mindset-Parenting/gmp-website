// Emails Katie when Kit rejects a website signup (expired key, Kit retiring
// the v3 API, a deleted form...), so the person can be added by hand.
// A signup must never be silently dropped.
//
// Used by app/api/subscribe/route.js and app/api/waitlist/route.js.
// Sends through Resend's REST API with the same verified sender the
// Marketing OS uses for its alerts. Never throws; gives up after ~3s so the
// visitor's response isn't held up.

const ALERT_TO = 'katie@grandladyaustin.com';
const ALERT_FROM = 'Growth Mindset Alerts <alerts@growthmindsetparenting.com>';
const TIMEOUT_MS = 3000;

export function buildSignupAlert({ route, target, email, firstName, status, error, now = new Date() }) {
  const when = now.toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    dateStyle: 'medium',
    timeStyle: 'long',
  });
  const short = (v, n = 200) => (v == null || v === '' ? '(none)' : String(v).slice(0, n));
  const text = [
    'A website signup did not reach Kit. Add this person by hand.',
    '',
    `Route: ${route}`,
    `Form: ${short(target)}`,
    `Email: ${short(email, 254)}`,
    `First name: ${short(firstName, 100)}`,
    `Kit status: ${status ?? 'no response (request failed)'}`,
    `Kit error: ${String(error ?? '').slice(0, 300) || '(empty)'}`,
    `Time (Central): ${when}`,
  ].join('\n');
  return {
    from: ALERT_FROM,
    to: [ALERT_TO],
    subject: 'Website signup failed — Kit rejected it',
    text,
  };
}

export async function sendSignupAlert(details) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error(`[signup-alert] alert couldn't be sent: no key (RESEND_API_KEY missing) for ${details?.route}`);
      return false;
    }
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(buildSignupAlert(details)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error(`[signup-alert] alert couldn't be sent: Resend ${res.status} ${body.slice(0, 300)}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[signup-alert] alert couldn't be sent: ${err?.name || 'Error'} ${err?.message || ''}`);
    return false;
  }
}
