// Compose one plate's workshop from its seed: the backdrop, the kilns, the
// shelves and their vessels, the wheel and the clutter. Returns the canvas
// context, the things drawn (where differences may sit) and the stream, so the
// difference pass can continue from the same seeded state.
import { createStream } from '../core/random.js';
import { makeCanvas } from '../core/shim.js';
import { PANEL, SHELVES, KILNS } from './layout.js';
import { paintBackdrop } from './backdrop.js';
import { paintKilns, paintShelves, paintWheel, paintCeiling } from './furniture.js';
import { paintShelfRow } from './shelf-row.js';
import { paintSmallStuff } from './small-stuff.js';

/** Draw the base workshop of a plate; returns {ctx, things, stream}. */
export function composeScene(seed) {
  const stream = createStream(seed, 'scene');
  const { ctx } = makeCanvas(PANEL.w, PANEL.h);
  paintBackdrop(ctx, stream);
  paintCeiling(ctx);
  paintKilns(ctx, KILNS, stream);
  const things = [];
  for (const shelf of SHELVES) {
    paintShelves(ctx, [shelf]);
    things.push(...paintShelfRow(ctx, stream, shelf));
  }
  paintWheel(ctx);
  things.push(...paintSmallStuff(ctx, stream));
  for (const kiln of KILNS) {
    things.push({ x: kiln.x + 8, y: 200, w: kiln.w - 16, h: 120 });
  }
  return { ctx, things, stream };
}
