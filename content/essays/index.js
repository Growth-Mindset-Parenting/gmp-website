// content/essays/index.js
// One list of the freebie essays, shared by the Read pages and the signup pages.
import { CAPABLE_ESSAY } from './capable';
import { COLLAPSING_CRUELTY_ESSAY } from './collapsing-cruelty';
import { FIVE_MINUTE_MEETING_ESSAY } from './five-minute-meeting';
import { SIX_MIDDLE_SKILLS_ESSAY } from './six-middle-skills';
import { SCREENS_ESSAY } from './screens';
import { FOUR_S_FLOWCHART_ESSAY } from './4s-flowchart';
import { RELEASE_REPLAY_REPAIR_RETURN_ESSAY } from './release-replay-repair-return';
import { EMOTIONAL_LITERACY_ESSAY } from './emotional-literacy';

// Web versions of freebie essays, keyed by the freebie slug.
// Add more here as they're built.
export const ESSAYS = {
  capable: CAPABLE_ESSAY,
  'collapsing-cruelty': COLLAPSING_CRUELTY_ESSAY,
  'five-minute-meeting': FIVE_MINUTE_MEETING_ESSAY,
  'six-middle-skills': SIX_MIDDLE_SKILLS_ESSAY,
  screens: SCREENS_ESSAY,
  '4s-flowchart': FOUR_S_FLOWCHART_ESSAY,
  'release-replay-repair-return': RELEASE_REPLAY_REPAIR_RETURN_ESSAY,
  'emotional-literacy': EMOTIONAL_LITERACY_ESSAY,
};

// Read time, worked out the same way as the blog posts
// (scripts/newsletter-parse.mjs): words ÷ 200, rounded, at least 2.
// An essay can set readMinutes to match how its emails describe it.
export function readMinutes(e) {
  if (e.readMinutes) return e.readMinutes;
  const strings = [];
  const add = (v) => {
    if (typeof v === 'string') strings.push(v);
    else if (Array.isArray(v)) v.forEach(add);
    else if (v && typeof v === 'object') Object.values(v).forEach(add);
  };
  [...e.sections, e.next].forEach((s) => {
    add([s.headingLead, s.headingItalic, s.headingTail]);
    // Every field of a block except its type and labels counts (text, items,
    // say/not lists, card rows, notes).
    s.blocks.forEach((b) => add(Object.entries(b).filter(([k]) => !['type', 'label', 'sayLabel', 'notLabel'].includes(k)).map(([, v]) => v)));
  });
  const words = strings.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}
