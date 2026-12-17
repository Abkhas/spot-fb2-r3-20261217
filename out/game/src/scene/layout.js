// The panel's numbers: one stable, dense composition of the twin-kiln workshop,
// so every plate is framed the same way and the differences sit in a band the
// eye can sweep. The panel is 458 by 457, drawn in its own units.

export const PANEL = { w: 458, h: 457 };

/** The band where differences are allowed: inside the frame, above the wheel. */
export const DIFF_BAND = { x: 16, y: 118, w: 426, h: 312 };

/** The shelf rows, each a board with vessels standing on it. */
export const SHELVES = [
  { y: 150, x: 20, w: 418 },
  { y: 246, x: 20, w: 418 },
  { y: 342, x: 20, w: 418 },
];

/** Where the two kilns stand, left and right, and their mouth centres. */
export const KILNS = [
  { x: 20, w: 120 },
  { x: 318, w: 120 },
];

/** The potter's wheel at the foot of the panel. */
export const WHEEL = { x: 168, y: 408, w: 122, h: 34 };
