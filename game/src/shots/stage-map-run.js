// Map shot: same run later, map 72% filled.
import { stageRunAlongRoute } from './stage-run-along-route.js';
export function stageMapRun(run) {
  stageRunAlongRoute(run, 0.78, 72, {
    screen: 'map', steps: 148, wrong: 5, wrongSteps: 8, timeMs: 41600,
    cracksBehind: 8, shells: 2, stars: 2,
    calloutA: 'PICK THROUGH: 25 steps, not 41',
    calloutB: 'REEDS PILE UP: DEAD END',
    message: 'The map fills as you go.',
  });
  return run;
}
