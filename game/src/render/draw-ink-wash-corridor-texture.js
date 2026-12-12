// Ink-wash texture inside one corridor tile: brush bands, frozen bubbles,
// skate scratches and pigment speckle, all from a fixed tile hash so the
// ice never shimmers or moves between frames.
function textureHash(column, row, salt) {
  const wave = Math.sin(column * 53.71 + row * 89.13 + salt * 17.97) * 31847.23;
  return wave - Math.floor(wave);
}

export function drawInkWashCorridorTexture(ctx, x, y, w, h, column, row) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  // Broad translucent brush bands, like diluted ink dragged across paper.
  for (let band = 0; band < 3; band++) {
    const bandY = y + textureHash(column, row, band + 2) * h;
    const bandH = 3 + textureHash(column, row, band + 7) * 7;
    const lean = (textureHash(column, row, band + 12) - 0.5) * h * 0.5;
    ctx.fillStyle = band % 2
      ? 'rgba(70,150,205,0.13)'
      : 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.moveTo(x - 2, bandY);
    ctx.quadraticCurveTo(x + w * 0.5, bandY + lean, x + w + 2, bandY + lean * 0.4);
    ctx.lineTo(x + w + 2, bandY + bandH + lean * 0.4);
    ctx.quadraticCurveTo(x + w * 0.5, bandY + bandH + lean, x - 2, bandY + bandH);
    ctx.closePath();
    ctx.fill();
  }
  // Pigment pooling darker toward one corner, uneven like real wash.
  const poolX = x + textureHash(column, row, 21) * w;
  const poolY = y + textureHash(column, row, 22) * h;
  const pool = ctx.createRadialGradient(poolX, poolY, 1, poolX, poolY, w * 0.75);
  pool.addColorStop(0, 'rgba(38,110,165,0.20)');
  pool.addColorStop(1, 'rgba(38,110,165,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(x, y, w, h);
  // Air bubbles frozen under the surface.
  for (let bubble = 0; bubble < 4; bubble++) {
    const bx = x + 3 + textureHash(column, row, bubble + 30) * Math.max(2, w - 6);
    const by = y + 3 + textureHash(column, row, bubble + 40) * Math.max(2, h - 6);
    const br = 0.8 + textureHash(column, row, bubble + 50) * 1.7;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,160,205,0.45)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  // Faint old skate scratches crossing the tile.
  ctx.lineCap = 'round';
  for (let scratch = 0; scratch < 2; scratch++) {
    const sx = x + textureHash(column, row, scratch + 60) * w;
    const sy = y + textureHash(column, row, scratch + 70) * h;
    const angle = textureHash(column, row, scratch + 80) * Math.PI;
    const reach = w * (0.22 + textureHash(column, row, scratch + 90) * 0.2);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(sx - Math.cos(angle) * reach, sy - Math.sin(angle) * reach * 0.5);
    ctx.quadraticCurveTo(sx, sy + 2, sx + Math.cos(angle) * reach,
      sy + Math.sin(angle) * reach * 0.5);
    ctx.stroke();
  }
  // Dry-brush speckle where the ink ran thin.
  for (let dot = 0; dot < 7; dot++) {
    const dx = x + textureHash(column, row, dot + 100) * w;
    const dy = y + textureHash(column, row, dot + 110) * h;
    ctx.fillStyle = dot % 2
      ? 'rgba(60,130,185,0.28)'
      : 'rgba(255,255,255,0.35)';
    ctx.fillRect(dx, dy, 1.4, 1.1);
  }
  ctx.restore();
}
