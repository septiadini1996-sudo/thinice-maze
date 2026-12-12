// Move the skater one tile; walls, collapsing sheets and open water refuse.
// The visible keeper glides after the logical step, and the EXIT only
// becomes known once the keeper is close enough to see it.
import { spreadCracks } from './run-crack-spread.js';
import { countWrongTurn } from './run-wrong-turn.js';
import { beginGlide } from './run-view-advance.js';
export function movePlayer(run, dx, dy) {
  if (run.won || run.lost) return false;
  const x = run.player.x + dx, y = run.player.y + dy;
  if (x < 0 || y < 0 || x >= run.maze.width || y >= run.maze.height) return false;
  if (run.maze.grid[y][x] === 1) { run.message = 'Ice wall. The pick can break it.'; return false; }
  if (run.broken.has(x + ',' + y)) { run.message = 'Open water. A plank can cross it.'; return false; }
  if (run.collapsing.has(x + ',' + y)) { run.message = 'That sheet is sinking. Keep moving.'; return false; }
  const from = { ...run.player };
  run.player = { x, y };
  beginGlide(run, from, run.player);
  if (dx !== 0) run.facing = dx;
  run.steps++;
  run.trail.push({ x, y });
  run.visited.add(x + ',' + y);
  countWrongTurn(run, run.player);
  spreadCracks(run);
  if (Math.hypot(run.exit.x - x, run.exit.y - y) <= 4.5 && !run.exitSeen) {
    run.exitSeen = true;
    run.message = 'The red EXIT flag, through the mist.';
  }
  if (x === run.exit.x && y === run.exit.y) {
    run.won = true; run.screen = 'won'; run.exitSeen = true;
    run.message = 'EXIT reached. The ice remembers.';
  }
  return true;
}
