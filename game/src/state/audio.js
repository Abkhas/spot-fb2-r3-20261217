// The workshop's few sounds, made with the Web Audio API when it exists and
// silent under Node: a chime for a find, a dull knock for a miss, a low bell
// for the rival's theft. The context is audio-context.js, one tone is
// audio-tone.js and each sound has its own file; this one re-exports them.
export { audio } from './audio-context.js';
export { tone } from './audio-tone.js';
export { soundFound } from './audio-found.js';
export { soundMiss } from './audio-miss.js';
export { soundRival } from './audio-rival.js';
export { soundClick } from './audio-click.js';
