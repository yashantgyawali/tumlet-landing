import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHARGER_OUTLINE,
  CHARGER_PIVOT,
  ChargerArt,
  SocketIso,
  SocketTop,
  PlugIso,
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

type Point = { x: number; y: number };
type Piece = { at: Point; rotate: number; scale: number; ky?: number };

// ── The punch board, laid out like the printed sheet in a 900 x 1260 space ──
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

const CHARGER_SCALE = 0.8;
// Sized like the real set: the star's tips peek out around the charger and
// its numbers land in the window.
const STAR_SCALE = CHARGER_SCALE * 0.92;
const ISO_KY = 0.5;      // vertical squash that tilts each piece back in 3D
const ISO_THICK = 12;    // card thickness in 3D
// The pieces take 900ms to press together; "Snap!" pops as they land.
const SNAP_LAND = '850ms';

// Where each scene sits on the stage. The same animation is laid out for a
// tall 9:16 stage (phones and story video) and a wide 16:9 stage.
type Layout = {
  viewBox: string;
  aspect: string;
  /** The punch board: turns, scales and moves the 900 x 1260 sheet. */
  board: { turn: 0 | -90; scale: number; x: number; y: number };
  poppedCharger: Point;
  poppedStar: Point;
  assembled: Point;
  finalZoom: number;
  isoX: number;
  isoZoom: number;
  buttonZoom: number;
  isoSnapY: number;
  exploded: { socket: number; charger: number; star: number; plug: number };
  labelX: number;
  /** Where the six popped-out pairs line up: charger pivot rows and pair columns. */
  pairs: { cols: number[]; rows: number[] };
};

export const TALL: Layout = {
  viewBox: '0 -170 900 1600',
  aspect: '9 / 16',
  board: { turn: 0, scale: 1, x: 0, y: 0 },
  poppedCharger: { x: 300, y: 470 },
  poppedStar: { x: 700, y: 830 },
  assembled: { x: 450, y: 445 },
  finalZoom: 1.4,
  isoX: 312,
  isoZoom: 1.1,
  buttonZoom: 1.2,
  isoSnapY: 430,
  exploded: { socket: -30, charger: 200, star: 660, plug: 960 },
  labelX: 592,
  pairs: { cols: [225, 675], rows: [210, 570, 930] },
};

export const WIDE: Layout = {
  viewBox: '0 0 1600 900',
  aspect: '16 / 9',
  // The sheet turned on its side so it fills the wide stage.
  board: { turn: -90, scale: 0.9, x: 233, y: 45 },
  poppedCharger: { x: 560, y: 330 },
  poppedStar: { x: 1060, y: 560 },
  assembled: { x: 800, y: 300 },
  finalZoom: 1.05,
  isoX: 620,
  isoZoom: 0.78,
  buttonZoom: 1,
  isoSnapY: 390,
  exploded: { socket: 70, charger: 225, star: 575, plug: 810 },
  labelX: 900,
  pairs: { cols: [300, 800, 1300], rows: [190, 570] },
};

/** Where set i's charger and star sit once popped out, side by side. */
function pairSlot(L: Layout, i: number) {
  const { cols, rows } = L.pairs;
  const cx = cols[i % cols.length];
  const y = rows[Math.floor(i / cols.length)];
  return { charger: { x: cx - 105, y }, star: { x: cx + 110, y: y + 60 } };
}

/** A spot on the punch sheet, moved onto the stage. */
function onSheet(L: Layout, p: Point, rotate: number, scale: number): Piece {
  const b = L.board;
  if (b.turn === 0) return { at: { x: b.x + p.x * b.scale, y: b.y + p.y * b.scale }, rotate, scale: scale * b.scale };
  return { at: { x: b.x + p.y * b.scale, y: b.y + (900 - p.x) * b.scale }, rotate: rotate - 90, scale: scale * b.scale };
}

const STEPS = [
  { title: 'Snap out the pieces' },
  { title: 'Put the star dial on the back' },
  { title: 'Snap them together' },
  { title: 'Spin to pick your number' },
];

// How long each phase of each step lasts, in ms. Each step's last phase
// hands over to the next step.
const TIMELINE = [
  [1500, 1800, 1100],    // board, every pair pops out, then the pink pair stands out
  [900, 1700],           // close-up, then the star slides behind
  [1000, 2400, 1500],    // stack comes apart in 3D, labels, then snaps
  [800, 900, 900, 900],  // then three turns of the star
];

