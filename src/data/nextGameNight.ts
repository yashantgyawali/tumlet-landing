// The upcoming game night. Shown on /game-night/next and teased on /game-night.
// Update this file (and the /game-night/next entry in src/seo/pages.ts) each month.

export const NEXT_GAME_NIGHT_PATH = '/game-night/next';

export const nextGameNight = {
  month: 'December 2026',
  title: 'A cozy rooftop game night',
  tagline: 'Live BBQ, a bonfire, and board games under the December sky.',
  dateLabel: 'Wed, Dec 2, 2026',
  timeLabel: '5:30 PM – 8:30 PM',
  shortLabel: 'Wed, Dec 2 · 5:30 PM',
  startIso: '2026-12-02T17:30:00+05:45',
  endIso: '2026-12-02T20:30:00+05:45',
  venue: 'Highcamp, Jhamsikhel',
  venueNote: 'rooftop of The Village Cafe',
  mapsUrl: 'https://maps.app.goo.gl/p3YdDkiCwZcEcLT67',
  fee: 'Rs. 250',
  feeNote: 'Free for the first 15 to register',
  venueInstagram: 'https://www.instagram.com/highcampaboveandbeyond/',
  // Brands giving gifts on the night. Each links to its Instagram, and to its
  // website when it has one.
  giftPartners: [
    { handle: 'hangrygen', website: 'https://hangrygen.com/' },
    { handle: 'nobho.np', website: 'https://nobho.com.np/' },
    { handle: 'tota.np' },
    { handle: 'the_sweetlime' },
    { handle: 'swastika_thecreativepause' },
    { handle: 'aura.np_' },
    { handle: 'nandanfoodsnepal' },
  ] as { handle: string; website?: string }[],
  posterWebp: '/rooftop-december-2026-poster.webp',
  posterJpg: '/rooftop-december-2026-poster.jpg',
  registerUrl: 'https://ig.me/m/tumlet.boardgames',
  instagramPostUrl: 'https://www.instagram.com/p/DgSrah5RSqh/',
};
