// The Screen Reset sales page (/screen-reset/) — all copy, prices and checkout
// links live here, so a price or copy change is a content change, not a
// rebuild.
//
// Copy is verbatim from the approved-for-build Google Doc "The Screen Reset:
// Sales Page Copy" (read 2026-11-17), with curly quotes and apostrophes.
// Do not rewrite, add or cut copy here without Sean/Katie changing the doc.
// No testimonials (none exist yet). Never add seat-count language.
//
// THE PAGE HAS TWO STATES, picked by the clock (screenResetPriceAt in
// data/launch-schedule.js):
//   'sale'  $67 with $99 crossed out, "Holiday pricing". No end date yet
//           (extended 2026-12-01; see SCREEN_RESET_SALE_ENDS).
//   'full'  $99, once SCREEN_RESET_SALE_ENDS is set and passes.
// Any string that differs between the two is written as
// { sale: '…', full: '…' }. In the 'full' state there is no crossed-out
// price and no countdown. Everything else is the same in both states.
//
// Copy re-synced 2026-12-01 from Sean's revised doc "Screen Time | Copy +
// Email Series", tab "Sales Page".

// Kajabi checkout links, one offer per price (created 2026-11-17):
//   $67 launch offer  YESaXwFZ  (Kajabi offer id 2151520627)
//   $99 full offer    azFWJN8F  (Kajabi offer id 2151520633)
// The page picks between them by the clock (checkoutFor below).
// The visitor's saved utm_* tags are added to these links on click by
// components/AttributionCapture.jsx.
export const CHECKOUT_SALE_URL = 'https://courses.growthmindsetparenting.com/offers/YESaXwFZ/checkout';
export const CHECKOUT_FULL_URL = 'https://courses.growthmindsetparenting.com/offers/azFWJN8F/checkout';

// What a not-yet-real checkout link looks like. Neither link above uses it
// any more; it stays so scripts/screen-reset-phase-check.mjs
// (--require-live-checkout) can keep catching one if a link is ever swapped
// out for a stand-in again.
export const CHECKOUT_PLACEHOLDER =
  'https://courses.growthmindsetparenting.com/offers/PLACEHOLDER-SCREEN-RESET/checkout';

export const PRICES = {
  // Numbers for analytics (GA4 begin_checkout value).
  saleValue: 67,
  fullValue: 99,
  // Display strings.
  sale: '$67',
  full: '$99',
};

// The product name sent to analytics with every buy-button click.
export const ITEM_NAME = 'The Screen Reset';

// Everything the buy buttons need for a given price state.
export function checkoutFor(phase) {
  return phase === 'full'
    ? { url: CHECKOUT_FULL_URL, value: PRICES.fullValue }
    : { url: CHECKOUT_SALE_URL, value: PRICES.saleValue };
}

// Picks the right version of a string that differs between the two states.
// Plain strings pass straight through.
export function forPhase(value, phase) {
  if (value && typeof value === 'object' && 'sale' in value && 'full' in value) {
    return phase === 'full' ? value.full : value.sale;
  }
  return value;
}

