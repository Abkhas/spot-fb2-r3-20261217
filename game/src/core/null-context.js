// A stand-in 2D context for Node: every drawing call is a no-op that keeps the
// chainable API, gradients accept stops, and text width is estimated so layouts
// still get numbers back.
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
