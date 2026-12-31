/** The part of the plane that is visible, in units of the axes. A branch of the curve has `CURVE_PARTS` parts. */
export const PLANE = { X: 6, Y: 5, UNIT: 40, CURVE_PARTS: 60 };

/**
 * The marks on the axes: a number at every `STEP` units. The others are in units of the picture: half of
 * a tick, the arrows, and the distances of the texts from the axes and from the edges.
 */
export const AXES = {
  STEP: 2,
  TICK: 5,
  ARROW: { LENGTH: 13, HALF_WIDTH: 6 },
  TEXT_GAP: 10,
  EDGE_GAP: 12,
  NAMES: { x: 'x', y: 'y' },
};

/**
 * The puzzles at the top of the page: the center (−a; b) of y = k/(x + a) + b is moved so that the hyperbola goes
 * through two stars. They are `offset` to the left and to the right of the right place, `target`, one on each
 * branch: only then there is one right answer. `offset` divides `k`, so the stars are at whole numbers.
 */
export const PUZZLES = [
  { k: 2, start: { x: -2, y: 1 }, target: { x: 1, y: -1 }, offset: 2 },
  { k: -4, start: { x: 2, y: -1 }, target: { x: -3, y: 1 }, offset: 2 },
  { k: 6, start: { x: -2, y: -2 }, target: { x: 2, y: 2 }, offset: 3 },
];

/** The sign of the numbers on the page. It is longer than a hyphen. */
export const MINUS = '−';
