// A canvas that works in both worlds: a real canvas in the browser, and a
// stand-in under Node (the validator and the atlas records), where every
// drawing call is a no-op that keeps the chainable API and text width is
// estimated so layouts still get numbers back.

export function createNullContext() {
  const noop = () => {};
  const context = {
    canvas: null,
    measureText: (text) => ({ width: String(text).length * 6 }),
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop }),
    createPattern: () => null,
    getImageData: () => ({ data: new Uint8ClampedArray(4) }),
  };
  const methods = [
    'save', 'restore', 'beginPath', 'closePath', 'moveTo', 'lineTo', 'arc', 'arcTo', 'ellipse',
    'rect', 'roundRect', 'quadraticCurveTo', 'bezierCurveTo', 'fill', 'stroke', 'clip', 'fillRect',
    'strokeRect', 'clearRect', 'fillText', 'strokeText', 'translate', 'rotate', 'scale',
    'setTransform', 'resetTransform', 'transform', 'drawImage', 'setLineDash', 'putImageData',
  ];
  for (const name of methods) context[name] = noop;
  const props = ['fillStyle', 'strokeStyle', 'lineWidth', 'lineCap', 'lineJoin', 'globalAlpha', 'font', 'textAlign', 'textBaseline', 'filter', 'shadowBlur', 'shadowColor'];
  for (const name of props) context[name] = '';
  return context;
}

/** A canvas-like object {width, height, getContext} with a null context. */
export function createNullCanvas(width = 458, height = 457) {
  const context = createNullContext();
  return { width, height, getContext: () => context };
}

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

/** A bitmap view of a canvas: its pixels as an ImageData-like record. */
export function canvasToBitmap(canvas) {
  const ctx = canvas.getContext('2d');
  if (hasCanvas()) {
    return { width: canvas.width, height: canvas.height, data: ctx.getImageData(0, 0, canvas.width, canvas.height).data };
  }
  return { width: canvas.width, height: canvas.height, data: new Uint8ClampedArray(canvas.width * canvas.height * 4) };
}

/** Count the pixels where two bitmaps differ. */
export function diffPixels(a, b) {
  let count = 0;
  const n = Math.min(a.data.length, b.data.length);
  for (let i = 0; i < n; i += 4) {
    if (a.data[i] !== b.data[i] || a.data[i + 1] !== b.data[i + 1] || a.data[i + 2] !== b.data[i + 2] || a.data[i + 3] !== b.data[i + 3]) count += 1;
  }
  return count;
}
