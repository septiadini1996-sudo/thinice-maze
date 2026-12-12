// Visible paper grain and deckled fibre flecks inside every cream panel.
export function drawPaperGrainOnPanel(ctx, x, y, w, h, radius = 12) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x + 2, y + 2, w - 4, h - 4, Math.max(4, radius - 2));
  ctx.clip();
  const wash = ctx.createLinearGradient(x, y, x + w, y + h);
  wash.addColorStop(0, 'rgba(255,252,238,0.5)');
  wash.addColorStop(0.5, 'rgba(244,228,192,0.16)');
  wash.addColorStop(1, 'rgba(214,188,140,0.28)');
  ctx.fillStyle = wash;
  ctx.fillRect(x, y, w, h);
  const flecks = Math.max(26, Math.floor((w * h) / 900));
  for (let i = 0; i < flecks; i++) {
    const px = x + 6 + ((i * 197 + 53) % Math.max(12, w - 12));
    const py = y + 6 + ((i * 149 + 31) % Math.max(12, h - 12));
    ctx.globalAlpha = 0.1 + (i % 5) * 0.035;
    ctx.strokeStyle = i % 3 ? '#a98a58' : '#fffdf2';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + 4 + (i % 4) * 2, py + ((i % 3) - 1) * 1.6);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = '#8a6d3f';
  for (let i = 0; i < Math.floor(flecks / 3); i++) {
    const px = x + 8 + ((i * 271 + 97) % Math.max(12, w - 16));
    const py = y + 8 + ((i * 181 + 61) % Math.max(12, h - 16));
    ctx.fillRect(px, py, 1.6, 1.6);
  }
  ctx.restore();
}
