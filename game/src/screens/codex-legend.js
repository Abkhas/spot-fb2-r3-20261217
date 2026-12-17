// The codex's family legend: one colour swatch and name per family, laid left
// to right under the title.
import { THEME, bodyFont } from '../ui/theme.js';
import { KINDS_BY_FAMILY } from '../kinds/catalog.js';
import { FAMILY_COLOUR } from '../ui/family-colour.js';

/** Draw the legend from lx across the header. */
export function drawCodexLegend(ctx, lx, y) {
  for (const family of Object.keys(KINDS_BY_FAMILY)) {
    ctx.fillStyle = FAMILY_COLOUR[family];
    ctx.fillRect(lx, y, 7, 7);
    ctx.font = bodyFont(9, 'bold');
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(family, lx + 11, y + 8);
    lx += 11 + ctx.measureText(family).width + 16;
  }
}
