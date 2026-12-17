// The workshop's floor: dark clay below the shelves, with a warm sheen.
import { PANEL } from './layout.js';
import { hsl } from '../core/colour.js';

/** Paint the floor of one panel. */
export function paintFloor(ctx, stream) {
  const { w, h } = PANEL;
  const floor = ctx.createLinearGradient(0, h - 70, 0, h);
  floor.addColorStop(0, hsl(24, 0.28, 0.28));
  floor.addColorStop(1, hsl(20, 0.26, 0.2));
  ctx.fillStyle = floor;
  ctx.fillRect(0, h - 62, w, 62);
  ctx.fillStyle = hsl(30, 0.3, 0.4, 0.25);
  for (let i = 0; i < 12; i += 1) {
    ctx.fillRect(stream.range(0, w), h - 60 + stream.range(0, 56), stream.range(10, 40), 1);
  }
}
