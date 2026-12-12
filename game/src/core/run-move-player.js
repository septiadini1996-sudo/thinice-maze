// Move the skater one tile; walls and broken holes refuse.
import { spreadCracks } from './run-crack-spread.js';
import { countWrongTurn } from './run-wrong-turn.js';
export function movePlayer(run, dx, dy) {
  if (run.won || run.lost) return false;
  const x = run.player.x + dx, y = run.player.y + dy;
  if (x < 0 || y < 0 || x >= run.maze.width || y >= run.maze.height) return false;
  if (run.maze.grid[y][x] === 1) { run.message = 'Ice wall. The pick can break it.'; return false; }
  if (run.broken.has(x + ',' + y)) { run.message = 'Broken ice. A plank can cross it.'; return false; }
  run.player = { x, y };
  if (dx !== 0) run.facing = dx;
  run.steps++;
  run.trail.push({ x, y });
  run.visited.add(x + ',' + y);
  countWrongTurn(run, run.player);
  spreadCracks(run);
  if (x === run.exit.x && y === run.exit.y) {
    run.won = true; run.screen = 'won';
    run.message = 'EXIT reached. The ice remembers.';
  }
  return true;
}
