// content/essays/4s-flowchart.js
// The "4S Flowchart" freebie, as a web page (word for word from the PDF,
// public/downloads/4s-flowchart-mobile.pdf).
// Served at /freebies/4s-flowchart/read/ — shown in the freebie popup and
// linked from the Kit delivery email.
//
// New block types used here (see app/freebies/[slug]/read/page.jsx):
//   lede  — the italic one-line summary under a step's heading
//   say   — "What to say" (✓) and "What not to say" (struck through) lists
//   note  — a tinted callout with a small label ("Why these fail", "Notice")
//   step  — a numbered mini-heading (the at-a-glance and fridge-ready lists)

// Tagged so waitlist joins from this page show up as their own row in the
// "GMP Link Tracker" sheet (UTM tab).
const WAITLIST_HREF = '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-waitlist&utm_content=4s-flowchart-essay';

export const FOUR_S_FLOWCHART_ESSAY = {
  slug: '4s-flowchart',
  readMinutes: 5,
  eyebrow: 'The 4S Flowchart',
  titleLead: 'The',
  titleItalic: '4S Flowchart.',
  dek: 'Your middle schooler’s complaining isn’t the problem to solve — it’s the raw material to teach. Here’s the four-step move that turns feelings into action, out loud, in real time.',
  bannerHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-waitlist&utm_content=4s-flowchart-essay-banner',
  // From doors open: the Enroll now banner, tracked as a sales click.
  salesBannerHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-sales&utm_content=4s-flowchart-essay-banner',
  inside: [
    'Stamp — Name it out loud',
    'Specify — Offer a precise word',
    'Scaffold — Bridge to action',
    'Step back — Follow through',
  ],
  byline: 'Growth Mindset Parenting · Fourteen years in middle school classrooms · Three boys at home',
  metaTitle: 'The 4S Flowchart: Turn Your Middle Schooler’s Complaining Into Action',
  metaDescription: 'A guide by Sean Kane for parents of middle schoolers: the four-step move — stamp, specify, scaffold, step back — that turns feelings into action, with what to say and what not to say.',

  sections: [
    {
      num: '',
      blocks: [
        { type: 'p', text: 'Your middle schooler complains, groans, eye-rolls, and “broooos” their way through the day. Most parents respond one of three ways: guilt, irritation, or capitulation — here, take the iPad.' },
        { type: 'p', text: 'But every annoying noise they make is a first, immature attempt at emotional expression. Their brain is learning to turn raw feeling into useful action, and middle school is the exact window when this skill comes online. The complaining isn’t the problem to be solved. It’s the raw material to be taught.' },
        { type: 'phrases', items: ['Emotions are data, not directives. They’re information about what’s going on — not orders to be obeyed, and not noise to be ignored.'] },
        { type: 'p', text: 'The skill is reading the data and acting on what it tells you. Which means you’re not a camp counselor, not a drill sergeant, and not a screen czar. You’re a ==teacher==. And what you’re teaching is a four-step move — stamp it, specify it, scaffold it, then step back.' },
      ],
    },
    {
      num: '✦',
      label: 'The four moves at a glance',
      blocks: [
        { type: 'step', num: '01', title: 'Stamp', sub: 'Name the feeling out loud' },
        { type: 'step', num: '02', title: 'Specify', sub: 'Offer a precise word' },
        { type: 'step', num: '03', title: 'Scaffold', sub: 'Bridge to action' },
        { type: 'step', num: '04', title: 'Step back', sub: 'Follow through, then withdraw' },
      ],
    },
    {
      num: '01',
      label: 'Step one',
      headingLead: 'Stamp',
      blocks: [
        { type: 'lede', text: 'Name the feeling out loud, in the moment.' },
        { type: 'h3', text: 'What it is' },
        { type: 'p', text: 'Acknowledge the feeling out loud, in the moment it happens. You’re putting a marker on the experience so the kid can locate it.' },
        { type: 'h3', text: 'The science' },
        { type: 'p', text: 'Labeling a feeling lowers its intensity. fMRI research from Matthew Lieberman’s lab at UCLA (2007) showed that putting emotions into words measurably reduces activity in the amygdala — the brain region driving the emotional spike. This is ==affect labeling==, and it’s why “name it to tame it” (Daniel Siegel’s phrase) actually works neurologically. Naming is not venting. It is regulation.' },
        { type: 'p', text: 'For middle schoolers this matters double: the limbic system is firing loud during these years, and the prefrontal cortex — the part that regulates emotion — is lagging behind. They literally need an outside voice modeling the move until they can do it themselves.' },
        { type: 'say',
          say: ['Good awareness.', 'So lame, huh?', 'That’s frustrating.', 'You’re irritated. Got it.'],
          not: ['You’re fine.', 'It’s not that bad.', 'Stop being dramatic.'] },
        { type: 'note', label: 'Why these fail', text: 'They dismiss the data before the kid has learned to read it. The kid concludes: my feelings aren’t real, or aren’t allowed. That doesn’t make the feeling go away — it just teaches them to stop telling you about it.' },
      ],
    },
    {
      num: '02',
      label: 'Step two',
      headingLead: 'Specify',
      blocks: [
        { type: 'lede', text: 'Translate vague words into a precise feeling.' },
        { type: 'h3', text: 'What it is' },
        { type: 'p', text: 'Translate the vague vocabulary — “bored,” “lame,” “stupid,” “whatever” — into a more specific feeling word. You’re doing this for them at first — modeling the move they’ll eventually do for themselves.' },
        { type: 'h3', text: 'The science' },
        { type: 'p', text: 'This is ==emotional granularity== — the capacity to differentiate between similar emotions (frustrated vs. disappointed vs. dejected vs. resentful). Lisa Feldman Barrett’s research shows people with higher granularity regulate better, decide better under stress, and have lower rates of anxiety and depression. Marc Brackett’s RULER work at Yale finds the same in adolescents: kids who can differentiate feelings do better academically, socially, and behaviorally.' },
        { type: 'p', text: 'The middle school brain is capable of granularity but hasn’t built the vocabulary yet. Your job is to offer the more precise word until they can reach for it themselves.' },
        { type: 'say',
          say: ['Seems like you’re feeling disappointed.', 'That’s frustrating — not just annoying.', 'That sounds lonely, actually.', 'Are you feeling left out, or more bored?'],
          not: ['You’re just tired.', 'You always say that.', 'That’s not really what you’re feeling.'] },
        { type: 'note', label: 'Why these fail', text: 'They take the kid’s authority over their own emotion away. The skill we’re building is their ability to read their data. We’re offering vocabulary, not diagnosing.' },
        { type: 'note', label: 'Notice', text: 'The questions are offers, not assignments — you’re offering a word and letting them try it on or reject it. Even a rejection (“no, it’s not disappointment, it’s…”) is granularity in action.' },
      ],
    },
    {
      num: '03',
      label: 'Step three',
      headingLead: 'Scaffold',
      blocks: [
        { type: 'lede', text: 'Bridge from feeling to possible action.' },
        { type: 'h3', text: 'What it is' },
        { type: 'p', text: 'Once the feeling is identified, bridge from feeling to possible action. You’re not solving it for them — you’re building the ramp from emotion to behavior.' },
        { type: 'h3', text: 'The science' },
        { type: 'p', text: 'This is where ==emotions as data== becomes operational. The data has been read (Stamp + Specify). Now — what does the data tell us to do? This is the executive-function move: translating internal state into goal-directed action. The prefrontal cortex handles this work, and in middle schoolers it’s developing but not yet fluent. Scaffolding the move teaches the pattern.' },
        { type: 'p', text: 'It also signals something quietly important: feelings are useful. They’re not just things to be endured or vented — they point toward what matters, and what to do next.' },
        { type: 'say',
          say: ['Want to make some plans with friends?', 'What would make the day not feel stupid?', 'Anything you’ve been wanting to get to?', 'Do you want company, or do you want space?'],
          not: ['Go clean your room.', 'Just go outside.', 'I’m not your activities director.'] },
        { type: 'note', label: 'Why these fail', text: 'They skip the data-reading move entirely and impose a solution. The kid learns nothing about how to translate their own feeling into their own action.' },
        { type: 'note', label: 'Notice', text: 'The scaffolds are questions, not commands. The kid is the one who chooses the action. You’re offering the bridge — they walk it.' },
      ],
    },
    {
      num: '04',
      label: 'Step four',
      headingLead: 'Step back',
      blocks: [
        { type: 'lede', text: 'Follow through, then get out of the way.' },
        { type: 'h3', text: 'What it is' },
        { type: 'p', text: 'Once the action is identified, follow through — and then get out of the way. You may do the logistics (text the other parents, make the call possible, drive them) — but the action belongs to the kid. And you do it even when they protest.' },
        { type: 'h3', text: 'The science' },
        { type: 'p', text: 'This is the ==autonomy support== move. Self-Determination Theory (Deci & Ryan) shows adolescents develop competence and motivation when adults scaffold opportunities without taking the action over. The parent’s job is to make the action possible, not certain. You’re leaving them at the doorway of opportunity.' },
        { type: 'p', text: 'The protest is part of the process. Middle schoolers often reject help they actually need — partly because asking feels uncool, partly because the limbic–PFC mismatch makes their no louder than their yes. Following through anyway teaches them you trust the data more than the resistance.' },
        { type: 'say',
          say: ['Sam and Alex are home — sending you their numbers.', 'I’ll text his mom. If he’s free, you call him.', 'I’m going to the park at 3. Come or not.'],
          not: ['Should I call?', 'Only if you want to…', 'Never mind, forget it.'] },
        { type: 'note', label: 'Why these fail', text: 'The protest doesn’t mean don’t. It means I’m uncertain. Backing off in response to protest teaches them their resistance is more powerful than the move you were modeling.' },
        { type: 'note', label: 'Notice', text: 'You’re not asking permission. You’ve read the data, scaffolded the action, and now you’re making the action available. They get to take it or not.' },
      ],
    },
    {
      num: '✦',
      label: 'Quick reference · Fridge-ready',
      headingLead: 'The four moves,',
      headingItalic: 'on one page.',
      blocks: [
        { type: 'p', text: 'Photograph this one. Stick it where the groaning happens.' },
        { type: 'step', num: '01', title: 'Stamp', sub: 'Naming a feeling lowers its intensity — the brain literally calms down.' },
        { type: 'strong', text: 'Name the feeling out loud, in the moment.' },
        { type: 'p', text: 'Put a marker on the experience so they can locate it. Naming is not venting — it’s regulation.' },
        { type: 'say', sayLabel: 'Say this', notLabel: 'Not this',
          say: ['“Good awareness.”', '“That’s frustrating.”', '“So lame, huh?”', '“You’re irritated. Got it.”'],
          not: ['“You’re fine.”', '“It’s not that bad.”', '“Stop being dramatic.”'] },
        { type: 'step', num: '02', title: 'Specify', sub: 'Offering precision — even a rejection (“no, it’s more like…”) is the skill working.' },
        { type: 'strong', text: 'Offer a more precise feeling word.' },
        { type: 'p', text: 'You’re offering vocabulary, not diagnosing. Let them try it on or push back — both are useful.' },
        { type: 'say', sayLabel: 'Say this', notLabel: 'Not this',
          say: ['“Seems like disappointment.”', '“That sounds lonely, actually.”', '“Are you feeling left out, or more bored?”'],
          not: ['“You’re just tired.”', '“You always say that.”', '“That’s not really what you’re feeling.”'] },
        { type: 'step', num: '03', title: 'Scaffold', sub: 'Build the ramp — they walk it. Questions, not commands.' },
        { type: 'strong', text: 'Bridge from feeling to possible action.' },
        { type: 'p', text: 'You’re not solving it for them. The kid chooses the action. You’re making it reachable.' },
        { type: 'say', sayLabel: 'Say this', notLabel: 'Not this',
          say: ['“What would help?”', '“Do you want company, or space?”', '“What would make today not feel stupid?”'],
          not: ['“Go clean your room.”', '“Just go outside.”', '“I’m not your activities director.”'] },
        { type: 'step', num: '04', title: 'Step back', sub: 'The protest doesn’t mean don’t — it means I’m uncertain.' },
        { type: 'strong', text: 'Follow through, then get out of the way.' },
        { type: 'p', text: 'Do the logistics (text, drive, arrange). Leave the doorway open. Follow through even when they protest.' },
        { type: 'say', sayLabel: 'Say this', notLabel: 'Not this',
          say: ['“I’ll text. You call.”', '“Going to the park at 3. Come or not.”', '“I’m sending you their numbers.”'],
          not: ['“Only if you want to…”', '“Should I call?”', '“Never mind, forget it.”'] },
        { type: 'h3', text: 'Remember' },
        { type: 'checks', items: [
          'Emotions are data, not directives.',
          'You’re a teacher, not a fixer.',
          'The protest is part of the process.',
          'Model the move out loud until they can do it themselves.',
        ] },
        { type: 'h3', text: 'The whole guide, in six words' },
        { type: 'strong', text: 'Emotions are data, not directives.' },
      ],
    },
    {
      num: '✦',
      label: 'The whole point',
      headingLead: 'You don’t stop at complaining about feelings —',
      headingItalic: 'you use them.',
      blocks: [
        { type: 'p', text: 'That’s the difference between a kid who drowns in every mood and a kid who learns to read the weather. Stamp it. Specify it. Scaffold it. Then step back, and let them take the action that was theirs all along.' },
      ],
    },
  ],

  next: {
    num: '✦',
    label: 'From Growth Mindset Parenting',
    headingLead: 'Tired of reminding?',
    headingItalic: 'Autopilot',
    headingTail: 'moves the management of your kid’s life from you to them.',
    blocks: [
      { type: 'p', text: 'A course in five 75-minute classes for parents of middle schoolers. One process at a time, without lowering the standard and without walking away. Join the waitlist to be the first to know when it opens again.' },
    ],
    ctaLead: 'The waitlist hears first when Autopilot opens again.',
    ctaLabel: 'Join the Autopilot waitlist',
    ctaHref: WAITLIST_HREF,
    salesCtaHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-sales&utm_content=4s-flowchart-essay',
    signoffByline: 'Growth Mindset Parenting · Austin, TX',
    colophon: 'From Growth Mindset Parenting — the same practices Sean used in room 201, now at the kitchen table. Built on educational research, fourteen years in middle school classrooms, and three boys at home.',
  },
};
