// A brick's colour on THE KILN WALL: the hunt's plate in gold, a locked set's
// bricks faint, every other set its own tone so the bands read as shelves.
import { THEME } from '../ui/theme.js';
import { SETS, setIndex } from '../records/sets.js';

/** A brick's colour: its set's tone, darker inside a locked set. */
export function brickColour(index, current) {
  if (index === current) return THEME.gold;
  const band = setIndex(index);
  const tone = 0.3 + (band % 4) * 0.08;
  if (SETS[band].locked) return `rgba(42,28,18,${tone * 0.4})`;
  return `rgba(42,28,18,${tone})`;
}
