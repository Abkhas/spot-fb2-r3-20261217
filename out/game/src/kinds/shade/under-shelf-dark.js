// The darkness under a shelf is deeper by a measure.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const underShelfDark = defineKind(FAMILY.shade, 'under-shelf-dark', 'Under-shelf dark', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * 0.82, stream.range(8, 14), 22, 0.07, stream.range(0.3, 0.55));
});
