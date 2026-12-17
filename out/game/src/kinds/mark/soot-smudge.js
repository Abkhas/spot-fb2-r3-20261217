// A soot smudge on the kiln wall: a wide soft blot.
import { defineKind, FAMILY } from '../define.js';
import { inkBlob } from './blob.js';

export const sootSmudge = defineKind(FAMILY.mark, 'soot-smudge', 'Soot smudge', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  inkBlob(ctx, x, y, stream.range(4, 8), stream, 210, 0.12, 0.45);
  inkBlob(ctx, x + 3, y + 2, stream.range(2, 5), stream, 210, 0.1, 0.35);
});
