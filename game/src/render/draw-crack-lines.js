// White crack lines with a dark ink edge, spreading behind the skater.
export function drawCrackLines(ctx, cx, cy, w, h, variant) {
  ctx.save();
  // Cracks live on the corridor floor only: clipped well inside the
  // tile so no branch can ever climb onto a neighbouring wall.
  ctx.beginPath();
  ctx.rect(cx - w / 2 + 5, cy - h / 2 + 5, w - 10, h - 10);
  ctx.clip();
  ctx.fillStyle = 'rgba(70,150,200,0.5)';
  ctx.fillRect(cx - w / 2 + 5, cy - h / 2 + 5, w - 10, h - 10);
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
  // Fine branches feathering off the main cracks, thinner at every fork,
  // the way real ice splits into hairlines away from the break.
  const branches = [
    [[-0.12, -0.05], [-0.24, -0.24], [-0.2, -0.4]],
    [[-0.12, -0.05], [-0.02, 0.14], [-0.14, 0.3]],
    [[0.08, -0.28], [0.2, -0.4], [0.34, -0.38]],
    [[0.08, -0.28], [0.04, -0.08], [0.16, 0.06]],
    [[-0.05, 0.08], [-0.2, 0.2], [-0.36, 0.18]],
    [[0.18, 0.3], [0.3, 0.42], [0.44, 0.4]],
    [[0.06, 0], [0.22, -0.12], [0.38, -0.2]],
    [[0.06, 0], [-0.1, -0.16], [-0.26, -0.14]],
  ];
  for (const pass of [{ color: 'rgba(21,90,134,0.75)', width: 2.0, off: 0.7 },
    { color: 'rgba(255,255,255,0.92)', width: 1.1, off: 0 }]) {
    ctx.strokeStyle = pass.color;
    ctx.lineWidth = pass.width;
    ctx.lineCap = 'round';
    for (const branch of branches) {
      ctx.beginPath();
      branch.forEach(([dx, dy], i) => {
        const px = cx + dx * w * (variant ? -1 : 1) + pass.off;
        const py = cy + dy * h + pass.off;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
  }
  // Hairline tips: one last fork at the end of each branch, barely there.
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 0.6;
  for (const branch of branches) {
    const [tipX, tipY] = branch[branch.length - 1];
    const [midX, midY] = branch[branch.length - 2];
    const dirX = (tipX - midX) * (variant ? -1 : 1);
    const dirY = tipY - midY;
    for (const splay of [-0.55, 0.55]) {
      const cos = Math.cos(splay), sin = Math.sin(splay);
      ctx.beginPath();
      ctx.moveTo(cx + tipX * w * (variant ? -1 : 1), cy + tipY * h);
      ctx.lineTo(cx + (tipX * (variant ? -1 : 1) + (dirX * cos - dirY * sin) * 0.55) * w,
        cy + (tipY + (dirX * sin + dirY * cos) * 0.55) * h);
      ctx.stroke();
    }
  }
  ctx.restore();
}
