import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NEXT_GAME_NIGHT_PATH, WHATSAPP_INVITE, nextGameNight } from '../data/nextGameNight';

// Photos, clips, logos and flyer art all live in public/ugly-christmas/.
const DIR = '/ugly-christmas';
const BOARD_GAME_NEPAL_URL = 'https://boardgamenepal.com/';
const ig = (handle: string) => `https://www.instagram.com/${handle}/`;

type Santa = {
  name: string;
  gift: string;
  url?: string;
  // File in public/ugly-christmas/logos/. Brands without one show their name instead.
  logo?: string;
  // The gift on camera, if we caught it.
  clip?: string;
  alt?: string;
};

// Brands that gave gifts for the Secret Santa. The ones with footage come first.
const santas: Santa[] = [
  { name: 'Gymbahal', gift: 'Two 3-month memberships.', url: ig('gymbahalbyifit'), logo: 'gymbahal.webp', clip: 'gymbahal', alt: 'A guest laughing and holding up a Gymbahal membership voucher' },
  { name: 'Mystery Rooms Nepal', gift: 'Single-entry vouchers, plus one for a group of 6.', url: 'https://mysteryroomsnepal.com/', logo: 'mysteryrooms.webp', clip: 'mystery', alt: 'A guest kneeling on the floor, holding up a Mystery Rooms free game voucher' },
  { name: 'Kilo', gift: 'Two sets of their shapewear.', url: ig('kiloshapewear'), logo: 'kilo.webp', clip: 'kilo', alt: 'A guest in reindeer antlers lifting a Kilo box overhead like a trophy' },
  { name: '7 Iron', gift: 'Five golf simulator vouchers, Rs 2,500 each.', url: ig('7iron.np'), logo: 'seveniron.webp', clip: 'seven-iron', alt: 'A guest in a patterned sweater showing a green 7 Iron voucher to the camera' },
  { name: 'GripGrab', gift: 'A gel gun. Yes, at Christmas.', url: ig('gripgrab888'), logo: 'gripgrab.webp', clip: 'gripgrab', alt: 'Two people pulling a toy gel gun out of a cardboard box' },
  { name: 'Dotel Dairy', gift: 'Three gift baskets of sweets and namkeen.', url: 'https://www.facebook.com/dotelfresh/', logo: 'dotel.webp', clip: 'dotel', alt: 'A guest holding up boxes of soan papdi and jeera cookies' },
  { name: 'Board Game Nepal', gift: 'Monopoly Friends Edition, the most stolen gift of the night.', url: BOARD_GAME_NEPAL_URL, logo: 'board-game-nepal.webp', clip: 'monopoly', alt: 'A guest walking off with the Monopoly Friends Edition box' },
  { name: 'Cocomi', gift: 'Lots and lots of jar cakes.', url: ig('cocomi.np'), logo: 'cocomi.webp', clip: 'cocomi-jars', alt: 'A table covered in Cocomi jar cakes with red lids' },
  { name: 'Makkusé', gift: 'Two Christmas gift sets.', url: 'https://makkuse.store/', logo: 'makkuse.webp', clip: 'makkuse', alt: 'A guest grinning and holding up a red Makkusé gift tube' },
  { name: 'The Last Resort', gift: 'A free bungee jump.', url: 'https://www.thelastresort.com.np/', logo: 'lastresort.webp', clip: 'last-resort', alt: 'A guest showing a black Last Resort bungee voucher to the camera' },
  { name: 'Vajra Boutique Hotel', gift: 'A night for two in Bhaktapur, with breakfast.', url: ig('vajraboutiquehotel'), logo: 'vajra.webp', clip: 'vajra', alt: 'A guest showing the Vajra Boutique Hotel letter, then two people waving power cards over it' },
  { name: 'Artisan Muse', gift: '12 candles, which we split into two gifts.', url: ig('artisan.muse'), logo: 'artisanmuse.webp', clip: 'artisan-muse', alt: 'A guest opening a box of candles in colorful Christmas tins' },
  { name: 'Decha', gift: 'A brooch.', url: ig('dechanepal'), logo: 'decha.webp', clip: 'decha', alt: 'A guest pulling a gold brooch out of a small woven pouch and laughing' },
  { name: 'Nachahine', gift: 'A free subscription to their next volume.', url: ig('na.chahine'), logo: 'nachahine.webp', clip: 'finale', alt: 'A guest unwrapping the Nachahine gift and raising it overhead' },
];

