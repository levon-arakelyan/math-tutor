/**
 * The pictures at the top of the lessons. `plane` is the visible part of a coordinate plane, in units of its
 * axes. `UNIT` and the other sizes are in units of the picture.
 */
export const FIGURE_SIZE = { UNIT: 50, POINTS_PER_UNIT: 20, DOT: 9, LABEL_GAP: 14 };

/** y = x² − 6x + 8. It goes past the numbers of the axes. */
export const PARABOLA = {
  plane: { left: -2, right: 8, bottom: -2, top: 6 },
  getY: (x) => (x - 2) * (x - 4),
  roots: [2, 4],
  vertex: { x: 3, y: -1 },
};

/** The first example of the lesson */
export const VECTOR = {
  plane: { left: -2, right: 8, bottom: -1, top: 7 },
  start: { x: 1, y: 2 },
  end: { x: 4, y: 6 },
  HEAD: { LENGTH: 20, HALF_WIDTH: 8 },
};

/** Columns whose heights are the terms */
export const PROGRESSION = {
  first: 2,
  difference: 3,
  count: 5,
  WIDTH: 500,
  HEIGHT: 400,
  COLUMN: 60,
  GAP: 30,
  /** The height of 1 */
  UNIT: 20,
  /** Below the columns, for their names */
  BOTTOM: 50,
  RADIUS: 4,
};
