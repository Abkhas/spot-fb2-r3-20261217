// The shadow under a shelf board is deeper or shallower.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const shelfShadow = defineKind(FAMILY.shade, 'shelf-shadow', 'Shelf shadow', (ctx, rect, stream) => {
  const h = stream.range(6, 16);
  shadeBand(ctx, rect, rect.y + rect.h * 0.7, h, 25, 0.1, stream.range(0.25, 0.5));
});
