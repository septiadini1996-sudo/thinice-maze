// Won ledger: score formula, grade medallion, shells, stars, badges.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawPlayScreen } from './draw-play-screen.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
import { runScore, scoreFormulaLine } from '../core/run-score-formula.js';
import { gradeLetter } from '../core/run-grade-letter.js';
import { formatRunTime } from '../core/format-run-time.js';
import { ALL_BADGES } from '../data/all-badges-36.js';
export function drawWonScreen(ctx, run, tick) {
  drawPlayScreen(ctx, run, tick);
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#0b2239';
  ctx.fillRect(0, 0, 1024, 612);
  ctx.restore();
  drawCreamPanel(ctx, 192, 84, 640, 452);
  drawFitted(ctx, 'LAKE ' + run.lake.number + ' CROSSED', 512, 126, 600, 34, PALETTE.ink, 'center', '800');
  const score = runScore(run);
  ctx.beginPath();
  ctx.arc(512, 212, 52, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = PALETTE.teal;
  ctx.stroke();
  drawFitted(ctx, gradeLetter(score.total), 512, 214, 90, 56, PALETTE.ink, 'center', '800');
  drawFitted(ctx, 'RUN SCORE ' + score.total.toLocaleString('en-US'), 512, 292, 600, 28, PALETTE.ink, 'center', '800');
  drawFitted(ctx, scoreFormulaLine(run), 512, 324, 610, 14, PALETTE.teal, 'center', '700');
  const rows = [
    ['TIME', formatRunTime(run.timeMs)], ['STEPS', String(run.steps)],
    ['WRONG TURNS', String(run.wrong)], ['MAP FILLED', run.mapPct + '%'],
    ['SHELLS', run.shells + ' of 3'], ['STARS', run.stars + ' of 3'],
  ];
  rows.forEach(([label, value], i) => {
    const x = 252 + (i % 3) * 190, y = 372 + Math.floor(i / 3) * 58;
    drawFitted(ctx, label, x, y, 170, 13, PALETTE.teal, 'left', '800');
    drawFitted(ctx, value, x, y + 24, 170, 24, PALETTE.ink, 'left', '800');
  });
  drawFitted(ctx, 'BADGES: ' + ALL_BADGES.slice(0, 4).map(badge => badge.name).join(' · '),
    512, 492, 610, 14, PALETTE.ink, 'center', '700');
  drawFitted(ctx, '[N] NEXT LAKE · [R] SKATE IT AGAIN', 512, 518, 610, 15, PALETTE.teal, 'center', '800');
}
