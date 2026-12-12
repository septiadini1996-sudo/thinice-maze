// Ink-wash night sky behind the frozen lake.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { STAGE } from '../config/board-geometry.js';
import { drawInkWashMountains } from './draw-ink-wash-mountains.js';
export function drawInkWashSky(ctx, tick) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  grad.addColorStop(0, PALETTE.skyTop);
  grad.addColorStop(0.55, PALETTE.skyMid);
  grad.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 26; i++) {
    const x = (i * 173 + 41) % STAGE.width;
    const y = (i * 97 + 23) % 150;
    ctx.beginPath();
    ctx.ellipse(x, y, 90 + (i % 5) * 26, 13 + (i % 3) * 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? '#0d2036' : '#35648c';
    ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(952, 52, 27, 0, Math.PI * 2);
  ctx.fillStyle = '#f7ecd2';
  ctx.fill();
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.arc(952, 52, 42, 0, Math.PI * 2);
  ctx.fillStyle = '#f7ecd2';
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 149 + 31) % STAGE.width;
    const y = (i * 83 + 17) % 190;
    const twinkle = 0.5 + 0.5 * Math.sin(tick / 700 + i);
    ctx.globalAlpha = 0.25 + twinkle * 0.55;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  drawInkWashMountains(ctx);
}
