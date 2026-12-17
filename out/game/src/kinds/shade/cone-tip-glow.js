// The glow at a firing cone's tip is hotter or cooler.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const coneTipGlow = defineKind(FAMILY.shade, 'cone-tip-glow', 'Cone tip glow', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.5, rect.y + rect.h * 0.25, stream.range(4, 9), 30, 0.6, stream.range(0.3, 0.65));
});
