// Dominant decision banner: danger first, rule second, wrong-turn price last.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';

export function drawDecisionBanner(ctx, run) {
  ctx.save();
  ctx.shadowColor = 'rgba(88,205,255,0.55)';
  ctx.shadowBlur = 18;
  drawCreamPanel(ctx, 278, 10, 460, 96);
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(278, 10, 460, 96, 12);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  const titleGradient = ctx.createLinearGradient(286, 18, 730, 62);
  titleGradient.addColorStop(0, '#0a4b55');
  titleGradient.addColorStop(0.52, PALETTE.teal);
  titleGradient.addColorStop(1, '#15717a');
  ctx.beginPath();
  ctx.roundRect(290, 17, 436, 40, 10);
  ctx.fillStyle = titleGradient;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,119,0.9)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  drawFitted(
    ctx,
    'CRACKS ' + run.cracksBehind + ' TILES BEHIND YOU',
    508, 38, 420, 30, '#ffffff', 'center', '800',
  );
  drawFitted(
    ctx,
    'THE ICE REMEMBERS EVERY STEP',
    508, 72, 432, 18, PALETTE.ink, 'center', '800',
  );
  drawFitted(
    ctx,
    'Wrong turn: cracks come 2 tiles closer.',
    508, 88, 432, 15, PALETTE.red, 'center', '800',
  );

  const pipCount = Math.min(14, run.cracksBehind + 3);
  const pipGap = 25;
  const pipStart = 508 - (pipCount - 1) * pipGap / 2;
  for (let i = 0; i < pipCount; i++) {
    const x = pipStart + i * pipGap;
    const y = 100;
    ctx.save();
    if (i >= run.cracksBehind) {
      ctx.shadowColor = PALETTE.red;
      ctx.shadowBlur = 7;
    }
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 5, y + 3);
    ctx.lineTo(x - 5, y + 3);
    ctx.closePath();
    ctx.fillStyle = i >= run.cracksBehind ? PALETTE.red : '#57a8c9';
    ctx.fill();
    ctx.restore();
  }
}
