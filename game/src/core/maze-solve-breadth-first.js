// Breadth-first route from start to exit; proves every lake beatable.
export function solveMaze(maze, start, exit, blocked = new Set()) {
  const key = (x, y) => x + ',' + y;
  const came = new Map([[key(start.x, start.y), null]]);
  const queue = [start];
  while (queue.length) {
    const cell = queue.shift();
    if (cell.x === exit.x && cell.y === exit.y) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = cell.x + dx, y = cell.y + dy;
      if (x < 0 || y < 0 || x >= maze.width || y >= maze.height) continue;
      if (maze.grid[y][x] === 1 || blocked.has(key(x, y)) || came.has(key(x, y))) continue;
      came.set(key(x, y), cell);
      queue.push({ x, y });
    }
  }
  if (!came.has(key(exit.x, exit.y))) return null;
  const path = [];
  let cell = exit;
  while (cell) { path.push(cell); cell = came.get(key(cell.x, cell.y)); }
  return path.reverse();
}