// The actual cards we handed out. The alt text is what's printed on them.
const powerCards = [
  { file: 'card-steal', alt: 'Steal card: Before picking a gift, use this card to steal a gift that’s already been claimed.' },
  { file: 'card-immunity', alt: 'Immunity card: If someone tries to steal your gift, use this card to block them. One-time use only.' },
  { file: 'card-peek', alt: 'Peek card: Pick a gift of your choice from our list. We’ll tell you which box it’s hiding in.' },
];

type Media = { clip?: string; photo?: string; alt: string };

const christmasGames: { num: string; title: string; body: string; media: Media }[] = [
  {
    num: '1',
    title: 'Number calling',
    body: 'One player from each team stood up. Anyone could yell the next number, starting from 1, and once you yelled it you got to sit down. If two people yelled at the same time, both were out. It sounds really easy, but it mostly ended up being eight people staring at each other, too scared to say anything.',
    media: { photo: 'circle', alt: 'Players seated and standing in a circle in the courtyard under string lights' },
  },
  {
    num: '2',
    title: 'Grinch tic-tac-toe',
    body: 'We taped a giant grid on the floor, and every time the beat dropped, you had to jump to a new square. If you landed on the same square as the Grinch, you were out.',
    media: { clip: 'grinch-jump', alt: 'Players jumping between squares taped on the floor while a crowd watches' },
  },
  {
    num: '3',
    title: 'Bottle selfie',
    body: 'Each player got a glass Coke bottle and a small stick, and had to get the stick into the bottle while only looking at their phone in selfie mode. It’s a lot harder than it sounds, because your hands keep going the wrong way.',
    media: { clip: 'bottle', alt: 'Players trying to drop thin sticks into glass bottles while looking at their phones' },
  },
  {
    num: '4',
    title: 'The memory tree',
    body: 'This one was my favorite. A few hours before the event we built a Christmas tree out of glasses in four colors. Teams got 20 seconds to look at it, and then they had to rebuild it from memory. The photo is our answer key, if you want to try it yourself.',
    media: { photo: 'memory-tree', alt: 'A hand holding the printed answer key: a Christmas tree made of red, purple, green and clear circles' },
  },
];

const gallery: { src: string; alt: string }[] = [
  { src: 'hat-glasses', alt: 'Two friends posing, one in a red Christmas sweater and Santa hat glasses' },
  { src: 'peace-table', alt: 'A long table of players throwing peace signs around a lamp' },
  { src: 'purple-fit', alt: 'A guest in a lilac and yellow outfit holding a game box' },
  { src: 'couple', alt: 'Two guests in Christmas sweaters next to a giant inflatable beer bottle' },
  { src: 'antlers', alt: 'A guest in reindeer antlers making peace signs' },
  { src: 'candy', alt: 'A player in a patterned sweater inspecting a pink pig toy' },
  { src: 'table-two', alt: 'Two players smiling at a table under string lights' },
  { src: 'santa-table', alt: 'Three players at a glass table, one in a Santa hat' },
  { src: 'makkuse', alt: 'A stack of black Makkusé cards on a wooden table' },
  { src: 'cocomi-jar', alt: 'A guest in a striped sweater holding a Cocomi jar cake' },
];

// The rest of the night, in the order it was shot: public/ugly-christmas/all/001.webp onwards.
// They only load once someone asks for them.
const REST_COUNT = 114;
const LANDSCAPE = new Set([17, 50]);

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const WaIcon = ({ color = '#fff' }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flex: 'none' }}>
    <path fill={color} d="M16.01 4C9.4 4 4.03 9.36 4.03 15.96c0 2.11.55 4.16 1.6 5.98L4 28l6.23-1.63a11.96 11.96 0 0 0 5.78 1.47h.01c6.6 0 11.97-5.36 11.97-11.96 0-3.2-1.25-6.2-3.5-8.46A11.9 11.9 0 0 0 16.01 4Zm5.46 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

// A silent, looping clip that only loads and plays while it's on screen.
// Tap to pause. Visitors who prefer reduced motion get the still until they tap.
const Clip = ({ name, alt }: { name: string; alt: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.35 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <button type="button" className="ux-clip" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} clip: ${alt}`}>
      <video
        ref={ref}
        src={`${DIR}/clips/${name}.mp4`}
        poster={`${DIR}/clips/${name}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && <span className="ux-play" aria-hidden="true">▶</span>}
    </button>
  );
};

