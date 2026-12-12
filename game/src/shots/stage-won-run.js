// Won shot: same run finished, ledger with written score formula.
import { stageRunAlongRoute } from './stage-run-along-route.js';
export function stageWonRun(run) {
  stageRunAlongRoute(run, 1, 96, {
    screen: 'won', steps: 176, wrong: 5, wrongSteps: 8, timeMs: 52400,
    cracksBehind: 8, shells: 3, stars: 2, won: true,
    calloutA: 'PICK THROUGH: 25 steps, not 41',
    calloutB: 'REEDS PILE UP: DEAD END',
    message: 'EXIT reached. The ice remembers.',
  });
  return run;
}
