// The warm bounce light on a vessel's dark side is stronger.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const kilnBounce = defineKind(FAMILY.shade, 'kiln-bounce', 'Kiln bounce', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * stream.range(0.55, 0.75), stream.range(6, 12), 30, 0.5, stream.range(0.2, 0.45));
});
