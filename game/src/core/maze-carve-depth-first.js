// Carve a perfect maze on a room grid; walls live on the tile grid between rooms.
import { shuffled } from './seeded-random.js';
export function carveMaze(next, roomsX, roomsY) {
  const width = roomsX * 2 + 1, height = roomsY * 2 + 1;
  const grid = Array.from({ length: height }, () => Array(width).fill(1));
  const seen = new Set(['0,0']);
  const stack = [{ x: 0, y: 0 }];
  grid[1][1] = 0;
  while (stack.length) {
    const room = stack[stack.length - 1];
    const options = shuffled(next, [
      { x: room.x + 1, y: room.y }, { x: room.x - 1, y: room.y },
      { x: room.x, y: room.y + 1 }, { x: room.x, y: room.y - 1 },
    ]).filter(p => p.x >= 0 && p.y >= 0 && p.x < roomsX && p.y < roomsY && !seen.has(p.x + ',' + p.y));
    if (!options.length) { stack.pop(); continue; }
    const nextRoom = options[0];
    seen.add(nextRoom.x + ',' + nextRoom.y);
    grid[nextRoom.y * 2 + 1][nextRoom.x * 2 + 1] = 0;
    grid[room.y + nextRoom.y + 1][room.x + nextRoom.x + 1] = 0;
    stack.push(nextRoom);
  }
  return { grid, width, height };
}
