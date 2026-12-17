// THE KILN WALL: the whole archive as one wall, one brick per plate, all 2,592
// of them in 48 columns and 54 rows. The wall is painted in bands by set, each
// set's band labelled with its name and its stars; the hunt's plate is marked
// in gold, and the deepest set is shown locked with its unlock rule. The right
// column carries the key and the archive's counts. The geometry is
// atlas-geometry.js, the bricks atlas-wall.js and the column atlas-key.js.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { PLATES_PER_FIRING, FIRINGS, PLATES } from '../records/scale.js';
import { SETS } from '../records/sets.js';
import { NAMES } from '../records/theme.js';
import { drawWall } from './atlas-wall.js';
import { drawKey } from './atlas-key.js';

export { ATLAS, cellRect, plateAt } from './atlas-geometry.js';

/** Draw the atlas over a paper ground. */
export function drawAtlas(ctx, w, h, currentIndex, bestStreak = 0) {
  ctx.fillStyle = THEME.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(20);
  ctx.fillStyle = THEME.ink;
  ctx.fillText(NAMES.atlas, 36, 30);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`${PLATES.toLocaleString('en-US')} plates · ${FIRINGS} firings · ${SETS.length} named sets · every plate one brick`, 36, 50);
  drawWall(ctx, currentIndex);
  drawKey(ctx, bestStreak);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText('[Esc] back to the hunt', w - 36, h - 24);
}
