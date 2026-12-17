// THE FIRING CLOCK's pill: the rounded box with its name, its big digits, its
// plate name and its cooling gauge. The digits are clock-text.js and the gauge
// timer-gauge.js.
import { bodyFont, numberFont, THEME } from './theme.js';
import { pill } from './shapes.js';
import { NAMES } from '../records/theme.js';
import { clockText } from './clock-text.js';
import { drawTimerGauge } from './timer-gauge.js';

/** Draw the timer pill, w wide and h tall, with the plate's name on its right. */
export function drawTimerPill(ctx, x, y, w, h, seconds, total, plateName, plateLine) {
  pill(ctx, x, y, w, h);
  ctx.fillStyle = 'rgba(27,19,13,0.55)';
  ctx.fill();
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText(NAMES.timer, x + 14, y + 13);
  // The digits: 28px, the biggest text in the header.
  ctx.font = numberFont(28);
  ctx.fillStyle = seconds < 30 ? THEME.lost : THEME.paper;
  ctx.fillText(clockText(seconds), x + 14, y + h / 2 + 8);
  const left = Math.max(0, Math.min(1, seconds / total));
  drawTimerGauge(ctx, x + 104, y + h - 15, w - 118, left);
  ctx.textAlign = 'right';
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText(plateName, x + w - 14, y + 15);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(plateLine, x + w - 14, y + 30);
}
