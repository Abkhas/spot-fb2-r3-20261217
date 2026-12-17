// An underglaze blot where the cobalt ran: one dark pool.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const underglazeBlot = defineKind(FAMILY.glaze, 'underglaze-blot', 'Underglaze blot', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 225, 0.28, 0.5);
});
