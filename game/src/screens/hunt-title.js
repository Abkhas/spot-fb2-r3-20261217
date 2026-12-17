// The hunt's title block at the left margin, shown when the cover's title
// plate does not want that room.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { NAMES } from '../records/theme.js';

/** Draw the game's title and its subtitle at the left margin. */
export function drawHuntTitle(ctx, margin) {
  ctx.font = titleFont(17);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(NAMES.short, margin, 19);
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('SECOND FIRING  ·  SPOT THE DIFFERENCE', margin, 38);
}
