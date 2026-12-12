// The entrance gate: the keeper walks in through this door in the outer
// wall, never appearing in the middle of the lake. Twin timber posts, an
// arched lintel with a lantern, doors swung open, footprints leading in.
import { BOARD, tileCenter } from '../config/board-geometry.js';
export function drawEntranceGate(ctx, run, tile, tick) {
  const c = tileCenter(run.start.x, run.start.y, tile);
  const gateX = c.cx - tile.w * 0.32;
  const baseY = c.cy + tile.h * 0.52;
  const postH = tile.h * 1.45;
  ctx.save();
  // Stone steps down from the door onto the corridor ice.
  ctx.fillStyle = '#8fb8cc';
  ctx.fillRect(gateX - 6, baseY - 4, tile.w * 0.9, 5);
  ctx.fillStyle = '#6f9db8';
  ctx.fillRect(gateX - 2, baseY + 1, tile.w * 0.75, 5);
  // Footprints from the gate into the maze, the way the keeper came in.
  ctx.fillStyle = 'rgba(30,90,130,0.55)';
  for (let step = 0; step < 4; step++) {
    ctx.beginPath();
    ctx.ellipse(gateX + 14 + step * 11, baseY - 8 + (step % 2) * 7, 4.2, 2.4, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Open double doors, swung back against the wall.
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(gateX + side * 13, baseY);
    ctx.rotate(side * 0.5);
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(side < 0 ? -13 : 0, -postH * 0.72, 13, postH * 0.72);
    ctx.strokeStyle = '#3d2712';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(side < 0 ? -13 : 0, -postH * 0.72, 13, postH * 0.72);
    ctx.strokeStyle = 'rgba(255,217,119,0.7)';
    ctx.beginPath();
    ctx.moveTo(side < 0 ? -13 : 0, -postH * 0.4);
    ctx.lineTo(side < 0 ? 0 : 13, -postH * 0.4);
    ctx.stroke();
    ctx.restore();
  }
  // Timber posts and arched lintel, taller than the keeper, snow on top.
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#5a3a1c';
    ctx.fillRect(gateX + side * 16 - 4, baseY - postH, 8, postH);
    ctx.fillStyle = '#7a5228';
    ctx.fillRect(gateX + side * 16 - 4, baseY - postH, 3, postH);
  }
  ctx.beginPath();
  ctx.moveTo(gateX - 24, baseY - postH + 8);
  ctx.quadraticCurveTo(gateX, baseY - postH - 18, gateX + 24, baseY - postH + 8);
  ctx.lineTo(gateX + 24, baseY - postH + 20);
  ctx.quadraticCurveTo(gateX, baseY - postH - 6, gateX - 24, baseY - postH + 20);
  ctx.closePath();
  ctx.fillStyle = '#5a3a1c';
  ctx.fill();
  ctx.strokeStyle = '#e8f4fa';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gateX - 24, baseY - postH + 8);
  ctx.quadraticCurveTo(gateX, baseY - postH - 18, gateX + 24, baseY - postH + 8);
  ctx.stroke();
  // Hanging lantern in the arch, the light the keeper entered by.
  const sway = Math.sin(tick / 600) * 2;
  ctx.strokeStyle = '#3d2712';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gateX, baseY - postH - 4);
  ctx.lineTo(gateX + sway, baseY - postH + 12);
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.arc(gateX + sway, baseY - postH + 19, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd977';
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#3d2712';
  ctx.fillRect(gateX + sway - 5, baseY - postH + 12, 10, 14);
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(gateX + sway - 3, baseY - postH + 14, 6, 10);
  // Cream plaque naming the door, readable in the frame.
  ctx.beginPath();
  ctx.roundRect(gateX - 26, baseY + 8, 106, 20, 6);
  ctx.fillStyle = '#fdf6e3';
  ctx.fill();
  ctx.strokeStyle = '#0f5e63';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#3a2a18';
  ctx.font = '800 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ENTRANCE GATE', gateX + 27, baseY + 18.5);
  ctx.restore();
}
