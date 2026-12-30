/** The part of the plane that is visible, in units of the axes */
export const PLANE = { X: 6, Y: 5, UNIT: 40, POINTS_PER_UNIT: 10 };

/**
 * The puzzles at the top of the page: the vertex of y = a(x − h)² + k is moved so that the curve goes
 * through two stars. They are `offset` to the left and to the right of the right place (h; k).
 */
export const PUZZLES = [
  { a: 1, start: { h: -2, k: 1 }, target: { h: 2, k: -3 }, offset: 2 },
  { a: -1, start: { h: 2, k: 0 }, target: { h: -3, k: 4 }, offset: 2 },
  { a: 0.5, start: { h: -3, k: 2 }, target: { h: 1, k: -4 }, offset: 4 },
];
