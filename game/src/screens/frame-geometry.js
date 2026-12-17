// The game frame's numbers, from the brief's cover geometry, in one table: the
// 1024 by 640 canvas, the 58 header, the 120 footer, the 43 margin, the 458
// panels with their 22 gutter, and the footer's rows. A change to the layout is
// a change to this file.

/** The game frame's numbers, from the brief's cover geometry. */
export const FRAME = { w: 1024, h: 640, header: 58, footer: 120, margin: 43, panelW: 458, gutter: 22, panelH: 457 };

/** The footer's rows, all inside y=520..640. */
export const FOOT = {
  y: 520,
  medallions: 530,
  hero: 566,
  heroLabel: 578,
  streak: 548,
  scale: 528,
  log: 522,
  logH: 80,
  tools: 584,
  cards: 610,
  cardH: 28,
  twist: 610,
};
