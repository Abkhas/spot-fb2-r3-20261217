// The Warden's mark: a cracked ring, the ring broken and a zigzag crack across
// it, drawn in ember.

import { THEME } from './theme.js';

/** Draw the cracked-ring mark centred at (mx, my). */
export function drawWardenMark(ctx, mx, my) {
  ctx.strokeStyle = THEME.ember;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(mx, my, 11, 0.6, Math.PI * 2 - 0.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx + 5, my - 10);
  ctx.lineTo(mx + 1, my - 2);
  ctx.lineTo(mx + 7, my + 2);
  ctx.lineTo(mx + 3, my + 10);
  ctx.stroke();
}
