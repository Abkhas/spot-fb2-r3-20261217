// Reading the record: a corrupt or missing record, or no storage at all, is
// the empty one, never an error.
import { SAVE_KEY, emptySave } from './save-key.js';

/** Read the record; a corrupt or missing record is the empty one. */
export function loadSave() {
  try {
    if (typeof localStorage === 'undefined') return emptySave();
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) ?? 'null');
    return raw && typeof raw === 'object' ? { ...emptySave(), ...raw } : emptySave();
  } catch {
    return emptySave();
  }
}
