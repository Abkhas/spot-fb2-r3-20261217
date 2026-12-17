// A copper-red glaze flushes green where it thins: the green patch moves.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const copperGreenFlush = defineKind(FAMILY.glaze, 'copper-green-flush', 'Copper green flush', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 135, 0.4, 0.32);
});
