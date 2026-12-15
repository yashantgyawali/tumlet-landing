import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHARGER_OUTLINE,
  CHARGER_PIVOT,
  ChargerArt,
  FemaleSnapIso,
  FemaleSnapTop,
  MaleSnapIso,
  STAR_NUMBERS,
  STAR_OUTLINE,
  STAR_PIVOT,
  StarArt,
} from './chargerDialArt';

// A self-playing walkthrough of putting the Charger dial together:
// the punch board with all six sets, popping one set out, putting the star
// behind the charger, snapping them together, then spinning the star.
// When it finishes, the player can spin the star themselves.

const GREEN = '#1F5F3A';
const YELLOW = '#F3B952';

// The punch board is laid out in a 900 x 1260 space (5:7, the sheet's shape).
// The stage is 9:16, so it shows PAD extra units above and below the board.
const W = 900;
const PAD = 170;
const H = 1260 + 2 * PAD;

type Point = { x: number; y: number };
type Piece = { at: Point; rotate: number; scale: number; ky?: number };

// ── The punch board, laid out like the printed sheet ──
const BOARD_CHARGER_SCALE = 0.36;
const BOARD_STAR_SCALE = 0.368;
// Distance from a charger's middle to its pivot hole, at board scale.
const PIVOT_OFFSET = 63;

const SETS = [
  { name: 'green', charger: '#9CCB72', star: '#2E5E3A', chargerAt: { x: 703 - PIVOT_OFFSET, y: 141 }, rotate: -90, starAt: { x: 156, y: 151 } },
  { name: 'yellow', charger: '#FFCD33', star: '#D98A2A', chargerAt: { x: 703 - PIVOT_OFFSET, y: 415 }, rotate: -90, starAt: { x: 398, y: 151 } },
  { name: 'red', charger: '#F04E2A', star: '#A82A18', chargerAt: { x: 160, y: 710 - PIVOT_OFFSET }, rotate: 0, starAt: { x: 159, y: 404 } },
  { name: 'blue', charger: '#5ECBFF', star: '#3B82A8', chargerAt: { x: 389, y: 710 - PIVOT_OFFSET }, rotate: 0, starAt: { x: 390, y: 404 } },
  { name: 'pink', charger: '#F5ACC5', star: '#CE5B88', chargerAt: { x: 166, y: 1050 - PIVOT_OFFSET }, rotate: 0, starAt: { x: 681, y: 696 } },
  { name: 'purple', charger: '#9442FF', star: '#52386E', chargerAt: { x: 403, y: 1050 - PIVOT_OFFSET }, rotate: 0, starAt: { x: 689, y: 1012 } },
];
const HERO = SETS.findIndex((s) => s.name === 'pink');

// ── The close-up scenes ──
const CHARGER_SCALE = 0.8;
// Sized like the real set: the star's tips peek out around the charger and
// its numbers land in the window.
const STAR_SCALE = CHARGER_SCALE * 0.92;
const POPPED_CHARGER: Point = { x: 300, y: 470 };
const POPPED_STAR: Point = { x: 700, y: 830 };
const ASSEMBLED: Point = { x: 450, y: 445 };
// The finished dial is shown bigger.
const FINAL_ZOOM = 1.4;

// ── The 3D exploded view for snapping ──
const ISO_X = 330;
const ISO_ZOOM = 1.1;    // the 3D pieces are drawn a bit bigger
const BUTTON_ZOOM = 1.2;
const ISO_KY = 0.5;      // vertical squash that tilts each piece back
const ISO_THICK = 12;    // card thickness
const ISO_SNAP_Y = 430;  // where the stack ends up once snapped
const EXPLODED = { female: -30, charger: 200, star: 660, male: 960 };
const LABELS = [
  { name: 'Female button', note: 'goes on top', y: EXPLODED.female - 30, x1: ISO_X + 58 },
  { name: 'Charger', note: 'face up', y: EXPLODED.charger, x1: ISO_X + 272 },
  { name: 'Star', note: 'on the back', y: EXPLODED.star, x1: ISO_X + 215 },
  { name: 'Male button', note: 'from the bottom', y: EXPLODED.male, x1: ISO_X + 58 },
];

const STEPS = [
  { title: 'Snap out the pieces', hint: 'Each player pops a charger and a star out of the board.' },
  { title: 'Put the star on the back', hint: 'Place the star behind the charger so the two centre holes line up.' },
  { title: 'Snap them together', hint: 'Female button on top, male button from the bottom. Press them together through both holes.' },
  { title: 'Spin to pick your number', hint: 'Hold the charger and spin the star with your finger. Your number shows in the window.' },
];

