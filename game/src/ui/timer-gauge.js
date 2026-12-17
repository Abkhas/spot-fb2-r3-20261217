// The firing clock's gauge: a bar that empties as the firing cools, red when
// the hunt is nearly out.
import { THEME } from './theme.js';

/** Draw the gauge at (gx, gy), gw wide, 5 tall, left as a 0..1 fraction. */
export function drawTimerGauge(ctx, gx, gy, gw, left) {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(gx, gy, gw, 5);
  ctx.fillStyle = left < 0.2 ? THEME.lost : THEME.gold;
  ctx.fillRect(gx, gy, gw * left, 5);
}
