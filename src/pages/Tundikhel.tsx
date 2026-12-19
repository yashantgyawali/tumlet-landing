import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// ── LAUNCH CAMPAIGN: update these by hand ──
// Copies sold so far. Every copy sold = one lap of Tundikhel we run.
const SALES_COUNT = 20;
// Lap count closes (the game stays on sale after this): Saturday 19 Dec 2026, 11:59:59 PM Nepal time (UTC+5:45).
const LAST_ORDER = new Date('2026-12-19T23:59:59+05:45').getTime();

const PRICE = 'Rs. 1,980';
const DM_URL = 'https://ig.me/m/tumlet.boardgames';

const GREEN = '#1F5F3A';
const INK = '#130D01';

function timeLeft(now: number) {
  const ms = Math.max(0, LAST_ORDER - now);
  const s = Math.floor(ms / 1000);
  return {
    done: ms === 0,
    parts: [
      { v: Math.floor(s / 86400), l: 'days' },
      { v: Math.floor((s % 86400) / 3600), l: 'hrs' },
      { v: Math.floor((s % 3600) / 60), l: 'min' },
      { v: s % 60, l: 'sec' },
    ],
  };
}

// Renders dashes on the server (the page is pre-rendered), then ticks in the browser.
function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = now === null ? null : timeLeft(now);
  if (t?.done) {
    return <div className="font-extrabold text-3xl" style={{ color: INK }}>Time is up. Now we run!</div>;
  }
  const parts = t?.parts ?? ['days', 'hrs', 'min', 'sec'].map(l => ({ v: null as number | null, l }));
  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {parts.map(({ v, l }) => (
        <div key={l} className="rounded-xl px-3 sm:px-4 py-3 min-w-[64px] sm:min-w-[80px]" style={{ background: '#fff', border: `2px solid ${INK}` }}>
          <div className="font-extrabold text-3xl sm:text-4xl leading-none tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", color: INK }}>
            {v === null ? '--' : String(v).padStart(2, '0')}
          </div>
          <div className="text-xs font-semibold uppercase tracking-wider mt-1.5" style={{ color: '#6B6B6B' }}>{l}</div>
        </div>
      ))}
    </div>
  );
}

const DmButton = ({ dark = false }: { dark?: boolean }) => (
  <a
    href={DM_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-3 text-white font-semibold text-lg px-10 py-4 rounded-xl cursor-pointer transition-all duration-200 whitespace-nowrap"
    style={{
      fontFamily: "'Baloo 2', sans-serif",
      background: dark ? INK : '#2D7A4F',
      boxShadow: `8px 8px 0px ${dark ? '#F16147' : '#F3B952'}`,
      transform: 'rotate(-0.88deg)',
    }}
    onMouseEnter={e => (e.currentTarget.style.transform = 'rotate(-0.88deg) translate(-4px,-4px)')}
    onMouseLeave={e => (e.currentTarget.style.transform = 'rotate(-0.88deg)')}
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="white"/></svg>
    DM us to buy
  </a>
);

const Tundikhel = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#ffffff', color: INK, fontFamily: "'Baloo 2', system-ui, sans-serif" }}>
      <Navbar />

      <main className="flex-1">

        {/* ── LAUNCH CHALLENGE ── */}
        <section className="max-w-[860px] mx-auto px-6 pt-8 md:pt-14 mb-16">
          <div
            className="text-center px-6 sm:px-10 py-12 rounded-[20px]"
            style={{ background: '#F3B952', border: `3px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}` }}
          >
            <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '0.16em' }}>
              Our launch run
            </div>
            <h2 className="font-extrabold leading-tight mb-3" style={{ fontSize: 'clamp(26px, 4vw, 40px)', letterSpacing: '-0.01em' }}>
              You buy one game. We run one lap of Tundikhel.
            </h2>
            <p className="text-lg mb-8">The more you buy, the more we suffer. We stop adding laps on Saturday.</p>

            <div className="mb-10">
              <div className="font-black leading-none tabular-nums" style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(80px, 16vw, 144px)' }}>
                {SALES_COUNT}
              </div>
              <div className="text-lg font-bold uppercase tracking-wider" style={{ letterSpacing: '0.08em' }}>
                {SALES_COUNT === 1 ? 'game sold, so 1 lap to run' : `games sold, so ${SALES_COUNT} laps to run`}
              </div>
            </div>

            <div className="text-sm font-bold uppercase tracking-widest mb-3" style={{ letterSpacing: '0.12em' }}>
              Time left to add laps
            </div>
            <Countdown />
            <p className="text-sm mt-3 mb-9" style={{ color: '#3a3225' }}>Laps stop counting on Saturday, 19 December, 11:59 PM, Nepal time</p>

            <DmButton dark />
          </div>
        </section>

        {/* ── HERO ── */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 mb-24">
          <div className="relative rounded-[20px] overflow-hidden border-4" style={{ background: '#EDF5DD', borderColor: GREEN }}>
            <div style={{ background: '#BDE0B8' }}>
              <img
                src="/tundikhel/hero-art.webp"
                srcSet="/tundikhel/hero-art-1200.webp 1200w, /tundikhel/hero-art.webp 2000w"
                sizes="(min-width: 1280px) 1184px, 100vw"
                width={2000}
                height={1469}
                alt="Race to Tundikhel: micro-driver racing through Kathmandu, with Dharahara tower in the background, electric microbuses dodging cones and potholes"
                className="w-full h-auto block"
                {...{ fetchpriority: "high" }}
              />
            </div>

            <div className="px-8 md:px-16 pt-10 pb-14 text-center">
              <h1
                className="font-extrabold mb-4 leading-tight"
                style={{ color: GREEN, fontSize: 'clamp(32px, 5vw, 60px)', letterSpacing: '-0.01em' }}
              >
                Race to Tundikhel
              </h1>

              <div className="font-extrabold leading-none mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: INK, fontSize: 'clamp(44px, 7vw, 72px)' }}>
                {PRICE}
              </div>
              <p className="text-lg mb-9" style={{ color: '#2a3a2a' }}>
                To buy one, send us a DM on Instagram.
              </p>

              <div className="flex justify-center items-center gap-8 flex-wrap">
                <DmButton />
                <Link to="/tundikhel-how" className="underline font-medium text-base" style={{ color: GREEN }}>
                  How to play →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t-2" style={{ background: '#FAF1E4', borderColor: GREEN }}>
              {[
                { num: '2-6', lbl: 'drivers' },
                { num: '16m', lbl: 'a round' },
                { num: '8+', lbl: 'ages' },
              ].map(({ num, lbl }, i) => (
                <div key={lbl} className="py-5 text-center" style={{ borderRight: i < 2 ? `2px solid ${GREEN}` : undefined }}>
                  <div className="font-extrabold text-3xl leading-none" style={{ fontFamily: "'Outfit', sans-serif", color: GREEN }}>{num}</div>
                  <div className="text-sm font-semibold uppercase tracking-wider mt-1.5" style={{ color: '#6B6B6B', letterSpacing: '0.04em' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Tundikhel;
