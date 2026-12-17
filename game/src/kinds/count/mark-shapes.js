// The shapes a countable mark can take: dot, ring, square, dash, star, petal,
// tick, triangle. Each draws one mark of radius r at (x, y) in the current
// fill or stroke style. One shape per file, gathered here by name.
import { markDot } from './mark-dot.js';
import { markRing } from './mark-ring.js';
import { markSquare } from './mark-square.js';
import { markDash } from './mark-dash.js';
import { markStar } from './mark-star.js';
import { markPetal } from './mark-petal.js';
import { markTick } from './mark-tick.js';
import { markTriangle } from './mark-triangle.js';

/** The mark shapes by name. */
export const MARK_SHAPES = {
  dot: markDot,
  ring: markRing,
  square: markSquare,
  dash: markDash,
  star: markStar,
  petal: markPetal,
  tick: markTick,
  triangle: markTriangle,
};
