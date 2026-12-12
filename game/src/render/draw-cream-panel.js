// Cream paper panel with a teal binding edge and soft shadow.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawPaperGrainOnPanel } from './draw-paper-grain-on-panel.js';
export function drawCreamPanel(ctx, x, y, w, h, radius = 12) {
  ctx.save();
  ctx.shadowColor = 'rgba(4,24,40,0.45)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  drawPaperGrainOnPanel(ctx, x, y, w, h, radius);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.teal;
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 4, w - 8, h - 8, radius - 3);
  ctx.lineWidth = 1;
  ctx.strokeStyle = PALETTE.creamShade;
  ctx.stroke();
  ctx.restore();
}
