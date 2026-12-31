import { FIGURE_SIZE, PARABOLA, PROGRESSION, VECTOR } from '../config/figures.js';
import { AXES, MINUS } from '../config/puzzle.js';
import { TextWithFormulas } from './Formula.jsx';

const { UNIT, POINTS_PER_UNIT, DOT, LABEL_GAP } = FIGURE_SIZE;
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const toText = (value) => String(value).replace('-', MINUS);

/** From the coordinates of a plane to those of its picture */
const getPlace = ({ left, top }) => ({
  toLeft: (x) => (x - left) * UNIT,
  toTop: (y) => (top - y) * UNIT,
});

/** A name with a small number, as x₁ */
const Name = ({ x, y, letter, index, className = '' }) => (
  <text className={`figure-name ${className}`} x={x} y={y}>
    {index ? <tspan className="figure-letter">{letter}</tspan> : letter}
    {index && (
      <tspan className="figure-index" dy="0.35em">
        {index}
      </tspan>
    )}
  </text>
);

/** The grid and the axes, in the style of the puzzle on the first page. `children` are drawn on them. */
function Plane({ plane, label, children }) {
  const { left, right, bottom, top } = plane;
  const { toLeft, toTop } = getPlace(plane);
  const width = (right - left) * UNIT;
  const height = (top - bottom) * UNIT;
  const [x0, y0] = [toLeft(0), toTop(0)];
  const { TICK, ARROW, TEXT_GAP, EDGE_GAP, NAMES } = AXES;
  const xs = range(left + 1, right - 1);
  const ys = range(bottom + 1, top - 1);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <g className="puzzle-grid">
        {xs.map((x) => (
          <path key={x} d={`M${toLeft(x)} 0V${height}`} />
        ))}
        {ys.map((y) => (
          <path key={y} d={`M0 ${toTop(y)}H${width}`} />
        ))}
      </g>
      <path
        className="puzzle-axes"
        d={`M${x0} ${height}V${ARROW.LENGTH}M0 ${y0}H${width - ARROW.LENGTH}`}
      />
      <g className="puzzle-arrows">
        <path d={`M${x0} 0l${ARROW.HALF_WIDTH} ${ARROW.LENGTH}h${-2 * ARROW.HALF_WIDTH}Z`} />
        <path d={`M${width} ${y0}l${-ARROW.LENGTH} ${ARROW.HALF_WIDTH}v${-2 * ARROW.HALF_WIDTH}Z`} />
      </g>
      <g className="puzzle-axes">
        {xs.map((x) => (
          <path key={x} d={`M${toLeft(x)} ${y0 - TICK}v${2 * TICK}`} />
        ))}
        {ys.map((y) => (
          <path key={y} d={`M${x0 - TICK} ${toTop(y)}h${2 * TICK}`} />
        ))}
      </g>
      <g className="puzzle-numbers is-under">
        {xs.filter(Boolean).map((x) => (
          <text key={x} x={toLeft(x)} y={y0 + TEXT_GAP}>
            {toText(x)}
          </text>
        ))}
      </g>
      <g className="puzzle-numbers is-left">
        {ys.filter(Boolean).map((y) => (
          <text key={y} x={x0 - TEXT_GAP} y={toTop(y)}>
            {toText(y)}
          </text>
        ))}
      </g>
      <text className="puzzle-numbers is-under is-left" x={x0 - TEXT_GAP} y={y0 + TEXT_GAP}>
        0
      </text>
      <g className="puzzle-numbers is-name">
        <text x={width - EDGE_GAP} y={y0 + 2 * TEXT_GAP}>
          {NAMES.x}
        </text>
        <text x={x0 - 2 * TEXT_GAP} y={EDGE_GAP}>
          {NAMES.y}
        </text>
      </g>
      {children}
    </svg>
  );
}

function Parabola({ label }) {
  const { plane, getY, roots, vertex } = PARABOLA;
  const { toLeft, toTop } = getPlace(plane);
  const curve = range(plane.left * POINTS_PER_UNIT, plane.right * POINTS_PER_UNIT)
    .map((i) => i / POINTS_PER_UNIT)
    .map((x, i) => `${i ? 'L' : 'M'}${toLeft(x)} ${toTop(getY(x))}`)
    .join('');
  /** The axis of symmetry, without the part with the number of the other axis */
  const axis = `M${toLeft(vertex.x)} 0V${toTop(0)}M${toLeft(vertex.x)} ${toTop(vertex.y)}V${toTop(plane.bottom)}`;
  return (
    <Plane plane={plane} label={label}>
      <path className="figure-help" d={axis} />
      <path className="puzzle-curve" d={curve} />
      <circle className="puzzle-dot" cx={toLeft(vertex.x)} cy={toTop(vertex.y)} r={DOT} />
      {roots.map((x, i) => (
        <g key={x}>
          <circle className="figure-dot" cx={toLeft(x)} cy={toTop(0)} r={DOT} />
          {/* Outside the parabola */}
          <Name
            x={toLeft(x) + (i ? 1 : -1) * 2 * LABEL_GAP}
            y={toTop(0) - LABEL_GAP}
            letter="x"
            index={i + 1}
          />
        </g>
      ))}
    </Plane>
  );
}

