// What a key does to the app: the action name, and the branches for the screens
// that only switch screens. The hunt's own actions stay in app.js beside the
// run they change.

/** The action a key makes, or null. */
export { actionOf } from '../state/input.js';

/** The screen a menu key switches to, or null. */
export function screenFor(action, screen) {
  if (action === 'codex') return screen === 'codex' ? 'hunt' : 'codex';
  if (action === 'atlas') return screen === 'atlas' ? 'hunt' : 'atlas';
  if (action === 'back') return 'hunt';
  return null;
}
