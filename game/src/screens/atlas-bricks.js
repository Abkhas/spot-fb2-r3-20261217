// THE KILN WALL's bricks: every plate one brick, 2,592 of them, the hunt's
// plate ringed in gold.
import { THEME } from '../ui/theme.js';
import { PLATE_RECORDS } from '../records/plate-catalogue.js';
import { cellRect } from './atlas-geometry.js';
import { brickColour } from './atlas-colours.js';

/** Draw the bricks, marking the current plate. */
export function drawBricks(ctx, currentIndex) {
  PLATE_RECORDS.forEach((record) => {
    const r = cellRect(record.index);
    const current = record.index === currentIndex;
    ctx.fillStyle = brickColour(record.index, currentIndex);
    ctx.fillRect(r.x, r.y, r.w, r.h);
    if (current) {
      ctx.strokeStyle = THEME.ink;
      ctx.lineWidth = 1;
      ctx.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    }
  });
}
