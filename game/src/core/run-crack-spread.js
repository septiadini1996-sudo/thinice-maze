// The ice truly collapses behind the skater, in sequence: fresh trail
// cracks, then the sheet tilts and sinks shard by shard, then only black
// water is left. Every step forward, the collapse chases one tile closer.
export function spreadCracks(run) {
  run.cracked.clear();
  run.collapsing.clear();
  const last = run.trail.length - 1;
  for (let i = 0; i < run.trail.length; i++) {
    const cell = run.trail[i];
    if (!cell) continue;
    const key = cell.x + ',' + cell.y;
    const age = last - i;
    if (age < run.crackDelay) continue;
    const over = age - run.crackDelay;
    if (over < 3) run.cracked.add(key);
    else if (over < 7) run.collapsing.set(key, (over - 2) / 5);
    else run.broken.add(key);
  }
  // A tile the skater stands on or just left is never swallowed.
  for (const cell of run.trail.slice(-2)) {
    const key = cell.x + ',' + cell.y;
    run.broken.delete(key);
    run.collapsing.delete(key);
    run.cracked.delete(key);
  }
  run.cracksBehind = Math.max(0, run.crackDelay - Math.max(0, run.wrong - 1) * 2);
  return run.cracksBehind;
}
