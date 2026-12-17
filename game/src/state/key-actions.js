// The key-to-action table: which code means which action, so screens never
// match raw codes themselves.

const ACTIONS = {
  KeyG: 'hint',
  KeyH: 'lamp',
  KeyZ: 'loupe',
  KeyB: 'bank',
  KeyC: 'carry',
  KeyA: 'atlas',
  KeyX: 'codex',
  Enter: 'confirm',
  Space: 'confirm',
  Escape: 'back',
  KeyR: 'reset',
};

/** The action a key makes, or null. */
export function actionOf(code) {
  return ACTIONS[code] ?? null;
}
