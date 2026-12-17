// A pool of oxblood glaze gathers lower or higher on a vessel.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const oxbloodPool = defineKind(FAMILY.glaze, 'oxblood-pool', 'Oxblood pool', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 355, 0.3, 0.5);
});
