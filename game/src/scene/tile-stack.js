// A stack of fired tiles by the right kiln foot: four slabs, each a little
// paler. Fixed clutter, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the stack; returns the rect it occupies. */
export function paintTileStack(ctx, stream) {
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = hsl(stream.range(150, 210), 0.25, stream.range(0.45, 0.6));
    ctx.fillRect(350 + i * 2, 368 - i * 4, 22, 4);
  }
  return { x: 348, y: 350, w: 28, h: 24 };
}
