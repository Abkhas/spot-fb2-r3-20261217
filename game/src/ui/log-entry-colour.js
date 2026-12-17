// The colour a log entry is written in: a miss in the lost red, a theft in
// ember, a tool in glaze, a find in paper.
import { THEME } from './theme.js';

/** The colour a log entry is written in. */
export function entryColour(kind) {
  if (kind === 'miss') return THEME.lost;
  if (kind === 'rival') return THEME.ember;
  if (kind === 'tool' || kind === 'hint') return THEME.glaze;
  return THEME.paper;
}
