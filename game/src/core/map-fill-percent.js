// The map fills with every corridor tile the skater has seen.
export function corridorTiles(maze) {
  let total = 0;
  for (const row of maze.grid) for (const cell of row) if (cell === 0) total++;
  return total;
}
export function mapFillPercent(maze, visited) {
  return Math.round((visited.size / corridorTiles(maze)) * 100);
}