// In headlines, `headlineAccent` is the phrase set in italic serif (the same
// treatment as the Autopilot sales page). Read `headline` + `headlineAccent`
// together for the full line from the doc.
export const SCREEN_RESET = {
  logoAlt: 'Growth Mindset Parenting',
  cta: 'Get The Screen Reset',
  // Shown in place of every buy button while SCREEN_RESET_ON_SALE is false
  // (data/launch-schedule.js). Katie, 2026-12-03.
  comingSoon: 'Coming soon',

  // 1. Top of page
  hero: {
    eyebrow: 'A weekend course for parents of kids 9 to 14',
    headline: 'Screens should be part of your kid’s life.',
    headlineAccent: 'Not all of it.',
    subtitle:
      'Stop negotiating and fighting over devices. In one weekend, sit down with your kid and build a collaborative, practical, evidence based screen agreement they can actually keep.',
    support: 'The goal is teaching a kid to put it down on their own, when you’re not in the room.',
    priceLine: {
      // Sale state: $99 crossed out, $67, then this label. "Holiday
      // pricing" is the sale's name everywhere (Katie, 2026-12-01); the
      // design review asked for the reason next to the price.
      sale: 'Holiday pricing',
      // Not in the doc (the doc only has the sale line).
      full: '$99. One payment.',
    },
    fine: 'Finish it in one weekend · Watch on your own time · 14-day guarantee',
    photoAlt: 'Sean Kane',
    // Shown only while the sale has an end date (SCREEN_RESET_SALE_ENDS in
    // data/launch-schedule.js). The doc's label was "The Black Friday price
    // ends in"; with the sale extended (2026-12-01) it says "sale price".
    countdown: {
      title: 'The sale price ends in',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Min',
      seconds: 'Sec',
    },
  },

  // 2. If this is your house
  house: {
    eyebrow: 'If this is your house',
    headline: '“Wait.” “Hold on.” “One more thing.”',
    paragraphs: [
      'It rained for like 16 hours the other day. I have 3 boys under 12.',
      'By 4:30, we were trapped in a screen vortex. My oldest was doing “one more thing” on his iPad. My wife gave three, four different reminders. “Hey, put that down, please.” All she got back was “wait” and “Mom, hold on.”',
      'Eventually, after a series of hollow threats, reminders and escalations, he tossed the iPad and walked away. Searching the pantry for Halloween candy. It’s happening in all of our homes.',
    ],
    rowsLead: 'Maybe your version looks like this:',
    rows: [
      { title: 'The fight.', body: 'Every “time’s up” turns into a negotiation. Then a meltdown.' },
      { title: 'The sneaking.', body: 'The tablet that was supposed to be charging in the kitchen. He says, “I wasn’t even on it!”' },
      { title: 'The spiral.', body: 'Roblox. Xbox. The group chat. One more round turns into the whole afternoon. Then you find out there’s still homework.' },
      { title: 'The boredom.', body: 'Anything that isn’t a screen is boring now. Including you.' },
      { title: 'Your own phone.', body: 'You’re on it more than you want to be, and your kid has noticed.' },
    ],
    closing:
      'We already know screens are a problem. Nobody has to convince you. What nobody has shown you is how to get parents and kids on the same page.',
  },

  // 3. What's actually happening
  happening: {
    // The section's name in Sean's doc, shown as the small label.
    eyebrow: 'What’s actually happening',
    headline: 'Your kid isn’t the problem.',
    headlineAccent: 'They’re a target.',
    paragraphs: [
      'The games and apps your kids use are built on the same principle as a slot machine: unpredictable rewards. The next round, the next unlock, or the next message in the group chat might be the good one. That’s the hardest kind of habit to break, and it’s built in on purpose. As Facebook’s founding president put it, the goal was to “consume as much of your time and conscious attention as possible.”',
      'It’s working. Teens now average nearly 9 hours of entertainment screen time a day and get around 237 notifications daily. Meanwhile the part of their brain that handles impulse control won’t finish developing until their mid-20s.',
      'So when we leave the screens on the table and rely on willpower plus reminders, we’re asking kids to win a fight that’s rigged against them.',
      'That’s a design problem, and you can redesign it. You don’t need to throw the PlayStation in the trash. You and your kid can build agreements, routines and systems together that put them in control of the screen, instead of the other way around.',
    ],
    // The three numbers from paragraph 2, pulled out large (design review,
    // 2026-12-01). Same facts and wording as the paragraph; keep in step.
    stats: [
      { num: '9 hours', label: 'of entertainment screen time a day, on average, for teens' },
      { num: '237', label: 'notifications a day, give or take' },
      { num: 'Mid-20s', label: 'when the brain’s impulse control finishes developing' },
    ],
  },

  // 4. Introducing The Screen Reset
  intro: {
    stamp: 'Introducing',
    name: 'The Screen Reset',
    tagline: 'Give screens a container.',
    paragraphs: [
      'The Screen Reset is a self-paced course for parents and kids. You can finish it in one weekend.',
      'First you get clear on what screens are doing in your kid’s brain and where the real risks start. Then you sit down with your kid and build a family agreement together, one that says how screens will and won’t be used in your house.',
      'This is not a ban. This isn’t a consequence system. This is an evidence based course to build awareness, monitoring, and systems for self-control.',
      'Screens get a container, so they’re part of family life and not the thing running it.',
    ],
    wallsLead: 'The container has four walls:',
    walls: [
      { title: 'Where', body: 'Where do we use screens? Bedrooms, the car, the dinner table.' },
      { title: 'When', body: 'When do we use them? School nights, weekends, before bed.' },
      { title: 'What', body: 'What are we doing on them? Which games and apps, and what they’re for.' },
      { title: 'Who and how', body: 'Who is affected by our screen use?' },
    ],
    note: 'One weekend · Watch on your own time · 14-day guarantee',
  },

  // 5. What's inside
  inside: {
    eyebrow: 'What’s inside',
    headline: 'One lesson, two parts.',
    headlineAccent: 'Understand it, then do it.',
    subhead: 'You and your kid watch it together, so you both hear the same thing at the same time.',
    parts: [
      {
        label: 'Part 1',
        title: 'Understand',
        intro:
          'You and your kid go from a vague “screens are bad” to knowing exactly what you’re up against. Nobody gets lectured, because you’re both learning it at the same time.',
        rows: [
          {
            title: 'How the screen business works',
            body: 'Every app has one goal: more of your kid’s time. Their attention is the product being sold.',
          },
          {
            title: 'Why it’s so hard to stop',
            body: 'Dopamine isn’t the pleasure chemical. It’s the seeking chemical. Add unpredictable rewards, the same trick slot machines use, and “five more minutes” never ends.',
          },
          {
            title: 'What the research actually says',
            body: 'What screens do to sleep, school and friendships, why the type of use matters more than total hours, and why a kid’s brain is especially exposed.',
          },
          {
            title: 'The part that’s about us',
            body: 'A parent’s own screen use is one of the strongest predictors of a kid’s. Kids notice when we’re on our phones, so the reset includes parents too.',
          },
        ],
      },
      {
        label: 'Part 2',
        title: 'Implement',
        intro:
          'Then you pause the video and build your plan step by step on one shared worksheet. Kid answers go on one side and parent answers on the other.',
        rows: [
          {
            title: 'Take inventory',
            body: 'Pull up the real screen-time numbers together, both theirs and yours. The conversation starts from facts, not feelings.',
          },
          {
            title: 'Name the real problem',
            body: 'You each pick what you think the problem is, then agree on the one to solve first. That includes what to do when you hear “I don’t want to do this.”',
          },
          {
            title: 'Build the four walls',
            body: 'The four walls are What, Where, When and Who. You decide which apps are in bounds, where devices live, when screens go off and how to stop without a fight. That covers stopping mid-match too.',
          },
          {
            title: 'Plan for slip-ups',
            body: 'Decide ahead of time what happens when someone breaks the agreement, whether it’s a kid or a parent. The goal is to fix the problem, not just take the device.',
          },
          {
            title: 'Sign it and track it',
            body: 'You finish with a one-page family agreement that everyone signs and a 10-day tracker to see if it’s holding. If it isn’t holding, the course covers what to do next.',
          },
        ],
      },
    ],
    also: {
      title: 'Also included',
      // Each doc line split into a bold name + the rest of the same words
      // (Katie, 2026-12-01: "these are big value drivers"). Read together
      // they are the doc's lines word for word.
      items: [
        { icon: 'worksheet', title: 'The family agreement worksheet', body: 'To fill in together while you watch.' },
        { icon: 'guide', title: 'A parent resource guide', body: 'Covering settings, tools and where to go for more help.' },
        { icon: 'podcast', title: '3 parent-only podcast episodes', body: 'On the harder conversations and how to make the agreement stick.' },
      ],
    },
  },

  // 6. How it works
  weekend: {
    eyebrow: 'How it works',
    headline: 'Listen. Watch together.',
    headlineAccent: 'Practice.',
    steps: [
      {
        title: 'Listen on your own',
        body: 'Start with the 3 parent podcasts. They cover the harder material and the “what if” scenarios, so you’re ready before you sit down with your kid.',
      },
      {
        title: 'Watch with your kid',
        body: 'Sit down together with the lesson and the worksheet. When the video says pause, you each fill in your answers side by side.',
      },
      {
        title: 'Sign your agreement',
        body: 'By the end of the lesson you have one written family agreement. It’s specific, you built it together, and everyone signs it.',
      },
      {
        title: 'Practice',
        body: 'The next 10 days are practice. Check the tracker each day, check in together, and adjust what isn’t working.',
      },
    ],
    closing:
      'This time you aren’t relying on demands, punishments and rewards. You both have clear, agreed-on targets to work toward. Do it all in one weekend or go at your own pace, since everything is recorded.',
  },

  // 7. Is this for you?
  fit: {
    eyebrow: 'Is this for you?',
    headline: 'The Screen Reset is for you if…',
    items: [
      'The tension about the iPad, video game or phone is exhausting you.',
      'The fights are about when screen time starts, when it ends, putting it away, what they’re doing and where it happens.',
      'You’ve set limits and taken devices away, and none of it has stuck.',
      'You want your kid to have a real say, because you know a rule they helped write is a rule they’re more likely to keep.',
      'You’re willing to look at your own phone too.',
    ],
    notHeadline: 'It’s not for you if…',
    notItems: [
      'You want evidence to remove every screen from your house. This is about containing screens, not banning them.',
      'You want an app to handle it for you. We cover the tools, but the agreement with your kid is the work.',
      'You need a program on online risk factors. I name the risks, but this course doesn’t teach prevention.',
      'You want it one way. You don’t want to work with your kid, you just want them to do what they’re told.',
    ],
  },

  // 8. What changes
  changes: {
    headline: 'A kid who can put it down.',
    paragraphs: [
      'Your kid might still say “wait, one minute.” But right after that, we want a kid who says “okay, sorry, done.”',
      'That’s the muscle we’re building. The logging-off muscle has to get just as strong as the one that taught them to pick it up.',
      'And here’s the long game. One day your kid will have a phone with no limits and nobody checking. College. A first job. Their own apartment. The point of doing this now is a kid who knows the warning signs and has already practiced what to do about them.',
    ],
  },

  // 9. About Sean
  about: {
    eyebrow: 'Who’s teaching this',
    headline: 'I’m Sean Kane.',
    paragraphs: [
      'I taught middle school for 14 years. Now I’m a dad of three boys in Austin, Texas, and we have this fight at my house too.',
      'My kids told me once, “Dad, you know we’re like the worst gamers in the grade, right?” I felt bad. I apologized, straight up. And they said, “Dad, for real, it’s no big deal. We get it. We know why.”',
      'That’s what I want for your house. Not kids who love the rules. Kids who know why.',
    ],
    photoAlt: 'Sean Kane speaking on stage',
    photoCaption: 'Sean Kane · Austin, TX',
    link: { label: 'More about Sean', href: '/about/' },
  },

  // 10. Price and guarantee
  pricing: {
    eyebrow: 'Get started',
    headline: 'The Screen Reset',
    subheadline: 'Everything you need to reset screens as a family.',
    // The big number on the card.
    price: { sale: PRICES.sale, full: PRICES.full },
    // Crossed out next to the price. Sale state only.
    anchor: { sale: PRICES.full, full: null },
    // Small label above the price on the card. Sale state only.
    label: { sale: 'Holiday pricing', full: null },
    // The doc's "Line under the list". Shown on the price card.
    note: 'Lifetime access. Go at your own pace.',
    // Each item: the name (bold) and what it is.
    checklist: [
      {
        title: 'The Screen Reset video lesson.',
        body: 'One lesson made for parents and kids to watch together. Part 1 explains what screens are doing and why this is so hard. Part 2 walks you through building your plan.',
      },
      {
        title: 'The family agreement worksheet.',
        body: 'You fill it in as you watch, with kid and parent answers side by side. It includes the screen-time inventory, the four walls, a plan for slip-ups, and a one-page agreement everyone signs.',
      },
      {
        title: 'The 10-day tracker.',
        body: 'It turns the agreement into daily practice and has a built-in check-in to adjust what isn’t working.',
      },
      {
        title: '3 parent-only podcast episodes.',
        body: 'These cover the harder conversations and the research that’s too heavy for kids, plus how to make the agreement stick.',
      },
      {
        title: 'The parent resource guide.',
        body: 'It covers device settings, tools that help, and where to go for more support.',
      },
    ],
    fine: 'Secure checkout · 14-day guarantee',
    // Shown instead while SCREEN_RESET_ON_SALE is false (Katie, 2026-12-03).
    fineSoon: '14-day guarantee',
  },

  // The email address in the middle is a link.
  guarantee: {
    heading: 'Backed by a 14-day guarantee',
    before: 'Watch the lesson and sit down with your kid to build your agreement. If you’ve done that and it didn’t help, email ',
    email: 'hello@growthmindsetparenting.com',
    after: ' within 14 days of buying, tell me what you tried, and I’ll refund you in full.',
  },

  // 11. Questions. The first one starts open. An answer written as
  // { before, email, after } has a linked email address in the middle.
  // `saleOnly: true` drops a question once the price is $99 (none now).
  faq: {
    headline: 'Have questions?',
    headlineAccent: 'I’ve got answers.',
    items: [
      { q: 'How old should my kid be?', a: 'Most of my work is built for parents of kids 9 to 14. It works from about 8 up to 16.' },
      {
        q: 'What if my kid refuses?',
        a: 'Expect some of that. The class is designed to help kids design the system. Kids fight rules that get handed to them. They’re a lot more likely to keep ones they helped write. There’s a podcast to address that.',
      },
      {
        q: 'Is this just about phones?',
        a: 'No. It covers smartphones, tablets, Roblox and Minecraft, Xbox and PlayStation, PC gaming, and streaming on their own device.',
      },
      {
        q: 'Do I have to take everything away?',
        a: 'That’s actually not the goal. The goal is to contain screens, not remove them. For every family that looks different, it’s the consistency that matters.',
      },
      {
        q: 'How long does it take?',
        a: 'It’s built to finish in one weekend. Everything is recorded, so you watch when it works for you.',
      },
      {
        q: 'Does this cover my own screen time?',
        a: 'Yes. Your phone is part of the agreement too. Kids notice.',
      },
      {
        q: 'What if it doesn’t work for us?',
        a: {
          before: 'Watch the lesson and build your agreement with your kid. If it didn’t help, email ',
          email: 'hello@growthmindsetparenting.com',
          after: ' within 14 days of buying and I’ll refund you in full.',
        },
      },
    ],
  },

  // The bar fixed to the bottom of the screen while no other buy button is
  // in view (components/StickyBuyBar.jsx). Shows the price pair, then this.
  sticky: { cta: 'Get The Screen Reset' },

  // 12. Bottom of page
  final: {
    headline: 'One weekend.',
    headlineAccent: 'A reset that lasts.',
    body: 'We have to help our kids learn to make screens part of their life, not all of their life. Start this weekend.',
    // Shown instead while SCREEN_RESET_ON_SALE is false (Katie, 2026-12-03).
    bodySoon: 'We have to help our kids learn to make screens part of their life, not all of their life.',
    fine: {
      // Sale state: the page shows $99 crossed out and $67 in front of this.
      sale: 'Holiday pricing · 14-day guarantee',
      full: '14-day guarantee',
    },
  },

  footer: {
    copyright: '© 2026 Growth Mindset Parenting',
    links: [
      { label: 'Privacy policy', href: '/privacy/' },
      { label: 'Terms & conditions', href: '/terms/' },
    ],
  },
};

