// A net of fine crackle lines over a rect, seeded so it stays repeatable.
import { hsl } from '../../core/colour.js';

/** A net of fine crackle lines over the rect. */
export function crackleNet(ctx, rect, stream, lines) {
  ctx.strokeStyle = hsl(25, 0.2, 0.2, 0.35);
  ctx.lineWidth = 0.5;
  for (let i = 0; i < lines; i += 1) {
    let x = rect.x + stream.range(0, rect.w);
    let y = rect.y + stream.range(0, rect.h);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 3; s += 1) {
      x += stream.range(-8, 8);
      y += stream.range(-8, 8);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}
