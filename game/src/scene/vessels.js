// The vessels that crowd the shelves: jars, bowls, cups, teapots, bottles and
// stacked plates, each with a body, a glazed belly, a rim shine and a painted
// band. Drawn from a seeded stream so every plate's shelf differs, and every
// vessel returns the rect it occupies so spots can be placed on it.
import { hsl } from '../core/colour.js';
import { GLAZES } from '../core/palette.js';
import { VESSEL_SHAPES, SHAPE_NAMES } from './vessel-shapes.js';
import { paintVesselDetail } from './vessel-detail.js';

/** Draw one vessel standing at (x, baseY); returns {x, y, w, h}. */
export function paintVessel(ctx, stream, x, baseY, maxW, maxH) {
  const shape = stream.pick(SHAPE_NAMES);
  const w = Math.min(maxW, stream.range(26, maxW));
  const h = Math.min(maxH, stream.range(24, maxH));
  const glaze = stream.pick(GLAZES);
  const left = x;
  const top = baseY - h;

  const body = ctx.createLinearGradient(left, 0, left + w, 0);
  body.addColorStop(0, hsl(glaze.h, glaze.s, glaze.l - 0.12));
  body.addColorStop(0.45, hsl(glaze.h, glaze.s, glaze.l + 0.1));
  body.addColorStop(1, hsl(glaze.h, glaze.s, glaze.l - 0.16));
  ctx.fillStyle = body;
  ctx.beginPath();
  VESSEL_SHAPES[shape](ctx, left, top, w, h, baseY);
  ctx.fill();
  if (shape !== 'plate-stack') paintVesselDetail(ctx, stream, left, top, w, h, glaze);
  return { x: left, y: top, w, h };
}
