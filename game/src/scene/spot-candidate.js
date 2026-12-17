// One candidate rect for a difference: pick a drawn thing, size a slip on it,
// and keep the rect only if it stays inside the band, inside the panel, and
// clear of every placed spot. Returns null when the tries run out.
import { overlapArea } from '../core/geom.js';
import { PANEL } from './layout.js';
import { MIN_SIZE, MAX_SIZE, TRIES } from './spot-bounds.js';

/** A candidate rect that overlaps a drawn thing and no placed spot. */
export function findRect(stream, things, placed, band, slip = 1) {
  for (let tries = 0; tries < TRIES; tries += 1) {
    const thing = things[stream.int(0, things.length - 1)];
    const w = Math.min(thing.w, stream.range(MIN_SIZE, MAX_SIZE));
    const h = Math.min(thing.h, stream.range(MIN_SIZE, MAX_SIZE));
    const x = Math.max(band.x, Math.min(thing.x + thing.w - w, thing.x + stream.range(0, Math.max(0, thing.w - w))));
    const y = Math.max(band.y, Math.min(thing.y + thing.h - h, thing.y + stream.range(0, Math.max(0, thing.h - h))));
    const sw = Math.max(MIN_SIZE, Math.round(w * slip));
    const sh = Math.max(MIN_SIZE, Math.round(h * slip));
    const rect = { x, y, w: sw, h: sh };
    if (rect.x < band.x || rect.y < band.y || rect.x + rect.w > band.x + band.w || rect.y + rect.h > band.y + band.h) continue;
    if (overlapArea(rect, { x: 2, y: 2, w: PANEL.w - 4, h: PANEL.h - 4 }) < rect.w * rect.h) continue;
    if (placed.some((other) => overlapArea(rect, other) > 0)) continue;
    return rect;
  }
  return null;
}
