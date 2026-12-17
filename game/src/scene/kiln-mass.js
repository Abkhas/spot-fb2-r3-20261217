// The domed brick mass of one kiln, with a warm gradient across its face.
import { hsl } from '../core/colour.js';

/** Paint one kiln's dome. */
export function paintKilnMass(ctx, kiln) {
  const body = ctx.createLinearGradient(kiln.x, 0, kiln.x + kiln.w, 0);
  body.addColorStop(0, hsl(20, 0.36, 0.34));
  body.addColorStop(0.5, hsl(22, 0.38, 0.42));
  body.addColorStop(1, hsl(18, 0.34, 0.28));
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(kiln.x, 372);
  ctx.lineTo(kiln.x, 196);
  ctx.quadraticCurveTo(kiln.x + kiln.w / 2, 150, kiln.x + kiln.w, 196);
  ctx.lineTo(kiln.x + kiln.w, 372);
  ctx.closePath();
  ctx.fill();
}
