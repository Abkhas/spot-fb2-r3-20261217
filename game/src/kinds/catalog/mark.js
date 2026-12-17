// The mark kinds, in the codex's order: the first dozen in mark-a.js, the rest
// in mark-b.js.
import { markKindsA } from './mark-a.js';
import { markKindsB } from './mark-b.js';

export const markKinds = [...markKindsA, ...markKindsB];
