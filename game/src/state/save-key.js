// The localStorage key the workshop's record lives under, and the empty record
// a first visit starts from.

/** The storage key. */
export const SAVE_KEY = 'glaze-keeper';

/** The empty record a first visit starts from. */
export function emptySave() {
  return { bestStreak: 0, plateIndex: 0, banked: 0, found: 0 };
}
