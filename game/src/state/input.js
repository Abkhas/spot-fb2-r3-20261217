// Reading the keys and the pointer: the hunt's tools and the two decisions.
// A key is a small record {code, down, x, y} and this module maps it to an
// action name, so screens never match raw codes themselves.

/** The action a key makes, or null. */
export function actionOf(code) {
  const map = {
    KeyH: 'lamp',
    KeyZ: 'loupe',
    KeyB: 'bank',
    KeyC: 'carry',
    KeyA: 'atlas',
    KeyX: 'codex',
    Enter: 'confirm',
    Space: 'confirm',
    Escape: 'back',
  };
  return map[code] ?? null;
}

/** The actions the hunt's bottom bar advertises. */
export const TOOL_KEYS = [
  { key: 'H', action: 'lamp', label: 'UV lamp' },
  { key: 'Z', action: 'loupe', label: 'Loupe' },
  { key: 'B', action: 'bank', label: 'Bank' },
  { key: 'C', action: 'carry', label: 'Carry' },
  { key: 'A', action: 'atlas', label: 'Atlas' },
  { key: 'X', action: 'codex', label: 'Codex' },
];

/** The tools bar as one line, e.g. "[H] lamp  [Z] loupe". */
export function toolsLine() {
  return TOOL_KEYS.slice(0, 2).map((tool) => `[${tool.key}] ${tool.label}`).join('   ');
}
