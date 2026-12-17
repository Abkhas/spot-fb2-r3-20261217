// The shadow at a vessel's foot is darker or lighter.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const footDark = defineKind(FAMILY.shade, 'foot-dark', 'Foot dark', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * 0.78, stream.range(5, 11), 25, 0.08, stream.range(0.3, 0.6));
});
