// A low bell: the rival took a slip.
import { tone } from './audio-tone.js';

/** A low bell: the rival took a slip. */
export function soundRival() {
  tone(240, 0.4, 'sine', 0.08);
}
