// A celadon cloud drifts across a vessel's side.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const celadonCloud = defineKind(FAMILY.glaze, 'celadon-cloud', 'Celadon cloud', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 150, 0.5, 0.45);
  glazePatch(ctx, rect, stream, 150, 0.55, 0.3);
});
