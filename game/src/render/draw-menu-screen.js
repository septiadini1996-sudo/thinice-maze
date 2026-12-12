// Menu screen: title, catalogue, lake grid, keeper, start keycaps.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { drawInkWashSky } from './draw-ink-wash-sky.js';
import { drawCreamPanel } from './draw-cream-panel.js';
import { drawFitted } from './text-measure-fit.js';
import { drawSkaterKeeper } from './draw-skater-keeper.js';
import { drawCatalogueFooter } from './draw-catalogue-footer.js';
import { ALL_REACHES } from '../data/all-reaches-12.js';
import { drawFallingSnow } from './draw-falling-snow.js';
export function drawMenuScreen(ctx, run, tick) {
  drawInkWashSky(ctx, tick);
  drawFallingSnow(ctx, tick);
  drawCreamPanel(ctx, 212, 36, 600, 150);
  drawFitted(ctx, 'THINICE', 512, 92, 560, 64, PALETTE.ink, 'center', '800');
  drawFitted(ctx, 'THE ICE REMEMBERS EVERY STEP', 512, 138, 560, 20, PALETTE.teal, 'center', '800');
  drawFitted(ctx, 'Skate to EXIT. Cracks erase the way back.', 512, 166, 560, 16, PALETTE.ink, 'center', '700');
  drawCreamPanel(ctx, 92, 212, 560, 330);
  drawFitted(ctx, '144 LAKES · 12 REACHES', 122, 242, 500, 20, PALETTE.ink, 'left', '800');
  for (let i = 0; i < 144; i++) {
    const col = i % 18, row = Math.floor(i / 18);
    const x = 122 + col * 29, y = 264 + row * 29;
    ctx.beginPath();
    ctx.roundRect(x, y, 24, 26, 6);
    ctx.fillStyle = i + 1 === run.lake.number ? PALETTE.red : i < 84 ? '#1d7f8c' : '#d9e6ee';
    ctx.fill();
    if ((i + 1) % 12 === 0) drawFitted(ctx, String(i + 1), x + 12, y + 14, 24, 10, '#ffffff', 'center', '800');
  }
  drawFitted(ctx, 'Lake ' + run.lake.number + ' · ' + run.lake.reach + ' · ' + run.lake.type,
    122, 522, 500, 16, PALETTE.teal, 'left', '800');
  drawCreamPanel(ctx, 682, 212, 250, 330);
  drawFitted(ctx, 'THE KEEPER', 807, 242, 220, 18, PALETTE.ink, 'center', '800');
  drawSkaterKeeper(ctx, 807, 344, 1, tick, 2.45);
  drawFitted(ctx, '12 tools · 36 badges', 807, 438, 220, 16, PALETTE.teal, 'center', '800');
  drawFitted(ctx, '360 shells · 360 stars', 807, 464, 220, 16, PALETTE.teal, 'center', '800');
  ctx.beginPath();
  ctx.roundRect(722, 486, 170, 40, 10);
  ctx.fillStyle = PALETTE.teal;
  ctx.fill();
  drawFitted(ctx, '[Enter] SKATE', 807, 507, 160, 17, '#ffffff', 'center', '800');
  drawFitted(ctx, ALL_REACHES.map(reach => reach.name).join(' · '), 512, 578, 980, 13, '#f3e5c3', 'center', '700');
  drawCatalogueFooter(ctx);
}
