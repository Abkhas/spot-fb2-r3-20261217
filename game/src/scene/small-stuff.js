// The small fixed things that fill the corners: tongs, a broom, a coil of
// wadding, a glaze bucket, a stool, a tile stack. Each painter lives in its own
// file and returns the rect it occupies; this one gathers them so the composer
// has one call, and the rects add to the pool of things a difference may sit on.
import { paintTongs } from './hanging-tongs.js';
import { paintBroom } from './broom.js';
import { paintWaddingCoil } from './wadding-coil.js';
import { paintGlazeBucket } from './glaze-bucket.js';
import { paintStool } from './potter-stool.js';
import { paintTileStack } from './tile-stack.js';

/** Paint the corner clutter; returns the rects it drew. */
export function paintSmallStuff(ctx, stream) {
  return [
    paintTongs(ctx),
    paintBroom(ctx),
    paintWaddingCoil(ctx),
    paintGlazeBucket(ctx),
    paintStool(ctx),
    paintTileStack(ctx, stream),
  ];
}
