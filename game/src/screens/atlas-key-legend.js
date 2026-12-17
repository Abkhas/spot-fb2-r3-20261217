// THE KILN WALL's key column, the colour legend: the hunt's plate in gold, the
// rest of the archive in clay.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';

/** Draw the key's legend under the count. */
export function drawKeyLegend(ctx, kx) {
  ctx.font = titleFont(13);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillText('THE KEY', kx, 190);
  ctx.fillStyle = THEME.gold;
  ctx.fillRect(kx, 202, 10, 10);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('this plate', kx + 18, 208);
  ctx.fillStyle = 'rgba(42,28,18,0.45)';
  ctx.fillRect(kx, 220, 10, 10);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('in the archive', kx + 18, 226);
}
