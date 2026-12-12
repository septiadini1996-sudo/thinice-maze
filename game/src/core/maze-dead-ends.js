// Dead ends are where wrong turns are counted and shells hide.
export function deadEnds(maze) {
  const ends = [];
  for (let y = 1; y < maze.height - 1; y++) for (let x = 1; x < maze.width - 1; x++) {
    if (maze.grid[y][x] !== 0) continue;
    const open = [[1, 0], [-1, 0], [0, 1], [0, -1]]
      .filter(([dx, dy]) => maze.grid[y + dy][x + dx] === 0).length;
    if (open === 1) ends.push({ x, y });
  }
  return ends;
}
export function isDeadEnd(maze, cell) {
  return deadEnds(maze).some(end => end.x === cell.x && end.y === cell.y);
}
