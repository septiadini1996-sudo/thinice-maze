// Map screen: the filled map large, route and cracks readable.
import { drawPlayScreen } from './draw-play-screen.js';
import { drawMinimap } from './draw-minimap-filling.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawMapScreen(ctx, run, tick) {
  drawPlayScreen(ctx, run, tick);
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#0b2239';
  ctx.fillRect(0, 0, 1024, 612);
  ctx.restore();
  drawMinimap(ctx, run, 212, 92, 600, 430, 'LAKE ' + run.lake.number + ' MAP — FILLS AS YOU GO');
  drawCreamPanel(ctx, 312, 536, 400, 52);
  drawFitted(ctx, '[M] BACK TO THE ICE · EXIT IS THE RED SQUARE', 512, 563, 380, 15, PALETTE.ink, 'center', '800');
}
