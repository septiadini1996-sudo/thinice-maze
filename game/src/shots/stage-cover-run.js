// Cover shot: mid-lake, cracks eleven tiles behind, map 23% filled.
import { stageRunAlongRoute } from './stage-run-along-route.js';
export function stageCoverRun(run) {
  stageRunAlongRoute(run, 0.52, 23, {
    screen: 'play', steps: 101, wrong: 4, wrongSteps: 8, timeMs: 23300,
    cracksBehind: 11, shells: 1, stars: 1,
    calloutA: 'PICK THROUGH: 25 steps, not 41',
    calloutB: 'REEDS PILE UP: DEAD END',
    message: 'Cracks erase the way back.',
  });
  return run;
}
