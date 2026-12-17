// The hunt's header: the game's title at the left margin (unless the cover's
// title plate wants that room), THE FIRING CLOCK in the centre, and the hunt's
// progress at the right. The title is hunt-title.js and the progress
// hunt-progress.js.
import { drawTimer } from '../ui/timer.js';
import { secondsLeft, START_SECONDS } from '../state/run.js';
import { PLATES } from '../records/scale.js';
import { tierOf } from '../records/tiers.js';
import { drawHuntTitle } from './hunt-title.js';
import { drawHuntProgress } from './hunt-progress.js';

/** Draw the header across w. */
export function drawHuntHeader(ctx, w, margin, run, plateName, plateIndex, showTitle) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (showTitle) drawHuntTitle(ctx, margin);
  drawTimer(ctx, 318, 7, 388, 44, secondsLeft(run), START_SECONDS, plateName, `Plate ${plateIndex + 1} of ${PLATES.toLocaleString('en-US')}  ·  ${tierOf(plateIndex).name}`);
  drawHuntProgress(ctx, w - margin, run);
}
