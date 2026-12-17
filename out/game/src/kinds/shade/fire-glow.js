// The orange glow at a kiln mouth is stronger or weaker.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const fireGlow = defineKind(FAMILY.shade, 'fire-glow', 'Fire glow', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w / 2, rect.y + rect.h * 0.6, Math.min(rect.w, rect.h) * stream.range(0.35, 0.6), 28, 0.55, stream.range(0.25, 0.6));
});
