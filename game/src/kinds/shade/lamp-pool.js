// The pool of light under a lamp is wider or narrower.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const lampPool = defineKind(FAMILY.shade, 'lamp-pool', 'Lamp pool', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.5, rect.y + rect.h * 0.5, Math.min(rect.w, rect.h) * stream.range(0.4, 0.65), 45, 0.92, 0.35);
});
