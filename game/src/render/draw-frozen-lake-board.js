// The frozen lake from above through a following camera: big tiles, only
// part of the maze in frame. The keeper is shorter than the walls and
// cannot see the EXIT until close. Behind them, tiles crack, collapse,
// then open water, chasing in sequence.
import { BOARD, VIEW, tileSize, tileCenter, tileTopLeft, followCamera } from '../config/board-geometry.js';
import { drawCorridorIce } from './draw-corridor-ice.js';
import { drawIceWallBlock } from './draw-ice-wall-block.js';
import { drawCrackLines } from './draw-crack-lines.js';
import { drawGlowingCracksBehindSkater } from './draw-glowing-cracks-behind-skater.js';
import { drawBrokenHole } from './draw-broken-hole.js';
import { drawCollapsingTile } from './draw-collapsing-tile.js';
import { drawExitFlag } from './draw-exit-flag.js';
import { drawSkaterKeeper } from './draw-skater-keeper.js';
import { drawSnowSparkleOnWalls } from './draw-snow-sparkle-on-walls.js';
import { drawLanternLightSweep } from './draw-lantern-light-sweep.js';
import { drawInkWashCorridorTexture } from './draw-ink-wash-corridor-texture.js';
import { drawFogOfWar, exitInSight } from './draw-fog-of-war.js';
import { drawEntranceGate } from './draw-entrance-gate.js';
export function drawFrozenLakeBoard(ctx, run, tick) {
  const tile = tileSize();
  const view = run.view || run.player;
  const cam = followCamera(run);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(BOARD.x - 8, BOARD.y - 52, BOARD.width + 16, BOARD.height + 60, 16);
  ctx.fillStyle = '#0d2c46';
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(BOARD.x, BOARD.y - 44, BOARD.width, BOARD.height + 44, 12);
  ctx.clip();
  const x0 = Math.max(0, Math.floor(cam.x) - 1);
  const x1 = Math.min(run.maze.width - 1, Math.ceil(cam.x + VIEW.tilesX) + 1);
  const y0 = Math.max(0, Math.floor(cam.y) - 1);
  const y1 = Math.min(run.maze.height - 1, Math.ceil(cam.y + VIEW.tilesY) + 1);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const { px, py } = tileTopLeft(x, y, tile);
      drawCorridorIce(ctx, px, py, tile.w, tile.h, (x + y) % 3 === 0);
      if (run.maze.grid[y][x] === 0) {
        drawInkWashCorridorTexture(ctx, px, py, tile.w, tile.h, x, y);
      }
    }
    for (let x = x0; x <= x1; x++) {
      const key = x + ',' + y;
      const c = tileCenter(x, y, tile);
      if (run.maze.grid[y][x] !== 0) continue;
      if (run.broken.has(key)) drawBrokenHole(ctx, c.cx, c.cy, tile.w, tile.h);
      else if (run.collapsing.has(key)) {
        drawCollapsingTile(ctx, c.cx, c.cy, tile.w, tile.h, run.collapsing.get(key), tick);
      } else if (run.cracked.has(key)) {
        drawCrackLines(ctx, c.cx, c.cy, tile.w, tile.h, (x + y) % 2 === 0);
      }
    }
  }
  drawGlowingCracksBehindSkater(ctx, run, tile, tick);
  // Depth by row: walls of a row, then the keeper if standing in that
  // row, then the next row's walls in front. The keeper is sized to
  // fit inside one corridor tile, feet on the floor, never on a wall.
  const playerRow = Math.round(view.y);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const { px, py } = tileTopLeft(x, y, tile);
      if (run.maze.grid[y][x] === 1) drawIceWallBlock(ctx, px, py, tile.w, tile.h);
    }
    if (y === playerRow) {
      const playerC = tileCenter(view.x, view.y, tile);
      drawSkaterKeeper(ctx, playerC.cx, playerC.cy + 8, run.facing, tick, 0.95);
    }
  }
  drawSnowSparkleOnWalls(ctx, run, tile, BOARD);
  if (run.start.x >= x0 && run.start.x <= x1 && run.start.y >= y0 && run.start.y <= y1) {
    drawEntranceGate(ctx, run, tile, tick);
  }
  if (exitInSight(run)) {
    const exitC = tileCenter(run.exit.x, run.exit.y, tile);
    ctx.save();
    ctx.globalAlpha = 0.3 + 0.12 * Math.sin(tick / 300);
    ctx.beginPath();
    ctx.arc(exitC.cx, exitC.cy, 42, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd977';
    ctx.fill();
    ctx.restore();
    drawExitFlag(ctx, exitC.cx, exitC.cy, tick);
  }
  drawFogOfWar(ctx, run, tile, tick);
  drawLanternLightSweep(ctx, run, tile, tick);
  ctx.restore();
}
