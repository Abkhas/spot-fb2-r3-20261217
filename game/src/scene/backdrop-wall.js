// The workshop's wall: warm plaster above, mottled, with a course of brick
// showing where the plaster has fallen away.
import { PANEL } from './layout.js';
import { hsl } from '../core/colour.js';

/** Paint the wall of one panel. */
export function paintWall(ctx, stream) {
  const { w, h } = PANEL;
  const wall = ctx.createLinearGradient(0, 96, 0, h);
  wall.addColorStop(0, hsl(34, 0.38, 0.62));
  wall.addColorStop(0.55, hsl(30, 0.34, 0.5));
  wall.addColorStop(1, hsl(24, 0.3, 0.36));
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, w, h);
  // Faint plaster mottling, one tone warmer or cooler per patch.
  for (let i = 0; i < 26; i += 1) {
    ctx.fillStyle = hsl(stream.range(26, 40), 0.3, stream.range(0.42, 0.58), stream.range(0.05, 0.12));
    ctx.beginPath();
    ctx.ellipse(stream.range(0, w), stream.range(96, h), stream.range(8, 28), stream.range(5, 16), stream.range(0, 1), 0, Math.PI * 2);
    ctx.fill();
  }
  // A course of brick showing where the plaster has fallen away.
  ctx.fillStyle = hsl(18, 0.35, 0.32, 0.5);
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 10; col += 1) {
      const bw = 40;
      const bx = col * bw + (row % 2) * 20 - 12;
      ctx.fillRect(bx, 250 + row * 18 + stream.range(-1, 1), bw - 4, 14);
    }
  }
}
