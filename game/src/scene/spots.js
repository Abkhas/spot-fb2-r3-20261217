// Choosing and placing a plate's differences: pick distinct kinds in a seeded
// order, and for each pick a spot inside the difference band that overlaps a
// drawn thing (never empty wall) and no other spot. When no candidate is free
// the band is relaxed outward; a plate that still cannot place its full count
// throws, and the validator fails on that, so a short plate never ships.
import { DIFF_BAND, PANEL } from './layout.js';
import { ALL_KINDS } from '../kinds/catalog.js';
import { overlapArea } from '../core/geom.js';

/** The smallest rect a difference may be drawn in. */
const MIN_SIZE = 20;
const MAX_SIZE = 34;

/** How many tries each difference gets before the band is relaxed. */
const TRIES = 160;

/** Pick `count` distinct kinds, in seeded order, preferring unseen ones. */
export function pickKinds(stream, count, seen) {
  const picked = [];
  const pool = [...ALL_KINDS];
  for (let i = 0; i < count; i += 1) {
    // Prefer a kind this plate has not used yet, and one not seen lately.
    const fresh = pool.filter((kind) => !picked.includes(kind) && !seen.has(kind.id));
    const rest = pool.filter((kind) => !picked.includes(kind));
    const from = fresh.length > 0 ? fresh : rest;
    const kind = from[stream.int(0, from.length - 1)];
    picked.push(kind);
  }
  return picked;
}

/** A candidate rect that overlaps a drawn thing and no placed spot. */
function findRect(stream, things, placed, band) {
  for (let tries = 0; tries < TRIES; tries += 1) {
    const thing = things[stream.int(0, things.length - 1)];
    const w = Math.min(thing.w, stream.range(MIN_SIZE, MAX_SIZE));
    const h = Math.min(thing.h, stream.range(MIN_SIZE, MAX_SIZE));
    const x = Math.max(band.x, Math.min(thing.x + thing.w - w, thing.x + stream.range(0, Math.max(0, thing.w - w))));
    const y = Math.max(band.y, Math.min(thing.y + thing.h - h, thing.y + stream.range(0, Math.max(0, thing.h - h))));
    const rect = { x, y, w, h };
    if (rect.x < band.x || rect.y < band.y || rect.x + rect.w > band.x + band.w || rect.y + rect.h > band.y + band.h) continue;
    if (overlapArea(rect, { x: 2, y: 2, w: PANEL.w - 4, h: PANEL.h - 4 }) < rect.w * rect.h) continue;
    if (placed.some((other) => overlapArea(rect, other) > 0)) continue;
    return rect;
  }
  return null;
}

/** Place one spot for each kind; returns [{kind, rect}] or throws. */
export function placeSpots(stream, kinds, things) {
  const placed = [];
  const spots = [];
  const bands = [
    DIFF_BAND,
    { x: 10, y: 110, w: PANEL.w - 20, h: 330 },
    { x: 6, y: 106, w: PANEL.w - 12, h: PANEL.h - 116 },
  ];
  for (const kind of kinds) {
    let rect = null;
    for (const band of bands) {
      rect = findRect(stream, things, placed, band);
      if (rect) break;
    }
    if (!rect) throw new Error(`no room for ${kind.id}`);
    placed.push(rect);
    spots.push({ kind, rect });
  }
  return spots;
}
