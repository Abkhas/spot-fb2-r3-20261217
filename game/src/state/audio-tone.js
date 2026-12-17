// One short tone: an oscillator through an envelope that fades to silence.
// Silent where there is no audio context, so every sound call is safe.
import { audio } from './audio-context.js';

/** Play one tone at freq for seconds, of a waveform, at a starting gain. */
export function tone(freq, seconds, type, gain) {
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
