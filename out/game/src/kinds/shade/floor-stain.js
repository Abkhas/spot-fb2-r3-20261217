// A stain on the workshop floor is a little wider.
import { defineKind, FAMILY } from '../define.js';
import { shadePatch } from './band.js';

export const floorStain = defineKind(FAMILY.shade, 'floor-stain', 'Floor stain', (ctx, rect, stream) => {
  shadePatch(ctx, rect.x + rect.w * 0.5, rect.y + rect.h * 0.8, rect.w * stream.range(0.2, 0.38), 30, 0.12, 0.35);
});
