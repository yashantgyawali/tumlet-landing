
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import YouTubeFacade from '@/components/YouTubeFacade';

interface GameMetaItem {
  icon: string;
  text: string;
}

interface GameHeroProps {
  backgroundClass: string;
  /** Used for image alt text. */
  gameName: string;
  /** The game's own page. The logo links to it. */
  gameHref?: string;
  logoSrc: string;
  logoWidth?: number;
  logoHeight?: number;
  imageSrc: string;
  imageClass: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
  metaItems: GameMetaItem[];
  ctaLink: string;
  ctaText: string;
  ctaIcon: string;
  ctaColorClass?: string;
  textColorClass?: string;
  youtubeEmbedUrl?: string;
  h1Title?: string;
  /** Price and stock line shown above the order button. */
  priceText?: string;
  secondaryLink?: {
    text: string;
    href: string;
  };
}

const GameHero: React.FC<GameHeroProps> = ({
  backgroundClass,
  gameName,
  gameHref,
  logoSrc,
  logoWidth,
  logoHeight,
  imageSrc,
  imageClass,
  imageWidth,
  imageHeight,
  description,
  metaItems,
  ctaLink,
  ctaText,
  ctaIcon,
  youtubeEmbedUrl,
  ctaColorClass = '',
  textColorClass = '',
  h1Title,
  priceText,
  secondaryLink,
}) => {
  // Check if link is external
  const isExternalLink = ctaLink.startsWith('http');
  const youtubeId = youtubeEmbedUrl?.match(/youtube\.com\/embed\/([\w-]{11})/)?.[1];

  const logo = <img className="w-[224px]" src={logoSrc} alt={gameName} width={logoWidth} height={logoHeight} />;

  return (
    <div className="w-full">
      <div className={`flex flex-col items-center gap-12 p-6 sm:p-12 md:p-24 rounded-2xl border-0 sm:border-4 ${backgroundClass}`}>
      
        {gameHref ? <Link to={gameHref}>{logo}</Link> : logo}
        <img className={imageClass} src={imageSrc} alt={`${gameName} characters`} width={imageWidth} height={imageHeight} />

        {metaItems.length > 0 && (
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 -mt-12">
            {metaItems.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-center gap-2">
                <img className="w-8 sm:w-auto" src={item.icon} alt="" width={51} height={50} />
                <span className="text-base">{item.text}</span>
              </div>
            ))}
          </div>
        )}
 
        <div className={`text-center text-2xl ${textColorClass}`}>
        {h1Title && (
          <h1 className="text-center text-3xl md:text-4xl font-bold text-tumlet-text mb-8">
            {h1Title}
          </h1>
        )}
          {description}
        </div>
        
        {priceText && (
          <p className="text-center text-xl font-semibold text-tumlet-text -mb-4">{priceText}</p>
        )}

        <div className="flex flex-row items-center gap-8">
          {isExternalLink ? (
            <a href={ctaLink} target="_blank" rel="noopener noreferrer">
              <Button className={`cta-button ${ctaColorClass}`}>
                <img className="icon" src={ctaIcon} alt="" /> 
                {ctaText}
              </Button>
            </a>
          ) : (
            <Link to={ctaLink}>
              <button className={`cta-button ${ctaColorClass}`}>
                <img className="icon" src={ctaIcon} alt="" /> 
                {ctaText}
              </button>
            </Link>
          )}
          {secondaryLink && (
            <Link to={secondaryLink.href} className="underline text-tumlet-text text-base hover:text-[#F16146]">
              {secondaryLink.text}
            </Link>
          )}
        </div>
          {youtubeEmbedUrl && (
          <div className="w-full aspect-video mt-8">
            {youtubeId ? (
              <YouTubeFacade
                videoId={youtubeId}
                title={h1Title ?? 'Gameplay video'}
                className="w-full h-full rounded-xl"
              />
            ) : (
              <iframe
                className="w-full h-full rounded-xl"
                src={youtubeEmbedUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GameHero;