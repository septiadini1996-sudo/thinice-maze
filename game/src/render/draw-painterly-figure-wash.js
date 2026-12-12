// Painterly wash strokes over the keeper: rough ink edges, warm rim, speckle.
export function drawPainterlyFigureWash(ctx, tick) {
  ctx.save();
  ctx.lineCap = 'round';
  const sway = Math.sin(tick / 520) * 1.4;
  const strokes = [
    { x1: -13, y1: -6, x2: -7, y2: 13, tone: 'rgba(8,64,78,0.5)', width: 4.6 },
    { x1: 12, y1: -8, x2: 15, y2: 11, tone: 'rgba(255,196,110,0.55)', width: 3.4 },
    { x1: -9, y1: -24, x2: 6, y2: -27, tone: 'rgba(120,34,34,0.45)', width: 3.8 },
    { x1: -16 + sway, y1: -14, x2: -24 + sway, y2: -4, tone: 'rgba(178,44,44,0.5)', width: 3.2 },
    { x1: 4, y1: 14, x2: 13, y2: 18, tone: 'rgba(70,44,24,0.45)', width: 3 },
  ];
  for (const stroke of strokes) {
    ctx.beginPath();
    ctx.moveTo(stroke.x1, stroke.y1);
    ctx.quadraticCurveTo(
      (stroke.x1 + stroke.x2) / 2 + 2.4,
      (stroke.y1 + stroke.y2) / 2,
      stroke.x2,
      stroke.y2,
    );
    ctx.strokeStyle = stroke.tone;
    ctx.lineWidth = stroke.width;
    ctx.stroke();
  }
  for (let i = 0; i < 34; i++) {
    const px = -15 + ((i * 37 + 11) % 31);
    const py = -27 + ((i * 53 + 7) % 46);
    ctx.globalAlpha = 0.16 + (i % 4) * 0.06;
    ctx.fillStyle = i % 3 ? '#dff4ff' : '#ffd9a0';
    ctx.fillRect(px, py, 1.7, 1.7);
  }
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = 'rgba(255,226,170,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -19, 10.5, -0.9, 0.75);
  ctx.stroke();
  ctx.restore();
}
