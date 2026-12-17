// The hunt's progress at the header's right: the percent hunted and its bar.
import { THEME, bodyFont } from '../ui/theme.js';
import { progress } from '../state/run.js';

/** Draw the progress readout, right-aligned at x. */
export function drawHuntProgress(ctx, x, run) {
  const p = progress(run);
  ctx.textAlign = 'right';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText(`${Math.round(p * 100)}% HUNTED`, x, 19);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(x - 140, 28, 140, 5);
  ctx.fillStyle = THEME.gold;
  ctx.fillRect(x - 140, 28, 140 * p, 5);
}
