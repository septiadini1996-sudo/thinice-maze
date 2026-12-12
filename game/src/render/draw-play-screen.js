// Play screen composition: board, HUD, banner, minimap, tools, footer.
import { drawInkWashSky } from './draw-ink-wash-sky.js';
import { drawFrozenLakeBoard } from './draw-frozen-lake-board.js';
import { drawHudPanel } from './draw-hud-panel.js';
import { drawDecisionBanner } from './draw-decision-banner.js';
import { drawMinimap } from './draw-minimap-filling.js';
import { drawToolsHand } from './draw-tools-hand.js';
import { drawKeycapButtons } from './draw-keycap-buttons.js';
import { drawCatalogueFooter } from './draw-catalogue-footer.js';
import { drawCallout, drawWrongTurnPanel } from './draw-callout-labels.js';
import { drawFallingSnow } from './draw-falling-snow.js';
export function drawPlayScreen(ctx, run, tick) {
  drawInkWashSky(ctx, tick);
  drawFrozenLakeBoard(ctx, run, tick);
  drawFallingSnow(ctx, tick);
  drawCallout(ctx, run.calloutA, 250, 300, false);
  drawCallout(ctx, run.calloutB, 720, 356, true);
  drawHudPanel(ctx, run);
  drawDecisionBanner(ctx, run);
  drawMinimap(ctx, run, 750, 14, 256, 196, 'MAP FILLS AS YOU GO');
  drawToolsHand(ctx, run);
  drawWrongTurnPanel(ctx, run);
  drawKeycapButtons(ctx);
  drawCatalogueFooter(ctx);
}
