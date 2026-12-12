// Snow sparkles glinting on the wall caps, placed by a fixed tile hash.
import { tileTopLeft } from '../config/board-geometry.js';
function sparkleHash(column, row, salt) {
  const wave = Math.sin(column * 41.13 + row * 97.71 + salt * 13.37) * 24634.63;
  return wave - Math.floor(wave);
}

export function drawSnowSparkleOnWalls(ctx, run, tile, board) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let row = 0; row < run.maze.height; row++) {
    for (let column = 0; column < run.maze.width; column++) {
      if (run.maze.grid[row][column] !== 1) continue;
      const glints = 2 + Math.floor(sparkleHash(column, row, 1) * 3);
      for (let glint = 0; glint < glints; glint++) {
        const origin = tileTopLeft(column, row, tile);
        const px = origin.px
          + 3 + sparkleHash(column, row, glint + 4) * Math.max(2, tile.w - 6);
        const py = origin.py - 40
          + sparkleHash(column, row, glint + 9) * Math.max(2, tile.h * 0.55);
        const reach = 2.2 + sparkleHash(column, row, glint + 14) * 2.6;
        const bright = sparkleHash(column, row, glint + 19) > 0.62;
        ctx.strokeStyle = bright
          ? 'rgba(255,255,255,0.95)'
          : 'rgba(190,232,255,0.62)';
        ctx.lineWidth = bright ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(px - reach, py);
        ctx.lineTo(px + reach, py);
        ctx.moveTo(px, py - reach * 0.72);
        ctx.lineTo(px, py + reach * 0.72);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px, py, bright ? 1.25 : 0.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,250,220,0.9)';
        ctx.fill();
      }
    }
  }
  ctx.restore();
}
