// Top-left HUD: lake number, reach, type, time, steps, wrong turns.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
import { formatRunTime } from '../core/format-run-time.js';
export function drawHudPanel(ctx, run) {
  drawCreamPanel(ctx, 18, 14, 238, 90);
  drawFitted(ctx, 'THINICE', 32, 31, 210, 13, PALETTE.teal, 'left', '800');
  drawFitted(ctx, 'LAKE ' + run.lake.number + ' of 144', 32, 57, 212, 31, PALETTE.ink, 'left', '800');
  drawFitted(ctx, run.lake.reach + ' · ' + run.lake.type, 32, 78, 210, 13, PALETTE.teal, 'left', '700');
  drawFitted(ctx, 'TIME ' + formatRunTime(run.timeMs) + ' · STEPS ' + run.steps + ' · WRONG ' + run.wrong,
    32, 96, 212, 15, PALETTE.ink, 'left', '700');
}
