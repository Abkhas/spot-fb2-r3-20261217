// An iron spot: a rust-coloured freckle in the glaze.
import { defineKind, FAMILY } from '../define.js';
import { inkBlob } from './blob.js';

export const ironSpot = defineKind(FAMILY.mark, 'iron-spot', 'Iron spot', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  inkBlob(ctx, x, y, stream.range(1.2, 3), stream, 14, 0.38, 0.8);
  inkBlob(ctx, x + 1.5, y - 1, stream.range(0.6, 1.5), stream, 10, 0.3, 0.6);
});
