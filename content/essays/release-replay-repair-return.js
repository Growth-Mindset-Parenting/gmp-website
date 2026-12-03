// content/essays/release-replay-repair-return.js
// The "Release, Replay, Repair, Return" freebie, as a web page (word for word
// from the PDF, public/downloads/release-replay-repair-return.pdf).
// Served at /freebies/release-replay-repair-return/read/ — shown in the
// freebie popup and linked from the Kit delivery email.
//
// Block types: the existing ones, plus `step` (numbered mini-heading with an
// italic line) and `note` (tinted callout) — see app/freebies/[slug]/read/page.jsx.

// Tagged so waitlist joins from this page show up as their own row in the
// "GMP Link Tracker" sheet (UTM tab).
const WAITLIST_HREF = '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-waitlist&utm_content=release-replay-repair-return-essay';

export const RELEASE_REPLAY_REPAIR_RETURN_ESSAY = {
  slug: 'release-replay-repair-return',
  eyebrow: 'The 4-step conversation that repairs rupture',
  titleLead: 'Release, replay, repair,',
  titleItalic: 'return.',
  dek: 'The strength of your relationship with your kid is not built in the fights. It’s built in the fix that comes after.',
  bannerHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-waitlist&utm_content=release-replay-repair-return-essay-banner',
  // From doors open: the Enroll now banner, tracked as a sales click.
  salesBannerHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-sales&utm_content=release-replay-repair-return-essay-banner',
  byline: 'Growth Mindset Parenting · Fourteen years in middle school classrooms · Three boys at home',
  metaTitle: 'Release, Replay, Repair, Return: The 4-Step Conversation That Repairs Rupture',
  metaDescription: 'A guide by Sean Kane for parents of middle schoolers: why the repair after a fight matters more than the fight, and a four-step conversation for after the blowup.',

  sections: [
    {
      num: '',
      blocks: [
        { type: 'phrases', items: ['“Rupture and repair are the engines of connection and growth.”'] },
        { type: 'lede', text: '— Dr. Edward Tronick, developmental psychologist, UMass Boston' },
      ],
    },
    {
      num: '01',
      label: 'What a fight actually is',
      headingLead: 'A fight is not a moral event. It’s a',
      headingItalic: 'nervous system',
      headingTail: 'event.',
      blocks: [
        { type: 'p', text: 'The developmental research is clear: the strength of a parent-child relationship is not measured by the absence of fights. It is measured by the repair that follows them. Repeated thousands of times across a childhood, that repair loop is the actual mechanism by which a kid learns that relationships are durable, that they themselves are not too much, and that the people who love them will come back.' },
        { type: 'p', text: 'In adolescents, between roughly age ten and the mid-twenties, the prefrontal cortex — the part that handles impulse control, perspective-taking, and weighing consequences — is still being wired in our kids. However, their limbic system — the emotional engine driven by the amygdala — is already fully online, and in many ways more reactive than it will be later in life.' },
        { type: 'p', text: 'Author Daniel Siegel calls the moment when the limbic system overrides the prefrontal cortex ==flipping your lid.== When your thirteen-year-old goes zero to sixty over a Wi-Fi password, his lid has flipped. He is not choosing to be unreasonable. The part of his brain that can be reasonable is temporarily offline. This is the operating condition of adolescence.' },
        { type: 'p', text: 'When your kid’s lid flips, yours flips too. Stephen Porges’ polyvagal research shows the human nervous system is profoundly responsive to the nervous systems around it. When a child is dysregulated, the closest attachment figure — you — is biologically primed to feel it. Your heart rate climbs. Your voice gets sharper than you meant it to. By the time you’re in the master bathroom, you have just survived a ==co-regulatory storm.==' },
        { type: 'phrases', items: ['So very often, a fight, in developmental terms, is not a moral event. It is a nervous system event. Two systems crashing into each other.'] },
        { type: 'p', text: 'The question is not a moral one — ==what is wrong with him? Or me?== The question is — what do we do now?' },
      ],
    },
    {
      num: '02',
      label: 'Why the repair is the curriculum',
      headingLead: 'Secure attachment is not a steady state. It’s the',
      headingItalic: 'return.',
      blocks: [
        { type: 'p', text: 'For fifty years, Dr. Edward Tronick has been running a study called the Still Face Experiment. A mother plays with her infant, then is instructed to briefly turn away and return with a blank face. The baby tries every tool in the repertoire to get the mother back. When she doesn’t respond, the baby falls apart. When she returns to her normal face, the baby gathers themselves, and connection is reestablished.' },
        { type: 'p', text: 'Across decades of research, Tronick established something most parents have never been told: secure attachment is not a constant steady state. ==Micro-ruptures== — lags in connection — are consistent, but repairable. As our children grow older, these ruptures grow as well. But the Still Face Experiment reveals the solution: a return to connection that re-establishes attachment.' },
        { type: 'p', text: 'For middle schoolers, the stakes get higher. Adolescents are doing a specific developmental job: figuring out who they are by testing their effect on the world and the people in it. Every fight is a piece of identity data.' },
        { type: 'p', text: 'How do I respond when I’m stressed? When I am at my worst? ==Do the people who love me come back?== The answer your kid gets, repeated across the arc of middle school, becomes part of the answer they give themselves about who they are.' },
        { type: 'phrases', items: ['The fights are not the damage, but the unrepaired fights are.'] },
      ],
    },
    {
      num: '03',
      label: 'Release. Replay. Repair. Return.',
      headingLead: 'A repair conversation framework, for',
      headingItalic: 'after the blowup.',
      blocks: [
        { type: 'p', text: 'The premise: you’re not fighting with your kid. You’re building a repair practice. Every time you run this loop — even imperfectly — your kid learns one of the most important things they will ever learn: when we love each other, we come back.' },

        { type: 'step', num: '01', title: 'Release', sub: 'Get the feelings out of your body before you go in.' },
        { type: 'p', text: 'Porges’ polyvagal research shows that calm is not a decision — it is a physiological state, and your kid cannot access it until you do. Walk in still holding the fight, and your kid’s nervous system reads the tension instantly. You think you’re repairing. They think you’re loading the second barrel.' },
        { type: 'before', items: [
          'Take a walk. Step outside. Shake it out.',
          'Move the residue out of your body — shoulders, jaw, voice.',
          'The test: would I be comfortable being recorded for the next ten minutes? If no, you haven’t released yet.',
        ] },
        { type: 'note', text: 'You’re not stuffing the feeling. You’re putting it down so you can pick up the conversation.' },

        { type: 'step', num: '02', title: 'Replay', sub: 'Sit down with your kid. “Tell me what happened.”' },
        { type: 'p', text: 'In 2007, UCLA neuroscientist Matthew Lieberman showed that naming a feeling — putting it into language — measurably quiets the amygdala and activates the prefrontal cortex. The retelling is literally the bridge from the part of the brain that exploded to the part that can think.' },
        { type: 'before', items: [
          'Ask them to retell the story. Listen. Don’t lead with your version or the lesson.',
          'Ask for the facts, not the indictment.',
          'When feeling words show up — embarrassed, tired, unheard — receive them. Don’t evaluate them.',
          '“Tell me more about that” is more useful than “why did you do that.”',
        ] },
        { type: 'note', text: 'The feelings are why we make these choices. The replay allows us to separate the people, the feelings, and the actions.' },

        { type: 'step', num: '03', title: 'Repair', sub: 'Once the story is told, both of you own where you went wrong.' },
        { type: 'p', text: 'Dr. Becky Kennedy’s work on sturdy parental leadership is clear: a parent who can say ==I shouldn’t have done that== is not weak — they are sturdy. A parent who cannot is brittle, because the kid learns the relationship can’t contain the truth. Go first, and your kid is dramatically more likely to follow.' },
        { type: 'before', items: [
          'Name your part first. “I shouldn’t have raised my voice. I shouldn’t have come in hot.”',
          'Resist coaching them through their part. Accept the lousy first attempt — it’s what makes the sixteenth one better.',
          'Use behavior language, not trait language. “I didn’t like how you spoke to me.” Not “you’re so disrespectful.”',
        ] },
        { type: 'note', text: 'You’re not extracting an apology. You’re building a practice.' },

        { type: 'step', num: '04', title: 'Return', sub: 'Now go back to the boundary. This is where parenting happens.' },
        { type: 'p', text: 'Ross Greene’s research on Collaborative & Proactive Solutions shows that durable behavior change comes from solving the underlying problem together, with the kid as participant rather than defendant. Stop at repair and you teach your kid that big enough feelings dissolve consequences. The next blowup is already loaded.' },
        { type: 'before', items: [
          '“Okay. So we still need to figure this out.”',
          '“The agreement was ten. What’s the plan for tomorrow?”',
          '“I get why it felt unfair. Here’s what’s not changing, and here’s where we have room to work.”',
        ] },
        { type: 'p', text: 'The tone is warm. The intent is forward-looking. The boundary holds.' },
        { type: 'note', text: 'Your kid is in the most cooperative state they’ll be in all week. The opportunity for growth is real.' },
      ],
    },
    {
      num: '✦',
      label: 'A note from Sean',
      headingLead: 'The people who love them',
      headingItalic: 'come back.',
      blocks: [
        { type: 'p', text: 'Run the loop imperfectly. Run it often. Every repair teaches your kid the one thing that matters most — when we love each other, we come back.' },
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
    salesCtaHref: '/autopilot/?utm_source=website&utm_medium=essay&utm_campaign=autopilot-sales&utm_content=release-replay-repair-return-essay',
    signoffByline: 'Growth Mindset Parenting · Austin, TX',
    colophon: 'From Growth Mindset Parenting — the same practices Sean used in room 201, now at the kitchen table. Built on educational research, fourteen years in middle school classrooms, and three boys at home.',
  },
};
