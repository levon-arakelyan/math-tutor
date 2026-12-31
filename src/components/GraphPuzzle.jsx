import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useRef, useState } from 'react';
import { ICONS } from '../config/icons.js';
import { isMotionReduced, MOTION } from '../config/motion.js';
import { AXES, MINUS, PLANE, PUZZLES } from '../config/puzzle.js';
import { TEXTS } from '../content/texts.js';
import { Equation } from './Equation.jsx';

const { X, Y, UNIT, CURVE_PARTS } = PLANE;
const WIDTH = 2 * X * UNIT;
const HEIGHT = 2 * Y * UNIT;
const toLeft = (x) => (x + X) * UNIT;
const toTop = (y) => (Y - y) * UNIT;
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const LINES = { x: range(1 - X, X - 1), y: range(1 - Y, Y - 1) };
const isMarked = (value) => value !== 0 && value % AXES.STEP === 0;
const MARKS = { x: LINES.x.filter(isMarked), y: LINES.y.filter(isMarked) };
const toText = (value) => String(value).replace('-', MINUS);
/** Fast at the start, slow at the end: from 0 to 1 */
const easeOut = (part) => 1 - (1 - part) ** 3;
const clamp = (value, limit) => Math.max(1 - limit, Math.min(limit - 1, value));

const STEPS = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: 1 },
  ArrowDown: { x: 0, y: -1 },
};

/**
 * One branch of the hyperbola, to the left (`side` −1) or to the right (1) of its center. It starts outside the
 * plane, next to the vertical asymptote, and its points are closer to each other where it is steeper.
 */
const toBranch = (k, center, side) => {
  const first = Math.abs(k) / (2 * Y);
  const last = X - side * center.x;
  return range(0, CURVE_PARTS)
    .map((i) => side * first * (last / first) ** (i / CURVE_PARTS))
    .map((shift, i) => `${i ? 'L' : 'M'}${toLeft(center.x + shift)} ${toTop(center.y + k / shift)}`)
    .join('');
};
const toPath = (k, center) => toBranch(k, center, -1) + toBranch(k, center, 1);

/** The axes with their arrows, names and numbers. They are under the curve and the stars. */
function Axes() {
  const { TICK, ARROW, TEXT_GAP, EDGE_GAP, NAMES } = AXES;
  const left = toLeft(0);
  const top = toTop(0);
  return (
    <g aria-hidden="true">
      <path className="puzzle-axes" d={`M${left} ${HEIGHT}V${ARROW.LENGTH}M0 ${top}H${WIDTH - ARROW.LENGTH}`} />
      <g className="puzzle-arrows">
        <path d={`M${left} 0l${ARROW.HALF_WIDTH} ${ARROW.LENGTH}h${-2 * ARROW.HALF_WIDTH}Z`} />
        <path d={`M${WIDTH} ${top}l${-ARROW.LENGTH} ${ARROW.HALF_WIDTH}v${-2 * ARROW.HALF_WIDTH}Z`} />
      </g>
      <g className="puzzle-axes">
        {MARKS.x.map((x) => (
          <path key={x} d={`M${toLeft(x)} ${top - TICK}v${2 * TICK}`} />
        ))}
        {MARKS.y.map((y) => (
          <path key={y} d={`M${left - TICK} ${toTop(y)}h${2 * TICK}`} />
        ))}
      </g>
      <g className="puzzle-numbers is-under">
        {MARKS.x.map((x) => (
          <text key={x} x={toLeft(x)} y={top + TEXT_GAP}>
            {toText(x)}
          </text>
        ))}
      </g>
      <g className="puzzle-numbers is-left">
        {MARKS.y.map((y) => (
          <text key={y} x={left - TEXT_GAP} y={toTop(y)}>
            {toText(y)}
          </text>
        ))}
      </g>
      <g className="puzzle-numbers is-under is-left">
        <text x={left - TEXT_GAP} y={top + TEXT_GAP}>
          0
        </text>
      </g>
      <g className="puzzle-numbers is-name">
        <text x={WIDTH - EDGE_GAP} y={top + 2 * TEXT_GAP}>
          {NAMES.x}
        </text>
        <text x={left + 2 * TEXT_GAP} y={EDGE_GAP}>
          {NAMES.y}
        </text>
      </g>
    </g>
  );
}

