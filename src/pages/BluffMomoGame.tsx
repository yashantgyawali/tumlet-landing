import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YouTubeFacade from '../components/YouTubeFacade';
import { CHARACTERS, DESCRIPTION, DM_URL, PRICE_TEXT, STOCK_TEXT, VIDEO_ID } from '../data/bluffMomo';

// Product page for Bluff Momo. The price and stock shown here must match the
// product markup for /bluff-momo in src/seo/pages.ts.

const SECTION = 'px-6 md:px-12 lg:px-24 max-w-6xl mx-auto';
const H2 = 'font-baloo font-extrabold text-2xl md:text-3xl text-tumlet-text';
const BODY = 'text-tumlet-text/80 leading-relaxed';
const TEXT_LINK = 'font-outfit font-semibold underline underline-offset-4 hover:text-tumlet-primaryRed transition-colors';

const FACTS = [
  { icon: '/player.svg', text: '2-6 players' },
  { icon: '/age.svg', text: 'age 13+' },
  { icon: '/time.svg', text: '11 minutes' },
];

const PORTRAITS: Record<string, { src: string; width: number; label: string }> = {
  hante: { src: '/bluff-momo/hante.webp', width: 370, label: 'Hante' },
  chor: { src: '/bluff-momo/chor.webp', width: 207, label: 'Chor' },
  'bhattiko-dai': { src: '/bluff-momo/bhattikodai.webp', width: 395, label: 'Bhatti ko Dai' },
  aama: { src: '/bluff-momo/aama.webp', width: 329, label: 'Aama' },
  mantri: { src: '/bluff-momo/mantri.webp', width: 340, label: 'Mantri' },
};

const BluffMomoGame = () => (
  <div className="min-h-screen flex flex-col font-baloo text-tumlet-text bg-white">
    <Navbar />

    <main className="flex-1 py-8 md:py-12">
      {/* Product */}
      <section className={`${SECTION} grid md:grid-cols-2 gap-10 lg:gap-14 items-center`}>
        <img
          src="/bluff-momo/box.webp"
          srcSet="/bluff-momo/box-800.webp 800w, /bluff-momo/box.webp 1400w"
          sizes="(min-width: 768px) 50vw, 100vw"
          width={1400}
          height={1333}
          alt="Bluff Momo card game: the round box, character cards, reference card, rulebook and momo pieces in a cloth bag"
          className="w-full h-auto rounded-2xl border-[3px] border-[#130D01] shadow-[8px_8px_0_#F3B952]"
          {...{ fetchpriority: 'high' }}
        />

        <div>
          <h1 className="font-extrabold leading-tight text-4xl md:text-6xl">Bluff Momo</h1>
          <p className={`text-lg mt-4 ${BODY}`}>{DESCRIPTION}</p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
            {FACTS.map(({ icon, text }) => (
              <span key={text} className="flex items-center gap-2">
                <img src={icon} alt="" width={51} height={50} className="w-8 h-8" />
                {text}
              </span>
            ))}
          </div>

          <p className="mt-6">
            <span className="font-outfit font-extrabold text-4xl">{PRICE_TEXT}</span>
            <span className="ml-3 font-semibold text-tumlet-primaryRed">{STOCK_TEXT}</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-6">
            <a href={DM_URL} target="_blank" rel="noopener noreferrer" className="cta-button color-red !px-8">
              <img src="/insta-draw-white.svg" alt="" className="icon" />
              DM us to order
            </a>
            {/* Older links to /bluff-momo were for the rules, so keep this near the top. */}
            <Link to="/bluff-momo-rules/" className={TEXT_LINK}>
              Have the game? Read the rules
            </Link>
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className={`${SECTION} mt-20`}>
        <h2 className={H2}>Bluff Momo characters</h2>
        <p className={`${BODY} mt-2 mb-6 max-w-[56ch]`}>
          Three copies of each character are in the deck. You can claim any of them whether or not you hold the card.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CHARACTERS.map(({ id, name, action, blocks }) => {
            const portrait = PORTRAITS[id];
            return (
              <li key={id} className="rounded-xl border-2 border-tumlet-primaryYellow/60 bg-tumlet-beige p-5">
                <img
                  src={portrait.src}
                  alt={`${portrait.label}, a Bluff Momo character`}
                  width={portrait.width}
                  height={440}
                  loading="lazy"
                  className="h-40 w-auto mx-auto"
                />
                <h3 className="font-bold text-xl mt-4">
                  {name} <span className="text-base font-medium text-tumlet-text/70">({portrait.label})</span>
                </h3>
                <p className={`text-sm mt-1 ${BODY}`}>
                  {action !== 'None' ? action : `Blocks ${blocks}`}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Video */}
      <section className={`${SECTION} mt-20`}>
        <h2 className={`${H2} mb-6`}>How to play Bluff Momo</h2>
        <div className="aspect-video max-w-4xl">
          <YouTubeFacade videoId={VIDEO_ID} title="How to play Bluff Momo" className="w-full h-full rounded-xl" />
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 mt-6">
          <Link to="/bluff-momo-rules/" className={TEXT_LINK}>Bluff Momo rules</Link>
          <Link to="/bluff-momo-manual/" className={TEXT_LINK}>Read the full manual</Link>
          <Link to="/tundikhel/" className={TEXT_LINK}>Race to Tundikhel, our other board game</Link>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default BluffMomoGame;