const Photo = ({ name, alt }: { name: string; alt: string }) => (
  <img className="ux-photo" src={`${DIR}/${name}.webp`} alt={alt} loading="lazy" />
);

const Strip = ({ items, caption }: { items: Media[]; caption: string }) => (
  <figure className="ux-strip-wrap">
    <div className="ux-strip" style={{ '--n': items.length } as React.CSSProperties}>
      {items.map(m => (
        <div key={m.clip ?? m.photo} className="ux-frame">
          {m.clip ? <Clip name={m.clip} alt={m.alt} /> : <Photo name={m.photo!} alt={m.alt} />}
        </div>
      ))}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
);

const Logo = ({ santa }: { santa: Santa }) => (
  santa.logo
    ? <img src={`${DIR}/logos/${santa.logo}`} alt={`${santa.name} logo`} loading="lazy" className="ux-logo" />
    : <span className="ux-logo ux-logo-text">{santa.name}</span>
);

const css = `
  .ux { background: #FFFFFF; color: #130D01; font-family: 'Baloo 2', system-ui, sans-serif; overflow-x: clip; }
  .ux a { color: inherit; }
  .ux h1, .ux h2, .ux h3 { font-weight: 800; letter-spacing: -0.015em; line-height: 1.08; margin: 0; text-wrap: balance; }

  .ux-hero { position: relative; background: #AEB237; overflow: hidden; text-align: center; padding: 22px 24px 64px; }
  .ux-back { position: relative; z-index: 2; display: block; max-width: 1180px; margin: 0 auto; text-align: left; font: 700 14px 'Outfit', sans-serif; text-decoration: none; }
  .ux-back:hover { text-decoration: underline; }
  .ux-title { display: block; width: min(560px, 82vw); height: auto; margin: 12px auto 20px; position: relative; z-index: 1; }
  .ux-hero h1 { position: relative; z-index: 1; font-size: clamp(28px, 3.7vw, 46px); max-width: 640px; margin: 0 auto 14px; }
  .ux-byline { position: relative; z-index: 1; font: 500 15px 'Outfit', sans-serif; margin: 0; }
  .ux-face { position: absolute; bottom: 0; width: clamp(220px, 27vw, 430px); height: auto; }
  .ux-santa { left: -28px; }
  .ux-grinch { right: -28px; }

  .ux-facts { position: relative; margin-top: -2px; background: #E0352F; color: #FBF4E9; border-bottom: 3px solid #130D01; padding: 16px 24px; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 34px; font-weight: 700; font-size: 18px; text-align: center; }

  .ux-wall { max-width: 1100px; margin: 0 auto; padding: 56px 24px 8px; text-align: center; }
  .ux-wall h2 { font-size: clamp(24px, 3vw, 34px); }
  .ux-wall ul { list-style: none; padding: 0; margin: 28px 0 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
  .ux-wall li { width: 96px; }
  .ux-wall .ux-logo { transition: transform .18s ease; }
  .ux-wall a:hover .ux-logo { transform: rotate(-4deg) scale(1.06); }
  .ux-logo { display: block; width: 100%; aspect-ratio: 1; object-fit: contain; border: 2.5px solid #130D01; border-radius: 14px; background: #fff; box-sizing: border-box; }
  .ux-logo-text { display: grid; place-items: center; text-align: center; padding: 6px; font-weight: 800; font-size: 15px; line-height: 1.1; color: #130D01; }

  .ux-body { max-width: 660px; margin: 0 auto; padding: 0 24px; font-size: 19px; line-height: 1.65; color: #2a241a; }
  .ux-body h2 { font-size: clamp(30px, 4.4vw, 44px); color: #130D01; margin: 72px 0 18px; }
  .ux-body p { margin: 0 0 20px; }
  .ux-body a { color: #B9261F; text-decoration: underline; }
  .ux-body .ux-time + h2 { margin-top: 12px; }
  .ux-time { display: block; width: fit-content; margin: 72px 0 0; padding: 4px 14px; border-radius: 999px; background: #130D01; color: #FBF4E9; font: 700 14px 'Outfit', sans-serif; letter-spacing: .02em; }
  .ux-lead { font-size: 23px; line-height: 1.5; font-weight: 600; color: #130D01; padding-top: 56px; }

  .ux-strip-wrap { max-width: 1000px; margin: 40px auto 48px; padding: 0 24px; }
  .ux-strip { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 300px)); justify-content: center; gap: 20px; }
  .ux-frame { aspect-ratio: 9 / 14; border: 3px solid #130D01; border-radius: 16px; overflow: hidden; background: #130D01; }
  .ux-frame:nth-child(odd) { transform: rotate(-1.2deg); }
  .ux-frame:nth-child(even) { transform: rotate(1.2deg); }
  .ux-strip-wrap figcaption { font: 500 15px/1.45 'Outfit', sans-serif; color: #5f5444; text-align: center; margin: 22px auto 0; max-width: 560px; }
  .ux-photo { width: 100%; height: 100%; object-fit: cover; display: block; }
  .ux-clip { position: relative; display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: pointer; }
  .ux-clip video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .ux-clip:focus-visible { outline: 4px solid #F3B952; outline-offset: -6px; }
  .ux-play { position: absolute; left: 12px; bottom: 12px; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: #F3B952; color: #130D01; border: 2.5px solid #130D01; font-size: 14px; }

  .ux-powers { max-width: 900px; margin: 44px auto 0; padding: 0 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
  .ux-powers img { box-sizing: border-box; width: 100%; height: auto; display: block; padding: 4%; background: #fff; border: 3px solid #130D01; border-radius: 16px; transition: transform .2s ease; }
  .ux-powers img:nth-child(1) { transform: rotate(-3deg); }
  .ux-powers img:nth-child(2) { transform: translateY(-8px); }
  .ux-powers img:nth-child(3) { transform: rotate(3deg); }
  .ux-powers img:hover { transform: translateY(-14px) rotate(0); }

  .ux-games { max-width: 1000px; margin: 0 auto; padding: 24px 24px 0; }
  .ux-game { display: grid; grid-template-columns: 1fr 270px; gap: 48px; align-items: center; padding: 26px 0; }
  .ux-game:nth-child(even) { grid-template-columns: 270px 1fr; }
  .ux-game:nth-child(even) .ux-frame { order: -1; }
  .ux-game h3 { font-size: clamp(26px, 3.4vw, 36px); }
  .ux-game p { font-size: 19px; line-height: 1.55; color: #2a241a; margin: 12px 0 0; max-width: 48ch; }
  .ux-num { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #E0352F; color: #FBF4E9; border: 3px solid #130D01; font-weight: 800; font-size: 24px; margin-bottom: 14px; }

  .ux-santas { background: #AEB237; border-block: 3px solid #130D01; margin-top: 88px; padding: 72px 24px 80px; }
  .ux-santas > div { max-width: 1100px; margin: 0 auto; }
  .ux-santas h2 { font-size: clamp(34px, 5.4vw, 60px); }
  .ux-santas-intro { font-size: 20px; line-height: 1.5; max-width: 56ch; margin: 16px 0 36px; }
  .ux-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 20px; }
  .ux-card { background: #FFFFFF; border: 3px solid #130D01; border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; }
  .ux-card-media { aspect-ratio: 4 / 5; background: #130D01; border-bottom: 3px solid #130D01; overflow: hidden; }
  .ux-card-info { padding: 16px; display: flex; gap: 14px; align-items: flex-start; }
  .ux-card-info .ux-logo { width: 62px; flex: none; border-width: 2px; border-radius: 10px; }
  .ux-card h3 { font-size: 21px; }
  .ux-card h3 a { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
  .ux-card h3 a:hover { color: #B9261F; }
  .ux-card p { margin: 5px 0 0; font-size: 16.5px; line-height: 1.35; color: #2a241a; }

  .ux-hosts { list-style: none; padding: 0; margin: 28px 0; display: grid; gap: 14px; }
  .ux-hosts li { display: flex; gap: 16px; align-items: center; line-height: 1.4; }
  .ux-hosts .ux-logo { width: 72px; flex: none; }

  .ux-gallery { max-width: 1100px; margin: 72px auto 0; padding: 0 24px; columns: 3; column-gap: 16px; }
  .ux-gallery img { width: 100%; height: auto; display: block; margin-bottom: 16px; border: 3px solid #130D01; border-radius: 14px; }

  .ux-sweaters { max-width: 1100px; margin: 48px auto 0; padding: 0 24px; }
  .ux-sweaters h3 { font-size: clamp(24px, 3.2vw, 32px); text-align: center; }
  .ux-sweaters ul { list-style: none; margin: 24px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; }
  .ux-sweaters img { width: 100%; height: auto; display: block; border: 3px solid #130D01; border-radius: 12px; }
  .ux-all { max-width: 1100px; margin: 20px auto 0; padding: 0 24px; text-align: center; }
  .ux-all-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-flow: dense; gap: 14px; margin-top: 28px; }
  .ux-all-grid[hidden] { display: none; }
  .ux-all-grid img { width: 100%; height: 100%; aspect-ratio: 3 / 4; object-fit: cover; display: block; border: 3px solid #130D01; border-radius: 12px; background: #E9DFCE; }
  .ux-all-grid .ux-wide { grid-column: span 2; aspect-ratio: auto; height: 0; min-height: 100%; }

  .ux-cta { position: relative; background: #F16147; color: #FBF4E9; border: 3px solid #130D01; border-radius: 22px; max-width: 972px; margin: 72px auto 0; padding: 52px 28px; text-align: center; }
  .ux-cta h2 { font-size: clamp(28px, 4vw, 42px); }
  .ux-cta p { font-size: 18px; margin: 12px 0 26px; }
  .ux-btn { cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; gap: 10px; background: #F3B952; color: #130D01 !important; font-weight: 700; font-size: 17px; padding: 14px 30px; border-radius: 12px; border: 2.5px solid #130D01; text-decoration: none; }
  .ux-btn:hover { background: #FFD27A; }

  @media (max-width: 760px) {
    .ux-hero { padding-bottom: calc(60vw + 28px); }
    .ux-face { width: 47vw; }
    .ux-santa { left: -16px; } .ux-grinch { right: -16px; }
    .ux-facts { font-size: 16px; gap: 2px 20px; }
    .ux-wall li { width: 74px; }
    .ux-logo-text { font-size: 12px; }
    .ux-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .ux-strip .ux-frame:nth-child(3) { grid-column: 1 / -1; width: 60%; justify-self: center; }
    .ux-powers { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .ux-powers img:nth-child(3) { grid-column: 1 / -1; width: calc(50% - 8px); justify-self: center; padding: 2%; }
    .ux-game, .ux-game:nth-child(even) { grid-template-columns: 1fr; gap: 20px; }
    .ux-game .ux-frame { order: 0 !important; width: min(270px, 76%); justify-self: center; }
    .ux-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .ux-card-info { flex-direction: column; padding: 12px; gap: 10px; }
    .ux-card h3 { font-size: 18px; } .ux-card p { font-size: 15.5px; }
    .ux-gallery { columns: 2; column-gap: 12px; } .ux-gallery img { margin-bottom: 12px; }
    .ux-sweaters ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .ux-all-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .ux-all-grid .ux-wide { aspect-ratio: 4 / 3; height: auto; min-height: 0; }
    .ux-cta { margin-inline: 24px; }
  }
`;

