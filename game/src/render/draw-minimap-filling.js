// Minimap that fills as you skate; the EXIT is marked only once seen.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
export function drawMinimap(ctx, run, x, y, w, h, title) {
  drawCreamPanel(ctx, x, y, w, h);
  drawFitted(ctx, title, x + 14, y + 18, w - 28, 13, PALETTE.teal, 'left', '800');
  const mapX = x + 14, mapY = y + 30, mapW = w - 28, mapH = h - 62;
  const tw = mapW / run.maze.width, th = mapH / run.maze.height;
  ctx.fillStyle = '#e9e2cb';
  ctx.fillRect(mapX, mapY, mapW, mapH);
  for (let gy = 0; gy < run.maze.height; gy++) for (let gx = 0; gx < run.maze.width; gx++) {
    if (run.maze.grid[gy][gx] === 1) continue;
    const seen = run.visited.has(gx + ',' + gy);
    ctx.fillStyle = seen ? '#1d7f8c' : '#cfd8c9';
    ctx.fillRect(mapX + gx * tw, mapY + gy * th, tw + 0.5, th + 0.5);
  }
  for (const key of run.cracked) {
    const [gx, gy] = key.split(',').map(Number);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mapX + gx * tw, mapY + gy * th, tw, 2);
  }
  if (run.exitSeen) {
    ctx.fillStyle = PALETTE.red;
    ctx.fillRect(mapX + run.exit.x * tw - 2, mapY + run.exit.y * th - 2, tw + 4, th + 4);
  }
  for (const key of run.broken) {
    const [gx, gy] = key.split(',').map(Number);
    ctx.fillStyle = '#07304a';
    ctx.fillRect(mapX + gx * tw, mapY + gy * th, tw, th);
  }
  // Entrance gate marker: where the keeper came in, always remembered.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(mapX + run.start.x * tw - 2, mapY + run.start.y * th - 2, tw + 4, th + 4);
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(mapX + run.start.x * tw + tw * 0.3, mapY + run.start.y * th + th * 0.3, tw * 0.4, th * 0.4);
  ctx.beginPath();
  ctx.arc(mapX + (run.player.x + 0.5) * tw, mapY + (run.player.y + 0.5) * th, 5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  drawFitted(ctx, 'MAP ' + run.mapPct + '% FILLED', x + 14, y + h - 16, w - 28, 15, PALETTE.ink, 'left', '800');
}
