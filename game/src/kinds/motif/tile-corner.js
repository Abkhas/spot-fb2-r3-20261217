// A floor tile's corner chip: the corner is cut away or whole.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const tileCorner = defineKind(FAMILY.motif, 'tile-corner', 'Tile corner', (ctx, rect, stream) => {
  const size = stream.range(4, 9);
  ctx.fillStyle = hsl(24, 0.28, 0.26);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.3, rect.y + rect.h * 0.3);
  ctx.lineTo(rect.x + rect.w * 0.3 + size, rect.y + rect.h * 0.3);
  ctx.lineTo(rect.x + rect.w * 0.3, rect.y + rect.h * 0.3 + size);
  ctx.closePath();
  ctx.fill();
});
