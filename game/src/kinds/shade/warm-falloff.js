// The warm falloff from the kiln fades sooner or later.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const warmFalloff = defineKind(FAMILY.shade, 'warm-falloff', 'Warm falloff', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.2, rect.y + rect.h * 0.5, Math.min(rect.w, rect.h) * stream.range(0.35, 0.7), 25, 0.5, stream.range(0.12, 0.3));
});
