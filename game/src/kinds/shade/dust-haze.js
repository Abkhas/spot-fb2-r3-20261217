// A haze of dust in the air lightens a corner more or less.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const dustHaze = defineKind(FAMILY.shade, 'dust-haze', 'Dust haze', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * stream.range(0.2, 0.8), rect.y + rect.h * stream.range(0.2, 0.5), Math.min(rect.w, rect.h) * 0.4, 40, 0.85, stream.range(0.15, 0.35));
});
