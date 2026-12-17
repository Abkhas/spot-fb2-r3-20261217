// One medallion: a fired seal, filled gold with a star when won and hollow when
// not.
import { THEME } from './theme.js';
import { drawMedallionStar } from './medallion-star.js';

/** Draw one seal at (cx, cy), radius r, won or not. */
export function drawMedallion(ctx, cx, cy, r, won) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = won ? THEME.gold : 'rgba(27,19,13,0.5)';
  ctx.fill();
  ctx.strokeStyle = won ? THEME.goldBright : 'rgba(217,164,65,0.35)';
  ctx.lineWidth = won ? 1.4 : 1;
  ctx.stroke();
  if (won) {
    ctx.fillStyle = THEME.ink;
    drawMedallionStar(ctx, cx, cy, r);
  }
}
