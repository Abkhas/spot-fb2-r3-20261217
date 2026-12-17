// A porcelain cup is more or less translucent where light passes through.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const vesselTranslucence = defineKind(FAMILY.shade, 'vessel-translucence', 'Translucence', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.5, rect.y + rect.h * 0.45, Math.min(rect.w, rect.h) * 0.28, 45, 0.95, stream.range(0.3, 0.65));
});
