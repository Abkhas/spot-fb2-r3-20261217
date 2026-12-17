// The tools the hunt's bottom bar advertises, with their keys and labels.

/** The actions the hunt's bottom bar advertises. */
export const TOOL_KEYS = [
  { key: 'G', action: 'hint', label: 'Hint' },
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
