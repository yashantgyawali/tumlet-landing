import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { nextGameNight as ev } from '../data/nextGameNight';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const h2Style: React.CSSProperties = {
  fontFamily: "'Baloo 2', sans-serif",
  fontWeight: 800,
  fontSize: 'clamp(25px, 3.4vw, 33px)',
  margin: '52px 0 16px',
  color: '#130D01',
  letterSpacing: '-0.015em',
};

const linkStyle: React.CSSProperties = { color: '#F16147', textDecoration: 'underline' };

const partnerPill: React.CSSProperties = {
  display: 'inline-block',
  fontFamily: "'Baloo 2', sans-serif", fontWeight: 600, fontSize: 15,
  color: '#130D01', background: '#F3B952',
  border: '2px solid #130D01', borderRadius: 999,
  padding: '6px 18px', textDecoration: 'none', whiteSpace: 'nowrap',
  transition: 'background .15s ease',
};

const bring = [
  { title: 'Your warmest pajamas', desc: "It's a pajama night. Come cozy." },
  { title: 'Blankets', desc: 'Bring your whole sirak if you want (and can).' },
  { title: 'Layers', desc: 'It gets chilly up on the roof once the sun goes down. Dress warm.' },
];

const CtaLink = ({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) => (
  <a
    href={href}
    {...ext}
    className="ngn-cta"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: "'Baloo 2', sans-serif",
      fontWeight: 700,
      fontSize: 17,
      color: dark ? '#130D01' : '#fff',
      background: dark ? '#F3B952' : '#F16147',
      border: '3px solid #130D01',
      borderRadius: 12,
      padding: '12px 28px',
      textDecoration: 'none',
      boxShadow: '6px 6px 0 0 #130D01',
      transition: 'transform .15s ease, box-shadow .15s ease',
    }}
  >
    {children}
  </a>
);

