// One tile in the act of collapsing: the ice sheet tilts, splits into
// sinking shards, and black water swallows it from the middle out.
// Progress 0 is a cracked sheet; progress 1 is open water.
export function drawCollapsingTile(ctx, cx, cy, w, h, progress, tick) {
  const p = Math.max(0, Math.min(1, progress));
  const sink = p * h * 0.16;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - w / 2 + 4, cy - h / 2 + 4, w - 8, h - 8);
  ctx.clip();
  // Black water opening under the sheet, wider every step it chases you.
  ctx.beginPath();
  ctx.ellipse(cx, cy + sink * 0.4, w * (0.16 + p * 0.3), h * (0.14 + p * 0.28), 0, 0, Math.PI * 2);
  const depth = ctx.createRadialGradient(cx, cy, 1, cx, cy, w * 0.46);
  depth.addColorStop(0, '#010a14');
  depth.addColorStop(0.65, '#07304a');
  depth.addColorStop(1, 'rgba(16,90,128,0.25)');
  ctx.fillStyle = depth;
  ctx.fill();
  // Four ice shards tilting down into the hole, edges catching light.
  const shards = [
    [-0.34, -0.3, -0.5], [0.34, -0.28, 0.45], [-0.32, 0.3, 0.4], [0.33, 0.31, -0.55],
  ];
  shards.forEach(([sx, sy, tilt], i) => {
    const drop = sink * (0.6 + (i % 2) * 0.7);
    ctx.save();
    ctx.translate(cx + sx * w * (1 - p * 0.25), cy + sy * h + drop);
    ctx.rotate(tilt * (0.35 + p));
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, h * 0.08);
    ctx.lineTo(-w * 0.04, -h * 0.17);
    ctx.lineTo(w * 0.2, -h * 0.05);
    ctx.lineTo(w * 0.1, h * 0.15);
    ctx.lineTo(-w * 0.08, h * 0.17);
    ctx.closePath();
    ctx.fillStyle = 'rgba(214,242,252,' + (0.96 - p * 0.25).toFixed(2) + ')';
    ctx.fill();
    ctx.strokeStyle = 'rgba(30,110,160,0.9)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  });
  // Spray and foam where the sheet gives way.
  ctx.fillStyle = 'rgba(240,252,255,0.9)';
  for (let drop = 0; drop < 9; drop++) {
    const angle = drop / 9 * Math.PI * 2 + tick / 700;
    const r = (0.18 + p * 0.3) * w;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r * 0.72 - p * 4,
      1.1 + (drop % 3) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
