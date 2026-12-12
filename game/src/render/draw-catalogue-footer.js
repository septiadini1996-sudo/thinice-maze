// Catalogue footer strip with every number counted in frame.
import { FOOTER_LINE } from '../config/catalogue-counts.js';
import { drawFitted } from './text-measure-fit.js';
export function drawCatalogueFooter(ctx) {
  ctx.fillStyle = '#12283f';
  ctx.fillRect(0, 612, 1024, 28);
  drawFitted(ctx, FOOTER_LINE, 512, 627, 1000, 14, '#f3e5c3', 'center', '700');
}
