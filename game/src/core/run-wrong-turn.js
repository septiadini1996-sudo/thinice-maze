// A wrong turn is entering a dead end that is not the EXIT.
import { isDeadEnd } from './maze-dead-ends.js';
export function countWrongTurn(run, cell) {
  const atExit = cell.x === run.exit.x && cell.y === run.exit.y;
  if (!atExit && isDeadEnd(run.maze, cell)) {
    run.wrong++;
    run.message = 'Wrong turn ' + run.wrong + ': the cracks come closer.';
    return true;
  }
  return false;
}
