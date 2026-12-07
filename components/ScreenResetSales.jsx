import {
  SCREEN_RESET,
  ITEM_NAME,
  checkoutFor,
  forPhase,
} from '../data/screen-reset-sales';
import { SCREEN_RESET_SALE_ENDS, screenResetOpenAt } from '../data/launch-schedule';
import CheckoutLink from './CheckoutLink';
import StickyBuyBar from './StickyBuyBar';
import SalesCountdown from './SalesCountdown';
import { Arrow, Heading } from './SalesPageParts';

// The Screen Reset sales page. Standalone: no site Nav/Footer. Every buy
// button goes to Kajabi checkout. Copy, prices and links live in
// data/screen-reset-sales.js. It uses the Autopilot sales page's visual
// system (styles/autopilot-sales.css, classes prefixed aps-); the few extras
// this page needs are in styles/screen-reset-sales.css (prefixed srs-).
//
// Layout revised 2026-12-01 after a senior UX review and a course-sales
// conversion review (Screen_Reset/Outputs/2026-12-01-design-review/): new
// section order (the outcome right after the offer; "Is this for you?"
// just before the price), one offer card with the price beside the
// checklist, a guarantee badge, the stats pulled out large, and a buy bar
// fixed to the bottom of the screen while no other buy button is in view.
//
// `phase` is 'sale' ($67; countdown only once the sale has an end date) or
// 'full' ($99, no countdown). It is
// worked out once per render in app/screen-reset/page.jsx and passed down, so
// the price, the links and the copy always agree with each other.

// Small line icons for the three "Also included" cards.
const ICON = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const BONUS_ICONS = {
  worksheet: (
    <svg {...ICON}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>
  ),
  guide: (
    <svg {...ICON}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></svg>
  ),
  podcast: (
    <svg {...ICON}><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4" height="7" rx="1.5" /><rect x="17" y="14" width="4" height="7" rx="1.5" /></svg>
  ),
};

function Mailto({ before, email, after }) {
  return (
    <>
      {before}
      <a href={`mailto:${email}`} className="aps-inline-link">{email}</a>
      {after}
    </>
  );
}

