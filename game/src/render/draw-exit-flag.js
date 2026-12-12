// Red EXIT flag on a pole, readable at contact-sheet size.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawExitFlag(ctx, cx, cy, tick) {
  const wave = Math.sin(tick / 260) * 2;
  ctx.save();
  ctx.strokeStyle = '#5a3a1c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy + 14);
  ctx.lineTo(cx - 14, cy - 30);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy - 30);
  ctx.quadraticCurveTo(cx + 6, cy - 34 + wave, cx + 30, cy - 27 + wave);
  ctx.lineTo(cx + 30, cy - 8 + wave);
  ctx.quadraticCurveTo(cx + 6, cy - 14, cx - 14, cy - 10);
  ctx.closePath();
  ctx.fillStyle = PALETTE.red;
  ctx.fill();
  ctx.strokeStyle = '#8f1f16';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT', cx + 8, cy - 19 + wave * 0.6);
  ctx.restore();
}
