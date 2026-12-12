// Selftest ledger: catalogue counts, solvability, replay, score arithmetic.
import { createRun } from '../core/run-state-create.js';
import { movePlayer } from '../core/run-move-player.js';
import { solveMaze } from '../core/maze-solve-breadth-first.js';
import { lakeCatalogue } from '../core/lake-catalogue-144.js';
import { shellTotal, starTotal } from '../core/shell-and-star-totals.js';
import { ALL_TOOLS } from '../data/all-tools-12.js';
import { ALL_TYPES } from '../data/all-maze-types-12.js';
import { ALL_REACHES } from '../data/all-reaches-12.js';
import { ALL_BADGES } from '../data/all-badges-36.js';
import { FEATURED_LAKES } from '../data/featured-lakes-48.js';
import { runScore } from '../core/run-score-formula.js';
import { stageCoverRun } from '../shots/stage-cover-run.js';
import { stageWonRun } from '../shots/stage-won-run.js';
import { advanceView } from '../core/run-view-advance.js';
import { tileSize } from '../config/board-geometry.js';

let passed = 0, failed = 0;
function check(name, condition) {
  if (condition) { passed++; console.log('ok - ' + name); }
  else { failed++; console.log('FAIL - ' + name); }
}
check('catalogue has 144 lakes', lakeCatalogue().length === 144);
check('12 reaches', ALL_REACHES.length === 12);
check('12 maze types', ALL_TYPES.length === 12);
check('12 tools', ALL_TOOLS.length === 12);
check('36 badges', ALL_BADGES.length === 36);
check('48 featured lakes', FEATURED_LAKES.length === 48);
check('360 shells', shellTotal() === 360);
check('360 stars', starTotal() === 360);
for (const number of [1, 37, 85, 120, 144]) {
  const run = createRun(number);
  check('lake ' + number + ' solvable', Array.isArray(solveMaze(run.maze, run.start, run.exit)));
}
const replayA = createRun(85), replayB = createRun(85);
check('seed replay identical maze', JSON.stringify(replayA.maze.grid) === JSON.stringify(replayB.maze.grid));
const skater = createRun(85);
const route = skater.route;
for (let i = 1; i < route.length; i++) {
  movePlayer(skater, route[i].x - route[i - 1].x, route[i].y - route[i - 1].y);
}
check('bot skates route to EXIT and wins', skater.won === true);
check('cracks spread behind skater', skater.cracked.size + skater.broken.size > 0);
check('collapse chases in sequence', skater.collapsing.size + skater.broken.size > 0);
const fresh = createRun(85);
check('EXIT hidden from start', fresh.exitSeen === false);
const tile = tileSize(fresh.maze.width, fresh.maze.height);
check('tiles large enough for footprint', tile.w >= 88 && tile.h >= 72);
const glideRun = createRun(85);
const firstStep = glideRun.route[1];
movePlayer(glideRun, firstStep.x - 1, firstStep.y - 1);
advanceView(glideRun, 95);
const midGlide = Math.abs(glideRun.view.x - 1) + Math.abs(glideRun.view.y - 1);
check('skater glides smoothly between tiles', midGlide > 0.2 && midGlide < 1);
const cover = stageCoverRun(createRun(85));
check('cover map 23% filled', cover.mapPct === 23);
check('cover cracks 11 behind', cover.cracksBehind === 11);
const won = stageWonRun(createRun(85));
check('won map 96% filled', won.mapPct === 96);
check('won score positive', runScore(won).total > 0);
const floorOnly = [...cover.cracked, ...cover.broken, ...cover.collapsing.keys()]
  .every(key => { const [x, y] = key.split(',').map(Number); return cover.maze.grid[y][x] === 0; });
check('cracks only on corridor floor', floorOnly);
check('keeper stands on corridor floor', cover.maze.grid[cover.player.y][cover.player.x] === 0);
check('keeper fits inside one tile', 62 * 0.95 < tile.h && 60 * 0.95 < tile.w);
console.log(passed + '/' + (passed + failed) + ' selftests passed');
if (failed) process.exitCode = 1;
