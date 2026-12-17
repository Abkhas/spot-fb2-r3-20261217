// The browser entry: the Keeper's workshop in the page. It builds the 1024 by
// 640 canvas, starts the app, ticks it with requestAnimationFrame, and sends the
// keys and the pointer to it.
import { createApp } from './app.js';

const W = 1024;
const H = 640;

const canvas = document.getElementById('stage');
canvas.width = W;
canvas.height = H;
const ctx = canvas.getContext('2d');
const app = createApp(ctx, W, H);
app.draw();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  app.tick(dt);
  if (app.screen === 'hunt') app.draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.addEventListener('keydown', (event) => {
  app.key(event.code);
});

function panelPoint(event) {
  const box = canvas.getBoundingClientRect();
  return { x: ((event.clientX - box.left) / box.width) * W, y: ((event.clientY - box.top) / box.height) * H };
}
canvas.addEventListener('pointerdown', (event) => {
  const point = panelPoint(event);
  app.click(point.x, point.y);
});
