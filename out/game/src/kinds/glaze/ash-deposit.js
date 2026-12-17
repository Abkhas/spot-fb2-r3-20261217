// An ash deposit on a glaze is thicker: a stippled pale patch.
import { defineKind, FAMILY } from '../define.js';
import { glazePatch } from './patch.js';

export const ashDeposit = defineKind(FAMILY.glaze, 'ash-deposit', 'Ash deposit', (ctx, rect, stream) => {
  glazePatch(ctx, rect, stream, 40, 0.65, 0.4);
  glazePatch(ctx, rect, stream, 38, 0.7, 0.25);
});
