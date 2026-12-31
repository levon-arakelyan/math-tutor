/** The animations that need a script. The durations of the others are in styles/tokens.css. */
export const MOTION = {
  /** Something appears when it is this far above the bottom of the window. */
  REVEAL_MARGIN: '0px 0px -10% 0px',
  /** How long the center of the hyperbola goes to the nearest whole numbers, in milliseconds */
  GLIDE_TIME: 180,
  REDUCED: '(prefers-reduced-motion: reduce)',
};

export const isMotionReduced = () => window.matchMedia(MOTION.REDUCED).matches;
