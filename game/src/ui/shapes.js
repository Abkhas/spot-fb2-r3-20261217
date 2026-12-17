// The small shapes the screens share: a rounded frame, a gold rule with its
// bead ends, a corner ornament, a pill, and a paper card. Each lives in its own
// file and this one re-exports them, so a screen imports from one name.
export { roundRect, pill } from './round-rect.js';
export { goldRule } from './gold-rule.js';
export { cornerOrnament } from './corner-ornament.js';
export { paperCard } from './paper-card.js';
export { doubleFrame } from './double-frame.js';
