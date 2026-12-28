// The upcoming game night. Shown on /game-night/next and teased on /game-night.
// Update this file (and the /game-night/next entry in src/seo/pages.ts) each month.
//
// Nothing is fixed for January yet. Once the date is set, put it in `title`
// (e.g. 'Wednesday, January 6') and `shortLabel` (e.g. 'Wed, Jan 6'), and add the
// venue, time and fee (and bring back the details on the page) once decided.

export const NEXT_GAME_NIGHT_PATH = '/game-night/next/';

export const WHATSAPP_INVITE = 'https://chat.whatsapp.com/HCy2Bf3v579CB1oKHtVqqE';

export const nextGameNight = {
  month: 'January 2027',
  title: "January's game night",
  tagline: "We're still planning this one. Join our WhatsApp community and you'll be the first to know.",
  shortLabel: 'Date and venue coming soon',
  // Shown after shortLabel on /game-night. Leave empty until there is a venue.
  venue: '',
};
