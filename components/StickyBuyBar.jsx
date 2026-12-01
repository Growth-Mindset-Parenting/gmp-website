'use client';

import { useEffect, useState } from 'react';

// A buy bar fixed to the bottom of the screen (added 2026-12-01 after the
// design + conversion review). It shows only while no other buy button is in
// view: it appears once the hero button has scrolled off the top, and hides
// again while the price section or the bottom-of-page section is on screen.
// `watch` lists the element ids that hide it; `after` is the id that must
// have scrolled past before it shows. Works without JavaScript by simply
// never showing (it starts hidden).
export default function StickyBuyBar({ after, watch = [], children }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const start = document.getElementById(after);
    const blockers = watch.map((id) => document.getElementById(id)).filter(Boolean);
    if (!start || typeof IntersectionObserver === 'undefined') return undefined;

    let pastStart = false;
    const visible = new Set();
    const update = () => setShow(pastStart && visible.size === 0);

    const startObs = new IntersectionObserver(([e]) => {
      // Past = no longer on screen AND above the viewport (not below it).
      pastStart = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    startObs.observe(start);

    const blockObs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    });
    blockers.forEach((b) => blockObs.observe(b));

    return () => {
      startObs.disconnect();
      blockObs.disconnect();
    };
  }, [after, watch.join(',')]);

  return (
    <div
      className={`srs-sticky${show ? ' is-shown' : ''}`}
      aria-hidden={!show}
      // While hidden, its button can't be reached with the keyboard either.
      inert={show ? undefined : ''}
    >
      <div className="srs-sticky-inner">{children}</div>
    </div>
  );
}
