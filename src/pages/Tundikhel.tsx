import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { DESCRIPTION, PRICE_TEXT } from '../data/tundikhel';

const DM_URL = 'https://ig.me/m/tumlet.boardgames';

const GREEN = '#1F5F3A';
const INK = '#130D01';

const ROW = 'px-6 md:px-12 lg:px-24 mb-24 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center';
const H2 = 'font-extrabold leading-tight mb-4 text-3xl md:text-4xl xl:text-5xl text-[#1F5F3A]';
const THUMB = 'group relative block overflow-hidden rounded-3xl';
const THUMB_IMG = 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]';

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
      transform: 'none',
    }}
    onMouseEnter={e => (e.currentTarget.style.transform = 'translate(-4px,-4px)')}
    onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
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
        <section className="px-6 md:px-12 lg:px-24 pt-4 md:pt-8 mb-24">
          <div className="rounded-3xl overflow-hidden" style={{ background: '#EDF5DD' }}>
            <div className="grid xl:grid-cols-[58fr_42fr] xl:min-h-[max(530px,33vw)]">
              <div className="relative" style={{ background: '#BDE0B8' }}>
                <img
                  src="/tundikhel/hero-art.webp"
                  srcSet="/tundikhel/hero-art-1200.webp 1200w, /tundikhel/hero-art.webp 2000w"
                  sizes="(min-width: 1280px) 58vw, 100vw"
                  width={2000}
                  height={1469}
                  alt="Race to Tundikhel: micro-driver racing through Kathmandu, with Dharahara tower in the background, electric microbuses dodging cones and potholes"
                  className="w-full h-auto block md:aspect-[15/8] object-cover object-[50%_12%] xl:absolute xl:inset-0 xl:h-full xl:aspect-auto xl:object-[9%_20%]"
                  {...{ fetchpriority: "high" }}
                />
              </div>

              <div className="self-center px-6 md:px-10 xl:px-8 py-10 xl:py-6">
                <h1
                  className="font-extrabold mb-4 leading-none"
                  style={{ color: GREEN, fontSize: 'clamp(38px, 3.8vw, 68px)', letterSpacing: '-0.01em' }}
                >
                  Race to Tundikhel
                </h1>
                <div className="text-lg xl:text-base 2xl:text-lg mb-5 leading-relaxed space-y-4" style={{ color: '#2a3a2a' }}>
                  {DESCRIPTION.map(text => <p key={text}>{text}</p>)}
                </div>

                <div className="font-extrabold leading-none mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: INK, fontSize: 'clamp(38px, 3.6vw, 56px)' }}>
                  {PRICE_TEXT}
                </div>
                <p className="text-lg mb-7" style={{ color: '#2a3a2a' }}>
                  To buy one, send us a DM on Instagram.
                </p>

                <DmButton />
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

        {/* ── HOW TO PLAY ── */}
        <section className={ROW}>
          <Link to="/tundikhel-how/" className={`${THUMB} aspect-video`}>
            <img
              src="https://i.ytimg.com/vi/Iq1bMlNuQQc/maxresdefault.jpg"
              alt="How to play Race to Tundikhel video"
              width={1280}
              height={720}
              loading="lazy"
              className={THUMB_IMG}
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-20 h-20 rounded-full bg-[#F16147]">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" className="ml-1"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </Link>
          <div>
            <h2 className={H2}>How to play</h2>
            <p className="text-lg leading-relaxed mb-7">
              The first player to race all the way around Tundikhel and cross the finish wins. There are no dice, so it comes down to timing, bluff, and battery.
            </p>
            <Link to="/tundikhel-how/" className="cta-button color-red font-medium !px-8 !w-fit">
              See how to play
            </Link>
          </div>
        </section>

        {/* ── DESIGN STORY ── */}
        <section className="px-6 md:px-12 lg:px-24 mb-24">
          {/* Title, summary and read time come from src/blogs/how-i-built-race-to-tundikhel/index.mdx. */}
          <Link to="/blog/how-i-built-race-to-tundikhel/" className="group grid lg:grid-cols-2 lg:items-center rounded-3xl overflow-hidden bg-[#FAF1E4] text-[#130D01]">
            <div className="overflow-hidden aspect-video lg:order-2">
              <img src="/blogs/how-i-built-race-to-tundikhel/early-prototype.webp" alt="First hand-drawn Race to Tundikhel board in a sketchbook, with a numbered loop and paper cards" width={1400} height={788} loading="lazy" className={THUMB_IMG} />
            </div>
            <div className="p-7 md:p-10">
              <h2 className={H2}>Design story of Race to Tundikhel</h2>
              <p className="text-lg leading-relaxed mb-5">
                How a racing-game itch, a clip from Beast Games, and a Dixit voting dial turned into Race to Tundikhel, Tumlet's second game.
              </p>
              <span className="font-medium underline underline-offset-4">Read the story</span>
              <span className="ml-4 opacity-70">6 min read</span>
            </div>
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Tundikhel;