const NextGameNight = () => {
  const facts = [
    { k: 'When', v: `${ev.dateLabel}, ${ev.timeLabel}` },
    { k: 'Where', v: `${ev.venue} (${ev.venueNote})` },
    { k: 'Entry', v: `${ev.fee}. ${ev.feeNote}!` },
    { k: 'Gifts', v: `A gift voucher for everyone, and gifts to win from ${ev.giftPartners.length} partner brands` },
    { k: 'Register', v: 'DM us on Instagram, one per person' },
  ];

  return (
    <div style={{ background: '#ffffff', color: '#130D01', fontFamily: "'Baloo 2', system-ui, sans-serif", overflowX: 'hidden' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .gn-back:hover { color: #F16147 !important; }
        .ngn-partner:hover { background: #FBE0D5 !important; }
        .ngn-cta:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 0 #130D01 !important; }
        @keyframes ngn-flicker {
          0%, 100% { opacity: .85; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ngn-glow { animation: ngn-flicker 3.2s ease-in-out infinite; }
        }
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

        {/* ── Hero ── */}
        <header style={{
          position: 'relative',
          margin: '28px 0 0',
          background: 'linear-gradient(180deg, #2b1d3a 0%, #4a2a2e 55%, #7a3a22 100%)',
          border: '4px solid #130D01',
          borderRadius: 20,
          boxShadow: '12px 12px 0 0 #F3B952',
          overflow: 'hidden',
          padding: 'clamp(40px, 7vw, 72px) clamp(24px, 6vw, 64px)',
          color: '#fff',
          textAlign: 'center',
        }}>
          <div className="ngn-glow" aria-hidden="true" style={{
            position: 'absolute', left: '50%', bottom: -160, width: 520, height: 320, marginLeft: -260,
            background: 'radial-gradient(ellipse at center, rgba(243,185,82,.55) 0%, rgba(241,97,71,.25) 45%, transparent 72%)',
            pointerEvents: 'none',
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 12% 18%, rgba(255,255,255,.7) 1px, transparent 1.5px), radial-gradient(circle at 78% 12%, rgba(255,255,255,.6) 1px, transparent 1.5px), radial-gradient(circle at 42% 8%, rgba(255,255,255,.5) 1px, transparent 1.5px), radial-gradient(circle at 90% 34%, rgba(255,255,255,.5) 1px, transparent 1.5px), radial-gradient(circle at 25% 40%, rgba(255,255,255,.4) 1px, transparent 1.5px)',
          }} />

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 22 }}>
              {[ 'Next game night', ev.month ].map((label, i) => (
                <span key={label} style={{
                  fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 11.5,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  padding: '5px 14px', borderRadius: 999,
                  border: '2px solid #F3B952',
                  background: i === 0 ? '#F3B952' : 'transparent',
                  color: i === 0 ? '#130D01' : '#F3B952',
                  whiteSpace: 'nowrap',
                }}>{label}</span>
              ))}
            </div>

            <h1 style={{
              fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
              fontSize: 'clamp(34px, 6vw, 64px)', lineHeight: 1.04, letterSpacing: '-0.02em',
              margin: '0 auto 16px', maxWidth: 760, color: '#fff',
            }}>
              {ev.title}
            </h1>
            <p style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', color: '#F6DCC4', maxWidth: 620, margin: '0 auto 30px' }}>
              {ev.tagline}
            </p>

            <div style={{ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap' }}>
              <CtaLink href={ev.registerUrl} dark>DM us to register →</CtaLink>
              <CtaLink href={ev.mapsUrl}>Open in Google Maps</CtaLink>
            </div>
          </div>
        </header>

        {/* ── Poster + facts ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 44,
          alignItems: 'center',
          margin: '56px auto 0',
          maxWidth: 880,
        }}>
        <a href={ev.instagramPostUrl} {...ext} style={{ display: 'block', maxWidth: 400, width: '100%', justifySelf: 'center' }}>
          <picture>
            <source srcSet={ev.posterWebp} type="image/webp" />
            <img
              src={ev.posterJpg}
              alt="Cozy Game Night poster: rooftop game night with live BBQ and a bonfire at High Camp, Jhamsikhel, Wednesday Dec 2, 5:30 to 8:30 PM. Entry Rs. 250, includes gift vouchers for all."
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
        </a>

        {/* ── Facts box ── */}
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
          {facts.map(item => (
            <div key={item.k} style={{ display: 'flex', gap: 10, alignItems: 'baseline', padding: '7px 0' }}>
              <span style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, minWidth: 72, opacity: 0.6,
                fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', flex: 'none',
              }}>{item.k}</span>
              <span style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 16 }}>{item.v}</span>
            </div>
          ))}
        </div>
        </div>

        {/* ── Body ── */}
        <div style={{ maxWidth: 680, margin: '52px auto 0', fontSize: 18, lineHeight: 1.72, color: '#2a241a' }}>
          <p style={{ marginBottom: 20 }}>
            It's almost December, and almost time for our favorite night of the month. This time we're going up on a rooftop with live BBQ and a bonfire, for a cozy game night by the fire.
          </p>
          <p style={{ marginBottom: 20 }}>
            Come a bit early if you love sunsets. We start at 5:30 PM, right as the sky does its thing.
          </p>

          <h2 style={h2Style}>Where to find us</h2>
          <p style={{ marginBottom: 20 }}>
            <strong>{ev.venue}</strong>{' '}
            (<a href={ev.venueInstagram} {...ext} style={linkStyle}>@highcampaboveandbeyond</a>), on the {ev.venueNote}.{' '}
            <a href={ev.mapsUrl} {...ext} style={linkStyle}>Here's the map pin</a>.
          </p>

          <h2 style={h2Style}>What to bring</h2>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', margin: '0 0 20px' }}>
            {bring.map((item, i) => (
              <div key={item.title} style={{
                background: '#FAF1E4', border: '3px solid #130D01', borderRadius: 14,
                padding: '18px 20px', boxShadow: '5px 5px 0 #130D01',
                transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)`,
              }}>
                <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 19, margin: '0 0 4px', lineHeight: 1.2 }}>{item.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.5, margin: 0, color: '#3a3225' }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 style={h2Style}>How to register</h2>
          <p style={{ marginBottom: 20 }}>
            <a href={ev.registerUrl} {...ext} style={linkStyle}>DM us on Instagram</a> to register. One registration per person.
          </p>
          <p style={{ marginBottom: 20 }}>
            Entry is <strong>{ev.fee}</strong>, and the first 15 people to register get in for free.
          </p>
          <p style={{ marginBottom: 20 }}>
            Seats are very limited, so don't wait too long.
          </p>

          <h2 style={h2Style}>Our gift partners</h2>
          <p style={{ marginBottom: 20 }}>
            Everyone who comes gets a gift voucher, and you'll be winning gifts all night while you play. Huge thanks to the brands making that happen. Go check them out:
          </p>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 10, listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
            {ev.giftPartners.map(({ handle, website }) => (
              <li key={handle} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 6 }}>
                <a
                  href={`https://www.instagram.com/${handle}/`}
                  target="_blank"
                  rel="noopener"
                  className="ngn-partner"
                  style={partnerPill}
                >@{handle}</a>
                {website && (
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener"
                    className="ngn-partner"
                    style={{ ...partnerPill, background: '#fff' }}
                  >{new URL(website).hostname.replace(/^www\./, '')} ↗</a>
                )}
              </li>
            ))}
          </ul>

          <h2 style={h2Style}>About the fee</h2>
          <p style={{ marginBottom: 20 }}>
            We thought long and hard about this one and decided to make game night paid, with a nominal charge. The fee helps us look after our games and bring new ones to the table.
          </p>
          <p style={{
            marginBottom: 20, background: '#FBE0D5', borderLeft: '6px solid #F16147',
            padding: '14px 20px', borderRadius: '0 12px 12px 0', color: '#130D01',
          }}>
            If the fee is the only thing stopping you from joining us, please{' '}
            <a href={ev.registerUrl} {...ext} style={linkStyle}>DM us</a>. We'll sort it out.
          </p>

          <p style={{ marginTop: 36, fontWeight: 700, fontSize: 20, color: '#130D01' }}>
            See you on the roof, by the warm fire.
          </p>
        </div>

        {/* ── CTA ── */}
        <section style={{
          background: '#F16147', border: '3px solid #130D01', borderRadius: 20,
          padding: '44px 36px', textAlign: 'center', boxShadow: '10px 10px 0 0 #F3B952',
          margin: '72px 0 0', color: '#fff',
        }}>
          <h2 style={{
            fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.1, margin: '0 0 10px', color: '#fff',
          }}>
            Save your spot by the fire.
          </h2>
          <p style={{ fontSize: 18, margin: '0 auto 26px', maxWidth: 520 }}>
            {ev.shortLabel} · {ev.venue}. The first 15 to register get in free.
          </p>
          <CtaLink href={ev.registerUrl} dark>DM us to register →</CtaLink>
          <p style={{ fontSize: 15, margin: '22px 0 0' }}>
            <a href={ev.instagramPostUrl} {...ext} style={{ color: '#fff', textDecoration: 'underline' }}>See the Instagram post</a>
          </p>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default NextGameNight;
