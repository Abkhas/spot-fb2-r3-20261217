// The medallion strip: nine little fired seals along the top of the footer,
// each a difference kind won on this plate, the rest hollow, so the plate's
// haul reads as a row of medals rather than a number alone.
import { drawMedallion } from './medallion-seal.js';

/** The strip's nine medallions; found ones are filled. */
export const MEDALLIONS = 9;

/** Draw the strip at (x, y), r each, found of MEDALLIONS filled. */
export function drawMedallions(ctx, x, y, r, found, total = MEDALLIONS) {
  const step = r * 2 + 6;
  for (let i = 0; i < total; i += 1) {
    drawMedallion(ctx, x + r + i * step, y, r, i < found);
  }
}
