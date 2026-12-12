// Run score with the formula written out for the ledger.
export function runScore(run) {
  const timePenalty = Math.round(run.timeMs / 100) * 4;
  const stepPenalty = run.steps * 6;
  const wrongPenalty = run.wrong * 180;
  const mapBonus = run.mapPct * 22;
  const shellBonus = run.shells * 140;
  const total = Math.max(0, 9000 - timePenalty - stepPenalty - wrongPenalty + mapBonus + shellBonus);
  return { total, timePenalty, stepPenalty, wrongPenalty, mapBonus, shellBonus };
}
export function scoreFormulaLine(run) {
  const s = runScore(run);
  return '9000 - time ' + s.timePenalty + ' - steps ' + s.stepPenalty +
    ' - wrong ' + s.wrongPenalty + ' + map ' + s.mapBonus + ' + shells ' + s.shellBonus +
    ' = ' + s.total.toLocaleString('en-US');
}
