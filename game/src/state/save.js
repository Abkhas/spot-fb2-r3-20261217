// What the workshop remembers between visits: the best streak, the latest
// plate, and the banked total. Kept in localStorage when the browser has it,
// and quietly skipped under Node, so the game runs with or without storage.
// [R] at the end overlay forgets all of it. The pieces live in save-key.js,
// save-load.js, save-write.js, save-run.js and save-reset.js.
export { SAVE_KEY, emptySave } from './save-key.js';
export { loadSave } from './save-load.js';
export { writeSave } from './save-write.js';
export { saveRun } from './save-run.js';
export { resetSave } from './save-reset.js';
