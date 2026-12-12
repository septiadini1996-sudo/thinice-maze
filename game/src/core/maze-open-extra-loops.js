// Knock a few extra walls down so the ice offers choices, not one corridor.
import { randomInt } from './seeded-random.js';
export function openExtraLoops(next, maze, count) {
  let opened = 0, guard = 0;
  while (opened < count && guard++ < 400) {
    const x = 1 + randomInt(next, maze.width - 2);
    const y = 1 + randomInt(next, maze.height - 2);
    if (maze.grid[y][x] !== 1) continue;
    const horizontal = maze.grid[y][x - 1] === 0 && maze.grid[y][x + 1] === 0;
    const vertical = maze.grid[y - 1][x] === 0 && maze.grid[y + 1][x] === 0;
    if (horizontal !== vertical) { maze.grid[y][x] = 0; opened++; }
  }
  return opened;
}
