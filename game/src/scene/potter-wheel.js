// The potter's wheel at the foot of the workshop: a wheel head, its base and
// the pedestal between them. Fixed scenery.
import { WHEEL } from './layout.js';
import { hsl } from '../core/colour.js';

/** Paint the wheel. */
export function paintWheel(ctx) {
  ctx.fillStyle = hsl(22, 0.25, 0.22);
  ctx.beginPath();
  ctx.ellipse(WHEEL.x + WHEEL.w / 2, WHEEL.y + 10, WHEEL.w / 2, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(28, 0.28, 0.32);
  ctx.beginPath();
  ctx.ellipse(WHEEL.x + WHEEL.w / 2, WHEEL.y + 6, WHEEL.w / 2 - 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(30, 0.3, 0.44);
  ctx.fillRect(WHEEL.x + WHEEL.w / 2 - 8, WHEEL.y + 10, 16, 22);
  ctx.fillStyle = hsl(25, 0.3, 0.2);
  ctx.fillRect(WHEEL.x + WHEEL.w / 2 - 20, WHEEL.y + 30, 40, 5);
}
