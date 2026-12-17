// A fleck of raw clay stuck to a fired piece: a pale rusty spot.
import { defineKind, FAMILY } from '../define.js';
import { inkBlob } from './blob.js';

export const clayFleck = defineKind(FAMILY.mark, 'clay-fleck', 'Clay fleck', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * stream.range(0.25, 0.75);
  inkBlob(ctx, x, y, stream.range(1.5, 3.4), stream, 24, 0.55, 0.75);
});
