// content/short-links.js
//
// Short tracked links: https://growthmindsetparenting.com/go/<code>/
// Used where a long UTM link looks bad (TikTok DMs sent by ManyChat can't
// use buttons). Each code sends a TEMPORARY (302) redirect to its full
// tracked URL, so a destination can be changed here later without old
// links being cached forever. The UTM tags land on the real page, where
// middleware.js saves them into the gmp_src cookie as usual.
//
// RULE: every entry here must ALSO have a row in the "GMP Link Tracker"
// Google Sheet, UTM tab. Add the row in the same change.
//
// Codes are lowercase letters, numbers and hyphens. Unknown codes 404.
// Wired up in next.config.js (redirects). Plain CommonJS on purpose:
// next.config.js loads this file with require().

const SHORT_LINKS = {
  script:
    'https://growthmindsetparenting.com/freebies/five-minute-meeting/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-five-minute-meeting&utm_content=five-minute-meeting-manychat',
  bored:
    'https://growthmindsetparenting.com/freebies/4s-flowchart/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-4s-flowchart&utm_content=4s-flowchart-manychat',
  repair:
    'https://growthmindsetparenting.com/freebies/release-replay-repair-return/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-release-replay-repair-return&utm_content=release-replay-repair-return-manychat',
  feelings:
    'https://growthmindsetparenting.com/freebies/emotional-literacy/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-emotional-literacy&utm_content=emotional-literacy-manychat',
  guide:
    'https://growthmindsetparenting.com/freebies/six-middle-skills/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-six-middle-skills&utm_content=six-middle-skills-manychat',
  interrupt:
    'https://growthmindsetparenting.com/freebies/collapsing-cruelty/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-collapsing-cruelty&utm_content=collapsing-cruelty-manychat',
  capable:
    'https://growthmindsetparenting.com/freebies/capable/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-capable&utm_content=capable-manychat',
  screen:
    'https://growthmindsetparenting.com/freebies/screens/read/?utm_source=tiktok&utm_medium=dm&utm_campaign=freebie-screens&utm_content=screens-manychat',
  // The Screen Reset sales page, sent by the SCREEN keyword flow on TikTok.
  reset:
    'https://growthmindsetparenting.com/screen-reset/?utm_source=tiktok&utm_medium=dm&utm_campaign=screen-reset-launch&utm_content=screen-reset-manychat',
};

module.exports = { SHORT_LINKS };
