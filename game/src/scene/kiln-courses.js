// The brick courses on a kiln's face: uneven lines, so the dome reads as fired
// clay and not a flat shape.
import { hsl } from '../core/colour.js';

/** Stroke the courses of one kiln. */
export function paintKilnCourses(ctx, kiln, stream) {
  ctx.strokeStyle = hsl(15, 0.3, 0.22, 0.45);
  ctx.lineWidth = 0.7;
  for (let y = 200; y < 372; y += 9) {
    ctx.beginPath();
    ctx.moveTo(kiln.x + 2, y);
    for (let x = kiln.x + 2; x < kiln.x + kiln.w - 2; x += 18) {
      ctx.lineTo(x, y + stream.range(-0.8, 0.8));
    }
    ctx.stroke();
  }
}
