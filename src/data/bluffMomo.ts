// Facts about Bluff Momo shared by the product page, the homepage and the rules page.

export const PRICE_TEXT = 'Rs. 1,490';
// Back in stock? Change this, and the availability of /bluff-momo in src/seo/pages.ts.
export const STOCK_TEXT = 'Out of stock right now';
export const DM_URL = 'https://ig.me/m/tumlet.boardgames';
export const VIDEO_ID = 'di6Ek8Nf4mQ';
export const DESCRIPTION =
  'Bluff momo is a card game set on the streets of Kathmandu, where you bluff, deceive, and outsmart your friends to steal the most momo and poison your way to victory!';

export interface CharacterInfo {
  id: string;
  name: string;
  action: string;
  blocks: string;
}

export const CHARACTERS: CharacterInfo[] = [
  {
    id: 'hante',
    name: 'हन्ते',
    action: 'Take 3 momo from the middle pile in one move',
    blocks: 'Nothing',
  },
  {
    id: 'chor',
    name: 'चोर',
    action: 'Steal 2 momo from any player',
    blocks: 'चोर\'s attempt to steal your momo',
  },
  {
    id: 'bhattiko-dai',
    name: 'भट्टीको दाई',
    action: 'Use 3 momo to poison any player. They lose one card',
    blocks: 'Nothing',
  },
  {
    id: 'aama',
    name: 'आमा',
    action: 'None',
    blocks: 'भट्टीको दाई\'s poison attempt',
  },
  {
    id: 'mantri',
    name: 'मन्त्री',
    action: 'Force any player to show one of their cards, or draw a new card from the deck, look at it, and put back any 1 of your cards',
    blocks: 'चोर\'s attempt to steal your momo, and मन्त्री\'s attempt to look at your card',
  },
];
