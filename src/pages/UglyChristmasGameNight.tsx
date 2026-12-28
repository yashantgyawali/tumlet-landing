import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NEXT_GAME_NIGHT_PATH, WHATSAPP_INVITE, nextGameNight } from '../data/nextGameNight';

const BOARD_GAME_NEPAL_URL = 'https://boardgamenepal.com/';

// Brands that gave gifts for the Secret Santa, biggest gifts first. Add a `url`
// (website, LinkedIn or Instagram) as we collect them; brands without one show
// as plain text.
const giftPartners: { name: string; gift: string; url?: string }[] = [
  { name: 'Gymbahal', gift: 'two 3-month memberships' },
  { name: 'Bajra Boutique Hotel', gift: 'a night for two in Bhaktapur, with breakfast' },
  { name: 'The Last Resort', gift: 'a free bungee jump', url: 'https://www.thelastresort.com.np/' },
  { name: 'Aliza', gift: '12 candles, which we split into two gifts' },
  { name: 'Kilosharewaer', gift: 'two sets of their products' },
  { name: 'Decha', gift: 'a brooch' },
  { name: 'GripGrab', gift: 'a gel gun that looks exactly like an AK-47' },
  { name: '7 Iron', gift: 'five golf simulator vouchers worth Rs 2,500 each' },
  { name: 'Makkusé', gift: 'two Christmas gift sets', url: 'https://makkuse.store/' },
  { name: 'Dotel Dairy', gift: 'three gift baskets of sweets and namkeen' },
  { name: 'Cocomi', gift: 'jar cakes' },
  { name: 'Nachahine', gift: 'a free subscription to their next volume' },
  { name: 'Board Game Nepal', gift: 'Monopoly Friends Edition', url: BOARD_GAME_NEPAL_URL },
  { name: 'Mystery Room Nepal', gift: 'single-entry vouchers and one for a group of 6' },
];

const powerUps = [
  { name: 'Steal', body: 'Take any gift someone has already picked.' },
  { name: 'Immunity', body: 'Nobody can steal your gift.' },
  { name: 'Grinch', body: 'Swap the gifts of two other people. Not yours, so it is purely for chaos.' },
];

const christmasGames = [
  {
    num: '01',
    title: "Count up, don't collide",
    body: 'One player from each team stood up. Anyone could yell the next number, starting from 1, and sat down once they had yelled it. If two people yelled at the same time, both were out. Two winners.',
  },
  {
    num: '02',
    title: 'Grinch tic-tac-toe',
    body: 'Every time the beat dropped, you jumped to a new square. If you landed on the same square as the Grinch, you were out. We had a first, second and third.',
  },
  {
    num: '03',
    title: 'Selfie, stick, bottle',
    body: "Everyone got a glass Coke bottle, a small stick and their phone in selfie mode. You had to get the stick into the bottle without looking at the bottle, only at your screen. You have to trust the camera, and your hands really don't want to.",
  },
  {
    num: '04',
    title: 'The memory tree',
    body: 'My favorite. A few hours before the event we built a Christmas tree out of glasses in four colors: rows of 5, 4, 3, 2 and 1, with a two-piece trunk at the bottom. Teams looked at it for 20 seconds, then rebuilt it from scratch.',
  },
];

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

