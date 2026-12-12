// Tall ink-wash ice wall, higher than the keeper: layered blue washes,
// rough snow cap, visible brush grain. Nobody sees over this.
import { PALETTE } from '../config/palette-ink-wash-ice.js';

function washNoise(x, y, salt) {
  const value = Math.sin(x * 12.9898 + y * 78.233 + salt * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

export function drawIceWallBlock(ctx, x, y, w, h) {
  const lift = 44;
  const top = y - lift;
  const seedX = Math.round(x / Math.max(1, w));
  const seedY = Math.round(y / Math.max(1, h));

  // Deep cast shadow thrown down and to the right onto the corridor ice,
  // layered in three soft steps so the wall stands proud of the floor.
  ctx.fillStyle = 'rgba(6,28,52,0.16)';
  ctx.fillRect(x + 7, y + 9, w + 1, h);
  ctx.fillStyle = 'rgba(6,28,52,0.22)';
  ctx.fillRect(x + 4.5, y + 6, w + 1, h);
  ctx.fillStyle = 'rgba(5,24,46,0.3)';
  ctx.fillRect(x + 2.5, y + 3.5, w + 1, h);

  ctx.fillStyle = PALETTE.wallFace;
  ctx.fillRect(x, y + h - lift, w + 1, lift + 1);
  // The south face in deep shade, darker toward the ice line.
  const faceShade = ctx.createLinearGradient(x, y + h - lift, x, y + h + 1);
  faceShade.addColorStop(0, 'rgba(10,40,68,0.25)');
  faceShade.addColorStop(1, 'rgba(4,20,40,0.78)');
  ctx.fillStyle = faceShade;
  ctx.fillRect(x, y + h - lift, w + 1, lift + 1);

  const body = ctx.createLinearGradient(x, top, x + w, y + h - lift);
  body.addColorStop(0, '#477fa8');
  body.addColorStop(0.38, PALETTE.wallTop);
  body.addColorStop(0.72, '#244f73');
  body.addColorStop(1, '#183d5e');
  ctx.fillStyle = body;
  ctx.fillRect(x, top, w + 1, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, top, w + 1, h);
  ctx.clip();

  for (let band = 0; band < 4; band++) {
    const bandY = top + h * (0.18 + band * 0.2);
    const drift = (washNoise(seedX, seedY, band) - 0.5) * h * 0.16;
    ctx.beginPath();
    ctx.moveTo(x - 3, bandY + drift);
    ctx.bezierCurveTo(
      x + w * 0.28, bandY - h * 0.1 + drift,
      x + w * 0.62, bandY + h * 0.1 - drift,
      x + w + 3, bandY - drift,
    );
    ctx.lineTo(x + w + 3, bandY + h * 0.13 - drift);
    ctx.bezierCurveTo(
      x + w * 0.62, bandY + h * 0.22 - drift,
      x + w * 0.28, bandY + h * 0.02 + drift,
      x - 3, bandY + h * 0.13 + drift,
    );
    ctx.closePath();
    ctx.fillStyle = band % 2 === 0
      ? 'rgba(126,184,219,0.16)'
      : 'rgba(8,38,66,0.18)';
    ctx.fill();
  }

  ctx.lineCap = 'round';
  for (let stroke = 0; stroke < 9; stroke++) {
    const startX = x + w * (0.06 + washNoise(seedX, seedY, stroke + 10) * 0.72);
    const startY = top + h * (0.12 + washNoise(seedX, seedY, stroke + 20) * 0.72);
    const length = w * (0.18 + washNoise(seedX, seedY, stroke + 30) * 0.34);
    const rise = (washNoise(seedX, seedY, stroke + 40) - 0.5) * h * 0.22;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(
      startX + length * 0.52, startY + rise - 1.5,
      startX + length, startY + rise,
    );
    ctx.strokeStyle = stroke % 3 === 0
      ? 'rgba(190,226,245,0.34)'
      : 'rgba(10,45,76,0.3)';
    ctx.lineWidth = stroke % 3 === 0 ? 1.15 : 1.7;
    ctx.stroke();
  }

  for (let grain = 0; grain < 14; grain++) {
    const grainX = x + 2 + washNoise(seedX, seedY, grain + 50) * Math.max(1, w - 4);
    const grainY = top + 3 + washNoise(seedX, seedY, grain + 70) * Math.max(1, h - 6);
    ctx.beginPath();
    ctx.ellipse(grainX, grainY, 1.4 + grain % 3, 0.65, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = grain % 4 === 0
      ? 'rgba(232,244,250,0.34)'
      : 'rgba(7,34,58,0.22)';
    ctx.fill();
  }
  // Inner bevel: light catches the north-west rim, the south-east sinks
  // into deep blue shade, so every block reads as a raised slab of ice.
  const bevelShade = ctx.createLinearGradient(x, top, x + w, y + h - lift);
  bevelShade.addColorStop(0, 'rgba(220,242,252,0.22)');
  bevelShade.addColorStop(0.42, 'rgba(220,242,252,0)');
  bevelShade.addColorStop(0.78, 'rgba(4,22,44,0.18)');
  bevelShade.addColorStop(1, 'rgba(3,16,34,0.52)');
  ctx.fillStyle = bevelShade;
  ctx.fillRect(x, top, w + 1, h);
  const footShade = ctx.createLinearGradient(x, y + h - lift - h * 0.34, x, y + h - lift);
  footShade.addColorStop(0, 'rgba(3,16,34,0)');
  footShade.addColorStop(1, 'rgba(3,16,34,0.55)');
  ctx.fillStyle = footShade;
  ctx.fillRect(x, y + h - lift - h * 0.34, w + 1, h * 0.34);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(x, top + 3);
  for (let point = 0; point <= 6; point++) {
    const px = x + (w + 1) * point / 6;
    const py = top + 1 + washNoise(seedX + point, seedY, 90) * 3.2;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(x + w + 1, top + 5);
  ctx.lineTo(x, top + 5);
  ctx.closePath();
  ctx.fillStyle = PALETTE.wallSnow;
  ctx.fill();

  ctx.strokeStyle = 'rgba(8,36,62,0.68)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, top + 0.5, w, h);
  ctx.save();
  ctx.globalAlpha = 0.62;
  ctx.strokeStyle = PALETTE.wallEdge;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(x + 1, top + 5);
  ctx.lineTo(x + w, top + 5);
  ctx.stroke();
  ctx.restore();
  // Hard east arris in deep shade against the lit west rim: the slab edge.
  ctx.strokeStyle = 'rgba(3,18,38,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w - 0.5, top + 4);
  ctx.lineTo(x + w - 0.5, y + h - 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(235,248,255,0.8)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 1, top + 4);
  ctx.lineTo(x + 1, y + h - lift - 2);
  ctx.stroke();
}
