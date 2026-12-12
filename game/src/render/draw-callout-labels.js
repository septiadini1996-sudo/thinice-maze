// Callout labels pinned to the ice: shortcut proof and dead-end warning.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawFitted } from './text-measure-fit.js';
export function drawCallout(ctx, text, cx, cy, accent) {
  ctx.save();
  ctx.font = '800 14px Georgia, serif';
  const w = Math.min(300, ctx.measureText(text).width + 28);
  const x = Math.max(24, Math.min(1000 - w, cx - w / 2));
  ctx.beginPath();
  ctx.roundRect(x, cy - 16, w, 32, 9);
  ctx.fillStyle = accent ? '#2e7d4f' : PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.teal;
  ctx.stroke();
  drawFitted(ctx, text, x + w / 2, cy + 1, w - 16, 14, accent ? '#ffffff' : PALETTE.ink, 'center', '800');
  ctx.restore();
}
export function drawWrongTurnPanel(ctx, run) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(724, 500, 282, 104, 12);
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.teal;
  ctx.stroke();
  drawFitted(ctx, 'WRONG TURN ' + run.wrong + ': ' + run.wrongSteps + ' steps ·',
    742, 528, 246, 16, PALETTE.ink, 'left', '700');
  drawFitted(ctx, 'the cracks came 2 tiles closer', 742, 554, 246, 15, PALETTE.red, 'left', '700');
  drawFitted(ctx, run.message, 742, 582, 246, 13, PALETTE.teal, 'left', '700');
  ctx.restore();
}
