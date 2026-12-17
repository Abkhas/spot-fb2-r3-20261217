// One ash speck lands on a shelf: a small grey fleck.
import { defineKind, FAMILY } from '../define.js';
import { inkBlob } from './blob.js';

export const ashSpeck = defineKind(FAMILY.mark, 'ash-speck', 'Ash speck', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  inkBlob(ctx, x, y, stream.range(1.5, 3.2), stream, 30, 0.35, 0.7);
});