/** The hyperbola y = k/(x + a) + b. Its center is dragged, or moved with the arrow keys, until it goes through two stars. */
export function GraphPuzzle() {
  const texts = TEXTS.puzzle;
  const svgRef = useRef(null);
  const [index, setIndex] = useState(0);
  const { k, target, offset } = PUZZLES[index];
  const [center, setCenter] = useState(PUZZLES[0].start);
  /** The exact place under the finger. The curve follows it, and the equation has whole numbers. */
  const [dragged, setDragged] = useState(null);
  const glideRef = useRef(0);
  useEffect(() => () => cancelAnimationFrame(glideRef.current), []);
  /**
   * On phones, dragging the point must not scroll the page. `touch-action` doesn't work on parts of an SVG in
   * all browsers, and React's own onTouchStart can't prevent scrolling.
   */
  const handleRef = useRef(null);
  useEffect(() => {
    const handle = handleRef.current;
    const keepPage = (event) => event.preventDefault();
    handle.addEventListener('touchstart', keepPage, { passive: false });
    return () => handle.removeEventListener('touchstart', keepPage);
  }, []);
  const isSolved = !dragged && center.x === target.x && center.y === target.y;
  const shown = dragged ?? center;

  const move = ({ x, y }) => setCenter({ x: clamp(x, X), y: clamp(y, Y) });
  const drag = ({ clientX, clientY }) => {
    const box = svgRef.current.getBoundingClientRect();
    const x = clamp(((clientX - box.left) / box.width) * 2 * X - X, X);
    const y = clamp(Y - ((clientY - box.top) / box.height) * 2 * Y, Y);
    setDragged({ x, y });
    move({ x: Math.round(x), y: Math.round(y) });
  };
  const stop = () => {
    cancelAnimationFrame(glideRef.current);
    setDragged(null);
  };
  /** After the finger is lifted, the center goes to the whole numbers of the equation. */
  const glide = () => {
    if (!dragged || isMotionReduced()) {
      stop();
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const part = Math.max(0, (now - start) / MOTION.GLIDE_TIME);
      if (part >= 1) {
        setDragged(null);
        return;
      }
      const left = 1 - easeOut(part);
      setDragged({
        x: center.x + (dragged.x - center.x) * left,
        y: center.y + (dragged.y - center.y) * left,
      });
      glideRef.current = requestAnimationFrame(step);
    };
    cancelAnimationFrame(glideRef.current);
    glideRef.current = requestAnimationFrame(step);
  };
  const goNext = () => {
    const next = (index + 1) % PUZZLES.length;
    setIndex(next);
    setCenter(PUZZLES[next].start);
  };

  return (
    <section className={isSolved ? 'puzzle is-solved' : 'puzzle'} aria-label={texts.label}>
      <p className="puzzle-task">{texts.task}</p>
      <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label={texts.plane}>
        <g className="puzzle-grid">
          {LINES.x.map((x) => (
            <path key={x} d={`M${toLeft(x)} 0V${HEIGHT}`} />
          ))}
          {LINES.y.map((y) => (
            <path key={y} d={`M0 ${toTop(y)}H${WIDTH}`} />
          ))}
        </g>
        <Axes />
        {/* The asymptotes, which cross at the center */}
        <path
          className="figure-help"
          d={`M${toLeft(shown.x)} 0V${HEIGHT}M0 ${toTop(shown.y)}H${WIDTH}`}
        />
        <path className="puzzle-curve" d={toPath(k, shown)} />
        {[-offset, offset].map((shift) => {
          const x = target.x + shift;
          const y = target.y + k / shift;
          return (
            <g key={shift} transform={`translate(${toLeft(x)} ${toTop(y)})`}>
              <path className="puzzle-star" d="M0-15 4.4-5.1 15-4.6 6.9 2.3 9.4 12.7 0 7-9.4 12.7-6.9 2.3-15-4.6-4.4-5.1Z" />
            </g>
          );
        })}
        <g
          ref={handleRef}
          className="puzzle-handle"
          tabIndex={0}
          role="button"
          aria-label={`${texts.handle} (${center.x}; ${center.y})`}
          transform={`translate(${toLeft(shown.x)} ${toTop(shown.y)})`}
          onPointerDown={(event) => {
            cancelAnimationFrame(glideRef.current);
            event.currentTarget.setPointerCapture(event.pointerId);
            drag(event);
          }}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && drag(event)}
          onPointerUp={glide}
          onPointerCancel={glide}
          onKeyDown={(event) => {
            const step = STEPS[event.key];
            if (!step) return;
            event.preventDefault();
            stop();
            move({ x: center.x + step.x, y: center.y + step.y });
          }}
        >
          <circle className="puzzle-reach" r="30" />
          <circle className="puzzle-dot" r="11" />
        </g>
      </svg>
      <div className="puzzle-result" role="status">
        <Equation k={k} a={-center.x} b={center.y} />
        {isSolved && (
          <button
            type="button"
            className="button is-dark"
            // Screen readers say that it is solved, because they can't show the green color.
            aria-label={`${texts.solved}։ ${texts.next}`}
            onClick={goNext}
          >
            {texts.next} <FontAwesomeIcon icon={ICONS.NEXT} />
          </button>
        )}
      </div>
    </section>
  );
}
