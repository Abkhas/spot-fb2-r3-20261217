// The rival banner: a pill with the rival's name and the seconds until it takes
// the next unfound slip. Drawn at the top of the hunt, 400 by 60 at most.
import { bodyFont, titleFont, THEME } from './theme.js';
import { pill } from './shapes.js';

/** Draw the rival pill centred at x. */
export function drawRivalPill(ctx, x, y, w, h, name, nextIn, period) {
  w = Math.min(400, w);
  h = Math.min(60, h);
  pill(ctx, x, y, w, h);
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, 'rgba(58,30,18,0.92)');
  fill.addColorStop(1, 'rgba(27,19,13,0.92)');
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // A small rival mark: two crossed kiln staves.
  ctx.strokeStyle = THEME.ember;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + h / 2 - 8);
  ctx.lineTo(x + 30, y + h / 2 + 8);
  ctx.moveTo(x + 30, y + h / 2 - 8);
  ctx.lineTo(x + 18, y + h / 2 + 8);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('RIVAL HUT ON THIS PLATE', x + 40, y + 15);
  ctx.font = titleFont(16);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(name, x + 40, y + 32);
  // The countdown to the next theft, and its gauge.
  const right = x + w - 16;
  ctx.textAlign = 'right';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText('NEXT SLIP', right, y + 15);
  ctx.font = titleFont(18);
  ctx.fillStyle = nextIn < 8 ? THEME.lost : THEME.goldBright;
  ctx.fillText(`${Math.max(0, Math.ceil(nextIn))}s`, right, y + 32);
  const frac = Math.max(0, Math.min(1, nextIn / period));
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(right - 90, y + h - 12, 90, 3);
  ctx.fillStyle = THEME.ember;
  ctx.fillRect(right - 90, y + h - 12, 90 * frac, 3);
}
