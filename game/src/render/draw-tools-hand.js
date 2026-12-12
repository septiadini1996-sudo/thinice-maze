// Tools in hand along the bottom left, active tool lit gold.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
export function drawToolsHand(ctx, run) {
  const shown = run.tools.slice(0, 4);
  drawCreamPanel(ctx, 18, 500, 286, 104);
  drawFitted(ctx, 'IN HAND: ' + run.tools[run.activeTool].name + ' · ' +
    run.tools[run.activeTool].count + ' left', 32, 520, 258, 14, PALETTE.ink, 'left', '800');
  shown.forEach((tool, i) => {
    const x = 32 + i * 66, y = 534;
    ctx.beginPath();
    ctx.roundRect(x, y, 58, 56, 9);
    ctx.fillStyle = i === run.activeTool ? '#f6c453' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.teal;
    ctx.stroke();
    drawFitted(ctx, tool.name, x + 29, y + 18, 52, 11, PALETTE.ink, 'center', '800');
    drawFitted(ctx, '[' + tool.key + '] ×' + tool.count, x + 29, y + 40, 52, 13, PALETTE.teal, 'center', '800');
  });
}
