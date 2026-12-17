// The countdown to the Warden's next theft: the seconds in big digits, red
// below five, with a gauge that drains as the theft comes.

import { bodyFont, titleFont, THEME } from './theme.js';

/** Draw the theft countdown with its gauge, right-aligned at right. */
export function drawTheftGauge(ctx, right, y, h, nextIn, period) {
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText('NEXT THEFT', right, y + 15);
  ctx.font = titleFont(20);
  ctx.fillStyle = nextIn < 5 ? THEME.lost : THEME.goldBright;
  ctx.fillText(`${Math.max(0, Math.ceil(nextIn))}s`, right, y + 33);
  const frac = Math.max(0, Math.min(1, nextIn / period));
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(right - 96, y + h - 9, 96, 3);
  ctx.fillStyle = THEME.ember;
  ctx.fillRect(right - 96, y + h - 9, 96 * frac, 3);
}