function Vector({ label }) {
  const { plane, start, end, HEAD } = VECTOR;
  const { toLeft, toTop } = getPlace(plane);
  const [x1, y1, x2, y2] = [toLeft(start.x), toTop(start.y), toLeft(end.x), toTop(end.y)];
  const width = end.x - start.x;
  const height = end.y - start.y;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const length = Math.hypot(x2 - x1, y2 - y1);
  const middle = { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  return (
    <Plane plane={plane} label={label}>
      <path className="figure-help" d={`M${x1} ${y1}H${x2}V${y2}`} />
      <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
        <path className="puzzle-curve" d={`M0 0H${length - HEAD.LENGTH}`} />
        <path
          className="figure-head"
          d={`M${length} 0l${-HEAD.LENGTH} ${HEAD.HALF_WIDTH}v${-2 * HEAD.HALF_WIDTH}Z`}
        />
      </g>
      <circle className="puzzle-dot" cx={x1} cy={y1} r={DOT} />
      <Name x={x1} y={y1 + 2 * LABEL_GAP} letter={`A(${start.x}; ${start.y})`} />
      <Name x={x2 + LABEL_GAP} y={y2 - LABEL_GAP} letter={`B(${end.x}; ${end.y})`} className="is-after" />
      <Name x={middle.x} y={y1 + 1.5 * LABEL_GAP} letter={width} />
      <Name x={x2 + 1.5 * LABEL_GAP} y={middle.y} letter={height} />
      <Name
        x={middle.x - 1.5 * LABEL_GAP}
        y={middle.y - LABEL_GAP}
        letter={Math.hypot(width, height)}
        className="is-main"
      />
    </Plane>
  );
}

/** Each column is the first term and so many differences on it. */
function Progression({ label }) {
  const { first, difference, count, WIDTH, HEIGHT, COLUMN, GAP, UNIT: ONE, BOTTOM, RADIUS } = PROGRESSION;
  const ground = HEIGHT - BOTTOM;
  const side = (WIDTH - count * COLUMN - (count - 1) * GAP) / 2;
  const columns = range(0, count - 1).map((i) => ({
    number: i + 1,
    left: side + i * (COLUMN + GAP),
    value: first + i * difference,
    blocks: [first, ...Array(i).fill(difference)],
  }));
  const lines = range(1, Math.floor(HEIGHT / UNIT) - 1);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
      <g className="puzzle-grid">
        {lines.map((i) => (
          <path key={i} d={`M0 ${i * UNIT}H${WIDTH}`} />
        ))}
        {range(1, WIDTH / UNIT - 1).map((i) => (
          <path key={i} d={`M${i * UNIT} 0V${HEIGHT}`} />
        ))}
      </g>
      {columns.map(({ number, left, value, blocks }) => (
        <g key={number}>
          {blocks.map((size, i) => {
            const bottom = i ? first + (i - 1) * difference : 0;
            const isNew = i > 0 && i === blocks.length - 1;
            return (
              <g key={i}>
                <rect
                  className={`figure-block ${i === 0 ? 'is-first' : ''} ${isNew ? 'is-new' : ''}`}
                  x={left}
                  y={ground - (bottom + size) * ONE}
                  width={COLUMN}
                  height={size * ONE}
                  rx={RADIUS}
                />
                {isNew && (
                  <text
                    className="figure-name"
                    x={left + COLUMN / 2}
                    y={ground - (bottom + size / 2) * ONE}
                  >
                    +{difference}
                  </text>
                )}
              </g>
            );
          })}
          <text
            className="figure-name is-main"
            x={left + COLUMN / 2}
            y={ground - value * ONE - LABEL_GAP}
          >
            {value}
          </text>
          <Name x={left + COLUMN / 2} y={ground + BOTTOM / 2} letter="a" index={number} />
        </g>
      ))}
      <path className="puzzle-axes" d={`M0 ${ground}H${WIDTH}`} />
    </svg>
  );
}

/** By the ID of the lesson */
const FIGURES = {
  'quadratic-equations': Parabola,
  'coordinates-vectors': Vector,
  'arithmetic-progression': Progression,
};

/** The picture of a lesson, on the same card as the puzzle of the first page */
export function LessonFigure({ id, title, label, result }) {
  const Picture = FIGURES[id];
  return (
    <figure className="puzzle lesson-figure">
      <figcaption className="puzzle-task">
        <TextWithFormulas>{title}</TextWithFormulas>
      </figcaption>
      <Picture label={label} />
      <p className="puzzle-result">
        <span>
          <TextWithFormulas>{result}</TextWithFormulas>
        </span>
      </p>
    </figure>
  );
}
