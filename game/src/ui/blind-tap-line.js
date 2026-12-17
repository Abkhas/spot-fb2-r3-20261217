// The blind tap's expected value as a number, with what it means in a line,
// so a guess is priced before it is made.
import { bodyFont, THEME } from './theme.js';

/** Draw the blind-tap line at (x, y). */
export function drawBlindTap(ctx, x, y, ev) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.lost;
  ctx.fillText(`BLIND TAP  EV ${ev >= 0 ? '+' : ''}${ev.toFixed(1)}`, x, y + 7);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(ev < 0 ? 'a guess pays less than it costs' : 'the last slip: a hit for sure', x, y + 17);
}