const UglyChristmasGameNight = () => (
  <div style={{
    background: '#ffffff',
    color: '#130D01',
    fontFamily: "'Baloo 2', system-ui, sans-serif",
    overflowX: 'hidden',
  }}>
    <style dangerouslySetInnerHTML={{ __html: `
      .gn-back:hover { color: #F16147 !important; }
      .gn-cta-btn:hover {
        transform: translate(-3px, -3px) !important;
        box-shadow: 9px 9px 0 0 #130D01 !important;
      }
    ` }} />

    <Navbar />

    <main style={{ maxWidth: 1020, margin: '0 auto', padding: '0 24px 96px' }}>

      {/* ── Back bar ── */}
      <div style={{ padding: '22px 0 0' }}>
        <Link
          to="/game-night/"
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
            { label: 'Soh Sanepa', filled: false },
            { label: 'Christmas special', filled: false },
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
          Ugly Sweaters, Stolen Gifts, and a Grinch Who Swapped Them All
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
              26 December 2026 · 5 min read
            </div>
          </div>
        </div>
      </header>

      {/* ── Cover ── */}
      <div style={{ margin: '36px 0 0' }}>
        <img
          src="/ugly-christmas-december-2026-thumb.webp"
          alt="Ugly Game Night at Soh Sanepa, Sanepa, Friday Dec 25"
          width={2000}
          height={1053}
          style={{
            width: '100%', height: 'auto', display: 'block',
            border: '3px solid #130D01', borderRadius: 16,
            boxShadow: '10px 10px 0 0 #F3B952',
          }}
        />
      </div>

      {/* ── Facts ── */}
      <div style={{ margin: '44px auto 0', maxWidth: 680 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '4px 24px',
          background: '#F3B952',
          border: '2px solid #130D01',
          borderRadius: 16,
          padding: '22px 28px',
          boxShadow: '6px 6px 0 0 #130D01',
        }}>
          {[
            { k: 'Date', v: 'Fri, 25 Dec 2026' },
            { k: 'Where', v: 'Soh Sanepa, Sanepa' },
            { k: 'With', v: 'Board Game Nepal, Game Nights with Shak' },
            { k: 'Entry', v: 'Rs. 1,000' },
            { k: 'Prize pool', v: 'Rs. 85,000+' },
            { k: 'Dress code', v: 'Ugly sweaters' },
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
          This one wasn't our monthly game night. We teamed up with{' '}
          <a href={BOARD_GAME_NEPAL_URL} {...ext} style={linkStyle}>Board Game Nepal</a> and Game Nights with Shak because we wanted to do something big for Christmas. Ujjwal from Board Game Nepal threw out "ugly sweater", we kept bouncing ideas off it, and it turned into Ugly Christmas Game Night at Soh Sanepa on Christmas Day.
        </p>

        <h2 style={h2Style}>Secret Santa, but you can steal</h2>
        <p style={p}>
          Every company in the world does Secret Santa. We make board games, so we added power ups.
        </p>
        <p style={p}>
          You didn't have to bring a gift. Everyone was going home with one from a prize pool worth more than Rs 85,000. The power ups decided which one. You earned them through the night by winning games and mingling, and they came in three kinds:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 16, margin: '28px 0 36px' }}>
          {powerUps.map((pu, i) => (
            <div key={pu.name} style={{
              background: '#FAF1E4', border: '3px solid #130D01', borderRadius: 14,
              padding: '18px 20px', boxShadow: '5px 5px 0 #130D01',
              transform: `rotate(${i % 2 ? 0.5 : -0.5}deg)`,
            }}>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 24, color: '#F16147', lineHeight: 1.1 }}>{pu.name}</div>
              <p style={{ margin: '8px 0 0', fontSize: 16, lineHeight: 1.5, color: '#2a241a' }}>{pu.body}</p>
            </div>
          ))}
        </div>

        <h2 style={h2Style}>5:30 to 7: a normal game night</h2>
        <p style={p}>
          We brought out every board game we own. One big group played Excalibur, another played Secret Hitler, and a third played{' '}
          <Link to="/tundikhel/" style={linkStyle}>Race to Tundikhel</Link>, which we loved seeing.
        </p>

        <h2 style={h2Style}>7 onwards: the Christmas games</h2>
        <p style={p}>
          At 7 we asked everyone to form teams of 6. We ended up with 8 teams, and a few had 7 people, which was fine. Then we ran four games we'd planned for the night.
        </p>
        <div style={{ display: 'grid', gap: 18, margin: '28px 0 36px' }}>
          {christmasGames.map(g => (
            <div key={g.num} style={{
              display: 'flex', gap: 18, alignItems: 'flex-start',
              border: '3px solid #130D01', borderRadius: 14, padding: '18px 22px',
              background: '#fff', boxShadow: '5px 5px 0 #F3B952',
            }}>
              <span style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 28, color: '#F16147', lineHeight: 1, flex: 'none' }}>{g.num}</span>
              <div>
                <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, fontSize: 21, margin: 0, color: '#130D01', lineHeight: 1.2 }}>{g.title}</h3>
                <p style={{ margin: '6px 0 0', fontSize: 16.5, lineHeight: 1.6 }}>{g.body}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 style={h2Style}>The twist</h2>
        <p style={p}>
          Before we counted the scores, we called up one person from each team and offered a deal: give up your team's score, and you get a personal power up that lets you look at every gift on the table and ask for your favorite.
        </p>
        <p style={p}>
          One player took it, and his team still won. Smart move. He asked for the Mystery Room Nepal voucher for a group of 6.
        </p>

        <h2 style={h2Style}>The ugly sweater contest</h2>
        <p style={p}>
          Right before Secret Santa, we judged the sweaters. Abib Shah came in a full sweater covered in lights, with a switch on the sleeve so she could turn them on and off. She won, and she got some power ups for it.
        </p>

        <h2 style={h2Style}>The finale</h2>
        <p style={p}>
          Then came Secret Santa, with every power up in play. The Monopoly Friends Edition from Board Game Nepal got stolen from one person to the next so many times it became a running joke. Our own Race to Tundikhel didn't get stolen once. We're choosing to believe whoever got it was holding on tight.
        </p>

        <h2 style={h2Style}>The brands behind the gift pile</h2>
        <p style={p}>
          Every person walked away with gifts worth far more than their Rs 1,000 ticket, and that's down to these brands:
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'grid', gap: 10 }}>
          {giftPartners.map(({ name, gift, url }) => (
            <li key={name} style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: '50%', background: '#F3B952', border: '2px solid #130D01', flex: 'none', transform: 'translateY(-2px)' }} />
              <span>
                {url
                  ? <a href={url} {...ext} style={{ ...linkStyle, fontWeight: 700 }}>{name}</a>
                  : <strong style={{ fontWeight: 700, color: '#130D01' }}>{name}</strong>}
                {' '}gave {gift}.
              </span>
            </li>
          ))}
        </ul>
        <p style={p}>
          We added one of Nachahine's board games to the pile too, and a copy of Race to Tundikhel from us.
        </p>

        <h2 style={h2Style}>Thank you</h2>
        <p style={p}>
          Shakil from Game Nights with Shak and Ujjwal from{' '}
          <a href={BOARD_GAME_NEPAL_URL} {...ext} style={linkStyle}>Board Game Nepal</a> organized this with us and helped with just about everything. Soh Sanepa gave us a really good space. And thank you to every volunteer who helped make the night run.
        </p>
        <p style={p}>
          And to everyone who came: Rs 1,000 isn't cheap, and you trusted us with it anyway. It covered hot chocolate, sweet treats and a guaranteed gift, and we planned the rest of the night to make it worth it. Thank you for showing up.
        </p>
        <p style={p}>
          Merry Christmas from Sarina and me. See you very soon.
        </p>
      </div>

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
          to="/game-night/"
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

export default UglyChristmasGameNight;
