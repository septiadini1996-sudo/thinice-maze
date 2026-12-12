// Decision banner: cracks behind you, the rule, the price of a wrong turn.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
export function drawDecisionBanner(ctx, run) {
  drawCreamPanel(ctx, 282, 14, 452, 96);
  ctx.beginPath();
  ctx.roundRect(294, 22, 428, 38, 9);
  ctx.fillStyle = PALETTE.teal;
  ctx.fill();
  drawFitted(ctx, 'CRACKS ' + run.cracksBehind + ' TILES BEHIND YOU', 508, 41, 412, 24, '#ffffff', 'center', '800');
  drawFitted(ctx, 'THE ICE REMEMBERS EVERY STEP', 508, 74, 428, 16, PALETTE.ink, 'center', '800');
  drawFitted(ctx, 'Wrong turn: cracks come 2 tiles closer.', 508, 90, 428, 14, PALETTE.red, 'center', '700');
  for (let i = 0; i < Math.min(14, run.cracksBehind + 3); i++) {
    const x = 352 + i * 24, y = 104;
    ctx.beginPath();
    ctx.moveTo(x, y - 5); ctx.lineTo(x + 4, y + 3); ctx.lineTo(x - 4, y + 3);
    ctx.closePath();
    ctx.fillStyle = i >= run.cracksBehind ? PALETTE.red : '#57a8c9';
    ctx.fill();
  }
}
