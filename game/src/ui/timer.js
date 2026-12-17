// THE FIRING CLOCK: the named countdown, its seconds as mm:ss in big digits,
// a gauge that empties as the firing cools, and the plate's name beside it, so
// one pill carries the whole clock of the hunt. The pill itself is
// timer-pill.js.
import { drawTimerPill } from './timer-pill.js';

export { clockText } from './clock-text.js';

/** Draw the named countdown timer in a pill, w wide and h tall. */
export function drawTimer(ctx, x, y, w, h, seconds, total, plateName, plateLine) {
  drawTimerPill(ctx, x, y, w, h, seconds, total, plateName, plateLine);
}
