// The crackle in a glaze is denser or sparser.
import { defineKind, FAMILY } from '../define.js';
import { crackleNet } from './patch.js';

export const crackleDensity = defineKind(FAMILY.glaze, 'crackle-density', 'Crackle density', (ctx, rect, stream) => {
  crackleNet(ctx, rect, stream, stream.int(4, 10));
});
