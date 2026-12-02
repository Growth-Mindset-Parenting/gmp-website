const { SHORT_LINKS } = require('./content/short-links');

// Short links (/go/<code>/) from content/short-links.js. Our own domain is
// stripped so the redirect is same-origin: it then also works on Vercel
// preview deploys and localhost. Next adds the trailing slash first
// (/go/script -> /go/script/, 308), then this 302 goes to the tracked URL.
// Redirects run BEFORE middleware, so the /go/ hop itself never touches the
// gmp_src cookie; the cookie is set from the final page's UTM tags.
function shortLinkRedirects() {
  return Object.entries(SHORT_LINKS).map(([code, url]) => ({
    source: `/go/${code}/`,
    destination: url.replace(/^https:\/\/growthmindsetparenting\.com(?=\/)/, ''),
    statusCode: 302, // temporary, so a destination can change later
  }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    // /download/* never shipped (deleted pre-launch 2026-07-09), but pins and
    // docs were generated against these URLs. With trailingSlash: true, Next
    // normalizes requests to the slashed form BEFORE matching these sources,
    // so every source must end in a slash or it will never match.
    return [
      ...shortLinkRedirects(),
      // Legacy Kajabi-era and old-site URLs still indexed by Google
      // (Search Console "Not found (404)", 2026-07-23).
      {
        source: '/login/',
        destination: 'https://courses.growthmindsetparenting.com/login',
        permanent: true,
      },
      {
        source: '/password/new/',
        destination: 'https://courses.growthmindsetparenting.com/password/new',
        permanent: true,
      },
      {
        source: '/store/',
        destination: 'https://courses.growthmindsetparenting.com/store',
        permanent: true,
      },
      // Middle Skills course page retired 2026-09-18; send visitors to the
      // Autopilot waitlist. Temporary so /course/ can be reused later.
      {
        source: '/course/',
        destination: '/autopilot/',
        permanent: false,
      },
      // Autopilot workshop pages retired 2026-10-14 (round 1 over, almost
      // no traffic). Old email and bio links land on the round 2 waitlist.
      // Temporary so /workshop/ can be reused for a future workshop.
      {
        source: '/workshop/',
        destination: '/autopilot/',
        permanent: false,
      },
      {
        source: '/workshop/:path*/',
        destination: '/autopilot/',
        permanent: false,
      },
      // Letter was first published 2026-10 with Sean's subject-line notes as
      // its title and address. Fixed 2026-11-18; the old address is in Google.
      {
        source: '/writing/subject-lines-curiosity-what-my-son-saw-in-the-world-series/',
        destination: '/writing/theyre-going-to-throw-some-wild-pitches/',
        permanent: true,
      },
      {
        source: '/contact/',
        destination: '/work-with-me/',
        permanent: true,
      },
      {
        source: '/download/field-guide/',
        destination: '/freebies/six-middle-skills/',
        permanent: true,
      },
      {
        source: '/download/4s-flowchart/',
        destination: '/freebies/4s-flowchart/',
        permanent: true,
      },
      {
        source: '/download/five-minute-meeting/',
        destination: '/freebies/five-minute-meeting/',
        permanent: true,
      },
      {
        source: '/download/release-replay-repair-return/',
        destination: '/freebies/release-replay-repair-return/',
        permanent: true,
      },
      // Unknown /download/ paths: temporary redirect home, so nothing is
      // cached forever if these paths are ever reused.
      {
        source: '/download/:path*/',
        destination: '/',
        permanent: false,
      },
      // Extension-bearing paths (e.g. /download/foo.pdf) skip slash
      // normalization, so they need an unslashed twin.
      {
        source: '/download/:path*',
        destination: '/',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
