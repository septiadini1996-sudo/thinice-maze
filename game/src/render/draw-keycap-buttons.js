// Keyboard keycap buttons along the bottom centre.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawFitted } from './text-measure-fit.js';
export function drawKeycapButtons(ctx) {
  const buttons = [['E', 'USE TOOL'], ['M', 'MAP'], ['R', 'RESTART'], ['N', 'NEXT LAKE']];
  buttons.forEach(([key, label], i) => {
    const x = 314 + i * 102, y = 566;
    ctx.beginPath();
    ctx.roundRect(x, y, 94, 38, 10);
    ctx.fillStyle = PALETTE.cream;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.teal;
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(x + 7, y + 7, 24, 24, 6);
    ctx.fillStyle = PALETTE.teal;
    ctx.fill();
    drawFitted(ctx, key, x + 19, y + 20, 22, 14, '#ffffff', 'center', '800');
    drawFitted(ctx, label, x + 62, y + 20, 58, 11, PALETTE.ink, 'center', '800');
  });
}