// /screen-reset/thank-you/ — where Kajabi sends a buyer after checkout.
// Copy source: Google Doc "Screen Time | Email Series", tab "Thank-You Page".
// The email subject lines below are the real Kajabi ones (site-wide
// templates). If those change in Kajabi, change them here.
export const THANK_YOU = {
  logoAlt: 'Growth Mindset Parenting',
  headline: 'You’re in.',
  headlineAccent: 'Good call.',
  intro: 'Your course is ready. Here’s how to get to it.',
  stepsTitle: 'What happens next',
  steps: [
    {
      title: 'Check your email',
      body: 'Two emails are on their way to the address you used at checkout: your receipt, and one called “Your Growth Mindset Parenting login is inside.” Give them a few minutes.',
    },
    {
      title: 'Open the login email and set your password',
      body: 'The course lives on Kajabi, the site we use to host our courses. So the login page and the emails may say “Kajabi” on them. That’s us, and it’s safe to click.',
    },
    {
      title: 'Start with Part 1',
      body: 'Watch it on your own first, on your phone, tablet or computer. Then you’ll be ready to sit down with your kid.',
    },
  ],
  loginLead: 'Already set your password?',
  login: { label: 'Log in to your course', href: 'https://courses.growthmindsetparenting.com/login' },
  helpTitle: 'Don’t see the email?',
  helpItems: [
    'Check your spam and promotions folders.',
    'Search your inbox for “Growth Mindset Parenting.”',
    'Have more than one email address? Check the other inbox too.',
  ],
  // The email address in the middle is a link.
  helpContact: {
    before: 'Still nothing after 15 minutes? Email ',
    email: 'hello@growthmindsetparenting.com',
    after: ' and we’ll get you in.',
  },
  second: 'This weekend you and your kid are going to build something together. I’m glad you’re doing it.',
  signature: 'Sean',
  copyright: '© 2026 Growth Mindset Parenting',
};
