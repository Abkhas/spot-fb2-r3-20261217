// Forgetting the record: the reset the end overlay offers on [R].
import { SAVE_KEY, emptySave } from './save-key.js';

/** Forget everything: the reset the end overlay offers. */
export function resetSave() {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(SAVE_KEY);
  } catch {
    // Nothing to forget if storage is blocked.
  }
  return emptySave();
}
