// The cool fill from the window side is stronger or weaker.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const coolFill = defineKind(FAMILY.shade, 'cool-fill', 'Cool fill', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.8, rect.y + rect.h * 0.4, Math.min(rect.w, rect.h) * 0.45, 200, 0.7, stream.range(0.12, 0.28));
});
