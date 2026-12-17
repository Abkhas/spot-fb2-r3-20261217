// Merging one run's outcome into the record: the best streak wins, the plate
// moves on, and the banked total and found count add up.
import { loadSave } from './save-load.js';
import { writeSave } from './save-write.js';

/** Merge one run's outcome into the record and write it. */
export function saveRun(run, plateIndex) {
  const prev = loadSave();
  const next = {
    bestStreak: Math.max(prev.bestStreak, run.bestStreak),
    plateIndex,
    banked: prev.banked + run.bank,
    found: prev.found + run.found.size,
  };
  writeSave(next);
  return next;
}
