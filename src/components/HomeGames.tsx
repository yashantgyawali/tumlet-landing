import React from 'react';
import BluffMomoArt from './BluffMomoArt';
import HomeGameSection from './HomeGameSection';
import { DESCRIPTION, PRICE_TEXT, STOCK_TEXT } from '../data/bluffMomo';
import { DELIVERY_TEXT, DESCRIPTION as TUNDIKHEL_DESCRIPTION, PRICE_TEXT as TUNDIKHEL_PRICE } from '../data/tundikhel';

/** The two board games we sell, stacked on the homepage. */
const HomeGames = () => (
  <>
    <HomeGameSection
      title="Race to Tundikhel"
      href="/tundikhel/"
      look="ticket"
      description={TUNDIKHEL_DESCRIPTION}
      price={TUNDIKHEL_PRICE}
      priceNote={DELIVERY_TEXT}
      stats={[
        { value: '2-6', label: 'players' },
        { value: '8+', label: 'age' },
        { value: '16', label: 'minutes' },
      ]}
      colors={{
        panel: 'bg-[#1F5F3A] text-white',
        stub: 'bg-[#2D7A4F]',
        accent: 'text-[#F7C12E]',
        linkHover: 'hover:text-[#F7C12E]',
      }}
      art={
        <img
          className="absolute inset-0 w-full h-full object-cover object-[11%_20%]"
          src="/tundikhel/hero-art-1200.webp"
          srcSet="/tundikhel/hero-art-1200.webp 1200w, /tundikhel/hero-art.webp 2000w"
          sizes="(min-width: 1280px) 50vw, 92vw"
          width={2000}
          height={1469}
          alt="Race to Tundikhel: electric microbuses racing through Kathmandu, past Dharahara, traffic cones and a pothole"
          {...{ fetchpriority: 'high' }}
        />
      }
    />

    <HomeGameSection
      title="Bluff momo"
      href="/bluff-momo/"
      look="receipt"
      description={[DESCRIPTION]}
      price={PRICE_TEXT}
      priceNote={STOCK_TEXT}
      stats={[
        { value: '2-6', label: 'players' },
        { value: '13+', label: 'age' },
        { value: '11', label: 'minutes' },
      ]}
      colors={{
        panel: 'bg-[#FAF1E4] text-[#130D01]',
        accent: 'text-[#5A2624]',
        linkHover: 'hover:text-[#5A2624]',
      }}
      art={<BluffMomoArt />}
    />
  </>
);

export default HomeGames;
