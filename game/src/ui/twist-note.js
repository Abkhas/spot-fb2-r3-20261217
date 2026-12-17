// The twist note: one line under the log naming the kiln heat shimmer, the
// set being hunted, and where the band is right now, so the twist is never a
// mystery the player has to guess at.
import { bodyFont, THEME } from './theme.js';
import { NAMES } from '../records/theme.js';
import { shimmerOffset, SHIMMER_PERIOD } from '../state/shimmer-sweep.js';

/** Draw the note at (x, y), w wide. */
export function drawTwistNote(ctx, x, y, w, elapsed, setName) {
  const where = shimmerOffset(elapsed) < 0.5 ? 'left of the shelf' : 'right of the shelf';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.ember;
  ctx.fillText(`${NAMES.twist}  ·  one pass every ${SHIMMER_PERIOD}s  ·  now ${where}`, x, y);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText(setName, x + w, y);
  ctx.textAlign = 'left';
}
