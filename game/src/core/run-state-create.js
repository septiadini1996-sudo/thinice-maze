// Create one run: maze, skater, exit, cracks, tools, counters.
import { GRID } from '../config/board-geometry.js';
import { seededRandom } from './seeded-random.js';
import { lakeSeed } from './hash-string-seed.js';
import { carveMaze } from './maze-carve-depth-first.js';
import { openExtraLoops } from './maze-open-extra-loops.js';
import { solveMaze } from './maze-solve-breadth-first.js';
import { lakeByNumber } from './lake-catalogue-144.js';
import { ALL_TYPES } from '../data/all-maze-types-12.js';
import { ALL_TOOLS } from '../data/all-tools-12.js';
export function createRun(lakeNumber) {
  const lake = lakeByNumber(lakeNumber);
  const type = ALL_TYPES[(lakeNumber - 1) % 12];
  const next = seededRandom(lakeSeed(lakeNumber));
  const maze = carveMaze(next, GRID.roomsX, GRID.roomsY);
  openExtraLoops(next, maze, type.loops);
  const start = { x: 1, y: 1 };
  const exit = { x: maze.width - 2, y: maze.height - 4 };
  return {
    screen: 'play', lake, type, maze, start, exit,
    player: { ...start }, view: { ...start }, glide: null, moveQueue: [],
    facing: 1, exitSeen: false,
    route: solveMaze(maze, start, exit),
    visited: new Set(['1,1']), trail: [{ ...start }],
    cracked: new Set(), collapsing: new Map(), broken: new Set(),
    steps: 0, wrong: 0, timeMs: 0, shells: 0, stars: 0,
    crackDelay: type.crackDelay, cracksBehind: type.crackDelay,
    tools: ALL_TOOLS.map(tool => ({ ...tool })), activeTool: 0,
    message: 'Find the EXIT. The walls hide it until you are close.',
    won: false, lost: false,
  };
}
