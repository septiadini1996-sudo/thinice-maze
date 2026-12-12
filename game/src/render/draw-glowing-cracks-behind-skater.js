// Glowing cracks on the fresh trail cells immediately behind the skater.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
import { tileCenter } from '../config/board-geometry.js';

export function drawGlowingCracksBehindSkater(ctx, run, tile, tick) {
  const freshTrail = run.trail.slice(-5, -1).reverse();
  const pulse = 0.72 + 0.28 * Math.sin(tick / 180);

  freshTrail.forEach((cell, index) => {
    const center = tileCenter(cell.x, cell.y, tile);
    const strength = 1 - index * 0.18;
    const radiusX = tile.w * (0.4 - index * 0.03);
    const radiusY = tile.h * (0.4 - index * 0.03);

    ctx.save();
    ctx.beginPath();
    ctx.rect(center.cx - tile.w / 2 + 5, center.cy - tile.h / 2 + 5, tile.w - 10, tile.h - 10);
    ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(
      center.cx, center.cy, 2,
      center.cx, center.cy, Math.max(radiusX, radiusY),
    );
    glow.addColorStop(0, 'rgba(190,245,255,' + (0.72 * pulse * strength) + ')');
    glow.addColorStop(0.48, 'rgba(82,205,255,' + (0.38 * pulse * strength) + ')');
    glow.addColorStop(1, 'rgba(82,205,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(center.cx, center.cy, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const branches = [
      [[-0.46, -0.18], [-0.18, 0.04], [0.05, -0.2], [0.42, -0.34]],
      [[-0.38, 0.34], [-0.08, 0.08], [0.18, 0.28], [0.46, 0.1]],
      [[-0.04, -0.44], [0.08, -0.08], [-0.1, 0.18], [0.04, 0.44]],
      [[-0.44, 0.02], [-0.12, -0.08], [0.16, 0.02], [0.44, -0.12]],
    ];
    const flip = (cell.x + cell.y) % 2 === 0 ? 1 : -1;

    for (const pass of [
      { color: 'rgba(8,78,122,0.9)', width: 6.2 - index * 0.7, blur: 0 },
      { color: PALETTE.crackGlow, width: 4.4 - index * 0.5, blur: 13 * pulse },
      { color: '#ffffff', width: 2.5 - index * 0.28, blur: 7 * pulse },
    ]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(center.cx - tile.w / 2 + 5, center.cy - tile.h / 2 + 5, tile.w - 10, tile.h - 10);
      ctx.clip();
      ctx.strokeStyle = pass.color;
      ctx.lineWidth = Math.max(1.2, pass.width);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = PALETTE.crackGlow;
      ctx.shadowBlur = pass.blur;
      for (const branch of branches) {
        ctx.beginPath();
        branch.forEach(([dx, dy], pointIndex) => {
          const px = center.cx + dx * tile.w * flip;
          const py = center.cy + dy * tile.h;
          if (pointIndex === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }
      ctx.restore();
    }
  });
}
