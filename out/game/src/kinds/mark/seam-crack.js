// A seam crack where two coils of clay meet: a short zigzag.
import { defineKind, FAMILY } from '../define.js';
import { inkScratch } from './blob.js';

export const seamCrack = defineKind(FAMILY.mark, 'seam-crack', 'Seam crack', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.6);
  const y = rect.y + rect.h * stream.range(0.2, 0.6);
  const down = stream.chance(0.5) ? 1 : -1;
  inkScratch(ctx, x, y, 0.35, down, stream.range(10, 18), stream, 20, 0.65);
});
