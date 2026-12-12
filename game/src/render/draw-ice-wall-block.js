// Tall ink-wash ice wall, higher than the keeper: layered blue washes,
// rough snow cap, visible brush grain. Nobody sees over this.
import { PALETTE } from '../config/palette-ink-wash-ice.js';

function washNoise(x, y, salt) {
  const value = Math.sin(x * 12.9898 + y * 78.233 + salt * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

export function drawIceWallBlock(ctx, x, y, w, h) {
  // Translucent shadow-wall: the ice floor glows through it, so the
  // keeper and the road stay readable, but cap, face and arris keep
  // the unmistakable nuance of a wall.
  ctx.save();
  ctx.globalAlpha = 0.74;
  // The whole block stays inside its own wall tile. It never climbs
  // into the corridor tile above, so the road always reads as road.
  const inset = 4;
  const bx = x + inset, bw = w - inset * 2;
  const top = y + inset;
  const faceTop = y + h * 0.68;
  const lift = y + h - inset - faceTop;
  const seedX = Math.round(x / Math.max(1, w));
  const seedY = Math.round(y / Math.max(1, h));

  // Deep cast shadow thrown down and to the right onto the corridor ice,
  // layered in three soft steps so the wall stands proud of the floor.
  ctx.fillStyle = 'rgba(6,28,52,0.16)';
  ctx.fillRect(bx + 3, top + 5, bw, h - inset * 2);
  ctx.fillStyle = 'rgba(6,28,52,0.22)';
  ctx.fillRect(bx + 2, top + 3, bw, h - inset * 2);
  ctx.fillStyle = 'rgba(5,24,46,0.3)';
  ctx.fillRect(bx + 1, top + 1.5, bw, h - inset * 2);

  ctx.fillStyle = PALETTE.wallFace;
  ctx.fillRect(bx, faceTop, bw, lift);
  // The south face in deep shade, darker toward the ice line.
  const faceShade = ctx.createLinearGradient(bx, faceTop, bx, y + h - inset);
  faceShade.addColorStop(0, 'rgba(10,40,68,0.25)');
  faceShade.addColorStop(1, 'rgba(4,20,40,0.78)');
  ctx.fillStyle = faceShade;
  ctx.fillRect(bx, faceTop, bw, lift);

  const body = ctx.createLinearGradient(bx, top, bx + bw, faceTop);
  body.addColorStop(0, '#477fa8');
  body.addColorStop(0.38, PALETTE.wallTop);
  body.addColorStop(0.72, '#244f73');
  body.addColorStop(1, '#183d5e');
  ctx.fillStyle = body;
  ctx.fillRect(bx, top, bw, faceTop - top);

  ctx.save();
  ctx.beginPath();
  ctx.rect(bx, top, bw, faceTop - top);
  ctx.clip();

  for (let band = 0; band < 4; band++) {
    const bandY = top + (faceTop - top) * (0.18 + band * 0.2);
    const drift = (washNoise(seedX, seedY, band) - 0.5) * h * 0.16;
    ctx.beginPath();
    ctx.moveTo(bx - 3, bandY + drift);
    ctx.bezierCurveTo(
      bx + bw * 0.28, bandY - h * 0.1 + drift,
      bx + bw * 0.62, bandY + h * 0.1 - drift,
      bx + bw + 3, bandY - drift,
    );
    ctx.lineTo(bx + bw + 3, bandY + h * 0.13 - drift);
    ctx.bezierCurveTo(
      bx + bw * 0.62, bandY + h * 0.22 - drift,
      bx + bw * 0.28, bandY + h * 0.02 + drift,
      bx - 3, bandY + h * 0.13 + drift,
    );
    ctx.closePath();
    ctx.fillStyle = band % 2 === 0
      ? 'rgba(126,184,219,0.16)'
      : 'rgba(8,38,66,0.18)';
    ctx.fill();
  }

  ctx.lineCap = 'round';
  for (let stroke = 0; stroke < 9; stroke++) {
    const startX = bx + bw * (0.06 + washNoise(seedX, seedY, stroke + 10) * 0.72);
    const startY = top + (faceTop - top) * (0.12 + washNoise(seedX, seedY, stroke + 20) * 0.72);
    const length = bw * (0.18 + washNoise(seedX, seedY, stroke + 30) * 0.34);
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
    const grainX = bx + 2 + washNoise(seedX, seedY, grain + 50) * Math.max(1, bw - 4);
    const grainY = top + 3 + washNoise(seedX, seedY, grain + 70) * Math.max(1, faceTop - top - 6);
    ctx.beginPath();
    ctx.ellipse(grainX, grainY, 1.4 + grain % 3, 0.65, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = grain % 4 === 0
      ? 'rgba(232,244,250,0.34)'
      : 'rgba(7,34,58,0.22)';
    ctx.fill();
  }
  // Inner bevel: light catches the north-west rim, the south-east sinks
  // into deep blue shade, so every block reads as a raised slab of ice.
  const bevelShade = ctx.createLinearGradient(bx, top, bx + bw, faceTop);
  bevelShade.addColorStop(0, 'rgba(220,242,252,0.22)');
  bevelShade.addColorStop(0.42, 'rgba(220,242,252,0)');
  bevelShade.addColorStop(0.78, 'rgba(4,22,44,0.18)');
  bevelShade.addColorStop(1, 'rgba(3,16,34,0.52)');
  ctx.fillStyle = bevelShade;
  ctx.fillRect(bx, top, bw, faceTop - top);
  const footShade = ctx.createLinearGradient(bx, faceTop - h * 0.2, bx, faceTop);
  footShade.addColorStop(0, 'rgba(3,16,34,0)');
  footShade.addColorStop(1, 'rgba(3,16,34,0.55)');
  ctx.fillStyle = footShade;
  ctx.fillRect(bx, faceTop - h * 0.2, bw, h * 0.2);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(bx, top + 3);
  for (let point = 0; point <= 6; point++) {
    const px = bx + bw * point / 6;
    const py = top + 1 + washNoise(seedX + point, seedY, 90) * 3.2;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(bx + bw, top + 5);
  ctx.lineTo(bx, top + 5);
  ctx.closePath();
  ctx.fillStyle = PALETTE.wallSnow;
  ctx.fill();

  ctx.strokeStyle = 'rgba(8,36,62,0.68)';
  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 0.5, top + 0.5, bw - 1, h - inset * 2 - 1);
  ctx.save();
  ctx.globalAlpha = 0.62;
  ctx.strokeStyle = PALETTE.wallEdge;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(bx + 1, top + 5);
  ctx.lineTo(bx + bw - 1, top + 5);
  ctx.stroke();
  ctx.restore();
  // Hard east arris in deep shade against the lit west rim: the slab edge.
  ctx.strokeStyle = 'rgba(3,18,38,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + bw - 0.5, top + 4);
  ctx.lineTo(bx + bw - 0.5, y + h - inset - 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(235,248,255,0.8)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(bx + 1, top + 4);
  ctx.lineTo(bx + 1, faceTop - 2);
  ctx.stroke();
  ctx.restore();
  // A firm dark outline over the translucency keeps the wall readable.
  ctx.strokeStyle = 'rgba(10,42,70,0.85)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(bx + 0.8, top + 0.8, bw - 1.6, h - 9.6);
}
