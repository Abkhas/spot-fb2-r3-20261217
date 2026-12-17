// The light on a jar's belly is shifted: the highlight sits higher or lower.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const bellyLight = defineKind(FAMILY.shade, 'belly-light', 'Belly light', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * stream.range(0.35, 0.65), rect.y + rect.h * stream.range(0.3, 0.75), Math.min(rect.w, rect.h) * 0.3, 45, 0.88, 0.4);
});
