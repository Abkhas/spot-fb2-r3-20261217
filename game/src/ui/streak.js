// The streak badge: the running multiplier that grows with each find and
// breaks to zero on a miss, drawn as a small gold flame with its number.
import { titleFont, bodyFont, THEME } from './theme.js';

/** Draw the streak badge at (x, y), centred on it. */
export function drawStreak(ctx, x, y, streak, multiplier) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = streak > 0 ? 'rgba(217,164,65,0.25)' : 'rgba(27,19,13,0.3)';
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = streak > 0 ? THEME.gold : 'rgba(217,164,65,0.3)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.font = titleFont(13);
  ctx.fillStyle = streak > 0 ? THEME.goldBright : THEME.inkSoft;
  ctx.fillText(`x${multiplier.toFixed(2)}`, x, y - 1);
  ctx.font = bodyFont(7, 'bold');
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`STREAK ${streak}`, x, y + 10);
}
