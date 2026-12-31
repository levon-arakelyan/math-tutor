import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useRef, useState } from 'react';
import { ICONS } from '../config/icons.js';
import { isMotionReduced, MOTION } from '../config/motion.js';
import { AXES, MINUS, PLANE, PUZZLES } from '../config/puzzle.js';
import { TEXTS } from '../content/texts.js';
import { Equation } from './Equation.jsx';

const { X, Y, UNIT, POINTS_PER_UNIT } = PLANE;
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
  ArrowLeft: { h: -1, k: 0 },
  ArrowRight: { h: 1, k: 0 },
  ArrowUp: { h: 0, k: 1 },
  ArrowDown: { h: 0, k: -1 },
};

const toPath = (a, { h, k }) =>
  range(-X * POINTS_PER_UNIT, X * POINTS_PER_UNIT)
    .map((i) => i / POINTS_PER_UNIT)
    .map((x, i) => `${i ? 'L' : 'M'}${toLeft(x)} ${toTop(a * (x - h) ** 2 + k)}`)
    .join('');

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

/** A parabola whose vertex can be dragged, or moved with the arrow keys, until it goes through two stars. */
export function ParabolaPuzzle() {
  const texts = TEXTS.puzzle;
  const svgRef = useRef(null);
  const [index, setIndex] = useState(0);
  const { a, target, offset } = PUZZLES[index];
  const [vertex, setVertex] = useState(PUZZLES[0].start);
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
  const isSolved = !dragged && vertex.h === target.h && vertex.k === target.k;
  const shown = dragged ?? vertex;

  const move = ({ h, k }) => setVertex({ h: clamp(h, X), k: clamp(k, Y) });
  const drag = ({ clientX, clientY }) => {
    const box = svgRef.current.getBoundingClientRect();
    const h = clamp(((clientX - box.left) / box.width) * 2 * X - X, X);
    const k = clamp(Y - ((clientY - box.top) / box.height) * 2 * Y, Y);
    setDragged({ h, k });
    move({ h: Math.round(h), k: Math.round(k) });
  };
  const stop = () => {
    cancelAnimationFrame(glideRef.current);
    setDragged(null);
  };
  /** After the finger is lifted, the vertex goes to the whole numbers of the equation. */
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
        h: vertex.h + (dragged.h - vertex.h) * left,
        k: vertex.k + (dragged.k - vertex.k) * left,
      });
      glideRef.current = requestAnimationFrame(step);
    };
    cancelAnimationFrame(glideRef.current);
    glideRef.current = requestAnimationFrame(step);
  };
  const goNext = () => {
    const next = (index + 1) % PUZZLES.length;
    setIndex(next);
    setVertex(PUZZLES[next].start);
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
        <path className="puzzle-curve" d={toPath(a, shown)} />
        {[-offset, offset].map((shift) => {
          const x = target.h + shift;
          const y = target.k + a * offset ** 2;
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
          aria-label={`${texts.handle} (${vertex.h}; ${vertex.k})`}
          transform={`translate(${toLeft(shown.h)} ${toTop(shown.k)})`}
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
            move({ h: vertex.h + step.h, k: vertex.k + step.k });
          }}
        >
          <circle className="puzzle-reach" r="30" />
          <circle className="puzzle-dot" r="11" />
        </g>
      </svg>
      <div className="puzzle-result" role="status">
        {isSolved ? <strong>{texts.solved}</strong> : <Equation a={a} {...vertex} />}
        {isSolved && (
          <button type="button" className="button is-dark" onClick={goNext}>
            {texts.next} <FontAwesomeIcon icon={ICONS.NEXT} />
          </button>
        )}
      </div>
    </section>
  );
}
