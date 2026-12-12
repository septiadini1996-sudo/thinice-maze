// Top-left HUD: lake number, reach, type, time, steps, wrong turns.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
import { formatRunTime } from '../core/format-run-time.js';
export function drawHudPanel(ctx, run) {
  drawCreamPanel(ctx, 18, 14, 248, 96);
  drawFitted(ctx, 'THINICE', 34, 32, 216, 14, PALETTE.teal, 'left', '800');
  drawFitted(ctx, 'LAKE ' + run.lake.number + ' of 144', 34, 58, 216, 27, PALETTE.ink, 'left', '800');
  drawFitted(ctx, run.lake.reach + ' · ' + run.lake.type, 34, 82, 216, 13, PALETTE.teal, 'left', '700');
  drawFitted(ctx, 'TIME ' + formatRunTime(run.timeMs) + ' · STEPS ' + run.steps + ' · WRONG ' + run.wrong,
    34, 100, 216, 13, PALETTE.ink, 'left', '700');
}
