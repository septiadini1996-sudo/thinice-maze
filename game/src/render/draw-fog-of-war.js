// Fog of war: the keeper is shorter than the walls, so the lake beyond
// lantern range is only a dim memory. The EXIT flag is not drawn at all
// until the keeper is close enough to see it over the ice.
import { BOARD, tileCenter, tileTopLeft } from '../config/board-geometry.js';
export const SIGHT_RADIUS = 4.5;
export function exitInSight(run) {
  const dx = run.exit.x - run.player.x;
  const dy = run.exit.y - run.player.y;
  return Math.hypot(dx, dy) <= SIGHT_RADIUS;
}
export function drawFogOfWar(ctx, run, tile, tick) {
  const view = run.view || run.player;
  for (let y = 0; y < run.maze.height; y++) {
    for (let x = 0; x < run.maze.width; x++) {
      const dist = Math.hypot(x - view.x, y - view.y);
      let alpha = 0;
      if (dist > 2.8) alpha = Math.min(0.66, (dist - 2.8) / 3.2 * 0.66);
      if (run.visited.has(x + ',' + y)) alpha = Math.min(alpha, 0.24);
      if (alpha <= 0.01) continue;
      const { px, py } = tileTopLeft(x, y, tile);
      ctx.fillStyle = 'rgba(7,24,44,' + alpha.toFixed(3) + ')';
      ctx.fillRect(px - 1, py - 44, tile.w + 2, tile.h + 45);
    }
  }
  // Drifting mist banks soften the hard edge of the lantern circle.
  const { cx, cy } = tileCenter(view.x, view.y, tile);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(BOARD.x, BOARD.y - 44, BOARD.width, BOARD.height + 44, 12);
  ctx.clip();
  for (let bank = 0; bank < 7; bank++) {
    const angle = bank / 7 * Math.PI * 2 + tick / 9000;
    const bx = cx + Math.cos(angle) * tile.w * 4.4;
    const by = cy + Math.sin(angle) * tile.h * 4.4;
    const mist = ctx.createRadialGradient(bx, by, 4, bx, by, tile.w * 2.2);
    mist.addColorStop(0, 'rgba(190,220,240,0.20)');
    mist.addColorStop(1, 'rgba(190,220,240,0)');
    ctx.fillStyle = mist;
    ctx.beginPath();
    ctx.arc(bx, by, tile.w * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
