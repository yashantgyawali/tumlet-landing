import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NEXT_GAME_NIGHT_PATH, WHATSAPP_INVITE, nextGameNight } from '../data/nextGameNight';

const HIGHCAMP_URL = 'https://www.instagram.com/highcampaboveandbeyond/';
const MAPS_URL = 'https://maps.app.goo.gl/p3YdDkiCwZcEcLT67';
const AURA_URL = 'https://www.instagram.com/aura.np_/';
const NANDAN_URL = 'https://www.instagram.com/nandanfoodsnepal/';

// Brands that gave gifts on the night. Each links to its Instagram, and to its
// website when it has one.
const giftPartners: { handle: string; website?: string }[] = [
  { handle: 'hangrygen', website: 'https://hangrygen.com/' },
  { handle: 'nobho.np', website: 'https://nobho.com.np/' },
  { handle: 'tota.np' },
  { handle: 'the_sweetlime' },
  { handle: 'swastika_thecreativepause' },
  { handle: 'aura.np_' },
  { handle: 'nandanfoodsnepal' },
];

// Fibbage questions from our list, all true stories from Nepali news.
const fibbageQuestions = [
  {
    q: 'In 2014, two Nepali cousins tried to break a world record by doing what, nonstop, for 48 hours?',
    a: 'Shaking hands.',
  },
  {
    q: 'In 2016, a Bhutan Airlines flight had to abort its landing at Tribhuvan International Airport because there was ______ on the runway.',
    a: 'A goat.',
  },
  {
    q: 'During a festival in Dadeldhura, spiritual healers show off their divine power by eating ______ straight from the riverbank.',
    a: 'Sand.',
  },
  {
    q: 'In 2015, Pushkar Nepal set a world record by kicking himself in the ______ 144 times in one minute.',
    a: 'Head.',
  },
];

type Pic = { src: string; alt: string };

const gallery: Pic[] = [
  { src: '/highcamp/table-cheers.jpg', alt: 'A long table of players smiling at the camera, cards in hand, under string lights' },
  { src: '/highcamp/pajama-table.jpg', alt: 'Players around a candle-lit table on the rooftop, one in checked pajama pants' },
  { src: '/highcamp/long-table.jpg', alt: 'A long table packed with players and board games, the city lights behind them' },
  { src: '/highcamp/peace.jpg', alt: 'A player in a cap grinning and throwing peace signs at the table' },
  { src: '/highcamp/friends.jpg', alt: 'Four friends posing around a table with a board game between them' },
  { src: '/highcamp/aura-bag.jpg', alt: 'A winner holding an Aura bag next to a host in pajama pants' },
  { src: '/highcamp/tote-duel.jpg', alt: 'A host in pajama pants holding up a tote bag that reads "This meeting could have been a duel" next to a winner' },
  { src: '/highcamp/hampers.jpg', alt: 'Three winners holding up their gift boxes' },
  { src: '/highcamp/gift.jpg', alt: 'Two players in winter jackets showing off a gift' },
  { src: '/highcamp/menu-candle.jpg', alt: 'The cozy game night menu on a red tablecloth beside a candle and a lamp' },
  { src: '/highcamp/sign.jpg', alt: 'The Tumlet Game Night sign on an easel on the rooftop' },
];

const Photo = ({ src, alt, caption, maxWidth = 680, tilt = 0 }: Pic & { caption?: string; maxWidth?: number; tilt?: number }) => (
  <figure style={{ margin: '36px 0 40px', maxWidth }}>
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width={1200}
      height={1600}
      style={{
        width: '100%', height: 'auto', display: 'block',
        border: '3px solid #130D01', borderRadius: 14,
        boxShadow: '6px 6px 0 0 #F3B952',
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
      }}
    />
    {caption && <figcaption style={captionStyle}>{caption}</figcaption>}
  </figure>
);

type ClipInfo = { name: string; label: string };

