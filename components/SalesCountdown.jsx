'use client';
import { useEffect, useState } from 'react';
import { pad2, timeLeft } from '../lib/countdown';

// The slim countdown bar across the very top of a standalone sales page:
// "The sale price ends in 13d 09h 54m". Counts down to `deadline` (a UTC
// moment from data/launch-schedule.js) and removes itself once it has
// passed. `labels.title` is the words in front of the time.
//
// No seconds, ever (Katie, 2026-12-07). It is one thin line on purpose: the
// old big timer card pushed the hero photo down the page.
//
// The page is regenerated on the server about every 60 seconds, so the
// numbers in the HTML can be a minute old. The browser takes over on its
// first tick; suppressHydrationWarning stops React complaining about that
// difference.
//
// The bar is ALWAYS in the server HTML and in the browser's first render,
// even right at the deadline: whether it shows can't depend on whose clock
// is read, or React's hydration fails and the whole page re-renders. Only
// after mounting does the browser remove it if the deadline has passed.
const ZERO = { d: 0, h: 0, m: 0 };

export default function SalesCountdown({ deadline, labels }) {
  const [mounted, setMounted] = useState(false);
  const [left, setLeft] = useState(() => timeLeft(deadline) || ZERO);

  useEffect(() => {
    const tick = () => {
      const next = timeLeft(deadline);
      setLeft(next);
      if (!next) clearInterval(id);
    };
    const id = setInterval(tick, 1000);
    tick();
    setMounted(true);
    return () => clearInterval(id);
  }, [deadline]);

  if (mounted && !left) return null;

  return (
    <div className="aps-pencil" role="timer">
      <span className="aps-pencil-title">{labels.title}</span>{' '}
      <strong className="aps-pencil-time aps-num" suppressHydrationWarning>
        {left.d}d {pad2(left.h)}h {pad2(left.m)}m
      </strong>
    </div>
  );
}
