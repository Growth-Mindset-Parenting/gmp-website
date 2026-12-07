import Link from 'next/link';
import { notFound } from 'next/navigation';
import { essayBannerAt, essayCtaAt } from '../../../../content/essays/autopilot-banner';
import PromoLink from '../../../../components/PromoLink';
import { ESSAYS, readMinutes } from '../../../../content/essays';
import '../../../../styles/essay.css';


// Only slugs in ESSAYS (content/essays/index.js) get a /read/ page; anything else 404s.
export const dynamicParams = false;

// The banner under the byline switches from waitlist to Enroll now by itself
// at doors open and turns off at cart close; the bottom button switches to
// Enroll in Autopilot at doors open. The page is regenerated on the server at most every 60
// seconds, so it flips without a deploy (same as /autopilot/).
export const revalidate = 60;

export function generateStaticParams() {
  return Object.keys(ESSAYS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const essay = ESSAYS[params.slug];
  if (!essay) return {};
  return {
    title: { absolute: essay.metaTitle },
    description: essay.metaDescription,
    openGraph: {
      title: essay.metaTitle,
      description: essay.metaDescription,
      type: 'article',
      images: [{ url: '/images/freebie-sean-square.jpg' }],
    },
    // Shared by DM link, not meant to be found in search.
    robots: { index: false, follow: true },
  };
}

// ==text== becomes an orange highlight; **text** becomes bold; *text* italic;
// [text](https://…) becomes a link that opens in a new tab (used for citations).
function inline(text) {
  return text.split(/(==[^=]+==|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:[^)\s]+\))/g).map((part, i) => {
    if (part.startsWith('==')) return <mark key={i}>{part.slice(2, -2)}</mark>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\((https?:[^)\s]+)\)$/);
    if (link) {
      return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    }
    return part;
  });
}

