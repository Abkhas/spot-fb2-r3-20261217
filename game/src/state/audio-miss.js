// A dull knock: a miss.
import { tone } from './audio-tone.js';

/** A dull knock: a miss. */
export function soundMiss() {
  tone(180, 0.12, 'triangle', 0.1);
}
