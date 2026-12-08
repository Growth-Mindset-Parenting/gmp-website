// Page metadata for /screen-reset/. Same pattern as
// lib/autopilot-metadata.js. No prices or dates here on purpose: the sales
// page switches from $67 to $99 by itself, and search results must never be
// left quoting the old price.

// The title is `absolute`, so the site's " | Growth Mindset Parenting" ending
// is not added: with it the title would be too long for a search result.
const SCREEN_RESET_TITLE = 'The Screen Reset: A Screen Time Minicourse for Parents';
const SCREEN_RESET_DESCRIPTION =
  'A self-paced minicourse with Sean Kane for parents of kids 9 to 15. In one weekend, build a family screen time agreement your kid helped write and can keep.';
// The picture shown when the page is shared: the course cover (cream, title,
// pie, tagline). Never point this at /images/sean-wide.jpg: that file is a
// blank placeholder.
const SCREEN_RESET_SHARE_IMAGE = {
  url: '/images/screen-reset/share-1280x720.png',
  width: 1280,
  height: 720,
  alt: 'The Screen Reset, a minicourse for families, from Growth Mindset Parenting',
};

export const SCREEN_RESET_METADATA = {
  title: { absolute: SCREEN_RESET_TITLE },
  description: SCREEN_RESET_DESCRIPTION,
  alternates: { canonical: '/screen-reset/' },
  openGraph: {
    title: SCREEN_RESET_TITLE,
    description: SCREEN_RESET_DESCRIPTION,
    url: '/screen-reset/',
    images: [SCREEN_RESET_SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SCREEN_RESET_TITLE,
    description: SCREEN_RESET_DESCRIPTION,
    images: [SCREEN_RESET_SHARE_IMAGE],
  },
};
