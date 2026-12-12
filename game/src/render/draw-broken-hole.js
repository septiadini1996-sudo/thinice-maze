// Broken hole where the way back has fallen through.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawBrokenHole(ctx, cx, cy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.42, h * 0.4, 0, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.broken;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.brokenRim;
  ctx.stroke();
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.12, cy - h * 0.12, w * 0.16, h * 0.1, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = '#2a6b96';
  ctx.fill();
  ctx.restore();
}
