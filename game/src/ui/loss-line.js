// The exact losses under the decision cards: a wrong tap costs its seconds, a
// blind miss its own, and either breaks the streak.
import { bodyFont, THEME } from './theme.js';

/** Draw the loss line at (x, y). */
export function drawLossLine(ctx, x, y, wrongLoss, blindLoss) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.lost;
  ctx.fillText(`a wrong tap -${wrongLoss}s  ·  a blind miss -${blindLoss}s  ·  either breaks the streak`, x + 2, y);
}
