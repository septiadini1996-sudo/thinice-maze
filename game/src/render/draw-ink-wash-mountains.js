// Layered ink-wash mountain ridges behind the frozen lake, snow on the crests.
import { STAGE } from '../config/board-geometry.js';

const RIDGES = [
  { base: 196, amp: 74, tone: 'rgba(38,78,116,0.55)', snow: 'rgba(230,244,255,0.5)', seed: 7 },
  { base: 228, amp: 58, tone: 'rgba(24,58,92,0.72)', snow: 'rgba(238,248,255,0.62)', seed: 19 },
  { base: 262, amp: 42, tone: 'rgba(14,40,70,0.88)', snow: 'rgba(246,251,255,0.75)', seed: 31 },
];

function crestHeight(x, ridge) {
  const wave = Math.sin(x / 137 + ridge.seed) * 0.55;
  const jag = Math.sin(x / 41 + ridge.seed * 2.3) * 0.3;
  const tooth = Math.abs(Math.sin(x / 67 + ridge.seed)) * 0.45;
  return ridge.base - ridge.amp * (0.55 + wave + jag + tooth);
}

export function drawInkWashMountains(ctx) {
  for (const ridge of RIDGES) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-10, STAGE.height);
    for (let x = -10; x <= STAGE.width + 10; x += 14) {
      ctx.lineTo(x, crestHeight(x, ridge));
    }
    ctx.lineTo(STAGE.width + 10, STAGE.height);
    ctx.closePath();
    ctx.fillStyle = ridge.tone;
    ctx.fill();
    ctx.beginPath();
    for (let x = -10; x <= STAGE.width + 10; x += 14) {
      const y = crestHeight(x, ridge);
      if (x === -10) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ridge.snow;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = 'rgba(6,24,44,0.8)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 22; i++) {
      const x = (i * 211 + ridge.seed * 37) % STAGE.width;
      const y = crestHeight(x, ridge) + 16 + (i % 4) * 11;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 26 + (i % 3) * 12, y + 9);
      ctx.stroke();
    }
    ctx.restore();
  }
}