// How long each phase of each step lasts, in ms. Each step's last phase
// hands over to the next step.
const TIMELINE = [
  [1600, 1600],          // board, then the pink set pops out
  [900, 1700],           // close-up, then the star slides behind
  [1000, 2400, 1500],    // stack comes apart in 3D, labels, then snaps
  [800, 900, 900, 900],  // then three turns of the star
];

function transform(p: Point, rotate: number, scale: number, pivot: Point, lift = 0, ky = 1) {
  return `translate(${p.x}px, ${p.y - lift * 16}px) scale(1, ${ky}) rotate(${rotate}deg) scale(${scale * (1 + lift * 0.06)}) translate(${-pivot.x}px, ${-pivot.y}px)`;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;
const numberAt = (rotation: number) => STAR_NUMBERS[mod(Math.round(-rotation / 60), 6)];

export default function ChargerDialSetup({ onDone }: { onDone?: () => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);

  // Spinning, by the timeline or by the player once it has finished.
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const live = useRef({ dragging: false, angle: 0, rotation: 0 });

  // ── The autoplay clock ──
  useEffect(() => {
    if (!playing) return;
    const phases = TIMELINE[step];
    const t = window.setTimeout(() => {
      if (step === 3 && phase >= 1) setRotation((r) => r + 60);
      if (phase < phases.length - 1) {
        setPhase(phase + 1);
      } else if (step < 3) {
        setStep(step + 1);
        setPhase(0);
      } else {
        setPlaying(false);
        setFinished(true);
      }
    }, phases[phase]);
    return () => window.clearTimeout(t);
  }, [playing, step, phase]);

  const jumpTo = (i: number) => {
    setStep(i);
    setPhase(0);
    setRotation(0);
    setFinished(false);
    setPlaying(true);
  };

  const replay = () => jumpTo(0);

  // ── Player spinning, once the walkthrough is on the last step and paused ──
  const canSpin = step === 3 && !playing;

  const toStage = useCallback((e: { clientX: number; clientY: number }): Point => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }, []);

  const angleOf = (p: Point) => (Math.atan2(p.y - ASSEMBLED.y, p.x - ASSEMBLED.x) * 180) / Math.PI;

  const onPointerDown = (e: React.PointerEvent) => {
    if (!canSpin) return;
    live.current = { dragging: true, angle: angleOf(toStage(e)), rotation };
    setDragging(true);
    svgRef.current?.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!live.current.dragging) return;
    const angle = angleOf(toStage(e));
    let delta = angle - live.current.angle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    live.current.angle = angle;
    live.current.rotation += delta;
    setRotation(live.current.rotation);
  };

  const onPointerUp = () => {
    if (!live.current.dragging) return;
    live.current.dragging = false;
    setDragging(false);
    setRotation(Math.round(live.current.rotation / 60) * 60);
  };

  const turn = (dir: 1 | -1) => {
    setPlaying(false);
    setFinished(true);
    setRotation((r) => Math.round(r / 60) * 60 + dir * 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (step !== 3) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      turn(1);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      turn(-1);
    }
  };

  // ── Where everything sits right now ──
  const onBoard = step === 0;
  const heroPopped = step > 0 || phase >= 1;
  const placed = step > 1 || (step === 1 && phase >= 1);
  const snapped = step > 2 || (step === 2 && phase >= 2);
  const iso = step === 2;
  const exploded = iso && !snapped;
  const assembled = step >= 3;

  function chargerPiece(i: number): Piece {
    const set = SETS[i];
    if (i !== HERO || onBoard) return { at: set.chargerAt, rotate: set.rotate, scale: BOARD_CHARGER_SCALE };
    if (iso) return { at: { x: ISO_X, y: snapped ? ISO_SNAP_Y : EXPLODED.charger }, rotate: 0, scale: CHARGER_SCALE * ISO_ZOOM, ky: ISO_KY };
    if (assembled) return { at: ASSEMBLED, rotate: 0, scale: CHARGER_SCALE * FINAL_ZOOM };
    return { at: POPPED_CHARGER, rotate: 0, scale: CHARGER_SCALE };
  }

  function starPiece(i: number): Piece {
    const set = SETS[i];
    if (i !== HERO || onBoard) return { at: set.starAt, rotate: 0, scale: BOARD_STAR_SCALE };
    if (iso) return { at: { x: ISO_X, y: snapped ? ISO_SNAP_Y + ISO_THICK : EXPLODED.star }, rotate: 0, scale: STAR_SCALE * ISO_ZOOM, ky: ISO_KY };
    const at = assembled ? ASSEMBLED : placed ? POPPED_CHARGER : POPPED_STAR;
    return { at, rotate: step === 3 ? rotation : 0, scale: STAR_SCALE * (assembled ? FINAL_ZOOM : 1) };
  }

  const ease = 'transform 900ms cubic-bezier(.45,0,.2,1), opacity 500ms';
  const current = numberAt(rotation);
  const starBehind = placed;

  const heroLift = onBoard && heroPopped ? 1 : 0;
  const othersVisible = onBoard;

  const pieces: React.ReactNode[] = [];
  SETS.forEach((set, i) => {
    const isHero = i === HERO;
    const c = chargerPiece(i);
    const s = starPiece(i);
    const fade = !isHero && !othersVisible ? 0 : !isHero && onBoard && heroPopped ? 0.35 : 1;
    const chargerEl = (
      <g
        key={`c-${set.name}`}
        className="motion-reduce:!transition-none"
        style={{
          transform: transform(c.at, c.rotate, c.scale, CHARGER_PIVOT, isHero ? heroLift : 0),
          transition: ease,
          opacity: fade,
          filter: isHero && heroPopped ? 'drop-shadow(0 12px 12px rgba(0,0,0,.28))' : undefined,
        }}
      >
        <ChargerArt color={set.charger} />
      </g>
    );
    const starEl = (
      <g
        key={`s-${set.name}`}
        className="motion-reduce:!transition-none"
        style={{
          transform: transform(s.at, s.rotate, s.scale, STAR_PIVOT, isHero ? heroLift : 0),
          transition: dragging ? 'none' : ease,
          opacity: fade,
          filter: isHero && heroPopped ? 'drop-shadow(0 10px 10px rgba(0,0,0,.25))' : undefined,
        }}
      >
        <StarArt fill={set.star} />
      </g>
    );
    if (isHero) return; // drawn last, on top of the board
    pieces.push(chargerEl, starEl);
  });

  const hero = SETS[HERO];
  const heroCharger = chargerPiece(HERO);
  const heroStar = starPiece(HERO);
  // A hero piece, plus a darker copy under it that gives it thickness in 3D.
  const heroLayer = (key: string, piece: Piece, pivot: Point, art: React.ReactNode, shadow: string) => {
    const t = (dy: number) =>
      transform({ x: piece.at.x, y: piece.at.y + dy }, piece.rotate, piece.scale, pivot, heroLift, piece.ky ?? 1);
    const transition = dragging ? 'none' : ease;
    return (
      <g key={key}>
        <g className="motion-reduce:!transition-none" style={{ transform: t(ISO_THICK), transition, opacity: iso ? 1 : 0, filter: 'brightness(0.55)' }}>
          {art}
        </g>
        <g className="motion-reduce:!transition-none" style={{ transform: t(0), transition, filter: heroPopped ? shadow : undefined }}>
          {art}
        </g>
      </g>
    );
  };
  const heroChargerEl = heroLayer('hero-charger', heroCharger, CHARGER_PIVOT, <ChargerArt color={hero.charger} />, 'drop-shadow(0 12px 12px rgba(0,0,0,.28))');
  const heroStarEl = heroLayer('hero-star', heroStar, STAR_PIVOT, <StarArt fill={hero.star} />, 'drop-shadow(0 10px 10px rgba(0,0,0,.25))');

  const buttonMove = ease;
  // The buttons ride along with the dial into step 4, fading as the
  // front-view cap fades in.
  const buttonAt = (exploded: number, snappedY: number) =>
    step === 3 ? `translate(${ASSEMBLED.x}px, ${ASSEMBLED.y}px)` : `translate(${ISO_X}px, ${snapped ? snappedY : exploded}px)`;
  const maleEl = step >= 2 && (
    <g key="male" pointerEvents="none" style={{ transform: buttonAt(EXPLODED.male, ISO_SNAP_Y + 2 * ISO_THICK), transition: buttonMove, opacity: iso ? 1 : 0 }}>
      <g transform={`scale(${BUTTON_ZOOM})`}><MaleSnapIso /></g>
    </g>
  );
  const femaleEl = step >= 2 && (
    <g key="female" pointerEvents="none" style={{ transform: buttonAt(EXPLODED.female, ISO_SNAP_Y), transition: buttonMove, opacity: iso ? 1 : 0 }}>
      <g transform={`scale(${BUTTON_ZOOM})`}><FemaleSnapIso /></g>
    </g>
  );

  return (
    <div
      className="grid gap-4 md:gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[auto_1fr]"
      style={{ fontFamily: "'Baloo 2', system-ui, sans-serif", color: '#130D01' }}>
      <div className="flex flex-col gap-3 md:col-start-2 md:row-start-1 md:pt-4">
      {/* Step pills */}
      <ol className="flex gap-2 justify-center md:justify-start" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => jumpTo(i)}
              aria-current={i === step ? 'step' : undefined}
              aria-label={`Step ${i + 1}: ${s.title}`}
              className="w-9 h-9 rounded-full font-bold text-sm transition-colors"
              style={{
                fontFamily: "'Outfit', sans-serif",
                background: i === step ? GREEN : i < step ? YELLOW : '#EDF5DD',
                color: i === step ? '#fff' : GREEN,
                border: `2px solid ${GREEN}`,
              }}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <div className="text-center md:text-left min-h-[78px]" aria-live="polite">
        <h3 className="font-extrabold text-2xl md:text-3xl leading-tight" style={{ color: GREEN }}>
          {STEPS[step].title}
        </h3>
        <p className="text-base md:text-lg leading-snug mt-1 md:mt-2" style={{ color: '#3a3225' }}>
          {finished ? 'Your turn: drag around the dial to spin the star.' : STEPS[step].hint}
        </p>
      </div>

      </div>

      {/* Stage */}
      <div
        className="relative rounded-2xl overflow-hidden mx-auto h-[min(56vh,calc((100vw_-_64px)*16/9))] md:h-[min(86vh,860px)] md:col-start-1 md:row-start-1 md:row-span-2"
        style={{
          aspectRatio: '9 / 16',
          background: onBoard ? '#C0F48F' : '#FAF1E4',
          border: `3px solid ${GREEN}`,
          transition: 'background-color 600ms',
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 ${-PAD} ${W} ${H}`}
          className="w-full h-full select-none"
          style={{ touchAction: canSpin ? 'none' : undefined, cursor: canSpin ? (dragging ? 'grabbing' : 'grab') : undefined }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          tabIndex={step === 3 ? 0 : -1}
          role="img"
          aria-label={
            step === 3
              ? `Charger dial. The number ${current} is in the window. Use the arrow keys to spin the star.`
              : `Charger dial walkthrough, step ${step + 1}: ${STEPS[step].title}`
          }
        >
          {/* Where the pink set was cut from, once it pops out */}
          <g pointerEvents="none" style={{ opacity: onBoard && heroPopped ? 1 : 0, transition: 'opacity 500ms' }}>
            <g style={{ transform: transform(hero.chargerAt, 0, BOARD_CHARGER_SCALE, CHARGER_PIVOT) }}>
              <path d={CHARGER_OUTLINE} fill="#9BD06A" stroke="#6E9F45" strokeWidth={10} strokeDasharray="22 14" />
            </g>
            <g style={{ transform: transform(hero.starAt, 0, BOARD_STAR_SCALE, STAR_PIVOT) }}>
              <path d={STAR_OUTLINE} fill="#9BD06A" stroke="#6E9F45" strokeWidth={10} strokeDasharray="22 14" />
            </g>
          </g>

          {pieces}

          {maleEl}
          {starBehind ? [heroStarEl, heroChargerEl] : [heroChargerEl, heroStarEl]}
          {femaleEl}

          {/* The line through both holes, and what each layer is */}
          {iso && (
            <g pointerEvents="none" style={{ opacity: exploded ? 1 : 0, transition: 'opacity 400ms' }}>
              <line x1={ISO_X} y1={EXPLODED.female - 30} x2={ISO_X} y2={EXPLODED.male} stroke={YELLOW} strokeWidth={6} strokeDasharray="16 12" />
              <g style={{ opacity: phase === 1 ? 1 : 0, transition: 'opacity 400ms' }}>
                {LABELS.map((l) => (
                  <g key={l.name}>
                    <line x1={l.x1} y1={l.y} x2={612} y2={l.y} stroke={GREEN} strokeWidth={3} strokeDasharray="6 6" />
                    <circle cx={l.x1} cy={l.y} r={6} fill={GREEN} />
                    <text x={624} y={l.y + 4} fontSize={36} fontWeight={800} fill={GREEN} style={{ fontFamily: "'Baloo 2', sans-serif" }}>{l.name}</text>
                    <text x={624} y={l.y + 38} fontSize={28} fill="#3a3225" style={{ fontFamily: "'Baloo 2', sans-serif" }}>{l.note}</text>
                  </g>
                ))}
              </g>
            </g>
          )}

          {/* Guide ring showing where the star lines up */}
          {step === 1 && (
            <circle
              cx={POPPED_CHARGER.x}
              cy={POPPED_CHARGER.y}
              r={44}
              fill="none"
              stroke={YELLOW}
              strokeWidth={8}
              strokeDasharray="14 10"
              pointerEvents="none"
              style={{ opacity: placed ? 0 : 1, transition: 'opacity 400ms' }}
            />
          )}

          {/* Female cap seen from the front once assembled */}
          {step >= 2 && (
            <g
              pointerEvents="none"
              style={{
                transform: iso ? `translate(${ISO_X}px, ${ISO_SNAP_Y}px)` : `translate(${ASSEMBLED.x}px, ${ASSEMBLED.y}px)`,
                opacity: iso ? 0 : 1,
                transition: ease,
              }}
            >
              <FemaleSnapTop r={34 * FINAL_ZOOM} />
            </g>
          )}

          {/* "Snap!" burst */}
          {step === 2 && snapped && (
            <g pointerEvents="none" style={{ transform: `translate(${ISO_X}px, ${ISO_SNAP_Y}px)` }}>
              <circle r={70} fill="none" stroke={YELLOW} strokeWidth={8} className="dial-burst" />
              <text y={-250} textAnchor="middle" fontSize={68} fontWeight={800} fill={GREEN} className="dial-pop" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                Snap!
              </text>
            </g>
          )}

          {/* Turning arrow while the star spins */}
          {step === 3 && (playing || !finished) && (
            <g pointerEvents="none" className="dial-wiggle" style={{ transformOrigin: `${ASSEMBLED.x}px ${ASSEMBLED.y}px` }}>
              <path
                d={`M ${ASSEMBLED.x + 300} ${ASSEMBLED.y - 130} A 330 330 0 0 1 ${ASSEMBLED.x + 300} ${ASSEMBLED.y + 130}`}
                fill="none"
                stroke={GREEN}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <path
                d={`M ${ASSEMBLED.x + 268} ${ASSEMBLED.y + 112} L ${ASSEMBLED.x + 300} ${ASSEMBLED.y + 132} L ${ASSEMBLED.x + 322} ${ASSEMBLED.y + 100}`}
                fill="none"
                stroke={GREEN}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>
      </div>

      <div className="flex flex-col gap-4 md:col-start-2 md:row-start-2 md:self-end md:pb-1">
      {/* Window readout and spin buttons */}
      {step === 3 && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => turn(-1)}
            aria-label="Spin left"
            className="w-11 h-11 rounded-full text-xl font-bold"
            style={{ border: `2px solid ${GREEN}`, color: GREEN }}
          >
            ↺
          </button>
          <div className="text-center">
            <div className="text-sm uppercase tracking-wider" style={{ fontFamily: "'Outfit', sans-serif", color: '#6B6B6B' }}>
              In the window
            </div>
            <div key={current} className="text-4xl font-extrabold leading-none dial-pop" style={{ color: GREEN }}>
              {current}
            </div>
          </div>
          <button
            type="button"
            onClick={() => turn(1)}
            aria-label="Spin right"
            className="w-11 h-11 rounded-full text-xl font-bold"
            style={{ border: `2px solid ${GREEN}`, color: GREEN }}
          >
            ↻
          </button>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          {!finished && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="text-sm underline font-medium"
              style={{ color: GREEN }}
            >
              {playing ? 'Pause' : 'Play'}
            </button>
          )}
          <button type="button" onClick={replay} className="text-sm underline font-medium" style={{ color: GREEN }}>
            Replay
          </button>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="font-semibold text-sm px-5 py-2.5 rounded-xl text-white"
          style={{ fontFamily: "'Outfit', sans-serif", background: GREEN }}
        >
          Done
        </button>
      </div>
      </div>
    </div>
  );
}
