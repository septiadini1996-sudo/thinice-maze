// Cracks spread behind the skater and erase the way back.
export function spreadCracks(run) {
  const behind = run.trail.length - run.crackDelay;
  run.cracked.clear();
  for (let i = Math.max(0, behind - 6); i < behind; i++) {
    const cell = run.trail[i];
    if (cell) run.cracked.add(cell.x + ',' + cell.y);
  }
  for (let i = 0; i < behind - 6; i++) {
    const cell = run.trail[i];
    if (cell) run.broken.add(cell.x + ',' + cell.y);
  }
  run.cracksBehind = Math.max(0, run.crackDelay - Math.max(0, run.wrong - 1) * 2);
  return run.cracksBehind;
}
