// A patch of wall gloom is darker or lighter.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const wallGloom = defineKind(FAMILY.shade, 'wall-gloom', 'Wall gloom', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * stream.range(0.3, 0.7), rect.y + rect.h * stream.range(0.3, 0.7), Math.min(rect.w, rect.h) * stream.range(0.3, 0.55), 22, 0.08, stream.range(0.2, 0.45));
});
