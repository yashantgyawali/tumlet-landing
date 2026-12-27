import React from 'react';
import { Link } from 'react-router-dom';

interface HomeGameSectionProps {
  title: string;
  /** Use 'h1' for only one section on the page. */
  titleAs?: 'h1' | 'h2';
  titleClass: string;
  /** Border and background colours of the card. */
  cardClass: string;
  /** The game's own page. The artwork and "Learn more" link to it. */
  href: string;
  /** Fills the left side on desktop and the top on smaller screens. */
  art: React.ReactNode;
  description: string[];
  meta: { icon: string; text: string }[];
  /** Price or stock line shown above the buttons. */
  note?: string;
}

/** Homepage section for a game: artwork beside the text on desktop, stacked on smaller screens. */
const HomeGameSection = ({ title, titleAs: Title = 'h2', titleClass, cardClass, href, art, description, meta, note }: HomeGameSectionProps) => (
  <div className={`grid lg:grid-cols-[58fr_42fr] lg:min-h-[460px] xl:min-h-[510px] rounded-2xl overflow-hidden border-0 sm:border-4 ${cardClass}`}>
    <Link to={href} className="block lg:relative">{art}</Link>

    <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-8 lg:gap-6 xl:gap-8 px-6 py-10 sm:p-12 lg:px-7 lg:py-8 xl:p-10">
      <Title className={`text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-bold ${titleClass}`}>{title}</Title>

      <div className="space-y-4 text-xl lg:text-base xl:text-lg max-w-[640px]">
        {description.map(text => <p key={text}>{text}</p>)}
      </div>

      <div className="flex flex-wrap justify-center lg:justify-start gap-6 lg:gap-x-4 lg:gap-y-2">
        {meta.map(({ icon, text }) => (
          <div key={text} className="flex flex-col sm:flex-row items-center gap-2 lg:gap-1">
            <img className="w-8 h-auto" src={icon} alt="" width={51} height={50} />
            <span className="text-base lg:text-sm xl:text-base">{text}</span>
          </div>
        ))}
      </div>

      {note && <p className="text-lg font-semibold -mb-2">{note}</p>}

      <div className="flex flex-col sm:flex-row items-center gap-8 whitespace-nowrap">
        <a
          href="https://www.instagram.com/tumlet.boardgames/"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button color-red font-medium lg:px-8"
        >
          <img className="icon" src="/insta-draw-white.svg" alt="" />
          DM us to order
        </a>
        <Link to={href} className="font-medium underline underline-offset-4 hover:text-tumlet-primaryRed transition-colors">
          Learn more
        </Link>
      </div>
    </div>
  </div>
);

export default HomeGameSection;
