// Coals under a shelf smoulder brighter or dimmer.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const shelfEmber = defineKind(FAMILY.shade, 'shelf-ember', 'Shelf ember', (ctx, rect, stream) => {
  const n = stream.int(2, 4);
  for (let i = 0; i < n; i += 1) shadePatch(ctx, rect.x + rect.w * (0.25 + i * 0.22), rect.y + rect.h * 0.62, stream.range(4, 9), 18, 0.55, stream.range(0.2, 0.5));
});
