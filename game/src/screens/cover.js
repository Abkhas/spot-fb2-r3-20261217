// The cover sheet: the title, the plate being hunted with its short cover, the
// four promises of the game down the right, and the rules line. It is the first
// screen and the one the screenshots show at 30-50% progress.
import { THEME, titleFont, bodyFont, numberFont } from '../ui/theme.js';
import { drawPlatePanels } from '../ui/panels.js';
import { scaleLine } from '../records/scale.js';
import { ALL_KINDS } from '../kinds/catalog.js';

/** Draw the cover sheet; returns the panel rect for hit-testing. */
export function drawCover(ctx, w, h, plate, plateName, run) {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#2a1a12');
  bg.addColorStop(1, '#120c08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(34);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText('THE GLAZE KEEPER\'S', 38, 40);
  ctx.fillText('SECOND FIRING', 38, 76);
  ctx.font = bodyFont(11, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('A SPOT-THE-DIFFERENCE HUNT IN A WORKSHOP THAT NEVER COOLED', 38, 104);

  const coverScale = 0.9;
  const panels = drawPlatePanels(ctx, plate, 20, 120, run, -1, coverScale);
  // The promises, down the right of the panels, clear of the frames.
  const rx = w - 14;
  const lines = [
    ['14 slips', 'proven on every plate'],
    ['140 kinds', 'of named difference'],
    ['2 rivals', 'you and the rival hut'],
    ['BANK / CARRY', 'save the pot or stake it'],
  ];
  ctx.textAlign = 'right';
  lines.forEach(([big, small], i) => {
    ctx.font = titleFont(13);
    ctx.fillStyle = THEME.goldBright;
    ctx.fillText(big, rx, 150 + i * 36);
    ctx.font = bodyFont(8);
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(small, rx, 163 + i * 36);
  });
  ctx.font = numberFont(8);
  ctx.fillStyle = THEME.glaze;
  ctx.fillText(`${ALL_KINDS.length} kinds`, rx, 300);
  ctx.fillStyle = THEME.gold;
  const [plates, differences] = scaleLine().split(' · ');
  ctx.fillText(plates.replace(' plates', ''), rx, 314);
  ctx.fillText(differences.replace(' differences', ''), rx, 328);
  ctx.textAlign = 'left';

  // The rule line at the foot.
  ctx.textAlign = 'left';
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`Hunting ${plateName}`, 38, h - 18);
  ctx.textAlign = 'right';
  ctx.fillStyle = THEME.gold;
  ctx.fillText('[Enter] begin the hunt   ·   [A] atlas   ·   [X] codex', w - 38, h - 18);
  return { panel: { x: panels.ax, y: panels.ay, w: panels.aw, h: panels.ah } };
}
