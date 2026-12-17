// The chimney above a kiln's dome.
import { hsl } from '../core/colour.js';

/** Paint one kiln's chimney. */
export function paintKilnChimney(ctx, kiln) {
  ctx.fillStyle = hsl(18, 0.3, 0.26);
  ctx.fillRect(kiln.x + kiln.w * 0.38, 158, kiln.w * 0.24, 16);
}
