// THE CRACK WARDEN's name and what it is doing, in the banner's pill.
import { bodyFont, titleFont, THEME } from './theme.js';
import { NAMES } from '../records/theme.js';

/** Draw the rival's doing-line and name at (x, y), in a pill h tall. */
export function drawRivalName(ctx, x, y, h) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.ember;
  ctx.fillText(NAMES.rivalDoing, x, y + 16);
  ctx.font = titleFont(17);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(NAMES.rival, x, y + 36);
}