// Every entry in the Ugly Sweater Competition: public/ugly-christmas/sweaters/01.webp onwards.
const sweaters = [
  'A black sweater with a glowing green wreath and a silver bow, held up around the face',
  'A red sweater with a whole Christmas tree made of tinsel and lights on the front',
  'A patterned black and gold sweater under a red striped shawl, arms out like wings',
  'An orange and black sweater covered in geometric patterns',
  'Two friends in matching red and white Christmas sweaters',
  'A green and gold zigzag sweater, mid-jump, head inside the hanging Santa hat',
  'A red snowflake sweater with reindeer antlers and Christmas glasses, two thumbs up',
  'A long lilac and yellow costume, posing with an orange box',
  'A black sweater with red and white stripes',
  'A dark sweater and red antlers, caught mid-jump',
];

const AllPhotos = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="ux-all">
      <button type="button" className="ux-btn" aria-expanded={open} aria-controls="all-photos" onClick={() => setOpen(o => !o)}>
        {open ? 'Show fewer photos' : `See all ${gallery.length + REST_COUNT} photos`}
      </button>
      <div id="all-photos" className="ux-all-grid" hidden={!open}>
        {open && Array.from({ length: REST_COUNT }, (_, i) => i + 1).map(n => (
          <img
            key={n}
            src={`${DIR}/all/${String(n).padStart(3, '0')}.webp`}
            alt={`Ugly Christmas Game Night, photo ${n} of ${REST_COUNT}`}
            loading="lazy"
            className={LANDSCAPE.has(n) ? 'ux-wide' : undefined}
          />
        ))}
      </div>
    </section>
  );
};

