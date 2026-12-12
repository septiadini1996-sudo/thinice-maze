// Pale corridor ice: the brightest surface in the frame, the way you skate.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawCorridorIce(ctx, x, y, w, h, seedShade) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, PALETTE.corridorLight);
  grad.addColorStop(1, seedShade ? PALETTE.corridorShade : PALETTE.corridor);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w + 1, h + 1);
  ctx.strokeStyle = 'rgba(90,150,190,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w, h);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.18, y + h * 0.72);
  ctx.lineTo(x + w * 0.55, y + h * 0.4);
  ctx.stroke();
  ctx.restore();
}
