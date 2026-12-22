import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PRICE = 'Rs. 1,980';
const DM_URL = 'https://ig.me/m/tumlet.boardgames';

const GREEN = '#1F5F3A';
const INK = '#130D01';

const DmButton = () => (
  <a
    href={DM_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-3 text-white font-semibold text-lg px-10 py-4 rounded-xl cursor-pointer transition-all duration-200 whitespace-nowrap"
    style={{
      fontFamily: "'Baloo 2', sans-serif",
      background: '#2D7A4F',
      boxShadow: '8px 8px 0px #F3B952',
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

        {/* ── HERO ── */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-8 md:pt-14 mb-24">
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
              <p className="text-lg max-w-[620px] mx-auto mb-6 leading-relaxed" style={{ color: '#2a3a2a' }}>
                A bus race through the streets of Kathmandu. There are no dice and no luck, only you, your battery, and the worst traffic in the world.
              </p>

              <div className="font-extrabold leading-none mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: INK, fontSize: 'clamp(44px, 7vw, 72px)' }}>
                {PRICE}
              </div>
              <p className="text-lg mb-9" style={{ color: '#2a3a2a' }}>
                To buy one, send us a DM on Instagram.
              </p>

              <div className="flex justify-center items-center gap-8 flex-wrap">
                <DmButton />
                <Link to="/tundikhel-how/" className="underline font-medium text-base" style={{ color: GREEN }}>
                  How to play →
                </Link>
                <Link to="/blog/how-i-built-race-to-tundikhel/" className="underline font-medium text-base" style={{ color: GREEN }}>
                  Read the story →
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
