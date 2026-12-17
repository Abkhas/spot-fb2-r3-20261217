// A clear chime: a slip found, a high note over a higher one.
import { tone } from './audio-tone.js';

/** A clear chime: a slip found. */
export function soundFound() {
  tone(880, 0.18, 'sine', 0.12);
  tone(1320, 0.22, 'sine', 0.06);
}
