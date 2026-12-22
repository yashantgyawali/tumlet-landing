import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { nextGameNight as ev, WHATSAPP_INVITE } from '../data/nextGameNight';

const WaIcon = ({ color = '#130D01' }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flex: 'none' }}>
    <path fill={color} d="M16.01 4C9.4 4 4.03 9.36 4.03 15.96c0 2.11.55 4.16 1.6 5.98L4 28l6.23-1.63a11.96 11.96 0 0 0 5.78 1.47h.01c6.6 0 11.97-5.36 11.97-11.96 0-3.2-1.25-6.2-3.5-8.46A11.9 11.9 0 0 0 16.01 4Zm5.46 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const NextGameNight = () => (
  <div style={{ background: '#ffffff', color: '#130D01', fontFamily: "'Baloo 2', system-ui, sans-serif", overflowX: 'hidden' }}>
    <style dangerouslySetInnerHTML={{ __html: `
      .gn-back:hover { color: #F16147 !important; }
      .ngn-cta:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 0 #130D01 !important; }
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

      {/* ── Save the date ── */}
      <header style={{
        margin: '28px 0 0',
        background: '#FAF1E4',
        border: '4px solid #130D01',
        borderRadius: 20,
        boxShadow: '12px 12px 0 0 #F3B952',
        padding: 'clamp(48px, 8vw, 88px) clamp(24px, 6vw, 64px)',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 22 }}>
          {['Next game night', ev.month].map((label, i) => (
            <span key={label} style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 11.5,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '5px 14px', borderRadius: 999,
              border: '2px solid #130D01',
              background: i === 0 ? '#F3B952' : 'transparent',
              color: '#130D01',
              whiteSpace: 'nowrap',
            }}>{label}</span>
          ))}
        </div>

        <h1 style={{
          fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
          fontSize: 'clamp(36px, 6.4vw, 68px)', lineHeight: 1.04, letterSpacing: '-0.02em',
          margin: '0 auto 16px', maxWidth: 760, color: '#130D01',
        }}>
          {ev.title}
        </h1>
        <p style={{ fontSize: 'clamp(18px, 2.2vw, 22px)', color: '#3a3225', maxWidth: 560, margin: '0 auto 32px' }}>
          {ev.tagline}
        </p>

        <a
          href={WHATSAPP_INVITE}
          target="_blank"
          rel="noopener noreferrer"
          className="ngn-cta"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            fontFamily: "'Baloo 2', sans-serif", fontWeight: 700, fontSize: 17,
            color: '#130D01', background: '#F3B952',
            border: '3px solid #130D01', borderRadius: 12,
            padding: '12px 28px', textDecoration: 'none',
            boxShadow: '6px 6px 0 0 #130D01',
            transition: 'transform .15s ease, box-shadow .15s ease',
          }}
        >
          <WaIcon />
          Join the WhatsApp community
        </a>
      </header>

      <p style={{ textAlign: 'center', fontSize: 17, color: '#3a3225', margin: '48px auto 0', maxWidth: 560 }}>
        Missed December?{' '}
        <Link to="/game-night/highcamp-december-2026/" style={{ color: '#F16147', textDecoration: 'underline' }}>
          Read how 70 of us played in pajamas on a freezing rooftop
        </Link>.
      </p>

    </main>

    <Footer />
  </div>
);

export default NextGameNight;
