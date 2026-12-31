/** The part of the plane that is visible, in units of the axes */
export const PLANE = { X: 6, Y: 5, UNIT: 40, POINTS_PER_UNIT: 10 };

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
 * The puzzles at the top of the page: the vertex of y = a(x − h)² + k is moved so that the curve goes
 * through two stars. They are `offset` to the left and to the right of the right place (h; k).
 */
export const PUZZLES = [
  { a: 1, start: { h: -2, k: 1 }, target: { h: 2, k: -3 }, offset: 2 },
  { a: -1, start: { h: 2, k: 0 }, target: { h: -3, k: 4 }, offset: 2 },
  { a: 0.5, start: { h: -3, k: 2 }, target: { h: 1, k: -4 }, offset: 4 },
];

/** The sign of the numbers on the page. It is longer than a hyphen. */
export const MINUS = '−';
