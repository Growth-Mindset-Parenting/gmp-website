'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Top menu. "Courses" is a dropdown, not a page: it opens a short list of
// the courses. To add or remove a course, edit COURSE_LINKS.
const COURSE_LINKS = [
  { href: '/screen-reset', label: 'The Screen Reset' },
  { href: '/autopilot', label: 'Autopilot' },
];

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/writing', label: 'Writing' },
  { label: 'Courses', children: COURSE_LINKS },
  { href: '/about', label: 'About' },
  { href: '/work-with-me', label: 'Work with me' },
];

const isActive = (active, href) =>
  !!active && (active === href || active.startsWith(`${href}/`));

function CoursesMenu({ items, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hovering = useRef(false);
  const current = items.some((c) => isActive(active, c.href));

  // Close when clicking anywhere else or pressing Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={`v6-nav-menu${open ? ' is-open' : ''}`}
      // A mouse opens it on hover. A tap or keyboard press toggles it. If a
      // mouse is already hovering, clicking keeps it open instead of closing.
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') { hovering.current = true; setOpen(true); } }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') { hovering.current = false; setOpen(false); } }}
    >
      <button
        type="button"
        className="v6-nav-menu-btn"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => (hovering.current ? true : !o))}
        style={current ? { color: 'var(--accent)', fontWeight: 700 } : undefined}
      >
        Courses
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <div className="v6-nav-menu-list">
        {items.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            aria-current={isActive(active, c.href) ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="v6-nav">
        <Link href="/" className="v6-nav-mark">
          <span className="v6-nav-mark-g">GMP</span>
          <span className="v6-nav-mark-text">Growth Mindset Parenting</span>
        </Link>
        <div className="v6-nav-links">
          {NAV_LINKS.map((l) =>
            l.children ? (
              <CoursesMenu key={l.label} items={l.children} active={active} />
            ) : (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? 'page' : undefined}
                style={active === l.href ? { color: 'var(--accent)', fontWeight: 700 } : undefined}
              >
                {l.label}
              </Link>
            )
          )}
        </div>
        <Link href="/#subscribe" className="v6-nav-cta">
          Subscribe &rarr;
        </Link>
        <button
          className="v6-nav-hamburger"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>

      {/* Mobile drawer: courses are listed under a small "Courses" label. */}
      <div
        className={`v6-nav-drawer${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        <button
          className="v6-nav-drawer-close"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          &times;
        </button>
        <nav className="v6-nav-drawer-links">
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.label} className="v6-nav-drawer-group">
                <span className="v6-nav-drawer-group-label">{l.label}</span>
                {l.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="v6-nav-drawer-sub"
                    aria-current={isActive(active, c.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>
        <Link
          href="/#subscribe"
          className="v6-nav-drawer-cta"
          onClick={() => setOpen(false)}
        >
          Subscribe free &rarr;
        </Link>
      </div>
    </>
  );
}
