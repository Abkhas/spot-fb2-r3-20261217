// A fly's speck: two or three tiny dark dots in a cluster.
import { defineKind, FAMILY } from '../define.js';
import { inkBlob } from './blob.js';

export const flySpeck = defineKind(FAMILY.mark, 'fly-speck', 'Fly speck', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * stream.range(0.25, 0.75);
  const n = stream.int(2, 3);
  for (let i = 0; i < n; i += 1) inkBlob(ctx, x + stream.range(-5, 5), y + stream.range(-4, 4), stream.range(0.8, 1.8), stream, 20, 0.15, 0.8);
});
