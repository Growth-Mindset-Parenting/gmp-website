// content/essays/screens.js
// The "5 Things Every Parent Should Know About Screens" freebie, as a web page.
// Served at /freebies/screens/read/.
// Source text: Claude doc "5 Things Every Parent Should Know About Screens"
// (https://claude.ai/artifact/W7ueWhBqU6Sprz9YikBt6H), words kept as written.
//
// This essay points to The Screen Reset, not Autopilot: no Autopilot banner
// under the byline, and a fixed closing button to /screen-reset/.
// Citations use [text](url) links (see inline() in the read page).

export const SCREENS_ESSAY = {
  slug: 'screens',
  eyebrow: 'Screens',
  titleLead: '5 things every parent should know about',
  titleItalic: 'screens',
  dek: 'Over the last few months, I’ve gotten a ton of thoughtful questions about screens.',
  noAutopilotBanner: true,
  byline: 'Growth Mindset Parenting · Fourteen years in middle school classrooms · Three boys at home',
  metaTitle: '5 Things Every Parent Should Know About Screens',
  metaDescription: 'An essay by Sean Kane for parents of tweens and middle schoolers: what the research really says about screens, and five things to know before you set your family’s rules.',

  sections: [
    {
      blocks: [
        { type: 'p', text: 'The headlines have scared us, and living with screens has frustrated us. We scroll articles about how it’s all going to hell in a handbasket while our kids smash buttons and ignore our pleas to put it down. Some days you just want to rewind to the ’90s, when dial-up was so spotty that devices were barely worth the effort.' },
        { type: 'p', text: 'But the screen conversation has lost its nuance. Dan Rather and Tom Brokaw scared our parents the same way, and we rolled our eyes and put emo lyrics in our away messages. We’ve ridden the wave from cable TV to generative AI, and we’ve adapted. Millennials could point to plenty of things besides screens as the source of our stress.' },
        { type: 'p', text: 'Our kids’ lives will be shaped by a digital world, just like ours have been. Panic isn’t practical, but ignoring how pervasive devices are is close to negligent. Our job isn’t just to control the devices in our kids’ lives. It’s to teach them how these devices work, protect the humanity of their childhood with boundaries, and help them use technology as an addition to their lives without letting it take over.' },
        { type: 'p', text: 'I don’t need to eliminate my son’s desire to text his friends or play games. I do need lines clear enough that screens don’t overtake his friendships or damage our relationship. I need practical agreements that protect his sleep and safety and support his drive to be part of the real world. That’s the deeply human work of teaching and collaborating with our kids.' },
        { type: 'p', text: 'Here are five things I know are true about the screen conversation.' },
      ],
    },
    {
      num: '01',
      label: 'The research',
      headingLead: 'The science is less scary than',
      headingItalic: 'the headlines',
      blocks: [
        { type: 'p', text: 'Research blaming screens for our suffering has been pushed, published and pronounced everywhere, and we’re quick to agree. We see how easily we fall into a TikTok vortex and how impossible it is to get our kids to log off.' },
        { type: 'p', text: 'But correlation isn’t causation. The most rigorous studies find that normal, moderate screen use has a small effect on kids’ wellbeing ([Orben & Przybylski, 2019](https://www.oii.ox.ac.uk/technology-use-explains-at-most-0-4-of-adolescent-wellbeing/)). For every paper that sparks panic, another expert is waiting in the wings to say “not so fast.”' },
        { type: 'p', text: 'We can learn from the research without being panicked by how it’s marketed. And researchers on both sides of the debate keep landing in the same place: moderation and boundaries.' },
      ],
    },
    {
      num: '02',
      label: 'Patterns, not minutes',
      headingLead: 'What, when and how matter more than',
      headingItalic: 'how many minutes',
      blocks: [
        { type: 'p', text: 'Not all screen time is created equal. Most of the real risk sits in a few patterns: devices at bedtime, compulsive use, use that crowds out everything else, and certain kinds of content.' },
        { type: 'p', text: 'Doomscrolling instead of sleeping is as harmful as we think ([Carter et al., 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5380441)). Playing video games with friends on a Saturday afternoon is probably healthier than we realize ([Egami et al., 2024](https://pubmed.ncbi.nlm.nih.gov/39160286/)). So notice patterns, not just minutes. Many harmful patterns can be interrupted simply by changing when and where screens get used.' },
      ],
    },
    {
      num: '03',
      label: 'What gets crowded out',
      headingLead: 'Watch what screens',
      headingItalic: 'replace',
      blocks: [
        { type: 'p', text: 'Screens can crowd out real life. A kid may default to a device instead of playing with friends in person, or scroll instead of sleeping. Every kid needs free play, sleep and time with people, so protect those first.' },
        { type: 'p', text: 'Screens can fit into a healthy, balanced life, and cutting them out entirely may do more harm than good. Swinging from one extreme to the other doesn’t build the self-control our kids will need.' },
      ],
    },
    {
      num: '04',
      label: 'Heavy use',
      headingLead: 'Heavy use is a signal,',
      headingItalic: 'not just a problem',
      blocks: [
        { type: 'p', text: 'Games and apps are very good at making kids feel capable, in control and connected. Kids lean hardest on screens when they aren’t getting those needs met elsewhere ([Weinstein et al.](https://orca.cardiff.ac.uk/129959/1/129959.pdf)). So when use looks excessive, ask what the screen is giving your kid, then build more of that into real life.' },
        { type: 'p', text: 'If we take the device away without replacing what it was providing, we should expect pushback.' },
      ],
    },
    {
      num: '05',
      label: 'Family culture',
      headingLead: 'Screens are a family culture issue,',
      headingItalic: 'not a kid problem',
      blocks: [
        { type: 'p', text: 'Parents’ own habits are among the strongest predictors of their kids’ ([Nagata et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11626836)). Two-thirds of parents say they’re on their phones too much, and only about 1 in 5 say they stick to their own screen rules all the time ([Pew Research Center, 2025](https://www.pewresearch.org/internet/2025/10/08/how-parents-approach-their-kids-screen-time/)).' },
        { type: 'p', text: 'Using screens as a reward or punishment tends to backfire, while consistent family rules work better ([Nagata et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11626836)).' },
        { type: 'p', text: 'How we talk about devices, how we use them ourselves, and how consistently we work with our kids on healthy boundaries all set the stage for how screens will fit into their lives for years to come.' },
      ],
    },
  ],

  next: {
    num: '06',
    label: 'What comes next',
    headingLead: 'The way',
    headingItalic: 'forward',
    blocks: [
      { type: 'p', text: 'Like so much of raising kids into adults, the answer to the screen dilemma lies in the messy work of collaboration, shared boundaries and practice. That’s what **The Screen Reset** is built to help your family do.' },
    ],
    fixedCta: true,
    ctaLead: null,
    ctaLabel: 'See The Screen Reset',
    // Tagged so clicks from this page show up in the "GMP Link Tracker" sheet (UTM tab).
    ctaHref: '/screen-reset/?utm_source=website&utm_medium=essay&utm_campaign=screen-reset&utm_content=screens-essay',
    signoffByline: 'Growth Mindset Parenting · Austin, TX',
    colophon: 'From Growth Mindset Parenting — the same practices Sean used in room 201, now at the kitchen table. Built on educational research, fourteen years in middle school classrooms, and three boys at home.',
  },

  sources: [
    'Orben, A., & Przybylski, A. K. (2019). [The association between adolescent well-being and digital technology use](https://www.oii.ox.ac.uk/technology-use-explains-at-most-0-4-of-adolescent-wellbeing/). *Nature Human Behaviour.*',
    'Carter, B., et al. (2016). [Association between portable screen-based media device access or use and sleep outcomes](https://pmc.ncbi.nlm.nih.gov/articles/PMC5380441). *JAMA Pediatrics.*',
    'Egami, H., et al. (2024). [Causal effect of video gaming on mental well-being in Japan 2020–2022](https://pubmed.ncbi.nlm.nih.gov/39160286/). *Nature Human Behaviour.*',
    'Weinstein, N., et al. [Brief empirical report on adolescents’ dysregulated gaming and basic psychological needs](https://orca.cardiff.ac.uk/129959/1/129959.pdf). *Psychological Science.*',
    'Nagata, J. M., et al. (2024). [Associations between media parenting practices and early adolescent screen use](https://pmc.ncbi.nlm.nih.gov/articles/PMC11626836). *Pediatric Research.*',
    'Pew Research Center (2025). [How parents approach their kids’ screen time](https://www.pewresearch.org/internet/2025/10/08/how-parents-approach-their-kids-screen-time/).',
  ],
};
