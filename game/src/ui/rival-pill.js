// THE CRACK WARDEN's banner: a dark pill with the cracked-ring mark, the
// rival's name and what it is doing. drawRivalPill draws the whole banner. The
// name is rival-name.js, the mark warden-mark.js, the gauge theft-gauge.js.
import { THEME } from './theme.js';
import { pill } from './shapes.js';
import { drawWardenMark } from './warden-mark.js';
import { drawTheftGauge } from './theft-gauge.js';
import { drawRivalName } from './rival-name.js';

/** Draw the rival banner at (x, y). */
export function drawRivalPill(ctx, x, y, w, h, nextIn, period) {
  w = Math.min(400, w);
  h = Math.min(60, h);
  pill(ctx, x, y, w, h);
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, 'rgba(58,30,18,0.94)');
  fill.addColorStop(1, 'rgba(27,19,13,0.94)');
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  drawWardenMark(ctx, x + 26, y + h / 2);
  drawRivalName(ctx, x + 46, y, h);
  drawTheftGauge(ctx, x + w - 16, y, h, nextIn, period);
}