function transform(p: Point, rotate: number, scale: number, pivot: Point, lift = 0, ky = 1) {
  return `translate(${p.x}px, ${p.y - lift * 16}px) scale(1, ${ky}) rotate(${rotate}deg) scale(${scale * (1 + lift * 0.06)}) translate(${-pivot.x}px, ${-pivot.y}px)`;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;
const numberAt = (rotation: number) => STAR_NUMBERS[mod(Math.round(-rotation / 60), 6)];

function useWide() {
  const query = '(min-width: 768px)';
  const [wide, setWide] = useState(() => typeof window === 'undefined' || window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

type Props = {
  onDone?: () => void;
  /** Text on the Done button, e.g. when Done also starts the instruction video. */
  doneLabel?: string;
  /** Render a 1080 x 1920 story frame for recording, with no controls. */
  story?: boolean;
  /** Story mode: wait for window.__startDial() before playing. */
  waitForStart?: boolean;
};

export default function ChargerDialSetup({ onDone, doneLabel = 'Done', story = false, waitForStart = false }: Props) {
  const wide = useWide();
  const L = story || !wide ? TALL : WIDE;
  const { assembled: ASSEMBLED, isoX: ISO_X, isoSnapY: ISO_SNAP_Y, exploded: EXPLODED, finalZoom: FINAL_ZOOM, buttonZoom: BUTTON_ZOOM } = L;
  const chargerHalf = 245 * CHARGER_SCALE * L.isoZoom;
  const LABELS = [
    { name: 'Button 1 (socket)', note: 'goes on top', y: EXPLODED.socket - 24 * BUTTON_ZOOM - 6, x1: ISO_X + 48 * BUTTON_ZOOM },
    { name: 'Charger frame', note: 'face up', y: EXPLODED.charger, x1: ISO_X + chargerHalf },
    { name: 'Star dial', note: 'on the back', y: EXPLODED.star, x1: ISO_X + 272 * STAR_SCALE * L.isoZoom },
    { name: 'Button 2 (plug)', note: 'from the bottom', y: EXPLODED.plug, x1: ISO_X + 48 * BUTTON_ZOOM },
  ];
  const snapTextY = -(281 * CHARGER_SCALE * L.isoZoom * ISO_KY + 120);
  // The spin arrow: an arc around the pivot, clear of the star dial's tips,
  // with its head pointing along the arc where it ends.
  const spinArrow = (() => {
    const r = 308 * STAR_SCALE * FINAL_ZOOM + 48;
    const a0 = (-40 * Math.PI) / 180;
    const a1 = (22 * Math.PI) / 180;
    const at = (a: number, rr = r) => ({ x: ASSEMBLED.x + rr * Math.cos(a), y: ASSEMBLED.y + rr * Math.sin(a) });
    const p0 = at(a0);
    const p1 = at(a1);
    const tangent = { x: -Math.sin(a1), y: Math.cos(a1) };
    const tip = { x: p1.x + tangent.x * 30, y: p1.y + tangent.y * 30 };
    const b1 = at(a1, r - 20);
    const b2 = at(a1, r + 20);
    return {
      arc: `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 1 ${p1.x} ${p1.y}`,
      head: `M ${tip.x} ${tip.y} L ${b1.x} ${b1.y} L ${b2.x} ${b2.y} Z`,
    };
  })();

  const svgRef = useRef<SVGSVGElement>(null);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(!waitForStart);
  const [finished, setFinished] = useState(false);

  // Spinning, by the timeline or by the player once it has finished.
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const live = useRef({ dragging: false, angle: 0, rotation: 0 });

  useEffect(() => {
    if (!waitForStart) return;
    (window as unknown as { __startDial?: () => void }).__startDial = () => setPlaying(true);
  }, [waitForStart]);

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
  const paired = heroPopped;
  const placed = step > 1 || (step === 1 && phase >= 1);
  const snapped = step > 2 || (step === 2 && phase >= 2);
  const iso = step === 2;
  const exploded = iso && !snapped;
  const assembled = step >= 3;

  function chargerPiece(i: number): Piece {
    const set = SETS[i];
    if (i !== HERO || onBoard) {
      if (paired) return { at: pairSlot(L, i).charger, rotate: 0, scale: BOARD_CHARGER_SCALE };
      return onSheet(L, set.chargerAt, set.rotate, BOARD_CHARGER_SCALE);
    }
    if (iso) return { at: { x: ISO_X, y: snapped ? ISO_SNAP_Y : EXPLODED.charger }, rotate: 0, scale: CHARGER_SCALE * L.isoZoom, ky: ISO_KY };
    if (assembled) return { at: ASSEMBLED, rotate: 0, scale: CHARGER_SCALE * FINAL_ZOOM };
    return { at: L.poppedCharger, rotate: 0, scale: CHARGER_SCALE };
  }

  function starPiece(i: number): Piece {
    const set = SETS[i];
    if (i !== HERO || onBoard) {
      if (paired) return { at: pairSlot(L, i).star, rotate: 0, scale: BOARD_STAR_SCALE };
      return onSheet(L, set.starAt, 0, BOARD_STAR_SCALE);
    }
    if (iso) return { at: { x: ISO_X, y: snapped ? ISO_SNAP_Y + ISO_THICK : EXPLODED.star }, rotate: 0, scale: STAR_SCALE * L.isoZoom, ky: ISO_KY };
    const at = assembled ? ASSEMBLED : placed ? L.poppedCharger : L.poppedStar;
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
    const fade = !isHero && !othersVisible ? 0 : !isHero && onBoard && phase >= 2 ? 0.3 : 1;
    const lift = onBoard && paired ? 1 : 0;
    const shadowed = paired && (isHero || onBoard);
    const chargerEl = (
      <g
        key={`c-${set.name}`}
        className="motion-reduce:!transition-none"
        style={{
          transform: transform(c.at, c.rotate, c.scale, CHARGER_PIVOT, lift),
          transition: ease,
          opacity: fade,
          filter: shadowed ? 'drop-shadow(0 12px 12px rgba(0,0,0,.28))' : undefined,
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
          transform: transform(s.at, s.rotate, s.scale, STAR_PIVOT, lift),
          transition: dragging ? 'none' : ease,
          opacity: fade,
          filter: shadowed ? 'drop-shadow(0 10px 10px rgba(0,0,0,.25))' : undefined,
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
  // front-view socket fades in.
  const buttonAt = (exploded: number, snappedY: number) =>
    step === 3 ? `translate(${ASSEMBLED.x}px, ${ASSEMBLED.y}px)` : `translate(${ISO_X}px, ${snapped ? snappedY : exploded}px)`;
  const plugEl = step >= 2 && (
    <g key="plug" pointerEvents="none" style={{ transform: buttonAt(EXPLODED.plug, ISO_SNAP_Y + 2 * ISO_THICK), transition: buttonMove, opacity: iso ? 1 : 0 }}>
      <g transform={`scale(${BUTTON_ZOOM})`}><PlugIso /></g>
    </g>
  );
  const feplugEl = step >= 2 && (
    <g key="socket" pointerEvents="none" style={{ transform: buttonAt(EXPLODED.socket, ISO_SNAP_Y), transition: buttonMove, opacity: iso ? 1 : 0 }}>
      <g transform={`scale(${BUTTON_ZOOM})`}><SocketIso /></g>
    </g>
  );

  const stage = (
        <svg
          ref={svgRef}
          viewBox={story ? '0 -130 900 1410' : L.viewBox}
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
          {/* Where each set was cut from, once they pop out */}
          <g pointerEvents="none" style={{ opacity: onBoard && heroPopped ? 1 : 0, transition: 'opacity 500ms' }}>
            {SETS.map((set) => (
              <React.Fragment key={set.name}>
                <g style={{ transform: (({ at, rotate, scale }) => transform(at, rotate, scale, CHARGER_PIVOT))(onSheet(L, set.chargerAt, set.rotate, BOARD_CHARGER_SCALE)) }}>
                  <path d={CHARGER_OUTLINE} fill="#9BD06A" stroke="#6E9F45" strokeWidth={10} strokeDasharray="22 14" />
                </g>
                <g style={{ transform: (({ at, rotate, scale }) => transform(at, rotate, scale, STAR_PIVOT))(onSheet(L, set.starAt, 0, BOARD_STAR_SCALE)) }}>
                  <path d={STAR_OUTLINE} fill="#9BD06A" stroke="#6E9F45" strokeWidth={10} strokeDasharray="22 14" />
                </g>
              </React.Fragment>
            ))}
          </g>

          {pieces}

          {plugEl}
          {starBehind ? [heroStarEl, heroChargerEl] : [heroChargerEl, heroStarEl]}
          {feplugEl}

          {/* The line through both holes, and what each layer is */}
          {iso && (
            <g pointerEvents="none" style={{ opacity: exploded ? 1 : 0, transition: 'opacity 400ms' }}>
              <line x1={ISO_X} y1={EXPLODED.socket - 30} x2={ISO_X} y2={EXPLODED.plug} stroke={YELLOW} strokeWidth={6} strokeDasharray="16 12" />
              <g style={{ opacity: phase === 1 ? 1 : 0, transition: 'opacity 400ms' }}>
                {LABELS.map((l) => (
                  <g key={l.name}>
                    <line x1={l.x1} y1={l.y} x2={L.labelX - 12} y2={l.y} stroke={GREEN} strokeWidth={3} strokeDasharray="6 6" />
                    <circle cx={l.x1} cy={l.y} r={6} fill={GREEN} />
                    <text x={L.labelX} y={l.y + 4} fontSize={36} fontWeight={800} fill={GREEN} style={{ fontFamily: "'Baloo 2', sans-serif" }}>{l.name}</text>
                    <text x={L.labelX} y={l.y + 38} fontSize={28} fill="#3a3225" style={{ fontFamily: "'Baloo 2', sans-serif" }}>{l.note}</text>
                  </g>
                ))}
              </g>
            </g>
          )}

          {/* Guide ring showing where the star lines up */}
          {step === 1 && (
            <circle
              cx={L.poppedCharger.x}
              cy={L.poppedCharger.y}
              r={44}
              fill="none"
              stroke={YELLOW}
              strokeWidth={8}
              strokeDasharray="14 10"
              pointerEvents="none"
              style={{ opacity: placed ? 0 : 1, transition: 'opacity 400ms' }}
            />
          )}

          {/* Socket seen from the front once assembled */}
          {step >= 2 && (
            <g
              pointerEvents="none"
              style={{
                transform: iso ? `translate(${ISO_X}px, ${ISO_SNAP_Y}px)` : `translate(${ASSEMBLED.x}px, ${ASSEMBLED.y}px)`,
                opacity: iso ? 0 : 1,
                transition: ease,
              }}
            >
              <SocketTop r={34 * FINAL_ZOOM} />
            </g>
          )}

          {/* "Snap!" burst */}
          {step === 2 && snapped && (
            <g pointerEvents="none" style={{ transform: `translate(${ISO_X}px, ${ISO_SNAP_Y}px)` }}>
              <circle r={70} fill="none" stroke={YELLOW} strokeWidth={8} className="dial-burst" style={{ animationDelay: SNAP_LAND, animationFillMode: 'both' }} />
              <text y={snapTextY} textAnchor="middle" fontSize={68} fontWeight={800} fill={GREEN} className="dial-pop" style={{ fontFamily: "'Baloo 2', sans-serif", animationDelay: SNAP_LAND, animationFillMode: 'both' }}>
                Snap!
              </text>
            </g>
          )}

          {/* Turning arrow while the star spins */}
          {step === 3 && (playing || !finished) && (
            <g pointerEvents="none" className="dial-wiggle" style={{ transformOrigin: `${ASSEMBLED.x}px ${ASSEMBLED.y}px` }}>
              <path d={spinArrow.arc} fill="none" stroke={GREEN} strokeWidth={12} strokeLinecap="round" />
              <path d={spinArrow.head} fill={GREEN} stroke={GREEN} strokeWidth={6} strokeLinejoin="round" />
            </g>
          )}
        </svg>
  );

  const stageBackground = onBoard ? '#C0F48F' : '#FAF1E4';

  if (story) {
    return (
      <div style={{ width: 1080, height: 1920, background: '#FAF1E4', fontFamily: "'Baloo 2', sans-serif", position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 230, left: 80, right: 80, textAlign: 'center' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2D7A4F' }}>
            Step {step + 1} of 4
          </div>
          <div key={step} className="dial-pop" style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.05, color: GREEN, marginTop: 10 }}>
            {STEPS[step].title}
          </div>
        </div>
        <div style={{ position: 'absolute', top: 470, left: 40, right: 40, height: 1300, borderRadius: 40, overflow: 'hidden', background: stageBackground, transition: 'background-color 600ms' }}>
          <div style={{ width: '100%', height: '100%' }}>{stage}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-4"
      style={{ fontFamily: "'Baloo 2', system-ui, sans-serif", color: '#130D01' }}>
      <div className="flex flex-col gap-3">
      {/* Step pills */}
      <ol className="flex gap-2 justify-center" aria-label="Steps">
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

      <div className="text-center" aria-live="polite">
        <h3 className="font-extrabold text-2xl md:text-3xl leading-tight" style={{ color: GREEN }}>
          {STEPS[step].title}
        </h3>
      </div>

      </div>

      {/* Stage */}
      <div
        className={`relative rounded-2xl overflow-hidden mx-auto ${wide ? 'w-full' : 'h-[min(56vh,calc((100vw_-_64px)*16/9))]'}`}
        style={{
          aspectRatio: L.aspect,
          // Keep the wide stage short enough that the text and controls fit.
          maxWidth: wide ? 'calc((94vh - 300px) * 16 / 9)' : undefined,
          background: stageBackground,
          border: `3px solid ${GREEN}`,
          transition: 'background-color 600ms',
        }}
      >
        {stage}
      </div>

      <div className="flex flex-col gap-3">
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
          {doneLabel}
        </button>
      </div>
      </div>
    </div>
  );
}
