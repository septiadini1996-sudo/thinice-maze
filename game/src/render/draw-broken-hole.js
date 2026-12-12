// Broken hole where the way back has fallen through.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawBrokenHole(ctx, cx, cy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - w / 2 + 4, cy - h / 2 + 4, w - 8, h - 8);
  ctx.clip();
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
  // Jagged shattered rim: uneven ice teeth around the black water.
  ctx.globalAlpha = 1;
  ctx.beginPath();
  const teeth = 11;
  for (let tooth = 0; tooth <= teeth; tooth++) {
    const angle = tooth / teeth * Math.PI * 2;
    const jag = tooth % 2 === 0 ? 1.08 : 0.86;
    const rx = Math.cos(angle) * w * 0.44 * jag;
    const ry = Math.sin(angle) * h * 0.42 * jag;
    if (tooth === 0) ctx.moveTo(cx + rx, cy + ry);
    else ctx.lineTo(cx + rx, cy + ry);
  }
  ctx.closePath();
  ctx.strokeStyle = 'rgba(240,252,255,0.95)';
  ctx.lineWidth = 2.1;
  ctx.stroke();
  // Deep-water heart, darker than the rim so the hole reads bottomless.
  const depth = ctx.createRadialGradient(cx, cy, 1, cx, cy, w * 0.34);
  depth.addColorStop(0, '#010a14');
  depth.addColorStop(0.62, '#06283f');
  depth.addColorStop(1, 'rgba(10,60,92,0)');
  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.34, h * 0.31, 0, 0, Math.PI * 2);
  ctx.fillStyle = depth;
  ctx.fill();
  // Tilted ice shards floating at the edge, catching pale light.
  const shardSpots = [[-0.3, -0.22, 0.5], [0.26, 0.24, -0.7], [0.34, -0.16, 1.1]];
  for (const [sx, sy, tilt] of shardSpots) {
    ctx.save();
    ctx.translate(cx + sx * w, cy + sy * h);
    ctx.rotate(tilt);
    ctx.beginPath();
    ctx.moveTo(-w * 0.11, h * 0.05);
    ctx.lineTo(-w * 0.02, -h * 0.1);
    ctx.lineTo(w * 0.12, -h * 0.02);
    ctx.lineTo(w * 0.04, h * 0.09);
    ctx.closePath();
    ctx.fillStyle = 'rgba(205,238,250,0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,140,180,0.8)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
  // Rising bubbles in the black water.
  ctx.fillStyle = 'rgba(190,232,255,0.75)';
  for (const [bx, by, br] of [[-0.1, 0.08, 1.6], [0.08, -0.05, 1.2], [0.16, 0.14, 0.95]]) {
    ctx.beginPath();
    ctx.arc(cx + bx * w, cy + by * h, br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
