import React from 'react';
import { Link } from 'react-router-dom';
import BluffMomoArt from '../components/BluffMomoArt';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CHARACTERS, DESCRIPTION, DM_URL, PRICE_TEXT, STOCK_TEXT, VIDEO_ID } from '../data/bluffMomo';

// Product page for Bluff Momo. The price and stock shown here must match the
// product markup for /bluff-momo in src/seo/pages.ts.

const SECTION = 'px-6 md:px-12 lg:px-24';
const H2 = 'font-baloo font-extrabold text-2xl md:text-3xl text-tumlet-text';
const BODY = 'text-tumlet-text/80 leading-relaxed';
const TEXT_LINK = 'font-outfit font-semibold underline underline-offset-4 hover:text-tumlet-primaryRed transition-colors';

const FACTS = [
  { value: '2-6', label: 'players' },
  { value: '13+', label: 'age' },
  { value: '11', label: 'minutes' },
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

    <main className="flex-1 pb-12">
      {/* Product. Same look as the Bluff Momo section on the homepage. */}
      <section className={`${SECTION} pt-4 md:pt-8`}>
        <div className="grid xl:grid-cols-2 xl:min-h-[max(530px,33vw)] rounded-3xl overflow-hidden bg-[#FFE37D] text-[#130D01]">
          <div className="relative aspect-[2000/1469] md:aspect-[16/10] xl:aspect-auto">
            <BluffMomoArt />
          </div>

          <div className="self-center px-6 md:px-10 pt-4 pb-12 xl:py-12">
            <h1 className="font-extrabold leading-[0.95] text-[clamp(44px,5.5vw,80px)] text-[#5A2624]">Bluff Momo</h1>
            <p className="text-lg mt-5 max-w-[60ch] opacity-90">{DESCRIPTION}</p>

            <div className="flex gap-10 mt-7">
              {FACTS.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-extrabold text-3xl xl:text-4xl text-[#5A2624]">{value}</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">{label}</div>
                </div>
              ))}
            </div>

            <p className="flex flex-wrap items-baseline gap-x-3 mt-7">
              <span className="font-bold text-3xl text-[#5A2624]">{PRICE_TEXT}</span>
              <span className="font-medium">{STOCK_TEXT}</span>
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-6">
              <a href={DM_URL} target="_blank" rel="noopener noreferrer" className="cta-button color-red !px-8">
                <img src="/insta-draw-white.svg" alt="" className="icon" />
                DM us to order
              </a>
              {/* Older links to /bluff-momo were for the rules, so keep this near the top. */}
              <Link to="/bluff-momo-rules/" className="font-medium underline underline-offset-4 hover:text-[#5A2624] transition-colors">
                Have the game? Read the rules
              </Link>
            </div>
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
        <div className="grid md:grid-cols-[64fr_36fr] gap-5">
          {/* Opens the how to play page, which has the video, instead of playing here. */}
          <Link to="/bluff-momo-rules/" className="group relative block aspect-video overflow-hidden rounded-xl">
            <img
              src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
              alt="How to play Bluff Momo: video and rules"
              width={1280}
              height={720}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-20 h-20 rounded-full bg-tumlet-primaryRed">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" className="ml-1"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </Link>
          <div className="relative aspect-[1400/1333] md:aspect-auto">
            <img
              src="/bluff-momo/box.webp"
              srcSet="/bluff-momo/box-800.webp 800w, /bluff-momo/box.webp 1400w"
              sizes="(min-width: 768px) 36vw, 100vw"
              width={1400}
              height={1333}
              loading="lazy"
              alt="Bluff Momo card game: the round box, character cards, reference card, rulebook and momo pieces in a cloth bag"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>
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
