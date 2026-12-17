// The slips counter: found of all, with the rival's takings in the lost colour,
// so the player reads the plate's state at a glance.
import { bodyFont, numberFont, THEME } from './theme.js';

/** Draw the counter, e.g. "SLIPS 9 / 14" with "2 taken" beside it. */
export function drawCounter(ctx, x, y, found, taken, total) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText('SLIPS', x, y);
  const w = ctx.measureText('SLIPS ').width;
  ctx.font = numberFont(20);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(`${found}`, x + w, y + 1);
  ctx.font = bodyFont(11);
  ctx.fillStyle = THEME.inkSoft;
  const w2 = ctx.measureText(`${found}`).width;
  ctx.fillText(` / ${total}`, x + w + w2, y + 2);
  if (taken > 0) {
    ctx.font = bodyFont(10, 'bold');
    ctx.fillStyle = THEME.lost;
    ctx.fillText(`${taken} taken`, x + w + w2 + 40, y + 1);
  }
}
