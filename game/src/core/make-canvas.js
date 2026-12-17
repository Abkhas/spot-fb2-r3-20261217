// Where a canvas comes from: a real one in the browser, the null one under
// Node. Every screen and plate builds its surface through this.
import { createNullCanvas } from './null-canvas.js';

/** Whether a real drawing surface is available. */
export function hasCanvas() {
  return typeof document !== 'undefined' && typeof document.createElement === 'function';
}

/** A canvas: real in the browser, null under Node; returns {canvas, ctx}. */
export function makeCanvas(width, height) {
  const canvas = hasCanvas()
    ? Object.assign(document.createElement('canvas'), { width, height })
    : createNullCanvas(width, height);
  const ctx = canvas.getContext('2d');
  if (ctx && !ctx.canvas) ctx.canvas = canvas;
  return { canvas, ctx };
}
