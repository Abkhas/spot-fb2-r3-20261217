// The workshop's wall and floor: warm plaster above, a dark clay floor below,
// with a soft pool of kiln light. No empty sky: the wall is filled with its
// brick course and a warm vertical gradient so the frame reads bright and dense.
import { PANEL } from './layout.js';
import { hsl } from '../core/colour.js';

/** Paint the wall and floor of one panel. */
export function paintBackdrop(ctx, stream) {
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
  // The floor: dark clay, with a warm sheen.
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
