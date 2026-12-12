// Stage a run partway along its proven route for screenshots.
import { corridorTiles, mapFillPercent } from '../core/map-fill-percent.js';
export function stageRunAlongRoute(run, fraction, targetPct, counters) {
  const route = run.route;
  const index = Math.min(route.length - 1, Math.floor(route.length * fraction));
  run.player = { ...route[index] };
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
  run.cracked = new Set(run.trail.slice(-14, -3).map(cell => cell.x + ',' + cell.y));
  run.broken = new Set(run.trail.slice(0, Math.max(0, run.trail.length - 20))
    .filter((cell, i) => i % 3 === 0).map(cell => cell.x + ',' + cell.y));
  Object.assign(run, counters);
  run.mapPct = mapFillPercent(run.maze, run.visited);
  return run;
}
