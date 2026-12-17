// A hairline scratch across a shelf board.
import { defineKind, FAMILY } from '../define.js';
import { inkScratch } from './blob.js';

export const hairlineScratch = defineKind(FAMILY.mark, 'hairline-scratch', 'Hairline scratch', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.1, 0.4);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  const angle = stream.range(-0.4, 0.4);
  inkScratch(ctx, x, y, Math.cos(angle), Math.sin(angle), Math.min(rect.w, rect.h) * stream.range(0.3, 0.6), stream, 15, 0.6);
});
