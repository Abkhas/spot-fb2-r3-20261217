// The kiln's bulk throws a shadow across the floor: longer or shorter.
import { defineKind, FAMILY } from '../define.js';
import { shadeBand } from './band.js';

export const kilnShadow = defineKind(FAMILY.shade, 'kiln-shadow', 'Kiln shadow', (ctx, rect, stream) => {
  shadeBand(ctx, rect, rect.y + rect.h * 0.55, stream.range(10, 20), 25, 0.06, stream.range(0.2, 0.45));
});
