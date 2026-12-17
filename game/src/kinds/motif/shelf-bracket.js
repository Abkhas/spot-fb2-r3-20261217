// A kiln shelf's bracket: one support is missing or moved.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const shelfBracket = defineKind(FAMILY.motif, 'shelf-bracket', 'Shelf bracket', (ctx, rect, stream) => {
  const y = rect.y + rect.h * 0.5;
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  ctx.fillStyle = hsl(22, 0.25, 0.3, 0.95);
  ctx.fillRect(x - 3, y, 6, rect.h * 0.28);
  ctx.fillRect(x - 12, y + rect.h * 0.24, 24, 3);
});
