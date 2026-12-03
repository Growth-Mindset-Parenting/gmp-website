import { notFound } from 'next/navigation';
import { cookies } from 'next/headers';
import { getFreebie } from '../../../content/freebies';
import { ESSAYS, readMinutes } from '../../../content/essays';
import WorksheetVariant from './WorksheetVariant';
import KitchenTableVariant from './KitchenTableVariant';

export async function generateMetadata({ params }) {
  const freebie = getFreebie(params.slug);
  if (!freebie || !freebie.kitFormId) return {};
  return {
    title: freebie.metaTitle,
    description: freebie.metaDescription,
    openGraph: {
      title: freebie.metaTitle,
      description: freebie.metaDescription,
      images: [{ url: '/images/freebie-sean-square.jpg' }],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: `/freebies/${params.slug}/` },
  };
}

export default function FreebiePage({ params }) {
  const freebie = getFreebie(params.slug);
  if (!freebie || !freebie.kitFormId) notFound();

  // Set by middleware; visible on first render thanks to the forwarded-request
  // pattern. Fallback only covers cookie-less edge cases (some crawlers).
  const variant = cookies().get('freebie-variant')?.value || 'worksheet';

  // Read time comes from the essay itself, so the signup page always matches the Read page.
  const essay = ESSAYS[params.slug];
  const withReadTime = { ...freebie, readTime: essay ? `${readMinutes(essay)} min read` : 'Free' };

  if (variant === 'kitchen-table') {
    return <KitchenTableVariant freebie={withReadTime} />;
  }
  return <WorksheetVariant freebie={withReadTime} />;
}
