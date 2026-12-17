// A Jun-style dapple: a splash of blue-purple in the glaze.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const junDapple = defineKind(FAMILY.glaze, 'jun-dapple', 'Jun dapple', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 265, 0.5, 0.4);
  glazePatch(ctx, rect, stream, 255, 0.55, 0.25);
});
