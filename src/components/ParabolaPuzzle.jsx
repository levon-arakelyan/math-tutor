import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRef, useState } from 'react';
import { ICONS } from '../config/icons.js';
import { PLANE, PUZZLES } from '../config/puzzle.js';
import { TEXTS } from '../content/texts.js';
import { Equation } from './Equation.jsx';

const { X, Y, UNIT, POINTS_PER_UNIT } = PLANE;
const WIDTH = 2 * X * UNIT;
const HEIGHT = 2 * Y * UNIT;
const toLeft = (x) => (x + X) * UNIT;
const toTop = (y) => (Y - y) * UNIT;
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const LINES = { x: range(1 - X, X - 1), y: range(1 - Y, Y - 1) };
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

/** A parabola whose vertex can be dragged, or moved with the arrow keys, until it goes through two stars. */
export function ParabolaPuzzle() {
  const texts = TEXTS.puzzle;
  const svgRef = useRef(null);
  const [index, setIndex] = useState(0);
  const { a, target, offset } = PUZZLES[index];
  const [vertex, setVertex] = useState(PUZZLES[0].start);
  /** The exact place under the finger. The curve follows it, and the equation has whole numbers. */
  const [dragged, setDragged] = useState(null);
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
        <path className="puzzle-axes" d={`M${toLeft(0)} ${HEIGHT}V0M0 ${toTop(0)}H${WIDTH}`} />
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
          className="puzzle-handle"
          tabIndex={0}
          role="button"
          aria-label={`${texts.handle} (${vertex.h}; ${vertex.k})`}
          transform={`translate(${toLeft(shown.h)} ${toTop(shown.k)})`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag(event);
          }}
          onPointerMove={(event) => dragged && drag(event)}
          onPointerUp={() => setDragged(null)}
          onPointerCancel={() => setDragged(null)}
          onKeyDown={(event) => {
            const step = STEPS[event.key];
            if (!step) return;
            event.preventDefault();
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
