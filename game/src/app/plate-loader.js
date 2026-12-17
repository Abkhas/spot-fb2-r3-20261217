// Moving to another plate: the current run is saved first, then the plate is
// rebuilt from its number and a fresh run starts on it.
import { buildPlate } from '../scene/plate.js';
import { createRun } from '../state/run.js';
import { saveRun } from '../state/save.js';
import { plateSeed } from '../records/plate-code.js';
import { PLATES } from '../records/scale.js';

/** Make a loadPlate(index) bound to the app's mutable state. */
export function makeLoader(state) {
  return function loadPlate(index) {
    saveRun(state.run, state.plateIndex);
    state.plateIndex = ((index % PLATES) + PLATES) % PLATES;
    state.plate = buildPlate(plateSeed(state.plateIndex), new Set(), state.plateIndex);
    state.run = createRun(state.plate, state.plateIndex);
    state.overlayButton = null;
  };
}
