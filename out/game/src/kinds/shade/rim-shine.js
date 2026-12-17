// A vessel's rim shine is brighter or duller.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const rimShine = defineKind(FAMILY.shade, 'rim-shine', 'Rim shine', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * 0.16, stream.range(3, 7), 45, 0.9, stream.range(0.3, 0.7));
});
