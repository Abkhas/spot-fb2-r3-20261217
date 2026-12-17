// Celadon gathers in a hollow of the glaze: the pool is deeper.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const celadonPool = defineKind(FAMILY.glaze, 'celadon-pool', 'Celadon pool', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 170, 0.35, 0.55);
});
