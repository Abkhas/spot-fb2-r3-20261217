// The browser entry: the Keeper's workshop in the page. It builds the 1024 by
// 640 canvas, starts the app, ticks it with requestAnimationFrame, and sends the
// keys and the pointer to it. The canvas is browser-canvas.js, the loop
// browser-loop.js and the input browser-input.js.
import { createApp } from './app.js';
import { W, H, stageContext } from './browser-canvas.js';
import { startLoop } from './browser-loop.js';
import { wireInput } from './browser-input.js';

const { canvas, ctx } = stageContext();
const app = createApp(ctx, W, H);
app.draw();
startLoop(app);
wireInput(canvas, app, W, H);
