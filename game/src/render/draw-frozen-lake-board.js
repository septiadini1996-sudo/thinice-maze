// The whole frozen lake from above: corridors, walls, cracks, skater, EXIT.
import { BOARD, tileSize, tileCenter } from '../config/board-geometry.js';
import { drawCorridorIce } from './draw-corridor-ice.js';
import { drawIceWallBlock } from './draw-ice-wall-block.js';
import { drawCrackLines } from './draw-crack-lines.js';
import { drawGlowingCracksBehindSkater } from './draw-glowing-cracks-behind-skater.js';
import { drawBrokenHole } from './draw-broken-hole.js';
import { drawExitFlag } from './draw-exit-flag.js';
import { drawSkaterKeeper } from './draw-skater-keeper.js';
import { drawSnowSparkleOnWalls } from './draw-snow-sparkle-on-walls.js';
import { drawLanternLightSweep } from './draw-lantern-light-sweep.js';
import { drawInkWashCorridorTexture } from './draw-ink-wash-corridor-texture.js';
export function drawFrozenLakeBoard(ctx, run, tick) {
  const tile = tileSize(run.maze.width, run.maze.height);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(BOARD.x - 8, BOARD.y - 8, BOARD.width + 16, BOARD.height + 16, 16);
  ctx.fillStyle = '#0d2c46';
  ctx.fill();
  ctx.restore();
  for (let y = 0; y < run.maze.height; y++) for (let x = 0; x < run.maze.width; x++) {
    const px = BOARD.x + x * tile.w, py = BOARD.y + y * tile.h;
    if (run.maze.grid[y][x] === 0) {
      drawCorridorIce(ctx, px, py, tile.w, tile.h, (x + y) % 3 === 0);
      drawInkWashCorridorTexture(ctx, px, py, tile.w, tile.h, x, y);
    }
  }
  for (let y = 0; y < run.maze.height; y++) for (let x = 0; x < run.maze.width; x++) {
    const px = BOARD.x + x * tile.w, py = BOARD.y + y * tile.h;
    if (run.maze.grid[y][x] === 1) drawIceWallBlock(ctx, px, py, tile.w, tile.h);
  }
  drawSnowSparkleOnWalls(ctx, run, tile, BOARD);
  for (const key of run.broken) {
    const [x, y] = key.split(',').map(Number);
    const c = tileCenter(x, y, tile);
    drawBrokenHole(ctx, c.cx, c.cy, tile.w, tile.h);
  }
  for (const key of run.cracked) {
    const [x, y] = key.split(',').map(Number);
    const c = tileCenter(x, y, tile);
    drawCrackLines(ctx, c.cx, c.cy, tile.w, tile.h, (x + y) % 2 === 0);
  }
  drawGlowingCracksBehindSkater(ctx, run, tile, tick);
  drawLanternLightSweep(ctx, run, tile, tick);
  const exitC = tileCenter(run.exit.x, run.exit.y, tile);
  ctx.save();
  ctx.globalAlpha = 0.3 + 0.12 * Math.sin(tick / 300);
  ctx.beginPath();
  ctx.arc(exitC.cx, exitC.cy, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd977';
  ctx.fill();
  ctx.restore();
  drawExitFlag(ctx, exitC.cx, exitC.cy, tick);
  const playerC = tileCenter(run.player.x, run.player.y, tile);
  drawSkaterKeeper(ctx, playerC.cx, playerC.cy - 9, run.facing, tick, 1.74);
}
