// The kilns' reachable area: each kiln's front is a place a difference may sit.
import { KILNS } from './layout.js';

/** Add each kiln's front to the things a difference may be drawn on. */
export function kilnThings(things) {
  for (const kiln of KILNS) {
    things.push({ x: kiln.x + 8, y: 200, w: kiln.w - 16, h: 120 });
  }
  return things;
}
