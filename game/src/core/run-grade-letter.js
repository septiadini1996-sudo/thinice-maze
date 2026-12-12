// Grade letter from the run score.
export function gradeLetter(score) {
  if (score >= 8500) return 'S';
  if (score >= 7200) return 'A';
  if (score >= 5800) return 'B';
  if (score >= 4200) return 'C';
  return 'D';
}
