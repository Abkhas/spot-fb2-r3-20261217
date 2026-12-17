// One dip of glaze runs deeper on a vessel's side: the tone is darker.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const glazeDepth = defineKind(FAMILY.shade, 'glaze-depth', 'Glaze depth', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * stream.range(0.35, 0.6), stream.range(8, 18), 150, 0.35, stream.range(0.2, 0.5));
});
