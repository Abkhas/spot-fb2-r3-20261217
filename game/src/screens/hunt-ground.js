// The hunt's ground: the dark workshop ink with its warm top band, filling the
// whole frame behind everything.
import { THEME } from '../ui/theme.js';
import { FRAME } from './frame-geometry.js';

/** Fill the frame with the hunt's ground. */
export function drawHuntGround(ctx) {
  const bg = ctx.createLinearGradient(0, 0, 0, FRAME.h);
  bg.addColorStop(0, '#241812');
  bg.addColorStop(0.6, THEME.night);
  bg.addColorStop(1, '#120c08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, FRAME.w, FRAME.h);
  ctx.fillStyle = 'rgba(217,164,65,0.35)';
  ctx.fillRect(0, FRAME.header - 1, FRAME.w, 1);
}
