// THE KILN WALL's geometry: 48 bricks a row, 54 rows, bricks 8px with 1px gaps,
// so the whole wall fits under the title. One table, so a brick's rect and the
// plate under a point always agree.
import { PLATES } from '../records/scale.js';

/** The wall's geometry. */
export const ATLAS = { cols: 48, rows: Math.ceil(PLATES / 48), cell: 8, gap: 1, top: 92, x: 200 };

/** The rect of a plate's brick in the atlas. */
export function cellRect(index, x = ATLAS.x, y = ATLAS.top) {
  const col = index % ATLAS.cols;
  const row = Math.floor(index / ATLAS.cols);
  return { x: x + col * (ATLAS.cell + ATLAS.gap), y: y + row * (ATLAS.cell + ATLAS.gap), w: ATLAS.cell, h: ATLAS.cell };
}

/** The plate index under a point, or -1. */
export function plateAt(px, py, x = ATLAS.x, y = ATLAS.top) {
  const col = Math.floor((px - x) / (ATLAS.cell + ATLAS.gap));
  const row = Math.floor((py - y) / (ATLAS.cell + ATLAS.gap));
  if (col < 0 || col >= ATLAS.cols || row < 0 || row >= ATLAS.rows) return -1;
  if ((px - x) % (ATLAS.cell + ATLAS.gap) > ATLAS.cell) return -1;
  if ((py - y) % (ATLAS.cell + ATLAS.gap) > ATLAS.cell) return -1;
  return row * ATLAS.cols + col;
}
