// Use the active tool on the ice around the skater.
export function useActiveTool(run) {
  const tool = run.tools[run.activeTool];
  if (!tool || tool.count <= 0) { run.message = 'No ' + (tool ? tool.name : 'tool') + ' left.'; return false; }
  tool.count--;
  run.message = tool.name + ': ' + tool.does + '.';
  if (tool.name === 'LANTERN') {
    for (let y = run.player.y - 3; y <= run.player.y + 3; y++)
      for (let x = run.player.x - 3; x <= run.player.x + 3; x++)
        if (run.maze.grid[y] && run.maze.grid[y][x] === 0) run.visited.add(x + ',' + y);
  }
  if (tool.name === 'ANCHOR') run.crackDelay += 4;
  if (tool.name === 'EMBER') run.cracked.clear();
  return true;
}
