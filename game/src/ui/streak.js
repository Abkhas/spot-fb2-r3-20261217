// The streak badge: the running multiplier of the x1 -> x2 -> x3 -> x5 ladder,
// its tier named, drawn as a small gold flame with its number.
import { titleFont, bodyFont, THEME } from './theme.js';
import { streakTier } from '../state/streak-tiers.js';

/** Draw the streak badge centred at (x, y), r its radius. */
export function drawStreak(ctx, x, y, r, streak, multiplier) {
  const tier = streakTier(streak);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = streak > 0 ? 'rgba(217,164,65,0.25)' : 'rgba(27,19,13,0.3)';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = streak > 0 ? THEME.gold : 'rgba(217,164,65,0.3)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.font = titleFont(15);
  ctx.fillStyle = streak > 0 ? THEME.goldBright : THEME.inkSoft;
  ctx.fillText(`x${multiplier}`, x, y - 2);
  ctx.font = bodyFont(7, 'bold');
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(tier.name.toUpperCase(), x, y + 11);
}
