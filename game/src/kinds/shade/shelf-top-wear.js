// The worn shine on a shelf top is brighter where hands rest.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const shelfTopWear = defineKind(FAMILY.shade, 'shelf-top-wear', 'Shelf top wear', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * 0.42, stream.range(2, 5), 45, 0.85, stream.range(0.2, 0.5));
});
