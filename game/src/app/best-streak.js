// The best streak on record: this run's, or the saved record if it is higher.
import { loadSave } from '../state/save.js';

/** The best streak on record. */
export function bestStreak(run) {
  const saved = loadSave();
  return Math.max(run?.bestStreak ?? 0, saved.bestStreak ?? 0);
}
