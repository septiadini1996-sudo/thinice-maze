// Lantern light sweeping the corridor: a warm pool around the keeper and a
// soft cone that swings gently in the facing direction, gilding the ice
// ahead so the way forward glows against the blue night walls.
import { BOARD, tileCenter } from '../config/board-geometry.js';

export function drawLanternLightSweep(ctx, run, tile, tick) {
  const view = run.view || run.player;
  const player = tileCenter(view.x, view.y, tile);
  const facing = run.facing >= 0 ? 1 : -1;
  // The lantern hangs ahead of the keeper's hand, a little below head height.
  const lampX = player.cx + facing * tile.w * 0.85;
  const lampY = player.cy + tile.h * 0.1;
  const flicker = 0.92 + 0.08 * Math.sin(tick / 170) * Math.sin(tick / 61);
  const sweep = Math.sin(tick / 900) * 0.34;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(BOARD.x, BOARD.y, BOARD.width, BOARD.height, 10);
  ctx.clip();
  ctx.globalCompositeOperation = 'screen';

  // Swinging cone of light thrown down the corridor ahead.
  const coneLength = tile.w * 4.2;
  const coneAngle = (facing > 0 ? 0 : Math.PI) + sweep * facing;
  const coneHalf = 0.42;
  const cone = ctx.createRadialGradient(lampX, lampY, 6, lampX, lampY, coneLength);
  cone.addColorStop(0, 'rgba(255,214,120,' + (0.5 * flicker).toFixed(3) + ')');
  cone.addColorStop(0.45, 'rgba(255,190,90,' + (0.26 * flicker).toFixed(3) + ')');
  cone.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.beginPath();
  ctx.moveTo(lampX, lampY);
  ctx.arc(lampX, lampY, coneLength, coneAngle - coneHalf, coneAngle + coneHalf);
  ctx.closePath();
  ctx.fillStyle = cone;
  ctx.fill();

  // Round warm pool hugging the keeper, brightest on the ice at the skates.
  const poolRadius = tile.w * 3.6;
  const pool = ctx.createRadialGradient(lampX, lampY, 4, lampX, lampY, poolRadius);
  pool.addColorStop(0, 'rgba(255,226,150,' + (0.62 * flicker).toFixed(3) + ')');
  pool.addColorStop(0.4, 'rgba(255,205,110,' + (0.34 * flicker).toFixed(3) + ')');
  pool.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.beginPath();
  ctx.arc(lampX, lampY, poolRadius, 0, Math.PI * 2);
  ctx.fillStyle = pool;
  ctx.fill();

  // A thin bright rim where the light grazes the nearest wall faces.
  ctx.globalCompositeOperation = 'source-over';
  ctx.beginPath();
  ctx.ellipse(lampX, lampY + tile.h * 0.55, tile.w * 1.5, tile.h * 0.42, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,220,140,' + (0.2 * flicker).toFixed(3) + ')';
  ctx.fill();
  ctx.restore();
}
