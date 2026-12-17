// Compose one plate's workshop from its seed: the backdrop, the kilns, the
// shelves and their vessels, the wheel and the clutter. Returns the canvas
// context, the things drawn (where differences may sit) and the stream, so the
// difference pass can continue from the same seeded state. The shelves are
// compose-shelves.js and the kilns' front compose-kilns.js.
import { createStream } from '../core/random.js';
import { makeCanvas } from '../core/shim.js';
import { PANEL, KILNS } from './layout.js';
import { paintBackdrop } from './backdrop.js';
import { paintKilns, paintWheel, paintCeiling } from './furniture.js';
import { paintSmallStuff } from './small-stuff.js';
import { composeShelves } from './compose-shelves.js';
import { kilnThings } from './compose-kilns.js';

/** Draw the base workshop of a plate; returns {ctx, things, stream}. */
export function composeScene(seed) {
  const stream = createStream(seed, 'scene');
  const { ctx } = makeCanvas(PANEL.w, PANEL.h);
  paintBackdrop(ctx, stream);
  paintCeiling(ctx);
  paintKilns(ctx, KILNS, stream);
  const things = composeShelves(ctx, stream);
  paintWheel(ctx);
  things.push(...paintSmallStuff(ctx, stream));
  kilnThings(things);
  return { ctx, things, stream };
}
