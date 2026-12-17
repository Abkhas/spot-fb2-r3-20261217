// A pall of ash lightens the whole upper corner.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const ashPall = defineKind(FAMILY.shade, 'ash-pall', 'Ash pall', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * stream.range(0.1, 0.4), rect.y + rect.h * stream.range(0.1, 0.4), Math.min(rect.w, rect.h) * 0.55, 35, 0.7, stream.range(0.12, 0.3));
});
