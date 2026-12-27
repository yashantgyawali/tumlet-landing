import React from 'react';
import HomeGameSection from './HomeGameSection';
import { DESCRIPTION, PRICE_TEXT, STOCK_TEXT } from '../data/bluffMomo';
import { DESCRIPTION as TUNDIKHEL_DESCRIPTION, PRICE_TEXT as TUNDIKHEL_PRICE } from '../data/tundikhel';

const tundikhelMeta = [
  { icon: "/player.svg", text: "2-6 players" },
  { icon: "/tundikhel/age-8.svg", text: "age 8+" },
  { icon: "/time.svg", text: "16 minutes" }
];

const bluffMomoMeta = [
  { icon: "/player.svg", text: "2-6 players" },
  { icon: "/age.svg", text: "age 13+" },
  { icon: "/time.svg", text: "11 minutes" }
];

/** The two board games we sell, stacked on the homepage. */
const HomeGames = () => (
  <>
    <section className="container mx-auto px-4 md:px-12 pt-8 md:pt-14">
      <HomeGameSection
        title="Race to Tundikhel"
        titleClass="text-[#1F5F3A]"
        cardClass="border-[#1F5F3A] bg-[#EDF5DD]"
        href="/tundikhel/"
        description={TUNDIKHEL_DESCRIPTION}
        meta={tundikhelMeta}
        note={TUNDIKHEL_PRICE}
        art={
          // The game logo is part of the artwork, so any cropping keeps the left side in view.
          <img
            className="block w-full h-auto lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[12%_50%]"
            src="/tundikhel/hero-art-1200.webp"
            srcSet="/tundikhel/hero-art-1200.webp 1200w, /tundikhel/hero-art.webp 2000w"
            sizes="(min-width: 1024px) 760px, 92vw"
            width={2000}
            height={1469}
            alt="Race to Tundikhel: electric microbuses racing through Kathmandu, past Dharahara, traffic cones and a pothole"
            {...{ fetchpriority: 'high' }}
          />
        }
      />
    </section>

    <section className="container mx-auto px-4 md:px-12 pt-8 md:pt-14">
      <HomeGameSection
        title="Bluff momo"
        titleAs="h1"
        titleClass="text-[#5A2624]"
        cardClass="border-[#F3B952] bg-[#FAF1E4]"
        href="/bluff-momo/"
        description={[DESCRIPTION]}
        meta={bluffMomoMeta}
        note={`${PRICE_TEXT} · ${STOCK_TEXT}`}
        art={
          <div className="relative h-full flex flex-col items-center justify-center gap-8 lg:gap-12 px-5 py-12 bg-[#FFE37D]">
            <div className="absolute inset-0 bg-[url('/pattern.webp')] bg-center opacity-40 mix-blend-multiply" />
            <img className="relative w-[46%] h-auto" src="/bluff-momo-logo.png" alt="Bluff Momo" width={1795} height={863} />
            <img className="relative w-full h-auto" src="/char-combined.webp" alt="Bluff Momo characters" width={1200} height={382} />
          </div>
        }
      />
    </section>
  </>
);

export default HomeGames;