const SantaCard = ({ santa }: { santa: Santa }) => (
  <li className="ux-card">
    {santa.clip && (
      <div className="ux-card-media">
        <Clip name={santa.clip} alt={santa.alt!} />
      </div>
    )}
    <div className="ux-card-info">
      {santa.logo && <Logo santa={santa} />}
      <div>
        <h3>{santa.url ? <a href={santa.url} {...ext}>{santa.name}</a> : santa.name}</h3>
        <p>{santa.gift}</p>
      </div>
    </div>
  </li>
);

const UglyChristmasGameNight = () => (
  <div className="ux">
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <Navbar />

    <main style={{ paddingBottom: 96 }}>
      <header className="ux-hero">
        <Link to="/game-night/" className="ux-back">← All game nights</Link>
        <img className="ux-title" src={`${DIR}/art/title.webp`} alt="Ugly Game Night" width={1000} height={577} />
        <h1>Ugly Sweaters, Stolen Gifts, and a Grinch Who Swapped Gifts</h1>
        <p className="ux-byline">Yashant Gyawali · 26 December 2026 · 5 min read</p>
        <img className="ux-face ux-santa" src={`${DIR}/art/santa.webp`} alt="" />
        <img className="ux-face ux-grinch" src={`${DIR}/art/grinch.webp`} alt="" />
      </header>

      <div className="ux-facts">
        <span>Christmas Day, 2026</span>
        <span>Soh Sanepa</span>
        <span>Rs. 1,000 entry</span>
        <span>Rs. 1 lakh+ in gifts</span>
        <span>Sweaters: ugly</span>
      </div>

      <section className="ux-wall">
        <h2>Our lovely Santas</h2>
        <ul>
          {santas.map(s => (
            <li key={s.name}>
              {s.url ? <a href={s.url} {...ext} aria-label={s.name} style={{ textDecoration: 'none' }}><Logo santa={s} /></a> : <Logo santa={s} />}
            </li>
          ))}
        </ul>
      </section>

      <div className="ux-body">
        <p className="ux-lead">
          Sarina and I had wanted to do a game night with <a href={BOARD_GAME_NEPAL_URL} {...ext}>Board Game Nepal</a> and <a href={ig('gamenightswithshaq')} {...ext}>Game Nights with Shaq</a> for a while. So when Ujjwal from Board Game Nepal asked if we’d throw an ugly sweater Christmas party with him, we were in.
        </p>
        <p>
          December is full of parties where you bring a gift, swap it and go home, so we wanted ours to be a little different. We wanted the whole night to feel like a game, and we wanted to treat our community to something really nice.
        </p>
        <p>
          So nobody had to bring a gift, and everyone was guaranteed to go home with one. Brands gave us more than Rs 85,000 worth of gifts for the Secret Santa, and we bought the rest ourselves, which took the total past Rs 1 lakh. If you wanted a better shot at the good ones, you had to win power ups during the night.
        </p>
        <p>
          On Christmas Day, the four of us (Ujjwal, Shakil, Sarina and I) took over <a href={ig('soh_sanepa')} {...ext}>Soh Sanepa</a>. The night ran in three parts: a warm-up from 5:30 to 7, team games from 7 to 9, and from 9 to 10, the sweater winner and the Secret Santa.
        </p>
      </div>

      <Strip
        items={[
          { photo: 'gift-pile', alt: 'Dozens of numbered, wrapped gifts spread across the floor' },
          { clip: 'gift-floor', alt: 'A slow pan over the wrapped gifts on the floor' },
          { photo: 'gifts-close', alt: 'Wrapped gifts piled up close to the camera with the crowd behind them' },
        ]}
        caption="All the gifts, wrapped and numbered so nobody knew what was inside."
      />

      <div className="ux-body">
        <span className="ux-time">5:30 to 7 PM</span>
        <h2>First, the warm-up</h2>
        <p>
          We started at 5:30 by bringing out every board game we own. One big group was playing Excalibur and another was playing Secret Hitler, so there was a lot of lying going on. A third group was playing <Link to="/tundikhel/">Race to Tundikhel</Link>, the game Sarina and I made, and I loved seeing that.
        </p>
      </div>

      <Strip
        items={[
          { photo: 'cocomi-trio', alt: 'Three friends in Christmas sweaters holding Cocomi jar cakes' },
          { photo: 'cat', alt: 'A tabby cat standing on the table, sniffing around an open game box' },
        ]}
        caption="Cocomi’s jar cakes, and a cat who came to check out the games."
      />

      <div className="ux-body">
        <p>
          We also hung a Santa hat from a string in the courtyard, just above head height. People spent the evening jumping up to get their head in it and taking photos under it.
        </p>
      </div>

      <Strip
        items={[
          { clip: 'hat-friends', alt: 'Two friends jumping under a hanging Santa hat, then hugging' },
          { clip: 'hat-lights', alt: 'A guest in a sweater covered in green tinsel and lights posing under the Santa hat' },
          { photo: 'tree-sweater', alt: 'Two guests under the Santa hat, one with a whole Christmas tree built into a sweater' },
        ]}
        caption="Guests with the hanging Santa hat."
      />

      <div className="ux-body">
        <p>
          People went all out on the sweaters too. We announced the winner at 9, but here’s the full lineup first.
        </p>
      </div>


      <section className="ux-sweaters">
        <h3>The lineup</h3>
        <ul>
          {sweaters.map((alt, i) => (
            <li key={alt}>
              <img src={`${DIR}/sweaters/${String(i + 1).padStart(2, '0')}.webp`} alt={alt} width={480} height={640} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      <div className="ux-body">
        <h2>Ujjwal, Shakil, Sarina and I were the Grinches</h2>
        <p>
          While everyone was playing, the four of us walked around as Grinches. We picked people at random and made them play a quick game against us to win power cards. These are the ones we handed out.
        </p>
      </div>

      <div className="ux-powers">
        {powerCards.map(c => (
          <img key={c.file} src={`${DIR}/art/${c.file}.webp`} alt={c.alt} width={697} height={1030} loading="lazy" />
        ))}
      </div>

      <div className="ux-body">
        <p style={{ marginTop: 36 }}>
          There was also a Grinch card, which let you swap the gifts of two other people. You didn’t get anything out of it yourself (other than watching their faces, of course).
        </p>
      </div>

      <div className="ux-body">
        <span className="ux-time">7 to 9 PM</span>
        <h2>The team games</h2>
        <p>
          At 7 we asked everyone to split into teams of 6. We ended up with 8 teams, and a few of them somehow had 7 people. We make games, but apparently we can’t count.
        </p>
        <p>
          The teams were Ka Gang, Grinch, Oink Oink, Hunter Hunter, Bluff King, 6 In A Krillion, #openforwork, and J Rakhda Ni Huncha (which basically means “name it whatever”).
        </p>
        <p>
          We played four Christmas games. Some we made up, and some we changed a little for the night.
        </p>
      </div>

      <div className="ux-games">
        {christmasGames.map(g => (
          <div key={g.num} className="ux-game">
            <div>
              <span className="ux-num" aria-hidden="true">{g.num}</span>
              <h3>{g.title}</h3>
              <p>{g.body}</p>
            </div>
            <div className="ux-frame">
              {g.media.clip ? <Clip name={g.media.clip} alt={g.media.alt} /> : <Photo name={g.media.photo!} alt={g.media.alt} />}
            </div>
          </div>
        ))}
      </div>

      <div className="ux-body">
        <h2>One last offer</h2>
        <p>
          Before we counted the scores, we called up one person from each team and made them an offer. If they gave up their whole team’s score, they’d get the Peek card for themselves. That meant they could pick any gift from the list, and we’d tell them which box it was in.
        </p>
        <p>
          One player took it, right in front of his team. And somehow, his team still won. He went home with the Mystery Rooms Nepal voucher for a group of 6, so I really hope he’s taking them along.
        </p>
      </div>

      <Strip
        items={[
          { clip: 'mystery-six', alt: 'A guest unwrapping and holding up a voucher that reads One Free Game, up to 6 people' },
          { photo: 'bottle-winner', alt: 'A team lined up behind a bench, one player with a fist in the air' },
        ]}
        caption="Left: the Mystery Rooms voucher. Right: a team celebrating."
      />

      <div className="ux-body">
        <span className="ux-time">9 to 10 PM</span>
        <h2>The ugliest sweater in Sanepa</h2>
        <p>
          At 9, right before Secret Santa, we announced the sweater winner. Avipsha Pokhrel showed up in one covered in lights, with a switch on the sleeve to turn the whole thing on and off like a Christmas tree. It won by a single vote, and Avipsha got some power ups for it. I have to admit, we asked for ugly sweaters, but it was the creative ones that got the votes.
        </p>
      </div>

      <Strip
        items={[
          { photo: 'sweater-winner', alt: 'The sweater contest winner, wrapped in glowing green tinsel, accepting the prize in front of the gifts' },
          { photo: 'friends', alt: 'Two friends in a red knit vest and a Christmas hoodie leaning on each other' },
        ]}
        caption="Left: Avipsha in the winning sweater. Right: two friends who dressed up for the night."
      />


      <div className="ux-body">
        <h2>The Secret Santa</h2>
        <p>
          Now the part everyone was waiting for. People could finally use their power ups, so you could unwrap something you loved and lose it a minute later. The Monopoly Friends Edition got stolen so many times that it became the joke of the night.
        </p>
        <p>
          Our own Race to Tundikhel was in there too, and nobody stole it. Not even once lol. I’m telling myself that whoever got it was holding on really tight.
        </p>
      </div>

      <Strip
        items={[
          { clip: 'monopoly-steal', alt: 'A guest in a Santa hat taking the Monopoly box from someone else and showing it off' },
          { clip: 'steal-fight', alt: 'A crowd closing in on a guest with a gift, arms reaching, as a power card goes up in the air' },
        ]}
        caption="Left: Monopoly getting stolen again. Right: everyone going after the hotel night."
      />

      <section className="ux-santas">
        <div>
          <h2>The brands who were our Santas</h2>
          <p className="ux-santas-intro">
            Nobody went home without a gift, and these brands helped make that happen. Sarina and I appreciate them so, so much. Please go follow them and buy their things.
          </p>
          <ul className="ux-cards">
            {santas.map(s => <SantaCard key={s.name} santa={s} />)}
          </ul>
        </div>
      </section>

      <div className="ux-body">
        <h2>Thank you, you ugly people</h2>
        <p>Sarina and I didn’t do this alone:</p>
        <ul className="ux-hosts">
          <li>
            <img className="ux-logo" src={`${DIR}/logos/board-game-nepal.webp`} alt="" loading="lazy" />
            <span><a href={BOARD_GAME_NEPAL_URL} {...ext}><strong>Board Game Nepal</strong></a>. Ujjwal, who came to us with the ugly sweater idea in the first place.</span>
          </li>
          <li>
            <img className="ux-logo" src={`${DIR}/logos/shaq.webp`} alt="" loading="lazy" />
            <span><a href={ig('gamenightswithshaq')} {...ext}><strong>Game Nights with Shaq</strong></a>. Shakil, who helped us with pretty much everything.</span>
          </li>
          <li>
            <img className="ux-logo" src={`${DIR}/logos/soh.webp`} alt="" loading="lazy" />
            <span><a href={ig('soh_sanepa')} {...ext}><strong>Soh Sanepa</strong></a>, for a really good space and for letting us tape a grid to the floor.</span>
          </li>
        </ul>
        <p>
          And thank you to every volunteer who kept the night running.
        </p>
        <p>
          And to everyone who came, I know Rs 1,000 isn’t cheap. It covered hot chocolate, sweet treats and a guaranteed gift, and we worked really hard on the rest of the night to make it worth it. Thank you for trusting us with it, and for dressing up that badly.
        </p>
        <p>Merry Christmas from Sarina and me. See you very soon.</p>
      </div>

      <Strip
        items={[{ photo: 'team', alt: 'Six people posing in the courtyard under string lights at the end of the night' }]}
        caption="The team, at the end of the night."
      />

      <div className="ux-gallery">
        {gallery.map(g => <img key={g.src} src={`${DIR}/${g.src}.webp`} alt={g.alt} loading="lazy" />)}
      </div>
      <AllPhotos />

      <section className="ux-cta">
        <h2>Next one: {nextGameNight.title}.</h2>
        <p>We’re still planning it. Join the WhatsApp community and you’ll hear about it first.</p>
        <a href={WHATSAPP_INVITE} {...ext} className="ux-btn">
          <WaIcon color="#130D01" />
          Join the WhatsApp community
        </a>
        <p style={{ margin: '22px 0 0', fontSize: 16 }}>
          <Link to={NEXT_GAME_NIGHT_PATH}>See the next game night</Link>
        </p>
      </section>
    </main>

    <Footer />
  </div>
);

export default UglyChristmasGameNight;
