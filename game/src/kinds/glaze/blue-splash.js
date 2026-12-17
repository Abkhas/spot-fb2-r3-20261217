// A splash of blue overglaze: one dab more.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const blueSplash = defineKind(FAMILY.glaze, 'blue-splash', 'Blue splash', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 215, 0.45, 0.5);
  glazePatch(ctx, rect, stream, 220, 0.4, 0.35);
});
