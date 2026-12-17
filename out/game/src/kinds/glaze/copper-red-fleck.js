// A copper-red fleck in a glaze: one more patch of red.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const copperRedFleck = defineKind(FAMILY.glaze, 'copper-red-fleck', 'Copper-red fleck', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 5, 0.42, 0.55);
});
