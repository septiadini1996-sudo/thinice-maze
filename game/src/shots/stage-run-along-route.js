// Stage a run partway along its proven route for screenshots, with the
// collapse chasing in sequence: cracked, sinking shards, open water.
import { corridorTiles, mapFillPercent } from '../core/map-fill-percent.js';
import { spreadCracks } from '../core/run-crack-spread.js';
export function stageRunAlongRoute(run, fraction, targetPct, counters) {
  const route = run.route;
  const index = Math.min(route.length - 1, Math.floor(route.length * fraction));
  run.player = { ...route[index] };
  run.view = { ...route[index] };
  run.glide = null;
  run.cam = null;
  run.facing = route[index].x >= route[Math.max(0, index - 1)].x ? 1 : -1;
  run.trail = route.slice(0, index + 1).map(cell => ({ ...cell }));
  run.visited = new Set(run.trail.map(cell => cell.x + ',' + cell.y));
  const target = Math.round(corridorTiles(run.maze) * targetPct / 100);
  const queue = run.trail.slice();
  while (run.visited.size < target && queue.length) {
    const cell = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = cell.x + dx, y = cell.y + dy;
      if (run.maze.grid[y] && run.maze.grid[y][x] === 0 && !run.visited.has(x + ',' + y)) {
        run.visited.add(x + ',' + y);
        queue.push({ x, y });
        if (run.visited.size >= target) break;
      }
    }
  }
  run.cracked = new Set();
  run.collapsing = new Map();
  run.broken = new Set();
  spreadCracks(run);
  run.exitSeen = Math.hypot(run.exit.x - run.player.x, run.exit.y - run.player.y) <= 4.5;
  Object.assign(run, counters);
  if (run.won) run.exitSeen = true;
  run.mapPct = mapFillPercent(run.maze, run.visited);
  return run;
}
