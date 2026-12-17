// The countdown timer: a named hourglass pill with the seconds left as mm:ss,
// a gauge that empties as the time goes, the plate's name, and the rival's
// next-theft countdown, so one pill carries the whole clock of the hunt.
import { bodyFont, numberFont, THEME } from './theme.js';
import { pill } from './shapes.js';

/** Seconds as mm:ss. */
export function clockText(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

/** Draw the named countdown timer in a pill. */
export function drawTimer(ctx, x, y, w, seconds, total, plateName, rivalName, rivalIn) {
  pill(ctx, x, y, w, 40);
  ctx.fillStyle = 'rgba(27,19,13,0.55)';
  ctx.fill();
  ctx.strokeStyle = THEME.goldDeep;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = bodyFont(8, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('HOURGLASS', x + 12, y + 11);
  ctx.font = numberFont(18);
  ctx.fillStyle = seconds < 30 ? THEME.lost : THEME.paper;
  ctx.fillText(clockText(seconds), x + 12, y + 27);
  const left = Math.max(0, Math.min(1, seconds / total));
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(x + 74, y + 22, w - 86, 4);
  ctx.fillStyle = left < 0.2 ? THEME.lost : THEME.gold;
  ctx.fillRect(x + 74, y + 22, (w - 86) * left, 4);
  ctx.textAlign = 'right';
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(plateName, x + w - 12, y + 11);
  ctx.font = bodyFont(8, 'bold');
  ctx.fillStyle = THEME.ember;
  ctx.fillText(`${rivalName} · next ${Math.max(0, Math.ceil(rivalIn))}s`, x + w - 12, y + 31);
}
