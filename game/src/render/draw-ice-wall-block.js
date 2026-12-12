// Low dark-blue ice wall block, raised just enough to read 2.5D from above.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawIceWallBlock(ctx, x, y, w, h) {
  const lift = 7;
  ctx.fillStyle = PALETTE.wallFace;
  ctx.fillRect(x, y + h - lift, w + 1, lift + 1);
  const grad = ctx.createLinearGradient(x, y - lift, x, y + h - lift);
  grad.addColorStop(0, '#3d74a3');
  grad.addColorStop(1, PALETTE.wallTop);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y - lift, w + 1, h);
  ctx.fillStyle = PALETTE.wallSnow;
  ctx.fillRect(x, y - lift, w + 1, 3);
  ctx.strokeStyle = 'rgba(10,40,70,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y - lift + 0.5, w, h);
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = PALETTE.wallEdge;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.15, y + h * 0.35 - lift);
  ctx.lineTo(x + w * 0.6, y + h * 0.2 - lift);
  ctx.moveTo(x + w * 0.3, y + h * 0.7 - lift);
  ctx.lineTo(x + w * 0.85, y + h * 0.55 - lift);
  ctx.stroke();
  ctx.restore();
}
