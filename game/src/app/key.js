// What a key means: a screen change, a hunt's tool, a decision, or the overlay's
// next plate and reset. state is the app's mutable record.
import { actionOf, screenFor } from './keys.js';
import { useHint } from '../state/hint.js';
import { useLamp, toggleLoupe, bank, carry } from '../state/actions.js';
import { resetSave } from '../state/save.js';

/** Handle one key code. */
export function handleKey(state, code) {
  const action = actionOf(code);
  const next = screenFor(action, state.screen);
  if (next) {
    state.screen = next;
    return;
  }
  if (state.screen === 'cover') {
    if (action === 'confirm') state.screen = 'hunt';
    return;
  }
  if (state.screen !== 'hunt') return;
  const { run } = state;
  if (run.over) {
    if (action === 'confirm') state.loadPlate(state.plateIndex + 1);
    else if (action === 'reset') {
      resetSave();
      state.loadPlate(0);
    }
    return;
  }
  if (action === 'hint') useHint(run);
  else if (action === 'lamp') useLamp(run);
  else if (action === 'loupe') toggleLoupe(run);
  else if (action === 'bank') bank(run);
  else if (action === 'carry') carry(run);
}
