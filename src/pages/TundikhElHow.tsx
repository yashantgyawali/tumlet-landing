import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ChargerDialSetup from '../components/tundikhel/ChargerDialSetup';
import { ChargerArt, SocketTop, StarArt, CHARGER_PIVOT, STAR_PIVOT } from '../components/tundikhel/chargerDialArt';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const YOUTUBE_ID = 'Iq1bMlNuQQc';

const STEPS = [
  {
    num: '01',
    title: 'First',
    body: 'All drivers secretly choose a number for how far they want to move on the board.',
  },
  {
    num: '02',
    title: 'Then',
    body: 'On the count of three, everyone reveals their number at the same time. NO CHEATING!!',
  },
  {
    num: '03',
    title: 'Finally',
    body: 'If two or more drivers pick the same number, they\'re stuck. Only unique numbers move forward. For example, if yellow picked 2 and everyone else picked the same number, only yellow would move 2 steps ahead. The others are stuck because their numbers clashed.',
  },
  {
    num: '04',
    title: 'Complete one loop to win',
    body: 'The first player to race all the way around Tundikhel and cross the finish wins. There are no dice, so it comes down to timing, bluff, and battery.',
  },
];

const TundikhElHow = () => {
  const [playing, setPlaying] = useState(false);
  const [dialOpen, setDialOpen] = useState(false);
  // Play button flow: ask about the Charger dial first, then show the video.
  const [askOpen, setAskOpen] = useState(false);
  const [dialBeforeVideo, setDialBeforeVideo] = useState(false);

  const openDialFromNav = () => {
    setDialBeforeVideo(false);
    setDialOpen(true);
  };

  const showDialThenVideo = () => {
    setAskOpen(false);
    setDialBeforeVideo(true);
    setDialOpen(true);
  };

  const playVideo = () => {
    setAskOpen(false);
    setPlaying(true);
  };

  // Closing the walkthrough any way (Done, X, Esc) moves on to the video
  // when it was opened from the play button.
  const onDialOpenChange = (open: boolean) => {
    setDialOpen(open);
    if (!open && dialBeforeVideo) {
      setDialBeforeVideo(false);
      setPlaying(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#ffffff', color: '#130D01', fontFamily: "'Baloo 2', system-ui, sans-serif" }}>

      {/* ── NAV ── */}
      <nav className="flex flex-row justify-between items-center px-6 md:px-12 lg:px-24 py-5 border-b" style={{ borderColor: '#E5E5E5' }}>
        <Link to="/">
          <img className="w-[120px] md:w-[160px]" src="/tumlet-logo.png" alt="Tumlet Logo" />
        </Link>
        <button
          onClick={openDialFromNav}
          className="font-semibold text-sm px-4 sm:px-5 py-2.5 rounded-xl border-2 whitespace-nowrap transition-all duration-150"
          style={{ fontFamily: "'Outfit', sans-serif", borderColor: '#1F5F3A', color: '#1F5F3A', background: 'transparent' }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = '#1F5F3A';
            (e.currentTarget as HTMLElement).style.color = '#ffffff';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.color = '#1F5F3A';
          }}
        >
          <span className="sm:hidden">Charger dial setup</span>
          <span className="hidden sm:inline">How to set up the Charger dial</span>
        </button>
      </nav>

      <main className="flex-1 px-6 md:px-12 lg:px-24 py-10">

        {/* ── HEADING ── */}
        <div className="max-w-3xl mx-auto mb-8 text-center">
          <h1
            className="font-extrabold leading-tight mb-3"
            style={{ fontFamily: "'Baloo 2', sans-serif", color: '#1F5F3A', fontSize: 'clamp(26px, 5vw, 48px)', letterSpacing: '-0.01em' }}
          >
            How to Play Race to Tundikhel
          </h1>
        </div>

        <Dialog open={dialOpen} onOpenChange={onDialOpenChange}>
          <DialogContent className="w-[95vw] max-w-[95vw] md:w-[min(1040px,95vw)] md:max-w-[1040px] max-h-[96vh] overflow-y-auto p-4 sm:p-6 rounded-2xl">
            <DialogTitle className="sr-only">How to set up the Charger dial</DialogTitle>
            <ChargerDialSetup
              onDone={() => onDialOpenChange(false)}
              doneLabel={dialBeforeVideo ? 'Done, play the video' : 'Done'}
            />
          </DialogContent>
        </Dialog>

        {/* ── "Is your Charger dial ready?" before the video ── */}
        <Dialog open={askOpen} onOpenChange={setAskOpen}>
          <DialogContent
            className="w-[92vw] max-w-[440px] p-6 sm:p-8 rounded-2xl text-center"
            style={{ border: '3px solid #1F5F3A', boxShadow: '8px 8px 0 #F3B952' }}
          >
            <svg viewBox="-10 -10 645 914" className="mx-auto w-[120px] h-auto" aria-hidden="true">
              <g transform={`translate(${CHARGER_PIVOT.x} ${CHARGER_PIVOT.y}) scale(0.92) translate(${-STAR_PIVOT.x} ${-STAR_PIVOT.y})`}>
                <StarArt />
              </g>
              <ChargerArt />
              <g transform={`translate(${CHARGER_PIVOT.x} ${CHARGER_PIVOT.y})`}>
                <SocketTop />
              </g>
            </svg>
            <DialogTitle
              className="font-extrabold leading-tight mt-2"
              style={{ fontFamily: "'Baloo 2', sans-serif", color: '#1F5F3A', fontSize: 28 }}
            >
              Wait! Is your Charger dial ready?
            </DialogTitle>
            <p className="mt-2 mb-6" style={{ fontFamily: "'Outfit', sans-serif", color: '#3a3225', fontSize: 16, lineHeight: 1.5 }}>
              You'll need it from the very first turn. It takes 15 seconds to learn how to snap it together.
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={showDialThenVideo}
                className="font-semibold px-5 py-3 rounded-xl text-white"
                style={{ fontFamily: "'Outfit', sans-serif", background: '#1F5F3A', boxShadow: '4px 4px 0 #F3B952' }}
              >
                Show me how first
              </button>
              <button
                type="button"
                onClick={playVideo}
                className="font-semibold px-5 py-3 rounded-xl border-2"
                style={{ fontFamily: "'Outfit', sans-serif", borderColor: '#1F5F3A', color: '#1F5F3A' }}
              >
                It's ready, play the video
              </button>
            </div>
          </DialogContent>
        </Dialog>

        {/* ── VIDEO ── */}
        <div className="max-w-4xl mx-auto mb-16">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '3px solid #1F5F3A', boxShadow: '8px 8px 0 #F3B952', aspectRatio: '16/9' }}
          >
            {playing ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
                title="How to play Race to Tundikhel: instruction video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setAskOpen(true)}
                className="relative w-full h-full block group"
                aria-label="Play the how to play Race to Tundikhel video"
              >
                <img
                  src={`https://i.ytimg.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`}
                  alt="How to play Race to Tundikhel video thumbnail"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="flex items-center justify-center rounded-full transition-transform group-hover:scale-110"
                    style={{ width: 84, height: 84, background: '#1F5F3A', boxShadow: '4px 4px 0 #F3B952' }}
                  >
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" aria-hidden="true" style={{ marginLeft: 4 }}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* ── HOW TO PLAY ── */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="mb-8 text-center">
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#2D7A4F', letterSpacing: '0.18em' }}
            >
              Quick rules
            </span>
            <h2
              className="font-extrabold leading-tight"
              style={{ fontFamily: "'Baloo 2', sans-serif", color: '#1F5F3A', fontSize: 'clamp(24px, 4vw, 40px)', letterSpacing: '-0.01em' }}
            >
              How the game works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STEPS.map(({ num, title, body }) => (
              <div
                key={num}
                className="rounded-2xl p-7 flex gap-5"
                style={{ background: '#FAF1E4', border: '2.5px solid #1F5F3A' }}
              >
                <div
                  className="flex-shrink-0 font-black leading-none"
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: 48, color: '#C8E2B4', lineHeight: 1 }}
                >
                  {num}
                </div>
                <div>
                  <h3
                    className="font-bold text-xl mb-2 leading-tight"
                    style={{ fontFamily: "'Baloo 2', sans-serif", color: '#1F5F3A' }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#3a3225' }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="max-w-2xl mx-auto mb-10">
          <div
            className="px-8 py-10 rounded-[20px] text-center"
            style={{
              background: '#F3B952',
              border: '3px solid #130D01',
              boxShadow: '8px 8px 0 #130D01',
              transform: 'rotate(-0.5deg)',
            }}
          >
            <h2
              className="font-extrabold mb-3 leading-tight"
              style={{ fontFamily: "'Baloo 2', sans-serif", color: '#130D01', fontSize: 'clamp(22px, 3vw, 34px)', letterSpacing: '-0.01em' }}
            >
              Get Race to Tundikhel
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: '#130D01' }}>
              Race to Tundikhel is out now for Rs. 1,980. DM us on Instagram to buy one, or{' '}
              <Link to="/tundikhel/" className="underline font-semibold">see the game</Link>.
            </p>
            <a
              href="https://www.instagram.com/tumlet.boardgames/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white font-medium px-10 py-3.5 rounded-xl transition-all duration-200 whitespace-nowrap"
              style={{
                fontFamily: "'Baloo 2', sans-serif",
                background: '#130D01',
                boxShadow: '6px 6px 0px #F16147',
                transform: 'rotate(-0.88deg)',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'rotate(-0.88deg) translate(-3px,-3px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'rotate(-0.88deg)')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.6" fill="white"/>
              </svg>
              @tumlet.boardgames
            </a>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default TundikhElHow;