// Two vertical clips side by side (stacked on narrow screens). Files live in
// public/highcamp/clips/<name>.mp4 with a <name>.jpg poster.
const ClipPair = ({ clips, caption }: { clips: [ClipInfo, ClipInfo]; caption?: string }) => (
  <figure style={{ margin: '36px 0 40px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, maxWidth: 600 }}>
      {clips.map((c, i) => (
        <div key={c.name} style={{
          border: '3px solid #130D01', borderRadius: 18, overflow: 'hidden',
          boxShadow: '6px 6px 0 0 #F3B952', aspectRatio: '9 / 16', background: '#1c1812',
          transform: `rotate(${i ? 0.8 : -0.8}deg)`,
        }}>
          <video
            src={`/highcamp/clips/${c.name}.mp4`}
            poster={`/highcamp/clips/${c.name}.jpg`}
            aria-label={c.label}
            controls
            playsInline
            preload="none"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      ))}
    </div>
    {caption && <figcaption style={{ ...captionStyle, maxWidth: 600 }}>{caption}</figcaption>}
  </figure>
);

// Two portrait photos side by side (stacked on narrow screens).
const PhotoPair = ({ photos, caption }: { photos: [Pic, Pic]; caption?: string }) => (
  <figure style={{ margin: '36px 0 40px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
      {photos.map((ph, i) => (
        <img
          key={ph.src}
          src={ph.src}
          alt={ph.alt}
          loading="lazy"
          width={1200}
          height={1600}
          style={{
            width: '100%', height: 'auto', display: 'block',
            border: '3px solid #130D01', borderRadius: 14,
            boxShadow: '6px 6px 0 0 #F3B952',
            transform: `rotate(${i ? 0.8 : -0.8}deg)`,
          }}
        />
      ))}
    </div>
    {caption && <figcaption style={captionStyle}>{caption}</figcaption>}
  </figure>
);

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const WaIcon = ({ color = '#fff' }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flex: 'none' }}>
    <path fill={color} d="M16.01 4C9.4 4 4.03 9.36 4.03 15.96c0 2.11.55 4.16 1.6 5.98L4 28l6.23-1.63a11.96 11.96 0 0 0 5.78 1.47h.01c6.6 0 11.97-5.36 11.97-11.96 0-3.2-1.25-6.2-3.5-8.46A11.9 11.9 0 0 0 16.01 4Zm5.46 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const h2Style: React.CSSProperties = {
  fontFamily: "'Baloo 2', sans-serif",
  fontWeight: 800,
  fontSize: 'clamp(25px, 3.4vw, 33px)',
  margin: '52px 0 16px',
  color: '#130D01',
  letterSpacing: '-0.015em',
};

const linkStyle: React.CSSProperties = { color: '#F16147', textDecoration: 'underline' };

const p: React.CSSProperties = { marginBottom: 20 };

const captionStyle: React.CSSProperties = {
  fontFamily: "'Outfit', sans-serif",
  fontSize: 13.5,
  color: '#7a6e60',
  textAlign: 'center',
  marginTop: 16,
};

const partnerPill: React.CSSProperties = {
  display: 'inline-block',
  fontFamily: "'Baloo 2', sans-serif", fontWeight: 600, fontSize: 15,
  color: '#130D01', background: '#F3B952',
  border: '2px solid #130D01', borderRadius: 999,
  padding: '6px 18px', textDecoration: 'none', whiteSpace: 'nowrap',
  transition: 'background .15s ease',
};

const SectionRule = ({ title }: { title: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
    <h2 style={{
      fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 26,
      margin: 0, color: '#130D01', whiteSpace: 'nowrap',
    }}>{title}</h2>
    <div style={{ flex: 1, height: 3, background: '#130D01', borderRadius: 2 }} />
  </div>
);

const HighcampGameNight = () => (
  <div style={{
    background: '#ffffff',
    color: '#130D01',
    fontFamily: "'Baloo 2', system-ui, sans-serif",
    overflowX: 'hidden',
  }}>
    <style dangerouslySetInnerHTML={{ __html: `
      .gn-back:hover { color: #F16147 !important; }
      .hc-partner:hover { background: #FBE0D5 !important; }
      .gn-cta-btn:hover {
        transform: translate(-3px, -3px) !important;
        box-shadow: 9px 9px 0 0 #130D01 !important;
      }
      .hc-fib summary { cursor: pointer; list-style: none; }
      .hc-fib summary::-webkit-details-marker { display: none; }
      .hc-fib summary .hc-reveal::after { content: 'Show the real answer ↓'; }
      .hc-fib[open] summary .hc-reveal::after { content: 'The real answer:'; }
    ` }} />

    <Navbar />

    <main style={{ maxWidth: 1020, margin: '0 auto', padding: '0 24px 96px' }}>

      {/* ── Back bar ── */}
      <div style={{ padding: '22px 0 0' }}>
        <Link
          to="/game-night"
          className="gn-back"
          style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13,
            color: '#130D01', textDecoration: 'none', letterSpacing: '0.04em',
            display: 'inline-flex', gap: 6, alignItems: 'center', transition: 'color 0.15s',
          }}
        >
          ← All game nights
        </Link>
      </div>

      {/* ── Post header ── */}
      <header style={{ padding: '28px 0 0', maxWidth: 740, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
          {[
            { label: 'December 2026', filled: true },
            { label: 'Highcamp', filled: false },
            { label: 'Recap', filled: false },
          ].map(tag => (
            <span key={tag.label} style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 11.5,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '5px 14px', borderRadius: 999, border: '2px solid #130D01',
              background: tag.filled ? '#F3B952' : 'transparent',
              color: '#130D01', whiteSpace: 'nowrap',
            }}>{tag.label}</span>
          ))}
        </div>

        <h1 style={{
          fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
          fontSize: 'clamp(30px, 5vw, 54px)', lineHeight: 1.06, letterSpacing: '-0.02em',
          color: '#130D01', margin: '0 0 24px',
        }}>
          70 People in Pajamas on a Freezing Rooftop
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: '#F3B952', border: '2px solid #130D01',
            display: 'grid', placeItems: 'center',
            fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 17,
            color: '#130D01', flex: 'none',
          }}>Y</div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14 }}>Yashant Gyawali</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: '#7a6e60', marginTop: 2 }}>
              4 December 2026 · 5 min read
            </div>
          </div>
        </div>
      </header>

      {/* ── Poster + facts ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 44,
        alignItems: 'center',
        margin: '48px auto 0',
        maxWidth: 880,
      }}>
        <picture style={{ display: 'block', maxWidth: 380, width: '100%', justifySelf: 'center' }}>
          <source srcSet="/rooftop-december-2026-poster.webp" type="image/webp" />
          <img
            src="/rooftop-december-2026-poster.jpg"
            alt="Cozy Game Night poster: rooftop game night with live BBQ and a bonfire at High Camp, Jhamsikhel, Wednesday Dec 2"
            width={1080}
            height={1350}
            style={{
              width: '100%', height: 'auto', display: 'block',
              border: '3px solid #130D01', borderRadius: 16,
              boxShadow: '10px 10px 0 0 #F16147',
              transform: 'rotate(-1.2deg)',
            }}
          />
        </picture>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4px 24px',
          background: '#F3B952',
          border: '2px solid #130D01',
          borderRadius: 16,
          padding: '22px 28px',
          boxShadow: '6px 6px 0 0 #130D01',
        }}>
          {[
            { k: 'Date', v: 'Wed, 2 Dec 2026' },
            { k: 'Where', v: 'Highcamp, Jhamsikhel' },
            { k: 'Players', v: '70+, our biggest yet' },
            { k: 'Entry', v: 'Rs. 250' },
            { k: 'Dress code', v: 'Pajamas' },
          ].map(item => (
            <div key={item.k} style={{ display: 'flex', gap: 10, alignItems: 'baseline', padding: '7px 0' }}>
              <span style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, minWidth: 86, opacity: 0.6,
                fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', flex: 'none',
              }}>{item.k}</span>
              <span style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 16 }}>{item.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Article body ── */}
      <div style={{ maxWidth: 680, margin: '56px auto 0', fontSize: 18, lineHeight: 1.72, color: '#2a241a' }}>
        <p style={p}>
          A rooftop in December, a bonfire, live BBQ, and 70 people in their pajamas. This was the coziest game night we've ever run. It was also the coldest.
        </p>

        <h2 style={h2Style}>A pajama party on a roof</h2>
        <p style={p}>
          The theme was pajamas. Sarina and I both went out and bought new ones for the night, which tells you how seriously we took it. A lot of you showed up in yours too, some with blankets wrapped over the top.
        </p>
        <p style={p}>
          And you needed them. We did this on a rooftop in the middle of a Kathmandu winter. It wasn't quite freezing, but it was super, super cold. So we built the whole night around staying warm.
        </p>
        <PhotoPair
          photos={[
            { src: '/highcamp/blankets.jpg', alt: 'Friends at a table wrapped in blankets and scarves, throwing peace signs' },
            { src: '/highcamp/fire-hands.jpg', alt: 'Hands held out to warm up over the bonfire' },
          ]}
          caption="Blankets were encouraged. The fire was mandatory."
        />

        <h2 style={h2Style}>Fire, BBQ, and hot rum punch</h2>
        <p style={p}>
          There was a bonfire, and everyone ended up crowded around it at some point. There was a live barbecue going the whole night. And we sat down and designed the menu ourselves, so there was a lot of food to order.
        </p>
        <ClipPair
          clips={[
            { name: 'bonfire', label: 'Video of the bonfire roaring on the rooftop at dusk' },
            { name: 'bbq-smoke', label: 'Video of BBQ smoke drifting over the tables as players settle in' },
          ]}
          caption="The fire, and the BBQ smoke rolling over the tables."
        />
        <p style={p}>
          The drinks were made for the cold: hot rum punch and hot chocolate, plus plenty more. Holding a warm mug in one hand and a hand of cards in the other turned out to be the move of the night.
        </p>
        <PhotoPair
          photos={[
            { src: '/highcamp/menu.jpg', alt: 'The cozy game night menu held up against the rooftop at night' },
            { src: '/highcamp/hot-chocolate.jpg', alt: 'A tall glass of hot chocolate on the table, with a board game behind it' },
          ]}
          caption="The menu we made, and one very good hot chocolate."
        />

        <h2 style={h2Style}>The venue</h2>
        <p style={p}>
          <a href={HIGHCAMP_URL} {...ext} style={linkStyle}>Highcamp</a> sits on the rooftop of The Village Cafe in Jhamsikhel, and it was so, so good. Open sky, a fire in the middle, and room for 70 people and a mountain of board games. We couldn't have asked for a better place to do a winter night outdoors.{' '}
          <a href={MAPS_URL} {...ext} style={linkStyle}>Here's the map pin</a> if you want to go back.
        </p>
        <PhotoPair
          photos={[
            { src: '/highcamp/sunset-bbq.jpg', alt: 'The rooftop at sunset, with hills on the horizon and BBQ smoke drifting over the tables' },
            { src: '/highcamp/rooftop.jpg', alt: 'The rooftop after dark, lit by paper lanterns and string lights, with tables full of players' },
          ]}
          caption="The same roof, before and after the sun went down."
        />

        <h2 style={h2Style}>Our biggest night, and our first paid monthly one</h2>
        <p style={p}>
          More than 70 people came. That's our highest attendance ever.
        </p>
        <p style={p}>
          It was also a paid night, at Rs. 250 to get in. That's the second time we've charged entry (the first was our{' '}
          <Link to="/game-night/kcal-november-2026" style={linkStyle}>Nostalgic Game Night at KCAL</Link>), but the first time for our regular monthly game night. We were nervous about it.
        </p>
        <p style={p}>
          We didn't need to be. Every single person was so supportive. More than a few of you told us some version of "this deserves to be paid." That meant a lot, and honestly, it's what let us plan the night properly: the food, the fire, and the gifts.
        </p>
        <Photo
          src="/highcamp/crowd.jpg"
          alt="A packed rooftop: players walking between full tables under the lanterns"
          caption="70-plus people. Every table full."
          maxWidth={460}
          tilt={-0.8}
        />

        <h2 style={h2Style}>The brands who made it happen</h2>
        <p style={p}>
          We had more partners on this night than ever, and we worked closely with every one of them. Thank you all. Go check them out:
        </p>
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 10, listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
          {giftPartners.map(({ handle, website }) => (
            <li key={handle} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 6 }}>
              <a href={`https://www.instagram.com/${handle}/`} {...ext} className="hc-partner" style={partnerPill}>@{handle}</a>
              {website && (
                <a href={website} {...ext} className="hc-partner" style={{ ...partnerPill, background: '#fff' }}>
                  {new URL(website).hostname.replace(/^www\./, '')} ↗
                </a>
              )}
            </li>
          ))}
        </ul>

        <h2 style={h2Style}>First half: board games, as usual</h2>
        <p style={p}>
          The first half was game night as you know it. Tables full of board games, us running between them teaching rules, and people who'd never met an hour earlier yelling at each other over a bluff.
        </p>
        <PhotoPair
          photos={[
            { src: '/highcamp/teaching.jpg', alt: 'A host standing at a table explaining the rules of a game to seated players' },
            { src: '/highcamp/board-game.jpg', alt: 'A blue board game in the middle of a wooden table, hands reaching in' },
          ]}
        />

        <h2 style={h2Style}>Guess the Price, but silently</h2>
        <p style={p}>
          Guess the Price is one of our regulars, and it usually means a whole room shouting numbers at us. This time we did it differently. We built our own little app, and everyone voted on their phone. No yelling. Just people quietly tapping their screens and keeping their guesses to themselves.
        </p>
        <p style={p}>
          It made the reveals so much better. Nobody could copy anyone, and nobody knew who'd nailed it until we called it.
        </p>
        <Photo
          src="/highcamp/silent-vote.jpg"
          alt="Players huddled around a table, heads down, tapping on their phones"
          caption="Heads down, guesses in."
          maxWidth={460}
          tilt={0.8}
        />
        <p style={p}>
          And the prizes were good. One person walked away with an{' '}
          <a href={AURA_URL} {...ext} style={linkStyle}>Aura</a> bag worth almost Rs. 2,000. Others won mufflers, candles, tote bags, and sweets from{' '}
          <a href={NANDAN_URL} {...ext} style={linkStyle}>Nandan</a>. A lot of people went home with something.
        </p>
        <ClipPair
          clips={[
            { name: 'aura-bag', label: 'Video of a winner being handed an Aura bag' },
            { name: 'tote-duel', label: 'Video of a host handing over a tote bag that reads "This meeting could have been a duel"' },
          ]}
          caption="The Aura bag, and a tote with a very good point."
        />

        <h2 style={h2Style}>Second half: Fibbage</h2>
        <p style={p}>
          For the second half, we made everyone play Fibbage. Here's how it works. We read out a question about something that really happened. Everyone writes a fake answer that sounds true. Then we read all the answers out, the real one mixed in with the lies, and everyone tries to find the real one. You get points for picking the truth, and for fooling other people with your lie.
        </p>
        <p style={p}>
          The trick is to pick stories so strange that the truth sounds fake. So every question came from real Nepali news. We played three rounds. Here are a few from our list. Try writing your own lie before you peek.
        </p>

        <div style={{ display: 'grid', gap: 16, margin: '28px 0 36px' }}>
          {fibbageQuestions.map((item, i) => (
            <details key={item.q} className="hc-fib" style={{
              background: '#FAF1E4', border: '3px solid #130D01', borderRadius: 14,
              padding: '18px 22px', boxShadow: '5px 5px 0 #130D01',
              transform: `rotate(${i % 2 ? 0.4 : -0.4}deg)`,
            }}>
              <summary>
                <span style={{ display: 'block', fontSize: 17, lineHeight: 1.5, color: '#130D01', fontWeight: 600 }}>{item.q}</span>
                <span className="hc-reveal" style={{
                  display: 'inline-block', marginTop: 10,
                  fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13,
                  letterSpacing: '0.04em', color: '#F16147',
                }} />
              </summary>
              <p style={{ margin: '4px 0 0', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 22, color: '#130D01' }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <p style={p}>
          The lies people came up with were better than some of the truths. The winners took home gifts from our partners.
        </p>

        <h2 style={h2Style}>Thank you</h2>
        <p style={p}>
          Thank you to Highcamp for the roof and the fire. Thank you to every brand that sent gifts. And thank you to the 70-plus of you who paid, put on pajamas, and sat out in the cold with us to play board games. This one's going to be hard to top.
        </p>
        <Photo
          src="/highcamp/winners.jpg"
          alt="The night's winners lined up with their gift bags under the lanterns"
          caption="The winners, gifts in hand."
          maxWidth={460}
          tilt={-0.8}
        />
      </div>

      <div style={{ maxWidth: 900 }}>
        <figure style={{ margin: '40px 0 0' }}>
          <img
            src="/highcamp/selfie.jpg"
            alt="A selfie with a group of players posing and waving on the rooftop behind"
            loading="lazy"
            width={1600}
            height={1200}
            style={{
              width: '100%', height: 'auto', display: 'block',
              border: '3px solid #130D01', borderRadius: 14,
              boxShadow: '6px 6px 0 0 #F3B952',
            }}
          />
          <figcaption style={captionStyle}>One last one before we packed up.</figcaption>
        </figure>
      </div>

      {gallery.length > 0 && (
        <div style={{ margin: '72px 0 0' }}>
          <SectionRule title="The night, in photos" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {gallery.map(photo => (
              <div key={photo.src} style={{
                border: '3px solid #130D01', borderRadius: 14, overflow: 'hidden',
                boxShadow: '6px 6px 0 0 #F3B952', aspectRatio: '3 / 4',
              }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <section style={{
        background: '#F16147', border: '3px solid #130D01', borderRadius: 20,
        padding: '44px 36px', textAlign: 'center', boxShadow: '10px 10px 0 0 #F3B952',
        margin: '72px 0 0',
      }}>
        <h2 style={{
          fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
          fontSize: 'clamp(24px, 3.4vw, 34px)', color: '#fff', margin: '0 0 10px', lineHeight: 1.12,
        }}>
          Next one: {nextGameNight.title}.
        </h2>
        <p style={{ fontSize: 17, color: '#fff', margin: '0 0 28px', opacity: 0.95 }}>
          We're still planning it. Join the WhatsApp community and you'll hear about it first.
        </p>
        <a
          href={WHATSAPP_INVITE}
          {...ext}
          className="gn-cta-btn"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: '#F3B952', color: '#130D01',
            fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 16,
            padding: '14px 36px', borderRadius: 12,
            border: '2.5px solid #130D01', boxShadow: '6px 6px 0 0 #130D01',
            textDecoration: 'none',
            transition: 'transform 0.18s ease, box-shadow 0.15s ease',
          }}
        >
          <WaIcon color="#130D01" />
          Join the WhatsApp community
        </a>
        <p style={{ fontSize: 15, margin: '22px 0 0' }}>
          <Link to={NEXT_GAME_NIGHT_PATH} style={{ color: '#fff', textDecoration: 'underline' }}>See the next game night</Link>
        </p>
      </section>

      {/* ── Footer link ── */}
      <div style={{ textAlign: 'center', marginTop: 44 }}>
        <Link
          to="/game-night"
          style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14,
            color: '#F16147', textDecoration: 'underline', letterSpacing: '0.02em',
          }}
        >
          ← Back to all game nights
        </Link>
      </div>

    </main>

    <Footer />
  </div>
);

export default HighcampGameNight;
