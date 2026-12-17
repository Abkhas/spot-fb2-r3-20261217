// THE KILN WALL's set bands: one label per set at its first row's brick, with
// its stars beside it, and its lock rule if it has one.
import { THEME, bodyFont } from '../ui/theme.js';
import { SETS, starText, PLATES_PER_SET } from '../records/sets.js';
import { ATLAS } from './atlas-geometry.js';

/** Draw the set labels down the wall's left. */
export function drawBands(ctx) {
  ctx.font = bodyFont(9);
  ctx.textAlign = 'right';
  const pitch = ATLAS.cell + ATLAS.gap;
  SETS.forEach((set, i) => {
    const row = Math.floor((i * PLATES_PER_SET) / ATLAS.cols);
    // A band label sits at its set's first row, inside the wall.
    const y = ATLAS.top + row * pitch + 4;
    ctx.fillStyle = set.locked ? THEME.inkSoft : THEME.ink;
    ctx.fillText(set.name, ATLAS.x - 12, y);
    ctx.fillStyle = THEME.goldDeep;
    ctx.fillText(starText(set.stars), ATLAS.x - 12, y + 10);
    if (set.locked) {
      ctx.fillStyle = THEME.inkSoft;
      ctx.fillText('locked', ATLAS.x - 12, y + 20);
    }
  });
}
