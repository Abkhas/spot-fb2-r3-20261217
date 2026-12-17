// The wall itself: every plate one brick, the hunt's plate ringed in gold, and
// a band label per set with its stars (and its lock rule, if it has one). The
// bricks are atlas-bricks.js and the bands atlas-bands.js.
import { drawBricks } from './atlas-bricks.js';
import { drawBands } from './atlas-bands.js';

/** Draw the bricks and the set bands. */
export function drawWall(ctx, currentIndex) {
  drawBricks(ctx, currentIndex);
  drawBands(ctx);
}
