// The giant differences-left counter: the hero number of the footer, in the
// biggest digits the frame holds, with its words under it, and the Warden's
// takings beside it in the lost colour.
import { bodyFont, numberFont, THEME } from './theme.js';

/** Draw the counter at (x, y): the number's baseline at y, its label under it. */
export function drawDifferencesLeft(ctx, x, y, left, taken, total, labelY) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = numberFont(32);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(String(left), x, y);
  const nw = ctx.measureText(String(left)).width;
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('DIFFERENCES LEFT', x, labelY);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`of ${total} on this plate`, x + nw + 10, y - 20);
  if (taken > 0) {
    ctx.font = bodyFont(9, 'bold');
    ctx.fillStyle = THEME.lost;
    ctx.fillText(`${taken} stolen`, x + nw + 10, y - 6);
  }
}