function Block({ b, drop = false }) {
  switch (b.type) {
    case 'strong':
      return <p className="es-strong">{inline(b.text)}</p>;
    case 'lines':
      return (
        <div className="es-lines">
          {b.items.map((t) => <p key={t}>{inline(t)}</p>)}
        </div>
      );
    case 'quotes':
      return (
        <div className="es-quotes">
          {b.items.map((t) => <p key={t}>{t}</p>)}
        </div>
      );
    case 'dashes':
      return (
        <ul className="es-dashes">
          {b.items.map((t) => <li key={t}>{t}</li>)}
        </ul>
      );
    case 'asks':
      return (
        <ul className="es-asks">
          {b.items.map((t) => <li key={t}><span>{inline(t)}</span></li>)}
        </ul>
      );
    case 'h3':
      return <h3 className="es-h3">{b.text}</h3>;
    case 'tips':
      return (
        <ul className="es-tips">
          {b.items.map((t) => (
            <li key={t.text} className={t.wide ? 'es-tip-wide' : undefined}>{t.text}</li>
          ))}
        </ul>
      );
    case 'phrases':
      return (
        <ul className="es-phrases">
          {b.items.map((t) => <li key={t}>{t}</li>)}
        </ul>
      );
    case 'exchange':
      return (
        <div className="es-exchange">
          {b.items.map((x) => (
            <div key={x.kid} className="es-pair">
              <p className="es-kid"><span>Kid</span>{x.kid}</p>
              <p className="es-you"><span>You</span>{x.you}</p>
            </div>
          ))}
        </div>
      );
    case 'before':
      return (
        <ul className="es-before">
          {b.items.map((t) => <li key={t}>{inline(t)}</li>)}
        </ul>
      );
    case 'checks':
      return (
        <ul className="es-checks">
          {b.items.map((t) => <li key={t}>{inline(t)}</li>)}
        </ul>
      );
    case 'followup':
      return (
        <ol className="es-followup">
          {b.items.map((t) => <li key={t}>{t}</li>)}
        </ol>
      );
    case 'lede':
      return <p className="es-lede">{inline(b.text)}</p>;
    case 'kidq':
      return <p className="es-kidq">{b.text}</p>;
    case 'note':
      return (
        <div className="es-note">
          {b.label && <p className="es-note-label">{b.label}</p>}
          {(b.paras || [b.text]).map((t) => <p key={t}>{inline(t)}</p>)}
        </div>
      );
    case 'step':
      return (
        <div className="es-step">
          <p className="es-step-title"><span className="es-step-num">{b.num}</span>{b.title}</p>
          {b.sub && <p className="es-step-sub">{inline(b.sub)}</p>}
        </div>
      );
    case 'say':
      return (
        <div className="es-say">
          <p className="es-say-label">{b.sayLabel || 'What to say'}</p>
          <ul className="es-say-yes">
            {b.say.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="es-say-label">{b.notLabel || 'What not to say'}</p>
          <ul className="es-say-no">
            {b.not.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      );
    case 'cards':
      return (
        <div className="es-cards">
          {b.items.map((c) => (
            <div key={c.title || c.label} className="es-card">
              {c.label && <p className="es-card-label">{c.label}</p>}
              {c.title && <p className="es-card-title">{c.title}</p>}
              {c.sub && <p className="es-card-sub">{c.sub}</p>}
              {(c.rows || []).map((r) => (
                <div key={r.k} className="es-card-row">
                  <p className="es-card-k">{r.k}</p>
                  <p className="es-card-v">{inline(r.v)}</p>
                </div>
              ))}
              {(c.paras || []).map((t) => <p key={t}>{inline(t)}</p>)}
            </div>
          ))}
        </div>
      );
    default:
      return <p className={drop ? 'es-dropcap' : undefined}>{inline(b.text)}</p>;
  }
}

function Heading({ s }) {
  if (!s.headingLead && !s.headingItalic) return null;
  return (
    <h2 className="es-h2">
      {s.headingLead}
      {s.headingLead && (s.headingBreak ? <br /> : ' ')}
      <em>{s.headingItalic}</em>
      {s.headingTail ? ` ${s.headingTail}` : ''}
    </h2>
  );
}

function Section({ s, className = '', dropCap = false }) {
  // The essay's first plain paragraph gets the big first letter, like the blog.
  const dropAt = dropCap ? s.blocks.findIndex((b) => !b.type || b.type === 'p') : -1;
  return (
    <section className={`es-section ${className}`}>
      <div className="es-wrap">
        {s.label && (
          <p className="es-label">
            <span className="es-num">{s.num}</span>
            {s.label}
          </p>
        )}
        <Heading s={s} />
        {s.blocks.map((b, i) => <Block key={i} b={b} drop={i === dropAt} />)}
      </div>
    </section>
  );
}

function Author({ byline }) {
  return (
    <div className="es-author">
      <img src="/images/sean-headshot.jpg" alt="Sean Kane" width="52" height="52" />
      <div>
        <p className="es-author-name">
          <Link href="/about/">Sean Kane</Link>
        </p>
        <p className="es-author-meta">{byline}</p>
      </div>
    </div>
  );
}

// The waitlist buttons are plain <a> links, not next/link: next/link loads the
// tagged URL in the background, and the tags must only count on a real click.
export default function EssayPage({ params }) {
  const e = ESSAYS[params.slug];
  if (!e) notFound();
  const n = e.next;
  const banner = essayBannerAt(e);
  const cta = essayCtaAt(n);

  return (
    <main className={e.forKids ? 'essay essay-kids' : 'essay'}>
      <div className="es-progress" aria-hidden="true" />

      <header className="es-hero">
        <div className="es-wrap-wide">
          <div className="es-top">
            <Link href="/" className="es-brand">
              <span className="es-logo">GMP</span>
              Growth Mindset Parenting
            </Link>
            <span className="es-kind">{e.kind || 'an essay'}</span>
          </div>
          <p className="es-eyebrow">Free resource · {readMinutes(e)} min read</p>
          <h1 className="es-h1">
            {e.titleLead} <em>{e.titleItalic}</em>
          </h1>
          <p className="es-dek">{e.dek}</p>
          {e.inside && (
            <ul className="es-inside">
              {e.inside.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          <Author byline={e.byline} />
          {banner?.href && (
            <PromoLink href={banner.href} className="es-top-banner" promoId={params.slug} creative="essay-banner">
              <picture>
                {banner.image.mobileSrc && <source media="(max-width: 640px)" srcSet={banner.image.mobileSrc} width="750" height="640" />}
                <img src={banner.image.src} alt={banner.image.alt} width={banner.image.width} height={banner.image.height} />
              </picture>
            </PromoLink>
          )}
          <div className="es-head-rule" aria-hidden="true" />
        </div>
      </header>

      <article>
        {e.sections.map((s, i) => <Section key={i} s={s} className={s.className} dropCap={i === 0} />)}

        <section className="es-section es-next">
          <div className="es-wrap">
            {n.label && (
              <p className="es-label">
                <span className="es-num">{n.num}</span>
                {n.label}
              </p>
            )}
            <Heading s={n} />
            {n.blocks.map((b, i) => <Block key={i} b={b} />)}
            {cta.lead && <p className="es-cta-lead">{cta.lead}</p>}
            {cta.href && (
              <PromoLink href={cta.href} className="gmp-btn gmp-btn-primary es-cta" promoId={params.slug} creative="essay-button">
                {cta.label} <span aria-hidden="true">→</span>
              </PromoLink>
            )}
            <hr className="es-rule" />
            <Author byline={n.signoffByline} />
            <p className="es-colophon">{n.colophon}</p>
          </div>
        </section>

        {e.sources && (
          <section className="es-sources">
            <div className="es-wrap">
              <h2>Sources</h2>
              <ol>
                {e.sources.map((t) => <li key={t}>{inline(t)}</li>)}
              </ol>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
