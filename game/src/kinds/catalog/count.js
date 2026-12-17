// The count kinds, in the codex's order: the first eight in count-a.js, the
// rest in count-b.js.
import { countKindsA } from './count-a.js';
import { countKindsB } from './count-b.js';

export const countKinds = [...countKindsA, ...countKindsB];
