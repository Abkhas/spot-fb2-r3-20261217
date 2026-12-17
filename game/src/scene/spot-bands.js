// The bands a difference may be placed in, tried in order: the tight difference
// band first, then wider fallbacks, so a crowded plate relaxes outward rather
// than failing.
import { DIFF_BAND, PANEL } from './layout.js';

/** The bands, widest last. */
export const SPOT_BANDS = [
  DIFF_BAND,
  { x: 10, y: 110, w: PANEL.w - 20, h: 330 },
  { x: 6, y: 106, w: PANEL.w - 12, h: PANEL.h - 116 },
];
