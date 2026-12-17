// THE KILN WALL's key column, the giant plate count and its caption.
import { THEME, titleFont, numberFont } from '../ui/theme.js';
import { PLATES } from '../records/scale.js';
import { ATLAS } from './atlas-geometry.js';

/** Draw the giant plate count at the wall's right. */
export function drawKeyCount(ctx, kx) {
  ctx.textAlign = 'left';
  ctx.font = numberFont(40);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillText(PLATES.toLocaleString('en-US'), kx, 120);
  ctx.font = titleFont(16);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('PLATES', kx, 152);
}
