import React from 'react';
import { Link } from 'react-router-dom';

interface HomeGameSectionProps {
  title: string;
  /** The game's own page. The artwork and "Learn more" link to it. */
  href: string;
  /** 'ticket' adds the punched holes and tear-off stub. 'receipt' is a shop bill with torn edges. */
  look: 'ticket' | 'receipt';
  /** Fills the left side on desktop and the top on smaller screens. */
  art: React.ReactNode;
  description: string[];
  price: string;
  /** Stock or delivery line shown beside the price. */
  priceNote?: string;
  stats: { value: string; label: string }[];
  /** Tailwind colour classes. Everything else is shared so the games keep the same hierarchy. */
  colors: {
    panel: string;
    /** Only used by the ticket look. */
    stub?: string;
    /** Title, price and stat numbers. */
    accent: string;
    linkHover: string;
  };
}

// Punched holes. They must match the page background to look cut out.
const HOLE = 'absolute z-10 w-[34px] h-[34px] rounded-full bg-white';

// Torn zigzag edges at the top and bottom of the receipt.
const TORN_EDGES = [
  'conic-gradient(from 135deg at top, transparent, #000 1deg 89deg, transparent 90deg) top / 24px 51% repeat-x',
  'conic-gradient(from -45deg at bottom, transparent, #000 1deg 89deg, transparent 90deg) bottom / 24px 51% repeat-x',
].join(', ');

/** Bill line: label, dotted leader, value. */
const BillLine = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-baseline gap-2">
    <span className="capitalize">{label}</span>
    <span className="flex-1 border-b-2 border-dotted border-current opacity-40" />
    <span className="font-bold">{value}</span>
  </div>
);

const Stat = ({ value, label, accent }: { value: string; label: string; accent: string }) => (
  <div>
    <div className={`font-extrabold text-3xl xl:text-4xl ${accent}`}>{value}</div>
    <div className="text-xs uppercase tracking-widest opacity-80">{label}</div>
  </div>
);

/** Homepage section for a game: artwork beside the text on desktop, stacked on smaller screens. */
const HomeGameSection = ({ title, href, look, art, description, price, priceNote, stats, colors }: HomeGameSectionProps) => {
  const isTicket = look === 'ticket';

  return (
    <section className="pt-8 md:pt-14 pb-3 overflow-x-clip">
      {/* Same side padding as the Navbar, so the panel lines up with the logo. */}
      <div className="px-6 md:px-12 lg:px-24">
        <div
          className={`relative md:flex ${isTicket ? 'rounded-3xl' : ''} ${colors.panel}`}
          style={isTicket ? undefined : { mask: TORN_EDGES, WebkitMask: TORN_EDGES }}
        >
          {isTicket && (
            <>
              <span className={`${HOLE} hidden md:block top-1/2 left-0 -translate-x-1/2 -translate-y-1/2`} />
              <span className={`${HOLE} hidden md:block top-1/2 -right-px translate-x-1/2 -translate-y-1/2`} />
              <span className={`${HOLE} hidden md:block -top-px right-32 xl:right-36 translate-x-1/2 -translate-y-1/2`} />
              <span className={`${HOLE} hidden md:block -bottom-px right-32 xl:right-36 translate-x-1/2 translate-y-1/2`} />
            </>
          )}

          {/* The receipt has no 144px stub, so its artwork gives up 58% of that to match the ticket's. */}
          <div className={`flex-1 min-w-0 grid xl:min-h-[max(530px,33vw)] ${isTicket ? 'xl:grid-cols-[58fr_42fr]' : 'xl:grid-cols-[calc(58%_-_84px)_1fr]'}`}>
            <Link to={href} className={`relative block aspect-[2000/1469] md:aspect-[16/10] xl:aspect-auto overflow-hidden ${isTicket ? 'rounded-t-3xl md:rounded-tr-none xl:rounded-bl-3xl' : 'bg-[#FFE37D]'}`}>
              {art}
            </Link>

            <div className={`self-center px-6 md:px-10 xl:px-7 ${isTicket ? 'py-8 md:py-10 xl:py-6' : 'pt-8 pb-12 md:py-12 xl:py-9 xl:px-10'}`}>
              <h2 className={`font-extrabold leading-[0.95] mb-5 text-[clamp(40px,4.4vw,64px)] xl:text-[clamp(44px,3.5vw,64px)] ${colors.accent}`}>{title}</h2>
              <div className="space-y-4 text-lg xl:text-base 2xl:text-lg opacity-90">
                {description.map(text => <p key={text}>{text}</p>)}
              </div>
              {isTicket ? (
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
                  <span className={`text-2xl font-bold ${colors.accent}`}>{price}</span>
                  {priceNote && <span className="font-medium">{priceNote}</span>}
                </p>
              ) : (
                <div className="relative mt-6 font-mono">
                  <div className="space-y-1.5 border-y-2 border-dashed border-black/40 py-4">
                    {stats.map(stat => <BillLine key={stat.label} {...stat} />)}
                  </div>
                  <div className={`flex items-baseline justify-between pt-4 text-2xl font-bold ${colors.accent}`}>
                    <span>Total</span>
                    <span className="whitespace-nowrap">{price}</span>
                  </div>
                </div>
              )}
              {isTicket ? (
                <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5 whitespace-nowrap">
                  <a
                    href="https://www.instagram.com/tumlet.boardgames/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-button color-red font-medium lg:px-8"
                  >
                    <img className="icon" src="/insta-draw-white.svg" alt="" />
                    DM us to order
                  </a>
                  <Link to={href} className={`font-medium text-inherit underline underline-offset-4 transition-colors ${colors.linkHover}`}>
                    Learn more
                  </Link>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5 whitespace-nowrap">
                  <Link to={href} className="cta-button color-red font-medium lg:px-12">
                    Learn more
                  </Link>
                  {priceNote && (
                    <span className="rounded-md border-[3px] border-current px-2.5 py-0.5 font-bold uppercase tracking-wide text-tumlet-primaryRed">
                      {priceNote}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {isTicket && (
            <div className={`relative shrink-0 md:w-32 xl:w-36 flex md:flex-col items-center justify-around md:justify-center gap-6 md:gap-9 px-6 py-6 rounded-b-3xl md:rounded-bl-none md:rounded-r-3xl border-dashed border-t-4 md:border-t-0 md:border-l-4 border-black/40 ${colors.stub}`}>
              {/* On phones the stub is at the bottom, so its holes sit at the sides of the tear line. */}
              <span className={`${HOLE} md:hidden -top-0.5 left-0 -translate-x-1/2 -translate-y-1/2`} />
              <span className={`${HOLE} md:hidden -top-0.5 -right-px translate-x-1/2 -translate-y-1/2`} />
              {stats.map(stat => (
                <div key={stat.label} className="text-center">
                  <Stat {...stat} accent={colors.accent} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeGameSection;