export default function ScreenResetSales({ phase = 'sale', open = screenResetOpenAt() }) {
  const s = SCREEN_RESET;
  const onSale = phase !== 'full';
  const checkout = checkoutFor(phase);
  const t = (value) => forPhase(value, phase);

  // A buy button. `location` says where on the page it was clicked. Until the
  // course is on sale it is a plain "Coming soon" label, not a link.
  const Buy = ({ location, className = 'aps-btn aps-btn-primary', children }) => (!open ? (
    <span className={`${className} srs-soon`}>{s.comingSoon}</span>
  ) : (
    <CheckoutLink
      href={checkout.url}
      checkout={onSale ? 'sale' : 'full'}
      value={checkout.value}
      itemName={ITEM_NAME}
      location={`screen-reset-sales:${location}`}
      className={className}
    >
      {children || s.cta} <Arrow />
    </CheckoutLink>
  ));

  const faqItems = s.faq.items.filter((f) => onSale || !f.saleOnly);
  // The FAQ opens on the biggest worry, not the first question.
  const openFaq = Math.max(0, faqItems.findIndex((f) => /refuses/i.test(f.q)));
  const priceLabel = t(s.pricing.label);
  const price = t(s.pricing.price);
  // The regular price, crossed out next to the sale price. null at full price.
  const anchor = t(s.pricing.anchor);
  // "$99 (crossed out) $67" for the sale-state lines in the hero and at the
  // bottom of the page. Nothing at full price.
  const SalePrice = ({ className }) =>
    anchor ? (
      <span className={className}>
        <s className="aps-num srs-was">
          <span className="aps-sr-only">Regular price </span>{anchor}
        </s>{' '}
        <strong className="aps-num srs-now">{price}</strong>
      </span>
    ) : null;

  return (
    <div className="aps srs">
      {/* Slim countdown bar, only while the sale has an end date. */}
      {open && onSale && SCREEN_RESET_SALE_ENDS != null && <SalesCountdown deadline={SCREEN_RESET_SALE_ENDS} labels={s.hero.countdown} />}
      {/* Nav */}
      <header className="aps-nav">
        <img src="/images/autopilot/gmp-logo.png" alt={s.logoAlt} width="600" height="74" className="aps-logo" />
        <Buy location="nav" className="aps-btn aps-btn-primary aps-btn-sm" />
      </header>

      <main>
        {/* 1. Top of page */}
        <section className="aps-wrap srs-hero">
          <div className="srs-hero-text">
            <p className="aps-eyebrow aps-mb-20">{s.hero.eyebrow}</p>
            <Heading as="h1" text={s.hero.headline} accent={s.hero.headlineAccent} className="aps-h1" />
            <p className="srs-hero-sub">{s.hero.subtitle}</p>
            <p className="srs-hero-support">{s.hero.support}</p>
            <div className="srs-hero-buy" id="hero-buy">
              <Buy location="hero" />
              <p className={`srs-price-line${anchor ? ' srs-price-line--sale' : ''}`}>
                <SalePrice className="srs-price-pair" />
                {t(s.hero.priceLine) && <span className="srs-price-tag">{t(s.hero.priceLine)}</span>}
              </p>
            </div>
            <ul className="srs-fine-list">
              {s.hero.fine.split(' · ').map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="srs-hero-media">
            <img
              src="/images/screen-reset/sean-studio.webp"
              alt={s.hero.photoAlt}
              width="800"
              height="1200"
              className="aps-photo srs-hero-photo"
              fetchPriority="high"
            />
          </div>
        </section>

        {/* 2. If this is your house */}
        <section className="aps-band aps-band--gap srs-band">
          <div className="aps-wrap aps-band-inner">
            <div className="srs-split">
              <div className="srs-split-head">
                <p className="aps-eyebrow aps-mb-18">{s.house.eyebrow}</p>
                <Heading text={s.house.headline} />
              </div>
              <div className="aps-copy srs-copy">
                {s.house.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            <p className="aps-eyebrow srs-rows-lead">{s.house.rowsLead}</p>
            <ul className="srs-pains">
              {s.house.rows.map((r) => (
                <li key={r.title} className="srs-pain">
                  <h3 className="srs-pain-title">{r.title}</h3>
                  <p className="srs-pain-text">{r.body}</p>
                </li>
              ))}
            </ul>
            <blockquote className="srs-pullquote">{s.house.closing}</blockquote>
          </div>
        </section>

        {/* 3. What's actually happening */}
        <section className="aps-wrap aps-section">
          <div className="srs-split">
            <div className="srs-split-head">
              <p className="aps-eyebrow aps-mb-18">{s.happening.eyebrow}</p>
              <Heading text={s.happening.headline} accent={s.happening.headlineAccent} />
            </div>
            <div className="aps-copy srs-copy">
              {s.happening.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <ul className="srs-stats">
            {s.happening.stats.map((x) => (
              <li key={x.num} className="srs-stat">
                <span className="srs-stat-num">{x.num}</span>
                <span className="srs-stat-label">{x.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Introducing The Screen Reset */}
        <section className="aps-wrap aps-section">
          <div className="aps-intro srs-intro">
            <span className="aps-intro-stamp">{s.intro.stamp}</span>
            <p className="aps-intro-name srs-intro-name">{s.intro.name}</p>
            {/* Two columns (Katie picked this layout, 2026-12-01): the why on
                the left, the four walls and the button on the right. */}
            <div className="srs-intro-grid">
              <div>
                <p className="aps-intro-tagline srs-intro-tagline">{s.intro.tagline}</p>
                <div className="srs-intro-copy">
                  {s.intro.paragraphs.map((p, i) => <p key={i} className="aps-intro-text">{p}</p>)}
                </div>
              </div>
              <div>
                <p className="srs-walls-lead">{s.intro.wallsLead}</p>
                <div className="srs-walls">
                  {s.intro.walls.map((w) => (
                    <div key={w.title} className="srs-wall">
                      <h3 className="srs-wall-title">{w.title}</h3>
                      <p className="srs-wall-text">{w.body}</p>
                    </div>
                  ))}
                </div>
                <div className="srs-intro-cta">
                  <Buy location="intro" className="aps-btn aps-btn-accent aps-btn-17" />
                  <span className="aps-intro-note">{s.intro.note}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. What changes (moved up: the outcome right after the offer) */}
        <section className="aps-band aps-band--gap srs-band">
          <div className="aps-wrap aps-band-inner srs-split">
            <div className="srs-split-head">
              <Heading text={s.changes.headline} />
            </div>
            <div className="aps-copy srs-copy srs-copy--lead">
              {s.changes.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* 6. What's inside */}
        <section id="inside" className="aps-wrap aps-section">
          <p className="aps-eyebrow aps-mb-18">{s.inside.eyebrow}</p>
          <Heading text={s.inside.headline} accent={s.inside.headlineAccent} />
          {s.inside.subhead && <p className="aps-body-17 srs-inside-sub">{s.inside.subhead}</p>}
          <div className="srs-parts">
            {s.inside.parts.map((part) => (
              <div key={part.label} className="srs-part">
                <div className="srs-part-head">
                  <p className="aps-eyebrow">{part.label}</p>
                  <h3 className="srs-part-title">{part.title}</h3>
                  <p className="srs-part-intro">{part.intro}</p>
                </div>
                <ol className="srs-part-rows">
                  {part.rows.map((r, i) => (
                    <li key={r.title} className="srs-part-row">
                      <span className="srs-part-num">{i + 1}</span>
                      <div>
                        <h4 className="srs-part-row-title">{r.title}</h4>
                        <p className="srs-part-row-text">{r.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="srs-also">
            <p className="aps-eyebrow">{s.inside.also.title}</p>
            <ul className="srs-also-list">
              {s.inside.also.items.map((c) => (
                <li key={c.title} className="srs-also-item">
                  <span className="srs-also-icon" aria-hidden="true">{BONUS_ICONS[c.icon]}</span>
                  <span className="srs-also-tag">Included</span>
                  <h3 className="srs-also-title">{c.title}</h3>
                  <p className="srs-also-text">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. How it works */}
        <section className="aps-band aps-band--gap srs-band">
          <div className="aps-wrap aps-band-inner">
            <p className="aps-eyebrow aps-mb-18">{s.weekend.eyebrow}</p>
            <Heading text={s.weekend.headline} accent={s.weekend.headlineAccent} className="aps-h2" />
            <ol className="srs-steps">
              {s.weekend.steps.map((step, i) => (
                <li key={step.title} className="srs-step">
                  <span className="aps-numeral srs-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="srs-step-title">{step.title}</h3>
                  <p className="srs-step-text">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="srs-weekend-closing">{s.weekend.closing}</p>
            <div className="srs-weekend-cta">
              <Buy location="weekend" />
            </div>
          </div>
        </section>

        {/* 8. About Sean */}
        <section className="aps-wrap aps-section srs-about">
          <div className="srs-about-text">
            <p className="aps-eyebrow aps-mb-18">{s.about.eyebrow}</p>
            <Heading text={s.about.headline} className="aps-h2 aps-mb-22" />
            <div className="aps-copy srs-copy">
              {s.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <a href={s.about.link.href} className="srs-text-link" target="_blank" rel="noopener">
              {s.about.link.label} <Arrow />
            </a>
          </div>
          <div className="aps-hero-photo-wrap srs-about-media">
            <img
              src="/images/autopilot/sean-teaching.jpg"
              alt={s.about.photoAlt}
              width="1200"
              height="1500"
              loading="lazy"
              className="aps-photo srs-about-photo"
            />
            <span className="aps-photo-chip">{s.about.photoCaption}</span>
          </div>
        </section>

        {/* 9. Is this for you? (just before the price) */}
        <section className="aps-wrap aps-section">
          <p className="aps-eyebrow aps-mb-18">{s.fit.eyebrow}</p>
          <div className="srs-fit">
            <div className="srs-fit-card srs-fit-card--yes">
              <h2 className="srs-fit-title">{s.fit.headline}</h2>
              <ul className="srs-fit-list">
                {s.fit.items.map((c) => (
                  <li key={c} className="srs-fit-item">
                    <span className="srs-fit-mark srs-fit-mark--yes" aria-hidden="true">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="srs-fit-card srs-fit-card--no">
              <h2 className="srs-fit-title">{s.fit.notHeadline}</h2>
              <ul className="srs-fit-list">
                {s.fit.notItems.map((c) => (
                  <li key={c} className="srs-fit-item">
                    <span className="srs-fit-mark" aria-hidden="true">×</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 10. The offer: checklist + price card, then the guarantee */}
        <section id="enroll" className="aps-band aps-band--gap srs-band">
          <div className="aps-wrap aps-band-inner">
            <div className="srs-offer-head">
              <p className="aps-eyebrow aps-mb-18">{s.pricing.eyebrow}</p>
              <Heading text={s.pricing.headline} />
              {s.pricing.subheadline && <p className="srs-offer-sub">{s.pricing.subheadline}</p>}
            </div>
            <div className="srs-offer">
              <ul className="srs-offer-list">
                {s.pricing.checklist.map((c) => (
                  <li key={c.title} className="srs-offer-item">
                    <span className="aps-check-mark" aria-hidden="true">✓</span>
                    <div>
                      <h3 className="srs-offer-item-title">{c.title.replace(/\.$/, '')}</h3>
                      <p className="srs-offer-item-text">{c.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="srs-offer-buy" id="offer-buy">
                <div className="srs-price-card">
                  {priceLabel && <p className="srs-price-label">{priceLabel}</p>}
                  <div className="aps-price-row">
                    <span className="aps-num aps-price">{price}</span>
                    {anchor && (
                      <s className="aps-num aps-price-anchor">
                        <span className="aps-sr-only">Regular price </span>{anchor}
                      </s>
                    )}
                  </div>
                  <p className="aps-price-note">{t(s.pricing.note)}</p>
                  <Buy location="pricing" className="aps-btn aps-btn-block aps-btn-accent" />
                  <p className="srs-price-fine">{open ? s.pricing.fine : s.pricing.fineSoon}</p>
                </div>
              </div>
            </div>
            <div className="srs-guarantee">
              <div className="srs-guarantee-badge" aria-hidden="true">
                <span className="srs-guarantee-days">14</span>
                <span className="srs-guarantee-unit">days</span>
              </div>
              <div className="srs-guarantee-body">
                <h3 className="srs-guarantee-title">{s.guarantee.heading}</h3>
                <p><Mailto {...s.guarantee} /></p>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Questions */}
        <section className="aps-wrap aps-section srs-faq-wrap">
          <div className="srs-split-head">
            <Heading text={s.faq.headline} accent={s.faq.headlineAccent} className="aps-h2" />
          </div>
          <div className="aps-faq srs-faq">
            {faqItems.map((f, i) => (
              <details key={f.q} className="aps-faq-item" open={i === openFaq}>
                <summary className="aps-faq-q">
                  <h3>{f.q}</h3>
                  <span className="aps-faq-plus" aria-hidden="true">+</span>
                </summary>
                <p className="aps-faq-a">{typeof f.a === 'string' ? f.a : <Mailto {...f.a} />}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 12. Bottom of page */}
        <section id="final" className="aps-ink-band aps-final aps-band--gap">
          <div className="aps-wrap aps-band-inner aps-final-inner">
            <Heading text={s.final.headline} accent={s.final.headlineAccent} className="aps-h2 aps-h2--on-ink aps-center-h2" />
            <p className="aps-center-lede aps-center-lede--on-ink srs-final-lede">{open ? s.final.body : s.final.bodySoon}</p>
            <Buy location="final" className="aps-btn aps-btn-accent aps-btn-17" />
            <p className={`aps-price-fine aps-price-fine--on-ink${anchor ? ' srs-final-fine' : ''}`}>
              <SalePrice className="srs-price-pair srs-price-pair--fine" />
              {anchor && ' · '}
              {t(s.final.fine)}
            </p>
          </div>
        </section>
      </main>

      <footer className="aps-footer srs-footer">
        <div className="aps-footer-inner">
          <span>{s.footer.copyright}</span>
          <div className="aps-footer-links">
            {s.footer.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
        </div>
      </footer>

      {open && (
        <StickyBuyBar after="hero-buy" watch={['offer-buy', 'final']}>
          <span className="srs-sticky-price">
            <SalePrice className="srs-price-pair srs-price-pair--sticky" />
            {!anchor && <strong className="aps-num">{price}</strong>}
          </span>
          <Buy location="sticky" className="aps-btn aps-btn-primary srs-sticky-btn">{s.sticky.cta}</Buy>
        </StickyBuyBar>
      )}
    </div>
  );
}
