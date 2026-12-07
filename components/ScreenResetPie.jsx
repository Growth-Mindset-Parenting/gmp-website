// The Screen Reset mark: a pie with one slice lifted out and a dotted arc
// ("part of your kid's life, not all of it"). The shapes are copied exactly
// from Katie's design file "The Screen Reset Kajabi Set" (symbols sr-lift and
// sr-lift-rev) — do not redraw them. Purely decorative: it sits behind the
// popup content and takes no clicks.
//
// `variant` is 'paper' (cream popup: ink outline) or 'ink' (near-black popup:
// cream outline). The lifted slice and the dots are the accent colour in both.

export default function ScreenResetPie({ variant }) {
  const bg = variant === 'ink' ? 'var(--ink)' : 'var(--paper)';
  const fg = variant === 'ink' ? 'var(--paper)' : 'var(--ink)';

  return (
    <svg
      className="gmp-popup-pie"
      viewBox="4 4 192 192"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 80 118 L 80 48 A 70 70 0 1 0 150 118 Z"
        fill={bg}
        stroke={fg}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M 96 102 L 96 32 A 70 70 0 0 1 166 102 Z"
        fill="var(--accent)"
        stroke={fg}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M 119.8 13.1 A 92 92 0 0 1 184.9 78.2"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="0.1 12"
      />
    </svg>
  );
}
