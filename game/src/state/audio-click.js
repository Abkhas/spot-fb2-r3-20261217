// A soft click: a tool or a menu move.
import { tone } from './audio-tone.js';

/** A soft click: a tool or a menu move. */
export function soundClick() {
  tone(520, 0.05, 'square', 0.03);
}
