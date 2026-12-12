// White crack lines with a dark ink edge, spreading behind the skater.
export function drawCrackLines(ctx, cx, cy, w, h, variant) {
  ctx.save();
  ctx.fillStyle = 'rgba(70,150,200,0.5)';
  ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  const lines = [
    [[-0.42, -0.3], [-0.12, -0.05], [0.08, -0.28], [0.4, -0.1]],
    [[-0.4, 0.32], [-0.05, 0.08], [0.18, 0.3], [0.44, 0.05]],
    [[-0.05, -0.42], [0.06, 0], [-0.04, 0.42]],
  ];
  for (const pass of [{ color: '#155a86', width: 4.6, off: 1.1 }, { color: '#ffffff', width: 2.6, off: 0 }]) {
    ctx.strokeStyle = pass.color;
    ctx.lineWidth = pass.width;
    ctx.lineCap = 'round';
    for (const line of lines) {
      ctx.beginPath();
      line.forEach(([dx, dy], i) => {
        const px = cx + dx * w * (variant ? -1 : 1) + pass.off;
        const py = cy + dy * h + pass.off;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
  }
  ctx.restore();
}
