// The one Web Audio context, made on first use and reused after, or null in a
// place that has no audio (Node, an old browser).

let context = null;

/** The audio context, or null where there is none. */
export function audio() {
  if (context) return context;
  const Ctor = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}
