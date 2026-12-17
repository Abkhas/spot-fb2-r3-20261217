// The workshop's few sounds, made with the Web Audio API when it exists and
// silent under Node: a chime for a find, a dull knock for a miss, a low bell
// for the rival's theft.

let context = null;

function audio() {
  if (context) return context;
  const Ctor = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

function tone(freq, seconds, type, gain) {
  const ctx = audio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
  osc.connect(amp).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + seconds);
}

/** A clear chime: a slip found. */
export function soundFound() {
  tone(880, 0.18, 'sine', 0.12);
  tone(1320, 0.22, 'sine', 0.06);
}

/** A dull knock: a miss. */
export function soundMiss() {
  tone(180, 0.12, 'triangle', 0.1);
}

/** A low bell: the rival took a slip. */
export function soundRival() {
  tone(240, 0.4, 'sine', 0.08);
}

/** A soft click: a tool or a menu move. */
export function soundClick() {
  tone(520, 0.05, 'square', 0.03);
}
